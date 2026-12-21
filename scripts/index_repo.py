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
SKIP_DIRS = {".git", "build", ".gradle", "third_party", "external", "node_modules", "bug_reports", "target"}

MODULE_DESCRIPTIONS = {
    "engine/runtime": {
        "title": "Engine Runtime & Main Loop",
        "summary": "Modularized central orchestrator (engine, engine_frame, engine_render, engine_lighting_fx, engine_ballistics, engine_vgui_menus, engine_ai_studio, engine_bot_debug, engine_commands, engine_keybinds, engine_world_load, engine_world_assets, engine_combat, engine_net_diag, engine_remote_models, engine_audio_ui, dialog_controller, engine_ffi).",
        "layer": "Core Runtime",
    },
    "engine/rhi": {
        "title": "Render Hardware Interface (RHI)",
        "summary": "Strictly isolated multi-backend GPU abstraction split into cohesive device, pipeline, resource, upload, and frame-recording modules across Vulkan (volk), DirectX 12, Apple Metal (ARC), and headless Null.",
        "layer": "Graphics",
    },
    "engine/world": {
        "title": "World Simulation, Vehicles/Turrets, Weapons & CS 1.6 Match",
        "summary": "Modularized BSP brush/trigger/vehicle/state simulation (world_simulation, world_sim_state, world_sim_load, world_sim_load_brushes, world_sim_triggers, world_sim_vehicles, world_sim_pushables), 11 HL1 weapons, CS 1.6 FireBullets3/KickBack arsenal (mod_weapons_cstrike), and modular CS 1.6 / HL1 DM match & bot systems (cs_match_bots, cs_match_bot_ballistics, cs_match_bot_physics, cs_match_tactical, cs_match_bot_puppeteer, hl1_dm_bot_weapons).",
        "layer": "Gameplay",
    },
    "engine/ai": {
        "title": "Smart Bots Core (gsr_ai)",
        "summary": "Shared C++20 AI core powering CS 1.6 and HL1 Deathmatch bots: BSP NavGraph builder & query solver (nav_graph, nav_graph_query), sensory PerceptionSystem, HumanMotor aim/locomotion, UtilityBrain, SquadBlackboard, and tactical/arena adapters.",
        "layer": "AI",
    },
    "engine/net": {
        "title": "Multiplayer Netcode, Server Browser & Friends",
        "summary": "Authoritative UDP NetServer (server, server_gameplay) and predictive NetClient with 100 Hz UserCmds, snapshot interpolation, lag compensation, ADPCM voice chat, server list persistence, and Friends/Invite codes.",
        "layer": "Networking",
    },
    "engine/formats": {
        "title": "GoldSrc Asset Parsers (BSP30, MDL10, WAD3, SPR, Aux)",
        "summary": "Clean-room parsers for BSP30 (parse, world mesh, 64-lightstyles/R_LightPoint, PVS), StudioMDL v10 (geometry, animations, per-bone OBB hitboxes, controllers, bodygroups, skin families), WAD3 (MIPTEX/QPIC/FONT/decals), SPR, TGA, and materials.txt/titles.txt/skill.cfg.",
        "layer": "Assets",
    },
    "engine/physics": {
        "title": "GoldSrc Movement, sv_physics & BSP Collision",
        "summary": "100 Hz fixed-step GoldSrc PlayerMove (duck spline, jump stamina, fall/drown/hazard ticks, trace_texture footsteps), sv_physics entity movetypes & 3-axis brush mover push/carry, and swept BSP hull collision.",
        "layer": "Physics",
    },
    "engine/ui": {
        "title": "HUD Renderer & VGUI2 Menus/Dialogs",
        "summary": "Modularized orthographic UI renderer (hud_renderer, hud_goldsrc, hud_hl1_weapons, hud_menus, multiplayer_dialogs, vgui_options_menus, rt_options_model) for 5-bucket HL1 HUD & fastswitch preview, CS 1.6 HUD/radar/buy/class/radio menus, console scrollback/autocomplete, MOTD, and 4-tab VGUI2 Options.",
        "layer": "UI",
    },
    "engine/audio": {
        "title": "CHAN_* Spatial Audio, room_type DSP & ADPCM/MP3 Bus",
        "summary": "Entity-tracked CHAN_* mixer (AAudio / WinMM / CoreAudio AudioQueue / ALSA / Null), 29-preset Schroeder-Moorer room_type reverb + underwater LPF (audio_dsp), PCM/MS-ADPCM/IMA-ADPCM WAV decoder, and cross-platform/portable MP3 music bus (mp3_decode).",
        "layer": "Audio",
    },
    "engine/compat": {
        "title": "GoldSrc Mod Compatibility Bridges",
        "summary": "Isolated C-ABI client/server bridge (enginefuncs_t, cl_enginefunc_t) for Half-Life 1 and Counter-Strike 1.6 game shared libraries.",
        "layer": "Compatibility",
    },
    "engine/core": {
        "title": "Core Utilities (VFS, CVars/Cbuf, Math, Jobs, Logging)",
        "summary": "GoldSrc math (Mat3x4, Quaternion, angle_vectors_goldsrc, box_on_plane_side), full VFS search chain (_downloads/_addon/_hd/platform/.pak/SAF), flagged/bounded CVars + Cbuf/wait command queue, job system, and logging.",
        "layer": "Foundation",
    },
    "shaders": {
        "title": "GPU Shaders (GLSL 450 -> SPIR-V)",
        "summary": "GLSL 450 vertex and fragment shaders compiled to embedded SPIR-V headers (with matching HLSL/MSL pipelines in engine/rhi) for opaque/alpha-test/translucent BSP, skybox, sprites, and 2D HUD.",
        "layer": "Graphics",
    },
    "platform/windows": {
        "title": "Windows Rust Launcher (eframe + Direct FFI)",
        "summary": "Standalone Rust eframe/egui Windows launcher linking directly to gsr_engine_ffi for Steam/mod discovery, RHI selection, live AI Debug Studio, UDP A2S_INFO server browser, and Safe Mode recovery.",
        "layer": "Platform",
    },
    "platform/desktop": {
        "title": "Desktop Hosts & Menus (Win32 / X11 / macOS Cocoa)",
        "summary": "Modularized native desktop hosts (main, desktop_menu, desktop_menu_actions, platform_win32, platform_x11, main_macos, macos_menu) with raw mouse input, live keybind routing, and built-in launcher.",
        "layer": "Platform",
    },
    "platform/android": {
        "title": "Android Jetpack Compose Launcher & Touch Controls",
        "summary": "Kotlin + Jetpack Compose Material 3 launcher, Coroutine SAF scanning, ViewModel state, Vulkan pre-rotated surface lifecycle, Touch Layout Editor, and Gamepad/Voice PTT targeting arm64-v8a.",
        "layer": "Platform",
    },
    "tests": {
        "title": "Automated Regression & Unit Test Suite",
        "summary": "14 modular C++20 CTest translation units across 4 parallel domain suites (core_formats, world_physics, multiplayer_ui, ai_bots) plus synthetic gsr_test_game C-ABI library verified under Release and ASan/UBSan.",
        "layer": "Quality",
    },
    "tools": {
        "title": "Build, Hygiene & Standalone Tools",
        "summary": "CI preflight gate (preflight.py), C++/Rust FFI ABI checker (check_ffi_abi.py), lockstep version bumper (bump_version.py), self-hostable UDP relay (gsr_relay), and synthetic BSP exporter.",
        "layer": "Tools",
    },
    "docs": {
        "title": "Project Documentation",
        "summary": "One-Fact-One-File documentation hub: architecture, compatibility matrix, roadmap, RHI/shader & bot AI specs, friends/invites spec, and release/playtest runbooks.",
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
        "id": "v01101-bots-hud-hazard",
        "title": "1:1 Bot PlayerMove Physics, VGUI2 Graphics API Switcher, Original HL1 Crosshairs & 640hud Weapon UI, Vanilla Shift & Hazard Course Fixes",
        "category": "Gameplay, HUD & Physics Parity (v0.11.0.1)",
        "summary": "Complete bot physics migration onto physics::PlayerMove (#77), in-game VGUI2 RHI backend switcher + config persistence (#79), authentic crosshairs.spr reticles (#80), 640hud1..7.spr 5-bucket weapon UI (#81), pre-suit HEV gate (#62), vanilla HL1 Always-Run + cl_hl1_shift_mode & sv_allow_sprint (#82), func_pushable +use pulling/sweep (#63), and t0a0d elevator button fixes (#64).",
        "steps": [
            {"file": "engine/world/src/cs_match_bot_physics.cpp", "symbol": "CsMatchSystem::step_bot_player_move", "role": "Steps CS 1.6 and HL1 DM bots directly through physics::PlayerMove for 1:1 gravity, Hull-1/Hull-3 crouch transitions, 18u step-up, ladders, and water."},
            {"file": "engine/ui/src/vgui_options_menus.cpp", "symbol": "draw_options_dialog", "role": "Exposes GRAPHICS API (RHI) (Auto/DX12/Vulkan/Metal) in OPTIONS -> VIDEO and SHIFT KEY MODE (cl_hl1_shift_mode 0/1/2) in OPTIONS -> MOUSE."},
            {"file": "engine/ui/src/hud_hl1_weapons.cpp", "symbol": "draw_hl1_original_weapon_buckets", "role": "Renders authentic Half-Life 640hud1..7.spr 5-bucket headers, collapsed bucket0 pips, weapon/weapon_s silhouettes, additive selection frames, and reserve ammo bars."},
            {"file": "engine/ui/src/hud_goldsrc.cpp", "symbol": "GoldSrcHudAssets::load_weapon_txt_hud_sprites", "role": "Parses sprites/weapon_*.txt and sprites/hud.txt crosshair entries (crosshairs.spr) and suppresses reticles on melee/throwables/empty hands."},
            {"file": "engine/world/src/world_sim_pushables.cpp", "symbol": "WorldSimulation::resolve_player_pushable_separation", "role": "Implements CPushable::Use (+use crate pulling within 64u) and swept solid AABB hull separation against static BSP, dynamic brushes, and the player."},
            {"file": "engine/world/src/world_sim_triggers.cpp", "symbol": "WorldSimulation::interact_use", "role": "Prioritizes aimed buttons over passive/hologram monster_generic guides, adds inflated look-ray AABB intersection for recessed buttons, and carries parented elevator buttons."},
        ],
    },
    {
        "id": "v0105-bot-pip-ballistics-physics-net",
        "title": "Live PiP Bot Camera, Posed OBB Hitboxes, Puppeteer, Shot-Time Ballistics, Bot Physics & Net Bot Replication",
        "category": "Smart Bots & Debugger (v0.10.5)",
        "summary": "Multi-backend corner PiP bot sub-viewport (Vulkan/DX12/Metal), 1st-person self-culling + local player 3D model, posed per-bone StudioMDL OBB hitboxes, Bot Puppeteer, shot-time wallbang ballistics, water/hazard/platform physics, CS 1.6 C4/hostage/shield fixes, HL1 DM projectiles/chargers/siren, and NetServer/NetClient BotSnapshot replication.",
        "steps": [
            {"file": "engine/runtime/src/engine_bot_debug.cpp", "symbol": "Engine::register_bot_debug_commands", "role": "Registers bot_pip (0/1/2), bot_pose_freeze, bot_debug_hitboxes, bot_tp/bot_bring/bot_goto, and bot_cmd puppeteer actions plus 3D OBB wireframe overlays."},
            {"file": "engine/world/src/cs_match_bot_puppeteer.cpp", "symbol": "CsMatchSystem::execute_bot_puppeteer_action", "role": "Drives grounded teleportation, mid-action pose freeze, forced animations, and on-demand reload/crouch/jump/shoot/plant/defuse/throw commands."},
            {"file": "engine/world/src/cs_match_bot_ballistics.cpp", "symbol": "CsMatchSystem::fire_bot_ballistic_shot", "role": "Executes shot-time 3D raycast ballistics with CS 1.6 wallbang penetration, shotgun pellet cones, teammate/hostage body-blocking, and bullet impact decals."},
            {"file": "engine/world/src/cs_match_bot_physics.cpp", "symbol": "CsMatchSystem::step_bot_water_and_hazards", "role": "Resolves solid actor-vs-actor hull collision, water buoyancy/swimming/drowning, fall damage, trigger_hurt/lava/slime/push volumes, and func_plat carry."},
            {"file": "engine/world/src/cs_match_tactical.cpp", "symbol": "CsMatchSystem::can_defuse_c4", "role": "Enforces 96u + Hull-0 LOS + single-defuser C4 lock, human-inclusive 1v1 fake-defuse, hostage A* kNoHostage routing, per-weapon reloads, eco scavenging, and Tactical Shield."},
            {"file": "engine/world/src/hl1_dm_bot_weapons.cpp", "symbol": "CsMatchSystem::step_dm_projectiles", "role": "Simulates physical HL1 DM RPG rockets, Crossbow bolts, arcing M203 grenades, hand grenades, 3D Gauss/Egon beams, and wall-charger +use channeling."},
            {"file": "engine/net/src/server_gameplay.cpp", "symbol": "NetServer::broadcast_snapshots", "role": "Replicates live server bots via MsgType::BotSnapshot (slots >= kBotSlotBase) and resolves remote client hitscan damage against server bots."},
        ],
    },
    {
        "id": "v0104-spine-vfs-cvar-binds",
        "title": "GoldSrc VFS Search Chain, Flagged CVars, Cbuf/wait & Live Keybinds",
        "category": "Engine Spine (v0.10.4)",
        "summary": "Authentic GoldSrc directory/.pak priority mounting, FCVAR_* flags with numeric bounds, frame-queued Cbuf execution with wait, and live bind/+action hold routing.",
        "steps": [
            {"file": "engine/core/src/vfs.cpp", "symbol": "Vfs::mount_goldsrc_search_chain", "role": "Mounts <mod>_downloads, <mod>_addon, <mod>_hd, <mod>, fallback mod (valve), and platform loose + pak0..pakN archives in priority order."},
            {"file": "engine/core/src/cvar.cpp", "symbol": "Console::register_cvar_bounded", "role": "Registers CVars with FCVAR_ARCHIVE/SERVER/CHEAT/PROTECTED flags, numeric min/max clamping, and Cbuf command queueing."},
            {"file": "engine/runtime/src/engine_commands.cpp", "symbol": "Engine::register_default_cvars_and_commands", "role": "Wires GoldSrc console commands, exec, alias, wait, map switching, and config persistence."},
            {"file": "engine/runtime/src/engine_keybinds.cpp", "symbol": "Engine::handle_key_event", "role": "Routes physical key & mouse wheel events through live bind tables, +/- hold actions, and config.cfg serialization."},
        ],
    },
    {
        "id": "v0104-studio-bsp-formats",
        "title": "Studio MDL v10 Hitboxes/Controllers, BSP30 64-Lightstyles & Aux Formats",
        "category": "Formats & Assets (v0.10.4)",
        "summary": "Per-bone Studio OBB hitboxes, bone controllers/attachments/bodygroups, 4-layer dynamic BSP30 lightmaps + R_LightPoint, WAD3 QPIC/FONT, and materials.txt/titles.txt/skill.cfg.",
        "steps": [
            {"file": "engine/formats/src/mdl10.cpp", "symbol": "parse_mdl10", "role": "Parses StudioMDL v10 headers, bones, hitboxes (mstudiobbox_t), bone controllers, attachments, bodyparts, and skin families."},
            {"file": "engine/formats/src/mdl10_anim.cpp", "symbol": "raycast_mdl10_hitboxes_goldsrc", "role": "Evaluates skeletal poses with controller deltas and intersects rays against per-bone OBB hitboxes with GoldSrc hitgroup multipliers."},
            {"file": "engine/formats/src/bsp30_lighting.cpp", "symbol": "sample_bsp30_light_point_goldsrc", "role": "Restages 4-layer 0..63 animated lightstyle blocks and samples recursive R_LightPoint ambient + direct world lighting."},
            {"file": "engine/formats/src/wad3.cpp", "symbol": "decode_goldsrc_qpic", "role": "Decodes WAD3 MIPTEX (0x43), QPIC HUD icons (0x42), bitmap qfont_t fonts (0x46), and index-alpha decals.wad lumps."},
            {"file": "engine/formats/src/goldsrc_aux.cpp", "symbol": "MaterialSurfaceMap::load_materials_txt", "role": "Parses sound/materials.txt texture-to-surface mappings alongside titles.txt HUD messages and skill.cfg difficulty tables."},
        ],
    },
    {
        "id": "v0104-physics-gunplay-vehicles",
        "title": "sv_physics, CS 1.6 FireBullets3 Gunplay & Controllable Vehicles/Turrets",
        "category": "Physics & Combat (v0.10.4)",
        "summary": "GoldSrc entity movetypes & 3-axis brush push/carry, 7-hitgroup OBB raycasting, multi-wallbang FireBullets3 + 2D KickBack + backstabs, drivable func_tracktrain/func_vehicle, and mountable func_tank* turrets.",
        "steps": [
            {"file": "engine/physics/src/sv_physics.cpp", "symbol": "step_entity_physics", "role": "Simulates MOVETYPE_PUSH/STEP/TOSS/BOUNCE/FLY/FLYMISSILE and resolves 3-axis mover push/carry with blocked reversal."},
            {"file": "engine/physics/src/player_move.cpp", "symbol": "PlayerMove::step", "role": "Implements 0.4s duck-hull spline transitions, jump stamina, PM_CheckFalling (>580 ups), drowning, and trace_texture footsteps."},
            {"file": "engine/world/src/world_sim_vehicles.cpp", "symbol": "WorldSimulation::step_vehicles_and_turrets", "role": "Drives player-controlled func_tracktrain / func_vehicle throttle gears (-1..4) & steering and func_tank* gun/laser/rocket/mortar turrets."},
            {"file": "engine/world/src/mod_weapons.cpp", "symbol": "ModArsenal::step", "role": "Applies 2D CS 1.6 KickBack recoil, directional punchangle decay, pin-pull grenade hold, and tactical shield states."},
            {"file": "engine/runtime/src/engine_ballistics.cpp", "symbol": "Engine::execute_player_weapon_and_turret_fire", "role": "Executes 7-hitgroup Studio OBB raycasting, 3.0x knife backstabs, and multi-surface FireBullets3 wallbang penetration."},
        ],
    },
    {
        "id": "v0104-dynamic-lighting-fx",
        "title": "Dynamic Point/Entity Lighting, RenderFX, Surface-Lit Decals & sRGB Parity",
        "category": "Graphics & FX (v0.10.4)",
        "summary": "16 GPU dynamic dlight_t sources, live 64-style lightmap restaging, R_LightPoint MDL ambient shading, 6 rendermodes + renderfx, 5 sprite orientations, lightmap-tinted decals, fog, and cl_righthand 0.",
        "steps": [
            {"file": "engine/runtime/src/engine_lighting_fx.cpp", "symbol": "Engine::populate_frame_lighting_and_fx", "role": "Populates dynamic dlights, projected flashlight, env_fog, gamma/brightness, V_CalcRoll, underwater warp, and NVG post-FX."},
            {"file": "engine/runtime/src/engine_lighting_fx.cpp", "symbol": "Engine::update_world_sprites_and_lightmaps", "role": "Restages dirty 64-style BSP30 lightmaps, orients 5 GoldSrc 3D sprite types, and builds camera-facing TE_BEAM* ribbons."},
            {"file": "engine/runtime/src/engine_lighting_fx.cpp", "symbol": "Engine::spawn_surface_decal", "role": "Projects depth-biased impact/scorch decals tinted by R_LightPoint surface ambient RGB and capped by r_decals."},
            {"file": "shaders/world/bsp_world.frag", "symbol": "main", "role": "Evaluates overbright lightmaps, 16 dynamic point/spot lights, rendermode/renderfx modulation, exponential/linear fog, and gamma."},
        ],
    },
    {
        "id": "v0104-audio-dsp-vgui2-menus",
        "title": "CHAN_* Audio DSP, ADPCM/MP3 Music Bus, VGUI2 Options/MOTD/Radio & Console UX",
        "category": "Audio & VGUI2 (v0.10.4)",
        "summary": "Entity-tracked CHAN_* channels & SND_* flags, 29-preset room_type Schroeder-Moorer reverb + underwater LPF, MS/IMA ADPCM & MP3 music bus, rich VOX sentences, VGUI2 4-tab Options/MOTD/Class/Radio menus, and console scrollback/autocomplete.",
        "steps": [
            {"file": "engine/audio/src/audio_engine.cpp", "symbol": "AudioEngine::play", "role": "Manages entity+channel voice replacement, SND_STOP/SND_CHANGE_VOL/SND_CHANGE_PITCH, dedicated MP3Volume bus, and CoreAudio/WinMM/ALSA/AAudio output."},
            {"file": "engine/audio/src/audio_dsp.cpp", "symbol": "RoomReverbDsp::process_stereo", "role": "Applies 29 GoldSrc room_type (0..28) stereo comb/allpass reverb presets and 2-pole underwater low-pass muffling."},
            {"file": "engine/audio/src/mp3_decode.cpp", "symbol": "decode_mp3", "role": "Decodes MPEG-1/2/2.5 Layer I/II/III soundtracks (with ID3v2/ID3v1 stripping) via native OS codecs and clean-room fallback."},
            {"file": "engine/ui/src/vgui_options_menus.cpp", "symbol": "draw_options_dialog", "role": "Renders and hit-tests the 4-tab VGUI2 Options dialog, scrollable MOTD briefing window, CS Class selector, and Z/X/C Radio menus."},
            {"file": "engine/runtime/src/engine_vgui_menus.cpp", "symbol": "Engine::register_batch5_cvars_and_commands", "role": "Wires rich sentences.txt VOX modifiers, hud_fastswitch 0 bucket preview, mp3/cd/speak/motd/radio1..3, console scrollback, and map/exec Tab-completion."},
        ],
    },
    {
        "id": "smart-bots-ai",
        "title": "Smart Bots Core (gsr_ai) — Perception, NavGraph & Utility AI",
        "category": "AI & Bots",
        "summary": "Shared human-like bot architecture for CS 1.6 and HL1 Deathmatch with sensory memory, A* nav graphs, lead aiming, squad coordination, and personality profiles.",
        "steps": [
            {"file": "engine/ai/src/perception.cpp", "symbol": "PerceptionSystem::update_vision", "role": "Tracks visual LOS threats, smoke attenuation, heard footsteps/gunfire, and decaying threat memory."},
            {"file": "engine/ai/src/nav_graph.cpp", "symbol": "NavGraph::build_from_bsp", "role": "Samples indoor/outdoor BSP floors, walkable glass, vents, ladders, doors, and jump/crouch links into a tactical waypoint graph."},
            {"file": "engine/ai/src/nav_graph_query.cpp", "symbol": "NavGraph::find_path", "role": "Solves hazard- and danger-weighted A* paths with edge flags for crouch, jump, ladder, door, and breakable traversal."},
            {"file": "engine/ai/src/utility_ai.cpp", "symbol": "UtilityBrain::evaluate", "role": "Scores competing combat, objective, scavenging, and retreat actions via response curves and personality weights."},
            {"file": "engine/ai/src/human_motor.cpp", "symbol": "HumanMotor::step_aim", "role": "Drives smooth spring-damped aim, projectile lead prediction, counter-strafing, and stuck watchdogs."},
            {"file": "engine/ai/src/squad_blackboard.cpp", "symbol": "SquadBlackboard::report_threat", "role": "Coordinates team threat sharing, slot reservations, trade-frags, cleared sectors, and DM anti-leader coalitions."},
            {"file": "engine/runtime/src/engine_ai_studio.cpp", "symbol": "Engine::export_ai_studio_snapshot", "role": "Streams live bot utility scores, nav paths, confidence, and free/follow camera controls to the AI Debug Studio."},
        ],
    },
    {
        "id": "cs16-bots-round",
        "title": "CS 1.6 Match Loop, Tactical Bot Combat & Locomotion",
        "category": "Gameplay & AI",
        "summary": "Modular Counter-Strike 1.6 & HL1 DM bot simulation split across perception/utility decisions, hitscan/projectile combat, and A* obstacle-steering locomotion.",
        "steps": [
            {"file": "engine/ai/src/cs_tactical_adapter.cpp", "symbol": "evaluate_cs_fire_discipline", "role": "Computes CS 1.6 bot buy plans, bomb site rotations, defuse priorities, and tap/burst/spray fire discipline."},
            {"file": "engine/world/src/cs_match_bots.cpp", "symbol": "CsMatchSystem::step_bots", "role": "Steps per-bot perception, squad blackboard sync, scavenging, satchel traps, and weapon firing."},
            {"file": "engine/world/src/cs_match_bot_locomotion.cpp", "symbol": "CsMatchSystem::step_bot_locomotion", "role": "Executes A* waypoint traversal, proactive Hull-3 vent crouching, ladder climbing, 4-ray obstacle steering, and unstuck recovery."},
            {"file": "engine/world/src/cs_match_bot_combat.cpp", "symbol": "CsMatchSystem::raycast_hit_bot_or_hostage", "role": "Performs hitscan ray vs bot/hostage hitboxes, damage/armor application, gear drops, and kill-feed emission."},
            {"file": "engine/world/src/mod_weapons_cstrike.cpp", "symbol": "build_cstrike_weapon_catalog", "role": "Registers CS 1.6 pistols, shotguns, SMGs, rifles, snipers, machine gun, buy prices, recoil, and armor penetration."},
            {"file": "engine/runtime/src/engine_combat.cpp", "symbol": "Engine::apply_cs_match_events", "role": "Turns bot gunfire, hits, kills, C4 beeps, and round events into 3D audio, killfeed entries, and HUD updates."},
        ],
    },
    {
        "id": "hl1-weapons-hud",
        "title": "HL1 11-Weapon Arsenal & 5-Bucket GoldSrc HUD",
        "category": "Gameplay & UI",
        "summary": "Full Half-Life 1 weapon progression across 5 HUD buckets (Melee, Sidearms, Rifles, Heavy/Energy, Explosives) with primary and ALT-fire modes.",
        "steps": [
            {"file": "engine/world/include/gsr/world/weapons.hpp", "symbol": "WeaponId", "role": "Defines all HL1 weapons (Crowbar, 9mm Handgun/AR, .357, Shotgun, Crossbow, RPG, Tau, Gluon, Frag, Satchel, Tripmine, Snark)."},
            {"file": "engine/world/src/weapons.cpp", "symbol": "WeaponArsenal::select_slot", "role": "Implements fire rates, spread, reload timings, 5-bucket slot ordering, Tau charge, and ALT-fire behaviors."},
            {"file": "engine/ui/src/hud_goldsrc.cpp", "symbol": "HudRenderer::draw_goldsrc_hud", "role": "Renders the authentic GoldSrc 5-bucket weapon selection bar, ammo counters, crosshair, radar, and damage indicators."},
            {"file": "engine/runtime/src/engine_frame.cpp", "symbol": "Engine::step_player", "role": "Processes 100 Hz player movement, weapon switching, primary/ALT fire commands, and interaction rays."},
            {"file": "engine/runtime/src/engine_render.cpp", "symbol": "Engine::render_frame", "role": "Builds PVS-culled world slices, viewmodel poses, HUD batches, and submits the frame to the active RHI device."},
        ],
    },
    {
        "id": "mp-movement",
        "title": "Multiplayer Movement & High-FPS 100 Hz Physics",
        "category": "Multiplayer",
        "summary": "How keyboard/mouse input becomes 100 Hz fixed-step UserCmds, moves the player on the server, and reconciles smoothly on the client at 60–360+ FPS.",
        "steps": [
            {"file": "platform/desktop/platform_win32.cpp", "symbol": "run_win32_windowed", "role": "Captures raw mouse deltas and keyboard scan codes, routing gameplay binds into MoveCommand."},
            {"file": "engine/physics/src/player_move.cpp", "symbol": "PlayerMove::step", "role": "Runs 100 Hz (10 ms) fixed-step local prediction with GoldSrc friction, air-accel, and swept BSP collision."},
            {"file": "engine/net/src/client.cpp", "symbol": "NetClient::send_user_cmd", "role": "Encodes UserCmd into UDP packet, stores it in pred_ring_ for replay, and transmits."},
            {"file": "engine/net/src/server.cpp", "symbol": "NetServer::start", "role": "Validates burst cap, steps authoritative ClientSlot::move, records lag-comp history, and broadcasts snapshots."},
            {"file": "engine/net/src/server_gameplay.cpp", "symbol": "NetServer::resolve_hitscan", "role": "Resolves lag-compensated authoritative server hitscan/projectile combat, round rules, and score broadcasts."},
            {"file": "engine/net/src/client.cpp", "symbol": "NetClient::reconcile_local_player", "role": "Compares server snapshot vs local state; replays unacked commands if drift > 4u and smooths visual offset."},
        ],
    },
    {
        "id": "remote-models",
        "title": "CS 1.6 & HL1 Dynamic StudioMDL Entity Rendering",
        "category": "Graphics & Multiplayer",
        "summary": "How remote players, bots, hostages, NPCs, dropped weapons, and 3D projectiles are posed and batched for GPU rendering.",
        "steps": [
            {"file": "engine/net/src/client.cpp", "symbol": "NetClient::sample_remote_players", "role": "Interpolates remote player origin, yaw, crouch, team, and model_name from the snapshot ring."},
            {"file": "engine/runtime/src/engine_remote_models.cpp", "symbol": "Engine::resolve_remote_player_model_candidates", "role": "Picks CS 1.6 CT/T models (urban/gsg9/sas/gign or terror/leet/arctic/guerilla) in cstrike, or cl_model in HL1 DM."},
            {"file": "engine/runtime/src/engine_remote_models.cpp", "symbol": "Engine::get_or_load_world_mdl", "role": "Loads and caches MDL10 geometry, upper/lower skeletal sequences, hitboxes, and embedded/external textures."},
            {"file": "engine/runtime/src/engine_remote_models.cpp", "symbol": "Engine::rebuild_dynamic_entity_texture_atlas", "role": "Uploads all cached player/bot/NPC/weapon skins into the active RHI backend once when dirty."},
            {"file": "engine/runtime/src/engine_remote_models.cpp", "symbol": "Engine::update_remote_player_meshes", "role": "Evaluates layered upper/lower skeletal poses and submits batched dynamic entity vertices to Vulkan / DX12 / Metal."},
        ],
    },
    {
        "id": "hl1-world-triggers",
        "title": "HL1 World Entities, Brush Movers, Triggers & State Persistence",
        "category": "Gameplay",
        "summary": "How BSP point and brush entities load, animate, trigger multi_manager chains, and serialize across save/load and multiplayer.",
        "steps": [
            {"file": "engine/formats/src/bsp30_parse.cpp", "symbol": "parse_entity_lump", "role": "Tokenizes the BSP entity lump key-value blocks and validates GoldSrc v30 lump headers."},
            {"file": "engine/formats/src/bsp30.cpp", "symbol": "build_bsp30_world", "role": "Builds batched world & submodel meshes, WAD3 textures, +0/+a/-0/scroll animations, and lightmap atlases."},
            {"file": "engine/world/src/world_sim_load.cpp", "symbol": "WorldSimulation::load_from_world", "role": "Loads point entities, relays, multi_managers, scripted sequences, ambient emitters, pickups, and HL1 NPCs."},
            {"file": "engine/world/src/world_sim_load_brushes.cpp", "symbol": "WorldSimulation::load_brush_entity_from_world", "role": "Configures brush entities (*N submodels): doors, rotators, buttons, platforms, trains, chargers, breakables, and triggers."},
            {"file": "engine/world/src/world_simulation.cpp", "symbol": "WorldSimulation::step", "role": "Advances moving brush solids, NPCs, touch/use triggers, and pending target fires each tick."},
            {"file": "engine/world/src/world_sim_state.cpp", "symbol": "WorldSimulation::collect_solid_boxes", "role": "Serializes and restores deterministic world entity & globalstate snapshots for quick save/load and level transitions."},
        ],
    },
    {
        "id": "friends-launcher",
        "title": "Platform Launchers, Direct FFI, Friends & Invite Codes",
        "category": "Platform & Social",
        "summary": "How the Rust Windows Launcher, Desktop Menus, and Android Compose Hub connect to the engine, Steam libraries, and Friends relay.",
        "steps": [
            {"file": "engine/runtime/src/engine_ffi.cpp", "symbol": "gsr_ffi_launch_desktop", "role": "Exposes the C-ABI Direct FFI boundary verified in lockstep with Rust via tools/check_ffi_abi.py."},
            {"file": "platform/windows/launcher/src/ui.rs", "symbol": "spawn_engine_task", "role": "Standalone eframe/egui Windows hub for Steam mod discovery, RHI switching, server browser, and AI Debug Studio."},
            {"file": "platform/desktop/desktop_menu.cpp", "symbol": "DesktopMenuController::sync_to_engine", "role": "Drives the built-in dark-slate launcher/options state on Win32 and Linux X11 (mirrored by macos_menu.mm on macOS)."},
            {"file": "engine/net/src/friends.cpp", "symbol": "RelayFriendService", "role": "Persists local identity & friends list and encodes/decodes Crockford Base32 GSR-XXXX-XXXX-XXXXX invite codes."},
            {"file": "tools/gsr_relay.cpp", "symbol": "main", "role": "Zero-dependency self-hostable UDP relay for presence heartbeats, friend requests, and lobby invite routing."},
        ],
    },
    {
        "id": "rhi-rendering",
        "title": "Modular Multi-Backend Rendering (Vulkan / DirectX 12 / Metal)",
        "category": "Graphics",
        "summary": "How one engine frame renders identically across modularized Vulkan, DirectX 12, and Apple Metal backends with strict symbol isolation.",
        "steps": [
            {"file": "engine/rhi/include/gsr/rhi/rhi_device.hpp", "symbol": "create_device", "role": "Backend-agnostic RHI Device contract for BSP worlds, lightmap slices, dynamic StudioMDLs, sprites, decals, and HUD batches."},
            {"file": "engine/rhi/src/rhi_factory.cpp", "symbol": "create_device", "role": "Selects DirectX 12, Vulkan, Metal, or Null based on r_backend and compiled platform capabilities."},
            {"file": "engine/rhi/src/vulkan/vk_pipelines.cpp", "symbol": "VulkanDevice::create_graphics_pipelines", "role": "Builds Early-Z opaque, { alpha-cutout, translucent, additive, skybox, sprite, and 2D HUD SPIR-V pipelines (<=128B push constants)."},
            {"file": "engine/rhi/src/vulkan/vk_frame_record.cpp", "symbol": "VulkanDevice::record_frame_commands", "role": "Records dynamic vertex/lightmap uploads and TBDR-friendly render pass draw calls on Linux, Android, and Windows."},
            {"file": "engine/rhi/src/dx12/dx12_frame_record.cpp", "symbol": "Dx12Device::render_demo_frame", "role": "Executes DirectX 12 command lists with partitioned SRV/sampler heaps, flip-model tearing, and motion-vector targets."},
            {"file": "engine/rhi/src/metal/metal_frame_record.mm", "symbol": "MetalDevice::render_demo_frame", "role": "Encodes Apple Silicon Metal render passes with memoryless tile depth and CAMetalLayer triple buffering."},
        ],
    },
]

CPP_FUNC_RE = re.compile(
    r"^(?:\[\[nodiscard\]\]\s+)?(?:static\s+|inline\s+|constexpr\s+|virtual\s+|explicit\s+)*"
    r"(?:\[\[nodiscard\]\]\s+)?"
    r"(?:[\w:<>,*&\[\]\s]+?)\s+"
    r"((?:[A-Za-z_]\w*::)*~?[A-Za-z_]\w*)\s*\([^;{}]*\)\s*(?:const\s*)?(?:noexcept\s*)?(?:override\s*)?\{\s*$"
)
CTOR_DTOR_RE = re.compile(
    r"^(?:inline\s+|explicit\s+)*"
    r"((?:[A-Za-z_]\w*::)?~?[A-Za-z_]\w*)\s*\([^;{}]*\)\s*(?:noexcept\s*)?(?:override\s*)?(?::\s*[^{;]+)?\{\s*$"
)
RUST_FN_RE = re.compile(
    r"^\s*(?:pub(?:\([^)]*\))?\s+)?(?:const\s+)?(?:async\s+)?(?:unsafe\s+)?(?:extern\s+\"[^\"]+\"\s+)?fn\s+([A-Za-z_]\w*)\b"
)
KOTLIN_FUN_RE = re.compile(
    r"^\s*(?:(?:private|public|internal|protected|override|suspend|inline)\s+)*fun\s+(?:[A-Za-z0-9_<>.,?\s]+\.)?([A-Za-z_]\w*)\s*\("
)
OBJC_METHOD_RE = re.compile(
    r"^\s*[-+]\s*\([^)]+\)\s*([A-Za-z_]\w*)"
)

NON_FUNC_NAMES = {
    "if", "for", "while", "switch", "catch", "else", "namespace",
    "return", "co_return", "sizeof", "alignof", "decltype", "throw",
    "struct", "class", "enum", "typedef", "using", "lock_guard", "scoped_lock",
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
        if not prev or prev.startswith("#") or prev.startswith("@") or prev.startswith("[["):
            continue
        if prev.startswith("//"):
            return prev.lstrip("/ ").strip()[:140]
        if prev.endswith("*/"):
            txt = prev.rstrip("*/ ").lstrip("/* ").strip()
            if txt:
                return txt[:140]
        break
    return ""


def _match_cpp_sig(sig: str):
    m = CPP_FUNC_RE.match(sig)
    if m and m.group(1) not in NON_FUNC_NAMES:
        return m.group(1)
    m2 = CTOR_DTOR_RE.match(sig)
    if m2:
        name = m2.group(1)
        base = name.split("::")[-1].lstrip("~")
        if base and base[0].isupper() and name not in NON_FUNC_NAMES:
            return name
    return None


def extract_outline(lines, ext=""):
    """Extract C++/Objective-C++/Rust/Kotlin function definitions with line spans."""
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

        if ext == ".rs":
            mr = RUST_FN_RE.match(ln)
            if mr and ";" not in stripped:
                symbols.append({
                    "name": mr.group(1),
                    "line": i + 1,
                    "doc": _extract_doc_comment(lines, i + 1),
                })
            i += 1
            continue

        if ext in {".kt", ".java"}:
            mk = KOTLIN_FUN_RE.match(ln)
            if mk:
                symbols.append({
                    "name": mk.group(1),
                    "line": i + 1,
                    "doc": _extract_doc_comment(lines, i + 1),
                })
            i += 1
            continue

        if ext in {".mm", ".m"}:
            mo = OBJC_METHOD_RE.match(ln)
            if mo and not stripped.endswith(";"):
                symbols.append({
                    "name": mo.group(1),
                    "line": i + 1,
                    "doc": _extract_doc_comment(lines, i + 1),
                })
                i += 1
                continue

        # Single-line C++ function/method
        name = _match_cpp_sig(stripped if ln.startswith("    ") else ln.strip()) if not ln.startswith("        ") else None
        if name:
            symbols.append({
                "name": name,
                "line": i + 1,
                "doc": _extract_doc_comment(lines, i + 1),
            })
            i += 1
            continue

        # Multi-line C++ signature (up to 22 lines for wide RHI/AI method parameter lists)
        if (
            not ln.startswith("        ")
            and "(" in stripped
            and ";" not in stripped
            and "{" not in stripped
            and not stripped.startswith(("if ", "if(", "for ", "for(", "while ", "while(", "switch ", "switch(", "return "))
        ):
            combined = stripped
            matched = False
            for extra in range(1, 24):
                if i + extra >= n:
                    break
                nxt = cleaned[i + extra].strip()
                if not nxt:
                    continue
                if ";" in nxt and "{" not in nxt:
                    break
                # Strip default `= {}` inside parameter lists before regex matching
                nxt_norm = re.sub(r"=\s*\{\s*\}", "", nxt)
                combined = combined.rstrip() + " " + nxt_norm
                if "{" in nxt_norm:
                    cand = _match_cpp_sig(combined)
                    if cand:
                        symbols.append({
                            "name": cand,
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


def _collect_range_diff(repo: Path, rev_range: str, prev_ref: str | None, cur_ref: str):
    try:
        commits = subprocess.check_output(
            ["git", "log", "--oneline", "-n", "15", rev_range],
            cwd=repo, text=True
        ).strip().splitlines()
        stat_lines = subprocess.check_output(
            ["git", "diff", "--stat=160,120", prev_ref, cur_ref] if prev_ref else ["git", "show", "--stat=160,120", "--oneline", cur_ref],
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
    return commits, summary_line, touched


def collect_releases(repo: Path):
    """Parse git tags (plus Unreleased main commits ahead of latest tag) for the Release Diff Explorer."""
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

    # Prepend Unreleased main work if HEAD is ahead of the latest tag
    if tag_list:
        latest_tag = tag_list[0][0]
        try:
            ahead_cnt = int(subprocess.check_output(
                ["git", "rev-list", "--count", f"{latest_tag}..HEAD"],
                cwd=repo, text=True
            ).strip())
        except Exception:
            ahead_cnt = 0
        if ahead_cnt > 0:
            head_short = subprocess.check_output(["git", "rev-parse", "--short", "HEAD"], cwd=repo, text=True).strip()
            head_date = subprocess.check_output(["git", "log", "-1", "--format=%cs", "HEAD"], cwd=repo, text=True).strip()
            commits, summary_line, touched = _collect_range_diff(repo, f"{latest_tag}..HEAD", latest_tag, "HEAD")
            releases.append({
                "tag": f"main @ {head_short}",
                "date": head_date,
                "title": f"Unreleased main Work ({ahead_cnt} commits ahead of {latest_tag})",
                "prev_tag": latest_tag,
                "summary": summary_line,
                "commits": commits,
                "touched_files": touched[:40],
            })

    for idx, (tag, date, subj) in enumerate(tag_list):
        prev_tag = tag_list[idx + 1][0] if idx + 1 < len(tag_list) else None
        rev_range = f"{prev_tag}..{tag}" if prev_tag else tag
        commits, summary_line, touched = _collect_range_diff(repo, rev_range, prev_tag, tag)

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
            symbols = extract_outline(lines, ext) if is_code else []
            deps = extract_includes(lines) if is_code else []

            file_entry = {
                "path": str(rel).replace("\\", "/"),
                "module": mod,
                "lines": loc,
                "ext": ext or "cmake",
                "symbol_count": len(symbols),
                "symbols": symbols[:180],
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
        [f for f in all_files if f["ext"] in {".cpp", ".hpp", ".mm", ".kt", ".rs"}],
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
    json_path.write_text(raw + "\n", encoding="utf-8", newline="\n")
    js_path.write_text("window.CODEMAP_DATA = " + raw + ";\n", encoding="utf-8", newline="\n")
    lines_js_path.write_text(
        "window.CODEMAP_SOURCES = " + json.dumps(source_map, separators=(",", ":")) + ";\n",
        encoding="utf-8",
        newline="\n",
    )
    print(f"Indexed {payload['totals']['files']} files ({payload['totals']['lines']:,} lines, {payload['totals']['symbols']} symbols) -> {json_path} + {lines_js_path}")


if __name__ == "__main__":
    main()
