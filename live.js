(() => {
  "use strict";

  const OWNER = "Orstkhoy";
  const REPO = "goldsrc-reborn";
  const DEFAULT_BRANCH = "main";
  const API_BASE = `https://api.github.com/repos/${OWNER}/${REPO}`;
  const RAW_BASE = `https://raw.githubusercontent.com/${OWNER}/${REPO}`;
  const WEB_BASE = `https://github.com/${OWNER}/${REPO}`;
  const AUTO_SYNC_KEY = "goldsrc_codemap_autosync_v1";
  const POLL_INTERVAL_MS = 60_000;
  const MAX_AUTO_HYDRATE = 100;
  const HYDRATE_CONCURRENCY = 6;

  const SOURCE_EXTS = new Set([
    ".cpp", ".hpp", ".h", ".c", ".mm", ".m", ".kt", ".java", ".rs",
    ".glsl", ".hlsl", ".metal", ".vert", ".frag", ".comp", ".geom", ".tesc", ".tese",
    ".cmake", ".kts", ".xml", ".properties", ".gradle", ".json", ".toml",
    ".md", ".yml", ".yaml", ".sh", ".ps1", ".bat",
  ]);
  const CODE_EXTS = new Set([".cpp", ".hpp", ".h", ".c", ".mm", ".m", ".kt", ".java", ".rs"]);
  const HOTSPOT_EXTS = new Set([".cpp", ".hpp", ".mm", ".kt", ".rs"]);
  const SKIP_DIRS = new Set([".git", "build", ".gradle", "third_party", "external", "node_modules", "bug_reports", "target"]);

  const CPP_FUNC_RE = /^(?:\[\[nodiscard\]\]\s+)?(?:static\s+|inline\s+|constexpr\s+|virtual\s+|explicit\s+)*(?:\[\[nodiscard\]\]\s+)?(?:[\w:<>,*&[\]\s]+?)\s+((?:[A-Za-z_]\w*::)*~?[A-Za-z_]\w*)\s*\([^;{}]*\)\s*(?:const\s*)?(?:noexcept\s*)?(?:override\s*)?\{\s*$/;
  const CTOR_DTOR_RE = /^(?:inline\s+|explicit\s+)*((?:[A-Za-z_]\w*::)?~?[A-Za-z_]\w*)\s*\([^;{}]*\)\s*(?:noexcept\s*)?(?:override\s*)?(?::\s*[^{;]+)?\{\s*$/;
  const RUST_FN_RE = /^\s*(?:pub(?:\([^)]*\))?\s+)?(?:const\s+)?(?:async\s+)?(?:unsafe\s+)?(?:extern\s+"[^"]+"\s+)?fn\s+([A-Za-z_]\w*)\b/;
  const KOTLIN_FUN_RE = /^\s*(?:(?:private|public|internal|protected|override|suspend|inline)\s+)*fun\s+(?:[A-Za-z0-9_<>.,?\s]+\.)?([A-Za-z_]\w*)\s*\(/;
  const OBJC_METHOD_RE = /^\s*[-+]\s*\([^)]+\)\s*([A-Za-z_]\w*)/;
  const NON_FUNC_NAMES = new Set([
    "if", "for", "while", "switch", "catch", "else", "namespace",
    "return", "co_return", "sizeof", "alignof", "decltype", "throw",
    "struct", "class", "enum", "typedef", "using", "lock_guard", "scoped_lock",
  ]);

  function getExt(path) {
    const base = path.split("/").pop() || "";
    const dot = base.lastIndexOf(".");
    return dot >= 0 ? base.slice(dot).toLowerCase() : "";
  }

  function shouldIndexPath(path) {
    const parts = path.split("/");
    for (let i = 0; i < parts.length - 1; i++) {
      if (SKIP_DIRS.has(parts[i])) return false;
    }
    const base = parts[parts.length - 1];
    if (base === "CMakeLists.txt") return true;
    return SOURCE_EXTS.has(getExt(base));
  }

  function classifyModule(path) {
    const parts = path.split("/");
    if (parts[0] === "engine" && parts.length >= 2) return `engine/${parts[1]}`;
    if (parts[0] === "platform" && parts.length >= 2) return `platform/${parts[1]}`;
    return parts.length > 1 ? parts[0] : "(root)";
  }

  function encodeRepoPath(path) {
    return String(path || "")
      .split("/")
      .filter((seg) => seg && seg !== "." && seg !== "..")
      .map(encodeURIComponent)
      .join("/");
  }

  function isValidSha(sha) {
    return /^[0-9a-f]{7,40}$/i.test(String(sha || ""));
  }

  function splitLines(text) {
    if (!text) return [];
    const lines = String(text).split(/\r?\n/);
    if (lines.length && lines[lines.length - 1] === "") lines.pop();
    return lines;
  }

  function stripCommentsForScan(lines) {
    const cleaned = [];
    let inBlock = false;
    for (const ln of lines) {
      let out = "";
      let i = 0;
      const n = ln.length;
      while (i < n) {
        if (inBlock) {
          if (ln[i] === "*" && ln[i + 1] === "/") {
            inBlock = false;
            i += 2;
          } else {
            i++;
          }
        } else if (ln[i] === "/" && ln[i + 1] === "*") {
          inBlock = true;
          i += 2;
        } else if (ln[i] === "/" && ln[i + 1] === "/") {
          break;
        } else {
          out += ln[i];
          i++;
        }
      }
      cleaned.push(out);
    }
    return cleaned;
  }

  function extractDocComment(lines, idx1Based) {
    for (const back of [1, 2, 3]) {
      const pos = idx1Based - 1 - back;
      if (pos < 0) break;
      const prev = lines[pos].trim();
      if (!prev || prev.startsWith("#") || prev.startsWith("@") || prev.startsWith("[[")) continue;
      if (prev.startsWith("//")) return prev.replace(/^[/\s]+/, "").trim().slice(0, 140);
      if (prev.endsWith("*/")) {
        const txt = prev.replace(/[*\/\s]+$/, "").replace(/^[*\/\s]+/, "").trim();
        if (txt) return txt.slice(0, 140);
      }
      break;
    }
    return "";
  }

  function matchCppSig(sig) {
    const m = CPP_FUNC_RE.exec(sig);
    if (m && !NON_FUNC_NAMES.has(m[1])) return m[1];
    const m2 = CTOR_DTOR_RE.exec(sig);
    if (m2) {
      const name = m2[1];
      const base = name.split("::").pop().replace(/^~/, "");
      if (base && base[0] >= "A" && base[0] <= "Z" && !NON_FUNC_NAMES.has(name)) return name;
    }
    return null;
  }

  function extractOutline(lines, ext) {
    const cleaned = stripCommentsForScan(lines);
    const symbols = [];
    const n = cleaned.length;
    let i = 0;
    while (i < n) {
      const ln = cleaned[i];
      const stripped = ln.trim();
      if (!stripped || stripped.startsWith("#")) {
        i++;
        continue;
      }
      if (ext === ".rs") {
        const mr = RUST_FN_RE.exec(ln);
        if (mr && !stripped.includes(";")) {
          symbols.push({ name: mr[1], line: i + 1, doc: extractDocComment(lines, i + 1) });
        }
        i++;
        continue;
      }
      if (ext === ".kt" || ext === ".java") {
        const mk = KOTLIN_FUN_RE.exec(ln);
        if (mk) {
          symbols.push({ name: mk[1], line: i + 1, doc: extractDocComment(lines, i + 1) });
        }
        i++;
        continue;
      }
      if (ext === ".mm" || ext === ".m") {
        const mo = OBJC_METHOD_RE.exec(ln);
        if (mo && !stripped.endsWith(";")) {
          symbols.push({ name: mo[1], line: i + 1, doc: extractDocComment(lines, i + 1) });
          i++;
          continue;
        }
      }
      const name = !ln.startsWith("        ") ? matchCppSig(stripped) : null;
      if (name) {
        symbols.push({ name, line: i + 1, doc: extractDocComment(lines, i + 1) });
        i++;
        continue;
      }
      if (
        !ln.startsWith("        ") &&
        stripped.includes("(") &&
        !stripped.includes(";") &&
        !stripped.includes("{") &&
        !/^(if|for|while|switch|return)\b/.test(stripped)
      ) {
        let combined = stripped;
        let matched = false;
        for (let extra = 1; extra < 24 && i + extra < n; extra++) {
          const nxt = cleaned[i + extra].trim();
          if (!nxt) continue;
          if (nxt.includes(";") && !nxt.includes("{")) break;
          const nxtNorm = nxt.replace(/=\s*\{\s*\}/g, "");
          combined = combined.trimEnd() + " " + nxtNorm;
          if (nxtNorm.includes("{")) {
            const cand = matchCppSig(combined);
            if (cand) {
              symbols.push({ name: cand, line: i + 1, doc: extractDocComment(lines, i + 1) });
              i += extra + 1;
              matched = true;
            }
            break;
          }
        }
        if (matched) continue;
      }
      i++;
    }
    for (let idx = 0; idx < symbols.length; idx++) {
      const nextLine = idx + 1 < symbols.length ? symbols[idx + 1].line - 1 : lines.length;
      symbols[idx].span = Math.max(1, nextLine - symbols[idx].line + 1);
    }
    return symbols;
  }

  function extractIncludes(lines) {
    const incs = new Set();
    for (const ln of lines) {
      if (ln.trimStart().startsWith("#include")) {
        const m = /"gsr\/([^/"]+)\//.exec(ln);
        if (m) incs.add(`engine/${m[1]}`);
      }
    }
    return Array.from(incs).sort();
  }

  function loadAutoSyncPref() {
    try {
      const v = localStorage.getItem(AUTO_SYNC_KEY);
      return v === null ? true : v === "1";
    } catch {
      return true;
    }
  }

  function saveAutoSyncPref(enabled) {
    try {
      localStorage.setItem(AUTO_SYNC_KEY, enabled ? "1" : "0");
    } catch {
      // ignore
    }
  }

  function createLiveController(data, sources, onUpdate) {
    const snapshot = {
      headSha: data.head_sha,
      latestTag: data.latest_tag,
      generatedAt: data.generated_at,
      filesByPath: new Map(data.files.map((f) => [f.path, structuredClone(f)])),
      sourcesByPath: new Map(Object.entries(sources)),
      moduleMeta: new Map(
        data.modules.map((m) => [m.id, { title: m.title, layer: m.layer, summary: m.summary }])
      ),
    };

    const etagCache = new Map();
    const rawCacheByBlob = new Map();
    const state = {
      status: "idle", // idle | checking | live | stale | offline | ratelimited | error
      message: "Snapshot ready",
      branch: DEFAULT_BRANCH,
      branches: [DEFAULT_BRANCH],
      branchesLoadedAt: 0,
      liveSha: "",
      liveShortSha: data.head_sha,
      liveDate: data.generated_at,
      liveMessage: "",
      aheadBy: 0,
      behindBy: 0,
      changedFiles: {}, // path -> { status, additions, deletions, changes, patch, blobSha }
      removedFiles: [], // list of paths removed vs snapshot
      liveCommits: [], // [{ sha, date, message, author }]
      hydratedCount: 0,
      pendingHydrateCount: 0,
      lastCheckedAt: null,
      lastError: "",
      rateLimit: { remaining: null, limit: null, resetAt: null },
      autoSync: loadAutoSyncPref(),
      treeByPath: new Map(), // path -> { sha, size }
      isSyncing: false,
      activeRefIsSnapshot: true,
    };

    let pollTimer = null;
    let notifyTimer = null;

    function notify(immediate = false) {
      if (immediate) {
        if (notifyTimer) {
          clearTimeout(notifyTimer);
          notifyTimer = null;
        }
        onUpdate(state);
        return;
      }
      if (notifyTimer) return;
      notifyTimer = setTimeout(() => {
        notifyTimer = null;
        onUpdate(state);
      }, 120);
    }

    function updateRateLimit(resp) {
      const rem = resp.headers.get("X-RateLimit-Remaining");
      const lim = resp.headers.get("X-RateLimit-Limit");
      const rst = resp.headers.get("X-RateLimit-Reset");
      if (rem !== null) state.rateLimit.remaining = Number(rem);
      if (lim !== null) state.rateLimit.limit = Number(lim);
      if (rst !== null) state.rateLimit.resetAt = Number(rst) * 1000;
    }

    async function apiGet(url, allow304 = true) {
      const headers = { Accept: "application/vnd.github+json" };
      const cached = allow304 ? etagCache.get(url) : null;
      if (cached && cached.etag) headers["If-None-Match"] = cached.etag;

      const resp = await fetch(url, { headers });
      updateRateLimit(resp);

      if (resp.status === 304 && cached) {
        return { notModified: true, data: cached.data };
      }
      if (resp.status === 403 || resp.status === 429) {
        if (state.rateLimit.remaining === 0) {
          const resetMsg = state.rateLimit.resetAt
            ? `resets ${new Date(state.rateLimit.resetAt).toLocaleTimeString()}`
            : "try again later";
          const err = new Error(`GitHub API rate limit reached (${resetMsg})`);
          err.code = "RATELIMIT";
          throw err;
        }
      }
      if (!resp.ok) {
        const err = new Error(`GitHub API HTTP ${resp.status}`);
        err.status = resp.status;
        throw err;
      }
      const json = await resp.json();
      const etag = resp.headers.get("ETag");
      if (etag) etagCache.set(url, { etag, data: json });
      return { notModified: false, data: json };
    }

    function recomputeDerived() {
      const modMap = new Map();
      const ensureMod = (id) => {
        if (!modMap.has(id)) {
          const meta = snapshot.moduleMeta.get(id) || {
            title: id,
            layer: "Other",
            summary: "Repository support files and configuration.",
          };
          modMap.set(id, {
            id,
            title: meta.title,
            layer: meta.layer,
            summary: meta.summary,
            files: [],
            total_lines: 0,
            deps: new Set(),
          });
        }
        return modMap.get(id);
      };

      let totalLines = 0;
      let totalSymbols = 0;
      for (const f of data.files) {
        const m = ensureMod(f.module);
        m.files.push(f.path);
        m.total_lines += Number(f.lines) || 0;
        totalLines += Number(f.lines) || 0;
        totalSymbols += Number(f.symbol_count) || 0;
        for (const d of f.deps || []) {
          if (d !== f.module) m.deps.add(d);
        }
      }

      const usedBy = new Map();
      for (const [id, info] of modMap.entries()) {
        for (const d of info.deps) {
          if (!usedBy.has(d)) usedBy.set(d, new Set());
          usedBy.get(d).add(id);
        }
      }

      data.modules = Array.from(modMap.values())
        .sort((a, b) => b.total_lines - a.total_lines)
        .map((m) => ({
          id: m.id,
          title: m.title,
          layer: m.layer,
          summary: m.summary,
          file_count: m.files.length,
          total_lines: m.total_lines,
          files: m.files.sort(),
          depends_on: Array.from(m.deps).sort(),
          used_by: Array.from(usedBy.get(m.id) || []).sort(),
        }));

      data.hotspots = data.files
        .filter((f) => HOTSPOT_EXTS.has(f.ext))
        .sort((a, b) => b.lines - a.lines)
        .slice(0, 15)
        .map((f) => ({
          path: f.path,
          module: f.module,
          lines: f.lines,
          symbol_count: f.symbol_count,
        }));

      data.totals = {
        files: data.files.length,
        lines: totalLines,
        modules: data.modules.length,
        symbols: totalSymbols,
      };
    }

    function applySourceText(path, text, blobSha = null) {
      const lines = splitLines(text);
      const ext = getExt(path) || (path.endsWith("CMakeLists.txt") ? "cmake" : "");
      const isCode = CODE_EXTS.has(ext);
      const symbols = isCode ? extractOutline(lines, ext) : [];
      const deps = isCode ? extractIncludes(lines) : [];
      const mod = classifyModule(path);

      sources[path] = lines.join("\n");
      let entry = data.files.find((f) => f.path === path);
      if (!entry) {
        entry = {
          path,
          module: mod,
          lines: lines.length,
          ext: ext || "cmake",
          symbol_count: symbols.length,
          symbols: symbols.slice(0, 180),
          deps,
          liveSource: true,
          livePending: false,
          blobSha: blobSha || "",
        };
        data.files.push(entry);
        data.files.sort((a, b) => a.path.localeCompare(b.path));
      } else {
        entry.module = mod;
        entry.lines = lines.length;
        entry.ext = ext || "cmake";
        entry.symbol_count = symbols.length;
        entry.symbols = symbols.slice(0, 180);
        entry.deps = deps;
        entry.liveSource = true;
        entry.livePending = false;
        if (blobSha) entry.blobSha = blobSha;
      }
      return entry;
    }

    function restoreSnapshot() {
      data.head_sha = snapshot.headSha;
      data.generated_at = snapshot.generatedAt;
      data.files = Array.from(snapshot.filesByPath.values()).map((f) => structuredClone(f));
      for (const k of Object.keys(sources)) delete sources[k];
      for (const [k, v] of snapshot.sourcesByPath.entries()) sources[k] = v;
      state.changedFiles = {};
      state.removedFiles = [];
      state.liveCommits = [];
      state.aheadBy = 0;
      state.behindBy = 0;
      state.hydratedCount = 0;
      state.pendingHydrateCount = 0;
      state.activeRefIsSnapshot = true;
      recomputeDerived();
    }

    async function fetchRawFile(path, shaOrRef, blobSha = null) {
      if (blobSha && rawCacheByBlob.has(blobSha)) {
        return rawCacheByBlob.get(blobSha);
      }
      const refSeg = isValidSha(shaOrRef) ? shaOrRef : encodeURIComponent(shaOrRef || state.branch);
      const url = `${RAW_BASE}/${refSeg}/${encodeRepoPath(path)}`;
      const resp = await fetch(url);
      if (!resp.ok) {
        throw new Error(`Raw fetch HTTP ${resp.status} for ${path}`);
      }
      const text = await resp.text();
      if (blobSha) rawCacheByBlob.set(blobSha, text);
      return text;
    }

    async function hydrateChangedFiles(sha, paths) {
      const targetPaths = paths.slice(0, MAX_AUTO_HYDRATE);
      state.pendingHydrateCount = targetPaths.length;
      state.hydratedCount = 0;
      notify();

      let idx = 0;
      const runWorker = async () => {
        while (idx < targetPaths.length) {
          const curPath = targetPaths[idx++];
          if (state.liveSha !== sha) return; // superseded by newer sync
          const treeNode = state.treeByPath.get(curPath);
          try {
            const text = await fetchRawFile(curPath, sha, treeNode?.sha || null);
            if (state.liveSha !== sha) return;
            applySourceText(curPath, text, treeNode?.sha || null);
            state.hydratedCount++;
          } catch {
            // Leave snapshot content or pending flag intact if one file fails
          } finally {
            state.pendingHydrateCount = Math.max(0, targetPaths.length - state.hydratedCount);
          }
          recomputeDerived();
          notify();
        }
      };

      const workers = [];
      for (let w = 0; w < Math.min(HYDRATE_CONCURRENCY, targetPaths.length); w++) {
        workers.push(runWorker());
      }
      await Promise.all(workers);
      if (state.liveSha === sha) {
        state.pendingHydrateCount = 0;
        recomputeDerived();
        notify(true);
      }
    }

    async function fetchLiveFile(path, force = false) {
      const ref = isValidSha(state.liveSha) ? state.liveSha : state.branch;
      const treeNode = state.treeByPath.get(path);
      const existing = data.files.find((f) => f.path === path);
      if (!force && existing && existing.liveSource && (!treeNode || existing.blobSha === treeNode.sha)) {
        return existing;
      }
      const text = await fetchRawFile(path, ref, treeNode?.sha || null);
      const entry = applySourceText(path, text, treeNode?.sha || null);
      recomputeDerived();
      notify(true);
      return entry;
    }

    async function loadBranches(force = false) {
      if (!force && state.branchesLoadedAt && Date.now() - state.branchesLoadedAt < 5 * 60_000) {
        return state.branches;
      }
      try {
        const res = await apiGet(`${API_BASE}/branches?per_page=30`);
        const names = (Array.isArray(res.data) ? res.data : [])
          .map((b) => b && b.name)
          .filter((n) => typeof n === "string" && n.length > 0);
        if (names.length) {
          names.sort((a, b) => (a === DEFAULT_BRANCH ? -1 : b === DEFAULT_BRANCH ? 1 : a.localeCompare(b)));
          if (!names.includes(state.branch)) names.unshift(state.branch);
          state.branches = names;
          state.branchesLoadedAt = Date.now();
          notify(true);
        }
      } catch {
        // Non-fatal: keep existing branch list
      }
      return state.branches;
    }

    async function sync(branch = state.branch, opts = {}) {
      if (state.isSyncing && !opts.force) return state;
      const nextBranch = String(branch || DEFAULT_BRANCH).trim() || DEFAULT_BRANCH;
      const branchChanged = nextBranch !== state.branch;
      state.branch = nextBranch;
      state.isSyncing = true;
      state.lastError = "";
      if (branchChanged || !state.liveSha || opts.showChecking) {
        state.status = "checking";
        state.message = `Checking ${nextBranch}…`;
        notify(true);
      }

      try {
        const commitRes = await apiGet(`${API_BASE}/commits/${encodeURIComponent(nextBranch)}`, !opts.force);
        const commitObj = commitRes.data;
        const sha = String(commitObj.sha || "");
        const shortSha = sha.slice(0, 7);
        const commitDate = commitObj.commit?.committer?.date || commitObj.commit?.author?.date || "";
        const formattedDate = commitDate
          ? new Date(commitDate).toISOString().replace("T", " ").slice(0, 16) + " UTC"
          : data.generated_at;
        const msgFirstLine = String(commitObj.commit?.message || "").split("\n")[0].slice(0, 120);

        state.lastCheckedAt = new Date();

        if (!branchChanged && commitRes.notModified && state.liveSha === sha) {
          state.status = "live";
          state.message = state.aheadBy > 0
            ? `LIVE · ${nextBranch} @ ${shortSha} (+${state.aheadBy})`
            : `LIVE · ${nextBranch} @ ${shortSha}`;
          notify(true);
          return state;
        }

        state.liveSha = sha;
        state.liveShortSha = shortSha;
        state.liveDate = formattedDate;
        state.liveMessage = msgFirstLine;

        // Exact match with bundled snapshot on main -> zero extra API calls needed!
        if (nextBranch === DEFAULT_BRANCH && shortSha === snapshot.headSha) {
          restoreSnapshot();
          state.liveSha = sha;
          state.liveShortSha = shortSha;
          state.liveDate = formattedDate;
          state.liveMessage = msgFirstLine;
          state.status = "live";
          state.message = `LIVE · ${nextBranch} @ ${shortSha}`;
          notify(true);
          return state;
        }

        // Fetch recursive tree + compare diff in parallel (2 API calls total)
        const [treeRes, compareRes] = await Promise.all([
          apiGet(`${API_BASE}/git/trees/${sha}?recursive=1`, false),
          apiGet(`${API_BASE}/compare/${encodeURIComponent(snapshot.headSha)}...${sha}`, false).catch(() => null),
        ]);

        const treeEntries = (treeRes.data?.tree || []).filter(
          (item) => item && item.type === "blob" && typeof item.path === "string" && shouldIndexPath(item.path)
        );
        state.treeByPath = new Map(treeEntries.map((item) => [item.path, { sha: item.sha, size: item.size || 0 }]));

        // Reset from snapshot baseline, then overlay live tree + compare diff
        restoreSnapshot();
        state.activeRefIsSnapshot = false;
        data.head_sha = shortSha;
        data.generated_at = formattedDate;

        const livePathSet = new Set(treeEntries.map((item) => item.path));
        const removed = [];
        data.files = data.files.filter((f) => {
          if (livePathSet.has(f.path)) return true;
          removed.push(f.path);
          delete sources[f.path];
          return false;
        });

        const changedMap = {};
        const filesToHydrate = new Set();

        if (compareRes && compareRes.data) {
          const cmp = compareRes.data;
          state.aheadBy = Number(cmp.ahead_by) || 0;
          state.behindBy = Number(cmp.behind_by) || 0;
          state.liveCommits = (Array.isArray(cmp.commits) ? cmp.commits : [])
            .slice(-25)
            .reverse()
            .map((c) => ({
              sha: String(c.sha || "").slice(0, 7),
              date: String(c.commit?.committer?.date || "").slice(0, 10),
              message: String(c.commit?.message || "").split("\n")[0],
              author: c.commit?.author?.name || c.author?.login || "",
            }));

          for (const cf of Array.isArray(cmp.files) ? cmp.files : []) {
            if (!cf || !cf.filename) continue;
            if (!shouldIndexPath(cf.filename) && cf.status !== "removed") continue;
            const treeNode = state.treeByPath.get(cf.filename);
            changedMap[cf.filename] = {
              status: cf.status || "modified",
              additions: Number(cf.additions) || 0,
              deletions: Number(cf.deletions) || 0,
              changes: Number(cf.changes) || 0,
              patch: typeof cf.patch === "string" ? cf.patch : "",
              blobSha: treeNode?.sha || "",
            };
            if (cf.status !== "removed" && livePathSet.has(cf.filename)) {
              filesToHydrate.add(cf.filename);
            }
          }
        }

        // Add any live files not present in snapshot (or deleted beyond compare cap)
        const currentByPath = new Map(data.files.map((f) => [f.path, f]));
        for (const item of treeEntries) {
          const existing = currentByPath.get(item.path);
          if (!existing) {
            const ext = getExt(item.path) || (item.path.endsWith("CMakeLists.txt") ? "cmake" : "");
            data.files.push({
              path: item.path,
              module: classifyModule(item.path),
              lines: Math.max(1, Math.round((item.size || 0) / 36)),
              ext: ext || "cmake",
              symbol_count: 0,
              symbols: [],
              deps: [],
              livePending: true,
              liveSource: false,
              blobSha: item.sha,
            });
            if (!changedMap[item.path]) {
              changedMap[item.path] = {
                status: "added",
                additions: 0,
                deletions: 0,
                changes: 0,
                patch: "",
                blobSha: item.sha,
              };
            }
            filesToHydrate.add(item.path);
          } else {
            existing.blobSha = item.sha;
          }
        }

        data.files.sort((a, b) => a.path.localeCompare(b.path));
        state.changedFiles = changedMap;
        state.removedFiles = removed;
        recomputeDerived();

        state.status = "live";
        state.message = state.aheadBy > 0
          ? `LIVE · ${nextBranch} @ ${shortSha} (+${state.aheadBy})`
          : `LIVE · ${nextBranch} @ ${shortSha}`;
        notify(true);

        if (filesToHydrate.size > 0) {
          hydrateChangedFiles(sha, Array.from(filesToHydrate));
        }
      } catch (err) {
        state.lastCheckedAt = new Date();
        state.lastError = err?.message || String(err);
        if (err?.code === "RATELIMIT") {
          state.status = "ratelimited";
          state.message = `Snapshot @ ${data.head_sha} (API limit)`;
        } else {
          state.status = "offline";
          state.message = `Snapshot @ ${data.head_sha} (offline)`;
        }
        notify(true);
      } finally {
        state.isSyncing = false;
      }
      return state;
    }

    function setAutoSync(enabled) {
      state.autoSync = Boolean(enabled);
      saveAutoSyncPref(state.autoSync);
      restartTimer();
      notify(true);
    }

    function restartTimer() {
      if (pollTimer) {
        clearInterval(pollTimer);
        pollTimer = null;
      }
      if (!state.autoSync) return;
      pollTimer = setInterval(() => {
        if (document.visibilityState === "visible") {
          sync(state.branch);
        }
      }, POLL_INTERVAL_MS);
    }

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && state.autoSync) {
        const stale = !state.lastCheckedAt || Date.now() - state.lastCheckedAt.getTime() > POLL_INTERVAL_MS;
        if (stale) sync(state.branch);
      }
    });

    function getGitHubBlobUrl(path, line = null) {
      const ref = isValidSha(state.liveSha) ? state.liveSha : state.branch;
      const hash = line ? `#L${Number(line)}` : "";
      return `${WEB_BASE}/blob/${encodeURIComponent(ref)}/${encodeRepoPath(path)}${hash}`;
    }

    function getGitHubCommitUrl(sha) {
      if (!isValidSha(sha)) return `${WEB_BASE}/commits/${encodeURIComponent(state.branch)}`;
      return `${WEB_BASE}/commit/${sha}`;
    }

    restartTimer();

    return {
      state,
      snapshot,
      sync,
      loadBranches,
      fetchLiveFile,
      setAutoSync,
      getGitHubBlobUrl,
      getGitHubCommitUrl,
      owner: OWNER,
      repo: REPO,
      defaultBranch: DEFAULT_BRANCH,
    };
  }

  window.CODEMAP_LIVE = { createLiveController, splitLines, extractOutline };
})();
