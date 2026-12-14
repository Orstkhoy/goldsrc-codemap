# GoldSrc CodeMap

Interactive, zero-dependency **Architecture & Code Explorer** built for reading and understanding `Orstkhoy/goldsrc-reborn` (`v0.10.0.1`) at a glance.

## Features
- **Architecture & CMake Dependency Layer Explorer:** Interactive visualization of the strict acyclic CMake dependency graph (`gsr_core` → `gsr_formats` → `gsr_physics` / `gsr_rhi` / `gsr_audio` → `gsr_ai` / `gsr_compat` → `gsr_world` → `gsr_net` / `gsr_ui` → `gsr_runtime` → `platform/`). Click any target node to highlight upstream dependencies and downstream consumers and filter module cards.
- **File X-Ray & Syntax-Highlighted Code Preview:** Inspect any file's function outline, line numbers, relative symbol sizes, and module dependencies. Includes line-numbered C++/Kotlin/GLSL/HLSL syntax highlighting, search match highlighting, a **Full File / Context (±16L)** toggle, and a **Copy Snippet** button.
- **Feature-to-Code Tracer:** Step-by-step traces for core systems including `v0.10.0.1` **Smart Bots Core (`gsr_ai`)**, **HL1 11-Weapon Arsenal & 5-Bucket HUD**, Multiplayer Movement & High-FPS Physics, CS 1.6 & HL1 Remote Player Rendering, CS 1.6 Match Loop, HL1 World Entities, Desktop Launcher/Friends, and Multi-Backend RHI.
- **Release Diff Explorer:** Browse tagged releases, commits, and touched files.
- **Bookmarks / Pinned Files:** Pin frequently visited files in File X-Ray; persisted in `localStorage` for quick sidebar access.
- **URL Hash Deep-Linking:** Shareable `#tab=...&file=...&line=...&q=...&module=...` state with a one-click **Copy Link** button.
- **Full-Text Search & Keyboard Shortcuts:** Press `/` to focus global search across file paths, functions, feature traces, and code lines; use `↑`/`↓` + `Enter` to jump to results, and `Esc` to clear.

## Quick Start (1-Click Offline)
1. Clone this repository.
2. Double-click **`index.html`** in your browser — no build step or web server required (pre-indexed via `data/codemap_data.js` and `data/codemap_lines.js`).

## Refreshing the Index After New Updates
Whenever `goldsrc-reborn` gets new commits or releases, regenerate the index with:

```bash
python3 scripts/index_repo.py --repo /path/to/goldsrc-reborn --out data
```
