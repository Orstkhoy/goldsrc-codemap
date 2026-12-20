# GoldSrc CodeMap

Interactive, zero-dependency **Live Architecture & Code Explorer** built for reading and understanding `Orstkhoy/goldsrc-reborn` in real time.

## Features
- **Real-Time GitHub Sync (`live.js`):** Connects directly in the browser to public `Orstkhoy/goldsrc-reborn` (both over HTTP and 1-click offline `file://`) using ETag-cached `api.github.com` checks (`304 Not Modified` avoids API quota usage) and un-rate-limited `raw.githubusercontent.com` source fetches. Automatically detects new commits, added/modified/removed files, line deltas (`+X/-Y`), unified patches, and recalculates line counts, function outlines, module totals, and hotspots live. Includes **branch switching** (`main`, feature branches), **↻ Refresh**, and a **60s Auto-Sync** toggle (pauses when tab is hidden), with seamless fallback to the bundled offline snapshot.
- **Automated Background Indexing (`.github/workflows/sync-codemap.yml`):** Rebuilds and commits `data/codemap.json`, `data/codemap_data.js`, and `data/codemap_lines.js` every 30 minutes (or via manual `workflow_dispatch` / `repository_dispatch`) whenever `goldsrc-reborn` `main` advances — skipping timestamp-only churn.
- **Architecture & CMake Dependency Layer Explorer:** Interactive visualization of the strict acyclic CMake dependency graph (`gsr_core` → `gsr_formats` → `gsr_physics` / `gsr_rhi` / `gsr_audio` → `gsr_ai` / `gsr_compat` → `gsr_world` → `gsr_net` / `gsr_ui` → `gsr_runtime` → `platform/`). Shows a **Live Changes** card whenever the selected branch differs from the snapshot.
- **File X-Ray & Live Code Preview:** Opens straight to syntax-highlighted, line-numbered code preview (C++20, Objective-C++, Rust, Kotlin, GLSL/HLSL/MSL) with a **Line #** jump input, **View Diff** (live unified patch vs. snapshot), **↻ Live** file refresh, **Full File / Context** toggle, **Copy**, **GitHub ↗** link, and symbol outline.
- **Feature-to-Code Tracer, Release Explorer & Codebase Health:** Step-by-step traces, tagged releases plus unreleased `main` commits, and live file-size hotspots (`<= 1,350` lines per `.cpp`/`.mm` module).
- **Bookmarks, Deep-Linking & Global Search:** Pin files in `localStorage`, share `#branch=...&tab=...&file=...&line=...` links, and press `/` for instant full-text search across files, symbols, and live code lines.

## Quick Start (1-Click Offline + Live)
1. Clone this repository.
2. Double-click **`index.html`** in your browser — no build step or server required. It loads instantly from `data/codemap_data.js` + `data/codemap_lines.js`, then checks GitHub for newer commits and live code lines automatically.

## Refreshing the Snapshot Manually
```bash
python3 scripts/index_repo.py --repo /path/to/goldsrc-reborn --out data
```
