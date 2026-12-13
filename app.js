(() => {
  const data = window.CODEMAP_DATA;
  if (!data) {
    document.body.innerHTML = "<p style='padding:24px'>Missing data/codemap_data.js — run <code>python3 scripts/index_repo.py</code>.</p>";
    return;
  }

  let currentTab = "architecture";
  let selectedFile = data.hotspots[0]?.path || data.files[0]?.path || "";

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Header & sidebar metadata
  $("meta-sub").textContent = `${data.repo_name} · ${data.latest_tag} (${data.head_sha})`;
  $("topbar-tag").textContent = `Indexed ${data.generated_at}`;
  $("stats-row").innerHTML = [
    ["Files", data.totals.files],
    ["Lines", data.totals.lines.toLocaleString()],
    ["Modules", data.totals.modules],
    ["Indexed Functions", data.totals.symbols.toLocaleString()],
  ].map(([k, v]) => `<div class="stat-pill"><strong>${v}</strong> ${k}</div>`).join("");

  // Hotspot shortcuts in sidebar
  $("hotspot-list").innerHTML = data.hotspots.slice(0, 7).map((h) => `
    <div class="hotspot-item" data-file="${esc(h.path)}">
      <span class="mono">${esc(h.path.split("/").pop())}</span>
      <span class="loc">${h.lines.toLocaleString()} L</span>
    </div>
  `).join("");
  $("hotspot-list").addEventListener("click", (e) => {
    const item = e.target.closest(".hotspot-item");
    if (item) openFileXray(item.dataset.file);
  });

  // Navigation
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      $("global-search").value = "";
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
  }

  function openFileXray(path, line = null) {
    selectedFile = path;
    selectedLine = line ? Number(line) : null;
    $("global-search").value = "";
    switchTab("xray");
  }

  function highlightMatch(text, query) {
    const safe = esc(text);
    if (!query) return safe;
    const re = new RegExp("(" + query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig");
    return safe.replace(re, '<mark class="match-hl">$1</mark>');
  }

  function renderCodeSnippet(path, targetLine, radius = 16) {
    const src = sources[path];
    if (!src || !targetLine) return "";
    const lines = src.split(/\r?\n/);
    const start = Math.max(1, targetLine - radius);
    const end = Math.min(lines.length, targetLine + radius);
    let html = `<div class="section-label" style="margin-bottom:6px">Code Preview around Line ${targetLine}</div><div class="code-preview">`;
    for (let ln = start; ln <= end; ln++) {
      const cls = ln === targetLine ? "code-line hl" : "code-line";
      html += `<div class="${cls}"><span class="code-ln">${ln}</span><span class="code-txt">${esc(lines[ln - 1] ?? "")}</span></div>`;
    }
    html += "</div>";
    return html;
  }

  function renderArchitecture() {
    const el = $("view-architecture");
    el.innerHTML = `
      <h2 class="view-title">Architecture Map</h2>
      <p class="view-sub">Every subsystem in <strong>${esc(data.repo_name)}</strong>, what it owns, what it depends on, and which files live inside it.</p>
      <div class="grid-2">
        ${data.modules.map((m) => `
          <div class="card">
            <h3>
              <span>${esc(m.id)}</span>
              <span class="badge">${esc(m.layer)} · ${m.total_lines.toLocaleString()} L</span>
            </h3>
            <p><strong>${esc(m.title)}:</strong> ${esc(m.summary)}</p>
            ${m.depends_on.length ? `
              <div class="section-label">Depends On</div>
              <div class="chip-row">${m.depends_on.map((d) => `<span class="chip dep">${esc(d)}</span>`).join("")}</div>
            ` : ""}
            ${m.used_by.length ? `
              <div class="section-label" style="margin-top:10px">Used By</div>
              <div class="chip-row">${m.used_by.map((u) => `<span class="chip rev">${esc(u)}</span>`).join("")}</div>
            ` : ""}
            <div class="section-label" style="margin-top:10px">Files (${m.file_count})</div>
            <div class="chip-row">
              ${m.files.slice(0, 10).map((f) => `<span class="chip file-jump" data-file="${esc(f)}">${esc(f.split("/").pop())}</span>`).join("")}
              ${m.files.length > 10 ? `<span class="chip">+${m.files.length - 10} more</span>` : ""}
            </div>
          </div>
        `).join("")}
      </div>
    `;
    el.querySelectorAll(".file-jump").forEach((c) => c.addEventListener("click", () => openFileXray(c.dataset.file)));
  }

  function renderXray(filterText = "") {
    const el = $("view-xray");
    const fObj = data.files.find((f) => f.path === selectedFile) || data.files[0];
    const maxSpan = Math.max(1, ...(fObj.symbols || []).map((s) => s.span));
    const filteredFiles = data.files.filter((f) =>
      !filterText || f.path.toLowerCase().includes(filterText.toLowerCase())
    );

    el.innerHTML = `
      <h2 class="view-title">File X-Ray</h2>
      <p class="view-sub">Inspect any file's function outline, line numbers, and module dependencies without scrolling through thousands of lines.</p>
      <div class="xray-layout">
        <div class="file-picker">
          <input id="file-filter" type="text" placeholder="Filter files…" value="${esc(filterText)}" />
          <div id="file-list">
            ${filteredFiles.map((f) => `
              <div class="file-row ${f.path === fObj.path ? "active" : ""}" data-file="${esc(f.path)}">
                <span>${esc(f.path)}</span>
                <span>${f.lines}</span>
              </div>
            `).join("")}
          </div>
        </div>
        <div class="card">
          <h3>
            <span class="mono">${esc(fObj.path)}</span>
            <span class="badge">${fObj.lines.toLocaleString()} lines · ${fObj.symbol_count} symbols</span>
          </h3>
          ${fObj.deps.length ? `
            <div class="chip-row" style="margin-bottom:12px">
              ${fObj.deps.map((d) => `<span class="chip dep">uses ${esc(d)}</span>`).join("")}
            </div>
          ` : ""}
          ${selectedLine ? renderCodeSnippet(fObj.path, selectedLine) : ""}
          ${fObj.symbols.length ? `
            <table class="symbol-table">
              <thead><tr><th>Line</th><th>Function / Method</th><th>Size</th><th>Context</th></tr></thead>
              <tbody>
                ${fObj.symbols.map((s) => `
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
                `).join("")}
              </tbody>
            </table>
          ` : `<p>No C++/Kotlin function definitions extracted for this file (header, config, shader, or documentation).</p>`}
        </div>
      </div>
    `;

    $("file-filter").addEventListener("input", (e) => renderXray(e.target.value));
    el.querySelectorAll(".file-row").forEach((r) => r.addEventListener("click", () => {
      selectedFile = r.dataset.file;
      selectedLine = null;
      renderXray($("file-filter").value);
    }));
    el.querySelectorAll(".line-jump").forEach((r) => r.addEventListener("click", () => {
      selectedFile = r.dataset.file;
      selectedLine = Number(r.dataset.line);
      renderXray($("file-filter").value);
    }));
  }

  function renderTraces() {
    const el = $("view-traces");
    el.innerHTML = `
      <h2 class="view-title">Feature-to-Code Tracer</h2>
      <p class="view-sub">Follow how major gameplay and engine features travel from input to screen. Click any step to open that file in File X-Ray.</p>
      ${data.traces.map((tr) => `
        <div class="card trace-card">
          <h3>
            <span>${esc(tr.title)}</span>
            <span class="badge">${esc(tr.category)}</span>
          </h3>
          <p>${esc(tr.summary)}</p>
          <div class="trace-steps">
            ${tr.steps.map((st, i) => `
              <div class="trace-step" data-file="${esc(st.file)}">
                <div class="step-num">${i + 1}</div>
                <div>
                  <div><strong>${esc(st.symbol)}</strong> · <span class="mono" style="color:var(--blue);font-size:12px">${esc(st.file)}</span></div>
                  <div style="color:var(--muted);font-size:12.5px;margin-top:2px">${esc(st.role)}</div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `).join("")}
    `;
    el.querySelectorAll(".trace-step").forEach((s) => s.addEventListener("click", () => openFileXray(s.dataset.file)));
  }

  function renderReleases() {
    const el = $("view-releases");
    el.innerHTML = `
      <h2 class="view-title">Release Diff Explorer</h2>
      <p class="view-sub">Every tagged release, its commits, and the exact files it touched.</p>
      ${data.releases.map((r) => `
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
      `).join("")}
    `;
    el.querySelectorAll(".file-jump").forEach((c) => c.addEventListener("click", () => openFileXray(c.dataset.file)));
  }

  function renderHealth() {
    const el = $("view-health");
    const maxLoc = Math.max(1, ...data.hotspots.map((h) => h.lines));
    el.innerHTML = `
      <h2 class="view-title">Codebase Health & Size Hotspots</h2>
      <p class="view-sub">Largest source files to watch for modular splitting and refactoring.</p>
      <div class="card">
        <table class="symbol-table">
          <thead><tr><th>File</th><th>Module</th><th>Lines</th><th>Functions</th><th>Relative Size</th></tr></thead>
          <tbody>
            ${data.hotspots.map((h) => `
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
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
    el.querySelectorAll(".file-jump").forEach((r) => r.addEventListener("click", () => openFileXray(r.dataset.file)));
  }

  // Global search
  $("global-search").addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    if (!q) {
      switchTab(currentTab);
      return;
    }
    ["architecture", "xray", "traces", "releases", "health"].forEach((t) => $(`view-${t}`).classList.add("hidden"));
    const el = $("view-search");
    el.classList.remove("hidden");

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
    const traceHits = data.traces.filter((t) =>
      t.title.toLowerCase().includes(q) || t.summary.toLowerCase().includes(q)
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
            if (lineHits.length >= 80) break;
          }
        }
        if (lineHits.length >= 80) break;
      }
    }

    el.innerHTML = `
      <h2 class="view-title">Search Results for "${esc(q)}"</h2>
      <p class="view-sub">${fileHits.length} files · ${symHits.length} functions · ${lineHits.length}${lineHits.length >= 80 ? "+" : ""} code lines · ${traceHits.length} feature traces</p>
      <div class="grid-2">
        <div class="card">
          <h3>Matching Files</h3>
          <div class="chip-row">
            ${fileHits.length ? fileHits.map((f) => `<span class="chip file-jump" data-file="${esc(f.path)}">${esc(f.path)} (${f.lines} L)</span>`).join("") : "<p>No matching files.</p>"}
          </div>
        </div>
        <div class="card">
          <h3>Matching Feature Traces</h3>
          ${traceHits.length ? traceHits.map((t) => `<p><strong>${esc(t.title)}:</strong> ${esc(t.summary)}</p>`).join("") : "<p>No matching feature traces.</p>"}
        </div>
      </div>
      <div class="card" style="margin-top:14px">
        <h3>Matching Functions / Methods</h3>
        ${symHits.length ? `
          <table class="symbol-table">
            <thead><tr><th>Function</th><th>File</th><th>Line</th><th>Context</th></tr></thead>
            <tbody>
              ${symHits.map((s) => `
                <tr class="file-jump" data-file="${esc(s.file)}" data-line="${s.line}" style="cursor:pointer">
                  <td class="mono">${esc(s.name)}</td>
                  <td class="mono" style="color:var(--blue)">${esc(s.file)}</td>
                  <td class="mono" style="color:var(--accent)">L${s.line}</td>
                  <td style="color:var(--muted)">${esc(s.doc || "—")}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        ` : "<p>No matching symbols.</p>"}
      </div>
      <div class="card" style="margin-top:14px">
        <h3>Matching Code Lines &amp; Comments (Full-Text Search)</h3>
        ${lineHits.length ? `
          <table class="symbol-table">
            <thead><tr><th>File</th><th>Line</th><th>Code</th></tr></thead>
            <tbody>
              ${lineHits.map((h) => `
                <tr class="file-jump" data-file="${esc(h.file)}" data-line="${h.line}" style="cursor:pointer">
                  <td class="mono" style="color:var(--blue)">${esc(h.file)}</td>
                  <td class="mono" style="color:var(--accent)">L${h.line}</td>
                  <td class="mono" style="color:#e6edf3">${highlightMatch(h.text, q)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        ` : (q.length < 2 ? "<p>Type at least 2 characters to search inside all code lines.</p>" : "<p>No matching code lines.</p>")}
      </div>
    `;
    el.querySelectorAll(".file-jump").forEach((c) => c.addEventListener("click", () => openFileXray(c.dataset.file, c.dataset.line || null)));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== $("global-search")) {
      e.preventDefault();
      $("global-search").focus();
    }
  });

  switchTab("architecture");
})();
