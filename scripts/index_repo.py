#!/usr/bin/env python3
"""
GoldSrc CodeMap Indexer
Scans a C++/CMake repository (default: ../goldsrc-reborn) and generates:
  - data/codemap.json      (raw JSON for tooling)
  - data/codemap_data.js   (window.CODEMAP_DATA for 1-click offline index.html viewing)
  - data/codemap_lines.js  (window.CODEMAP_SOURCES for full-text search & code preview)
"""
import argparse
import json
import os
import re
import subprocess
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path

SOURCE_EXTS = {
    ".cpp", ".hpp", ".h", ".c", ".mm", ".m", ".kt", ".java", ".rs",
    ".glsl", ".hlsl", ".metal", ".vert", ".frag", ".comp", ".geom", ".tesc", ".tese",
    ".cmake", ".kts", ".xml", ".properties", ".gradle", ".json", ".toml",
    ".md", ".yml", ".yaml", ".sh", ".ps1", ".bat",
}
CODE_EXTS = {".cpp", ".hpp", ".h", ".c", ".mm", ".m", ".kt", ".java", ".rs"}
SKIP_DIRS = {".git", "build", ".gradle", "third_party", "external", "node_modules", "bug_reports"}

MODULE_DESCRIPTIONS = {
    "engine/runtime": {
        "title": "Engine Runtime & Main Loop",
        "summary": "Central orchestrator tying together input, fixed-step physics, world simulation, CS 1.6 match state, Smart Bots AI, multiplayer client/server sync, audio, 5-bucket HUD, and RHI frame submission.",
        "layer": "Core Runtime",
    },
    "engine/rhi": {
        "title": "Render Hardware Interface (RHI)",
        "summary": "Multi-backend GPU abstraction with native Vulkan, DirectX 12, Apple Metal, and headless Null implementations for BSP worlds, lightmaps, dynamic MDL entities, viewmodels, and 2D UI.",
        "layer": "Graphics",
    },
    "engine/world": {
        "title": "World Simulation, Weapons & CS 1.6 Match",
        "summary": "Interactive BSP brush entities (doors, buttons, trams, trigger_hurt, multi_manager), 11 HL1 weapons (Crowbar to Gluon Gun/Satchel/Snark), CS 1.6 weapon arsenal, projectiles, round/economy/C4/hostage logic.",
        "layer": "Gameplay",
    },
    "engine/ai": {
        "title": "Smart Bots Core (gsr_ai)",
        "summary": "Shared AI core powering CS 1.6 and HL1 Deathmatch bots: NavGraph pathfinding, sensory PerceptionSystem, HumanMotor look/lead-aim, UtilityAI, SquadBlackboard, personalities, and tactical/arena adapters.",
        "layer": "AI",
    },
    "engine/net": {
        "title": "Multiplayer Netcode, Server Browser & Friends",
        "summary": "Authoritative UDP NetServer and predictive NetClient with 100 Hz UserCmds, snapshot interpolation, lag compensation, ADPCM voice chat, server list persistence, and Friends/Invite codes.",
        "layer": "Networking",
    },
    "engine/formats": {
        "title": "GoldSrc Asset Parsers (BSP30, MDL10, WAD3, SPR)",
        "summary": "Clean-room binary parsers for Valve BSP30 maps, StudioMDL v10 skeletal models (including chrome sphere-mapping), WAD3 texture archives, SPR sprites, TGA skyboxes, and VGUI resources.",
        "layer": "Assets",
    },
    "engine/physics": {
        "title": "GoldSrc Movement & BSP Collision",
        "summary": "100 Hz fixed-step GoldSrc player movement (air acceleration, bhop/surf, crouching, ladders, water, long-jump) and swept hull collision against static BSP hulls and moving brush solids.",
        "layer": "Physics",
    },
    "engine/ui": {
        "title": "HUD Renderer & VGUI2 Multiplayer Dialogs",
        "summary": "Crisp anti-aliased stroke font atlas, 5-bucket HL1 weapon HUD, CS 1.6 HUD, buy menu, scoreboard, net_graph, and classic tabbed Create Server / Find Servers / Friends VGUI2 dialogs.",
        "layer": "UI",
    },
    "engine/audio": {
        "title": "Audio Mixer & Spatial Sound",
        "summary": "WAV parser and real-time software mixer for 3D spatialized sound effects, footsteps, weapon fire, ambient loops, and multiplayer voice playback.",
        "layer": "Audio",
    },
    "engine/compat": {
        "title": "GoldSrc Mod Compatibility Bridges",
        "summary": "Client/server ABI bridge scaffolding for Half-Life 1 and Counter-Strike 1.6 mod conventions and cvar/command compatibility.",
        "layer": "Compatibility",
    },
    "engine/core": {
        "title": "Core Utilities (VFS, CVars, Jobs, Logging)",
        "summary": "Foundational types, virtual filesystem (mod overlay + PAK/loose files), console cvar/command registry, thread pool job system, and structured logging.",
        "layer": "Foundation",
    },
    "shaders": {
        "title": "GPU Shaders (GLSL / HLSL)",
        "summary": "Vertex and fragment/pixel shaders for BSP world geometry, translucent surfaces, skyboxes, sprites, and 2D HUD rendering.",
        "layer": "Graphics",
    },
    "platform/windows": {
        "title": "Windows Rust Launcher (eframe + Direct FFI)",
        "summary": "Standalone Rust eframe/egui Windows launcher linking directly to gsr_engine_ffi for Steam/mod discovery, RHI selection, UDP A2S_INFO server browser, and Safe Mode recovery.",
        "layer": "Platform",
    },
    "platform/desktop": {
        "title": "Desktop Launcher & Windowing (Win32 / X11 / Cocoa)",
        "summary": "Native 4-tab dark-slate Launcher (Library, Friends, Graphics, Bug Report), Steam Half-Life auto-detection, window/input loops for Windows, Linux X11, and macOS Cocoa.",
        "layer": "Platform",
    },
    "platform/android": {
        "title": "Android Jetpack Compose Launcher & Touch Controls",
        "summary": "Kotlin + Jetpack Compose Material 3 launcher, Coroutine SAF scanning, ViewModel state, Vulkan surface lifecycle, Touch Layout Editor, and Gamepad/Voice PTT targeting arm64-v8a.",
        "layer": "Platform",
    },
    "tests": {
        "title": "Automated Regression & Unit Test Suite",
        "summary": "Fast (<1s) C++20 CTest suite verifying BSP/MDL parsing, physics parity, Smart Bots AI, CS 1.6 & HL1 DM gameplay rules, multiplayer netcode, and hotfix regressions.",
        "layer": "Quality",
    },
    "tools": {
        "title": "Standalone Tools (gsr_relay, Test Map Exporter)",
        "summary": "Zero-dependency self-hostable UDP relay & friends presence server (gsr_relay) and synthetic BSP test map generator.",
        "layer": "Tools",
    },
    "docs": {
        "title": "Project Documentation",
        "summary": "Architecture notes, compatibility/playability status, roadmap, friends/invites specification, and pre-release checklists.",
        "layer": "Docs",
    },
    "cmake": {
        "title": "CMake Build Modules",
        "summary": "Toolchain helpers, compiler flags, and build system configuration modules.",
        "layer": "Build",
    },
}

CMAKE_TARGET_TO_MODULE = {
    "gsr_core": "engine/core",
    "gsr_formats": "engine/formats",
    "gsr_physics": "engine/physics",
    "gsr_rhi": "engine/rhi",
    "gsr_audio": "engine/audio",
    "gsr_compat": "engine/compat",
    "gsr_ai": "engine/ai",
    "gsr_world": "engine/world",
    "gsr_net": "engine/net",
    "gsr_ui": "engine/ui",
    "gsr_runtime": "engine/runtime",
    "goldsrc_reborn": "platform/desktop",
    "gsr_engine_ffi": "engine/runtime",
    "goldsrc_reborn_android": "platform/android",
}

DEFAULT_CMAKE_LAYERS = [
    {"level": 0, "name": "Foundation", "nodes": ["gsr_core"]},
    {"level": 1, "name": "Asset Formats", "nodes": ["gsr_formats"]},
    {"level": 2, "name": "Simulation & Hardware", "nodes": ["gsr_physics", "gsr_rhi", "gsr_audio"]},
    {"level": 3, "name": "AI & Mod Compat", "nodes": ["gsr_ai", "gsr_compat"]},
    {"level": 4, "name": "World & Gameplay", "nodes": ["gsr_world"]},
    {"level": 5, "name": "Networking & UI", "nodes": ["gsr_net", "gsr_ui"]},
    {"level": 6, "name": "Engine Runtime", "nodes": ["gsr_runtime"]},
    {"level": 7, "name": "Platform Hosts", "nodes": ["goldsrc_reborn", "goldsrc_reborn_android"]},
]

FEATURE_TRACES = [
    {
        "id": "smart-bots-ai",
        "title": "Smart Bots Core (gsr_ai) — Perception, NavGraph & Utility AI",
        "category": "AI & Bots (v0.10.0.1)",
        "summary": "Shared human-like bot architecture for CS 1.6 and HL1 Deathmatch with sensory memory, A* nav graphs, lead aiming, squad coordination, and personality profiles.",
        "steps": [
            {"file": "engine/ai/src/perception.cpp", "symbol": "PerceptionSystem::update", "role": "Tracks visual LOS threats, heard footsteps/gunfire, and decaying threat memory."},
            {"file": "engine/ai/src/nav_graph.cpp", "symbol": "NavGraph::find_path", "role": "Builds waypoint graphs from BSP geometry and computes A* paths with jump/crouch edges."},
            {"file": "engine/ai/src/utility_ai.cpp", "symbol": "UtilityScorer::select_best", "role": "Scores competing combat, objective, pickup, and retreat actions via personality weights."},
            {"file": "engine/ai/src/human_motor.cpp", "symbol": "HumanMotor::step", "role": "Drives smooth spring-damped aim, projectile lead prediction, strafing, and stuck recovery."},
            {"file": "engine/ai/src/squad_blackboard.cpp", "symbol": "SquadBlackboard", "role": "Coordinates team threat sharing, slot reservations, trade-frags, and DM anti-leader coalitions."},
            {"file": "engine/ai/src/cs_tactical_adapter.cpp", "symbol": "CsTacticalAdapter", "role": "Translates CS 1.6 economy, C4 bomb sites, and hostage state into tactical bot goals."},
            {"file": "engine/ai/src/dm_arena_adapter.cpp", "symbol": "DmArenaAdapter", "role": "Selects HL1 weapon/health/armor pickups, ALT-fire modes, and arena combat movement."},
        ],
    },
    {
        "id": "hl1-weapons-hud",
        "title": "HL1 11-Weapon Arsenal & 5-Bucket HUD",
        "category": "Gameplay & UI (v0.10.0.1)",
        "summary": "Full Half-Life 1 weapon progression across 5 HUD buckets (Melee, Sidearms, Rifles, Heavy/Energy, Explosives) with primary and ALT-fire modes.",
        "steps": [
            {"file": "engine/world/include/gsr/world/weapons.hpp", "symbol": "WeaponId & WeaponSpec", "role": "Defines all 11 HL1 weapons (Crowbar, 9mm Handgun/AR, Magnum, Shotgun, Crossbow, RPG, Tau, Gluon, Frag, Satchel, Tripmine, Snark)."},
            {"file": "engine/world/src/weapons.cpp", "symbol": "WeaponArsenal", "role": "Implements fire rates, spread, reload timings, bucket/slot ordering, and ALT-fire behaviors."},
            {"file": "engine/world/src/world_simulation.cpp", "symbol": "WorldSimulation::step", "role": "Simulates world weapon pickups, Satchel detonation, Tripmines, Snarks, and projectile impacts."},
            {"file": "engine/ui/src/hud_renderer.cpp", "symbol": "HudRenderer::draw_weapon_buckets", "role": "Renders the 5-bucket HL1 weapon selection bar, ammo counters, and active weapon highlight."},
            {"file": "engine/runtime/src/engine.cpp", "symbol": "Engine::step_simulation", "role": "Wires weapon switching (1-5 / scroll), primary/ALT fire input, viewmodel animations, and 3D sounds."},
        ],
    },
    {
        "id": "mp-movement",
        "title": "Multiplayer Movement & High-FPS Physics",
        "category": "Multiplayer",
        "summary": "How keyboard/mouse input becomes 100 Hz fixed-step UserCmds, moves the player on the server, and reconciles smoothly on the client at 60–360+ FPS.",
        "steps": [
            {"file": "platform/desktop/main.cpp", "symbol": "Win32 / X11 Input Loop", "role": "Captures raw mouse deltas and WASD/Jump/Crouch/Shift keys into MoveCommand."},
            {"file": "engine/physics/src/player_move.cpp", "symbol": "PlayerMove::step", "role": "Runs 100 Hz (10 ms) fixed-step local prediction with GoldSrc friction, air-accel, and swept BSP collision."},
            {"file": "engine/runtime/src/engine.cpp", "symbol": "Engine::step_simulation", "role": "Accumulates frame dt in 10 ms slices with transient button latching and calls net_client_.send_user_cmd()."},
            {"file": "engine/net/src/client.cpp", "symbol": "NetClient::send_user_cmd", "role": "Encodes UserCmd into UDP packet, stores it in pred_ring_ for replay, and transmits."},
            {"file": "engine/net/src/server.cpp", "symbol": "NetServer", "role": "Validates burst cap, steps authoritative ClientSlot::move, records lag-comp history, and broadcasts snapshots."},
            {"file": "engine/net/src/client.cpp", "symbol": "NetClient::reconcile_local_player", "role": "Compares server snapshot vs local state; replays unacked commands if drift > 4u and smooths visual offset."},
        ],
    },
    {
        "id": "remote-models",
        "title": "CS 1.6 & HL1 Remote Player Rendering",
        "category": "Graphics & Multiplayer",
        "summary": "How connected players are interpolated and rendered with mod- and team-appropriate StudioMDL models.",
        "steps": [
            {"file": "engine/net/src/client.cpp", "symbol": "NetClient::sample_remote_players", "role": "Interpolates remote player origin, yaw, crouch, team, and model_name from the snapshot ring."},
            {"file": "engine/runtime/src/engine.cpp", "symbol": "Engine::resolve_remote_player_model_candidates", "role": "Picks CS 1.6 CT/T models (urban/gsg9/sas/gign or terror/leet/arctic/guerilla) in cstrike, or cl_model in HL1 DM."},
            {"file": "engine/runtime/src/engine.cpp", "symbol": "Engine::get_or_load_world_mdl", "role": "Parses and caches MDL10 geometry, bone sequences (idle/run/crouch/shoot), and textures."},
            {"file": "engine/runtime/src/engine.cpp", "symbol": "Engine::rebuild_dynamic_entity_texture_atlas", "role": "Uploads all cached player/bot/weapon textures into the active RHI backend once when dirty."},
            {"file": "engine/runtime/src/engine.cpp", "symbol": "Engine::update_remote_player_meshes", "role": "Evaluates skeletal pose and pushes animated world vertices to Vulkan / DX12 / Metal."},
        ],
    },
    {
        "id": "cs16-bots-round",
        "title": "CS 1.6 Match Loop, Buy Menu & Bots",
        "category": "Gameplay",
        "summary": "Offline and bot-assisted Counter-Strike 1.6 round timers, economy, C4 planting/defusing, hostages, and Smart Bot tactical combat.",
        "steps": [
            {"file": "engine/ai/src/cs_tactical_adapter.cpp", "symbol": "CsTacticalAdapter", "role": "Computes CS 1.6 bot buy plans, bomb site rotations, defuse priorities, and fire discipline."},
            {"file": "engine/world/src/cs_match.cpp", "symbol": "CsMatchSystem::step_bots", "role": "Drives bot navigation, enemy targeting, gunfire, reload, and death/respawn timers."},
            {"file": "engine/world/src/cs_match.cpp", "symbol": "CsMatchSystem::raycast_hit_bot_or_hostage", "role": "Performs hitscan ray vs bot/hostage hitboxes (including 2x headshot multiplier and friendly-fire rules)."},
            {"file": "engine/world/src/mod_weapons.cpp", "symbol": "CsWeaponArsenal", "role": "Handles CS 1.6 weapon stats, recoil, spread, buy prices, and ammo."},
            {"file": "engine/runtime/src/engine.cpp", "symbol": "Engine::apply_cs_match_events", "role": "Turns bot gunfire, hits, kills, C4 beeps, and round events into 3D audio, killfeed entries, and HUD updates."},
        ],
    },
    {
        "id": "hl1-world-triggers",
        "title": "HL1 World Entities, Doors, Trams & Crossfire Nuke",
        "category": "Gameplay",
        "summary": "How BSP brush entities (func_door, func_button, func_train, trigger_hurt, multi_manager) load and trigger each other.",
        "steps": [
            {"file": "engine/formats/src/bsp30.cpp", "symbol": "parse_bsp30", "role": "Extracts entity lump key-values, brush models, planes, faces, and lightmaps from .bsp files."},
            {"file": "engine/world/src/world_simulation.cpp", "symbol": "WorldSimulation::load_from_world", "role": "Instantiates doors, buttons, platforms, trigger_hurt zones, multi_managers, and filters SF_NOTDEATHMATCH / monsters in DM."},
            {"file": "engine/world/src/world_simulation.cpp", "symbol": "WorldSimulation::step", "role": "Advances moving brush solids, fires delayed multi_manager targets, and checks player overlap against trigger_hurt / trigger_teleport."},
            {"file": "engine/runtime/src/engine.cpp", "symbol": "Engine::step_simulation", "role": "Applies brush damage/healing, teleports, sounds, and pushes dynamic solid AABBs into BspCollisionWorld."},
        ],
    },
    {
        "id": "friends-launcher",
        "title": "Desktop Launcher, Friends Tab & Invite Codes",
        "category": "Platform & Social",
        "summary": "How the 4-tab Desktop Launcher detects Steam games, manages persistent identity/friends, and encodes GSR invite codes.",
        "steps": [
            {"file": "platform/desktop/main.cpp", "symbol": "Desktop Launcher UI", "role": "Renders the dark-slate native launcher tabs, Steam auto-detect, and F10 bug report link."},
            {"file": "engine/net/src/friends.cpp", "symbol": "RelayFriendService", "role": "Persists gsr_identity.json & gsr_friends.json and encodes/decodes Crockford Base32 GSR-XXXX-XXXX-XXXXX codes."},
            {"file": "tools/gsr_relay.cpp", "symbol": "gsr_relay", "role": "Lightweight relay for online presence heartbeats, friend requests, and lobby invite routing."},
            {"file": "engine/ui/src/multiplayer_dialogs.cpp", "symbol": "MultiplayerDialogs", "role": "In-game classic CS 1.6 Create Server / Find Servers / Friends dialogs wired to NetServer, NetClient, and Friends."},
        ],
    },
    {
        "id": "rhi-rendering",
        "title": "Multi-Backend Rendering (Vulkan / DX12 / Metal)",
        "category": "Graphics",
        "summary": "How one engine frame renders across Windows DirectX 12, Vulkan (Windows/Linux/Android), and Apple Metal.",
        "steps": [
            {"file": "engine/rhi/include/gsr/rhi/rhi_device.hpp", "symbol": "gsr::rhi::RhiDevice", "role": "Abstract RHI interface for uploading BSP worlds, dynamic entities, viewmodels, and HUD quads."},
            {"file": "engine/rhi/src/rhi_factory.cpp", "symbol": "create_rhi_device", "role": "Selects DX12, Vulkan, Metal, or Null based on r_backend cvar and platform support."},
            {"file": "engine/rhi/src/dx12/dx12_device.cpp", "symbol": "Dx12Device", "role": "Native Windows DirectX 12 renderer with DXGI 1.6 flip-model tearing and GPU mipmaps."},
            {"file": "engine/rhi/src/vulkan/vk_device.cpp", "symbol": "VulkanDevice", "role": "Cross-platform Vulkan renderer (Windows, Linux, Android) with unified-memory fast path."},
            {"file": "engine/rhi/src/metal/metal_device.mm", "symbol": "MetalDevice", "role": "Native macOS Apple Silicon renderer backed by CAMetalLayer triple buffering."},
        ],
    },
]

FUNC_RE = re.compile(
    r"^(?:static\s+|inline\s+|constexpr\s+|virtual\s+|explicit\s+)?"
    r"(?:[\w:<>,*&\[\]\s]+?)\s+"
    r"((?:[A-Za-z_]\w*::)?[A-Za-z_~]\w*)\s*\([^;{]*\)\s*(?:const\s*)?(?:noexcept\s*)?(?:override\s*)?\{\s*$"
)

NON_FUNC_NAMES = {
    "if", "for", "while", "switch", "catch", "else", "namespace",
    "return", "co_return", "sizeof", "alignof", "decltype", "throw",
    "struct", "class", "enum", "typedef", "using",
}


def classify_module(rel: Path) -> str:
    parts = rel.parts
    if parts[0] == "engine" and len(parts) >= 2:
        return f"engine/{parts[1]}"
    if parts[0] == "platform" and len(parts) >= 2:
        return f"platform/{parts[1]}"
    return parts[0] if len(parts) > 1 else "(root)"


def _strip_comments_for_scan(lines):
    """Return a list of lines with block comments (/* ... */) blanked out for clean symbol scanning."""
    cleaned = []
    in_block = False
    for ln in lines:
        out = []
        i = 0
        n = len(ln)
        while i < n:
            if in_block:
                if ln[i:i + 2] == "*/":
                    in_block = False
                    i += 2
                else:
                    i += 1
            else:
                if ln[i:i + 2] == "/*":
                    in_block = True
                    i += 2
                elif ln[i:i + 2] == "//":
                    break
                else:
                    out.append(ln[i])
                    i += 1
        cleaned.append("".join(out))
    return cleaned


def _extract_doc_comment(lines, idx_1based):
    """Look 1-3 lines above a function for //, ///, or */ doc comments."""
    for back in (1, 2, 3):
        pos = idx_1based - 1 - back
        if pos < 0:
            break
        prev = lines[pos].strip()
        if not prev:
            continue
        if prev.startswith("//"):
            return prev.lstrip("/ ").strip()[:140]
        if prev.endswith("*/"):
            txt = prev.rstrip("*/ ").lstrip("/* ").strip()
            if txt:
                return txt[:140]
        break
    return ""


def extract_outline(lines):
    """Extract C++/Kotlin function definitions (single-line and multi-line signatures) with line spans."""
    cleaned = _strip_comments_for_scan(lines)
    symbols = []
    n = len(cleaned)
    i = 0
    while i < n:
        ln = cleaned[i]
        stripped = ln.strip()
        if not stripped or stripped.startswith("#"):
            i += 1
            continue

        # Try single-line match first
        m = FUNC_RE.match(ln)
        if m:
            name = m.group(1)
            if name not in NON_FUNC_NAMES:
                symbols.append({
                    "name": name,
                    "line": i + 1,
                    "doc": _extract_doc_comment(lines, i + 1),
                })
            i += 1
            continue

        # Try multi-line signature (e.g. wrapped parameter list up to 5 lines)
        if "(" in stripped and ";" not in stripped and "{" not in stripped and not stripped.startswith(("if ", "if(", "for ", "for(", "while ", "while(", "switch ", "switch(")):
            combined = ln
            matched = False
            for extra in range(1, 5):
                if i + extra >= n:
                    break
                nxt = cleaned[i + extra].strip()
                if not nxt or ";" in nxt:
                    break
                combined = combined.rstrip() + " " + nxt
                if "{" in nxt:
                    m2 = FUNC_RE.match(combined)
                    if m2 and m2.group(1) not in NON_FUNC_NAMES:
                        symbols.append({
                            "name": m2.group(1),
                            "line": i + 1,
                            "doc": _extract_doc_comment(lines, i + 1),
                        })
                        i += extra + 1
                        matched = True
                    break
            if matched:
                continue
        i += 1

    for idx, sym in enumerate(symbols):
        next_line = symbols[idx + 1]["line"] - 1 if idx + 1 < len(symbols) else len(lines)
        sym["span"] = max(1, next_line - sym["line"] + 1)
    return symbols


def extract_includes(lines):
    incs = set()
    for ln in lines:
        s = ln.lstrip()
        if s.startswith("#include"):
            m = re.search(r'"gsr/([^/]+)/', s)
            if m:
                incs.add(f"engine/{m.group(1)}")
    return sorted(incs)


def extract_cmake_graph(repo: Path):
    """Parse CMakeLists.txt for gsr_* and platform target dependencies."""
    cmake_path = repo / "CMakeLists.txt"
    edges = defaultdict(set)
    if cmake_path.exists():
        text = cmake_path.read_text(errors="ignore")
        for m in re.finditer(r"target_link_libraries\(\s*([A-Za-z0-9_]+)\s+([^)]+)\)", text, re.DOTALL):
            target = m.group(1)
            if target not in CMAKE_TARGET_TO_MODULE:
                continue
            tokens = re.findall(r"\b[A-Za-z0-9_]+\b", m.group(2))
            for tok in tokens:
                if tok in CMAKE_TARGET_TO_MODULE and tok != target:
                    edges[target].add(tok)

    nodes = []
    rev_edges = defaultdict(set)
    for t, deps in edges.items():
        for d in deps:
            rev_edges[d].add(t)

    for layer in DEFAULT_CMAKE_LAYERS:
        for node_id in layer["nodes"]:
            nodes.append({
                "id": node_id,
                "module": CMAKE_TARGET_TO_MODULE.get(node_id, node_id),
                "level": layer["level"],
                "layer": layer["name"],
                "depends_on": sorted(edges.get(node_id, set())),
                "used_by": sorted(rev_edges.get(node_id, set())),
            })
    return {"layers": DEFAULT_CMAKE_LAYERS, "nodes": nodes}


def collect_releases(repo: Path):
    """Parse git tags and commit summaries for the Release Diff Explainer."""
    releases = []
    try:
        tags_raw = subprocess.check_output(
            ["git", "tag", "--sort=-creatordate", "--format=%(refname:short)|%(creatordate:short)|%(subject)"],
            cwd=repo, text=True
        ).strip().splitlines()
    except Exception:
        return releases

    tag_list = []
    for row in tags_raw[:20]:
        parts = row.split("|", 2)
        if len(parts) == 3:
            tag_list.append((parts[0], parts[1], parts[2]))

    for idx, (tag, date, subj) in enumerate(tag_list):
        prev_tag = tag_list[idx + 1][0] if idx + 1 < len(tag_list) else None
        rev_range = f"{prev_tag}..{tag}" if prev_tag else tag
        try:
            commits = subprocess.check_output(
                ["git", "log", "--oneline", "-n", "12", rev_range],
                cwd=repo, text=True
            ).strip().splitlines()
            stat_lines = subprocess.check_output(
                ["git", "diff", "--stat", prev_tag, tag] if prev_tag else ["git", "show", "--stat", "--oneline", tag],
                cwd=repo, text=True
            ).strip().splitlines()
        except Exception:
            commits, stat_lines = [], []

        touched = []
        summary_line = ""
        for sl in stat_lines:
            if "files changed" in sl or "file changed" in sl:
                summary_line = sl.strip()
            elif "|" in sl:
                fname = sl.split("|")[0].strip()
                chg = sl.split("|")[1].strip()
                touched.append({"file": fname, "changes": chg})

        releases.append({
            "tag": tag,
            "date": date,
            "title": subj or tag,
            "prev_tag": prev_tag or "",
            "summary": summary_line,
            "commits": commits,
            "touched_files": touched[:25],
        })
    return releases


def main():
    parser = argparse.ArgumentParser(description="Generate GoldSrc CodeMap index")
    parser.add_argument("--repo", default="../goldsrc-reborn", help="Path to target repository")
    parser.add_argument("--out", default="data", help="Output directory for codemap.json and codemap_data.js")
    args = parser.parse_args()

    repo = Path(args.repo).resolve()
    out_dir = Path(args.out).resolve()
    out_dir.mkdir(parents=True, exist_ok=True)

    head_sha = subprocess.check_output(["git", "rev-parse", "--short", "HEAD"], cwd=repo, text=True).strip()
    latest_tag = subprocess.check_output(["git", "describe", "--tags", "--abbrev=0"], cwd=repo, text=True).strip()

    modules = defaultdict(lambda: {
        "files": [],
        "total_lines": 0,
        "deps": set(),
    })
    all_files = []
    source_map = {}

    for root, dirs, files in os.walk(repo):
        dirs[:] = [d for d in sorted(dirs) if d not in SKIP_DIRS]
        for fname in sorted(files):
            p = Path(root) / fname
            rel = p.relative_to(repo)
            ext = p.suffix.lower()
            if ext not in SOURCE_EXTS and fname != "CMakeLists.txt":
                continue
            try:
                lines = p.read_text(errors="ignore").splitlines()
            except Exception:
                continue
            mod = classify_module(rel)
            loc = len(lines)
            is_code = ext in CODE_EXTS
            symbols = extract_outline(lines) if is_code else []
            deps = extract_includes(lines) if is_code else []

            file_entry = {
                "path": str(rel).replace("\\", "/"),
                "module": mod,
                "lines": loc,
                "ext": ext or "cmake",
                "symbol_count": len(symbols),
                "symbols": symbols[:150],
                "deps": deps,
            }
            source_map[file_entry["path"]] = "\n".join(lines)
            all_files.append(file_entry)
            modules[mod]["files"].append(file_entry["path"])
            modules[mod]["total_lines"] += loc
            for d in deps:
                if d != mod:
                    modules[mod]["deps"].add(d)

    used_by = defaultdict(set)
    for mod, info in modules.items():
        for d in info["deps"]:
            used_by[d].add(mod)

    module_list = []
    for mod, info in sorted(modules.items(), key=lambda kv: -kv[1]["total_lines"]):
        meta = MODULE_DESCRIPTIONS.get(mod, {
            "title": mod,
            "summary": "Repository support files and configuration.",
            "layer": "Other",
        })
        module_list.append({
            "id": mod,
            "title": meta["title"],
            "layer": meta["layer"],
            "summary": meta["summary"],
            "file_count": len(info["files"]),
            "total_lines": info["total_lines"],
            "files": info["files"],
            "depends_on": sorted(info["deps"]),
            "used_by": sorted(used_by[mod]),
        })

    hotspots = sorted(
        [f for f in all_files if f["ext"] in {".cpp", ".hpp", ".mm", ".kt"}],
        key=lambda x: -x["lines"]
    )[:15]

    payload = {
        "repo_name": repo.name,
        "generated_at": datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC"),
        "head_sha": head_sha,
        "latest_tag": latest_tag,
        "totals": {
            "files": len(all_files),
            "lines": sum(f["lines"] for f in all_files),
            "modules": len(module_list),
            "symbols": sum(f["symbol_count"] for f in all_files),
        },
        "cmake_graph": extract_cmake_graph(repo),
        "modules": module_list,
        "hotspots": [{"path": f["path"], "module": f["module"], "lines": f["lines"], "symbol_count": f["symbol_count"]} for f in hotspots],
        "files": all_files,
        "traces": FEATURE_TRACES,
        "releases": collect_releases(repo),
    }

    json_path = out_dir / "codemap.json"
    js_path = out_dir / "codemap_data.js"
    lines_js_path = out_dir / "codemap_lines.js"
    raw = json.dumps(payload, indent=2)
    json_path.write_text(raw, encoding="utf-8")
    js_path.write_text("window.CODEMAP_DATA = " + raw + ";\n", encoding="utf-8")
    lines_js_path.write_text(
        "window.CODEMAP_SOURCES = " + json.dumps(source_map, separators=(",", ":")) + ";\n",
        encoding="utf-8",
    )
    print(f"Indexed {payload['totals']['files']} files ({payload['totals']['lines']:,} lines, {payload['totals']['symbols']} symbols) -> {json_path} + {lines_js_path}")


if __name__ == "__main__":
    main()
