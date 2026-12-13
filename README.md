# GoldSrc CodeMap

Interactive, zero-dependency **Architecture & Code Explorer** built for reading and understanding `Orstkhoy/goldsrc-reborn` at a glance.

## Features
- **Architecture Map:** Every engine module (`engine/runtime`, `engine/rhi`, `engine/world`, `engine/net`, etc.) with plain-English summaries, dependency chips, and reverse dependencies.
- **File X-Ray:** Inspect large files (like `engine.cpp`, `vk_device.cpp`, `world_simulation.cpp`) by function outline, line number, and relative size without scrolling through thousands of lines.
- **Feature-to-Code Tracer:** Step-by-step traces for core systems (Multiplayer Movement & High-FPS Physics, CS 1.6 Remote Models, CS 1.6 Bots, HL1 World & Crossfire Nuke, Friends/Launcher, Multi-Backend RHI).
- **Release Diff Explorer:** Browse tagged releases, commits, and touched files.
- **Global Search:** Press `/` to search across every file path, function name, and feature trace.

## Quick Start (1-Click Offline)
1. Clone this repository.
2. Double-click **`index.html`** in your browser — no build step or web server required (pre-indexed via `data/codemap_data.js`).

## Refreshing the Index After New Updates
Whenever `goldsrc-reborn` gets new commits or releases, regenerate the index with:

```bash
python3 scripts/index_repo.py --repo /path/to/goldsrc-reborn --out data
```
