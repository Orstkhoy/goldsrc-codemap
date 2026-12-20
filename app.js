(() => {
  "use strict";

  const data = window.CODEMAP_DATA;
  const sources = window.CODEMAP_SOURCES || {};
  if (!data) {
    document.body.innerHTML = "<p style='padding:24px;color:#e6edf6'>Missing data/codemap_data.js — run <code>python3 scripts/index_repo.py</code>.</p>";
    return;
  }

  const PINS_KEY = "goldsrc_codemap_pins_v1";
  let currentTab = "architecture";
  let selectedFile = data.hotspots[0]?.path || data.files[0]?.path || "";
  let selectedLine = null;
  let selectedLayerNode = null;
  let selectedModuleFilter = null;
  let xrayShowFullFile = false;
  let xrayShowDiff = false;
  let xrayFetchingFile = "";
  let xrayFetchError = "";
  let lastSearchQuery = "";
  let searchNavIndex = -1;
  let isApplyingHash = false;
  let live = null;

  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[c]));

  // Safe match highlighting: matches on raw text, escapes each slice individually
  function highlightMatch(text, query) {
    const raw = String(text ?? "");
    if (!query) return esc(raw);
    const escapedRe = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(escapedRe, "ig");
    let out = "";
    let lastIdx = 0;
    let m;
    while ((m = re.exec(raw)) !== null) {
      if (m[0].length === 0) break;
      out += esc(raw.slice(lastIdx, m.index));
      out += `<mark class="match-hl">${esc(m[0])}</mark>`;
      lastIdx = m.index + m[0].length;
    }
    out += esc(raw.slice(lastIdx));
    return out;
  }

  // Lightweight, XSS-safe syntax tokenizer for C++, Kotlin, GLSL/HLSL, CMake
  const CPP_KEYWORDS = new Set([
    "alignas", "alignof", "and", "auto", "bool", "break", "case", "catch", "char",
    "class", "const", "constexpr", "consteval", "continue", "co_await", "co_return",
    "decltype", "default", "delete", "do", "double", "else", "enum", "explicit",
    "export", "extern", "false", "float", "for", "friend", "goto", "if", "inline",
    "int", "long", "mutable", "namespace", "new", "noexcept", "nullptr", "operator",
    "override", "private", "protected", "public", "register", "return", "short",
    "signed", "sizeof", "static", "static_assert", "static_cast", "struct", "switch",
    "template", "this", "throw", "true", "try", "typedef", "typename", "union",
    "unsigned", "using", "virtual", "void", "volatile", "while", "fun", "val", "var",
    "when", "object", "package", "import", "in", "out", "inout", "uniform", "layout",
    "discard", "precision", "highp", "mediump", "lowp",
    "fn", "let", "mut", "pub", "impl", "match", "mod", "async", "await", "unsafe",
    "trait", "where", "crate", "self", "super", "ref", "move", "loop", "as",
    "cbuffer", "StructuredBuffer", "RWStructuredBuffer", "kernel", "device", "constant", "thread",
  ]);
  const CPP_TYPES = new Set([
    "uint8_t", "uint16_t", "uint32_t", "uint64_t", "int8_t", "int16_t", "int32_t",
    "int64_t", "size_t", "ptrdiff_t", "string", "string_view", "vector", "array",
    "unordered_map", "map", "set", "optional", "span", "unique_ptr", "shared_ptr",
    "vec2", "vec3", "vec4", "mat3", "mat4", "float2", "float3", "float4", "float4x4",
    "sampler2D", "Texture2D", "SamplerState", "VkDevice", "VkBuffer", "VkImage",
    "ID3D12Device", "String", "Boolean", "Int", "Float", "Unit",
    "u8", "u16", "u32", "u64", "usize", "i8", "i16", "i32", "i64", "isize", "f32", "f64",
    "Option", "Result", "Some", "None", "Ok", "Err", "Vec", "Self",
  ]);

  function tokenizeCodeLine(line, ext) {
    const raw = String(line ?? "");
    const trimmed = raw.trimStart();
    if (trimmed.startsWith("#") && ext !== ".md") {
      return [{ type: "prep", text: raw }];
    }
    const tokens = [];
    const tokenRe = /(\/\/.*$|\/\*.*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b0x[0-9a-fA-F]+\b|\b\d+(?:\.\d+)?[uUlLfF]*\b|\b[A-Za-z_]\w*\b)/g;
    let lastIdx = 0;
    let m;
    while ((m = tokenRe.exec(raw)) !== null) {
      if (m.index > lastIdx) {
        tokens.push({ type: null, text: raw.slice(lastIdx, m.index) });
      }
      const tok = m[0];
      let type = null;
      if (tok.startsWith("//") || tok.startsWith("/*")) type = "com";
      else if (tok.startsWith('"') || tok.startsWith("'")) type = "str";
      else if (/^(0x|\d)/.test(tok)) type = "num";
      else if (CPP_KEYWORDS.has(tok)) type = "kw";
      else if (CPP_TYPES.has(tok)) type = "type";
      tokens.push({ type, text: tok });
      lastIdx = m.index + tok.length;
    }
    if (lastIdx < raw.length) {
      tokens.push({ type: null, text: raw.slice(lastIdx) });
    }
    return tokens;
  }

  function renderHighlightedCodeLine(line, ext, query) {
    const tokens = tokenizeCodeLine(line, ext);
    return tokens
      .map((t) => {
        const inner = highlightMatch(t.text, query);
        return t.type ? `<span class="tok-${t.type}">${inner}</span>` : inner;
      })
      .join("");
  }

  // Bookmarks / Pinned files persisted in localStorage
  function loadPins() {
    try {
      const raw = localStorage.getItem(PINS_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.filter((p) => typeof p === "string") : [];
    } catch {
      return [];
    }
  }

  function savePins(pins) {
    try {
      localStorage.setItem(PINS_KEY, JSON.stringify(pins));
    } catch {
      // Ignore storage quota or private mode errors
    }
  }

  function isPinned(path) {
    return loadPins().includes(path);
  }

  function togglePin(path) {
    const pins = loadPins();
    const idx = pins.indexOf(path);
    if (idx >= 0) pins.splice(idx, 1);
    else pins.unshift(path);
    savePins(pins);
    renderPinnedList();
    if (currentTab === "xray") renderXray($("file-filter")?.value || "");
  }

  function renderPinnedList() {
    const el = $("pinned-list");
    const pins = loadPins();
    if (!pins.length) {
      el.innerHTML = `<p class="empty-hint">No pinned files yet. Click ★ Pin in File X-Ray.</p>`;
      return;
    }
    el.innerHTML = pins
      .map((p) => {
        const fObj = data.files.find((f) => f.path === p);
        const loc = fObj ? `${fObj.lines.toLocaleString()} L` : "";
        return `
          <div class="hotspot-item pinned-item" data-file="${esc(p)}" title="${esc(p)}">
            <span class="mono">★ ${esc(p.split("/").pop())}</span>
            <span style="display:flex;align-items:center;gap:4px;flex-shrink:0">
              ${loc ? `<span class="loc">${loc}</span>` : ""}
              <button class="unpin-btn" type="button" data-unpin="${esc(p)}" title="Unpin">×</button>
            </span>
          </div>
        `;
      })
      .join("");
  }

  // Deep-linking via URL hash
  function syncHash() {
    if (isApplyingHash) return;
    const params = new URLSearchParams();
    const q = $("global-search").value.trim();
    if (q) {
      params.set("q", q);
    } else {
      if (currentTab && currentTab !== "architecture") params.set("tab", currentTab);
      if (live && live.state.branch && live.state.branch !== live.defaultBranch) {
        params.set("branch", live.state.branch);
      }
      if (currentTab === "xray" && selectedFile) {
        params.set("file", selectedFile);
        if (selectedLine) params.set("line", String(selectedLine));
      }
      if (currentTab === "architecture" && selectedModuleFilter) {
        params.set("module", selectedModuleFilter);
      }
    }
    const nextHash = params.toString() ? "#" + params.toString() : "";
    if (window.location.hash !== nextHash) {
      try {
        history.replaceState(null, "", nextHash || window.location.pathname + window.location.search);
      } catch {
        window.location.hash = nextHash;
      }
    }
  }

  function applyHash() {
    isApplyingHash = true;
    try {
      const rawHash = window.location.hash.replace(/^#/, "");
      if (!rawHash) {
        switchTab("architecture");
        return;
      }
      const params = new URLSearchParams(rawHash);
      const branch = params.get("branch");
      if (branch && live && branch !== live.state.branch) {
        live.sync(branch, { showChecking: true });
      }
      const q = params.get("q");
      if (q) {
        $("global-search").value = q;
        runGlobalSearch(q);
        return;
      }
      const file = params.get("file");
      const line = params.get("line");
      const mod = params.get("module");
      const tab = params.get("tab") || (file ? "xray" : "architecture");
      if (file) {
        selectedFile = file;
        selectedLine = line ? Number(line) : null;
        xrayShowFullFile = false;
        xrayShowDiff = false;
        switchTab("xray");
        return;
      }
      if (mod) {
        selectedModuleFilter = mod;
        const node = data.cmake_graph?.nodes?.find((n) => n.module === mod);
        selectedLayerNode = node ? node.id : null;
      }
      switchTab(["architecture", "xray", "traces", "releases", "health"].includes(tab) ? tab : "architecture");
    } finally {
      isApplyingHash = false;
    }
  }

  // Copy helper
  function copyText(text, btnEl, defaultLabel) {
    const done = () => {
      if (!btnEl) return;
      btnEl.textContent = "Copied!";
      setTimeout(() => {
        btnEl.textContent = defaultLabel;
      }, 1500);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, onDone) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      onDone();
    } catch {
      // ignore
    }
    document.body.removeChild(ta);
  }

  // Header & sidebar metadata (updated dynamically on live sync)
  function getChangedInfo(path) {
    return live?.state?.changedFiles?.[path] || null;
  }

  function formatDiffBadge(info) {
    if (!info) return "";
    if (info.status === "added") return `<span class="diff-pill added">NEW${info.additions ? ` +${info.additions}` : ""}</span>`;
    if (info.status === "removed") return `<span class="diff-pill removed">DEL${info.deletions ? ` -${info.deletions}` : ""}</span>`;
    const delta = `+${info.additions}/-${info.deletions}`;
    return `<span class="diff-pill modified">${delta}</span>`;
  }

  function renderHotspotSidebar() {
    $("hotspot-list").innerHTML = data.hotspots
      .slice(0, 7)
      .map((h) => {
        const diff = getChangedInfo(h.path);
        return `
    <div class="hotspot-item" data-file="${esc(h.path)}" title="${esc(h.path)}">
      <span class="mono">${esc(h.path.split("/").pop())}</span>
      <span style="display:flex;align-items:center;gap:4px;flex-shrink:0">
        ${diff ? formatDiffBadge(diff) : ""}
        <span class="loc">${h.lines.toLocaleString()} L</span>
      </span>
    </div>
  `;
      })
      .join("");
  }

  function renderBranchSelect() {
    const sel = $("branch-select");
    if (!sel || !live) return;
    const current = live.state.branch;
    const options = live.state.branches.length ? live.state.branches : [current];
    sel.innerHTML = options
      .map((b) => `<option value="${esc(b)}"${b === current ? " selected" : ""}>${esc(b)}</option>`)
      .join("");
  }

  function refreshHeaderMeta() {
    const st = live?.state;
    const refLabel = st ? `${st.branch} @ ${data.head_sha}` : `${data.latest_tag} (${data.head_sha})`;
    $("meta-sub").textContent = `${data.repo_name} · ${refLabel}`;

    const tagEl = $("topbar-tag");
    const status = st?.status || "idle";
    tagEl.className = "topbar-tag";
    if (status === "live") tagEl.classList.add("is-live");
    else if (status === "offline" || status === "ratelimited") tagEl.classList.add("is-offline");

    const dotCls = status === "checking" ? "status-dot checking" : "status-dot";
    const statusText = st ? st.message : `Indexed ${data.generated_at}`;
    const hydrateSuffix = st?.pendingHydrateCount > 0 ? ` · syncing ${st.hydratedCount}/${st.hydratedCount + st.pendingHydrateCount}` : "";
    tagEl.innerHTML = `<span class="${dotCls}" aria-hidden="true"></span><span>${esc(statusText + hydrateSuffix)}</span>`;
    const tooltipParts = [`Snapshot: ${data.latest_tag} (${live?.snapshot.headSha || data.head_sha})`];
    if (st?.lastCheckedAt) tooltipParts.push(`Checked: ${st.lastCheckedAt.toLocaleTimeString()}`);
    if (st?.rateLimit?.remaining !== null && st?.rateLimit?.remaining !== undefined) {
      tooltipParts.push(`GitHub API quota: ${st.rateLimit.remaining}/${st.rateLimit.limit}`);
    }
    if (st?.lastError) tooltipParts.push(`Note: ${st.lastError}`);
    tagEl.title = tooltipParts.join(" · ");

    const changedCount = st ? Object.keys(st.changedFiles).length : 0;
    const stats = [
      ["Files", data.totals.files.toLocaleString()],
      ["Lines", data.totals.lines.toLocaleString()],
      ["Modules", data.totals.modules.toLocaleString()],
      ["Indexed Functions", data.totals.symbols.toLocaleString()],
    ];
    let pillsHtml = stats
      .map(([k, v]) => `<div class="stat-pill"><strong>${esc(v)}</strong> ${esc(k)}</div>`)
      .join("");
    if (changedCount > 0) {
      pillsHtml += `<div class="stat-pill delta-pill"><strong>${changedCount}</strong> Live Changed</div>`;
    }
    $("stats-row").innerHTML = pillsHtml;

    const autoBtn = $("autosync-btn");
    if (autoBtn && st) {
      autoBtn.setAttribute("aria-pressed", st.autoSync ? "true" : "false");
      autoBtn.textContent = st.autoSync ? "Auto: ON" : "Auto: OFF";
    }
    renderBranchSelect();
    renderPinnedList();
    renderHotspotSidebar();
  }

  function handleLiveUpdate() {
    refreshHeaderMeta();
    // Avoid clobbering focus/cursor when user is actively typing in global search or file filter
    if (!$("view-search").classList.contains("hidden")) return;
    if (currentTab === "architecture") renderArchitecture();
    else if (currentTab === "releases") renderReleases();
    else if (currentTab === "health") renderHealth();
    else if (currentTab === "xray") {
      const filterEl = $("file-filter");
      const filterVal = filterEl ? filterEl.value : "";
      const filterFocused = document.activeElement === filterEl;
      if (filterFocused) {
        renderXrayFileList(filterVal);
      } else {
        const selObj = data.files.find((f) => f.path === selectedFile);
        if (selObj || live?.state?.removedFiles?.includes(selectedFile)) {
          renderXray(filterVal);
        }
      }
    }
  }

  $("copy-link-btn").addEventListener("click", () => {
    syncHash();
    copyText(window.location.href, $("copy-link-btn"), "Copy Link");
  });

  $("refresh-live-btn").addEventListener("click", () => {
    if (!live) return;
    live.sync(live.state.branch, { force: true, showChecking: true });
    if (currentTab === "xray" && selectedFile) {
      ensureLiveFileLoaded(selectedFile, true);
    }
  });

  $("autosync-btn").addEventListener("click", () => {
    if (!live) return;
    live.setAutoSync(!live.state.autoSync);
  });

  $("branch-select").addEventListener("focus", () => live?.loadBranches());
  $("branch-select").addEventListener("change", (e) => {
    if (!live) return;
    live.sync(e.target.value, { force: true, showChecking: true });
    syncHash();
  });

  // Pinned & Hotspot shortcuts in sidebar
  $("pinned-list").addEventListener("click", (e) => {
    const unpinBtn = e.target.closest("[data-unpin]");
    if (unpinBtn) {
      e.stopPropagation();
      togglePin(unpinBtn.dataset.unpin);
      return;
    }
    const item = e.target.closest(".pinned-item");
    if (item) openFileXray(item.dataset.file);
  });

  $("hotspot-list").addEventListener("click", (e) => {
    const item = e.target.closest(".hotspot-item");
    if (item) openFileXray(item.dataset.file);
  });

  // Navigation
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      $("global-search").value = "";
      $("search-clear").classList.add("hidden");
      switchTab(btn.dataset.tab);
    });
  });

  function switchTab(tab) {
    currentTab = tab;
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    ["search", "architecture", "xray", "traces", "releases", "health"].forEach((t) => {
      $(`view-${t}`).classList.toggle("hidden", t !== tab);
    });
    if (tab === "architecture") renderArchitecture();
    if (tab === "xray") renderXray();
    if (tab === "traces") renderTraces();
    if (tab === "releases") renderReleases();
    if (tab === "health") renderHealth();
    syncHash();
  }

  function openFileXray(path, line = null, highlightQuery = "", showDiff = false) {
    selectedFile = path;
    selectedLine = line ? Number(line) : null;
    xrayShowFullFile = false;
    xrayShowDiff = Boolean(showDiff);
    xrayFetchError = "";
    if (highlightQuery) lastSearchQuery = highlightQuery;
    $("global-search").value = "";
    $("search-clear").classList.add("hidden");
    switchTab("xray");
    ensureLiveFileLoaded(path, false);
  }

  async function ensureLiveFileLoaded(path, force = false) {
    if (!live || !path) return;
    const fObj = data.files.find((f) => f.path === path);
    const diffInfo = getChangedInfo(path);
    const needsFetch =
      force ||
      (fObj && fObj.livePending) ||
      (!Object.prototype.hasOwnProperty.call(sources, path) && !live.state.removedFiles.includes(path)) ||
      (diffInfo && diffInfo.status !== "removed" && (!fObj || !fObj.liveSource || (diffInfo.blobSha && fObj.blobSha !== diffInfo.blobSha)));
    if (!needsFetch) return;

    xrayFetchingFile = path;
    xrayFetchError = "";
    if (currentTab === "xray" && selectedFile === path) {
      renderXray($("file-filter")?.value || "");
    }
    try {
      await live.fetchLiveFile(path, force);
    } catch (err) {
      xrayFetchError = err?.message || "Failed to fetch live file from GitHub";
    } finally {
      if (xrayFetchingFile === path) xrayFetchingFile = "";
      if (currentTab === "xray" && selectedFile === path) {
        renderXray($("file-filter")?.value || "");
      }
    }
  }

  function renderUnifiedPatch(patch) {
    const lines = String(patch || "").split(/\r?\n/);
    let html = `<div class="code-preview" id="code-preview-box">`;
    lines.forEach((ln, idx) => {
      let cls = "code-line";
      if (ln.startsWith("@@")) cls += " diff-hunk";
      else if (ln.startsWith("+")) cls += " diff-add";
      else if (ln.startsWith("-")) cls += " diff-del";
      html += `<div class="${cls}"><span class="code-ln">${idx + 1}</span><span class="code-txt">${esc(ln)}</span></div>`;
    });
    html += `</div>`;
    return html;
  }

  function renderCodeSnippet(path, ext, targetLine, fullFile = false, query = "", fObj = null) {
    const diffInfo = getChangedInfo(path);
    const hasPatch = Boolean(diffInfo && diffInfo.patch);
    const isFetching = xrayFetchingFile === path;
    const hasSource = Object.prototype.hasOwnProperty.call(sources, path);

    const toolbarStart = `
      <div class="code-toolbar">
        <div class="section-label" style="margin:0;display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          ${xrayShowDiff && hasPatch
            ? `Live Unified Diff vs Snapshot (${diffInfo.additions ? `+${diffInfo.additions}` : "+0"}/-${diffInfo.deletions || 0})`
            : isFetching
              ? `Loading live lines from GitHub…`
              : !hasSource
                ? `Source unavailable`
                : (() => {
                    const rawSrc = sources[path];
                    const lines = rawSrc ? rawSrc.split(/\r?\n/) : [];
                    const total = lines.length;
                    const start = fullFile ? 1 : Math.max(1, (targetLine || 1) - 16);
                    const end = fullFile ? total : Math.min(total, (targetLine || 1) + 24);
                    return total === 0
                      ? `Empty file (0 lines)`
                      : fullFile
                        ? `Full File (${total.toLocaleString()} lines)`
                        : `Code Preview · Lines ${start}–${end} of ${total.toLocaleString()}`;
                  })()}
          ${fObj?.liveSource ? `<span class="diff-pill live">● LIVE</span>` : ""}
        </div>
        <div class="code-toolbar-actions">
          <input id="goto-line-input" class="goto-line-input" type="number" min="1" placeholder="Line #" aria-label="Go to line number" value="${targetLine ? esc(targetLine) : ""}" />
          ${hasPatch ? `<button class="btn-sm ${xrayShowDiff ? "active" : ""}" type="button" id="toggle-diff-btn">${xrayShowDiff ? "Code View" : "View Diff"}</button>` : ""}
          <button class="btn-sm btn-live" type="button" id="fetch-live-file-btn" title="Re-fetch this file directly from GitHub">↻ Live</button>
          ${!xrayShowDiff && hasSource ? `<button class="btn-sm ${fullFile ? "active" : ""}" type="button" id="toggle-full-code">${fullFile ? "Context" : "Full File"}</button>` : ""}
          <button class="btn-sm" type="button" id="copy-snippet-btn">Copy</button>
          ${live ? `<a class="btn-sm" href="${esc(live.getGitHubBlobUrl(path, targetLine))}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>` : ""}
        </div>
      </div>
    `;

    if (xrayFetchError && selectedFile === path) {
      return toolbarStart + `<div class="code-preview"><div class="code-empty" style="color:var(--red)">Live fetch error: ${esc(xrayFetchError)} — showing cached snapshot if available.</div></div>`;
    }
    if (xrayShowDiff && hasPatch) {
      renderCodeSnippet._lastSnippet = diffInfo.patch;
      return toolbarStart + renderUnifiedPatch(diffInfo.patch);
    }
    if (!hasSource) {
      renderCodeSnippet._lastSnippet = "";
      return toolbarStart + `<div class="code-preview"><div class="code-empty">${isFetching ? "Fetching real-time code lines from raw.githubusercontent.com…" : "Click ↻ Live to load this file from GitHub."}</div></div>`;
    }
    const rawSrc = sources[path];
    if (!rawSrc) {
      renderCodeSnippet._lastSnippet = "";
      return toolbarStart + `<div class="code-preview"><div class="code-empty">(Empty file — 0 lines)</div></div>`;
    }
    const lines = rawSrc.split(/\r?\n/);
    const total = lines.length;
    const start = fullFile ? 1 : Math.max(1, (targetLine || 1) - 16);
    const end = fullFile ? total : Math.min(total, (targetLine || 1) + 24);
    const snippetLines = lines.slice(start - 1, end);

    let html = toolbarStart + `<div class="code-preview" id="code-preview-box">`;
    for (let ln = start; ln <= end; ln++) {
      const cls = targetLine && ln === targetLine ? "code-line hl" : "code-line";
      const rendered = renderHighlightedCodeLine(lines[ln - 1] ?? "", ext, query);
      html += `<div class="${cls}" data-ln="${ln}"><span class="code-ln">${ln}</span><span class="code-txt">${rendered}</span></div>`;
    }
    html += "</div>";
    renderCodeSnippet._lastSnippet = snippetLines.join("\n");
    return html;
  }

  function renderLiveChangesCard() {
    const st = live?.state;
    if (!st) return "";
    const changedEntries = Object.entries(st.changedFiles || {});
    if (!changedEntries.length && !st.liveCommits.length) return "";
    return `
      <div class="card live-changes-card">
        <h3>
          <span>Live Changes on ${esc(st.branch)} @ ${esc(st.liveShortSha)}</span>
          <span class="badge">${st.aheadBy ? `+${st.aheadBy} commit${st.aheadBy === 1 ? "" : "s"}` : "Branch diff"} vs snapshot ${esc(live.snapshot.headSha)}</span>
        </h3>
        ${st.liveCommits.length ? `
          <ul class="commit-list">
            ${st.liveCommits.slice(0, 10).map((c) => `<li><a class="commit-link" href="${esc(live.getGitHubCommitUrl(c.sha))}" target="_blank" rel="noopener noreferrer">${esc(c.sha)}</a> ${esc(c.message)} <span style="color:var(--muted)">(${esc(c.date)})</span></li>`).join("")}
          </ul>
        ` : ""}
        <div class="chip-row">
          ${changedEntries.slice(0, 30).map(([p, info]) => `<span class="chip file-jump" data-file="${esc(p)}" data-diff="${info.patch ? "1" : "0"}" title="${esc(p)}">${esc(p.split("/").pop())} ${formatDiffBadge(info)}</span>`).join("")}
          ${changedEntries.length > 30 ? `<span class="chip static">+${changedEntries.length - 30} more</span>` : ""}
        </div>
      </div>
    `;
  }

  function renderArchitecture() {
    const el = $("view-architecture");
    const graph = data.cmake_graph;
    const activeNode = graph?.nodes?.find((n) => n.id === selectedLayerNode) || null;
    const upstreamSet = new Set(activeNode ? activeNode.depends_on : []);
    const downstreamSet = new Set(activeNode ? activeNode.used_by : []);

    const visibleModules = selectedModuleFilter
      ? data.modules.filter((m) => m.id === selectedModuleFilter)
      : data.modules;

    el.innerHTML = `
      <h2 class="view-title">Architecture Map</h2>
      <p class="view-sub">Every subsystem in <strong>${esc(data.repo_name)}</strong> (${esc(live?.state?.branch || "main")} @ <code>${esc(data.head_sha)}</code>), its strict acyclic CMake dependency layer, and live file line counts.</p>

      ${renderLiveChangesCard()}

      ${graph && graph.layers ? `
        <div class="card layer-explorer">
          <div class="layer-header">
            <div>
              <h3 style="margin:0">CMake Dependency Layer Explorer</h3>
              <p style="margin:2px 0 0;font-size:12.5px;color:var(--muted)">Click any target to inspect its upstream dependencies, downstream consumers, and filter modules below.</p>
            </div>
            <div class="layer-legend">
              <span><span class="legend-dot" style="background:var(--accent)"></span>Selected</span>
              <span><span class="legend-dot" style="background:var(--blue)"></span>Depends On</span>
              <span><span class="legend-dot" style="background:var(--green)"></span>Used By</span>
            </div>
          </div>
          <div class="layer-stack">
            ${graph.layers
              .map((layer) => `
                <div class="layer-row">
                  <div class="layer-label"><span>L${layer.level}</span>${esc(layer.name)}</div>
                  <div class="layer-nodes">
                    ${layer.nodes
                      .map((nid) => {
                        const n = graph.nodes.find((x) => x.id === nid);
                        let cls = "layer-node";
                        if (activeNode) {
                          if (nid === activeNode.id) cls += " active";
                          else if (upstreamSet.has(nid)) cls += " upstream";
                          else if (downstreamSet.has(nid)) cls += " downstream";
                          else cls += " dimmed";
                        }
                        return `<button class="${cls}" type="button" data-node="${esc(nid)}" data-mod="${esc(n?.module || nid)}">${esc(nid)}</button>`;
                      })
                      .join("")}
                  </div>
                </div>
              `)
              .join("")}
          </div>
        </div>
      ` : ""}

      ${selectedModuleFilter ? `
        <div class="filter-banner">
          <span>Filtering modules by <strong>${esc(selectedModuleFilter)}</strong>${activeNode ? ` (<code>${esc(activeNode.id)}</code>)` : ""}</span>
          <button class="btn-sm" type="button" id="clear-module-filter">Show All Modules</button>
        </div>
      ` : ""}

      <div class="grid-2">
        ${visibleModules
          .map(
            (m) => `
          <div class="card ${selectedModuleFilter === m.id ? "card-focus" : ""}">
            <h3>
              <span>${esc(m.id)}</span>
              <span class="badge">${esc(m.layer)} · ${m.total_lines.toLocaleString()} L</span>
            </h3>
            <p><strong>${esc(m.title)}:</strong> ${esc(m.summary)}</p>
            ${m.depends_on.length ? `
              <div class="section-label">Depends On</div>
              <div class="chip-row">${m.depends_on.map((d) => `<span class="chip dep mod-jump" data-mod="${esc(d)}">${esc(d)}</span>`).join("")}</div>
            ` : ""}
            ${m.used_by.length ? `
              <div class="section-label" style="margin-top:10px">Used By</div>
              <div class="chip-row">${m.used_by.map((u) => `<span class="chip rev mod-jump" data-mod="${esc(u)}">${esc(u)}</span>`).join("")}</div>
            ` : ""}
            <div class="section-label" style="margin-top:10px">Files (${m.file_count})</div>
            <div class="chip-row">
              ${m.files.slice(0, 12).map((f) => `<span class="chip file-jump" data-file="${esc(f)}">${esc(f.split("/").pop())}</span>`).join("")}
              ${m.files.length > 12 ? `<span class="chip static">+${m.files.length - 12} more</span>` : ""}
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;

    el.querySelectorAll(".layer-node").forEach((btn) =>
      btn.addEventListener("click", () => {
        if (selectedLayerNode === btn.dataset.node) {
          selectedLayerNode = null;
          selectedModuleFilter = null;
        } else {
          selectedLayerNode = btn.dataset.node;
          selectedModuleFilter = btn.dataset.mod;
        }
        syncHash();
        renderArchitecture();
      })
    );
    el.querySelectorAll(".mod-jump").forEach((c) =>
      c.addEventListener("click", () => {
        const mod = c.dataset.mod;
        selectedModuleFilter = selectedModuleFilter === mod ? null : mod;
        const node = data.cmake_graph?.nodes?.find((n) => n.module === selectedModuleFilter);
        selectedLayerNode = node ? node.id : null;
        syncHash();
        renderArchitecture();
      })
    );
    const clearBtn = $("clear-module-filter");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        selectedLayerNode = null;
        selectedModuleFilter = null;
        syncHash();
        renderArchitecture();
      });
    }
    el.querySelectorAll(".file-jump").forEach((c) =>
      c.addEventListener("click", () => openFileXray(c.dataset.file, null, "", c.dataset.diff === "1"))
    );
  }

  function renderXrayFileList(filterText = "") {
    const listEl = $("file-list");
    if (!listEl) return;
    const fObj = data.files.find((f) => f.path === selectedFile) || data.files[0];
    const q = filterText.trim().toLowerCase();
    const filteredFiles = data.files.filter((f) => !q || f.path.toLowerCase().includes(q));
    listEl.innerHTML = filteredFiles.length
      ? filteredFiles
          .map((f) => {
            const diff = getChangedInfo(f.path);
            return `
        <div class="file-row ${fObj && f.path === fObj.path ? "active" : ""}" data-file="${esc(f.path)}" title="${esc(f.path)}">
          <span>${esc(f.path)}</span>
          <span style="display:flex;align-items:center;gap:4px">${diff ? formatDiffBadge(diff) : ""}${f.lines}</span>
        </div>
      `;
          })
          .join("")
      : `<p class="empty-hint" style="padding:6px 4px">No files match "${esc(filterText)}".</p>`;

    listEl.querySelectorAll(".file-row").forEach((r) =>
      r.addEventListener("click", () => {
        selectedFile = r.dataset.file;
        selectedLine = null;
        xrayShowFullFile = false;
        xrayShowDiff = false;
        xrayFetchError = "";
        renderXray($("file-filter")?.value || "");
        syncHash();
        ensureLiveFileLoaded(selectedFile, false);
      })
    );
  }

  function renderXray(filterText = "") {
    const el = $("view-xray");
    const exactMatch = data.files.find((f) => f.path === selectedFile);
    const fObj = exactMatch || data.files[0];
    if (!fObj) {
      el.innerHTML = `<div class="card"><p>No indexed files found.</p></div>`;
      return;
    }
    const maxSpan = Math.max(1, ...(fObj.symbols || []).map((s) => s.span));
    const pinned = isPinned(fObj.path);
    const diffInfo = getChangedInfo(fObj.path);

    el.innerHTML = `
      <h2 class="view-title">File X-Ray</h2>
      <p class="view-sub">Inspect live code lines, diffs, function outlines, line numbers, and module dependencies.</p>
      <div class="xray-layout">
        <div class="file-picker">
          <input id="file-filter" type="text" aria-label="Filter files" placeholder="Filter ${data.files.length} files…" value="${esc(filterText)}" />
          <div id="file-list"></div>
        </div>
        <div class="card">
          ${!exactMatch && selectedFile ? `<p style="color:var(--red);margin-bottom:10px">Note: <code>${esc(selectedFile)}</code> is not in the current branch tree; showing <code>${esc(fObj.path)}</code>.</p>` : ""}
          <h3>
            <span class="mono" style="word-break:break-all">${esc(fObj.path)}</span>
            <div class="xray-header-actions">
              ${diffInfo ? formatDiffBadge(diffInfo) : ""}
              <button class="btn-sm ${pinned ? "active" : ""}" type="button" id="pin-file-btn">${pinned ? "★ Pinned" : "☆ Pin"}</button>
              <span class="badge">${fObj.lines.toLocaleString()} lines · ${fObj.symbol_count} symbols</span>
            </div>
          </h3>
          ${fObj.deps.length ? `
            <div class="chip-row" style="margin-bottom:12px">
              ${fObj.deps.map((d) => `<span class="chip dep">uses ${esc(d)}</span>`).join("")}
            </div>
          ` : ""}
          ${renderCodeSnippet(fObj.path, fObj.ext, selectedLine, xrayShowFullFile, lastSearchQuery, fObj)}
          ${fObj.symbols.length ? `
            <div class="table-wrap" tabindex="0" role="region" aria-label="Symbol outline">
              <table class="symbol-table">
                <thead><tr><th scope="col">Line</th><th scope="col">Function / Method</th><th scope="col">Size</th><th scope="col">Context</th></tr></thead>
                <tbody>
                  ${fObj.symbols
                    .map(
                      (s) => `
                    <tr class="line-jump" data-file="${esc(fObj.path)}" data-line="${s.line}" style="cursor:pointer">
                      <td class="mono" style="color:var(--accent)">L${s.line}</td>
                      <td class="mono">${esc(s.name)}</td>
                      <td>
                        <div class="bar-wrap" title="~${s.span} lines">
                          <div class="bar-fill" style="width:${Math.min(100, Math.round((s.span / maxSpan) * 100))}%"></div>
                        </div>
                      </td>
                      <td style="color:var(--muted)">${esc(s.doc || "—")}</td>
                    </tr>
                  `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          ` : `<p style="margin-top:8px">No C++/Objective-C++/Rust/Kotlin function definitions extracted for this file (header, shader, config, or documentation). Use the live preview above to read it.</p>`}
        </div>
      </div>
    `;

    renderXrayFileList(filterText);

    // Preserve focus & cursor position in #file-filter by only updating #file-list
    $("file-filter").addEventListener("input", (e) => renderXrayFileList(e.target.value));
    $("pin-file-btn").addEventListener("click", () => togglePin(fObj.path));

    const toggleFullBtn = $("toggle-full-code");
    if (toggleFullBtn) {
      toggleFullBtn.addEventListener("click", () => {
        xrayShowFullFile = !xrayShowFullFile;
        renderXray($("file-filter")?.value || "");
      });
    }
    const toggleDiffBtn = $("toggle-diff-btn");
    if (toggleDiffBtn) {
      toggleDiffBtn.addEventListener("click", () => {
        xrayShowDiff = !xrayShowDiff;
        renderXray($("file-filter")?.value || "");
      });
    }
    const fetchLiveBtn = $("fetch-live-file-btn");
    if (fetchLiveBtn) {
      fetchLiveBtn.addEventListener("click", () => ensureLiveFileLoaded(fObj.path, true));
    }
    const gotoInput = $("goto-line-input");
    if (gotoInput) {
      gotoInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          const ln = parseInt(gotoInput.value, 10);
          if (Number.isFinite(ln) && ln >= 1) {
            selectedLine = Math.min(Math.max(1, ln), Math.max(1, fObj.lines));
            xrayShowDiff = false;
            renderXray($("file-filter")?.value || "");
            syncHash();
          }
        }
      });
    }
    const copyBtn = $("copy-snippet-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        copyText(renderCodeSnippet._lastSnippet || "", copyBtn, "Copy");
      });
    }

    el.querySelectorAll(".line-jump").forEach((r) =>
      r.addEventListener("click", () => {
        selectedFile = r.dataset.file;
        selectedLine = Number(r.dataset.line);
        xrayShowDiff = false;
        lastSearchQuery = "";
        renderXray($("file-filter")?.value || "");
        syncHash();
      })
    );

    // Scroll highlighted line into view inside code-preview-box
    const hlLine = el.querySelector("#code-preview-box .code-line.hl");
    if (hlLine) {
      requestAnimationFrame(() => hlLine.scrollIntoView({ block: "center", behavior: "smooth" }));
    }
  }

  function findSymbolLine(filePath, symbolHint) {
    const fObj = data.files.find((f) => f.path === filePath);
    if (!fObj || !fObj.symbols || !symbolHint) return null;
    const lower = symbolHint.toLowerCase();
    const sym = fObj.symbols.find((s) => lower.includes(s.name.toLowerCase()) || s.name.toLowerCase().includes(lower));
    return sym ? sym.line : null;
  }

  function renderTraces() {
    const el = $("view-traces");
    el.innerHTML = `
      <h2 class="view-title">Feature-to-Code Tracer</h2>
      <p class="view-sub">Follow how major gameplay, AI, and engine features travel from input to screen. Click any step to open that file &amp; symbol in File X-Ray.</p>
      ${data.traces
        .map(
          (tr) => `
        <div class="card trace-card" id="trace-${esc(tr.id)}">
          <h3>
            <span>${esc(tr.title)}</span>
            <span class="badge">${esc(tr.category)}</span>
          </h3>
          <p>${esc(tr.summary)}</p>
          <div class="trace-steps">
            ${tr.steps
              .map((st, i) => {
                const ln = findSymbolLine(st.file, st.symbol);
                return `
              <div class="trace-step" data-file="${esc(st.file)}" ${ln ? `data-line="${ln}"` : ""}>
                <div class="step-num">${i + 1}</div>
                <div>
                  <div><strong>${esc(st.symbol)}</strong> · <span class="mono" style="color:var(--blue);font-size:12px">${esc(st.file)}${ln ? `:${ln}` : ""}</span></div>
                  <div style="color:var(--muted);font-size:12.5px;margin-top:2px">${esc(st.role)}</div>
                </div>
              </div>
            `;
              })
              .join("")}
          </div>
        </div>
      `
        )
        .join("")}
    `;
    el.querySelectorAll(".trace-step").forEach((s) =>
      s.addEventListener("click", () => openFileXray(s.dataset.file, s.dataset.line || null))
    );
  }

  function renderReleases() {
    const el = $("view-releases");
    el.innerHTML = `
      <h2 class="view-title">Release Diff Explorer</h2>
      <p class="view-sub">Every tagged release, its commits, and the exact files it touched — plus live changes ahead of the snapshot.</p>
      ${renderLiveChangesCard()}
      ${data.releases
        .map(
          (r) => `
        <div class="card trace-card">
          <h3>
            <span>${esc(r.tag)} — ${esc(r.title)}</span>
            <span class="badge">${esc(r.date)}</span>
          </h3>
          <p class="mono">${esc(r.summary || "Tagged release")}</p>
          ${r.commits.length ? `<ul class="commit-list">${r.commits.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>` : ""}
          <div class="chip-row">
            ${r.touched_files.map((tf) => `<span class="chip file-jump" data-file="${esc(tf.file)}">${esc(tf.file)} (${esc(tf.changes)})</span>`).join("")}
          </div>
        </div>
      `
        )
        .join("")}
    `;
    el.querySelectorAll(".file-jump").forEach((c) =>
      c.addEventListener("click", () => openFileXray(c.dataset.file, null, "", c.dataset.diff === "1"))
    );
  }

  function renderHealth() {
    const el = $("view-health");
    const maxLoc = Math.max(1, ...data.hotspots.map((h) => h.lines));
    el.innerHTML = `
      <h2 class="view-title">Codebase Health &amp; Size Hotspots</h2>
      <p class="view-sub">Largest source files (live line counts) to watch for modular splitting and refactoring.</p>
      <div class="card">
        <div class="table-wrap" tabindex="0" role="region" aria-label="Codebase size hotspots">
          <table class="symbol-table">
            <thead><tr><th scope="col">File</th><th scope="col">Module</th><th scope="col">Lines</th><th scope="col">Functions</th><th scope="col">Relative Size</th></tr></thead>
            <tbody>
              ${data.hotspots
                .map(
                  (h) => `
                <tr class="file-jump" data-file="${esc(h.path)}" style="cursor:pointer">
                  <td class="mono" style="color:var(--blue)">${esc(h.path)}</td>
                  <td class="mono">${esc(h.module)}</td>
                  <td class="mono" style="color:var(--accent)">${h.lines.toLocaleString()}</td>
                  <td class="mono">${h.symbol_count}</td>
                  <td>
                    <div class="bar-wrap" style="width:140px">
                      <div class="bar-fill" style="width:${Math.round((h.lines / maxLoc) * 100)}%"></div>
                    </div>
                  </td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
    el.querySelectorAll(".file-jump").forEach((r) => r.addEventListener("click", () => openFileXray(r.dataset.file)));
  }

  // Global search
  function runGlobalSearch(rawQuery) {
    const rawTrimmed = rawQuery.trim();
    const q = rawTrimmed.toLowerCase();
    $("search-clear").classList.toggle("hidden", !rawTrimmed);
    searchNavIndex = -1;

    if (!q) {
      lastSearchQuery = "";
      switchTab(currentTab);
      return;
    }
    lastSearchQuery = rawTrimmed;
    ["architecture", "xray", "traces", "releases", "health"].forEach((t) => $(`view-${t}`).classList.add("hidden"));
    const el = $("view-search");
    el.classList.remove("hidden");
    syncHash();

    const fileHits = data.files.filter((f) => f.path.toLowerCase().includes(q)).slice(0, 15);
    const symHits = [];
    for (const f of data.files) {
      for (const s of f.symbols || []) {
        if (s.name.toLowerCase().includes(q) || (s.doc && s.doc.toLowerCase().includes(q))) {
          symHits.push({ file: f.path, ...s });
          if (symHits.length >= 30) break;
        }
      }
      if (symHits.length >= 30) break;
    }
    const traceHits = data.traces.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.steps.some((st) => st.symbol.toLowerCase().includes(q) || st.role.toLowerCase().includes(q))
    );
    const lineHits = [];
    if (q.length >= 2) {
      for (const f of data.files) {
        const src = sources[f.path];
        if (!src) continue;
        const lines = src.split(/\r?\n/);
        for (let i = 0; i < lines.length; i++) {
          if (lines[i].toLowerCase().includes(q)) {
            lineHits.push({ file: f.path, line: i + 1, text: lines[i].trim().slice(0, 140) });
            if (lineHits.length >= 150) break;
          }
        }
        if (lineHits.length >= 150) break;
      }
    }

    el.innerHTML = `
      <h2 class="view-title">Search Results for "${esc(rawTrimmed)}"</h2>
      <p class="view-sub">${fileHits.length} files · ${symHits.length} functions · ${lineHits.length}${lineHits.length >= 150 ? "+" : ""} code lines · ${traceHits.length} feature traces${live?.state?.pendingHydrateCount > 0 ? " · (live files still syncing…)" : ""} (use <kbd>↑</kbd> <kbd>↓</kbd> and <kbd>Enter</kbd> to jump)</p>
      <div class="grid-2">
        <div class="card">
          <h3>Matching Files</h3>
          <div class="chip-row">
            ${fileHits.length ? fileHits.map((f) => `<span class="chip file-jump search-nav-item" data-file="${esc(f.path)}">${highlightMatch(f.path, rawTrimmed)} (${f.lines} L)</span>`).join("") : "<p>No matching files.</p>"}
          </div>
        </div>
        <div class="card">
          <h3>Matching Feature Traces</h3>
          ${traceHits.length ? traceHits.map((t) => `<p class="trace-jump search-nav-item" data-trace="${esc(t.id)}" style="cursor:pointer;padding:4px 6px;border-radius:6px"><strong>${highlightMatch(t.title, rawTrimmed)}:</strong> ${highlightMatch(t.summary, rawTrimmed)}</p>`).join("") : "<p>No matching feature traces.</p>"}
        </div>
      </div>
      <div class="card" style="margin-top:14px">
        <h3>Matching Functions / Methods</h3>
        ${symHits.length ? `
          <div class="table-wrap">
            <table class="symbol-table">
              <thead><tr><th>Function</th><th>File</th><th>Line</th><th>Context</th></tr></thead>
              <tbody>
                ${symHits
                  .map(
                    (s) => `
                  <tr class="file-jump search-nav-item" data-file="${esc(s.file)}" data-line="${s.line}" style="cursor:pointer">
                    <td class="mono">${highlightMatch(s.name, rawTrimmed)}</td>
                    <td class="mono" style="color:var(--blue)">${esc(s.file)}</td>
                    <td class="mono" style="color:var(--accent)">L${s.line}</td>
                    <td style="color:var(--muted)">${highlightMatch(s.doc || "—", rawTrimmed)}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        ` : "<p>No matching symbols.</p>"}
      </div>
      <div class="card" style="margin-top:14px">
        <h3>Matching Code Lines &amp; Comments (Full-Text Search)</h3>
        ${lineHits.length ? `
          <div class="table-wrap">
            <table class="symbol-table">
              <thead><tr><th>File</th><th>Line</th><th>Code</th></tr></thead>
              <tbody>
                ${lineHits
                  .map(
                    (h) => `
                  <tr class="file-jump search-nav-item" data-file="${esc(h.file)}" data-line="${h.line}" style="cursor:pointer">
                    <td class="mono" style="color:var(--blue)">${esc(h.file)}</td>
                    <td class="mono" style="color:var(--accent)">L${h.line}</td>
                    <td class="mono" style="color:#e6edf3">${highlightMatch(h.text, rawTrimmed)}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        ` : q.length < 2 ? "<p>Type at least 2 characters to search inside all code lines.</p>" : "<p>No matching code lines.</p>"}
      </div>
    `;

    el.querySelectorAll(".file-jump").forEach((c) =>
      c.addEventListener("click", () => openFileXray(c.dataset.file, c.dataset.line || null, rawTrimmed))
    );
    el.querySelectorAll(".trace-jump").forEach((t) =>
      t.addEventListener("click", () => {
        $("global-search").value = "";
        $("search-clear").classList.add("hidden");
        switchTab("traces");
        const target = $(`trace-${t.dataset.trace}`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      })
    );
  }

  $("global-search").addEventListener("input", (e) => runGlobalSearch(e.target.value));
  $("search-clear").addEventListener("click", () => {
    $("global-search").value = "";
    runGlobalSearch("");
    $("global-search").focus();
  });

  // Keyboard shortcuts: / to focus search, Esc to clear/close, ArrowUp/ArrowDown + Enter to navigate search results
  document.addEventListener("keydown", (e) => {
    const activeEl = document.activeElement;
    const isTypingElsewhere =
      activeEl &&
      (activeEl.tagName === "INPUT" || activeEl.tagName === "TEXTAREA") &&
      activeEl !== $("global-search");

    if (e.key === "/" && !isTypingElsewhere && activeEl !== $("global-search")) {
      e.preventDefault();
      $("global-search").focus();
      $("global-search").select();
      return;
    }

    if (e.key === "Escape") {
      if ($("global-search").value.trim() || !$("view-search").classList.contains("hidden")) {
        e.preventDefault();
        $("global-search").value = "";
        $("global-search").blur();
        runGlobalSearch("");
        return;
      }
      if (currentTab === "architecture" && selectedModuleFilter) {
        selectedLayerNode = null;
        selectedModuleFilter = null;
        syncHash();
        renderArchitecture();
      }
      return;
    }

    const searchVisible = !$("view-search").classList.contains("hidden");
    if (searchVisible && (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter")) {
      const items = Array.from($("view-search").querySelectorAll(".search-nav-item"));
      if (!items.length) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        searchNavIndex = Math.min(items.length - 1, searchNavIndex + 1);
        items.forEach((it, idx) => it.classList.toggle("kb-active", idx === searchNavIndex));
        items[searchNavIndex].scrollIntoView({ block: "nearest" });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        searchNavIndex = Math.max(0, searchNavIndex - 1);
        items.forEach((it, idx) => it.classList.toggle("kb-active", idx === searchNavIndex));
        items[searchNavIndex].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter" && activeEl === $("global-search")) {
        e.preventDefault();
        const target = items[searchNavIndex >= 0 ? searchNavIndex : 0];
        if (target) target.click();
      }
    }
  });

  window.addEventListener("hashchange", applyHash);
  live = window.CODEMAP_LIVE?.createLiveController(data, sources, handleLiveUpdate) || null;
  refreshHeaderMeta();
  applyHash();
  if (live && !live.state.isSyncing && !live.state.lastCheckedAt) {
    live.sync(live.state.branch);
  }
})();
