# GoldSrc CodeMap

Interactive, zero-dependency **Architecture & Code Explorer** built for reading and understanding `Orstkhoy/goldsrc-reborn` (`v0.10.5`) at a glance.

## Features
- **Architecture & CMake Dependency Layer Explorer:** Interactive visualization of the strict acyclic CMake dependency graph (`gsr_core` → `gsr_formats` → `gsr_physics` / `gsr_rhi` / `gsr_audio` → `gsr_ai` / `gsr_compat` → `gsr_world` → `gsr_net` / `gsr_ui` → `gsr_runtime` → `platform/`). Click any target node to highlight upstream dependencies and downstream consumers and filter module cards.
- **File X-Ray & Syntax-Highlighted Code Preview:** Inspect any file's function outline, line numbers, relative symbol sizes, and module dependencies across C++20, Objective-C++, Rust, Kotlin, and GLSL/HLSL/MSL shaders. Includes search match highlighting, a **Full File / Context (±16L)** toggle, and a **Copy Snippet** button.
- **Feature-to-Code Tracer:** Step-by-step traces for core systems including `v0.10.5` **Live PiP Bot Camera, Posed OBB Hitboxes, Puppeteer, Ballistics, Physics & Net Bot Replication** and `v0.10.4` **GoldSrc VFS, Flagged CVars, `Cbuf`/`wait` & Live Keybinds**, **Studio MDL v10 Hitboxes/Controllers & BSP30 64-Lightstyles/`R_LightPoint`**, **Smart Bots Core (`gsr_ai`) & Live AI Debug Studio**, **CS 1.6 Match Loop & Modular Bot Locomotion/Combat**, **HL1 11-Weapon Arsenal & 5-Bucket HUD**, **Multiplayer 100 Hz Physics & Lag-Comp Netcode**, **Platform Launchers & Direct FFI**, and **Modular Multi-Backend RHI (Vulkan / DirectX 12 / Metal)**.
- **Release Diff Explorer:** Browse every tagged release (`v0.10.5`, `v0.10.4`, `v0.10.3`, and earlier), their commits, and touched files.
- **Codebase Health & Size Hotspots:** Live leaderboard of the largest files across all modules after the 23-monolith decomposition (`PR #67`, all `.cpp`/`.mm` files `<= 1,350` lines).
- **Bookmarks, Deep-Linking & Global Search:** Pin frequently visited files in `localStorage`, copy `#tab=...&file=...&line=...` links, and press `/` for instant full-text search across every file, symbol, and code line.

## Quick Start (1-Click Offline)
1. Clone this repository.
2. Double-click **`index.html`** in your browser — no build step or web server required (pre-indexed via `data/codemap_data.js` and `data/codemap_lines.js`).

## Refreshing the Index After New Updates
Whenever `goldsrc-reborn` gets new commits or releases, regenerate the index with:

```bash
python3 scripts/index_repo.py --repo /path/to/goldsrc-reborn --out data
```
