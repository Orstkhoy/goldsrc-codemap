window.CODEMAP_DATA = {
  "repo_name": "goldsrc-reborn",
  "generated_at": "2026-12-16 20:49 UTC",
  "head_sha": "e91bf84",
  "latest_tag": "v0.10.3",
  "totals": {
    "files": 198,
    "lines": 97265,
    "modules": 21,
    "symbols": 1925
  },
  "cmake_graph": {
    "layers": [
      {
        "level": 0,
        "name": "Foundation",
        "nodes": [
          "gsr_core"
        ]
      },
      {
        "level": 1,
        "name": "Asset Formats",
        "nodes": [
          "gsr_formats"
        ]
      },
      {
        "level": 2,
        "name": "Simulation & Hardware",
        "nodes": [
          "gsr_physics",
          "gsr_rhi",
          "gsr_audio"
        ]
      },
      {
        "level": 3,
        "name": "AI & Mod Compat",
        "nodes": [
          "gsr_ai",
          "gsr_compat"
        ]
      },
      {
        "level": 4,
        "name": "World & Gameplay",
        "nodes": [
          "gsr_world"
        ]
      },
      {
        "level": 5,
        "name": "Networking & UI",
        "nodes": [
          "gsr_net",
          "gsr_ui"
        ]
      },
      {
        "level": 6,
        "name": "Engine Runtime",
        "nodes": [
          "gsr_runtime"
        ]
      },
      {
        "level": 7,
        "name": "Platform Hosts",
        "nodes": [
          "goldsrc_reborn",
          "goldsrc_reborn_android"
        ]
      }
    ],
    "nodes": [
      {
        "id": "gsr_core",
        "module": "engine/core",
        "level": 0,
        "layer": "Foundation",
        "depends_on": [],
        "used_by": [
          "gsr_ai",
          "gsr_audio",
          "gsr_compat",
          "gsr_formats",
          "gsr_net",
          "gsr_physics",
          "gsr_rhi",
          "gsr_runtime",
          "gsr_ui",
          "gsr_world"
        ]
      },
      {
        "id": "gsr_formats",
        "module": "engine/formats",
        "level": 1,
        "layer": "Asset Formats",
        "depends_on": [
          "gsr_core"
        ],
        "used_by": [
          "gsr_ai",
          "gsr_net",
          "gsr_physics",
          "gsr_runtime",
          "gsr_ui",
          "gsr_world"
        ]
      },
      {
        "id": "gsr_physics",
        "module": "engine/physics",
        "level": 2,
        "layer": "Simulation & Hardware",
        "depends_on": [
          "gsr_core",
          "gsr_formats"
        ],
        "used_by": [
          "gsr_ai",
          "gsr_net",
          "gsr_runtime",
          "gsr_world"
        ]
      },
      {
        "id": "gsr_rhi",
        "module": "engine/rhi",
        "level": 2,
        "layer": "Simulation & Hardware",
        "depends_on": [
          "gsr_core"
        ],
        "used_by": [
          "gsr_runtime"
        ]
      },
      {
        "id": "gsr_audio",
        "module": "engine/audio",
        "level": 2,
        "layer": "Simulation & Hardware",
        "depends_on": [
          "gsr_core"
        ],
        "used_by": [
          "gsr_runtime"
        ]
      },
      {
        "id": "gsr_ai",
        "module": "engine/ai",
        "level": 3,
        "layer": "AI & Mod Compat",
        "depends_on": [
          "gsr_core",
          "gsr_formats",
          "gsr_physics"
        ],
        "used_by": [
          "gsr_world"
        ]
      },
      {
        "id": "gsr_compat",
        "module": "engine/compat",
        "level": 3,
        "layer": "AI & Mod Compat",
        "depends_on": [
          "gsr_core"
        ],
        "used_by": [
          "gsr_runtime"
        ]
      },
      {
        "id": "gsr_world",
        "module": "engine/world",
        "level": 4,
        "layer": "World & Gameplay",
        "depends_on": [
          "gsr_ai",
          "gsr_core",
          "gsr_formats",
          "gsr_physics"
        ],
        "used_by": [
          "gsr_net",
          "gsr_runtime"
        ]
      },
      {
        "id": "gsr_net",
        "module": "engine/net",
        "level": 5,
        "layer": "Networking & UI",
        "depends_on": [
          "gsr_core",
          "gsr_formats",
          "gsr_physics",
          "gsr_world"
        ],
        "used_by": [
          "gsr_runtime",
          "gsr_ui"
        ]
      },
      {
        "id": "gsr_ui",
        "module": "engine/ui",
        "level": 5,
        "layer": "Networking & UI",
        "depends_on": [
          "gsr_core",
          "gsr_formats",
          "gsr_net"
        ],
        "used_by": [
          "gsr_runtime"
        ]
      },
      {
        "id": "gsr_runtime",
        "module": "engine/runtime",
        "level": 6,
        "layer": "Engine Runtime",
        "depends_on": [
          "gsr_audio",
          "gsr_compat",
          "gsr_core",
          "gsr_formats",
          "gsr_net",
          "gsr_physics",
          "gsr_rhi",
          "gsr_ui",
          "gsr_world"
        ],
        "used_by": [
          "goldsrc_reborn",
          "goldsrc_reborn_android",
          "gsr_engine_ffi"
        ]
      },
      {
        "id": "goldsrc_reborn",
        "module": "platform/desktop",
        "level": 7,
        "layer": "Platform Hosts",
        "depends_on": [
          "gsr_runtime"
        ],
        "used_by": []
      },
      {
        "id": "goldsrc_reborn_android",
        "module": "platform/android",
        "level": 7,
        "layer": "Platform Hosts",
        "depends_on": [
          "gsr_runtime"
        ],
        "used_by": []
      }
    ]
  },
  "modules": [
    {
      "id": "engine/world",
      "title": "World Simulation, Weapons & CS 1.6 Match",
      "layer": "Gameplay",
      "summary": "Interactive BSP brush entities (doors, buttons, trams, trigger_hurt, multi_manager), 11 HL1 weapons (Crowbar to Gluon Gun/Satchel/Snark), CS 1.6 weapon arsenal, projectiles, round/economy/C4/hostage logic.",
      "file_count": 14,
      "total_lines": 15612,
      "files": [
        "engine/world/include/gsr/world/cs_match.hpp",
        "engine/world/include/gsr/world/mod_weapons.hpp",
        "engine/world/include/gsr/world/weapons.hpp",
        "engine/world/include/gsr/world/world_simulation.hpp",
        "engine/world/src/cs_match.cpp",
        "engine/world/src/cs_match_bots.cpp",
        "engine/world/src/cs_match_internal.hpp",
        "engine/world/src/cs_match_objectives.cpp",
        "engine/world/src/mod_weapons.cpp",
        "engine/world/src/weapons.cpp",
        "engine/world/src/world_sim_internal.hpp",
        "engine/world/src/world_sim_load.cpp",
        "engine/world/src/world_sim_triggers.cpp",
        "engine/world/src/world_simulation.cpp"
      ],
      "depends_on": [
        "engine/ai",
        "engine/core",
        "engine/formats",
        "engine/physics"
      ],
      "used_by": [
        "engine/net",
        "engine/runtime",
        "tests"
      ]
    },
    {
      "id": "engine/runtime",
      "title": "Engine Runtime & Main Loop",
      "layer": "Core Runtime",
      "summary": "Central orchestrator tying together input, fixed-step physics, world simulation, CS 1.6 match state, Smart Bots AI, multiplayer client/server sync, audio, 5-bucket HUD, and RHI frame submission.",
      "file_count": 12,
      "total_lines": 12021,
      "files": [
        "engine/runtime/include/gsr/runtime/engine.hpp",
        "engine/runtime/include/gsr/runtime/engine_ffi.h",
        "engine/runtime/src/dialog_controller.cpp",
        "engine/runtime/src/engine.cpp",
        "engine/runtime/src/engine_audio_ui.cpp",
        "engine/runtime/src/engine_combat.cpp",
        "engine/runtime/src/engine_commands.cpp",
        "engine/runtime/src/engine_ffi.cpp",
        "engine/runtime/src/engine_frame.cpp",
        "engine/runtime/src/engine_internal.hpp",
        "engine/runtime/src/engine_net_diag.cpp",
        "engine/runtime/src/engine_world_load.cpp"
      ],
      "depends_on": [
        "engine/audio",
        "engine/compat",
        "engine/core",
        "engine/formats",
        "engine/net",
        "engine/physics",
        "engine/rhi",
        "engine/ui",
        "engine/world"
      ],
      "used_by": [
        "platform/android",
        "platform/desktop",
        "tests"
      ]
    },
    {
      "id": "engine/rhi",
      "title": "Render Hardware Interface (RHI)",
      "layer": "Graphics",
      "summary": "Multi-backend GPU abstraction with native Vulkan, DirectX 12, Apple Metal, and headless Null implementations for BSP worlds, lightmaps, dynamic MDL entities, viewmodels, and 2D UI.",
      "file_count": 14,
      "total_lines": 11609,
      "files": [
        "engine/rhi/include/gsr/rhi/rhi_command_list.hpp",
        "engine/rhi/include/gsr/rhi/rhi_device.hpp",
        "engine/rhi/include/gsr/rhi/rhi_types.hpp",
        "engine/rhi/src/rhi_factory.cpp",
        "engine/rhi/src/dx12/dx12_device.cpp",
        "engine/rhi/src/dx12/dx12_device.hpp",
        "engine/rhi/src/dx12/streamline_dx12.cpp",
        "engine/rhi/src/dx12/streamline_dx12.hpp",
        "engine/rhi/src/metal/metal_device.hpp",
        "engine/rhi/src/metal/metal_device.mm",
        "engine/rhi/src/metal/metal_stub.cpp",
        "engine/rhi/src/null/null_device.cpp",
        "engine/rhi/src/vulkan/vk_device.cpp",
        "engine/rhi/src/vulkan/vk_device.hpp"
      ],
      "depends_on": [
        "engine/core"
      ],
      "used_by": [
        "engine/runtime"
      ]
    },
    {
      "id": "tests",
      "title": "Automated Regression & Unit Test Suite",
      "layer": "Quality",
      "summary": "Fast (<1s) C++20 CTest suite verifying BSP/MDL parsing, physics parity, Smart Bots AI, CS 1.6 & HL1 DM gameplay rules, multiplayer netcode, and hotfix regressions.",
      "file_count": 7,
      "total_lines": 7204,
      "files": [
        "tests/test_ai_bots.cpp",
        "tests/test_core_formats.cpp",
        "tests/test_game_dll.cpp",
        "tests/test_harness.hpp",
        "tests/test_main.cpp",
        "tests/test_multiplayer_ui.cpp",
        "tests/test_world_physics.cpp"
      ],
      "depends_on": [
        "engine/ai",
        "engine/audio",
        "engine/compat",
        "engine/core",
        "engine/formats",
        "engine/net",
        "engine/physics",
        "engine/runtime",
        "engine/ui",
        "engine/world"
      ],
      "used_by": []
    },
    {
      "id": "engine/ai",
      "title": "Smart Bots Core (gsr_ai)",
      "layer": "AI",
      "summary": "Shared AI core powering CS 1.6 and HL1 Deathmatch bots: NavGraph pathfinding, sensory PerceptionSystem, HumanMotor look/lead-aim, UtilityAI, SquadBlackboard, personalities, and tactical/arena adapters.",
      "file_count": 19,
      "total_lines": 6824,
      "files": [
        "engine/ai/include/gsr/ai/ai_agent.hpp",
        "engine/ai/include/gsr/ai/cs_tactical_adapter.hpp",
        "engine/ai/include/gsr/ai/dm_arena_adapter.hpp",
        "engine/ai/include/gsr/ai/human_motor.hpp",
        "engine/ai/include/gsr/ai/nav_graph.hpp",
        "engine/ai/include/gsr/ai/perception.hpp",
        "engine/ai/include/gsr/ai/personality.hpp",
        "engine/ai/include/gsr/ai/squad_blackboard.hpp",
        "engine/ai/include/gsr/ai/utility_ai.hpp",
        "engine/ai/include/gsr/ai/world_view.hpp",
        "engine/ai/src/ai_agent.cpp",
        "engine/ai/src/cs_tactical_adapter.cpp",
        "engine/ai/src/dm_arena_adapter.cpp",
        "engine/ai/src/human_motor.cpp",
        "engine/ai/src/nav_graph.cpp",
        "engine/ai/src/perception.cpp",
        "engine/ai/src/personality.cpp",
        "engine/ai/src/squad_blackboard.cpp",
        "engine/ai/src/utility_ai.cpp"
      ],
      "depends_on": [
        "engine/core",
        "engine/physics"
      ],
      "used_by": [
        "engine/world",
        "tests"
      ]
    },
    {
      "id": "engine/net",
      "title": "Multiplayer Netcode, Server Browser & Friends",
      "layer": "Networking",
      "summary": "Authoritative UDP NetServer and predictive NetClient with 100 Hz UserCmds, snapshot interpolation, lag compensation, ADPCM voice chat, server list persistence, and Friends/Invite codes.",
      "file_count": 15,
      "total_lines": 6472,
      "files": [
        "engine/net/include/gsr/net/bitbuf.hpp",
        "engine/net/include/gsr/net/client.hpp",
        "engine/net/include/gsr/net/friends.hpp",
        "engine/net/include/gsr/net/netchan.hpp",
        "engine/net/include/gsr/net/protocol.hpp",
        "engine/net/include/gsr/net/server.hpp",
        "engine/net/include/gsr/net/server_list_store.hpp",
        "engine/net/include/gsr/net/udp_socket.hpp",
        "engine/net/include/gsr/net/voice.hpp",
        "engine/net/src/client.cpp",
        "engine/net/src/friends.cpp",
        "engine/net/src/netchan.cpp",
        "engine/net/src/server.cpp",
        "engine/net/src/server_list_store.cpp",
        "engine/net/src/udp_socket.cpp"
      ],
      "depends_on": [
        "engine/core",
        "engine/physics",
        "engine/world"
      ],
      "used_by": [
        "engine/runtime",
        "engine/ui",
        "tests",
        "tools"
      ]
    },
    {
      "id": "engine/formats",
      "title": "GoldSrc Asset Parsers (BSP30, MDL10, WAD3, SPR)",
      "layer": "Assets",
      "summary": "Clean-room binary parsers for Valve BSP30 maps, StudioMDL v10 skeletal models (including chrome sphere-mapping), WAD3 texture archives, SPR sprites, TGA skyboxes, and VGUI resources.",
      "file_count": 14,
      "total_lines": 6409,
      "files": [
        "engine/formats/include/gsr/formats/bsp30.hpp",
        "engine/formats/include/gsr/formats/mdl10.hpp",
        "engine/formats/include/gsr/formats/mod_manifest.hpp",
        "engine/formats/include/gsr/formats/spr.hpp",
        "engine/formats/include/gsr/formats/test_map_gen.hpp",
        "engine/formats/include/gsr/formats/tga.hpp",
        "engine/formats/include/gsr/formats/vgui_resources.hpp",
        "engine/formats/include/gsr/formats/wad3.hpp",
        "engine/formats/src/bsp30.cpp",
        "engine/formats/src/mdl10.cpp",
        "engine/formats/src/spr.cpp",
        "engine/formats/src/test_map_gen.cpp",
        "engine/formats/src/tga.cpp",
        "engine/formats/src/wad3.cpp"
      ],
      "depends_on": [
        "engine/core"
      ],
      "used_by": [
        "engine/physics",
        "engine/runtime",
        "engine/ui",
        "engine/world",
        "platform/android",
        "tests",
        "tools"
      ]
    },
    {
      "id": "platform/desktop",
      "title": "Desktop Launcher & Windowing (Win32 / X11 / Cocoa)",
      "layer": "Platform",
      "summary": "Native 4-tab dark-slate Launcher (Library, Friends, Graphics, Bug Report), Steam Half-Life auto-detection, window/input loops for Windows, Linux X11, and macOS Cocoa.",
      "file_count": 6,
      "total_lines": 5890,
      "files": [
        "platform/desktop/desktop_common.hpp",
        "platform/desktop/desktop_menu.cpp",
        "platform/desktop/main.cpp",
        "platform/desktop/main_macos.mm",
        "platform/desktop/platform_win32.cpp",
        "platform/desktop/platform_x11.cpp"
      ],
      "depends_on": [
        "engine/core",
        "engine/runtime"
      ],
      "used_by": []
    },
    {
      "id": "platform/android",
      "title": "Android Jetpack Compose Launcher & Touch Controls",
      "layer": "Platform",
      "summary": "Kotlin + Jetpack Compose Material 3 launcher, Coroutine SAF scanning, ViewModel state, Vulkan surface lifecycle, Touch Layout Editor, and Gamepad/Voice PTT targeting arm64-v8a.",
      "file_count": 17,
      "total_lines": 5681,
      "files": [
        "platform/android/build.gradle.kts",
        "platform/android/gradle.properties",
        "platform/android/settings.gradle.kts",
        "platform/android/app/build.gradle.kts",
        "platform/android/app/src/main/AndroidManifest.xml",
        "platform/android/app/src/main/cpp/android_main.cpp",
        "platform/android/app/src/main/java/com/goldsrcreborn/app/MainActivity.kt",
        "platform/android/app/src/main/java/com/goldsrcreborn/app/audio/VoiceCaptureManager.kt",
        "platform/android/app/src/main/java/com/goldsrcreborn/app/data/Models.kt",
        "platform/android/app/src/main/java/com/goldsrcreborn/app/data/PreferencesRepository.kt",
        "platform/android/app/src/main/java/com/goldsrcreborn/app/data/SafRepository.kt",
        "platform/android/app/src/main/java/com/goldsrcreborn/app/input/GamepadHandler.kt",
        "platform/android/app/src/main/java/com/goldsrcreborn/app/ui/ingame/GameHostScreen.kt",
        "platform/android/app/src/main/java/com/goldsrcreborn/app/ui/launcher/LauncherHub.kt",
        "platform/android/app/src/main/java/com/goldsrcreborn/app/ui/theme/GoldSrcTheme.kt",
        "platform/android/app/src/main/java/com/goldsrcreborn/app/viewmodel/LauncherViewModel.kt",
        "platform/android/app/src/main/res/values/themes.xml"
      ],
      "depends_on": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ],
      "used_by": []
    },
    {
      "id": "engine/ui",
      "title": "HUD Renderer & VGUI2 Multiplayer Dialogs",
      "layer": "UI",
      "summary": "Crisp anti-aliased stroke font atlas, 5-bucket HL1 weapon HUD, CS 1.6 HUD, buy menu, scoreboard, net_graph, and classic tabbed Create Server / Find Servers / Friends VGUI2 dialogs.",
      "file_count": 7,
      "total_lines": 5507,
      "files": [
        "engine/ui/include/gsr/ui/ai_debug_studio.hpp",
        "engine/ui/include/gsr/ui/hud_renderer.hpp",
        "engine/ui/include/gsr/ui/multiplayer_dialogs.hpp",
        "engine/ui/src/ai_debug_studio.cpp",
        "engine/ui/src/hud_menus.cpp",
        "engine/ui/src/hud_renderer.cpp",
        "engine/ui/src/multiplayer_dialogs.cpp"
      ],
      "depends_on": [
        "engine/core",
        "engine/formats",
        "engine/net"
      ],
      "used_by": [
        "engine/runtime",
        "tests"
      ]
    },
    {
      "id": "platform/windows",
      "title": "Windows Rust Launcher (eframe + Direct FFI)",
      "layer": "Platform",
      "summary": "Standalone Rust eframe/egui Windows launcher linking directly to gsr_engine_ffi for Steam/mod discovery, RHI selection, UDP A2S_INFO server browser, and Safe Mode recovery.",
      "file_count": 11,
      "total_lines": 2531,
      "files": [
        "platform/windows/launcher/Cargo.toml",
        "platform/windows/launcher/build.rs",
        "platform/windows/launcher/.cargo/config.toml",
        "platform/windows/launcher/src/ffi.rs",
        "platform/windows/launcher/src/main.rs",
        "platform/windows/launcher/src/profile.rs",
        "platform/windows/launcher/src/server_browser.rs",
        "platform/windows/launcher/src/steam_discovery.rs",
        "platform/windows/launcher/src/theme.rs",
        "platform/windows/launcher/src/ui.rs",
        "platform/windows/launcher/target/.rustc_info.json"
      ],
      "depends_on": [],
      "used_by": []
    },
    {
      "id": "engine/compat",
      "title": "GoldSrc Mod Compatibility Bridges",
      "layer": "Compatibility",
      "summary": "Client/server ABI bridge scaffolding for Half-Life 1 and Counter-Strike 1.6 mod conventions and cvar/command compatibility.",
      "file_count": 5,
      "total_lines": 2153,
      "files": [
        "engine/compat/include/gsr/compat/client_bridge.hpp",
        "engine/compat/include/gsr/compat/goldsrc_abi.hpp",
        "engine/compat/include/gsr/compat/server_bridge.hpp",
        "engine/compat/src/client_bridge.cpp",
        "engine/compat/src/server_bridge.cpp"
      ],
      "depends_on": [
        "engine/core"
      ],
      "used_by": [
        "engine/runtime",
        "tests"
      ]
    },
    {
      "id": "engine/physics",
      "title": "GoldSrc Movement & BSP Collision",
      "layer": "Physics",
      "summary": "100 Hz fixed-step GoldSrc player movement (air acceleration, bhop/surf, crouching, ladders, water, long-jump) and swept hull collision against static BSP hulls and moving brush solids.",
      "file_count": 4,
      "total_lines": 1901,
      "files": [
        "engine/physics/include/gsr/physics/bsp_collision.hpp",
        "engine/physics/include/gsr/physics/player_move.hpp",
        "engine/physics/src/bsp_collision.cpp",
        "engine/physics/src/player_move.cpp"
      ],
      "depends_on": [
        "engine/core",
        "engine/formats"
      ],
      "used_by": [
        "engine/ai",
        "engine/net",
        "engine/runtime",
        "engine/world",
        "tests"
      ]
    },
    {
      "id": "engine/core",
      "title": "Core Utilities (VFS, CVars, Jobs, Logging)",
      "layer": "Foundation",
      "summary": "Foundational types, virtual filesystem (mod overlay + PAK/loose files), console cvar/command registry, thread pool job system, and structured logging.",
      "file_count": 10,
      "total_lines": 1853,
      "files": [
        "engine/core/include/gsr/core/cvar.hpp",
        "engine/core/include/gsr/core/job_system.hpp",
        "engine/core/include/gsr/core/log.hpp",
        "engine/core/include/gsr/core/math.hpp",
        "engine/core/include/gsr/core/types.hpp",
        "engine/core/include/gsr/core/vfs.hpp",
        "engine/core/src/cvar.cpp",
        "engine/core/src/job_system.cpp",
        "engine/core/src/log.cpp",
        "engine/core/src/vfs.cpp"
      ],
      "depends_on": [],
      "used_by": [
        "engine/ai",
        "engine/audio",
        "engine/compat",
        "engine/formats",
        "engine/net",
        "engine/physics",
        "engine/rhi",
        "engine/runtime",
        "engine/ui",
        "engine/world",
        "platform/android",
        "platform/desktop",
        "tests"
      ]
    },
    {
      "id": "engine/audio",
      "title": "Audio Mixer & Spatial Sound",
      "layer": "Audio",
      "summary": "WAV parser and real-time software mixer for 3D spatialized sound effects, footsteps, weapon fire, ambient loops, and multiplayer voice playback.",
      "file_count": 4,
      "total_lines": 1803,
      "files": [
        "engine/audio/include/gsr/audio/audio_engine.hpp",
        "engine/audio/include/gsr/audio/wav.hpp",
        "engine/audio/src/audio_engine.cpp",
        "engine/audio/src/wav.cpp"
      ],
      "depends_on": [
        "engine/core"
      ],
      "used_by": [
        "engine/runtime",
        "tests"
      ]
    },
    {
      "id": "(root)",
      "title": "(root)",
      "layer": "Other",
      "summary": "Repository support files and configuration.",
      "file_count": 7,
      "total_lines": 1407,
      "files": [
        "AGENTS.md",
        "CHANGELOG.md",
        "CMakeLists.txt",
        "CMakePresets.json",
        "CONTRIBUTING.md",
        "README.md",
        "SECURITY.md"
      ],
      "depends_on": [],
      "used_by": []
    },
    {
      "id": "shaders",
      "title": "GPU Shaders (GLSL / HLSL)",
      "layer": "Graphics",
      "summary": "Vertex and fragment/pixel shaders for BSP world geometry, translucent surfaces, skyboxes, sprites, and 2D HUD rendering.",
      "file_count": 12,
      "total_lines": 706,
      "files": [
        "shaders/README.md",
        "shaders/ui/hud_2d.frag",
        "shaders/ui/hud_2d.vert",
        "shaders/world/bsp_translucent.frag",
        "shaders/world/bsp_world.frag",
        "shaders/world/bsp_world.hlsl",
        "shaders/world/bsp_world.vert",
        "shaders/world/bsp_world_alphatest.frag",
        "shaders/world/skybox.frag",
        "shaders/world/skybox.vert",
        "shaders/world/sprite.frag",
        "shaders/world/sprite.vert"
      ],
      "depends_on": [],
      "used_by": []
    },
    {
      "id": ".github",
      "title": ".github",
      "layer": "Other",
      "summary": "Repository support files and configuration.",
      "file_count": 7,
      "total_lines": 648,
      "files": [
        ".github/pull_request_template.md",
        ".github/ISSUE_TEMPLATE/bug_report.yml",
        ".github/ISSUE_TEMPLATE/config.yml",
        ".github/ISSUE_TEMPLATE/feature_request.yml",
        ".github/ISSUE_TEMPLATE/map_compatibility.yml",
        ".github/workflows/ci.yml",
        ".github/workflows/release.yml"
      ],
      "depends_on": [],
      "used_by": []
    },
    {
      "id": "docs",
      "title": "Project Documentation",
      "layer": "Docs",
      "summary": "Architecture notes, compatibility/playability status, roadmap, friends/invites specification, and pre-release checklists.",
      "file_count": 10,
      "total_lines": 574,
      "files": [
        "docs/ARCHITECTURE.md",
        "docs/COMPATIBILITY.md",
        "docs/README.md",
        "docs/ROADMAP.md",
        "docs/archive/PRE_V090_PLAN.md",
        "docs/operations/PLAYTEST_CHECKLIST.md",
        "docs/operations/RELEASE_PLAYBOOK.md",
        "docs/specs/BOT_AI_DESIGN.md",
        "docs/specs/FRIENDS_AND_INVITES.md",
        "docs/specs/SHADERS_AND_RHI.md"
      ],
      "depends_on": [],
      "used_by": []
    },
    {
      "id": "tools",
      "title": "Standalone Tools (gsr_relay, Test Map Exporter)",
      "layer": "Tools",
      "summary": "Zero-dependency self-hostable UDP relay & friends presence server (gsr_relay) and synthetic BSP test map generator.",
      "file_count": 2,
      "total_lines": 400,
      "files": [
        "tools/export_testmap.cpp",
        "tools/gsr_relay.cpp"
      ],
      "depends_on": [
        "engine/formats",
        "engine/net"
      ],
      "used_by": []
    },
    {
      "id": "cmake",
      "title": "CMake Build Modules",
      "layer": "Build",
      "summary": "Toolchain helpers, compiler flags, and build system configuration modules.",
      "file_count": 1,
      "total_lines": 60,
      "files": [
        "cmake/EmbedSpv.cmake"
      ],
      "depends_on": [],
      "used_by": []
    }
  ],
  "hotspots": [
    {
      "path": "engine/rhi/src/vulkan/vk_device.cpp",
      "module": "engine/rhi",
      "lines": 4461,
      "symbol_count": 91
    },
    {
      "path": "engine/rhi/src/dx12/dx12_device.cpp",
      "module": "engine/rhi",
      "lines": 3518,
      "symbol_count": 92
    },
    {
      "path": "engine/world/src/mod_weapons.cpp",
      "module": "engine/world",
      "lines": 2400,
      "symbol_count": 44
    },
    {
      "path": "engine/runtime/src/engine_frame.cpp",
      "module": "engine/runtime",
      "lines": 2381,
      "symbol_count": 11
    },
    {
      "path": "tests/test_multiplayer_ui.cpp",
      "module": "tests",
      "lines": 2381,
      "symbol_count": 19
    },
    {
      "path": "engine/rhi/src/metal/metal_device.mm",
      "module": "engine/rhi",
      "lines": 2285,
      "symbol_count": 50
    },
    {
      "path": "engine/world/src/world_simulation.cpp",
      "module": "engine/world",
      "lines": 2089,
      "symbol_count": 40
    },
    {
      "path": "engine/world/src/cs_match_bots.cpp",
      "module": "engine/world",
      "lines": 2060,
      "symbol_count": 15
    },
    {
      "path": "engine/ui/src/hud_renderer.cpp",
      "module": "engine/ui",
      "lines": 2022,
      "symbol_count": 25
    },
    {
      "path": "platform/desktop/main_macos.mm",
      "module": "platform/desktop",
      "lines": 1964,
      "symbol_count": 20
    },
    {
      "path": "engine/world/src/cs_match.cpp",
      "module": "engine/world",
      "lines": 1931,
      "symbol_count": 39
    },
    {
      "path": "tests/test_world_physics.cpp",
      "module": "tests",
      "lines": 1931,
      "symbol_count": 14
    },
    {
      "path": "tests/test_ai_bots.cpp",
      "module": "tests",
      "lines": 1856,
      "symbol_count": 16
    },
    {
      "path": "engine/net/src/server.cpp",
      "module": "engine/net",
      "lines": 1820,
      "symbol_count": 46
    },
    {
      "path": "engine/runtime/src/engine_world_load.cpp",
      "module": "engine/runtime",
      "lines": 1813,
      "symbol_count": 15
    }
  ],
  "files": [
    {
      "path": "AGENTS.md",
      "module": "(root)",
      "lines": 115,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "CHANGELOG.md",
      "module": "(root)",
      "lines": 366,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "CMakeLists.txt",
      "module": "(root)",
      "lines": 548,
      "ext": ".txt",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "CMakePresets.json",
      "module": "(root)",
      "lines": 40,
      "ext": ".json",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "CONTRIBUTING.md",
      "module": "(root)",
      "lines": 59,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "README.md",
      "module": "(root)",
      "lines": 246,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "SECURITY.md",
      "module": "(root)",
      "lines": 33,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": ".github/pull_request_template.md",
      "module": ".github",
      "lines": 14,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": ".github/ISSUE_TEMPLATE/bug_report.yml",
      "module": ".github",
      "lines": 90,
      "ext": ".yml",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": ".github/ISSUE_TEMPLATE/config.yml",
      "module": ".github",
      "lines": 14,
      "ext": ".yml",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": ".github/ISSUE_TEMPLATE/feature_request.yml",
      "module": ".github",
      "lines": 27,
      "ext": ".yml",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": ".github/ISSUE_TEMPLATE/map_compatibility.yml",
      "module": ".github",
      "lines": 41,
      "ext": ".yml",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": ".github/workflows/ci.yml",
      "module": ".github",
      "lines": 163,
      "ext": ".yml",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": ".github/workflows/release.yml",
      "module": ".github",
      "lines": 299,
      "ext": ".yml",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "cmake/EmbedSpv.cmake",
      "module": "cmake",
      "lines": 60,
      "ext": ".cmake",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "docs/ARCHITECTURE.md",
      "module": "docs",
      "lines": 69,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "docs/COMPATIBILITY.md",
      "module": "docs",
      "lines": 44,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "docs/README.md",
      "module": "docs",
      "lines": 37,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "docs/ROADMAP.md",
      "module": "docs",
      "lines": 80,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "docs/archive/PRE_V090_PLAN.md",
      "module": "docs",
      "lines": 85,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "docs/operations/PLAYTEST_CHECKLIST.md",
      "module": "docs",
      "lines": 35,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "docs/operations/RELEASE_PLAYBOOK.md",
      "module": "docs",
      "lines": 101,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "docs/specs/BOT_AI_DESIGN.md",
      "module": "docs",
      "lines": 58,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "docs/specs/FRIENDS_AND_INVITES.md",
      "module": "docs",
      "lines": 29,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "docs/specs/SHADERS_AND_RHI.md",
      "module": "docs",
      "lines": 36,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "engine/ai/include/gsr/ai/ai_agent.hpp",
      "module": "engine/ai",
      "lines": 70,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/ai",
        "engine/core"
      ]
    },
    {
      "path": "engine/ai/include/gsr/ai/cs_tactical_adapter.hpp",
      "module": "engine/ai",
      "lines": 191,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/ai",
        "engine/core"
      ]
    },
    {
      "path": "engine/ai/include/gsr/ai/dm_arena_adapter.hpp",
      "module": "engine/ai",
      "lines": 205,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/ai",
        "engine/core"
      ]
    },
    {
      "path": "engine/ai/include/gsr/ai/human_motor.hpp",
      "module": "engine/ai",
      "lines": 203,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/ai",
        "engine/core"
      ]
    },
    {
      "path": "engine/ai/include/gsr/ai/nav_graph.hpp",
      "module": "engine/ai",
      "lines": 292,
      "ext": ".hpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "hash_cell_key",
          "line": 237,
          "doc": "",
          "span": 56
        }
      ],
      "deps": [
        "engine/core",
        "engine/physics"
      ]
    },
    {
      "path": "engine/ai/include/gsr/ai/perception.hpp",
      "module": "engine/ai",
      "lines": 137,
      "ext": ".hpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "threats",
          "line": 120,
          "doc": "",
          "span": 18
        }
      ],
      "deps": [
        "engine/ai",
        "engine/core"
      ]
    },
    {
      "path": "engine/ai/include/gsr/ai/personality.hpp",
      "module": "engine/ai",
      "lines": 71,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/ai/include/gsr/ai/squad_blackboard.hpp",
      "module": "engine/ai",
      "lines": 279,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/ai",
        "engine/core"
      ]
    },
    {
      "path": "engine/ai/include/gsr/ai/utility_ai.hpp",
      "module": "engine/ai",
      "lines": 126,
      "ext": ".hpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "is_staggered_tick_due",
          "line": 121,
          "doc": "Helper for multi-rate staggered ticking across 16-32 bots.",
          "span": 6
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/ai/include/gsr/ai/world_view.hpp",
      "module": "engine/ai",
      "lines": 125,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/ai/src/ai_agent.cpp",
      "module": "engine/ai",
      "lines": 57,
      "ext": ".cpp",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "AiAgent::init",
          "line": 5,
          "doc": "",
          "span": 7
        },
        {
          "name": "AiAgent::reset",
          "line": 12,
          "doc": "",
          "span": 46
        }
      ],
      "deps": [
        "engine/ai"
      ]
    },
    {
      "path": "engine/ai/src/cs_tactical_adapter.cpp",
      "module": "engine/ai",
      "lines": 810,
      "ext": ".cpp",
      "symbol_count": 21,
      "symbols": [
        {
          "name": "rand_unit",
          "line": 12,
          "doc": "",
          "span": 38
        },
        {
          "name": "in_const_one",
          "line": 50,
          "doc": "Utility AI input extractors (zero-allocation function pointers).",
          "span": 4
        },
        {
          "name": "in_health_norm",
          "line": 54,
          "doc": "",
          "span": 4
        },
        {
          "name": "in_health_and_armor",
          "line": 58,
          "doc": "",
          "span": 4
        },
        {
          "name": "in_ammo_norm",
          "line": 62,
          "doc": "",
          "span": 4
        },
        {
          "name": "in_threat_awareness",
          "line": 66,
          "doc": "",
          "span": 4
        },
        {
          "name": "in_threat_distance",
          "line": 70,
          "doc": "",
          "span": 4
        },
        {
          "name": "in_mid_range_proximity",
          "line": 74,
          "doc": "",
          "span": 10
        },
        {
          "name": "in_objective_urgency",
          "line": 84,
          "doc": "",
          "span": 4
        },
        {
          "name": "in_pickup_utility",
          "line": 88,
          "doc": "",
          "span": 4
        },
        {
          "name": "in_trade_urgency",
          "line": 92,
          "doc": "",
          "span": 4
        },
        {
          "name": "in_aggression",
          "line": 96,
          "doc": "",
          "span": 4
        },
        {
          "name": "in_safety_margin",
          "line": 100,
          "doc": "",
          "span": 4
        },
        {
          "name": "in_sound_curiosity",
          "line": 104,
          "doc": "",
          "span": 11
        },
        {
          "name": "in_retreat_pressure",
          "line": 115,
          "doc": "",
          "span": 10
        },
        {
          "name": "in_low_threat",
          "line": 125,
          "doc": "",
          "span": 4
        },
        {
          "name": "in_objective_or_baseline",
          "line": 129,
          "doc": "",
          "span": 297
        },
        {
          "name": "try_spend",
          "line": 426,
          "doc": "",
          "span": 120
        },
        {
          "name": "cs_tactical_actions",
          "line": 546,
          "doc": "",
          "span": 101
        },
        {
          "name": "compute_lane_exposure_score",
          "line": 647,
          "doc": "",
          "span": 142
        },
        {
          "name": "map_cs_bark_text",
          "line": 789,
          "doc": "",
          "span": 22
        }
      ],
      "deps": [
        "engine/ai",
        "engine/core"
      ]
    },
    {
      "path": "engine/ai/src/dm_arena_adapter.cpp",
      "module": "engine/ai",
      "lines": 864,
      "ext": ".cpp",
      "symbol_count": 32,
      "symbols": [
        {
          "name": "dist3d",
          "line": 25,
          "doc": "",
          "span": 7
        },
        {
          "name": "dist3d_sq",
          "line": 32,
          "doc": "",
          "span": 7
        },
        {
          "name": "rand_unit",
          "line": 39,
          "doc": "",
          "span": 9
        },
        {
          "name": "is_avoided_entity",
          "line": 48,
          "doc": "",
          "span": 9
        },
        {
          "name": "default_respawn_for_category",
          "line": 57,
          "doc": "",
          "span": 13
        },
        {
          "name": "categorize_pickup",
          "line": 70,
          "doc": "",
          "span": 13
        },
        {
          "name": "weapon_range_band",
          "line": 83,
          "doc": "",
          "span": 48
        },
        {
          "name": "input_constant_one",
          "line": 131,
          "doc": "Utility AI input functions (zero allocation, noexcept).",
          "span": 4
        },
        {
          "name": "input_low_threat",
          "line": 135,
          "doc": "",
          "span": 4
        },
        {
          "name": "input_threat_awareness",
          "line": 139,
          "doc": "",
          "span": 4
        },
        {
          "name": "input_active_threat",
          "line": 143,
          "doc": "",
          "span": 4
        },
        {
          "name": "input_hazard_shelter",
          "line": 147,
          "doc": "",
          "span": 7
        },
        {
          "name": "input_bounty_urgency",
          "line": 154,
          "doc": "",
          "span": 7
        },
        {
          "name": "input_combat_readiness",
          "line": 161,
          "doc": "",
          "span": 5
        },
        {
          "name": "input_low_effective_hp",
          "line": 166,
          "doc": "",
          "span": 11
        },
        {
          "name": "input_health_armor_need",
          "line": 177,
          "doc": "",
          "span": 10
        },
        {
          "name": "input_pickup_utility",
          "line": 187,
          "doc": "",
          "span": 4
        },
        {
          "name": "input_health_norm",
          "line": 191,
          "doc": "",
          "span": 4
        },
        {
          "name": "input_aggression",
          "line": 195,
          "doc": "",
          "span": 4
        },
        {
          "name": "input_confidence",
          "line": 199,
          "doc": "",
          "span": 4
        },
        {
          "name": "input_low_confidence_or_ehp",
          "line": 203,
          "doc": "",
          "span": 8
        },
        {
          "name": "input_weapon_scavenge_need",
          "line": 211,
          "doc": "",
          "span": 4
        },
        {
          "name": "input_safe_distance",
          "line": 215,
          "doc": "",
          "span": 10
        },
        {
          "name": "DmItemTimerTracker::reset",
          "line": 225,
          "doc": "============================================================================",
          "span": 36
        },
        {
          "name": "DmItemTimerTracker::sync_from_pickups",
          "line": 261,
          "doc": "",
          "span": 74
        },
        {
          "name": "DmItemTimerTracker::tracked_count",
          "line": 335,
          "doc": "",
          "span": 12
        },
        {
          "name": "HazardMonitor::reset",
          "line": 347,
          "doc": "============================================================================",
          "span": 19
        },
        {
          "name": "HazardMonitor::clear_siren",
          "line": 366,
          "doc": "",
          "span": 5
        },
        {
          "name": "HazardMonitor::is_siren_active",
          "line": 371,
          "doc": "",
          "span": 315
        },
        {
          "name": "dm_arena_actions",
          "line": 686,
          "doc": "",
          "span": 131
        },
        {
          "name": "find_active_shelter_goal",
          "line": 817,
          "doc": "",
          "span": 32
        },
        {
          "name": "format_bounty_callout",
          "line": 849,
          "doc": "",
          "span": 16
        }
      ],
      "deps": [
        "engine/ai",
        "engine/core"
      ]
    },
    {
      "path": "engine/ai/src/human_motor.cpp",
      "module": "engine/ai",
      "lines": 471,
      "ext": ".cpp",
      "symbol_count": 11,
      "symbols": [
        {
          "name": "wrap_angle_deg",
          "line": 11,
          "doc": "",
          "span": 5
        },
        {
          "name": "dist3d",
          "line": 16,
          "doc": "",
          "span": 7
        },
        {
          "name": "rand_gaussian_approx",
          "line": 23,
          "doc": "",
          "span": 13
        },
        {
          "name": "LookArbiter::submit",
          "line": 36,
          "doc": "",
          "span": 9
        },
        {
          "name": "LookArbiter::resolve",
          "line": 45,
          "doc": "",
          "span": 10
        },
        {
          "name": "HumanMotor::reset",
          "line": 55,
          "doc": "",
          "span": 19
        },
        {
          "name": "HumanMotor::push_target_sample",
          "line": 74,
          "doc": "",
          "span": 14
        },
        {
          "name": "HumanMotor::sample_lagged_target",
          "line": 88,
          "doc": "",
          "span": 75
        },
        {
          "name": "HumanMotor::counter_strafe_ready",
          "line": 163,
          "doc": "",
          "span": 13
        },
        {
          "name": "HumanMotor::compute_lead_aim",
          "line": 176,
          "doc": "",
          "span": 137
        },
        {
          "name": "HumanMotor::apply_tactical_movement",
          "line": 313,
          "doc": "",
          "span": 159
        }
      ],
      "deps": [
        "engine/ai",
        "engine/core"
      ]
    },
    {
      "path": "engine/ai/src/nav_graph.cpp",
      "module": "engine/ai",
      "lines": 1603,
      "ext": ".cpp",
      "symbol_count": 26,
      "symbols": [
        {
          "name": "dist3d",
          "line": 16,
          "doc": "",
          "span": 7
        },
        {
          "name": "dist2d",
          "line": 23,
          "doc": "",
          "span": 6
        },
        {
          "name": "sector_kind_name",
          "line": 29,
          "doc": "",
          "span": 14
        },
        {
          "name": "NavGraph::clear",
          "line": 43,
          "doc": "",
          "span": 17
        },
        {
          "name": "NavGraph::to_cell",
          "line": 60,
          "doc": "",
          "span": 9
        },
        {
          "name": "NavGraph::insert_staging_cell",
          "line": 69,
          "doc": "",
          "span": 14
        },
        {
          "name": "NavGraph::rebuild_spatial_grid",
          "line": 83,
          "doc": "",
          "span": 62
        },
        {
          "name": "NavGraph::dense_cell_nodes",
          "line": 145,
          "doc": "",
          "span": 19
        },
        {
          "name": "NavGraph::cell_nodes",
          "line": 164,
          "doc": "",
          "span": 17
        },
        {
          "name": "NavGraph::add_node",
          "line": 181,
          "doc": "",
          "span": 9
        },
        {
          "name": "NavGraph::add_edge",
          "line": 190,
          "doc": "",
          "span": 18
        },
        {
          "name": "NavGraph::finalize_csr",
          "line": 208,
          "doc": "",
          "span": 32
        },
        {
          "name": "NavGraph::edges_from",
          "line": 240,
          "doc": "",
          "span": 9
        },
        {
          "name": "NavGraph::has_walkable_edge_flags",
          "line": 249,
          "doc": "",
          "span": 10
        },
        {
          "name": "NavGraph::build_from_bsp",
          "line": 259,
          "doc": "",
          "span": 526
        },
        {
          "name": "nearest_node",
          "line": 785,
          "doc": "",
          "span": 150
        },
        {
          "name": "NavGraph::nearest_node",
          "line": 935,
          "doc": "",
          "span": 61
        },
        {
          "name": "NavGraph::smooth_path",
          "line": 996,
          "doc": "",
          "span": 93
        },
        {
          "name": "NavGraph::find_path",
          "line": 1089,
          "doc": "",
          "span": 127
        },
        {
          "name": "NavGraph::record_death_danger",
          "line": 1216,
          "doc": "",
          "span": 48
        },
        {
          "name": "NavGraph::decay_danger",
          "line": 1264,
          "doc": "",
          "span": 11
        },
        {
          "name": "NavGraph::reserve_path",
          "line": 1275,
          "doc": "",
          "span": 10
        },
        {
          "name": "NavGraph::decay_reservations",
          "line": 1285,
          "doc": "",
          "span": 11
        },
        {
          "name": "NavGraph::analyze_tactical_heuristics",
          "line": 1296,
          "doc": "",
          "span": 251
        },
        {
          "name": "NavGraph::collect_debug_edges",
          "line": 1547,
          "doc": "",
          "span": 47
        },
        {
          "name": "std::sort",
          "line": 1594,
          "doc": "player's current indoor room and nearby walkable glass surfaces instead of distant lower-index nodes.",
          "span": 10
        }
      ],
      "deps": [
        "engine/ai",
        "engine/core"
      ]
    },
    {
      "path": "engine/ai/src/perception.cpp",
      "module": "engine/ai",
      "lines": 442,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "wrap_angle_deg",
          "line": 11,
          "doc": "",
          "span": 5
        },
        {
          "name": "dist3d",
          "line": 16,
          "doc": "",
          "span": 7
        },
        {
          "name": "xorshift_signed",
          "line": 23,
          "doc": "",
          "span": 14
        },
        {
          "name": "PerceptionSystem::reset",
          "line": 37,
          "doc": "",
          "span": 9
        },
        {
          "name": "PerceptionSystem::compute_smoke_attenuation",
          "line": 46,
          "doc": "",
          "span": 303
        },
        {
          "name": "PerceptionSystem::select_primary_target",
          "line": 349,
          "doc": "",
          "span": 63
        },
        {
          "name": "PerceptionSystem::extrapolate_lkp",
          "line": 412,
          "doc": "",
          "span": 18
        },
        {
          "name": "PerceptionSystem::strongest_recent_sound",
          "line": 430,
          "doc": "",
          "span": 13
        }
      ],
      "deps": [
        "engine/ai",
        "engine/core"
      ]
    },
    {
      "path": "engine/ai/src/personality.cpp",
      "module": "engine/ai",
      "lines": 159,
      "ext": ".cpp",
      "symbol_count": 7,
      "symbols": [
        {
          "name": "xorshift32",
          "line": 9,
          "doc": "",
          "span": 9
        },
        {
          "name": "rand_unit",
          "line": 18,
          "doc": "",
          "span": 4
        },
        {
          "name": "lerp_range",
          "line": 22,
          "doc": "",
          "span": 6
        },
        {
          "name": "build_difficulty_profile",
          "line": 28,
          "doc": "",
          "span": 84
        },
        {
          "name": "generate_personality",
          "line": 112,
          "doc": "",
          "span": 38
        },
        {
          "name": "adjust_morale",
          "line": 150,
          "doc": "",
          "span": 5
        },
        {
          "name": "effective_aggression",
          "line": 155,
          "doc": "",
          "span": 5
        }
      ],
      "deps": [
        "engine/ai"
      ]
    },
    {
      "path": "engine/ai/src/squad_blackboard.cpp",
      "module": "engine/ai",
      "lines": 580,
      "ext": ".cpp",
      "symbol_count": 17,
      "symbols": [
        {
          "name": "dist3d",
          "line": 11,
          "doc": "",
          "span": 7
        },
        {
          "name": "wrap_angle_deg",
          "line": 18,
          "doc": "",
          "span": 6
        },
        {
          "name": "yaw_deg_between",
          "line": 24,
          "doc": "",
          "span": 11
        },
        {
          "name": "SquadBlackboard::reset",
          "line": 35,
          "doc": "",
          "span": 12
        },
        {
          "name": "SquadBlackboard::clear_bounty",
          "line": 47,
          "doc": "",
          "span": 51
        },
        {
          "name": "SquadBlackboard::collect_deliverable_threats",
          "line": 98,
          "doc": "",
          "span": 54
        },
        {
          "name": "SquadBlackboard::bot_slot",
          "line": 152,
          "doc": "",
          "span": 9
        },
        {
          "name": "SquadBlackboard::is_grenade_flush_ready",
          "line": 161,
          "doc": "",
          "span": 11
        },
        {
          "name": "SquadBlackboard::record_teammate_death",
          "line": 172,
          "doc": "",
          "span": 7
        },
        {
          "name": "dist3d",
          "line": 179,
          "doc": "",
          "span": 7
        },
        {
          "name": "SquadBlackboard::has_trade_opportunity",
          "line": 186,
          "doc": "",
          "span": 93
        },
        {
          "name": "SquadBlackboard::is_node_recently_punished",
          "line": 279,
          "doc": "",
          "span": 24
        },
        {
          "name": "SquadBlackboard::active_death_memory_count",
          "line": 303,
          "doc": "",
          "span": 128
        },
        {
          "name": "SquadBlackboard::update_dm_bounty_coalition",
          "line": 431,
          "doc": "",
          "span": 65
        },
        {
          "name": "SquadBlackboard::report_cleared_sector",
          "line": 496,
          "doc": "",
          "span": 40
        },
        {
          "name": "SquadBlackboard::collect_cleared_sectors",
          "line": 536,
          "doc": "",
          "span": 14
        },
        {
          "name": "SquadBlackboard::tick_prune",
          "line": 550,
          "doc": "",
          "span": 31
        }
      ],
      "deps": [
        "engine/ai",
        "engine/core"
      ]
    },
    {
      "path": "engine/ai/src/utility_ai.cpp",
      "module": "engine/ai",
      "lines": 139,
      "ext": ".cpp",
      "symbol_count": 4,
      "symbols": [
        {
          "name": "ResponseCurve::evaluate",
          "line": 8,
          "doc": "",
          "span": 30
        },
        {
          "name": "UtilityBrain::reset",
          "line": 38,
          "doc": "",
          "span": 8
        },
        {
          "name": "UtilityBrain::score_action",
          "line": 46,
          "doc": "",
          "span": 31
        },
        {
          "name": "UtilityBrain::evaluate",
          "line": 77,
          "doc": "",
          "span": 63
        }
      ],
      "deps": [
        "engine/ai"
      ]
    },
    {
      "path": "engine/audio/include/gsr/audio/audio_engine.hpp",
      "module": "engine/audio",
      "lines": 197,
      "ext": ".hpp",
      "symbol_count": 6,
      "symbols": [
        {
          "name": "backend_name",
          "line": 92,
          "doc": "",
          "span": 33
        },
        {
          "name": "init",
          "line": 125,
          "doc": "",
          "span": 6
        },
        {
          "name": "clear",
          "line": 131,
          "doc": "",
          "span": 7
        },
        {
          "name": "push_overwrite",
          "line": 138,
          "doc": "",
          "span": 10
        },
        {
          "name": "pop_front",
          "line": 148,
          "doc": "",
          "span": 7
        },
        {
          "name": "drop_front",
          "line": 155,
          "doc": "",
          "span": 43
        }
      ],
      "deps": [
        "engine/audio",
        "engine/core"
      ]
    },
    {
      "path": "engine/audio/include/gsr/audio/wav.hpp",
      "module": "engine/audio",
      "lines": 57,
      "ext": ".hpp",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "frame_count",
          "line": 19,
          "doc": "",
          "span": 4
        },
        {
          "name": "valid",
          "line": 23,
          "doc": "",
          "span": 35
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/audio/src/audio_engine.cpp",
      "module": "engine/audio",
      "lines": 1083,
      "ext": ".cpp",
      "symbol_count": 34,
      "symbols": [
        {
          "name": "error_callback",
          "line": 44,
          "doc": "",
          "span": 28
        },
        {
          "name": "start",
          "line": 72,
          "doc": "",
          "span": 23
        },
        {
          "name": "AAudioStream_getChannelCount",
          "line": 95,
          "doc": "",
          "span": 17
        },
        {
          "name": "stop",
          "line": 112,
          "doc": "",
          "span": 8
        },
        {
          "name": "reopen_if_needed",
          "line": 120,
          "doc": "",
          "span": 31
        },
        {
          "name": "start",
          "line": 151,
          "doc": "",
          "span": 45
        },
        {
          "name": "run_loop",
          "line": 196,
          "doc": "",
          "span": 40
        },
        {
          "name": "stop",
          "line": 236,
          "doc": "",
          "span": 18
        },
        {
          "name": "reopen_if_needed",
          "line": 254,
          "doc": "",
          "span": 41
        },
        {
          "name": "start",
          "line": 295,
          "doc": "",
          "span": 112
        },
        {
          "name": "stop",
          "line": 407,
          "doc": "",
          "span": 18
        },
        {
          "name": "reopen_if_needed",
          "line": 425,
          "doc": "",
          "span": 43
        },
        {
          "name": "AudioEngine::normalize_key",
          "line": 468,
          "doc": "",
          "span": 13
        },
        {
          "name": "AudioEngine::initialize",
          "line": 481,
          "doc": "",
          "span": 31
        },
        {
          "name": "AudioEngine::shutdown",
          "line": 512,
          "doc": "",
          "span": 24
        },
        {
          "name": "AudioEngine::register_builtin_clips",
          "line": 536,
          "doc": "",
          "span": 30
        },
        {
          "name": "AudioEngine::register_clip",
          "line": 566,
          "doc": "",
          "span": 24
        },
        {
          "name": "AudioEngine::load_wav_bytes",
          "line": 590,
          "doc": "",
          "span": 9
        },
        {
          "name": "AudioEngine::clear_external_clips",
          "line": 599,
          "doc": "",
          "span": 21
        },
        {
          "name": "AudioEngine::has_clip",
          "line": 620,
          "doc": "",
          "span": 5
        },
        {
          "name": "AudioEngine::clip_duration_seconds",
          "line": 625,
          "doc": "",
          "span": 9
        },
        {
          "name": "AudioEngine::set_master_volume",
          "line": 634,
          "doc": "",
          "span": 5
        },
        {
          "name": "AudioEngine::set_voice_scale",
          "line": 639,
          "doc": "",
          "span": 5
        },
        {
          "name": "AudioEngine::maybe_reopen_backend",
          "line": 644,
          "doc": "",
          "span": 8
        },
        {
          "name": "AudioEngine::update_listener",
          "line": 652,
          "doc": "",
          "span": 11
        },
        {
          "name": "AudioEngine::play",
          "line": 663,
          "doc": "",
          "span": 115
        },
        {
          "name": "AudioEngine::set_voice_pitch",
          "line": 778,
          "doc": "",
          "span": 12
        },
        {
          "name": "AudioEngine::is_voice_active",
          "line": 790,
          "doc": "",
          "span": 11
        },
        {
          "name": "AudioEngine::stop_voice",
          "line": 801,
          "doc": "",
          "span": 20
        },
        {
          "name": "AudioEngine::stop_all",
          "line": 821,
          "doc": "",
          "span": 23
        },
        {
          "name": "AudioEngine::push_voice_pcm",
          "line": 844,
          "doc": "",
          "span": 4
        },
        {
          "name": "AudioEngine::push_voice_pcm",
          "line": 848,
          "doc": "",
          "span": 45
        },
        {
          "name": "AudioEngine::active_voice_count",
          "line": 893,
          "doc": "",
          "span": 9
        },
        {
          "name": "AudioEngine::mix_stereo_f32",
          "line": 902,
          "doc": "",
          "span": 182
        }
      ],
      "deps": [
        "engine/audio",
        "engine/core"
      ]
    },
    {
      "path": "engine/audio/src/wav.cpp",
      "module": "engine/audio",
      "lines": 466,
      "ext": ".cpp",
      "symbol_count": 20,
      "symbols": [
        {
          "name": "read_le",
          "line": 14,
          "doc": "",
          "span": 6
        },
        {
          "name": "tag_eq",
          "line": 20,
          "doc": "",
          "span": 7
        },
        {
          "name": "float_to_i16",
          "line": 27,
          "doc": "",
          "span": 9
        },
        {
          "name": "hash_noise",
          "line": 36,
          "doc": "Deterministic fast hash noise in [-1, 1]",
          "span": 8
        },
        {
          "name": "decode_wav",
          "line": 44,
          "doc": "",
          "span": 116
        },
        {
          "name": "synth_footstep",
          "line": 160,
          "doc": "",
          "span": 41
        },
        {
          "name": "synth_jump",
          "line": 201,
          "doc": "",
          "span": 16
        },
        {
          "name": "synth_land",
          "line": 217,
          "doc": "",
          "span": 20
        },
        {
          "name": "synth_water_splash",
          "line": 237,
          "doc": "",
          "span": 18
        },
        {
          "name": "synth_button_beep",
          "line": 255,
          "doc": "",
          "span": 17
        },
        {
          "name": "synth_door_slide",
          "line": 272,
          "doc": "",
          "span": 21
        },
        {
          "name": "synth_teleport",
          "line": 293,
          "doc": "",
          "span": 18
        },
        {
          "name": "synth_ambient_hum",
          "line": 311,
          "doc": "",
          "span": 22
        },
        {
          "name": "synth_crowbar_swing",
          "line": 333,
          "doc": "",
          "span": 18
        },
        {
          "name": "synth_crowbar_hit",
          "line": 351,
          "doc": "",
          "span": 18
        },
        {
          "name": "synth_gunshot",
          "line": 369,
          "doc": "",
          "span": 22
        },
        {
          "name": "synth_reload_click",
          "line": 391,
          "doc": "",
          "span": 20
        },
        {
          "name": "synth_pickup_chime",
          "line": 411,
          "doc": "",
          "span": 17
        },
        {
          "name": "synth_breakable_shatter",
          "line": 428,
          "doc": "",
          "span": 21
        },
        {
          "name": "synth_player_pain",
          "line": 449,
          "doc": "",
          "span": 18
        }
      ],
      "deps": [
        "engine/audio",
        "engine/core"
      ]
    },
    {
      "path": "engine/compat/include/gsr/compat/client_bridge.hpp",
      "module": "engine/compat",
      "lines": 147,
      "ext": ".hpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "draw_sprite_rect_cropped",
          "line": 28,
          "doc": "",
          "span": 120
        }
      ],
      "deps": [
        "engine/compat",
        "engine/core"
      ]
    },
    {
      "path": "engine/compat/include/gsr/compat/goldsrc_abi.hpp",
      "module": "engine/compat",
      "lines": 339,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "engine/compat/include/gsr/compat/server_bridge.hpp",
      "module": "engine/compat",
      "lines": 188,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/compat",
        "engine/core"
      ]
    },
    {
      "path": "engine/compat/src/client_bridge.cpp",
      "module": "engine/compat",
      "lines": 480,
      "ext": ".cpp",
      "symbol_count": 32,
      "symbols": [
        {
          "name": "open_cl_lib",
          "line": 25,
          "doc": "",
          "span": 15
        },
        {
          "name": "sym_cl",
          "line": 40,
          "doc": "",
          "span": 9
        },
        {
          "name": "close_cl_lib",
          "line": 49,
          "doc": "",
          "span": 14
        },
        {
          "name": "prev",
          "line": 63,
          "doc": "",
          "span": 16
        },
        {
          "name": "ClientBridge::populate_cl_enginefuncs",
          "line": 79,
          "doc": "",
          "span": 46
        },
        {
          "name": "ClientBridge::load_library",
          "line": 125,
          "doc": "",
          "span": 42
        },
        {
          "name": "ClientBridge::unload",
          "line": 167,
          "doc": "",
          "span": 33
        },
        {
          "name": "ClientBridge::dispatch_user_message",
          "line": 200,
          "doc": "",
          "span": 16
        },
        {
          "name": "ClientBridge::frame",
          "line": 216,
          "doc": "",
          "span": 15
        },
        {
          "name": "ClientBridge::redraw",
          "line": 231,
          "doc": "",
          "span": 10
        },
        {
          "name": "ClientBridge::api_spr_load",
          "line": 241,
          "doc": "=============================================================================",
          "span": 20
        },
        {
          "name": "ClientBridge::api_spr_frames",
          "line": 261,
          "doc": "",
          "span": 6
        },
        {
          "name": "ClientBridge::api_spr_height",
          "line": 267,
          "doc": "",
          "span": 6
        },
        {
          "name": "ClientBridge::api_spr_width",
          "line": 273,
          "doc": "",
          "span": 6
        },
        {
          "name": "ClientBridge::api_spr_set",
          "line": 279,
          "doc": "",
          "span": 9
        },
        {
          "name": "ClientBridge::api_spr_draw",
          "line": 288,
          "doc": "",
          "span": 38
        },
        {
          "name": "ClientBridge::api_spr_draw_holes",
          "line": 326,
          "doc": "",
          "span": 4
        },
        {
          "name": "ClientBridge::api_spr_draw_additive",
          "line": 330,
          "doc": "",
          "span": 38
        },
        {
          "name": "ClientBridge::api_fill_rgba",
          "line": 368,
          "doc": "",
          "span": 12
        },
        {
          "name": "ClientBridge::api_get_screen_info",
          "line": 380,
          "doc": "",
          "span": 12
        },
        {
          "name": "ClientBridge::api_draw_console_string",
          "line": 392,
          "doc": "",
          "span": 10
        },
        {
          "name": "ClientBridge::api_draw_set_text_color",
          "line": 402,
          "doc": "",
          "span": 8
        },
        {
          "name": "ClientBridge::api_hook_user_msg",
          "line": 410,
          "doc": "",
          "span": 7
        },
        {
          "name": "ClientBridge::api_client_cmd",
          "line": 417,
          "doc": "",
          "span": 7
        },
        {
          "name": "ClientBridge::api_console_print",
          "line": 424,
          "doc": "",
          "span": 5
        },
        {
          "name": "ClientBridge::api_get_cvar_float",
          "line": 429,
          "doc": "",
          "span": 5
        },
        {
          "name": "ClientBridge::api_get_cvar_string",
          "line": 434,
          "doc": "",
          "span": 9
        },
        {
          "name": "ClientBridge::api_cvar_set_value",
          "line": 443,
          "doc": "",
          "span": 5
        },
        {
          "name": "ClientBridge::api_play_sound",
          "line": 448,
          "doc": "",
          "span": 5
        },
        {
          "name": "ClientBridge::api_get_client_time",
          "line": 453,
          "doc": "",
          "span": 5
        },
        {
          "name": "ClientBridge::api_studio_calloc",
          "line": 458,
          "doc": "",
          "span": 15
        },
        {
          "name": "ClientBridge::api_event_play_sound",
          "line": 473,
          "doc": "",
          "span": 8
        }
      ],
      "deps": [
        "engine/compat",
        "engine/core"
      ]
    },
    {
      "path": "engine/compat/src/server_bridge.cpp",
      "module": "engine/compat",
      "lines": 999,
      "ext": ".cpp",
      "symbol_count": 58,
      "symbols": [
        {
          "name": "arm",
          "line": 33,
          "doc": "",
          "span": 5
        },
        {
          "name": "canary_intact",
          "line": 38,
          "doc": "",
          "span": 81
        },
        {
          "name": "open_shared_lib",
          "line": 119,
          "doc": "",
          "span": 17
        },
        {
          "name": "lookup_symbol",
          "line": 136,
          "doc": "",
          "span": 9
        },
        {
          "name": "close_shared_lib",
          "line": 145,
          "doc": "",
          "span": 14
        },
        {
          "name": "prev",
          "line": 159,
          "doc": "",
          "span": 19
        },
        {
          "name": "ServerBridge::reset_edicts",
          "line": 178,
          "doc": "",
          "span": 14
        },
        {
          "name": "ServerBridge::alloc_string",
          "line": 192,
          "doc": "",
          "span": 19
        },
        {
          "name": "ServerBridge::string_from_index",
          "line": 211,
          "doc": "",
          "span": 7
        },
        {
          "name": "ServerBridge::edict_at",
          "line": 218,
          "doc": "",
          "span": 5
        },
        {
          "name": "ServerBridge::active_edict_count",
          "line": 223,
          "doc": "",
          "span": 8
        },
        {
          "name": "ServerBridge::take_user_messages",
          "line": 231,
          "doc": "",
          "span": 6
        },
        {
          "name": "ServerBridge::sync_registered_cvars",
          "line": 237,
          "doc": "",
          "span": 13
        },
        {
          "name": "ServerBridge::sync_registered_cvar",
          "line": 250,
          "doc": "",
          "span": 13
        },
        {
          "name": "ServerBridge::populate_enginefuncs",
          "line": 263,
          "doc": "",
          "span": 42
        },
        {
          "name": "ServerBridge::load_library",
          "line": 305,
          "doc": "",
          "span": 78
        },
        {
          "name": "ServerBridge::deactivate_map",
          "line": 383,
          "doc": "",
          "span": 27
        },
        {
          "name": "ServerBridge::unload",
          "line": 410,
          "doc": "",
          "span": 30
        },
        {
          "name": "ServerBridge::activate_map",
          "line": 440,
          "doc": "",
          "span": 47
        },
        {
          "name": "ServerBridge::tick",
          "line": 487,
          "doc": "",
          "span": 28
        },
        {
          "name": "ServerBridge::create_edict_internal",
          "line": 515,
          "doc": "",
          "span": 15
        },
        {
          "name": "ServerBridge::free_edict_internal",
          "line": 530,
          "doc": "",
          "span": 17
        },
        {
          "name": "ServerBridge::api_precache_model",
          "line": 547,
          "doc": "=============================================================================",
          "span": 10
        },
        {
          "name": "ServerBridge::api_precache_sound",
          "line": 557,
          "doc": "",
          "span": 10
        },
        {
          "name": "ServerBridge::api_set_model",
          "line": 567,
          "doc": "",
          "span": 7
        },
        {
          "name": "ServerBridge::api_model_index",
          "line": 574,
          "doc": "",
          "span": 9
        },
        {
          "name": "ServerBridge::api_set_size",
          "line": 583,
          "doc": "",
          "span": 9
        },
        {
          "name": "ServerBridge::api_set_origin",
          "line": 592,
          "doc": "",
          "span": 7
        },
        {
          "name": "ServerBridge::api_emit_sound",
          "line": 599,
          "doc": "",
          "span": 9
        },
        {
          "name": "ServerBridge::api_emit_ambient_sound",
          "line": 608,
          "doc": "",
          "span": 9
        },
        {
          "name": "ServerBridge::api_trace_line",
          "line": 617,
          "doc": "",
          "span": 4
        },
        {
          "name": "ServerBridge::api_trace_hull",
          "line": 621,
          "doc": "",
          "span": 98
        },
        {
          "name": "ServerBridge::api_point_contents",
          "line": 719,
          "doc": "",
          "span": 6
        },
        {
          "name": "ServerBridge::api_create_entity",
          "line": 725,
          "doc": "",
          "span": 5
        },
        {
          "name": "ServerBridge::api_remove_entity",
          "line": 730,
          "doc": "",
          "span": 5
        },
        {
          "name": "ServerBridge::api_create_named_entity",
          "line": 735,
          "doc": "",
          "span": 8
        },
        {
          "name": "ServerBridge::api_find_entity_in_sphere",
          "line": 743,
          "doc": "",
          "span": 28
        },
        {
          "name": "ServerBridge::api_find_entity_by_string",
          "line": 771,
          "doc": "",
          "span": 48
        },
        {
          "name": "ServerBridge::api_index_of_edict",
          "line": 819,
          "doc": "",
          "span": 13
        },
        {
          "name": "ServerBridge::api_pentity_of_ent_index",
          "line": 832,
          "doc": "",
          "span": 6
        },
        {
          "name": "ServerBridge::api_alloc_string",
          "line": 838,
          "doc": "",
          "span": 5
        },
        {
          "name": "ServerBridge::api_sz_from_index",
          "line": 843,
          "doc": "",
          "span": 5
        },
        {
          "name": "ServerBridge::api_cvar_register",
          "line": 848,
          "doc": "",
          "span": 23
        },
        {
          "name": "ServerBridge::api_cvar_get_float",
          "line": 871,
          "doc": "",
          "span": 6
        },
        {
          "name": "ServerBridge::api_cvar_get_string",
          "line": 877,
          "doc": "",
          "span": 9
        },
        {
          "name": "ServerBridge::api_cvar_set_float",
          "line": 886,
          "doc": "",
          "span": 7
        },
        {
          "name": "ServerBridge::api_cvar_set_string",
          "line": 893,
          "doc": "",
          "span": 7
        },
        {
          "name": "ServerBridge::api_alert_message",
          "line": 900,
          "doc": "",
          "span": 11
        },
        {
          "name": "ServerBridge::api_server_print",
          "line": 911,
          "doc": "",
          "span": 7
        },
        {
          "name": "ServerBridge::api_reg_user_msg",
          "line": 918,
          "doc": "",
          "span": 10
        },
        {
          "name": "ServerBridge::api_message_begin",
          "line": 928,
          "doc": "",
          "span": 19
        },
        {
          "name": "ServerBridge::api_message_end",
          "line": 947,
          "doc": "",
          "span": 8
        },
        {
          "name": "ServerBridge::api_write_byte",
          "line": 955,
          "doc": "",
          "span": 6
        },
        {
          "name": "ServerBridge::api_write_short",
          "line": 961,
          "doc": "",
          "span": 9
        },
        {
          "name": "ServerBridge::api_write_long",
          "line": 970,
          "doc": "",
          "span": 8
        },
        {
          "name": "ServerBridge::api_write_string",
          "line": 978,
          "doc": "",
          "span": 9
        },
        {
          "name": "ServerBridge::api_change_level",
          "line": 987,
          "doc": "",
          "span": 7
        },
        {
          "name": "ServerBridge::api_time",
          "line": 994,
          "doc": "",
          "span": 6
        }
      ],
      "deps": [
        "engine/compat",
        "engine/core"
      ]
    },
    {
      "path": "engine/core/include/gsr/core/cvar.hpp",
      "module": "engine/core",
      "lines": 77,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/core/include/gsr/core/job_system.hpp",
      "module": "engine/core",
      "lines": 41,
      "ext": ".hpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "worker_count",
          "line": 25,
          "doc": "",
          "span": 17
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/core/include/gsr/core/log.hpp",
      "module": "engine/core",
      "lines": 29,
      "ext": ".hpp",
      "symbol_count": 3,
      "symbols": [
        {
          "name": "log_info",
          "line": 17,
          "doc": "",
          "span": 4
        },
        {
          "name": "log_warn",
          "line": 21,
          "doc": "",
          "span": 4
        },
        {
          "name": "log_error",
          "line": 25,
          "doc": "",
          "span": 5
        }
      ],
      "deps": []
    },
    {
      "path": "engine/core/include/gsr/core/math.hpp",
      "module": "engine/core",
      "lines": 148,
      "ext": ".hpp",
      "symbol_count": 11,
      "symbols": [
        {
          "name": "sub",
          "line": 25,
          "doc": "",
          "span": 4
        },
        {
          "name": "dot",
          "line": 29,
          "doc": "",
          "span": 4
        },
        {
          "name": "cross",
          "line": 33,
          "doc": "",
          "span": 8
        },
        {
          "name": "normalize",
          "line": 41,
          "doc": "",
          "span": 9
        },
        {
          "name": "multiply",
          "line": 50,
          "doc": "",
          "span": 14
        },
        {
          "name": "translate",
          "line": 64,
          "doc": "",
          "span": 8
        },
        {
          "name": "rotate_y",
          "line": 72,
          "doc": "",
          "span": 11
        },
        {
          "name": "rotate_x",
          "line": 83,
          "doc": "",
          "span": 11
        },
        {
          "name": "rotate_z",
          "line": 94,
          "doc": "",
          "span": 12
        },
        {
          "name": "look_at",
          "line": 106,
          "doc": "Right-handed look-at view matrix.",
          "span": 21
        },
        {
          "name": "perspective_vk",
          "line": 127,
          "doc": "Y inverted (top-left origin), Z in [0, 1].",
          "span": 22
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/core/include/gsr/core/types.hpp",
      "module": "engine/core",
      "lines": 78,
      "ext": ".hpp",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "ok",
          "line": 50,
          "doc": "",
          "span": 4
        },
        {
          "name": "bool",
          "line": 54,
          "doc": "",
          "span": 25
        }
      ],
      "deps": []
    },
    {
      "path": "engine/core/include/gsr/core/vfs.hpp",
      "module": "engine/core",
      "lines": 64,
      "ext": ".hpp",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "mount_dir",
          "line": 37,
          "doc": "",
          "span": 7
        },
        {
          "name": "read_bytes",
          "line": 44,
          "doc": "",
          "span": 21
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/core/src/cvar.cpp",
      "module": "engine/core",
      "lines": 419,
      "ext": ".cpp",
      "symbol_count": 23,
      "symbols": [
        {
          "name": "iequals_ascii",
          "line": 16,
          "doc": "",
          "span": 6
        },
        {
          "name": "std::tolower",
          "line": 22,
          "doc": "",
          "span": 7
        },
        {
          "name": "parse_c_locale_double",
          "line": 29,
          "doc": "",
          "span": 121
        },
        {
          "name": "UnlockGuard",
          "line": 150,
          "doc": "",
          "span": 3
        },
        {
          "name": "~UnlockGuard",
          "line": 153,
          "doc": "",
          "span": 7
        },
        {
          "name": "Console::to_lower",
          "line": 160,
          "doc": "",
          "span": 9
        },
        {
          "name": "Console::update_parsed_values",
          "line": 169,
          "doc": "",
          "span": 10
        },
        {
          "name": "iequals_ascii",
          "line": 179,
          "doc": "",
          "span": 24
        },
        {
          "name": "Console::register_cvar",
          "line": 203,
          "doc": "",
          "span": 14
        },
        {
          "name": "Console::register_command",
          "line": 217,
          "doc": "",
          "span": 6
        },
        {
          "name": "Console::has_command",
          "line": 223,
          "doc": "",
          "span": 5
        },
        {
          "name": "Console::find_cvar",
          "line": 228,
          "doc": "",
          "span": 6
        },
        {
          "name": "Console::find_cvar",
          "line": 234,
          "doc": "",
          "span": 6
        },
        {
          "name": "Console::set_cvar",
          "line": 240,
          "doc": "",
          "span": 11
        },
        {
          "name": "Console::get_float",
          "line": 251,
          "doc": "",
          "span": 6
        },
        {
          "name": "Console::get_int",
          "line": 257,
          "doc": "",
          "span": 6
        },
        {
          "name": "Console::get_bool",
          "line": 263,
          "doc": "",
          "span": 6
        },
        {
          "name": "Console::get_string",
          "line": 269,
          "doc": "",
          "span": 6
        },
        {
          "name": "Console::history",
          "line": 275,
          "doc": "",
          "span": 5
        },
        {
          "name": "Console::print",
          "line": 280,
          "doc": "",
          "span": 9
        },
        {
          "name": "Console::tokenize_command",
          "line": 289,
          "doc": "",
          "span": 24
        },
        {
          "name": "Console::execute_line",
          "line": 313,
          "doc": "",
          "span": 76
        },
        {
          "name": "Console::execute_config",
          "line": 389,
          "doc": "",
          "span": 31
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/core/src/job_system.cpp",
      "module": "engine/core",
      "lines": 120,
      "ext": ".cpp",
      "symbol_count": 6,
      "symbols": [
        {
          "name": "JobSystem::enqueue",
          "line": 50,
          "doc": "",
          "span": 11
        },
        {
          "name": "JobSystem::wait_idle",
          "line": 61,
          "doc": "",
          "span": 10
        },
        {
          "name": "JobSystem::worker_loop",
          "line": 71,
          "doc": "",
          "span": 3
        },
        {
          "name": "WorkerThreadGuard",
          "line": 74,
          "doc": "",
          "span": 3
        },
        {
          "name": "~WorkerThreadGuard",
          "line": 77,
          "doc": "",
          "span": 24
        },
        {
          "name": "~ActiveJobGuard",
          "line": 101,
          "doc": "",
          "span": 20
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/core/src/log.cpp",
      "module": "engine/core",
      "lines": 79,
      "ext": ".cpp",
      "symbol_count": 5,
      "symbols": [
        {
          "name": "level_tag",
          "line": 19,
          "doc": "",
          "span": 10
        },
        {
          "name": "clamped_sv_len",
          "line": 29,
          "doc": "",
          "span": 7
        },
        {
          "name": "safe_sv_data",
          "line": 36,
          "doc": "",
          "span": 5
        },
        {
          "name": "set_min_log_level",
          "line": 41,
          "doc": "",
          "span": 4
        },
        {
          "name": "log_message",
          "line": 45,
          "doc": "",
          "span": 35
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/core/src/vfs.cpp",
      "module": "engine/core",
      "lines": 798,
      "ext": ".cpp",
      "symbol_count": 24,
      "symbols": [
        {
          "name": "ascii_lower_byte",
          "line": 25,
          "doc": "",
          "span": 6
        },
        {
          "name": "iequals_u8_ascii",
          "line": 31,
          "doc": "",
          "span": 12
        },
        {
          "name": "normalize_virtual_path",
          "line": 43,
          "doc": "",
          "span": 45
        },
        {
          "name": "std::isalpha",
          "line": 88,
          "doc": "",
          "span": 41
        },
        {
          "name": "verify_contained_regular_file",
          "line": 129,
          "doc": "",
          "span": 28
        },
        {
          "name": "resolve_host_file",
          "line": 157,
          "doc": "",
          "span": 86
        },
        {
          "name": "~FdGuard",
          "line": 243,
          "doc": "",
          "span": 8
        },
        {
          "name": "to_lower_ascii_vfs",
          "line": 251,
          "doc": "",
          "span": 9
        },
        {
          "name": "iequals_ascii_vfs",
          "line": 260,
          "doc": "",
          "span": 14
        },
        {
          "name": "read_le_u32_pak",
          "line": 274,
          "doc": "",
          "span": 7
        },
        {
          "name": "join_normalized_key",
          "line": 281,
          "doc": "",
          "span": 9
        },
        {
          "name": "parse_pak_archive_number",
          "line": 290,
          "doc": "",
          "span": 19
        },
        {
          "name": "read_host_slice",
          "line": 309,
          "doc": "",
          "span": 72
        },
        {
          "name": "index_single_pak_archive",
          "line": 381,
          "doc": "",
          "span": 69
        },
        {
          "name": "build_pak_mount_index",
          "line": 450,
          "doc": "",
          "span": 38
        },
        {
          "name": "std::sort",
          "line": 488,
          "doc": "",
          "span": 22
        },
        {
          "name": "Vfs::mount_directory",
          "line": 510,
          "doc": "",
          "span": 15
        },
        {
          "name": "std::stable_sort",
          "line": 525,
          "doc": "",
          "span": 5
        },
        {
          "name": "Vfs::clear_mounts",
          "line": 530,
          "doc": "",
          "span": 5
        },
        {
          "name": "Vfs::mount_count",
          "line": 535,
          "doc": "",
          "span": 5
        },
        {
          "name": "Vfs::pak_archive_count",
          "line": 540,
          "doc": "",
          "span": 11
        },
        {
          "name": "Vfs::exists",
          "line": 551,
          "doc": "",
          "span": 25
        },
        {
          "name": "Vfs::read_file",
          "line": 576,
          "doc": "",
          "span": 81
        },
        {
          "name": "Vfs::list_files",
          "line": 657,
          "doc": "",
          "span": 142
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/formats/include/gsr/formats/bsp30.hpp",
      "module": "engine/formats",
      "lines": 212,
      "ext": ".hpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "valid",
          "line": 162,
          "doc": "",
          "span": 51
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats"
      ]
    },
    {
      "path": "engine/formats/include/gsr/formats/mdl10.hpp",
      "module": "engine/formats",
      "lines": 107,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core",
        "engine/formats"
      ]
    },
    {
      "path": "engine/formats/include/gsr/formats/mod_manifest.hpp",
      "module": "engine/formats",
      "lines": 606,
      "ext": ".hpp",
      "symbol_count": 28,
      "symbols": [
        {
          "name": "manifest_ascii_lower",
          "line": 57,
          "doc": "",
          "span": 7
        },
        {
          "name": "manifest_is_space",
          "line": 64,
          "doc": "",
          "span": 4
        },
        {
          "name": "manifest_to_lower",
          "line": 68,
          "doc": "",
          "span": 10
        },
        {
          "name": "manifest_sanitize_value",
          "line": 78,
          "doc": "",
          "span": 13
        },
        {
          "name": "manifest_iequals",
          "line": 91,
          "doc": "",
          "span": 12
        },
        {
          "name": "manifest_icontains",
          "line": 103,
          "doc": "",
          "span": 20
        },
        {
          "name": "manifest_is_safe_dir_name",
          "line": 123,
          "doc": "",
          "span": 16
        },
        {
          "name": "manifest_parse_i32",
          "line": 139,
          "doc": "",
          "span": 15
        },
        {
          "name": "manifest_strip_bom",
          "line": 154,
          "doc": "",
          "span": 12
        },
        {
          "name": "manifest_next_token",
          "line": 166,
          "doc": "stopping at an unquoted `//` comment. Advances `pos`.",
          "span": 38
        },
        {
          "name": "classify_mod_kind",
          "line": 204,
          "doc": "",
          "span": 5
        },
        {
          "name": "manifest_iequals",
          "line": 209,
          "doc": "",
          "span": 7
        },
        {
          "name": "manifest_iequals",
          "line": 216,
          "doc": "",
          "span": 6
        },
        {
          "name": "manifest_iequals",
          "line": 222,
          "doc": "",
          "span": 5
        },
        {
          "name": "manifest_icontains",
          "line": 227,
          "doc": "",
          "span": 4
        },
        {
          "name": "manifest_icontains",
          "line": 231,
          "doc": "",
          "span": 4
        },
        {
          "name": "manifest_iequals",
          "line": 235,
          "doc": "",
          "span": 6
        },
        {
          "name": "infer_default_weapon_slot",
          "line": 241,
          "doc": "",
          "span": 6
        },
        {
          "name": "manifest_icontains",
          "line": 247,
          "doc": "",
          "span": 21
        },
        {
          "name": "manifest_icontains",
          "line": 268,
          "doc": "",
          "span": 10
        },
        {
          "name": "manifest_icontains",
          "line": 278,
          "doc": "",
          "span": 13
        },
        {
          "name": "manifest_icontains",
          "line": 291,
          "doc": "",
          "span": 10
        },
        {
          "name": "manifest_icontains",
          "line": 301,
          "doc": "",
          "span": 12
        },
        {
          "name": "manifest_icontains",
          "line": 313,
          "doc": "",
          "span": 29
        },
        {
          "name": "manifest_icontains",
          "line": 342,
          "doc": "",
          "span": 13
        },
        {
          "name": "parse_liblist_gam",
          "line": 355,
          "doc": "Parses GoldSrc liblist.gam key \"value\" lines (ignoring // comments) and classifies ModKind.",
          "span": 79
        },
        {
          "name": "detect_mod_manifest",
          "line": 434,
          "doc": "<game_folder.parent_path()>/<fallback_dir> if that directory exists and differs from game_folder.",
          "span": 74
        },
        {
          "name": "parse_weapon_script",
          "line": 508,
          "doc": "Parses GoldSrc sprites/weapon_*.txt definitions (weapon, weapon_s, ammo, crosshair, zoom, zoom_autoaim, etc.).",
          "span": 99
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/formats/include/gsr/formats/spr.hpp",
      "module": "engine/formats",
      "lines": 40,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/formats/include/gsr/formats/test_map_gen.hpp",
      "module": "engine/formats",
      "lines": 17,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/formats/include/gsr/formats/tga.hpp",
      "module": "engine/formats",
      "lines": 20,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/formats/include/gsr/formats/vgui_resources.hpp",
      "module": "engine/formats",
      "lines": 1398,
      "ext": ".hpp",
      "symbol_count": 33,
      "symbols": [
        {
          "name": "find",
          "line": 95,
          "doc": "",
          "span": 33
        },
        {
          "name": "vgui_rgb",
          "line": 128,
          "doc": "",
          "span": 9
        },
        {
          "name": "vgui_ascii_lower",
          "line": 137,
          "doc": "",
          "span": 7
        },
        {
          "name": "vgui_is_upper",
          "line": 144,
          "doc": "",
          "span": 4
        },
        {
          "name": "vgui_is_lower",
          "line": 148,
          "doc": "",
          "span": 4
        },
        {
          "name": "vgui_is_space",
          "line": 152,
          "doc": "",
          "span": 4
        },
        {
          "name": "vgui_to_lower",
          "line": 156,
          "doc": "",
          "span": 9
        },
        {
          "name": "vgui_iequals",
          "line": 165,
          "doc": "",
          "span": 12
        },
        {
          "name": "vgui_istarts_with",
          "line": 177,
          "doc": "",
          "span": 7
        },
        {
          "name": "vgui_strip_bom",
          "line": 184,
          "doc": "",
          "span": 10
        },
        {
          "name": "vgui_parse_i32",
          "line": 194,
          "doc": "",
          "span": 15
        },
        {
          "name": "vgui_parse_u32",
          "line": 209,
          "doc": "",
          "span": 15
        },
        {
          "name": "vgui_parse_rgba_tuple",
          "line": 224,
          "doc": "",
          "span": 31
        },
        {
          "name": "vgui_line_next_token",
          "line": 255,
          "doc": "",
          "span": 48
        },
        {
          "name": "vgui_tokenize_kv",
          "line": 303,
          "doc": "",
          "span": 68
        },
        {
          "name": "vgui_iequals",
          "line": 371,
          "doc": "",
          "span": 5
        },
        {
          "name": "vgui_iequals",
          "line": 376,
          "doc": "",
          "span": 145
        },
        {
          "name": "vgui_skip_kv_block",
          "line": 521,
          "doc": "",
          "span": 16
        },
        {
          "name": "vgui_is_truthy",
          "line": 537,
          "doc": "",
          "span": 4
        },
        {
          "name": "vgui_apply_scheme_color",
          "line": 541,
          "doc": "",
          "span": 48
        },
        {
          "name": "default_vgui_scheme",
          "line": 589,
          "doc": "",
          "span": 35
        },
        {
          "name": "parse_client_scheme_res",
          "line": 624,
          "doc": "",
          "span": 96
        },
        {
          "name": "localize_vgui_token",
          "line": 720,
          "doc": "",
          "span": 56
        },
        {
          "name": "parse_game_menu_res",
          "line": 776,
          "doc": "",
          "span": 11
        },
        {
          "name": "detail::vgui_iequals",
          "line": 787,
          "doc": "",
          "span": 66
        },
        {
          "name": "default_game_menu_entries",
          "line": 853,
          "doc": "",
          "span": 25
        },
        {
          "name": "parse_background_layout",
          "line": 878,
          "doc": "",
          "span": 26
        },
        {
          "name": "detail::vgui_line_next_token",
          "line": 904,
          "doc": "",
          "span": 49
        },
        {
          "name": "stitch_background_tiles",
          "line": 953,
          "doc": "",
          "span": 83
        },
        {
          "name": "parse_hud_sprite_defs",
          "line": 1036,
          "doc": "",
          "span": 62
        },
        {
          "name": "build_hud_sprite_atlas",
          "line": 1098,
          "doc": "",
          "span": 42
        },
        {
          "name": "std::stable_sort",
          "line": 1140,
          "doc": "",
          "span": 83
        },
        {
          "name": "std::sort",
          "line": 1223,
          "doc": "",
          "span": 176
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats"
      ]
    },
    {
      "path": "engine/formats/include/gsr/formats/wad3.hpp",
      "module": "engine/formats",
      "lines": 48,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/formats/src/bsp30.cpp",
      "module": "engine/formats",
      "lines": 1706,
      "ext": ".cpp",
      "symbol_count": 23,
      "symbols": [
        {
          "name": "read_le",
          "line": 27,
          "doc": "",
          "span": 8
        },
        {
          "name": "goldsrc_to_yup",
          "line": 35,
          "doc": "Determinant is +1, preserving triangle handedness.",
          "span": 4
        },
        {
          "name": "yup_to_goldsrc",
          "line": 39,
          "doc": "",
          "span": 46
        },
        {
          "name": "parse_entity_lump",
          "line": 85,
          "doc": "",
          "span": 60
        },
        {
          "name": "sanitize_f32",
          "line": 145,
          "doc": "",
          "span": 8
        },
        {
          "name": "parse_strict_u32",
          "line": 153,
          "doc": "",
          "span": 18
        },
        {
          "name": "parse_c_f32",
          "line": 171,
          "doc": "",
          "span": 81
        },
        {
          "name": "parse_c_i32",
          "line": 252,
          "doc": "",
          "span": 27
        },
        {
          "name": "parse_vec3_string",
          "line": 279,
          "doc": "",
          "span": 23
        },
        {
          "name": "is_invisible_tool_texture",
          "line": 302,
          "doc": "",
          "span": 11
        },
        {
          "name": "is_sky_texture",
          "line": 313,
          "doc": "",
          "span": 4
        },
        {
          "name": "is_liquid_texture",
          "line": 317,
          "doc": "",
          "span": 4
        },
        {
          "name": "make_fallback_texture",
          "line": 321,
          "doc": "",
          "span": 36
        },
        {
          "name": "LightmapAtlasPacker",
          "line": 357,
          "doc": "",
          "span": 27
        },
        {
          "name": "allocate_and_write",
          "line": 384,
          "doc": "",
          "span": 67
        },
        {
          "name": "parse_bsp30_header",
          "line": 451,
          "doc": "",
          "span": 34
        },
        {
          "name": "inspect_bsp30",
          "line": 485,
          "doc": "",
          "span": 27
        },
        {
          "name": "build_bsp30_world",
          "line": 512,
          "doc": "",
          "span": 757
        },
        {
          "name": "std::abs",
          "line": 1269,
          "doc": "",
          "span": 206
        },
        {
          "name": "BspPvsData::find_leaf_yup",
          "line": 1475,
          "doc": "",
          "span": 35
        },
        {
          "name": "BspPvsData::decompress_pvs",
          "line": 1510,
          "doc": "",
          "span": 39
        },
        {
          "name": "BspPvsData::build_visible_geometry",
          "line": 1549,
          "doc": "",
          "span": 79
        },
        {
          "name": "std::abs",
          "line": 1628,
          "doc": "",
          "span": 79
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats"
      ]
    },
    {
      "path": "engine/formats/src/mdl10.cpp",
      "module": "engine/formats",
      "lines": 890,
      "ext": ".cpp",
      "symbol_count": 20,
      "symbols": [
        {
          "name": "table_in_bounds",
          "line": 35,
          "doc": "",
          "span": 10
        },
        {
          "name": "read_le",
          "line": 45,
          "doc": "",
          "span": 6
        },
        {
          "name": "sanitize_f32",
          "line": 51,
          "doc": "",
          "span": 8
        },
        {
          "name": "goldsrc_to_yup",
          "line": 59,
          "doc": "",
          "span": 11
        },
        {
          "name": "euler_to_quat",
          "line": 70,
          "doc": "",
          "span": 17
        },
        {
          "name": "quat_slerp",
          "line": 87,
          "doc": "",
          "span": 42
        },
        {
          "name": "quat_pos_to_mat34",
          "line": 129,
          "doc": "",
          "span": 20
        },
        {
          "name": "concat_mat34",
          "line": 149,
          "doc": "",
          "span": 16
        },
        {
          "name": "transform_point",
          "line": 165,
          "doc": "",
          "span": 8
        },
        {
          "name": "transform_normal",
          "line": 173,
          "doc": "",
          "span": 66
        },
        {
          "name": "make_default_skin",
          "line": 239,
          "doc": "",
          "span": 27
        },
        {
          "name": "table_in_bounds",
          "line": 266,
          "doc": "",
          "span": 66
        },
        {
          "name": "table_in_bounds",
          "line": 332,
          "doc": "",
          "span": 9
        },
        {
          "name": "ascii_lower",
          "line": 341,
          "doc": "",
          "span": 7
        },
        {
          "name": "iequals_ascii",
          "line": 348,
          "doc": "",
          "span": 12
        },
        {
          "name": "icontains_ascii",
          "line": 360,
          "doc": "",
          "span": 22
        },
        {
          "name": "find_mdl_sequence",
          "line": 382,
          "doc": "",
          "span": 191
        },
        {
          "name": "table_in_bounds",
          "line": 573,
          "doc": "",
          "span": 21
        },
        {
          "name": "table_in_bounds",
          "line": 594,
          "doc": "",
          "span": 146
        },
        {
          "name": "table_in_bounds",
          "line": 740,
          "doc": "",
          "span": 151
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats"
      ]
    },
    {
      "path": "engine/formats/src/spr.cpp",
      "module": "engine/formats",
      "lines": 179,
      "ext": ".cpp",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "read_le",
          "line": 13,
          "doc": "",
          "span": 8
        },
        {
          "name": "parse_spr2",
          "line": 21,
          "doc": "",
          "span": 159
        }
      ],
      "deps": [
        "engine/formats"
      ]
    },
    {
      "path": "engine/formats/src/test_map_gen.cpp",
      "module": "engine/formats",
      "lines": 831,
      "ext": ".cpp",
      "symbol_count": 22,
      "symbols": [
        {
          "name": "append_le",
          "line": 19,
          "doc": "",
          "span": 7
        },
        {
          "name": "write_le",
          "line": 26,
          "doc": "",
          "span": 56
        },
        {
          "name": "make_concrete_miptex",
          "line": 82,
          "doc": "",
          "span": 19
        },
        {
          "name": "make_floor_miptex",
          "line": 101,
          "doc": "",
          "span": 24
        },
        {
          "name": "make_hazard_miptex",
          "line": 125,
          "doc": "",
          "span": 21
        },
        {
          "name": "make_water_miptex",
          "line": 146,
          "doc": "",
          "span": 18
        },
        {
          "name": "make_grate_miptex",
          "line": 164,
          "doc": "",
          "span": 19
        },
        {
          "name": "make_sky_miptex",
          "line": 183,
          "doc": "",
          "span": 7
        },
        {
          "name": "make_door_miptex",
          "line": 190,
          "doc": "",
          "span": 21
        },
        {
          "name": "make_button_miptex",
          "line": 211,
          "doc": "",
          "span": 18
        },
        {
          "name": "make_ladder_miptex",
          "line": 229,
          "doc": "",
          "span": 58
        },
        {
          "name": "BspBuilder",
          "line": 287,
          "doc": "",
          "span": 4
        },
        {
          "name": "add_plane",
          "line": 291,
          "doc": "",
          "span": 8
        },
        {
          "name": "std::abs",
          "line": 299,
          "doc": "",
          "span": 11
        },
        {
          "name": "add_vertex",
          "line": 310,
          "doc": "",
          "span": 6
        },
        {
          "name": "add_texinfo",
          "line": 316,
          "doc": "",
          "span": 93
        },
        {
          "name": "add_box",
          "line": 409,
          "doc": "",
          "span": 15
        },
        {
          "name": "add_clipnode",
          "line": 424,
          "doc": "",
          "span": 7
        },
        {
          "name": "build_solid_box_subtree",
          "line": 431,
          "doc": "",
          "span": 10
        },
        {
          "name": "wrap_room_bounds",
          "line": 441,
          "doc": "",
          "span": 10
        },
        {
          "name": "serialize",
          "line": 451,
          "doc": "",
          "span": 129
        },
        {
          "name": "generate_testchamber_bsp30",
          "line": 580,
          "doc": "",
          "span": 252
        }
      ],
      "deps": [
        "engine/formats"
      ]
    },
    {
      "path": "engine/formats/src/tga.cpp",
      "module": "engine/formats",
      "lines": 157,
      "ext": ".cpp",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "read_u16_le",
          "line": 11,
          "doc": "",
          "span": 5
        },
        {
          "name": "decode_tga",
          "line": 16,
          "doc": "",
          "span": 142
        }
      ],
      "deps": [
        "engine/formats"
      ]
    },
    {
      "path": "engine/formats/src/wad3.cpp",
      "module": "engine/formats",
      "lines": 198,
      "ext": ".cpp",
      "symbol_count": 7,
      "symbols": [
        {
          "name": "read_le",
          "line": 17,
          "doc": "",
          "span": 6
        },
        {
          "name": "read_fixed_name",
          "line": 23,
          "doc": "",
          "span": 9
        },
        {
          "name": "decode_goldsrc_miptex_impl",
          "line": 32,
          "doc": "",
          "span": 77
        },
        {
          "name": "to_lower_ascii",
          "line": 109,
          "doc": "",
          "span": 9
        },
        {
          "name": "parse_wad3_directory",
          "line": 118,
          "doc": "",
          "span": 39
        },
        {
          "name": "decode_goldsrc_miptex",
          "line": 157,
          "doc": "",
          "span": 4
        },
        {
          "name": "decode_wad3_textures",
          "line": 161,
          "doc": "",
          "span": 38
        }
      ],
      "deps": [
        "engine/formats"
      ]
    },
    {
      "path": "engine/net/include/gsr/net/bitbuf.hpp",
      "module": "engine/net",
      "lines": 190,
      "ext": ".hpp",
      "symbol_count": 20,
      "symbols": [
        {
          "name": "write_u16",
          "line": 22,
          "doc": "",
          "span": 7
        },
        {
          "name": "write_u32",
          "line": 29,
          "doc": "",
          "span": 9
        },
        {
          "name": "write_f32",
          "line": 38,
          "doc": "",
          "span": 7
        },
        {
          "name": "write_coord",
          "line": 45,
          "doc": "Quantized GoldSrc world coordinate (1/8 unit resolution, range +/- 4095.875)",
          "span": 6
        },
        {
          "name": "write_vec3_coord",
          "line": 51,
          "doc": "",
          "span": 7
        },
        {
          "name": "write_angle16",
          "line": 58,
          "doc": "Quantized radian angle in [-pi, +pi] -> 16-bit signed",
          "span": 7
        },
        {
          "name": "write_string",
          "line": 65,
          "doc": "",
          "span": 9
        },
        {
          "name": "write_cstr",
          "line": 74,
          "doc": "",
          "span": 5
        },
        {
          "name": "write_bytes",
          "line": 79,
          "doc": "",
          "span": 18
        },
        {
          "name": "remaining",
          "line": 97,
          "doc": "",
          "span": 5
        },
        {
          "name": "read_u8",
          "line": 102,
          "doc": "",
          "span": 5
        },
        {
          "name": "read_u16",
          "line": 107,
          "doc": "",
          "span": 10
        },
        {
          "name": "read_u32",
          "line": 117,
          "doc": "",
          "span": 12
        },
        {
          "name": "read_f32",
          "line": 129,
          "doc": "",
          "span": 7
        },
        {
          "name": "read_coord",
          "line": 136,
          "doc": "",
          "span": 4
        },
        {
          "name": "read_vec3_coord",
          "line": 140,
          "doc": "",
          "span": 7
        },
        {
          "name": "read_angle16",
          "line": 147,
          "doc": "",
          "span": 5
        },
        {
          "name": "read_string",
          "line": 152,
          "doc": "",
          "span": 11
        },
        {
          "name": "read_cstr",
          "line": 163,
          "doc": "",
          "span": 11
        },
        {
          "name": "read_bytes",
          "line": 174,
          "doc": "",
          "span": 17
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/net/include/gsr/net/client.hpp",
      "module": "engine/net",
      "lines": 228,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core",
        "engine/net",
        "engine/physics"
      ]
    },
    {
      "path": "engine/net/include/gsr/net/friends.hpp",
      "module": "engine/net",
      "lines": 379,
      "ext": ".hpp",
      "symbol_count": 21,
      "symbols": [
        {
          "name": "parity_bit",
          "line": 50,
          "doc": "",
          "span": 11
        },
        {
          "name": "decode_char",
          "line": 61,
          "doc": "",
          "span": 13
        },
        {
          "name": "encode",
          "line": 74,
          "doc": "",
          "span": 28
        },
        {
          "name": "decode",
          "line": 102,
          "doc": "",
          "span": 58
        },
        {
          "name": "encode_invite_code",
          "line": 160,
          "doc": "",
          "span": 4
        },
        {
          "name": "decode_invite_code",
          "line": 164,
          "doc": "",
          "span": 26
        },
        {
          "name": "LocalFriendService",
          "line": 190,
          "doc": "",
          "span": 11
        },
        {
          "name": "local_profile",
          "line": 201,
          "doc": "",
          "span": 4
        },
        {
          "name": "friends",
          "line": 205,
          "doc": "",
          "span": 4
        },
        {
          "name": "pending_invites",
          "line": 209,
          "doc": "",
          "span": 4
        },
        {
          "name": "add_friend",
          "line": 213,
          "doc": "",
          "span": 15
        },
        {
          "name": "remove_friend",
          "line": 228,
          "doc": "",
          "span": 3
        },
        {
          "name": "std::remove_if",
          "line": 231,
          "doc": "",
          "span": 8
        },
        {
          "name": "send_invite",
          "line": 239,
          "doc": "",
          "span": 17
        },
        {
          "name": "accept_invite",
          "line": 256,
          "doc": "",
          "span": 12
        },
        {
          "name": "decline_invite",
          "line": 268,
          "doc": "",
          "span": 3
        },
        {
          "name": "std::remove_if",
          "line": 271,
          "doc": "",
          "span": 17
        },
        {
          "name": "receive_invite",
          "line": 288,
          "doc": "Local/test helpers for simulating inbound invites & expiry pruning",
          "span": 7
        },
        {
          "name": "prune_expired_invites",
          "line": 295,
          "doc": "",
          "span": 2
        },
        {
          "name": "std::remove_if",
          "line": 297,
          "doc": "",
          "span": 7
        },
        {
          "name": "sent_invites",
          "line": 304,
          "doc": "",
          "span": 76
        }
      ],
      "deps": [
        "engine/core",
        "engine/net"
      ]
    },
    {
      "path": "engine/net/include/gsr/net/netchan.hpp",
      "module": "engine/net",
      "lines": 83,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core",
        "engine/net"
      ]
    },
    {
      "path": "engine/net/include/gsr/net/protocol.hpp",
      "module": "engine/net",
      "lines": 244,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core",
        "engine/net",
        "engine/world"
      ]
    },
    {
      "path": "engine/net/include/gsr/net/server.hpp",
      "module": "engine/net",
      "lines": 225,
      "ext": ".hpp",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "set_world_entity_states",
          "line": 85,
          "doc": "",
          "span": 3
        },
        {
          "name": "set_npc_states",
          "line": 88,
          "doc": "",
          "span": 138
        }
      ],
      "deps": [
        "engine/core",
        "engine/net",
        "engine/physics",
        "engine/world"
      ]
    },
    {
      "path": "engine/net/include/gsr/net/server_list_store.hpp",
      "module": "engine/net",
      "lines": 86,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core",
        "engine/net"
      ]
    },
    {
      "path": "engine/net/include/gsr/net/udp_socket.hpp",
      "module": "engine/net",
      "lines": 69,
      "ext": ".hpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "operator",
          "line": 31,
          "doc": "",
          "span": 39
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/net/include/gsr/net/voice.hpp",
      "module": "engine/net",
      "lines": 177,
      "ext": ".hpp",
      "symbol_count": 3,
      "symbols": [
        {
          "name": "voice_adpcm_encoded_bytes",
          "line": 52,
          "doc": "3-byte self-sync header (i16 predictor + u8 step_index/odd-flag) + ceil(sample_count / 2) nibble bytes.",
          "span": 6
        },
        {
          "name": "encode_voice_adpcm",
          "line": 58,
          "doc": "header so every UDP packet is independently decodable even under packet loss.",
          "span": 75
        },
        {
          "name": "decode_voice_adpcm",
          "line": 133,
          "doc": "Clean-room IMA-ADPCM decoder for self-contained UDP voice frames.",
          "span": 45
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/net/src/client.cpp",
      "module": "engine/net",
      "lines": 1166,
      "ext": ".cpp",
      "symbol_count": 40,
      "symbols": [
        {
          "name": "lerp_angle",
          "line": 17,
          "doc": "",
          "span": 6
        },
        {
          "name": "is_safe_map_name",
          "line": 23,
          "doc": "",
          "span": 21
        },
        {
          "name": "hermite_vec3",
          "line": 44,
          "doc": "",
          "span": 93
        },
        {
          "name": "NetClient::disconnect",
          "line": 137,
          "doc": "",
          "span": 21
        },
        {
          "name": "NetClient::set_interp_delay",
          "line": 158,
          "doc": "",
          "span": 5
        },
        {
          "name": "NetClient::send_challenge_request",
          "line": 163,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetClient::send_connect_handshake",
          "line": 171,
          "doc": "",
          "span": 13
        },
        {
          "name": "NetClient::send_chat",
          "line": 184,
          "doc": "",
          "span": 9
        },
        {
          "name": "NetClient::send_team_select",
          "line": 193,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetClient::send_spectate",
          "line": 201,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetClient::send_rcon",
          "line": 209,
          "doc": "",
          "span": 10
        },
        {
          "name": "NetClient::send_voice_pcm",
          "line": 219,
          "doc": "",
          "span": 21
        },
        {
          "name": "NetClient::tick",
          "line": 240,
          "doc": "",
          "span": 9
        },
        {
          "name": "NetClient::send_user_cmd",
          "line": 249,
          "doc": "",
          "span": 58
        },
        {
          "name": "NetClient::handle_oob",
          "line": 307,
          "doc": "",
          "span": 68
        },
        {
          "name": "NetClient::handle_payload",
          "line": 375,
          "doc": "",
          "span": 291
        },
        {
          "name": "NetClient::update_bandwidth_stats",
          "line": 666,
          "doc": "",
          "span": 23
        },
        {
          "name": "NetClient::net_graph_stats",
          "line": 689,
          "doc": "",
          "span": 16
        },
        {
          "name": "NetClient::poll",
          "line": 705,
          "doc": "",
          "span": 52
        },
        {
          "name": "NetClient::reconcile_local_player",
          "line": 757,
          "doc": "",
          "span": 87
        },
        {
          "name": "NetClient::sample_reconcile_offset_goldsrc",
          "line": 844,
          "doc": "",
          "span": 17
        },
        {
          "name": "NetClient::sample_remote_players",
          "line": 861,
          "doc": "",
          "span": 99
        },
        {
          "name": "NetClient::active_players",
          "line": 960,
          "doc": "",
          "span": 6
        },
        {
          "name": "std::sort",
          "line": 966,
          "doc": "",
          "span": 7
        },
        {
          "name": "NetClient::local_player_state",
          "line": 973,
          "doc": "",
          "span": 5
        },
        {
          "name": "NetClient::take_chat_events",
          "line": 978,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::take_kill_events",
          "line": 984,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::take_weapon_fire_events",
          "line": 990,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::take_world_entity_states",
          "line": 996,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetClient::take_map_change_event",
          "line": 1004,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::take_hit_confirm_events",
          "line": 1010,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::take_projectile_events",
          "line": 1016,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::take_npc_states",
          "line": 1022,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetClient::take_rcon_replies",
          "line": 1030,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::consume_voice_packets",
          "line": 1036,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::active_voice_speakers",
          "line": 1042,
          "doc": "",
          "span": 18
        },
        {
          "name": "LanScanner::start_scan",
          "line": 1060,
          "doc": "=============================================================================",
          "span": 16
        },
        {
          "name": "LanScanner::query_a2s_info",
          "line": 1076,
          "doc": "",
          "span": 13
        },
        {
          "name": "LanScanner::poll",
          "line": 1089,
          "doc": "",
          "span": 73
        },
        {
          "name": "LanScanner::stop",
          "line": 1162,
          "doc": "",
          "span": 5
        }
      ],
      "deps": [
        "engine/core",
        "engine/net"
      ]
    },
    {
      "path": "engine/net/src/friends.cpp",
      "module": "engine/net",
      "lines": 627,
      "ext": ".cpp",
      "symbol_count": 25,
      "symbols": [
        {
          "name": "json_escape",
          "line": 35,
          "doc": "",
          "span": 18
        },
        {
          "name": "find_json_object_end",
          "line": 53,
          "doc": "",
          "span": 27
        },
        {
          "name": "read_json_string_at",
          "line": 80,
          "doc": "",
          "span": 23
        },
        {
          "name": "extract_str",
          "line": 103,
          "doc": "",
          "span": 29
        },
        {
          "name": "fnv1a_64",
          "line": 132,
          "doc": "",
          "span": 9
        },
        {
          "name": "fill_csprng_bytes",
          "line": 141,
          "doc": "",
          "span": 30
        },
        {
          "name": "random_hex",
          "line": 171,
          "doc": "",
          "span": 13
        },
        {
          "name": "random_discriminator",
          "line": 184,
          "doc": "",
          "span": 6
        },
        {
          "name": "write_atomic_file",
          "line": 190,
          "doc": "",
          "span": 55
        },
        {
          "name": "parse_invite_link",
          "line": 245,
          "doc": "=============================================================================",
          "span": 20
        },
        {
          "name": "format_invite_link",
          "line": 265,
          "doc": "",
          "span": 4
        },
        {
          "name": "derive_invite_token",
          "line": 269,
          "doc": "",
          "span": 31
        },
        {
          "name": "RelayFriendService::set_display_name",
          "line": 300,
          "doc": "",
          "span": 8
        },
        {
          "name": "RelayFriendService::load_from_disk",
          "line": 308,
          "doc": "",
          "span": 61
        },
        {
          "name": "RelayFriendService::save_to_disk",
          "line": 369,
          "doc": "",
          "span": 35
        },
        {
          "name": "RelayFriendService::block_account",
          "line": 404,
          "doc": "",
          "span": 9
        },
        {
          "name": "RelayFriendService::is_blocked",
          "line": 413,
          "doc": "",
          "span": 1
        },
        {
          "name": "std::any_of",
          "line": 414,
          "doc": "",
          "span": 5
        },
        {
          "name": "RelayFriendService::send_friend_request",
          "line": 419,
          "doc": "",
          "span": 29
        },
        {
          "name": "RelayFriendService::accept_friend_request",
          "line": 448,
          "doc": "",
          "span": 14
        },
        {
          "name": "RelayFriendService::decline_friend_request",
          "line": 462,
          "doc": "",
          "span": 3
        },
        {
          "name": "std::remove_if",
          "line": 465,
          "doc": "",
          "span": 8
        },
        {
          "name": "RelayFriendService::set_relay_address",
          "line": 473,
          "doc": "",
          "span": 9
        },
        {
          "name": "RelayFriendService::send_invite",
          "line": 482,
          "doc": "",
          "span": 20
        },
        {
          "name": "RelayFriendService::poll",
          "line": 502,
          "doc": "",
          "span": 126
        }
      ],
      "deps": [
        "engine/net"
      ]
    },
    {
      "path": "engine/net/src/netchan.cpp",
      "module": "engine/net",
      "lines": 315,
      "ext": ".cpp",
      "symbol_count": 9,
      "symbols": [
        {
          "name": "seq_gt",
          "line": 18,
          "doc": "",
          "span": 4
        },
        {
          "name": "seq_ge",
          "line": 22,
          "doc": "",
          "span": 4
        },
        {
          "name": "seq31_diff",
          "line": 26,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetChannel::reset",
          "line": 32,
          "doc": "",
          "span": 29
        },
        {
          "name": "NetChannel::queue_reliable",
          "line": 61,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetChannel::queue_unreliable",
          "line": 67,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetChannel::transmit",
          "line": 75,
          "doc": "",
          "span": 74
        },
        {
          "name": "NetChannel::process_packet",
          "line": 149,
          "doc": "",
          "span": 130
        },
        {
          "name": "seq31_diff",
          "line": 279,
          "doc": "",
          "span": 37
        }
      ],
      "deps": [
        "engine/net"
      ]
    },
    {
      "path": "engine/net/src/server.cpp",
      "module": "engine/net",
      "lines": 1820,
      "ext": ".cpp",
      "symbol_count": 46,
      "symbols": [
        {
          "name": "ray_intersects_aabb",
          "line": 36,
          "doc": "",
          "span": 27
        },
        {
          "name": "player_state_differs",
          "line": 63,
          "doc": "",
          "span": 19
        },
        {
          "name": "trim_sv",
          "line": 82,
          "doc": "",
          "span": 6
        },
        {
          "name": "iequals",
          "line": 88,
          "doc": "",
          "span": 4
        },
        {
          "name": "std::tolower",
          "line": 92,
          "doc": "",
          "span": 7
        },
        {
          "name": "team_name_str",
          "line": 99,
          "doc": "",
          "span": 10
        },
        {
          "name": "csprng_u32",
          "line": 109,
          "doc": "",
          "span": 19
        },
        {
          "name": "constant_time_equals",
          "line": 128,
          "doc": "",
          "span": 11
        },
        {
          "name": "is_valid_map_name",
          "line": 139,
          "doc": "",
          "span": 15
        },
        {
          "name": "game_mode_str",
          "line": 154,
          "doc": "",
          "span": 18
        },
        {
          "name": "NetServer::start",
          "line": 172,
          "doc": "",
          "span": 56
        },
        {
          "name": "NetServer::stop",
          "line": 228,
          "doc": "",
          "span": 18
        },
        {
          "name": "NetServer::set_map_info",
          "line": 246,
          "doc": "",
          "span": 15
        },
        {
          "name": "NetServer::set_move_params",
          "line": 261,
          "doc": "",
          "span": 9
        },
        {
          "name": "NetServer::apply_external_damage",
          "line": 270,
          "doc": "",
          "span": 12
        },
        {
          "name": "NetServer::set_spawn_points",
          "line": 282,
          "doc": "",
          "span": 4
        },
        {
          "name": "NetServer::connected_player_count",
          "line": 286,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetServer::pick_balanced_team",
          "line": 294,
          "doc": "",
          "span": 14
        },
        {
          "name": "NetServer::is_ip_banned",
          "line": 308,
          "doc": "",
          "span": 4
        },
        {
          "name": "NetServer::issue_challenge",
          "line": 312,
          "doc": "",
          "span": 26
        },
        {
          "name": "NetServer::verify_challenge",
          "line": 338,
          "doc": "",
          "span": 12
        },
        {
          "name": "NetServer::spawn_player",
          "line": 350,
          "doc": "",
          "span": 76
        },
        {
          "name": "NetServer::send_reliable_to_all",
          "line": 426,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetServer::broadcast_chat",
          "line": 434,
          "doc": "",
          "span": 21
        },
        {
          "name": "NetServer::send_match_state_to",
          "line": 455,
          "doc": "",
          "span": 13
        },
        {
          "name": "NetServer::broadcast_match_state",
          "line": 468,
          "doc": "",
          "span": 13
        },
        {
          "name": "NetServer::kick_player",
          "line": 481,
          "doc": "",
          "span": 26
        },
        {
          "name": "NetServer::ban_ip",
          "line": 507,
          "doc": "",
          "span": 12
        },
        {
          "name": "NetServer::unban_all",
          "line": 519,
          "doc": "",
          "span": 4
        },
        {
          "name": "NetServer::status_report",
          "line": 523,
          "doc": "",
          "span": 22
        },
        {
          "name": "NetServer::restart_match",
          "line": 545,
          "doc": "",
          "span": 22
        },
        {
          "name": "NetServer::trigger_map_change",
          "line": 567,
          "doc": "",
          "span": 21
        },
        {
          "name": "NetServer::take_pending_map_change",
          "line": 588,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetServer::execute_rcon_command",
          "line": 594,
          "doc": "",
          "span": 57
        },
        {
          "name": "NetServer::handle_rcon_packet",
          "line": 651,
          "doc": "",
          "span": 66
        },
        {
          "name": "NetServer::handle_oob_packet",
          "line": 717,
          "doc": "",
          "span": 9
        },
        {
          "name": "std::memcmp",
          "line": 726,
          "doc": "",
          "span": 256
        },
        {
          "name": "NetServer::sample_lag_comp_origin",
          "line": 982,
          "doc": "",
          "span": 14
        },
        {
          "name": "NetServer::send_hit_confirm",
          "line": 996,
          "doc": "",
          "span": 492
        },
        {
          "name": "NetServer::process_incoming",
          "line": 1488,
          "doc": "",
          "span": 32
        },
        {
          "name": "NetServer::build_player_state",
          "line": 1520,
          "doc": "",
          "span": 27
        },
        {
          "name": "NetServer::broadcast_snapshots",
          "line": 1547,
          "doc": "",
          "span": 127
        },
        {
          "name": "NetServer::check_match_rules",
          "line": 1674,
          "doc": "",
          "span": 81
        },
        {
          "name": "NetServer::register_invite_token",
          "line": 1755,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetServer::validate_invite_token",
          "line": 1763,
          "doc": "",
          "span": 7
        },
        {
          "name": "NetServer::tick",
          "line": 1770,
          "doc": "",
          "span": 51
        }
      ],
      "deps": [
        "engine/core",
        "engine/net"
      ]
    },
    {
      "path": "engine/net/src/server_list_store.cpp",
      "module": "engine/net",
      "lines": 498,
      "ext": ".cpp",
      "symbol_count": 26,
      "symbols": [
        {
          "name": "json_escape",
          "line": 15,
          "doc": "",
          "span": 18
        },
        {
          "name": "find_json_object_end",
          "line": 33,
          "doc": "",
          "span": 27
        },
        {
          "name": "read_json_string_at",
          "line": 60,
          "doc": "",
          "span": 23
        },
        {
          "name": "find_json_key_value_pos",
          "line": 83,
          "doc": "",
          "span": 25
        },
        {
          "name": "extract_json_string",
          "line": 108,
          "doc": "",
          "span": 9
        },
        {
          "name": "extract_json_i64",
          "line": 117,
          "doc": "",
          "span": 16
        },
        {
          "name": "parse_saved_list_json",
          "line": 133,
          "doc": "",
          "span": 24
        },
        {
          "name": "write_saved_list_json",
          "line": 157,
          "doc": "",
          "span": 23
        },
        {
          "name": "addr_key",
          "line": 180,
          "doc": "",
          "span": 10
        },
        {
          "name": "ServerListStore::load",
          "line": 190,
          "doc": "=============================================================================",
          "span": 19
        },
        {
          "name": "ServerListStore::save",
          "line": 209,
          "doc": "",
          "span": 6
        },
        {
          "name": "ServerListStore::add_favorite",
          "line": 215,
          "doc": "",
          "span": 15
        },
        {
          "name": "ServerListStore::remove_favorite",
          "line": 230,
          "doc": "",
          "span": 3
        },
        {
          "name": "std::remove_if",
          "line": 233,
          "doc": "",
          "span": 8
        },
        {
          "name": "ServerListStore::is_favorite",
          "line": 241,
          "doc": "",
          "span": 1
        },
        {
          "name": "std::any_of",
          "line": 242,
          "doc": "",
          "span": 5
        },
        {
          "name": "ServerListStore::record_history",
          "line": 247,
          "doc": "",
          "span": 9
        },
        {
          "name": "std::remove_if",
          "line": 256,
          "doc": "",
          "span": 15
        },
        {
          "name": "MasterServerClient::start_internet_query",
          "line": 271,
          "doc": "=============================================================================",
          "span": 41
        },
        {
          "name": "MasterServerClient::start_direct_probe",
          "line": 312,
          "doc": "",
          "span": 15
        },
        {
          "name": "MasterServerClient::enqueue_probe",
          "line": 327,
          "doc": "",
          "span": 10
        },
        {
          "name": "MasterServerClient::send_a2s_probe",
          "line": 337,
          "doc": "",
          "span": 9
        },
        {
          "name": "MasterServerClient::parse_goldsrc_master_reply",
          "line": 346,
          "doc": "",
          "span": 24
        },
        {
          "name": "MasterServerClient::parse_gsr_relay_master_reply",
          "line": 370,
          "doc": "",
          "span": 21
        },
        {
          "name": "MasterServerClient::poll",
          "line": 391,
          "doc": "",
          "span": 100
        },
        {
          "name": "MasterServerClient::stop",
          "line": 491,
          "doc": "",
          "span": 8
        }
      ],
      "deps": [
        "engine/net"
      ]
    },
    {
      "path": "engine/net/src/udp_socket.cpp",
      "module": "engine/net",
      "lines": 365,
      "ext": ".cpp",
      "symbol_count": 16,
      "symbols": [
        {
          "name": "ensure_wsa_init",
          "line": 42,
          "doc": "",
          "span": 8
        },
        {
          "name": "release_wsa",
          "line": 50,
          "doc": "",
          "span": 15
        },
        {
          "name": "to_native",
          "line": 65,
          "doc": "",
          "span": 4
        },
        {
          "name": "from_native",
          "line": 69,
          "doc": "",
          "span": 4
        },
        {
          "name": "set_nonblocking",
          "line": 73,
          "doc": "",
          "span": 13
        },
        {
          "name": "NetAddress::to_string",
          "line": 86,
          "doc": "",
          "span": 9
        },
        {
          "name": "NetAddress::parse",
          "line": 95,
          "doc": "",
          "span": 57
        },
        {
          "name": "handle_",
          "line": 152,
          "doc": "",
          "span": 18
        },
        {
          "name": "UdpSocket::is_open",
          "line": 170,
          "doc": "",
          "span": 4
        },
        {
          "name": "UdpSocket::close",
          "line": 174,
          "doc": "",
          "span": 13
        },
        {
          "name": "UdpSocket::bind",
          "line": 187,
          "doc": "",
          "span": 66
        },
        {
          "name": "UdpSocket::open_ephemeral",
          "line": 253,
          "doc": "",
          "span": 4
        },
        {
          "name": "UdpSocket::send_to",
          "line": 257,
          "doc": "",
          "span": 24
        },
        {
          "name": "UdpSocket::try_recv_from",
          "line": 281,
          "doc": "",
          "span": 46
        },
        {
          "name": "UdpSocket::recv_from",
          "line": 327,
          "doc": "",
          "span": 4
        },
        {
          "name": "detect_local_ipv4",
          "line": 331,
          "doc": "",
          "span": 35
        }
      ],
      "deps": [
        "engine/net"
      ]
    },
    {
      "path": "engine/physics/include/gsr/physics/bsp_collision.hpp",
      "module": "engine/physics",
      "lines": 116,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/physics/include/gsr/physics/player_move.hpp",
      "module": "engine/physics",
      "lines": 206,
      "ext": ".hpp",
      "symbol_count": 9,
      "symbols": [
        {
          "name": "add_velocity_goldsrc",
          "line": 75,
          "doc": "",
          "span": 5
        },
        {
          "name": "apply_trigger_push_goldsrc",
          "line": 80,
          "doc": "",
          "span": 26
        },
        {
          "name": "restore_state_goldsrc",
          "line": 106,
          "doc": "",
          "span": 18
        },
        {
          "name": "set_base_velocity_goldsrc",
          "line": 124,
          "doc": "",
          "span": 7
        },
        {
          "name": "set_gravity_scale",
          "line": 131,
          "doc": "",
          "span": 38
        },
        {
          "name": "effective_gravity",
          "line": 169,
          "doc": "",
          "span": 3
        },
        {
          "name": "effective_friction",
          "line": 172,
          "doc": "",
          "span": 3
        },
        {
          "name": "effective_accelerate",
          "line": 175,
          "doc": "",
          "span": 3
        },
        {
          "name": "effective_air_accelerate",
          "line": 178,
          "doc": "",
          "span": 29
        }
      ],
      "deps": [
        "engine/core",
        "engine/physics"
      ]
    },
    {
      "path": "engine/physics/src/bsp_collision.cpp",
      "module": "engine/physics",
      "lines": 770,
      "ext": ".cpp",
      "symbol_count": 18,
      "symbols": [
        {
          "name": "read_le",
          "line": 24,
          "doc": "",
          "span": 6
        },
        {
          "name": "is_finite_vec3",
          "line": 30,
          "doc": "",
          "span": 4
        },
        {
          "name": "plane_distance",
          "line": 34,
          "doc": "",
          "span": 9
        },
        {
          "name": "hull_half_extents",
          "line": 43,
          "doc": "",
          "span": 13
        },
        {
          "name": "world_to_local_solid",
          "line": 56,
          "doc": "",
          "span": 17
        },
        {
          "name": "point_in_aabb",
          "line": 73,
          "doc": "",
          "span": 6
        },
        {
          "name": "aabb_overlaps",
          "line": 79,
          "doc": "",
          "span": 8
        },
        {
          "name": "BspCollisionWorld::clear",
          "line": 87,
          "doc": "",
          "span": 11
        },
        {
          "name": "BspCollisionWorld::set_dynamic_solids",
          "line": 98,
          "doc": "",
          "span": 4
        },
        {
          "name": "BspCollisionWorld::set_water_volumes",
          "line": 102,
          "doc": "",
          "span": 4
        },
        {
          "name": "BspCollisionWorld::set_ladder_volumes",
          "line": 106,
          "doc": "",
          "span": 4
        },
        {
          "name": "BspCollisionWorld::load_from_bsp30",
          "line": 110,
          "doc": "",
          "span": 127
        },
        {
          "name": "BspCollisionWorld::hull_point_contents",
          "line": 237,
          "doc": "",
          "span": 23
        },
        {
          "name": "BspCollisionWorld::point_contents",
          "line": 260,
          "doc": "",
          "span": 60
        },
        {
          "name": "BspCollisionWorld::is_in_water",
          "line": 320,
          "doc": "",
          "span": 22
        },
        {
          "name": "BspCollisionWorld::is_touching_ladder",
          "line": 342,
          "doc": "",
          "span": 5
        },
        {
          "name": "BspCollisionWorld::find_ladder_normal",
          "line": 347,
          "doc": "",
          "span": 376
        },
        {
          "name": "BspCollisionWorld::trace_hull",
          "line": 723,
          "doc": "",
          "span": 48
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/physics"
      ]
    },
    {
      "path": "engine/physics/src/player_move.cpp",
      "module": "engine/physics",
      "lines": 809,
      "ext": ".cpp",
      "symbol_count": 20,
      "symbols": [
        {
          "name": "clip_velocity",
          "line": 25,
          "doc": "",
          "span": 15
        },
        {
          "name": "PlayerMove::spawn_at_yup",
          "line": 40,
          "doc": "",
          "span": 20
        },
        {
          "name": "PlayerMove::teleport_to_yup",
          "line": 60,
          "doc": "",
          "span": 16
        },
        {
          "name": "PlayerMove::translate_goldsrc",
          "line": 76,
          "doc": "",
          "span": 9
        },
        {
          "name": "PlayerMove::eye_position_yup",
          "line": 85,
          "doc": "",
          "span": 12
        },
        {
          "name": "PlayerMove::horizontal_speed_ups",
          "line": 97,
          "doc": "",
          "span": 4
        },
        {
          "name": "PlayerMove::step_noclip",
          "line": 101,
          "doc": "",
          "span": 21
        },
        {
          "name": "PlayerMove::apply_friction",
          "line": 122,
          "doc": "",
          "span": 18
        },
        {
          "name": "PlayerMove::accelerate",
          "line": 140,
          "doc": "",
          "span": 13
        },
        {
          "name": "PlayerMove::air_accelerate",
          "line": 153,
          "doc": "",
          "span": 14
        },
        {
          "name": "PlayerMove::categorize_position",
          "line": 167,
          "doc": "",
          "span": 28
        },
        {
          "name": "PlayerMove::fly_move",
          "line": 195,
          "doc": "",
          "span": 99
        },
        {
          "name": "PlayerMove::step_slide_move",
          "line": 294,
          "doc": "",
          "span": 58
        },
        {
          "name": "PlayerMove::step_ladder_move",
          "line": 352,
          "doc": "",
          "span": 9
        },
        {
          "name": "math::dot",
          "line": 361,
          "doc": "",
          "span": 40
        },
        {
          "name": "PlayerMove::step_water_move",
          "line": 401,
          "doc": "",
          "span": 75
        },
        {
          "name": "PlayerMove::check_jump",
          "line": 476,
          "doc": "",
          "span": 27
        },
        {
          "name": "PlayerMove::step",
          "line": 503,
          "doc": "",
          "span": 61
        },
        {
          "name": "PlayerMove::step_fixed",
          "line": 564,
          "doc": "",
          "span": 207
        },
        {
          "name": "PlayerMove::resolve_moving_solid_push",
          "line": 771,
          "doc": "",
          "span": 39
        }
      ],
      "deps": [
        "engine/core",
        "engine/physics"
      ]
    },
    {
      "path": "engine/rhi/include/gsr/rhi/rhi_command_list.hpp",
      "module": "engine/rhi",
      "lines": 21,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/rhi"
      ]
    },
    {
      "path": "engine/rhi/include/gsr/rhi/rhi_device.hpp",
      "module": "engine/rhi",
      "lines": 60,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core",
        "engine/rhi"
      ]
    },
    {
      "path": "engine/rhi/include/gsr/rhi/rhi_types.hpp",
      "module": "engine/rhi",
      "lines": 286,
      "ext": ".hpp",
      "symbol_count": 3,
      "symbols": [
        {
          "name": "to_string",
          "line": 24,
          "doc": "",
          "span": 11
        },
        {
          "name": "backend_display_name",
          "line": 35,
          "doc": "",
          "span": 11
        },
        {
          "name": "parse_backend_type",
          "line": 46,
          "doc": "",
          "span": 241
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/rhi/src/rhi_factory.cpp",
      "module": "engine/rhi",
      "lines": 149,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "is_vulkan_compiled_in",
          "line": 13,
          "doc": "",
          "span": 8
        },
        {
          "name": "is_dx12_compiled_in",
          "line": 21,
          "doc": "",
          "span": 8
        },
        {
          "name": "is_metal_compiled_in",
          "line": 29,
          "doc": "",
          "span": 8
        },
        {
          "name": "create_device",
          "line": 37,
          "doc": "",
          "span": 40
        },
        {
          "name": "sort_translucent_back_to_front",
          "line": 77,
          "doc": "",
          "span": 22
        },
        {
          "name": "std::sort",
          "line": 99,
          "doc": "",
          "span": 10
        },
        {
          "name": "load_pipeline_cache_bytes",
          "line": 109,
          "doc": "",
          "span": 14
        },
        {
          "name": "save_pipeline_cache_bytes",
          "line": 123,
          "doc": "",
          "span": 27
        }
      ],
      "deps": [
        "engine/core",
        "engine/rhi"
      ]
    },
    {
      "path": "engine/rhi/src/dx12/dx12_device.cpp",
      "module": "engine/rhi",
      "lines": 3518,
      "ext": ".cpp",
      "symbol_count": 92,
      "symbols": [
        {
          "name": "create_dx12_device",
          "line": 7,
          "doc": "",
          "span": 123
        },
        {
          "name": "make_identity_mat4",
          "line": 130,
          "doc": "",
          "span": 10
        },
        {
          "name": "invert_mat4",
          "line": 140,
          "doc": "",
          "span": 31
        },
        {
          "name": "build_skybox_vertices",
          "line": 171,
          "doc": "",
          "span": 27
        },
        {
          "name": "perspective_dx12",
          "line": 198,
          "doc": "Matches math::perspective_vk with clip-space Y un-inverted for DX12.",
          "span": 6
        },
        {
          "name": "wide_to_utf8",
          "line": 204,
          "doc": "",
          "span": 13
        },
        {
          "name": "make_heap_props",
          "line": 217,
          "doc": "",
          "span": 10
        },
        {
          "name": "make_buffer_desc",
          "line": 227,
          "doc": "",
          "span": 16
        },
        {
          "name": "make_transition_barrier",
          "line": 243,
          "doc": "",
          "span": 15
        },
        {
          "name": "make_rasterizer_desc",
          "line": 258,
          "doc": "",
          "span": 16
        },
        {
          "name": "make_blend_desc",
          "line": 274,
          "doc": "",
          "span": 37
        },
        {
          "name": "make_depth_desc",
          "line": 311,
          "doc": "",
          "span": 28
        },
        {
          "name": "register",
          "line": 339,
          "doc": "",
          "span": 29
        },
        {
          "name": "safe_normalize",
          "line": 368,
          "doc": "",
          "span": 4
        },
        {
          "name": "eval_lightstyle",
          "line": 372,
          "doc": "",
          "span": 10
        },
        {
          "name": "eval_flashlight",
          "line": 382,
          "doc": "",
          "span": 13
        },
        {
          "name": "vs_main",
          "line": 395,
          "doc": "",
          "span": 167
        },
        {
          "name": "register",
          "line": 562,
          "doc": "",
          "span": 17
        },
        {
          "name": "vs_main",
          "line": 579,
          "doc": "",
          "span": 14
        },
        {
          "name": "register",
          "line": 593,
          "doc": "",
          "span": 22
        },
        {
          "name": "vs_main",
          "line": 615,
          "doc": "",
          "span": 19
        },
        {
          "name": "register",
          "line": 634,
          "doc": "",
          "span": 19
        },
        {
          "name": "vs_main",
          "line": 653,
          "doc": "",
          "span": 18
        },
        {
          "name": "register",
          "line": 671,
          "doc": "",
          "span": 19
        },
        {
          "name": "VSMain",
          "line": 690,
          "doc": "",
          "span": 7
        },
        {
          "name": "PSMain",
          "line": 697,
          "doc": "",
          "span": 30
        },
        {
          "name": "draw",
          "line": 727,
          "doc": "",
          "span": 6
        },
        {
          "name": "draw_indexed",
          "line": 733,
          "doc": "",
          "span": 15
        },
        {
          "name": "~Dx12Device",
          "line": 748,
          "doc": "",
          "span": 4
        },
        {
          "name": "initialize",
          "line": 752,
          "doc": "",
          "span": 33
        },
        {
          "name": "SUCCEEDED",
          "line": 785,
          "doc": "",
          "span": 13
        },
        {
          "name": "IID_PPV_ARGS",
          "line": 798,
          "doc": "",
          "span": 87
        },
        {
          "name": "IID_PPV_ARGS",
          "line": 885,
          "doc": "",
          "span": 6
        },
        {
          "name": "IID_PPV_ARGS",
          "line": 891,
          "doc": "",
          "span": 7
        },
        {
          "name": "IID_PPV_ARGS",
          "line": 898,
          "doc": "",
          "span": 46
        },
        {
          "name": "resize",
          "line": 944,
          "doc": "",
          "span": 50
        },
        {
          "name": "upload_world",
          "line": 994,
          "doc": "",
          "span": 65
        },
        {
          "name": "update_world_indices",
          "line": 1059,
          "doc": "",
          "span": 24
        },
        {
          "name": "update_world_vertex_slice",
          "line": 1083,
          "doc": "",
          "span": 21
        },
        {
          "name": "upload_skybox",
          "line": 1104,
          "doc": "",
          "span": 19
        },
        {
          "name": "upload_sprites",
          "line": 1123,
          "doc": "",
          "span": 38
        },
        {
          "name": "upload_hud_font",
          "line": 1161,
          "doc": "",
          "span": 4
        },
        {
          "name": "upload_ui_texture",
          "line": 1165,
          "doc": "",
          "span": 22
        },
        {
          "name": "update_hud_vertices",
          "line": 1187,
          "doc": "",
          "span": 20
        },
        {
          "name": "update_hud_batches",
          "line": 1207,
          "doc": "",
          "span": 4
        },
        {
          "name": "upload_viewmodel",
          "line": 1211,
          "doc": "",
          "span": 52
        },
        {
          "name": "update_viewmodel_vertices",
          "line": 1263,
          "doc": "",
          "span": 9
        },
        {
          "name": "upload_dynamic_entity_textures",
          "line": 1272,
          "doc": "",
          "span": 47
        },
        {
          "name": "update_dynamic_sprites",
          "line": 1319,
          "doc": "",
          "span": 23
        },
        {
          "name": "update_decals",
          "line": 1342,
          "doc": "",
          "span": 25
        },
        {
          "name": "set_vsync",
          "line": 1367,
          "doc": "",
          "span": 6
        },
        {
          "name": "set_texture_filter",
          "line": 1373,
          "doc": "",
          "span": 17
        },
        {
          "name": "set_neural_render_config",
          "line": 1390,
          "doc": "",
          "span": 10
        },
        {
          "name": "neural_render_status",
          "line": 1400,
          "doc": "",
          "span": 9
        },
        {
          "name": "request_temporal_reset",
          "line": 1409,
          "doc": "",
          "span": 4
        },
        {
          "name": "wait_idle",
          "line": 1413,
          "doc": "",
          "span": 14
        },
        {
          "name": "render_demo_frame",
          "line": 1427,
          "doc": "",
          "span": 747
        },
        {
          "name": "shutdown",
          "line": 2174,
          "doc": "",
          "span": 20
        },
        {
          "name": "unmap_buffer_array",
          "line": 2194,
          "doc": "",
          "span": 13
        },
        {
          "name": "wait_for_fence_value",
          "line": 2207,
          "doc": "",
          "span": 11
        },
        {
          "name": "get_rtv_handle",
          "line": 2218,
          "doc": "",
          "span": 6
        },
        {
          "name": "get_dsv_handle",
          "line": 2224,
          "doc": "",
          "span": 6
        },
        {
          "name": "get_srv_cpu_handle",
          "line": 2230,
          "doc": "",
          "span": 6
        },
        {
          "name": "get_srv_gpu_handle",
          "line": 2236,
          "doc": "",
          "span": 6
        },
        {
          "name": "get_sampler_cpu_handle",
          "line": 2242,
          "doc": "",
          "span": 6
        },
        {
          "name": "get_sampler_gpu_handle",
          "line": 2248,
          "doc": "",
          "span": 6
        },
        {
          "name": "create_descriptor_heaps",
          "line": 2254,
          "doc": "",
          "span": 39
        },
        {
          "name": "update_samplers",
          "line": 2293,
          "doc": "",
          "span": 49
        },
        {
          "name": "create_swapchain_and_targets",
          "line": 2342,
          "doc": "",
          "span": 30
        },
        {
          "name": "create_render_target_views",
          "line": 2372,
          "doc": "",
          "span": 10
        },
        {
          "name": "create_depth_buffer",
          "line": 2382,
          "doc": "",
          "span": 23
        },
        {
          "name": "IID_PPV_ARGS",
          "line": 2405,
          "doc": "",
          "span": 21
        },
        {
          "name": "constexpr",
          "line": 2426,
          "doc": "",
          "span": 5
        },
        {
          "name": "IID_PPV_ARGS",
          "line": 2431,
          "doc": "",
          "span": 13
        },
        {
          "name": "create_neural_render_targets",
          "line": 2444,
          "doc": "",
          "span": 1
        },
        {
          "name": "constexpr",
          "line": 2445,
          "doc": "",
          "span": 20
        },
        {
          "name": "IID_PPV_ARGS",
          "line": 2465,
          "doc": "",
          "span": 9
        },
        {
          "name": "IID_PPV_ARGS",
          "line": 2474,
          "doc": "",
          "span": 11
        },
        {
          "name": "IID_PPV_ARGS",
          "line": 2485,
          "doc": "",
          "span": 12
        },
        {
          "name": "IID_PPV_ARGS",
          "line": 2497,
          "doc": "",
          "span": 41
        },
        {
          "name": "create_root_signature_common",
          "line": 2538,
          "doc": "",
          "span": 98
        },
        {
          "name": "create_pipelines",
          "line": 2636,
          "doc": "",
          "span": 167
        },
        {
          "name": "constexpr",
          "line": 2803,
          "doc": "Motion Vector + Merged Depth Fullscreen Pass (for DLSS 5 / Streamline)",
          "span": 27
        },
        {
          "name": "FAILED",
          "line": 2830,
          "doc": "",
          "span": 33
        },
        {
          "name": "create_static_resources",
          "line": 2863,
          "doc": "",
          "span": 99
        },
        {
          "name": "create_upload_buffer",
          "line": 2962,
          "doc": "",
          "span": 10
        },
        {
          "name": "IID_PPV_ARGS",
          "line": 2972,
          "doc": "",
          "span": 120
        },
        {
          "name": "IID_PPV_ARGS",
          "line": 3092,
          "doc": "",
          "span": 106
        },
        {
          "name": "FAILED",
          "line": 3198,
          "doc": "",
          "span": 35
        },
        {
          "name": "FAILED",
          "line": 3233,
          "doc": "",
          "span": 19
        },
        {
          "name": "flush_frame_buffers",
          "line": 3252,
          "doc": "",
          "span": 255
        },
        {
          "name": "create_dx12_device",
          "line": 3507,
          "doc": "",
          "span": 12
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/rhi/src/dx12/dx12_device.hpp",
      "module": "engine/rhi",
      "lines": 9,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/rhi"
      ]
    },
    {
      "path": "engine/rhi/src/dx12/streamline_dx12.cpp",
      "module": "engine/rhi",
      "lines": 588,
      "ext": ".cpp",
      "symbol_count": 14,
      "symbols": [
        {
          "name": "to_sl_matrix",
          "line": 33,
          "doc": "",
          "span": 16
        },
        {
          "name": "get_executable_dir",
          "line": 49,
          "doc": "",
          "span": 9
        },
        {
          "name": "sl_log_callback",
          "line": 58,
          "doc": "",
          "span": 40
        },
        {
          "name": "find_file_in_any",
          "line": 98,
          "doc": "",
          "span": 14
        },
        {
          "name": "read_dll_file_version",
          "line": 112,
          "doc": "",
          "span": 24
        },
        {
          "name": "format_dll_version",
          "line": 136,
          "doc": "",
          "span": 7
        },
        {
          "name": "uses_sl_214_compute_vtable",
          "line": 143,
          "doc": "of sl::chi::ICompute, shifting all subsequent vtable slots by +2 relative to Streamline 2.12/2.13.",
          "span": 10
        },
        {
          "name": "StreamlineDx12Bridge::initialize",
          "line": 153,
          "doc": "",
          "span": 98
        },
        {
          "name": "uses_sl_214_compute_vtable",
          "line": 251,
          "doc": "",
          "span": 132
        },
        {
          "name": "StreamlineDx12Bridge::upgrade_swapchain",
          "line": 383,
          "doc": "",
          "span": 17
        },
        {
          "name": "StreamlineDx12Bridge::evaluate_dlss_nr",
          "line": 400,
          "doc": "",
          "span": 125
        },
        {
          "name": "StreamlineDx12Bridge::free_viewport_resources",
          "line": 525,
          "doc": "",
          "span": 17
        },
        {
          "name": "StreamlineDx12Bridge::shutdown",
          "line": 542,
          "doc": "",
          "span": 38
        },
        {
          "name": "StreamlineDx12Bridge::shutdown",
          "line": 580,
          "doc": "",
          "span": 9
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/rhi/src/dx12/streamline_dx12.hpp",
      "module": "engine/rhi",
      "lines": 118,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core",
        "engine/rhi"
      ]
    },
    {
      "path": "engine/rhi/src/metal/metal_device.hpp",
      "module": "engine/rhi",
      "lines": 9,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/rhi"
      ]
    },
    {
      "path": "engine/rhi/src/metal/metal_device.mm",
      "module": "engine/rhi",
      "lines": 2285,
      "ext": ".mm",
      "symbol_count": 50,
      "symbols": [
        {
          "name": "create_metal_device",
          "line": 7,
          "doc": "",
          "span": 54
        },
        {
          "name": "ObjCPtr",
          "line": 61,
          "doc": "",
          "span": 11
        },
        {
          "name": "ObjCPtr",
          "line": 72,
          "doc": "",
          "span": 26
        },
        {
          "name": "ObjCPtr",
          "line": 98,
          "doc": "",
          "span": 13
        },
        {
          "name": "reset",
          "line": 111,
          "doc": "",
          "span": 57
        },
        {
          "name": "perspective_metal",
          "line": 168,
          "doc": "X in [-1, 1], Y in [-1, 1] (+Y up), Z in [0, 1].",
          "span": 22
        },
        {
          "name": "build_skybox_vertices",
          "line": 190,
          "doc": "",
          "span": 54
        },
        {
          "name": "safe_normalize",
          "line": 244,
          "doc": "",
          "span": 4
        },
        {
          "name": "sample_lightstyle",
          "line": 248,
          "doc": "",
          "span": 10
        },
        {
          "name": "eval_flashlight",
          "line": 258,
          "doc": "",
          "span": 13
        },
        {
          "name": "bsp_world_vert",
          "line": 271,
          "doc": "",
          "span": 200
        },
        {
          "name": "skybox_vert",
          "line": 471,
          "doc": "",
          "span": 11
        },
        {
          "name": "skybox_frag",
          "line": 482,
          "doc": "",
          "span": 27
        },
        {
          "name": "sprite_vert",
          "line": 509,
          "doc": "",
          "span": 12
        },
        {
          "name": "sprite_frag",
          "line": 521,
          "doc": "",
          "span": 28
        },
        {
          "name": "hud_vert",
          "line": 549,
          "doc": "",
          "span": 11
        },
        {
          "name": "hud_frag",
          "line": 560,
          "doc": "",
          "span": 26
        },
        {
          "name": "~MetalDevice",
          "line": 586,
          "doc": "",
          "span": 16
        },
        {
          "name": "initialize",
          "line": 602,
          "doc": "",
          "span": 108
        },
        {
          "name": "resize",
          "line": 710,
          "doc": "",
          "span": 10
        },
        {
          "name": "upload_world",
          "line": 720,
          "doc": "",
          "span": 57
        },
        {
          "name": "update_world_indices",
          "line": 777,
          "doc": "",
          "span": 6
        },
        {
          "name": "update_world_vertex_slice",
          "line": 783,
          "doc": "",
          "span": 15
        },
        {
          "name": "upload_skybox",
          "line": 798,
          "doc": "",
          "span": 14
        },
        {
          "name": "upload_sprites",
          "line": 812,
          "doc": "",
          "span": 33
        },
        {
          "name": "upload_hud_font",
          "line": 845,
          "doc": "",
          "span": 4
        },
        {
          "name": "upload_ui_texture",
          "line": 849,
          "doc": "",
          "span": 18
        },
        {
          "name": "update_hud_vertices",
          "line": 867,
          "doc": "",
          "span": 6
        },
        {
          "name": "update_hud_batches",
          "line": 873,
          "doc": "",
          "span": 4
        },
        {
          "name": "upload_viewmodel",
          "line": 877,
          "doc": "",
          "span": 52
        },
        {
          "name": "update_viewmodel_vertices",
          "line": 929,
          "doc": "",
          "span": 6
        },
        {
          "name": "upload_dynamic_entity_textures",
          "line": 935,
          "doc": "",
          "span": 18
        },
        {
          "name": "update_dynamic_entities",
          "line": 953,
          "doc": "",
          "span": 17
        },
        {
          "name": "update_dynamic_sprites",
          "line": 970,
          "doc": "",
          "span": 12
        },
        {
          "name": "update_decals",
          "line": 982,
          "doc": "",
          "span": 14
        },
        {
          "name": "set_vsync",
          "line": 996,
          "doc": "",
          "span": 14
        },
        {
          "name": "set_texture_filter",
          "line": 1010,
          "doc": "",
          "span": 16
        },
        {
          "name": "wait_idle",
          "line": 1026,
          "doc": "",
          "span": 11
        },
        {
          "name": "render_demo_frame",
          "line": 1037,
          "doc": "",
          "span": 598
        },
        {
          "name": "create_samplers",
          "line": 1635,
          "doc": "",
          "span": 23
        },
        {
          "name": "rebuild_diffuse_sampler",
          "line": 1658,
          "doc": "",
          "span": 20
        },
        {
          "name": "create_pipelines_and_depth_states",
          "line": 1678,
          "doc": "",
          "span": 183
        },
        {
          "name": "create_static_resources",
          "line": 1861,
          "doc": "",
          "span": 72
        },
        {
          "name": "ensure_depth_texture",
          "line": 1933,
          "doc": "",
          "span": 23
        },
        {
          "name": "create_rgba8_texture_deferred_mips",
          "line": 1956,
          "doc": "",
          "span": 70
        },
        {
          "name": "flush_texture_uploads",
          "line": 2026,
          "doc": "",
          "span": 40
        },
        {
          "name": "create_rgba8_texture",
          "line": 2066,
          "doc": "",
          "span": 7
        },
        {
          "name": "ensure_buffer_capacity",
          "line": 2073,
          "doc": "",
          "span": 12
        },
        {
          "name": "sync_frame_buffers",
          "line": 2085,
          "doc": "",
          "span": 189
        },
        {
          "name": "create_metal_device",
          "line": 2274,
          "doc": "",
          "span": 12
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/rhi/src/metal/metal_stub.cpp",
      "module": "engine/rhi",
      "lines": 10,
      "ext": ".cpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "create_metal_device",
          "line": 5,
          "doc": "",
          "span": 6
        }
      ],
      "deps": []
    },
    {
      "path": "engine/rhi/src/null/null_device.cpp",
      "module": "engine/rhi",
      "lines": 85,
      "ext": ".cpp",
      "symbol_count": 4,
      "symbols": [
        {
          "name": "vsync_enabled_",
          "line": 25,
          "doc": "",
          "span": 21
        },
        {
          "name": "upload_ui_texture",
          "line": 46,
          "doc": "",
          "span": 10
        },
        {
          "name": "update_hud_batches",
          "line": 56,
          "doc": "",
          "span": 25
        },
        {
          "name": "create_null_device",
          "line": 81,
          "doc": "",
          "span": 5
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/rhi/src/vulkan/vk_device.cpp",
      "module": "engine/rhi",
      "lines": 4461,
      "ext": ".cpp",
      "symbol_count": 91,
      "symbols": [
        {
          "name": "is_tile_based_vendor",
          "line": 50,
          "doc": "",
          "span": 37
        },
        {
          "name": "is_srgb_vk_format",
          "line": 87,
          "doc": "",
          "span": 11
        },
        {
          "name": "srgb_channel_to_linear",
          "line": 98,
          "doc": "",
          "span": 5
        },
        {
          "name": "build_skybox_vertices",
          "line": 103,
          "doc": "",
          "span": 25
        },
        {
          "name": "has_instance_layer",
          "line": 128,
          "doc": "",
          "span": 17
        },
        {
          "name": "has_device_extension",
          "line": 145,
          "doc": "",
          "span": 21
        },
        {
          "name": "valid",
          "line": 166,
          "doc": "",
          "span": 8
        },
        {
          "name": "find_queue_families",
          "line": 174,
          "doc": "",
          "span": 29
        },
        {
          "name": "find_memory_type",
          "line": 203,
          "doc": "",
          "span": 12
        },
        {
          "name": "choose_depth_format",
          "line": 215,
          "doc": "",
          "span": 16
        },
        {
          "name": "choose_surface_format",
          "line": 231,
          "doc": "",
          "span": 15
        },
        {
          "name": "choose_composite_alpha",
          "line": 246,
          "doc": "",
          "span": 13
        },
        {
          "name": "is_rotated_90_or_270",
          "line": 259,
          "doc": "",
          "span": 5
        },
        {
          "name": "make_pre_transform_matrix",
          "line": 264,
          "doc": "",
          "span": 13
        },
        {
          "name": "create_native_surface",
          "line": 277,
          "doc": "",
          "span": 35
        },
        {
          "name": "has_native_surface_request",
          "line": 312,
          "doc": "",
          "span": 11
        },
        {
          "name": "choose_present_mode",
          "line": 323,
          "doc": "",
          "span": 22
        },
        {
          "name": "present_mode_name",
          "line": 345,
          "doc": "",
          "span": 56
        },
        {
          "name": "~VulkanDevice",
          "line": 401,
          "doc": "",
          "span": 27
        },
        {
          "name": "initialize_presentation",
          "line": 428,
          "doc": "",
          "span": 29
        },
        {
          "name": "display_extent",
          "line": 457,
          "doc": "",
          "span": 4
        },
        {
          "name": "set_vsync",
          "line": 461,
          "doc": "",
          "span": 8
        },
        {
          "name": "vsync_enabled",
          "line": 469,
          "doc": "",
          "span": 4
        },
        {
          "name": "set_texture_filter",
          "line": 473,
          "doc": "",
          "span": 86
        },
        {
          "name": "texture_filter_linear",
          "line": 559,
          "doc": "",
          "span": 4
        },
        {
          "name": "texture_anisotropy",
          "line": 563,
          "doc": "",
          "span": 4
        },
        {
          "name": "last_frame_stats",
          "line": 567,
          "doc": "",
          "span": 4
        },
        {
          "name": "upload_hud_font",
          "line": 571,
          "doc": "",
          "span": 4
        },
        {
          "name": "upload_ui_texture",
          "line": 575,
          "doc": "",
          "span": 37
        },
        {
          "name": "update_hud_vertices",
          "line": 612,
          "doc": "",
          "span": 13
        },
        {
          "name": "update_hud_batches",
          "line": 625,
          "doc": "",
          "span": 4
        },
        {
          "name": "upload_viewmodel",
          "line": 629,
          "doc": "",
          "span": 18
        },
        {
          "name": "vkMapMemory",
          "line": 647,
          "doc": "",
          "span": 70
        },
        {
          "name": "update_viewmodel_vertices",
          "line": 717,
          "doc": "",
          "span": 12
        },
        {
          "name": "upload_dynamic_entity_textures",
          "line": 729,
          "doc": "",
          "span": 73
        },
        {
          "name": "vkMapMemory",
          "line": 802,
          "doc": "",
          "span": 61
        },
        {
          "name": "update_dynamic_sprites",
          "line": 863,
          "doc": "",
          "span": 18
        },
        {
          "name": "vkMapMemory",
          "line": 881,
          "doc": "",
          "span": 55
        },
        {
          "name": "update_decals",
          "line": 936,
          "doc": "",
          "span": 18
        },
        {
          "name": "vkMapMemory",
          "line": 954,
          "doc": "",
          "span": 66
        },
        {
          "name": "resize",
          "line": 1020,
          "doc": "",
          "span": 6
        },
        {
          "name": "upload_world",
          "line": 1026,
          "doc": "",
          "span": 23
        },
        {
          "name": "vkMapMemory",
          "line": 1049,
          "doc": "",
          "span": 53
        },
        {
          "name": "vkMapMemory",
          "line": 1102,
          "doc": "",
          "span": 179
        },
        {
          "name": "update_world_indices",
          "line": 1281,
          "doc": "",
          "span": 18
        },
        {
          "name": "update_world_vertex_slice",
          "line": 1299,
          "doc": "",
          "span": 27
        },
        {
          "name": "std::erase_if",
          "line": 1326,
          "doc": "",
          "span": 13
        },
        {
          "name": "upload_skybox",
          "line": 1339,
          "doc": "",
          "span": 54
        },
        {
          "name": "upload_sprites",
          "line": 1393,
          "doc": "",
          "span": 77
        },
        {
          "name": "render_demo_frame",
          "line": 1470,
          "doc": "",
          "span": 110
        },
        {
          "name": "wait_idle",
          "line": 1580,
          "doc": "",
          "span": 18
        },
        {
          "name": "flush_dynamic_buffers",
          "line": 1598,
          "doc": "",
          "span": 70
        },
        {
          "name": "create_command_pool_and_sync",
          "line": 1668,
          "doc": "",
          "span": 26
        },
        {
          "name": "vkCreateFence",
          "line": 1694,
          "doc": "",
          "span": 7
        },
        {
          "name": "recover_failed_frame_sync",
          "line": 1701,
          "doc": "",
          "span": 70
        },
        {
          "name": "upload_rgba8_texture",
          "line": 1771,
          "doc": "",
          "span": 140
        },
        {
          "name": "create_texture_images_batch",
          "line": 1911,
          "doc": "",
          "span": 333
        },
        {
          "name": "create_skybox_vertex_buffer",
          "line": 2244,
          "doc": "",
          "span": 15
        },
        {
          "name": "create_render_pass",
          "line": 2259,
          "doc": "",
          "span": 57
        },
        {
          "name": "create_depth_resources",
          "line": 2316,
          "doc": "",
          "span": 47
        },
        {
          "name": "create_swapchain_and_framebuffers",
          "line": 2363,
          "doc": "",
          "span": 169
        },
        {
          "name": "build_diffuse_sampler_info",
          "line": 2532,
          "doc": "",
          "span": 20
        },
        {
          "name": "create_world_skybox_sprite_pipelines",
          "line": 2552,
          "doc": "",
          "span": 31
        },
        {
          "name": "create_graphics_pipelines",
          "line": 2583,
          "doc": "",
          "span": 14
        },
        {
          "name": "vkCreateShaderModule",
          "line": 2597,
          "doc": "",
          "span": 147
        },
        {
          "name": "vkCreateShaderModule",
          "line": 2744,
          "doc": "",
          "span": 61
        },
        {
          "name": "vkCreateShaderModule",
          "line": 2805,
          "doc": "",
          "span": 76
        },
        {
          "name": "vkCreateShaderModule",
          "line": 2881,
          "doc": "",
          "span": 79
        },
        {
          "name": "record_world_buffer_uploads",
          "line": 2960,
          "doc": "",
          "span": 161
        },
        {
          "name": "record_frame_commands",
          "line": 3121,
          "doc": "",
          "span": 549
        },
        {
          "name": "recreate_swapchain",
          "line": 3670,
          "doc": "",
          "span": 6
        },
        {
          "name": "destroy_gpu_texture",
          "line": 3676,
          "doc": "",
          "span": 7
        },
        {
          "name": "destroy_world_resources",
          "line": 3683,
          "doc": "",
          "span": 51
        },
        {
          "name": "destroy_skybox_resources",
          "line": 3734,
          "doc": "",
          "span": 10
        },
        {
          "name": "destroy_dynamic_sprite_resources",
          "line": 3744,
          "doc": "",
          "span": 21
        },
        {
          "name": "destroy_decal_resources",
          "line": 3765,
          "doc": "",
          "span": 22
        },
        {
          "name": "destroy_dynamic_fx_resources",
          "line": 3787,
          "doc": "",
          "span": 5
        },
        {
          "name": "destroy_dynamic_entity_model_textures",
          "line": 3792,
          "doc": "",
          "span": 10
        },
        {
          "name": "destroy_dynamic_entity_resources",
          "line": 3802,
          "doc": "",
          "span": 24
        },
        {
          "name": "destroy_viewmodel_resources",
          "line": 3826,
          "doc": "",
          "span": 27
        },
        {
          "name": "ensure_hud_base_resources",
          "line": 3853,
          "doc": "",
          "span": 12
        },
        {
          "name": "vkMapMemory",
          "line": 3865,
          "doc": "",
          "span": 52
        },
        {
          "name": "destroy_hud_resources",
          "line": 3917,
          "doc": "",
          "span": 25
        },
        {
          "name": "destroy_sprite_resources",
          "line": 3942,
          "doc": "",
          "span": 13
        },
        {
          "name": "destroy_swapchain_resources",
          "line": 3955,
          "doc": "",
          "span": 16
        },
        {
          "name": "destroy_graphics_pipelines",
          "line": 3971,
          "doc": "",
          "span": 18
        },
        {
          "name": "destroy_render_resources",
          "line": 3989,
          "doc": "",
          "span": 186
        },
        {
          "name": "init_pipeline_cache",
          "line": 4175,
          "doc": "",
          "span": 44
        },
        {
          "name": "save_and_destroy_pipeline_cache",
          "line": 4219,
          "doc": "",
          "span": 35
        },
        {
          "name": "create_vulkan_device",
          "line": 4254,
          "doc": "",
          "span": 201
        },
        {
          "name": "create_vulkan_device",
          "line": 4455,
          "doc": "",
          "span": 7
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/rhi/src/vulkan/vk_device.hpp",
      "module": "engine/rhi",
      "lines": 10,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/rhi"
      ]
    },
    {
      "path": "engine/runtime/include/gsr/runtime/engine.hpp",
      "module": "engine/runtime",
      "lines": 699,
      "ext": ".hpp",
      "symbol_count": 4,
      "symbols": [
        {
          "name": "hit_test_launcher",
          "line": 112,
          "doc": "",
          "span": 82
        },
        {
          "name": "has_active_weapon_loop_sound",
          "line": 194,
          "doc": "",
          "span": 115
        },
        {
          "name": "active_graphics_backend",
          "line": 309,
          "doc": "",
          "span": 3
        },
        {
          "name": "neural_render_status",
          "line": 312,
          "doc": "",
          "span": 388
        }
      ],
      "deps": [
        "engine/audio",
        "engine/compat",
        "engine/core",
        "engine/formats",
        "engine/net",
        "engine/physics",
        "engine/rhi",
        "engine/ui",
        "engine/world"
      ]
    },
    {
      "path": "engine/runtime/include/gsr/runtime/engine_ffi.h",
      "module": "engine/runtime",
      "lines": 58,
      "ext": ".h",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "engine/runtime/src/dialog_controller.cpp",
      "module": "engine/runtime",
      "lines": 713,
      "ext": ".cpp",
      "symbol_count": 11,
      "symbols": [
        {
          "name": "append_text_char",
          "line": 13,
          "doc": "",
          "span": 8
        },
        {
          "name": "pop_text_char",
          "line": 21,
          "doc": "",
          "span": 6
        },
        {
          "name": "Engine::is_any_vgui_dialog_open",
          "line": 27,
          "doc": "",
          "span": 4
        },
        {
          "name": "Engine::open_create_server_dialog",
          "line": 31,
          "doc": "",
          "span": 31
        },
        {
          "name": "Engine::open_server_browser_dialog",
          "line": 62,
          "doc": "",
          "span": 44
        },
        {
          "name": "Engine::refresh_server_browser_rows",
          "line": 106,
          "doc": "",
          "span": 82
        },
        {
          "name": "Engine::open_friends_dialog",
          "line": 188,
          "doc": "",
          "span": 11
        },
        {
          "name": "Engine::sync_friends_dialog_state",
          "line": 199,
          "doc": "",
          "span": 16
        },
        {
          "name": "Engine::handle_vgui_dialog_click",
          "line": 215,
          "doc": "",
          "span": 381
        },
        {
          "name": "Engine::handle_vgui_dialog_char",
          "line": 596,
          "doc": "",
          "span": 26
        },
        {
          "name": "Engine::handle_vgui_dialog_key",
          "line": 622,
          "doc": "",
          "span": 92
        }
      ],
      "deps": [
        "engine/core",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine.cpp",
      "module": "engine/runtime",
      "lines": 1334,
      "ext": ".cpp",
      "symbol_count": 42,
      "symbols": [
        {
          "name": "trace_hull",
          "line": 45,
          "doc": "",
          "span": 14
        },
        {
          "name": "point_contents",
          "line": 59,
          "doc": "",
          "span": 4
        },
        {
          "name": "emit_sound",
          "line": 63,
          "doc": "",
          "span": 12
        },
        {
          "name": "register_cvar",
          "line": 75,
          "doc": "",
          "span": 6
        },
        {
          "name": "get_cvar_float",
          "line": 81,
          "doc": "",
          "span": 4
        },
        {
          "name": "get_cvar_string",
          "line": 85,
          "doc": "",
          "span": 4
        },
        {
          "name": "set_cvar_string",
          "line": 89,
          "doc": "",
          "span": 4
        },
        {
          "name": "console_print",
          "line": 93,
          "doc": "",
          "span": 4
        },
        {
          "name": "request_changelevel",
          "line": 97,
          "doc": "",
          "span": 28
        },
        {
          "name": "draw_fill_rgba",
          "line": 125,
          "doc": "",
          "span": 8
        },
        {
          "name": "draw_text",
          "line": 133,
          "doc": "",
          "span": 4
        },
        {
          "name": "draw_sprite_rect",
          "line": 137,
          "doc": "",
          "span": 4
        },
        {
          "name": "load_hud_sprite",
          "line": 141,
          "doc": "",
          "span": 7
        },
        {
          "name": "play_sound_by_name",
          "line": 148,
          "doc": "",
          "span": 9
        },
        {
          "name": "execute_client_cmd",
          "line": 157,
          "doc": "",
          "span": 4
        },
        {
          "name": "console_print",
          "line": 161,
          "doc": "",
          "span": 4
        },
        {
          "name": "get_cvar_float",
          "line": 165,
          "doc": "",
          "span": 4
        },
        {
          "name": "get_cvar_string",
          "line": 169,
          "doc": "",
          "span": 4
        },
        {
          "name": "set_cvar_float",
          "line": 173,
          "doc": "",
          "span": 20
        },
        {
          "name": "Engine::initialize",
          "line": 193,
          "doc": "",
          "span": 108
        },
        {
          "name": "Engine::load_server_library",
          "line": 301,
          "doc": "",
          "span": 7
        },
        {
          "name": "Engine::load_client_library",
          "line": 308,
          "doc": "",
          "span": 8
        },
        {
          "name": "Engine::register_wad_bytes",
          "line": 316,
          "doc": "",
          "span": 20
        },
        {
          "name": "Engine::register_external_asset",
          "line": 336,
          "doc": "",
          "span": 15
        },
        {
          "name": "Engine::unregister_external_asset",
          "line": 351,
          "doc": "",
          "span": 12
        },
        {
          "name": "Engine::clear_registered_assets",
          "line": 363,
          "doc": "",
          "span": 13
        },
        {
          "name": "Engine::consume_external_changelevel",
          "line": 376,
          "doc": "",
          "span": 7
        },
        {
          "name": "Engine::should_mirror_viewmodel_x",
          "line": 383,
          "doc": "",
          "span": 10
        },
        {
          "name": "Engine::upload_active_viewmodel",
          "line": 393,
          "doc": "",
          "span": 131
        },
        {
          "name": "Engine::update_viewmodel_animation",
          "line": 524,
          "doc": "",
          "span": 128
        },
        {
          "name": "Engine::step_world_sound_fx_and_sentences",
          "line": 652,
          "doc": "",
          "span": 233
        },
        {
          "name": "Engine::step_compat_bridges_and_changelevel",
          "line": 885,
          "doc": "",
          "span": 89
        },
        {
          "name": "Engine::resize",
          "line": 974,
          "doc": "",
          "span": 8
        },
        {
          "name": "Engine::tick_once",
          "line": 982,
          "doc": "",
          "span": 8
        },
        {
          "name": "Engine::shutdown",
          "line": 990,
          "doc": "",
          "span": 77
        },
        {
          "name": "Engine::serialize_save_state",
          "line": 1067,
          "doc": "",
          "span": 27
        },
        {
          "name": "Engine::deserialize_save_state",
          "line": 1094,
          "doc": "",
          "span": 62
        },
        {
          "name": "formats::to_lower_ascii",
          "line": 1156,
          "doc": "",
          "span": 71
        },
        {
          "name": "Engine::take_restored_view_angles",
          "line": 1227,
          "doc": "",
          "span": 8
        },
        {
          "name": "Engine::save_game",
          "line": 1235,
          "doc": "",
          "span": 30
        },
        {
          "name": "Engine::has_save_slot",
          "line": 1265,
          "doc": "",
          "span": 13
        },
        {
          "name": "Engine::load_game",
          "line": 1278,
          "doc": "",
          "span": 57
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_audio_ui.cpp",
      "module": "engine/runtime",
      "lines": 608,
      "ext": ".cpp",
      "symbol_count": 18,
      "symbols": [
        {
          "name": "Engine::ensure_sound_loaded",
          "line": 30,
          "doc": "",
          "span": 74
        },
        {
          "name": "Engine::play_sound_auto",
          "line": 104,
          "doc": "",
          "span": 11
        },
        {
          "name": "Engine::set_main_menu_state",
          "line": 115,
          "doc": "",
          "span": 7
        },
        {
          "name": "Engine::toggle_console_overlay",
          "line": 122,
          "doc": "",
          "span": 7
        },
        {
          "name": "Engine::stop_weapon_loop_sounds",
          "line": 129,
          "doc": "",
          "span": 20
        },
        {
          "name": "Engine::update_weapon_loop_sounds",
          "line": 149,
          "doc": "",
          "span": 60
        },
        {
          "name": "ensure_sound_loaded",
          "line": 209,
          "doc": "",
          "span": 12
        },
        {
          "name": "Engine::play_ui_sound",
          "line": 221,
          "doc": "",
          "span": 14
        },
        {
          "name": "Engine::load_original_ui_resources",
          "line": 235,
          "doc": "",
          "span": 78
        },
        {
          "name": "Engine::update_buy_preview_texture",
          "line": 313,
          "doc": "",
          "span": 20
        },
        {
          "name": "Engine::toggle_buy_menu",
          "line": 333,
          "doc": "",
          "span": 18
        },
        {
          "name": "Engine::buy_menu_move",
          "line": 351,
          "doc": "",
          "span": 16
        },
        {
          "name": "Engine::can_buy_now",
          "line": 367,
          "doc": "",
          "span": 20
        },
        {
          "name": "Engine::buy_menu_select_number",
          "line": 387,
          "doc": "",
          "span": 121
        },
        {
          "name": "Engine::buy_menu_confirm",
          "line": 508,
          "doc": "",
          "span": 20
        },
        {
          "name": "Engine::toggle_team_menu",
          "line": 528,
          "doc": "",
          "span": 10
        },
        {
          "name": "Engine::team_menu_move",
          "line": 538,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::team_menu_select",
          "line": 543,
          "doc": "",
          "span": 66
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_combat.cpp",
      "module": "engine/runtime",
      "lines": 1227,
      "ext": ".cpp",
      "symbol_count": 23,
      "symbols": [
        {
          "name": "Engine::toggle_flashlight",
          "line": 30,
          "doc": "",
          "span": 14
        },
        {
          "name": "Engine::select_weapon",
          "line": 44,
          "doc": "",
          "span": 18
        },
        {
          "name": "Engine::select_weapon_slot",
          "line": 62,
          "doc": "",
          "span": 17
        },
        {
          "name": "Engine::cycle_weapon",
          "line": 79,
          "doc": "",
          "span": 15
        },
        {
          "name": "Engine::drop_active_weapon",
          "line": 94,
          "doc": "",
          "span": 36
        },
        {
          "name": "Engine::switch_last_weapon",
          "line": 130,
          "doc": "",
          "span": 12
        },
        {
          "name": "Engine::reset_cs_round_spawn",
          "line": 142,
          "doc": "",
          "span": 69
        },
        {
          "name": "Engine::clear_kill_feed",
          "line": 211,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::push_kill_feed_entry",
          "line": 216,
          "doc": "",
          "span": 31
        },
        {
          "name": "Engine::tick_kill_feed",
          "line": 247,
          "doc": "",
          "span": 19
        },
        {
          "name": "Engine::apply_cs_match_events",
          "line": 266,
          "doc": "",
          "span": 127
        },
        {
          "name": "Engine::spawn_impact_sparks",
          "line": 393,
          "doc": "",
          "span": 35
        },
        {
          "name": "Engine::spawn_debris_chunks",
          "line": 428,
          "doc": "",
          "span": 33
        },
        {
          "name": "Engine::spawn_bullet_decal",
          "line": 461,
          "doc": "",
          "span": 50
        },
        {
          "name": "Engine::spawn_explosion_fx",
          "line": 511,
          "doc": "",
          "span": 17
        },
        {
          "name": "Engine::detonate_explosion",
          "line": 528,
          "doc": "",
          "span": 86
        },
        {
          "name": "Engine::step_projectiles",
          "line": 614,
          "doc": "",
          "span": 155
        },
        {
          "name": "Engine::step_sparks_and_decals",
          "line": 769,
          "doc": "",
          "span": 259
        },
        {
          "name": "Engine::trigger_screen_flash",
          "line": 1028,
          "doc": "",
          "span": 7
        },
        {
          "name": "Engine::apply_damage",
          "line": 1035,
          "doc": "",
          "span": 41
        },
        {
          "name": "Engine::active_net_weapon_id",
          "line": 1076,
          "doc": "",
          "span": 26
        },
        {
          "name": "Engine::apply_cs_damage",
          "line": 1102,
          "doc": "",
          "span": 39
        },
        {
          "name": "Engine::respawn_player",
          "line": 1141,
          "doc": "",
          "span": 87
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_commands.cpp",
      "module": "engine/runtime",
      "lines": 1117,
      "ext": ".cpp",
      "symbol_count": 6,
      "symbols": [
        {
          "name": "Engine::register_default_cvars_and_commands",
          "line": 31,
          "doc": "",
          "span": 1054
        },
        {
          "name": "Engine::execute_command",
          "line": 1085,
          "doc": "",
          "span": 4
        },
        {
          "name": "Engine::console_append_char",
          "line": 1089,
          "doc": "",
          "span": 7
        },
        {
          "name": "Engine::console_backspace",
          "line": 1096,
          "doc": "",
          "span": 6
        },
        {
          "name": "Engine::console_submit_input",
          "line": 1102,
          "doc": "",
          "span": 10
        },
        {
          "name": "Engine::console_clear_input",
          "line": 1112,
          "doc": "",
          "span": 6
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_ffi.cpp",
      "module": "engine/runtime",
      "lines": 287,
      "ext": ".cpp",
      "symbol_count": 13,
      "symbols": [
        {
          "name": "clear_err",
          "line": 24,
          "doc": "",
          "span": 6
        },
        {
          "name": "write_err",
          "line": 30,
          "doc": "",
          "span": 11
        },
        {
          "name": "copy_cstr",
          "line": 41,
          "doc": "",
          "span": 11
        },
        {
          "name": "ascii_iequals",
          "line": 52,
          "doc": "",
          "span": 14
        },
        {
          "name": "path_from_utf8",
          "line": 66,
          "doc": "",
          "span": 9
        },
        {
          "name": "count_bsp_maps_in_mod",
          "line": 75,
          "doc": "",
          "span": 11
        },
        {
          "name": "ascii_iequals",
          "line": 86,
          "doc": "",
          "span": 18
        },
        {
          "name": "ascii_iequals",
          "line": 104,
          "doc": "",
          "span": 12
        },
        {
          "name": "gsr_ffi_version",
          "line": 116,
          "doc": "",
          "span": 8
        },
        {
          "name": "gsr_ffi_default_launch_options",
          "line": 124,
          "doc": "",
          "span": 20
        },
        {
          "name": "gsr_ffi_probe_mod",
          "line": 144,
          "doc": "",
          "span": 31
        },
        {
          "name": "gsr_ffi_run_headless_smoke",
          "line": 175,
          "doc": "",
          "span": 38
        },
        {
          "name": "gsr_ffi_launch_desktop",
          "line": 213,
          "doc": "",
          "span": 75
        }
      ],
      "deps": [
        "engine/formats",
        "engine/net",
        "engine/rhi",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_frame.cpp",
      "module": "engine/runtime",
      "lines": 2381,
      "ext": ".cpp",
      "symbol_count": 11,
      "symbols": [
        {
          "name": "Engine::step_player",
          "line": 30,
          "doc": "",
          "span": 1228
        },
        {
          "name": "Engine::render_frame",
          "line": 1258,
          "doc": "",
          "span": 15
        },
        {
          "name": "std::abs",
          "line": 1273,
          "doc": "",
          "span": 676
        },
        {
          "name": "Engine::set_ai_debug_studio_open",
          "line": 1949,
          "doc": "",
          "span": 18
        },
        {
          "name": "Engine::toggle_ai_debug_studio",
          "line": 1967,
          "doc": "",
          "span": 4
        },
        {
          "name": "Engine::ai_debug_studio_cycle_bot",
          "line": 1971,
          "doc": "",
          "span": 9
        },
        {
          "name": "Engine::ai_debug_studio_cycle_cam",
          "line": 1980,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::handle_ai_debug_studio_hover",
          "line": 1985,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::handle_ai_debug_studio_click",
          "line": 1990,
          "doc": "",
          "span": 113
        },
        {
          "name": "Engine::update_ai_debug_studio_camera",
          "line": 2103,
          "doc": "",
          "span": 62
        },
        {
          "name": "Engine::sync_ai_debug_studio_state",
          "line": 2165,
          "doc": "",
          "span": 217
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_internal.hpp",
      "module": "engine/runtime",
      "lines": 246,
      "ext": ".hpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "read_host_file",
          "line": 22,
          "doc": "",
          "span": 17
        },
        {
          "name": "normalize_rel_key",
          "line": 39,
          "doc": "",
          "span": 7
        },
        {
          "name": "scan_wads_in_directory",
          "line": 46,
          "doc": "",
          "span": 40
        },
        {
          "name": "load_asset_bytes",
          "line": 86,
          "doc": "",
          "span": 22
        },
        {
          "name": "generate_procedural_desert_skybox",
          "line": 108,
          "doc": "Generates a crisp procedural 6-sided Black Mesa canyon/desert skybox when no external TGA exists.",
          "span": 86
        },
        {
          "name": "generate_glow_sprite_texture",
          "line": 194,
          "doc": "",
          "span": 24
        },
        {
          "name": "normalize_sound_clip_path",
          "line": 218,
          "doc": "",
          "span": 16
        },
        {
          "name": "cs_weapon_buy_category",
          "line": 234,
          "doc": "",
          "span": 13
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_net_diag.cpp",
      "module": "engine/runtime",
      "lines": 1538,
      "ext": ".cpp",
      "symbol_count": 38,
      "symbols": [
        {
          "name": "Engine::push_local_voice_pcm",
          "line": 32,
          "doc": "",
          "span": 9
        },
        {
          "name": "Engine::host_lan_server",
          "line": 41,
          "doc": "",
          "span": 90
        },
        {
          "name": "is_numeric_ipv4_host",
          "line": 131,
          "doc": "",
          "span": 12
        },
        {
          "name": "Engine::poll_async_dns_connect",
          "line": 143,
          "doc": "",
          "span": 47
        },
        {
          "name": "Engine::connect_to_server",
          "line": 190,
          "doc": "",
          "span": 9
        },
        {
          "name": "std::thread",
          "line": 199,
          "doc": "",
          "span": 39
        },
        {
          "name": "Engine::disconnect_multiplayer",
          "line": 238,
          "doc": "",
          "span": 22
        },
        {
          "name": "Engine::discover_installed_mods",
          "line": 260,
          "doc": "",
          "span": 113
        },
        {
          "name": "std::sort",
          "line": 373,
          "doc": "",
          "span": 9
        },
        {
          "name": "Engine::cycle_spectator_cam_mode",
          "line": 382,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::cycle_spectator_target",
          "line": 387,
          "doc": "",
          "span": 21
        },
        {
          "name": "Engine::discover_steam_halflife_root",
          "line": 408,
          "doc": "",
          "span": 60
        },
        {
          "name": "Engine::active_backend_display_name",
          "line": 468,
          "doc": "",
          "span": 9
        },
        {
          "name": "Engine::format_system_diagnostics",
          "line": 477,
          "doc": "",
          "span": 33
        },
        {
          "name": "Engine::capture_bug_report",
          "line": 510,
          "doc": "",
          "span": 29
        },
        {
          "name": "Engine::build_github_bug_url",
          "line": 539,
          "doc": "",
          "span": 60
        },
        {
          "name": "Engine::is_hl1_campaign_map",
          "line": 599,
          "doc": "",
          "span": 19
        },
        {
          "name": "Engine::send_chat_message",
          "line": 618,
          "doc": "",
          "span": 10
        },
        {
          "name": "Engine::open_chat_input",
          "line": 628,
          "doc": "",
          "span": 6
        },
        {
          "name": "Engine::chat_input_append_char",
          "line": 634,
          "doc": "",
          "span": 7
        },
        {
          "name": "Engine::chat_input_backspace",
          "line": 641,
          "doc": "",
          "span": 6
        },
        {
          "name": "Engine::chat_input_submit",
          "line": 647,
          "doc": "",
          "span": 11
        },
        {
          "name": "Engine::chat_input_cancel",
          "line": 658,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::start_lan_scan",
          "line": 663,
          "doc": "",
          "span": 4
        },
        {
          "name": "Engine::scan_internet_servers",
          "line": 667,
          "doc": "",
          "span": 15
        },
        {
          "name": "Engine::probe_server_addresses",
          "line": 682,
          "doc": "",
          "span": 4
        },
        {
          "name": "Engine::load_multiplayer_stores",
          "line": 686,
          "doc": "",
          "span": 15
        },
        {
          "name": "Engine::save_multiplayer_stores",
          "line": 701,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::generate_active_invite_code",
          "line": 706,
          "doc": "",
          "span": 19
        },
        {
          "name": "Engine::join_by_invite_code",
          "line": 725,
          "doc": "",
          "span": 9
        },
        {
          "name": "Engine::multiplayer_status_summary",
          "line": 734,
          "doc": "",
          "span": 16
        },
        {
          "name": "Engine::resolve_remote_player_model_candidates",
          "line": 750,
          "doc": "",
          "span": 62
        },
        {
          "name": "Engine::ensure_remote_player_model_loaded",
          "line": 812,
          "doc": "",
          "span": 45
        },
        {
          "name": "Engine::get_or_load_world_mdl",
          "line": 857,
          "doc": "",
          "span": 51
        },
        {
          "name": "Engine::rebuild_dynamic_entity_texture_atlas",
          "line": 908,
          "doc": "",
          "span": 21
        },
        {
          "name": "Engine::update_remote_player_meshes",
          "line": 929,
          "doc": "",
          "span": 512
        },
        {
          "name": "std::sort",
          "line": 1441,
          "doc": "",
          "span": 41
        },
        {
          "name": "Engine::drain_net_client_events",
          "line": 1482,
          "doc": "",
          "span": 57
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_world_load.cpp",
      "module": "engine/runtime",
      "lines": 1813,
      "ext": ".cpp",
      "symbol_count": 15,
      "symbols": [
        {
          "name": "Engine::load_bundled_testchamber",
          "line": 30,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::set_game_folder",
          "line": 35,
          "doc": "",
          "span": 64
        },
        {
          "name": "std::sort",
          "line": 99,
          "doc": "",
          "span": 14
        },
        {
          "name": "Engine::start_new_game",
          "line": 113,
          "doc": "",
          "span": 17
        },
        {
          "name": "Engine::start_hazard_course",
          "line": 130,
          "doc": "",
          "span": 10
        },
        {
          "name": "Engine::load_bsp_file",
          "line": 140,
          "doc": "",
          "span": 22
        },
        {
          "name": "Engine::load_and_upload_skybox",
          "line": 162,
          "doc": "",
          "span": 45
        },
        {
          "name": "Engine::load_and_upload_sprites",
          "line": 207,
          "doc": "",
          "span": 111
        },
        {
          "name": "Engine::load_bsp_memory",
          "line": 318,
          "doc": "",
          "span": 960
        },
        {
          "name": "Engine::update_pvs_if_needed",
          "line": 1278,
          "doc": "",
          "span": 67
        },
        {
          "name": "Engine::update_animated_studios",
          "line": 1345,
          "doc": "",
          "span": 156
        },
        {
          "name": "Engine::refresh_mod_from_assets",
          "line": 1501,
          "doc": "",
          "span": 118
        },
        {
          "name": "Engine::read_registered_asset",
          "line": 1619,
          "doc": "",
          "span": 20
        },
        {
          "name": "Engine::read_ui_asset_bytes",
          "line": 1639,
          "doc": "",
          "span": 87
        },
        {
          "name": "Engine::unload_world",
          "line": 1726,
          "doc": "",
          "span": 88
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/ui/include/gsr/ui/ai_debug_studio.hpp",
      "module": "engine/ui",
      "lines": 152,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core",
        "engine/ui"
      ]
    },
    {
      "path": "engine/ui/include/gsr/ui/hud_renderer.hpp",
      "module": "engine/ui",
      "lines": 444,
      "ext": ".hpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "operator",
          "line": 421,
          "doc": "",
          "span": 24
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats"
      ]
    },
    {
      "path": "engine/ui/include/gsr/ui/multiplayer_dialogs.hpp",
      "module": "engine/ui",
      "lines": 284,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core",
        "engine/net",
        "engine/ui"
      ]
    },
    {
      "path": "engine/ui/src/ai_debug_studio.cpp",
      "module": "engine/ui",
      "lines": 541,
      "ext": ".cpp",
      "symbol_count": 3,
      "symbols": [
        {
          "name": "contains",
          "line": 18,
          "doc": "",
          "span": 40
        },
        {
          "name": "compute_layout",
          "line": 58,
          "doc": "",
          "span": 183
        },
        {
          "name": "draw_ai_debug_studio",
          "line": 241,
          "doc": "",
          "span": 301
        }
      ],
      "deps": [
        "engine/ui"
      ]
    },
    {
      "path": "engine/ui/src/hud_menus.cpp",
      "module": "engine/ui",
      "lines": 940,
      "ext": ".cpp",
      "symbol_count": 9,
      "symbols": [
        {
          "name": "compute_menu_layout",
          "line": 29,
          "doc": "",
          "span": 48
        },
        {
          "name": "HudRenderer::draw_main_menu",
          "line": 77,
          "doc": "",
          "span": 148
        },
        {
          "name": "HudRenderer::hit_test_main_menu",
          "line": 225,
          "doc": "",
          "span": 10
        },
        {
          "name": "HudRenderer::draw_console_overlay",
          "line": 235,
          "doc": "",
          "span": 83
        },
        {
          "name": "contains",
          "line": 318,
          "doc": "",
          "span": 53
        },
        {
          "name": "compute_launcher_layout",
          "line": 371,
          "doc": "",
          "span": 157
        },
        {
          "name": "clip_text_to_width",
          "line": 528,
          "doc": "",
          "span": 11
        },
        {
          "name": "HudRenderer::draw_launcher",
          "line": 539,
          "doc": "",
          "span": 342
        },
        {
          "name": "HudRenderer::hit_test_launcher",
          "line": 881,
          "doc": "",
          "span": 60
        }
      ],
      "deps": [
        "engine/ui"
      ]
    },
    {
      "path": "engine/ui/src/hud_renderer.cpp",
      "module": "engine/ui",
      "lines": 2022,
      "ext": ".cpp",
      "symbol_count": 25,
      "symbols": [
        {
          "name": "ascii_to_cell",
          "line": 99,
          "doc": "",
          "span": 8
        },
        {
          "name": "parse_hud_txt",
          "line": 107,
          "doc": "",
          "span": 38
        },
        {
          "name": "resolve_death_notice_weapon",
          "line": 145,
          "doc": "",
          "span": 115
        },
        {
          "name": "sort_scoreboard_entries",
          "line": 260,
          "doc": "",
          "span": 1
        },
        {
          "name": "std::stable_sort",
          "line": 261,
          "doc": "",
          "span": 8
        },
        {
          "name": "HudRenderer::set_hud_sprite_entries",
          "line": 269,
          "doc": "",
          "span": 22
        },
        {
          "name": "HudRenderer::find_hud_sprite",
          "line": 291,
          "doc": "",
          "span": 19
        },
        {
          "name": "HudRenderer::build_bitmap_font_atlas",
          "line": 310,
          "doc": "",
          "span": 99
        },
        {
          "name": "HudRenderer::begin_frame",
          "line": 409,
          "doc": "",
          "span": 56
        },
        {
          "name": "HudRenderer::draw_rect",
          "line": 465,
          "doc": "",
          "span": 16
        },
        {
          "name": "HudRenderer::draw_text",
          "line": 481,
          "doc": "",
          "span": 40
        },
        {
          "name": "HudRenderer::draw_vgui_window",
          "line": 521,
          "doc": "",
          "span": 23
        },
        {
          "name": "HudRenderer::draw_vgui_panel",
          "line": 544,
          "doc": "",
          "span": 12
        },
        {
          "name": "HudRenderer::draw_vgui_button",
          "line": 556,
          "doc": "",
          "span": 29
        },
        {
          "name": "HudRenderer::draw_hud_sprite",
          "line": 585,
          "doc": "",
          "span": 17
        },
        {
          "name": "HudRenderer::draw_hud_number",
          "line": 602,
          "doc": "",
          "span": 29
        },
        {
          "name": "HudRenderer::draw_crosshair",
          "line": 631,
          "doc": "",
          "span": 15
        },
        {
          "name": "HudRenderer::draw_cs_radar",
          "line": 646,
          "doc": "",
          "span": 81
        },
        {
          "name": "HudRenderer::draw_cs_objective_icons",
          "line": 727,
          "doc": "",
          "span": 63
        },
        {
          "name": "HudRenderer::draw_action_progress_bar",
          "line": 790,
          "doc": "",
          "span": 38
        },
        {
          "name": "HudRenderer::draw_voice_indicators",
          "line": 828,
          "doc": "",
          "span": 50
        },
        {
          "name": "HudRenderer::draw_cs_buy_menu_vgui",
          "line": 878,
          "doc": "",
          "span": 79
        },
        {
          "name": "HudRenderer::draw_cs_team_menu_vgui",
          "line": 957,
          "doc": "",
          "span": 25
        },
        {
          "name": "HudRenderer::draw_scoreboard_vgui",
          "line": 982,
          "doc": "",
          "span": 133
        },
        {
          "name": "HudRenderer::draw_goldsrc_hud",
          "line": 1115,
          "doc": "",
          "span": 908
        }
      ],
      "deps": [
        "engine/ui"
      ]
    },
    {
      "path": "engine/ui/src/multiplayer_dialogs.cpp",
      "module": "engine/ui",
      "lines": 1124,
      "ext": ".cpp",
      "symbol_count": 25,
      "symbols": [
        {
          "name": "contains",
          "line": 18,
          "doc": "",
          "span": 5
        },
        {
          "name": "compute_ui_scale",
          "line": 23,
          "doc": "",
          "span": 5
        },
        {
          "name": "contains_ci",
          "line": 28,
          "doc": "",
          "span": 7
        },
        {
          "name": "std::tolower",
          "line": 35,
          "doc": "",
          "span": 10
        },
        {
          "name": "truncate_str",
          "line": 45,
          "doc": "",
          "span": 10
        },
        {
          "name": "draw_close_x",
          "line": 55,
          "doc": "=============================================================================",
          "span": 4
        },
        {
          "name": "draw_vgui_tab",
          "line": 59,
          "doc": "",
          "span": 17
        },
        {
          "name": "draw_vgui_checkbox",
          "line": 76,
          "doc": "",
          "span": 13
        },
        {
          "name": "draw_vgui_radio",
          "line": 89,
          "doc": "",
          "span": 13
        },
        {
          "name": "draw_vgui_textbox",
          "line": 102,
          "doc": "",
          "span": 63
        },
        {
          "name": "compute_create_server_layout",
          "line": 165,
          "doc": "",
          "span": 78
        },
        {
          "name": "draw_stepper_val",
          "line": 243,
          "doc": "",
          "span": 12
        },
        {
          "name": "draw_create_server_dialog",
          "line": 255,
          "doc": "",
          "span": 136
        },
        {
          "name": "hit_test_create_server_dialog",
          "line": 391,
          "doc": "",
          "span": 83
        },
        {
          "name": "filter_and_sort_server_rows",
          "line": 474,
          "doc": "=============================================================================",
          "span": 73
        },
        {
          "name": "compute_server_browser_layout",
          "line": 547,
          "doc": "",
          "span": 69
        },
        {
          "name": "draw_server_browser_dialog",
          "line": 616,
          "doc": "",
          "span": 177
        },
        {
          "name": "hit_test_server_browser_dialog",
          "line": 793,
          "doc": "",
          "span": 86
        },
        {
          "name": "compute_friends_layout",
          "line": 879,
          "doc": "",
          "span": 38
        },
        {
          "name": "presence_label",
          "line": 917,
          "doc": "",
          "span": 13
        },
        {
          "name": "draw_friends_dialog",
          "line": 930,
          "doc": "",
          "span": 106
        },
        {
          "name": "hit_test_friends_dialog",
          "line": 1036,
          "doc": "",
          "span": 49
        },
        {
          "name": "compute_toast_rects",
          "line": 1085,
          "doc": "",
          "span": 13
        },
        {
          "name": "draw_invite_toast",
          "line": 1098,
          "doc": "",
          "span": 15
        },
        {
          "name": "hit_test_invite_toast",
          "line": 1113,
          "doc": "",
          "span": 12
        }
      ],
      "deps": [
        "engine/ui"
      ]
    },
    {
      "path": "engine/world/include/gsr/world/cs_match.hpp",
      "module": "engine/world",
      "lines": 830,
      "ext": ".hpp",
      "symbol_count": 11,
      "symbols": [
        {
          "name": "bot_tactical_intent_name",
          "line": 43,
          "doc": "",
          "span": 352
        },
        {
          "name": "clear",
          "line": 395,
          "doc": "",
          "span": 138
        },
        {
          "name": "nav_node_count",
          "line": 533,
          "doc": "",
          "span": 4
        },
        {
          "name": "ai_squad",
          "line": 537,
          "doc": "",
          "span": 3
        },
        {
          "name": "set_dm_pickups",
          "line": 540,
          "doc": "",
          "span": 5
        },
        {
          "name": "trigger_dm_crossfire_siren",
          "line": 545,
          "doc": "",
          "span": 17
        },
        {
          "name": "set_player_match_stats",
          "line": 562,
          "doc": "",
          "span": 32
        },
        {
          "name": "set_deathmatch_mode",
          "line": 594,
          "doc": "",
          "span": 8
        },
        {
          "name": "set_bounty_coalition_enabled",
          "line": 602,
          "doc": "",
          "span": 8
        },
        {
          "name": "is_bounty_coalition_active",
          "line": 610,
          "doc": "",
          "span": 74
        },
        {
          "name": "teleport_bot",
          "line": 684,
          "doc": "",
          "span": 147
        }
      ],
      "deps": [
        "engine/ai",
        "engine/core",
        "engine/formats",
        "engine/physics",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/include/gsr/world/mod_weapons.hpp",
      "module": "engine/world",
      "lines": 296,
      "ext": ".hpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "slot_state",
          "line": 158,
          "doc": "",
          "span": 139
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/world/include/gsr/world/weapons.hpp",
      "module": "engine/world",
      "lines": 197,
      "ext": ".hpp",
      "symbol_count": 3,
      "symbols": [
        {
          "name": "has_active_weapon",
          "line": 111,
          "doc": "",
          "span": 9
        },
        {
          "name": "set_slot_state",
          "line": 120,
          "doc": "",
          "span": 38
        },
        {
          "name": "slot",
          "line": 158,
          "doc": "",
          "span": 40
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats"
      ]
    },
    {
      "path": "engine/world/include/gsr/world/world_simulation.hpp",
      "module": "engine/world",
      "lines": 675,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/physics",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/cs_match.cpp",
      "module": "engine/world",
      "lines": 1931,
      "ext": ".cpp",
      "symbol_count": 39,
      "symbols": [
        {
          "name": "CsMatchSystem::build_nav_graph",
          "line": 25,
          "doc": "============================================================================",
          "span": 360
        },
        {
          "name": "CsMatchSystem::find_nav_path",
          "line": 385,
          "doc": "",
          "span": 116
        },
        {
          "name": "CsMatchSystem::execute_bot_repath",
          "line": 501,
          "doc": "",
          "span": 23
        },
        {
          "name": "CsMatchSystem::assign_bot_goal",
          "line": 524,
          "doc": "",
          "span": 22
        },
        {
          "name": "CsMatchSystem::emit_ai_sound",
          "line": 546,
          "doc": "",
          "span": 47
        },
        {
          "name": "CsMatchSystem::alert_sound",
          "line": 593,
          "doc": "",
          "span": 24
        },
        {
          "name": "CsMatchSystem::try_play_radio",
          "line": 617,
          "doc": "",
          "span": 12
        },
        {
          "name": "CsMatchSystem::weapon_stats_for",
          "line": 629,
          "doc": "",
          "span": 78
        },
        {
          "name": "CsMatchSystem::set_bot_difficulty",
          "line": 707,
          "doc": "",
          "span": 12
        },
        {
          "name": "CsMatchSystem::set_bot_aggression",
          "line": 719,
          "doc": "",
          "span": 11
        },
        {
          "name": "CsMatchSystem::set_bot_teamwork",
          "line": 730,
          "doc": "",
          "span": 11
        },
        {
          "name": "CsMatchSystem::set_bot_confidence_override",
          "line": 741,
          "doc": "",
          "span": 15
        },
        {
          "name": "CsMatchSystem::dm_weapon_classname",
          "line": 756,
          "doc": "",
          "span": 18
        },
        {
          "name": "CsMatchSystem::dm_weapon_id_from_classname",
          "line": 774,
          "doc": "",
          "span": 15
        },
        {
          "name": "CsMatchSystem::dm_weapon_tier_score",
          "line": 789,
          "doc": "",
          "span": 18
        },
        {
          "name": "CsMatchSystem::switch_bot_dm_weapon",
          "line": 807,
          "doc": "",
          "span": 23
        },
        {
          "name": "CsMatchSystem::select_best_dm_weapon",
          "line": 830,
          "doc": "",
          "span": 52
        },
        {
          "name": "CsMatchSystem::bot_needs_dm_pickup",
          "line": 882,
          "doc": "",
          "span": 45
        },
        {
          "name": "CsMatchSystem::apply_dm_pickup_to_bot",
          "line": 927,
          "doc": "",
          "span": 74
        },
        {
          "name": "CsMatchSystem::score_dm_pickup_for_bot",
          "line": 1001,
          "doc": "",
          "span": 54
        },
        {
          "name": "CsMatchSystem::select_best_dm_pickup_index",
          "line": 1055,
          "doc": "",
          "span": 17
        },
        {
          "name": "CsMatchSystem::set_custom_bot_names",
          "line": 1072,
          "doc": "",
          "span": 27
        },
        {
          "name": "CsMatchSystem::disarm_bot_satchels",
          "line": 1099,
          "doc": "",
          "span": 11
        },
        {
          "name": "CsMatchSystem::resolve_bot_sound",
          "line": 1110,
          "doc": "",
          "span": 24
        },
        {
          "name": "CsMatchSystem::pick_dm_spawn",
          "line": 1134,
          "doc": "",
          "span": 30
        },
        {
          "name": "CsMatchSystem::pick_spawn_for_team",
          "line": 1164,
          "doc": "",
          "span": 19
        },
        {
          "name": "CsMatchSystem::equip_bot_for_round",
          "line": 1183,
          "doc": "",
          "span": 94
        },
        {
          "name": "CsMatchSystem::add_bot",
          "line": 1277,
          "doc": "",
          "span": 76
        },
        {
          "name": "CsMatchSystem::set_bot_quota",
          "line": 1353,
          "doc": "",
          "span": 25
        },
        {
          "name": "CsMatchSystem::kick_bots",
          "line": 1378,
          "doc": "",
          "span": 46
        },
        {
          "name": "CsMatchSystem::kill_all_bots",
          "line": 1424,
          "doc": "",
          "span": 177
        },
        {
          "name": "CsMatchSystem::pick_bot_goal",
          "line": 1601,
          "doc": "",
          "span": 50
        },
        {
          "name": "vec_dist_xy",
          "line": 1651,
          "doc": "",
          "span": 129
        },
        {
          "name": "CsMatchSystem::map_learning_stats",
          "line": 1780,
          "doc": "",
          "span": 17
        },
        {
          "name": "CsMatchSystem::sector_callouts",
          "line": 1797,
          "doc": "",
          "span": 19
        },
        {
          "name": "std::sort",
          "line": 1816,
          "doc": "",
          "span": 9
        },
        {
          "name": "CsMatchSystem::collect_bot_debug_edges",
          "line": 1825,
          "doc": "",
          "span": 40
        },
        {
          "name": "CsMatchSystem::collect_bot_brain_inspectors",
          "line": 1865,
          "doc": "",
          "span": 19
        },
        {
          "name": "CsMatchSystem::build_bot_debug_lines",
          "line": 1884,
          "doc": "",
          "span": 48
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/cs_match_bots.cpp",
      "module": "engine/world",
      "lines": 2060,
      "ext": ".cpp",
      "symbol_count": 15,
      "symbols": [
        {
          "name": "CsMatchSystem::drop_bot_gear",
          "line": 120,
          "doc": "",
          "span": 91
        },
        {
          "name": "vec_dist",
          "line": 211,
          "doc": "",
          "span": 611
        },
        {
          "name": "vec_dist",
          "line": 822,
          "doc": "",
          "span": 24
        },
        {
          "name": "vec_dist",
          "line": 846,
          "doc": "",
          "span": 462
        },
        {
          "name": "vec_dist",
          "line": 1308,
          "doc": "",
          "span": 143
        },
        {
          "name": "vec_dist_xy",
          "line": 1451,
          "doc": "",
          "span": 32
        },
        {
          "name": "vec_dist",
          "line": 1483,
          "doc": "",
          "span": 63
        },
        {
          "name": "std::abs",
          "line": 1546,
          "doc": "",
          "span": 37
        },
        {
          "name": "vec_dist_xy",
          "line": 1583,
          "doc": "",
          "span": 37
        },
        {
          "name": "vec_dist",
          "line": 1620,
          "doc": "",
          "span": 4
        },
        {
          "name": "vec_dist",
          "line": 1624,
          "doc": "",
          "span": 62
        },
        {
          "name": "std::abs",
          "line": 1686,
          "doc": "",
          "span": 83
        },
        {
          "name": "vec_dist_xy",
          "line": 1769,
          "doc": "",
          "span": 270
        },
        {
          "name": "CsMatchSystem::alive_ct_bots",
          "line": 2039,
          "doc": "",
          "span": 10
        },
        {
          "name": "CsMatchSystem::alive_t_bots",
          "line": 2049,
          "doc": "",
          "span": 12
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/cs_match_internal.hpp",
      "module": "engine/world",
      "lines": 387,
      "ext": ".hpp",
      "symbol_count": 22,
      "symbols": [
        {
          "name": "to_lower_ascii",
          "line": 77,
          "doc": "",
          "span": 9
        },
        {
          "name": "get_kv_str",
          "line": 86,
          "doc": "",
          "span": 8
        },
        {
          "name": "get_kv_float",
          "line": 94,
          "doc": "",
          "span": 17
        },
        {
          "name": "get_kv_int",
          "line": 111,
          "doc": "",
          "span": 16
        },
        {
          "name": "parse_vec3",
          "line": 127,
          "doc": "",
          "span": 13
        },
        {
          "name": "parse_entity_yaw_rad",
          "line": 140,
          "doc": "",
          "span": 10
        },
        {
          "name": "vec_add",
          "line": 150,
          "doc": "",
          "span": 4
        },
        {
          "name": "vec_scale",
          "line": 154,
          "doc": "",
          "span": 4
        },
        {
          "name": "vec_len_sq",
          "line": 158,
          "doc": "",
          "span": 4
        },
        {
          "name": "vec_len",
          "line": 162,
          "doc": "",
          "span": 4
        },
        {
          "name": "vec_dist",
          "line": 166,
          "doc": "",
          "span": 4
        },
        {
          "name": "vec_dist_xy",
          "line": 170,
          "doc": "",
          "span": 6
        },
        {
          "name": "point_in_aabb",
          "line": 176,
          "doc": "",
          "span": 6
        },
        {
          "name": "segment_intersects_sphere",
          "line": 182,
          "doc": "",
          "span": 46
        },
        {
          "name": "weapon_class_for",
          "line": 228,
          "doc": "",
          "span": 23
        },
        {
          "name": "trace_line",
          "line": 251,
          "doc": "",
          "span": 14
        },
        {
          "name": "trace_hull",
          "line": 265,
          "doc": "",
          "span": 14
        },
        {
          "name": "count_walls_between",
          "line": 279,
          "doc": "",
          "span": 37
        },
        {
          "name": "is_primary_classname",
          "line": 316,
          "doc": "",
          "span": 9
        },
        {
          "name": "is_pistol_classname",
          "line": 325,
          "doc": "",
          "span": 5
        },
        {
          "name": "has_line_of_sight",
          "line": 330,
          "doc": "",
          "span": 49
        },
        {
          "name": "pack_nav_grid_key",
          "line": 379,
          "doc": "",
          "span": 9
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/cs_match_objectives.cpp",
      "module": "engine/world",
      "lines": 1126,
      "ext": ".cpp",
      "symbol_count": 18,
      "symbols": [
        {
          "name": "CsMatchSystem::clear",
          "line": 25,
          "doc": "============================================================================",
          "span": 46
        },
        {
          "name": "CsMatchSystem::next_rand",
          "line": 71,
          "doc": "",
          "span": 9
        },
        {
          "name": "CsMatchSystem::rand_unit",
          "line": 80,
          "doc": "",
          "span": 4
        },
        {
          "name": "CsMatchSystem::rand_range",
          "line": 84,
          "doc": "",
          "span": 4
        },
        {
          "name": "CsMatchSystem::find_bot",
          "line": 88,
          "doc": "",
          "span": 9
        },
        {
          "name": "CsMatchSystem::find_bot",
          "line": 97,
          "doc": "",
          "span": 13
        },
        {
          "name": "CsMatchSystem::load_from_world",
          "line": 110,
          "doc": "============================================================================",
          "span": 4
        },
        {
          "name": "CsMatchSystem::load_from_bsp_entities",
          "line": 114,
          "doc": "",
          "span": 223
        },
        {
          "name": "CsMatchSystem::is_in_bomb_site",
          "line": 337,
          "doc": "",
          "span": 9
        },
        {
          "name": "CsMatchSystem::bomb_site_label",
          "line": 346,
          "doc": "",
          "span": 9
        },
        {
          "name": "CsMatchSystem::is_in_buyzone",
          "line": 355,
          "doc": "",
          "span": 32
        },
        {
          "name": "CsMatchSystem::is_in_rescue_zone",
          "line": 387,
          "doc": "",
          "span": 13
        },
        {
          "name": "CsMatchSystem::set_c4_timer_duration",
          "line": 400,
          "doc": "============================================================================",
          "span": 7
        },
        {
          "name": "CsMatchSystem::reset_bomb_state",
          "line": 407,
          "doc": "",
          "span": 6
        },
        {
          "name": "CsMatchSystem::detonate_c4",
          "line": 413,
          "doc": "",
          "span": 156
        },
        {
          "name": "CsMatchSystem::try_use_hostage",
          "line": 569,
          "doc": "============================================================================",
          "span": 126
        },
        {
          "name": "CsMatchSystem::damage_hostage",
          "line": 695,
          "doc": "",
          "span": 419
        },
        {
          "name": "CsMatchSystem::is_line_blocked_by_smoke",
          "line": 1114,
          "doc": "",
          "span": 13
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/mod_weapons.cpp",
      "module": "engine/world",
      "lines": 2400,
      "ext": ".cpp",
      "symbol_count": 44,
      "symbols": [
        {
          "name": "iequals_ascii",
          "line": 13,
          "doc": "",
          "span": 4
        },
        {
          "name": "std::tolower",
          "line": 17,
          "doc": "",
          "span": 7
        },
        {
          "name": "to_lower_ascii",
          "line": 24,
          "doc": "",
          "span": 10
        },
        {
          "name": "normalize_path",
          "line": 34,
          "doc": "",
          "span": 10
        },
        {
          "name": "basename_no_ext",
          "line": 44,
          "doc": "",
          "span": 12
        },
        {
          "name": "contains_any",
          "line": 56,
          "doc": "",
          "span": 9
        },
        {
          "name": "prettify_stem",
          "line": 65,
          "doc": "",
          "span": 20
        },
        {
          "name": "extract_v_mdl_stem",
          "line": 85,
          "doc": "",
          "span": 9
        },
        {
          "name": "extract_script_stem",
          "line": 94,
          "doc": "",
          "span": 227
        },
        {
          "name": "build_cstrike_weapon_catalog",
          "line": 321,
          "doc": "",
          "span": 1082
        },
        {
          "name": "ModArsenal::configure",
          "line": 1403,
          "doc": "=============================================================================",
          "span": 28
        },
        {
          "name": "ModArsenal::reset_loadout",
          "line": 1431,
          "doc": "",
          "span": 54
        },
        {
          "name": "ModArsenal::find_by_classname",
          "line": 1485,
          "doc": "",
          "span": 9
        },
        {
          "name": "ModArsenal::give_weapon",
          "line": 1494,
          "doc": "",
          "span": 60
        },
        {
          "name": "ModArsenal::select_by_index",
          "line": 1554,
          "doc": "",
          "span": 24
        },
        {
          "name": "ModArsenal::select_slot",
          "line": 1578,
          "doc": "",
          "span": 24
        },
        {
          "name": "ModArsenal::cycle_weapon",
          "line": 1602,
          "doc": "",
          "span": 16
        },
        {
          "name": "ModArsenal::select_last_weapon",
          "line": 1618,
          "doc": "",
          "span": 9
        },
        {
          "name": "ModArsenal::remove_weapon",
          "line": 1627,
          "doc": "",
          "span": 32
        },
        {
          "name": "ModArsenal::drop_active",
          "line": 1659,
          "doc": "",
          "span": 407
        },
        {
          "name": "ModArsenal::set_money",
          "line": 2066,
          "doc": "",
          "span": 4
        },
        {
          "name": "ModArsenal::add_money",
          "line": 2070,
          "doc": "",
          "span": 5
        },
        {
          "name": "ModArsenal::buy_weapon",
          "line": 2075,
          "doc": "",
          "span": 44
        },
        {
          "name": "ModArsenal::refill_all_ammo",
          "line": 2119,
          "doc": "",
          "span": 14
        },
        {
          "name": "ModArsenal::refill_slot_ammo",
          "line": 2133,
          "doc": "",
          "span": 15
        },
        {
          "name": "ModArsenal::buy_catalog",
          "line": 2148,
          "doc": "",
          "span": 11
        },
        {
          "name": "ModArsenal::active_def",
          "line": 2159,
          "doc": "",
          "span": 7
        },
        {
          "name": "ModArsenal::active_slot_state",
          "line": 2166,
          "doc": "",
          "span": 7
        },
        {
          "name": "ModArsenal::active_max_speed",
          "line": 2173,
          "doc": "",
          "span": 16
        },
        {
          "name": "ModArsenal::zoom_fov",
          "line": 2189,
          "doc": "",
          "span": 14
        },
        {
          "name": "ModArsenal::is_silenced",
          "line": 2203,
          "doc": "",
          "span": 4
        },
        {
          "name": "ModArsenal::is_burst_mode",
          "line": 2207,
          "doc": "",
          "span": 4
        },
        {
          "name": "ModArsenal::owned_weapons",
          "line": 2211,
          "doc": "",
          "span": 18
        },
        {
          "name": "CsRoundManager::configure",
          "line": 2229,
          "doc": "",
          "span": 9
        },
        {
          "name": "CsRoundManager::set_freeze_time",
          "line": 2238,
          "doc": "",
          "span": 6
        },
        {
          "name": "CsRoundManager::set_round_time",
          "line": 2244,
          "doc": "",
          "span": 6
        },
        {
          "name": "CsRoundManager::set_c4_timer",
          "line": 2250,
          "doc": "",
          "span": 6
        },
        {
          "name": "CsRoundManager::reset",
          "line": 2256,
          "doc": "",
          "span": 13
        },
        {
          "name": "CsRoundManager::end_round",
          "line": 2269,
          "doc": "",
          "span": 31
        },
        {
          "name": "CsRoundManager::start_next_round",
          "line": 2300,
          "doc": "",
          "span": 12
        },
        {
          "name": "CsRoundManager::step",
          "line": 2312,
          "doc": "",
          "span": 61
        },
        {
          "name": "CsRoundManager::plant_bomb",
          "line": 2373,
          "doc": "",
          "span": 11
        },
        {
          "name": "CsRoundManager::defuse_bomb",
          "line": 2384,
          "doc": "",
          "span": 8
        },
        {
          "name": "CsRoundManager::force_round_end",
          "line": 2392,
          "doc": "",
          "span": 9
        }
      ],
      "deps": [
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/weapons.cpp",
      "module": "engine/world",
      "lines": 881,
      "ext": ".cpp",
      "symbol_count": 14,
      "symbols": [
        {
          "name": "weapon_spec",
          "line": 102,
          "doc": "",
          "span": 5
        },
        {
          "name": "build_procedural_viewmodel",
          "line": 107,
          "doc": "",
          "span": 89
        },
        {
          "name": "WeaponArsenal::reset_default_loadout",
          "line": 196,
          "doc": "",
          "span": 32
        },
        {
          "name": "WeaponArsenal::reset_empty_loadout",
          "line": 228,
          "doc": "",
          "span": 31
        },
        {
          "name": "WeaponArsenal::has_any_weapon",
          "line": 259,
          "doc": "",
          "span": 7
        },
        {
          "name": "WeaponArsenal::reset_deathmatch_loadout",
          "line": 266,
          "doc": "",
          "span": 37
        },
        {
          "name": "WeaponArsenal::select_weapon",
          "line": 303,
          "doc": "",
          "span": 30
        },
        {
          "name": "WeaponArsenal::cancel_active_actions",
          "line": 333,
          "doc": "",
          "span": 14
        },
        {
          "name": "WeaponArsenal::select_slot",
          "line": 347,
          "doc": "",
          "span": 9
        },
        {
          "name": "std::sort",
          "line": 356,
          "doc": "",
          "span": 15
        },
        {
          "name": "WeaponArsenal::cycle_weapon",
          "line": 371,
          "doc": "",
          "span": 12
        },
        {
          "name": "WeaponArsenal::give_weapon",
          "line": 383,
          "doc": "",
          "span": 34
        },
        {
          "name": "WeaponArsenal::give_ammo",
          "line": 417,
          "doc": "",
          "span": 9
        },
        {
          "name": "WeaponArsenal::give_mp5_grenades",
          "line": 426,
          "doc": "",
          "span": 456
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/world_sim_internal.hpp",
      "module": "engine/world",
      "lines": 25,
      "ext": ".hpp",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "to_lower",
          "line": 11,
          "doc": "",
          "span": 8
        },
        {
          "name": "aabb_overlaps",
          "line": 19,
          "doc": "",
          "span": 7
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/world/src/world_sim_load.cpp",
      "module": "engine/world",
      "lines": 1521,
      "ext": ".cpp",
      "symbol_count": 16,
      "symbols": [
        {
          "name": "get_kv_float",
          "line": 19,
          "doc": "",
          "span": 10
        },
        {
          "name": "get_kv_str",
          "line": 29,
          "doc": "",
          "span": 5
        },
        {
          "name": "parse_vec3",
          "line": 34,
          "doc": "",
          "span": 5
        },
        {
          "name": "movedir_from_angle",
          "line": 39,
          "doc": "",
          "span": 7
        },
        {
          "name": "strip_leading_bang",
          "line": 46,
          "doc": "",
          "span": 7
        },
        {
          "name": "rot_axis_from_spawnflags",
          "line": 53,
          "doc": "",
          "span": 6
        },
        {
          "name": "parse_movedir_from_kv",
          "line": 59,
          "doc": "",
          "span": 19
        },
        {
          "name": "parse_rendercolor",
          "line": 78,
          "doc": "",
          "span": 9
        },
        {
          "name": "try_map_pickup_classname",
          "line": 87,
          "doc": "",
          "span": 33
        },
        {
          "name": "WorldSimulation::clear",
          "line": 120,
          "doc": "",
          "span": 48
        },
        {
          "name": "WorldSimulation::load_from_world",
          "line": 168,
          "doc": "",
          "span": 982
        },
        {
          "name": "std::abs",
          "line": 1150,
          "doc": "",
          "span": 162
        },
        {
          "name": "to_lower",
          "line": 1312,
          "doc": "",
          "span": 53
        },
        {
          "name": "WorldSimulation::ground_entities",
          "line": 1365,
          "doc": "",
          "span": 31
        },
        {
          "name": "WorldSimulation::bind_pickup_mesh",
          "line": 1396,
          "doc": "",
          "span": 20
        },
        {
          "name": "WorldSimulation::apply_landmark_transition",
          "line": 1416,
          "doc": "",
          "span": 106
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/world_sim_triggers.cpp",
      "module": "engine/world",
      "lines": 1194,
      "ext": ".cpp",
      "symbol_count": 17,
      "symbols": [
        {
          "name": "WorldSimulation::lookup_path_node",
          "line": 17,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::is_master_triggered",
          "line": 23,
          "doc": "",
          "span": 22
        },
        {
          "name": "WorldSimulation::current_offset_goldsrc",
          "line": 45,
          "doc": "",
          "span": 31
        },
        {
          "name": "WorldSimulation::entity_world_aabb",
          "line": 76,
          "doc": "",
          "span": 64
        },
        {
          "name": "WorldSimulation::entity_center_yup",
          "line": 140,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::queue_changelevel",
          "line": 150,
          "doc": "",
          "span": 53
        },
        {
          "name": "WorldSimulation::kill_target",
          "line": 203,
          "doc": "",
          "span": 109
        },
        {
          "name": "WorldSimulation::break_entity",
          "line": 312,
          "doc": "",
          "span": 88
        },
        {
          "name": "WorldSimulation::trigger_scripted_sequence",
          "line": 400,
          "doc": "",
          "span": 52
        },
        {
          "name": "WorldSimulation::emit_env_fx",
          "line": 452,
          "doc": "",
          "span": 29
        },
        {
          "name": "WorldSimulation::activate_entity",
          "line": 481,
          "doc": "",
          "span": 253
        },
        {
          "name": "WorldSimulation::fire_target",
          "line": 734,
          "doc": "",
          "span": 4
        },
        {
          "name": "WorldSimulation::fire_target_impl",
          "line": 738,
          "doc": "",
          "span": 287
        },
        {
          "name": "WorldSimulation::emit_dirty_slice",
          "line": 1025,
          "doc": "",
          "span": 71
        },
        {
          "name": "WorldSimulation::emit_collapsed_slice",
          "line": 1096,
          "doc": "",
          "span": 13
        },
        {
          "name": "WorldSimulation::damage_entity",
          "line": 1109,
          "doc": "",
          "span": 49
        },
        {
          "name": "WorldSimulation::trigger_nearby_use",
          "line": 1158,
          "doc": "",
          "span": 37
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/world_simulation.cpp",
      "module": "engine/world",
      "lines": 2089,
      "ext": ".cpp",
      "symbol_count": 40,
      "symbols": [
        {
          "name": "evaluate_goldsrc_lightstyles",
          "line": 40,
          "doc": "",
          "span": 353
        },
        {
          "name": "aabb_overlaps",
          "line": 393,
          "doc": "",
          "span": 94
        },
        {
          "name": "std::abs",
          "line": 487,
          "doc": "",
          "span": 396
        },
        {
          "name": "std::abs",
          "line": 883,
          "doc": "",
          "span": 315
        },
        {
          "name": "WorldSimulation::collect_solid_boxes",
          "line": 1198,
          "doc": "",
          "span": 41
        },
        {
          "name": "std::abs",
          "line": 1239,
          "doc": "",
          "span": 110
        },
        {
          "name": "WorldSimulation::take_dirty_vertex_slices",
          "line": 1349,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::take_sound_events",
          "line": 1355,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::take_sentence_events",
          "line": 1361,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::take_teleport_events",
          "line": 1367,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::take_pickup_events",
          "line": 1373,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::take_damage_events",
          "line": 1379,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::check_teleport_overlap",
          "line": 1385,
          "doc": "",
          "span": 27
        },
        {
          "name": "WorldSimulation::take_submodel_tex_frame_events",
          "line": 1412,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::take_sprite_toggle_events",
          "line": 1418,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::entity_tex_frame_by_targetname",
          "line": 1424,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::sprite_active_by_targetname",
          "line": 1434,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::take_push_events",
          "line": 1444,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::take_fx_events",
          "line": 1450,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::take_weapon_strip_event",
          "line": 1456,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::set_global_state",
          "line": 1462,
          "doc": "",
          "span": 5
        },
        {
          "name": "WorldSimulation::take_changelevel_request",
          "line": 1467,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::intact_breakable_count",
          "line": 1473,
          "doc": "",
          "span": 8
        },
        {
          "name": "WorldSimulation::entity_state_by_targetname",
          "line": 1481,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::entity_offset_by_targetname",
          "line": 1491,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::entity_frame_delta",
          "line": 1501,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::is_entity_moving",
          "line": 1511,
          "doc": "",
          "span": 17
        },
        {
          "name": "WorldSimulation::entity_yaw_by_targetname",
          "line": 1528,
          "doc": "",
          "span": 9
        },
        {
          "name": "std::abs",
          "line": 1537,
          "doc": "",
          "span": 9
        },
        {
          "name": "WorldSimulation::entity_yaw_delta",
          "line": 1546,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::entity_world_pivot",
          "line": 1556,
          "doc": "",
          "span": 14
        },
        {
          "name": "WorldSimulation::alive_npc_count",
          "line": 1570,
          "doc": "",
          "span": 80
        },
        {
          "name": "WorldSimulation::damage_npc",
          "line": 1650,
          "doc": "",
          "span": 35
        },
        {
          "name": "WorldSimulation::notify_npc_script_finished",
          "line": 1685,
          "doc": "",
          "span": 14
        },
        {
          "name": "WorldSimulation::serialize_state",
          "line": 1699,
          "doc": "",
          "span": 85
        },
        {
          "name": "WorldSimulation::deserialize_state",
          "line": 1784,
          "doc": "",
          "span": 157
        },
        {
          "name": "std::quoted",
          "line": 1941,
          "doc": "",
          "span": 3
        },
        {
          "name": "std::isfinite",
          "line": 1944,
          "doc": "",
          "span": 96
        },
        {
          "name": "WorldSimulation::export_replicated_states",
          "line": 2040,
          "doc": "",
          "span": 24
        },
        {
          "name": "WorldSimulation::apply_replicated_states",
          "line": 2064,
          "doc": "",
          "span": 26
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "platform/android/build.gradle.kts",
      "module": "platform/android",
      "lines": 5,
      "ext": ".kts",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "platform/android/gradle.properties",
      "module": "platform/android",
      "lines": 4,
      "ext": ".properties",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "platform/android/settings.gradle.kts",
      "module": "platform/android",
      "lines": 18,
      "ext": ".kts",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "platform/android/app/build.gradle.kts",
      "module": "platform/android",
      "lines": 66,
      "ext": ".kts",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "platform/android/app/src/main/AndroidManifest.xml",
      "module": "platform/android",
      "lines": 35,
      "ext": ".xml",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "platform/android/app/src/main/cpp/android_main.cpp",
      "module": "platform/android",
      "lines": 1121,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "jstring_to_std",
          "line": 122,
          "doc": "",
          "span": 10
        },
        {
          "name": "sanitize_modified_utf8",
          "line": 132,
          "doc": "so JNI env->NewStringUTF never aborts under ART CheckJNI.",
          "span": 55
        },
        {
          "name": "normalize_rel_key",
          "line": 187,
          "doc": "",
          "span": 9
        },
        {
          "name": "is_cstrike_map_label",
          "line": 196,
          "doc": "",
          "span": 18
        },
        {
          "name": "sync_cached_input_cvars_on_render_thread",
          "line": 214,
          "doc": "",
          "span": 9
        },
        {
          "name": "sync_cached_mod_state_on_render_thread",
          "line": 223,
          "doc": "",
          "span": 12
        },
        {
          "name": "apply_asset_ops_on_render_thread",
          "line": 235,
          "doc": "",
          "span": 40
        },
        {
          "name": "stop_render_loop",
          "line": 275,
          "doc": "",
          "span": 847
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "platform/android/app/src/main/java/com/goldsrcreborn/app/MainActivity.kt",
      "module": "platform/android",
      "lines": 442,
      "ext": ".kt",
      "symbol_count": 3,
      "symbols": [
        {
          "name": "onCreate",
          "line": 86,
          "doc": "",
          "span": 39
        },
        {
          "name": "LaunchedEffect",
          "line": 125,
          "doc": "",
          "span": 8
        },
        {
          "name": "BackHandler",
          "line": 133,
          "doc": "",
          "span": 310
        }
      ],
      "deps": []
    },
    {
      "path": "platform/android/app/src/main/java/com/goldsrcreborn/app/audio/VoiceCaptureManager.kt",
      "module": "platform/android",
      "lines": 113,
      "ext": ".kt",
      "symbol_count": 3,
      "symbols": [
        {
          "name": "VoiceCaptureManager",
          "line": 11,
          "doc": "",
          "span": 20
        },
        {
          "name": "stop",
          "line": 31,
          "doc": "",
          "span": 59
        },
        {
          "name": "stop",
          "line": 90,
          "doc": "",
          "span": 24
        }
      ],
      "deps": []
    },
    {
      "path": "platform/android/app/src/main/java/com/goldsrcreborn/app/data/Models.kt",
      "module": "platform/android",
      "lines": 152,
      "ext": ".kt",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "LauncherTab",
          "line": 6,
          "doc": "",
          "span": 147
        }
      ],
      "deps": []
    },
    {
      "path": "platform/android/app/src/main/java/com/goldsrcreborn/app/data/PreferencesRepository.kt",
      "module": "platform/android",
      "lines": 127,
      "ext": ".kt",
      "symbol_count": 7,
      "symbols": [
        {
          "name": "PreferencesRepository",
          "line": 5,
          "doc": "",
          "span": 28
        },
        {
          "name": "saveGameOptions",
          "line": 33,
          "doc": "",
          "span": 36
        },
        {
          "name": "saveBotConfig",
          "line": 69,
          "doc": "",
          "span": 21
        },
        {
          "name": "saveTouchLayoutConfig",
          "line": 90,
          "doc": "",
          "span": 14
        },
        {
          "name": "setSavedValveTreeUri",
          "line": 104,
          "doc": "",
          "span": 8
        },
        {
          "name": "setSelectedModSubdir",
          "line": 112,
          "doc": "",
          "span": 8
        },
        {
          "name": "setVoicePttEnabled",
          "line": 120,
          "doc": "",
          "span": 8
        }
      ],
      "deps": []
    },
    {
      "path": "platform/android/app/src/main/java/com/goldsrcreborn/app/data/SafRepository.kt",
      "module": "platform/android",
      "lines": 676,
      "ext": ".kt",
      "symbol_count": 10,
      "symbols": [
        {
          "name": "SafRepository",
          "line": 30,
          "doc": "",
          "span": 12
        },
        {
          "name": "scanGameFolderTree",
          "line": 42,
          "doc": "",
          "span": 75
        },
        {
          "name": "scanDir",
          "line": 117,
          "doc": "",
          "span": 64
        },
        {
          "name": "ModFolderEntry",
          "line": 181,
          "doc": "",
          "span": 26
        },
        {
          "name": "scanDir",
          "line": 207,
          "doc": "",
          "span": 181
        },
        {
          "name": "currentCoroutineContext",
          "line": 388,
          "doc": "",
          "span": 22
        },
        {
          "name": "loadBspFromUri",
          "line": 410,
          "doc": "",
          "span": 38
        },
        {
          "name": "preloadMapAssetsFromIndex",
          "line": 448,
          "doc": "",
          "span": 95
        },
        {
          "name": "currentCoroutineContext",
          "line": 543,
          "doc": "",
          "span": 69
        },
        {
          "name": "friendlyModDisplayName",
          "line": 612,
          "doc": "",
          "span": 65
        }
      ],
      "deps": []
    },
    {
      "path": "platform/android/app/src/main/java/com/goldsrcreborn/app/input/GamepadHandler.kt",
      "module": "platform/android",
      "lines": 157,
      "ext": ".kt",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "when",
          "line": 35,
          "doc": "",
          "span": 107
        },
        {
          "name": "reset",
          "line": 142,
          "doc": "",
          "span": 16
        }
      ],
      "deps": []
    },
    {
      "path": "platform/android/app/src/main/java/com/goldsrcreborn/app/ui/ingame/GameHostScreen.kt",
      "module": "platform/android",
      "lines": 809,
      "ext": ".kt",
      "symbol_count": 38,
      "symbols": [
        {
          "name": "ModalDrawerSheet",
          "line": 106,
          "doc": "",
          "span": 10
        },
        {
          "name": "Row",
          "line": 116,
          "doc": "",
          "span": 15
        },
        {
          "name": "Row",
          "line": 131,
          "doc": "",
          "span": 1
        },
        {
          "name": "FilledTonalButton",
          "line": 132,
          "doc": "",
          "span": 1
        },
        {
          "name": "Icon",
          "line": 133,
          "doc": "",
          "span": 9
        },
        {
          "name": "Row",
          "line": 142,
          "doc": "",
          "span": 8
        },
        {
          "name": "Row",
          "line": 150,
          "doc": "",
          "span": 11
        },
        {
          "name": "Row",
          "line": 161,
          "doc": "",
          "span": 14
        },
        {
          "name": "onRunConsoleCommand",
          "line": 175,
          "doc": "",
          "span": 32
        },
        {
          "name": "onOpenMenu",
          "line": 207,
          "doc": "",
          "span": 11
        },
        {
          "name": "Box",
          "line": 218,
          "doc": "",
          "span": 7
        },
        {
          "name": "surfaceCreated",
          "line": 225,
          "doc": "",
          "span": 14
        },
        {
          "name": "surfaceDestroyed",
          "line": 239,
          "doc": "",
          "span": 141
        },
        {
          "name": "Canvas",
          "line": 380,
          "doc": "",
          "span": 37
        },
        {
          "name": "Surface",
          "line": 417,
          "doc": "",
          "span": 14
        },
        {
          "name": "HudTapChip",
          "line": 431,
          "doc": "",
          "span": 3
        },
        {
          "name": "HudTapChip",
          "line": 434,
          "doc": "",
          "span": 5
        },
        {
          "name": "Surface",
          "line": 439,
          "doc": "",
          "span": 13
        },
        {
          "name": "Surface",
          "line": 452,
          "doc": "",
          "span": 5
        },
        {
          "name": "Row",
          "line": 457,
          "doc": "",
          "span": 30
        },
        {
          "name": "HudTapChip",
          "line": 487,
          "doc": "",
          "span": 24
        },
        {
          "name": "Row",
          "line": 511,
          "doc": "Secondary toggles & weapon actions",
          "span": 24
        },
        {
          "name": "Row",
          "line": 535,
          "doc": "Primary Combat / Movement Cluster",
          "span": 78
        },
        {
          "name": "onFireChange",
          "line": 613,
          "doc": "",
          "span": 4
        },
        {
          "name": "onFireChange",
          "line": 617,
          "doc": "",
          "span": 49
        },
        {
          "name": "onHoldChange",
          "line": 666,
          "doc": "",
          "span": 4
        },
        {
          "name": "onHoldChange",
          "line": 670,
          "doc": "",
          "span": 29
        },
        {
          "name": "Surface",
          "line": 699,
          "doc": "",
          "span": 5
        },
        {
          "name": "Row",
          "line": 704,
          "doc": "",
          "span": 19
        },
        {
          "name": "CsBuyOverlay",
          "line": 723,
          "doc": "",
          "span": 4
        },
        {
          "name": "Surface",
          "line": 727,
          "doc": "",
          "span": 5
        },
        {
          "name": "Column",
          "line": 732,
          "doc": "",
          "span": 7
        },
        {
          "name": "Row",
          "line": 739,
          "doc": "",
          "span": 7
        },
        {
          "name": "Text",
          "line": 746,
          "doc": "",
          "span": 27
        },
        {
          "name": "CsTeamOverlay",
          "line": 773,
          "doc": "",
          "span": 4
        },
        {
          "name": "Surface",
          "line": 777,
          "doc": "",
          "span": 5
        },
        {
          "name": "Column",
          "line": 782,
          "doc": "",
          "span": 7
        },
        {
          "name": "Row",
          "line": 789,
          "doc": "",
          "span": 21
        }
      ],
      "deps": []
    },
    {
      "path": "platform/android/app/src/main/java/com/goldsrcreborn/app/ui/launcher/LauncherHub.kt",
      "module": "platform/android",
      "lines": 1151,
      "ext": ".kt",
      "symbol_count": 73,
      "symbols": [
        {
          "name": "Surface",
          "line": 134,
          "doc": "",
          "span": 4
        },
        {
          "name": "Row",
          "line": 138,
          "doc": "",
          "span": 14
        },
        {
          "name": "when",
          "line": 152,
          "doc": "",
          "span": 65
        },
        {
          "name": "Column",
          "line": 217,
          "doc": "",
          "span": 19
        },
        {
          "name": "Spacer",
          "line": 236,
          "doc": "",
          "span": 58
        },
        {
          "name": "Row",
          "line": 294,
          "doc": "Header Row",
          "span": 17
        },
        {
          "name": "Row",
          "line": 311,
          "doc": "",
          "span": 1
        },
        {
          "name": "OutlinedButton",
          "line": 312,
          "doc": "",
          "span": 1
        },
        {
          "name": "Icon",
          "line": 313,
          "doc": "",
          "span": 5
        },
        {
          "name": "Icon",
          "line": 318,
          "doc": "",
          "span": 5
        },
        {
          "name": "IconButton",
          "line": 323,
          "doc": "",
          "span": 9
        },
        {
          "name": "ElevatedCard",
          "line": 332,
          "doc": "",
          "span": 4
        },
        {
          "name": "Column",
          "line": 336,
          "doc": "",
          "span": 19
        },
        {
          "name": "Row",
          "line": 355,
          "doc": "Primary Launch Actions",
          "span": 28
        },
        {
          "name": "Icon",
          "line": 383,
          "doc": "",
          "span": 18
        },
        {
          "name": "Card",
          "line": 401,
          "doc": "Mod Card & Switcher",
          "span": 4
        },
        {
          "name": "Column",
          "line": 405,
          "doc": "",
          "span": 1
        },
        {
          "name": "Row",
          "line": 406,
          "doc": "",
          "span": 17
        },
        {
          "name": "LazyRow",
          "line": 423,
          "doc": "",
          "span": 15
        },
        {
          "name": "Text",
          "line": 438,
          "doc": "",
          "span": 34
        },
        {
          "name": "Column",
          "line": 472,
          "doc": "",
          "span": 1
        },
        {
          "name": "Row",
          "line": 473,
          "doc": "",
          "span": 20
        },
        {
          "name": "OutlinedButton",
          "line": 493,
          "doc": "",
          "span": 8
        },
        {
          "name": "Box",
          "line": 501,
          "doc": "",
          "span": 1
        },
        {
          "name": "Text",
          "line": 502,
          "doc": "",
          "span": 10
        },
        {
          "name": "LazyColumn",
          "line": 512,
          "doc": "",
          "span": 22
        },
        {
          "name": "Column",
          "line": 534,
          "doc": "",
          "span": 50
        },
        {
          "name": "Card",
          "line": 584,
          "doc": "Status + Host + Disconnect",
          "span": 8
        },
        {
          "name": "Column",
          "line": 592,
          "doc": "",
          "span": 8
        },
        {
          "name": "Row",
          "line": 600,
          "doc": "",
          "span": 1
        },
        {
          "name": "Button",
          "line": 601,
          "doc": "",
          "span": 4
        },
        {
          "name": "Text",
          "line": 605,
          "doc": "",
          "span": 10
        },
        {
          "name": "Row",
          "line": 615,
          "doc": "Player Name & Voice PTT",
          "span": 4
        },
        {
          "name": "Card",
          "line": 619,
          "doc": "",
          "span": 4
        },
        {
          "name": "Row",
          "line": 623,
          "doc": "",
          "span": 18
        },
        {
          "name": "Card",
          "line": 641,
          "doc": "",
          "span": 11
        },
        {
          "name": "Row",
          "line": 652,
          "doc": "",
          "span": 27
        },
        {
          "name": "Card",
          "line": 679,
          "doc": "Direct Connect",
          "span": 26
        },
        {
          "name": "Card",
          "line": 705,
          "doc": "LAN Server Browser",
          "span": 1
        },
        {
          "name": "Column",
          "line": 706,
          "doc": "",
          "span": 1
        },
        {
          "name": "Row",
          "line": 707,
          "doc": "",
          "span": 5
        },
        {
          "name": "Row",
          "line": 712,
          "doc": "",
          "span": 1
        },
        {
          "name": "Icon",
          "line": 713,
          "doc": "",
          "span": 28
        },
        {
          "name": "Column",
          "line": 741,
          "doc": "",
          "span": 20
        },
        {
          "name": "ControlsTab",
          "line": 761,
          "doc": "",
          "span": 10
        },
        {
          "name": "Row",
          "line": 771,
          "doc": "",
          "span": 5
        },
        {
          "name": "Row",
          "line": 776,
          "doc": "",
          "span": 11
        },
        {
          "name": "Card",
          "line": 787,
          "doc": "",
          "span": 1
        },
        {
          "name": "Column",
          "line": 788,
          "doc": "",
          "span": 48
        },
        {
          "name": "Card",
          "line": 836,
          "doc": "",
          "span": 1
        },
        {
          "name": "Column",
          "line": 837,
          "doc": "",
          "span": 1
        },
        {
          "name": "Row",
          "line": 838,
          "doc": "",
          "span": 43
        },
        {
          "name": "Card",
          "line": 881,
          "doc": "Quick Toggles & Sliders",
          "span": 1
        },
        {
          "name": "Column",
          "line": 882,
          "doc": "",
          "span": 33
        },
        {
          "name": "Row",
          "line": 915,
          "doc": "",
          "span": 1
        },
        {
          "name": "Column",
          "line": 916,
          "doc": "",
          "span": 5
        },
        {
          "name": "Column",
          "line": 921,
          "doc": "",
          "span": 11
        },
        {
          "name": "Card",
          "line": 932,
          "doc": "Bots & AI",
          "span": 1
        },
        {
          "name": "Column",
          "line": 933,
          "doc": "",
          "span": 1
        },
        {
          "name": "Row",
          "line": 934,
          "doc": "",
          "span": 5
        },
        {
          "name": "Row",
          "line": 939,
          "doc": "",
          "span": 19
        },
        {
          "name": "Text",
          "line": 958,
          "doc": "",
          "span": 23
        },
        {
          "name": "LazyRow",
          "line": 981,
          "doc": "",
          "span": 54
        },
        {
          "name": "Card",
          "line": 1035,
          "doc": "Console Runner",
          "span": 1
        },
        {
          "name": "Column",
          "line": 1036,
          "doc": "",
          "span": 1
        },
        {
          "name": "Row",
          "line": 1037,
          "doc": "",
          "span": 1
        },
        {
          "name": "Icon",
          "line": 1038,
          "doc": "",
          "span": 14
        },
        {
          "name": "onRunConsoleCommand",
          "line": 1052,
          "doc": "",
          "span": 6
        },
        {
          "name": "Spacer",
          "line": 1058,
          "doc": "",
          "span": 18
        },
        {
          "name": "Card",
          "line": 1076,
          "doc": "Diagnostics & Logs",
          "span": 1
        },
        {
          "name": "Column",
          "line": 1077,
          "doc": "",
          "span": 39
        },
        {
          "name": "Row",
          "line": 1116,
          "doc": "",
          "span": 20
        },
        {
          "name": "LabeledSwitch",
          "line": 1136,
          "doc": "",
          "span": 16
        }
      ],
      "deps": []
    },
    {
      "path": "platform/android/app/src/main/java/com/goldsrcreborn/app/ui/theme/GoldSrcTheme.kt",
      "module": "platform/android",
      "lines": 108,
      "ext": ".kt",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "GoldSrcTheme",
          "line": 102,
          "doc": "",
          "span": 7
        }
      ],
      "deps": []
    },
    {
      "path": "platform/android/app/src/main/java/com/goldsrcreborn/app/viewmodel/LauncherViewModel.kt",
      "module": "platform/android",
      "lines": 689,
      "ext": ".kt",
      "symbol_count": 51,
      "symbols": [
        {
          "name": "LauncherViewModel",
          "line": 66,
          "doc": "",
          "span": 25
        },
        {
          "name": "attachEngine",
          "line": 91,
          "doc": "",
          "span": 27
        },
        {
          "name": "scanFolder",
          "line": 118,
          "doc": "",
          "span": 7
        },
        {
          "name": "detachEngine",
          "line": 125,
          "doc": "",
          "span": 6
        },
        {
          "name": "updateMicPermission",
          "line": 131,
          "doc": "",
          "span": 4
        },
        {
          "name": "selectTab",
          "line": 135,
          "doc": "",
          "span": 4
        },
        {
          "name": "setMenuVisible",
          "line": 139,
          "doc": "",
          "span": 19
        },
        {
          "name": "onSurfaceCreated",
          "line": 158,
          "doc": "",
          "span": 25
        },
        {
          "name": "onSurfaceChanged",
          "line": 183,
          "doc": "",
          "span": 4
        },
        {
          "name": "onSurfaceDestroyed",
          "line": 187,
          "doc": "",
          "span": 19
        },
        {
          "name": "startTelemetryLoop",
          "line": 206,
          "doc": "",
          "span": 40
        },
        {
          "name": "onTreeUriPicked",
          "line": 246,
          "doc": "",
          "span": 15
        },
        {
          "name": "rescanGameFolder",
          "line": 261,
          "doc": "",
          "span": 9
        },
        {
          "name": "scanFolder",
          "line": 270,
          "doc": "",
          "span": 5
        },
        {
          "name": "appendLog",
          "line": 275,
          "doc": "",
          "span": 25
        },
        {
          "name": "selectMod",
          "line": 300,
          "doc": "",
          "span": 13
        },
        {
          "name": "setMapSearchQuery",
          "line": 313,
          "doc": "",
          "span": 4
        },
        {
          "name": "loadMap",
          "line": 317,
          "doc": "",
          "span": 4
        },
        {
          "name": "loadBspUri",
          "line": 321,
          "doc": "",
          "span": 32
        },
        {
          "name": "loadMapByName",
          "line": 353,
          "doc": "",
          "span": 14
        },
        {
          "name": "startNewGame",
          "line": 367,
          "doc": "",
          "span": 3
        },
        {
          "name": "showStatus",
          "line": 370,
          "doc": "",
          "span": 15
        },
        {
          "name": "startHazardCourse",
          "line": 385,
          "doc": "",
          "span": 10
        },
        {
          "name": "resumeGame",
          "line": 395,
          "doc": "",
          "span": 6
        },
        {
          "name": "updateGameOptions",
          "line": 401,
          "doc": "",
          "span": 7
        },
        {
          "name": "applyOptionsToEngine",
          "line": 408,
          "doc": "",
          "span": 33
        },
        {
          "name": "updateBotConfig",
          "line": 441,
          "doc": "",
          "span": 14
        },
        {
          "name": "applyBotConfigToEngine",
          "line": 455,
          "doc": "",
          "span": 21
        },
        {
          "name": "pushBotConfigToEngine",
          "line": 476,
          "doc": "",
          "span": 13
        },
        {
          "name": "updateTouchConfig",
          "line": 489,
          "doc": "",
          "span": 6
        },
        {
          "name": "setVoicePttEnabled",
          "line": 495,
          "doc": "",
          "span": 5
        },
        {
          "name": "setVoicePttActive",
          "line": 500,
          "doc": "",
          "span": 5
        },
        {
          "name": "toggleNoclip",
          "line": 505,
          "doc": "",
          "span": 6
        },
        {
          "name": "toggleSprint",
          "line": 511,
          "doc": "",
          "span": 6
        },
        {
          "name": "toggleCrouch",
          "line": 517,
          "doc": "",
          "span": 6
        },
        {
          "name": "toggleFullbright",
          "line": 523,
          "doc": "",
          "span": 6
        },
        {
          "name": "quickSave",
          "line": 529,
          "doc": "",
          "span": 5
        },
        {
          "name": "quickLoad",
          "line": 534,
          "doc": "",
          "span": 5
        },
        {
          "name": "runConsoleCommand",
          "line": 539,
          "doc": "",
          "span": 7
        },
        {
          "name": "updateDirectConnectAddress",
          "line": 546,
          "doc": "",
          "span": 4
        },
        {
          "name": "hostLanMatch",
          "line": 550,
          "doc": "",
          "span": 4
        },
        {
          "name": "loadBspUri",
          "line": 554,
          "doc": "",
          "span": 3
        },
        {
          "name": "showStatus",
          "line": 557,
          "doc": "",
          "span": 12
        },
        {
          "name": "scanLanServers",
          "line": 569,
          "doc": "",
          "span": 48
        },
        {
          "name": "connectToServer",
          "line": 617,
          "doc": "",
          "span": 6
        },
        {
          "name": "runConsoleCommand",
          "line": 623,
          "doc": "",
          "span": 7
        },
        {
          "name": "disconnectMultiplayer",
          "line": 630,
          "doc": "",
          "span": 5
        },
        {
          "name": "sendChatMessage",
          "line": 635,
          "doc": "",
          "span": 11
        },
        {
          "name": "showStatus",
          "line": 646,
          "doc": "",
          "span": 4
        },
        {
          "name": "clearStatusMessage",
          "line": 650,
          "doc": "",
          "span": 4
        },
        {
          "name": "appendLog",
          "line": 654,
          "doc": "",
          "span": 36
        }
      ],
      "deps": []
    },
    {
      "path": "platform/android/app/src/main/res/values/themes.xml",
      "module": "platform/android",
      "lines": 8,
      "ext": ".xml",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "platform/desktop/desktop_common.hpp",
      "module": "platform/desktop",
      "lines": 127,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core",
        "engine/runtime"
      ]
    },
    {
      "path": "platform/desktop/desktop_menu.cpp",
      "module": "platform/desktop",
      "lines": 1683,
      "ext": ".cpp",
      "symbol_count": 36,
      "symbols": [
        {
          "name": "pace_frame_if_capped",
          "line": 24,
          "doc": "",
          "span": 15
        },
        {
          "name": "ScopedHiResTimer",
          "line": 39,
          "doc": "",
          "span": 4
        },
        {
          "name": "~ScopedHiResTimer",
          "line": 43,
          "doc": "",
          "span": 36
        },
        {
          "name": "available_desktop_backends",
          "line": 79,
          "doc": "",
          "span": 15
        },
        {
          "name": "read_saved_backend_from_cfg",
          "line": 94,
          "doc": "",
          "span": 30
        },
        {
          "name": "ensure_desktop_graphics_cvars",
          "line": 124,
          "doc": "",
          "span": 19
        },
        {
          "name": "save_per_game_settings",
          "line": 143,
          "doc": "",
          "span": 18
        },
        {
          "name": "exec_cfg_file",
          "line": 161,
          "doc": "",
          "span": 13
        },
        {
          "name": "load_per_game_settings",
          "line": 174,
          "doc": "",
          "span": 5
        },
        {
          "name": "save_desktop_settings",
          "line": 179,
          "doc": "",
          "span": 33
        },
        {
          "name": "load_desktop_settings",
          "line": 212,
          "doc": "",
          "span": 11
        },
        {
          "name": "is_allowed_http_url",
          "line": 223,
          "doc": "",
          "span": 18
        },
        {
          "name": "is_safe_cli_connect",
          "line": 241,
          "doc": "",
          "span": 10
        },
        {
          "name": "sanitize_cli_name",
          "line": 251,
          "doc": "",
          "span": 12
        },
        {
          "name": "is_safe_cli_exec",
          "line": 263,
          "doc": "",
          "span": 11
        },
        {
          "name": "is_safe_map_ident",
          "line": 274,
          "doc": "",
          "span": 5
        },
        {
          "name": "std::tolower",
          "line": 279,
          "doc": "",
          "span": 15
        },
        {
          "name": "open_url_in_browser",
          "line": 294,
          "doc": "",
          "span": 42
        },
        {
          "name": "set_win32_clipboard_utf8",
          "line": 336,
          "doc": "",
          "span": 23
        },
        {
          "name": "copy_text_to_clipboard",
          "line": 359,
          "doc": "",
          "span": 16
        },
        {
          "name": "DesktopMenuController::load_saved_valve_folder",
          "line": 375,
          "doc": "",
          "span": 19
        },
        {
          "name": "DesktopMenuController::save_valve_folder",
          "line": 394,
          "doc": "",
          "span": 5
        },
        {
          "name": "DesktopMenuController::fmt_num",
          "line": 399,
          "doc": "",
          "span": 7
        },
        {
          "name": "DesktopMenuController::handle_escape",
          "line": 406,
          "doc": "Returns true if menu was closed; false if it stepped back to Main page",
          "span": 24
        },
        {
          "name": "DesktopMenuController::sync_to_engine",
          "line": 430,
          "doc": "",
          "span": 343
        },
        {
          "name": "DesktopMenuController::apply_graphics_option",
          "line": 773,
          "doc": "",
          "span": 168
        },
        {
          "name": "DesktopMenuController::adjust_selected",
          "line": 941,
          "doc": "",
          "span": 13
        },
        {
          "name": "DesktopMenuController::activate_selected",
          "line": 954,
          "doc": "Returns true if user selected QUIT",
          "span": 337
        },
        {
          "name": "DesktopMenuController::handle_launcher_hover",
          "line": 1291,
          "doc": "",
          "span": 7
        },
        {
          "name": "DesktopMenuController::handle_launcher_char",
          "line": 1298,
          "doc": "",
          "span": 9
        },
        {
          "name": "DesktopMenuController::handle_launcher_backspace",
          "line": 1307,
          "doc": "",
          "span": 9
        },
        {
          "name": "DesktopMenuController::submit_launcher_add_friend",
          "line": 1316,
          "doc": "",
          "span": 43
        },
        {
          "name": "DesktopMenuController::handle_launcher_click",
          "line": 1359,
          "doc": "",
          "span": 273
        },
        {
          "name": "build_desktop_window_title",
          "line": 1632,
          "doc": "",
          "span": 39
        },
        {
          "name": "is_gameplay_overlay_open",
          "line": 1671,
          "doc": "",
          "span": 5
        },
        {
          "name": "team_menu_option_for_index",
          "line": 1676,
          "doc": "",
          "span": 8
        }
      ],
      "deps": []
    },
    {
      "path": "platform/desktop/main.cpp",
      "module": "platform/desktop",
      "lines": 276,
      "ext": ".cpp",
      "symbol_count": 3,
      "symbols": [
        {
          "name": "handle_dedicated_signal",
          "line": 24,
          "doc": "",
          "span": 4
        },
        {
          "name": "print_usage",
          "line": 28,
          "doc": "",
          "span": 245
        },
        {
          "name": "main",
          "line": 273,
          "doc": "",
          "span": 4
        }
      ],
      "deps": []
    },
    {
      "path": "platform/desktop/main_macos.mm",
      "module": "platform/desktop",
      "lines": 1964,
      "ext": ".mm",
      "symbol_count": 20,
      "symbols": [
        {
          "name": "handle_dedicated_signal",
          "line": 96,
          "doc": "",
          "span": 4
        },
        {
          "name": "print_usage",
          "line": 100,
          "doc": "",
          "span": 24
        },
        {
          "name": "pace_frame_if_capped",
          "line": 124,
          "doc": "",
          "span": 20
        },
        {
          "name": "available_macos_backends",
          "line": 144,
          "doc": "",
          "span": 12
        },
        {
          "name": "read_saved_backend_from_cfg",
          "line": 156,
          "doc": "",
          "span": 27
        },
        {
          "name": "ensure_desktop_graphics_cvars",
          "line": 183,
          "doc": "",
          "span": 13
        },
        {
          "name": "save_desktop_settings",
          "line": 196,
          "doc": "",
          "span": 28
        },
        {
          "name": "load_desktop_settings",
          "line": 224,
          "doc": "",
          "span": 20
        },
        {
          "name": "is_gameplay_overlay_open",
          "line": 244,
          "doc": "",
          "span": 5
        },
        {
          "name": "team_menu_option_for_index",
          "line": 249,
          "doc": "",
          "span": 5
        },
        {
          "name": "digit_for_keycode",
          "line": 254,
          "doc": "",
          "span": 16
        },
        {
          "name": "backend_label",
          "line": 270,
          "doc": "",
          "span": 21
        },
        {
          "name": "load_saved_valve_folder",
          "line": 291,
          "doc": "",
          "span": 9
        },
        {
          "name": "save_valve_folder",
          "line": 300,
          "doc": "",
          "span": 5
        },
        {
          "name": "fmt_num",
          "line": 305,
          "doc": "",
          "span": 6
        },
        {
          "name": "handle_escape",
          "line": 311,
          "doc": "",
          "span": 21
        },
        {
          "name": "sync_to_engine",
          "line": 332,
          "doc": "",
          "span": 197
        },
        {
          "name": "activate_selected",
          "line": 529,
          "doc": "",
          "span": 393
        },
        {
          "name": "build_macos_window_title",
          "line": 922,
          "doc": "",
          "span": 807
        },
        {
          "name": "main",
          "line": 1729,
          "doc": "",
          "span": 236
        }
      ],
      "deps": [
        "engine/core",
        "engine/runtime"
      ]
    },
    {
      "path": "platform/desktop/platform_win32.cpp",
      "module": "platform/desktop",
      "lines": 1167,
      "ext": ".cpp",
      "symbol_count": 10,
      "symbols": [
        {
          "name": "apply_win32_resolution",
          "line": 116,
          "doc": "",
          "span": 19
        },
        {
          "name": "set_win32_mouse_lock",
          "line": 135,
          "doc": "",
          "span": 29
        },
        {
          "name": "browse_win32_folder",
          "line": 164,
          "doc": "",
          "span": 23
        },
        {
          "name": "update_win32_title",
          "line": 187,
          "doc": "",
          "span": 6
        },
        {
          "name": "win32_wnd_proc",
          "line": 193,
          "doc": "",
          "span": 524
        },
        {
          "name": "start",
          "line": 717,
          "doc": "",
          "span": 18
        },
        {
          "name": "waveInAddBuffer",
          "line": 735,
          "doc": "",
          "span": 12
        },
        {
          "name": "poll",
          "line": 747,
          "doc": "",
          "span": 18
        },
        {
          "name": "stop",
          "line": 765,
          "doc": "",
          "span": 19
        },
        {
          "name": "run_win32_windowed",
          "line": 784,
          "doc": "",
          "span": 384
        }
      ],
      "deps": []
    },
    {
      "path": "platform/desktop/platform_x11.cpp",
      "module": "platform/desktop",
      "lines": 673,
      "ext": ".cpp",
      "symbol_count": 3,
      "symbols": [
        {
          "name": "apply_x11_fullscreen",
          "line": 18,
          "doc": "",
          "span": 31
        },
        {
          "name": "apply_x11_resolution",
          "line": 49,
          "doc": "",
          "span": 10
        },
        {
          "name": "run_x11_windowed",
          "line": 59,
          "doc": "",
          "span": 615
        }
      ],
      "deps": []
    },
    {
      "path": "platform/windows/launcher/Cargo.toml",
      "module": "platform/windows",
      "lines": 19,
      "ext": ".toml",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "platform/windows/launcher/build.rs",
      "module": "platform/windows",
      "lines": 61,
      "ext": ".rs",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "main",
          "line": 4,
          "doc": "",
          "span": 13
        },
        {
          "name": "Ok",
          "line": 17,
          "doc": "",
          "span": 45
        }
      ],
      "deps": []
    },
    {
      "path": "platform/windows/launcher/.cargo/config.toml",
      "module": "platform/windows",
      "lines": 2,
      "ext": ".toml",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "platform/windows/launcher/src/ffi.rs",
      "module": "platform/windows",
      "lines": 315,
      "ext": ".rs",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "run_headless_smoke",
          "line": 272,
          "doc": "",
          "span": 14
        },
        {
          "name": "launch_desktop",
          "line": 286,
          "doc": "",
          "span": 30
        }
      ],
      "deps": []
    },
    {
      "path": "platform/windows/launcher/src/main.rs",
      "module": "platform/windows",
      "lines": 234,
      "ext": ".rs",
      "symbol_count": 6,
      "symbols": [
        {
          "name": "append_log",
          "line": 25,
          "doc": "",
          "span": 2
        },
        {
          "name": "Ok",
          "line": 27,
          "doc": "",
          "span": 7
        },
        {
          "name": "show_error_dialog",
          "line": 34,
          "doc": "",
          "span": 33
        },
        {
          "name": "show_error_dialog",
          "line": 67,
          "doc": "",
          "span": 104
        },
        {
          "name": "main",
          "line": 171,
          "doc": "",
          "span": 53
        },
        {
          "name": "Box::new",
          "line": 224,
          "doc": "",
          "span": 11
        }
      ],
      "deps": []
    },
    {
      "path": "platform/windows/launcher/src/profile.rs",
      "module": "platform/windows",
      "lines": 106,
      "ext": ".rs",
      "symbol_count": 3,
      "symbols": [
        {
          "name": "Some",
          "line": 73,
          "doc": "",
          "span": 5
        },
        {
          "name": "Some",
          "line": 78,
          "doc": "",
          "span": 19
        },
        {
          "name": "Some",
          "line": 97,
          "doc": "",
          "span": 10
        }
      ],
      "deps": []
    },
    {
      "path": "platform/windows/launcher/src/server_browser.rs",
      "module": "platform/windows",
      "lines": 284,
      "ext": ".rs",
      "symbol_count": 4,
      "symbols": [
        {
          "name": "parse_a2s_packet",
          "line": 209,
          "doc": "",
          "span": 26
        },
        {
          "name": "discover_lan_servers",
          "line": 235,
          "doc": "",
          "span": 9
        },
        {
          "name": "Some",
          "line": 244,
          "doc": "",
          "span": 2
        },
        {
          "name": "Some",
          "line": 246,
          "doc": "",
          "span": 39
        }
      ],
      "deps": []
    },
    {
      "path": "platform/windows/launcher/src/steam_discovery.rs",
      "module": "platform/windows",
      "lines": 228,
      "ext": ".rs",
      "symbol_count": 10,
      "symbols": [
        {
          "name": "Ok",
          "line": 20,
          "doc": "",
          "span": 1
        },
        {
          "name": "Ok",
          "line": 21,
          "doc": "",
          "span": 12
        },
        {
          "name": "Ok",
          "line": 33,
          "doc": "",
          "span": 29
        },
        {
          "name": "Some",
          "line": 62,
          "doc": "",
          "span": 3
        },
        {
          "name": "Some",
          "line": 65,
          "doc": "",
          "span": 2
        },
        {
          "name": "Some",
          "line": 67,
          "doc": "",
          "span": 55
        },
        {
          "name": "parse_library_folders_vdf",
          "line": 122,
          "doc": "",
          "span": 34
        },
        {
          "name": "Some",
          "line": 156,
          "doc": "",
          "span": 2
        },
        {
          "name": "Some",
          "line": 158,
          "doc": "",
          "span": 58
        },
        {
          "name": "match",
          "line": 216,
          "doc": "",
          "span": 13
        }
      ],
      "deps": []
    },
    {
      "path": "platform/windows/launcher/src/theme.rs",
      "module": "platform/windows",
      "lines": 90,
      "ext": ".rs",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "apply_theme",
          "line": 16,
          "doc": "",
          "span": 56
        },
        {
          "name": "status_badge",
          "line": 72,
          "doc": "",
          "span": 19
        }
      ],
      "deps": []
    },
    {
      "path": "platform/windows/launcher/src/ui.rs",
      "module": "platform/windows",
      "lines": 1191,
      "ext": ".rs",
      "symbol_count": 23,
      "symbols": [
        {
          "name": "Some",
          "line": 56,
          "doc": "",
          "span": 27
        },
        {
          "name": "rescan_mods",
          "line": 83,
          "doc": "",
          "span": 36
        },
        {
          "name": "set_status",
          "line": 119,
          "doc": "",
          "span": 59
        },
        {
          "name": "refresh_log_contents",
          "line": 178,
          "doc": "",
          "span": 59
        },
        {
          "name": "Some",
          "line": 237,
          "doc": "",
          "span": 70
        },
        {
          "name": "spawn_server_refresh",
          "line": 307,
          "doc": "",
          "span": 20
        },
        {
          "name": "poll_background_tasks",
          "line": 327,
          "doc": "",
          "span": 2
        },
        {
          "name": "Ok",
          "line": 329,
          "doc": "",
          "span": 29
        },
        {
          "name": "Ok",
          "line": 358,
          "doc": "",
          "span": 9
        },
        {
          "name": "render_header",
          "line": 367,
          "doc": "",
          "span": 32
        },
        {
          "name": "Some",
          "line": 399,
          "doc": "",
          "span": 9
        },
        {
          "name": "Some",
          "line": 408,
          "doc": "",
          "span": 45
        },
        {
          "name": "render_play_and_mods",
          "line": 453,
          "doc": "",
          "span": 135
        },
        {
          "name": "theme::accent_button",
          "line": 588,
          "doc": "",
          "span": 61
        },
        {
          "name": "render_multiplayer",
          "line": 649,
          "doc": "",
          "span": 13
        },
        {
          "name": "theme::accent_button",
          "line": 662,
          "doc": "",
          "span": 194
        },
        {
          "name": "render_bots_and_ai",
          "line": 856,
          "doc": "",
          "span": 84
        },
        {
          "name": "theme::accent_button",
          "line": 940,
          "doc": "",
          "span": 26
        },
        {
          "name": "render_graphics_and_config",
          "line": 966,
          "doc": "",
          "span": 60
        },
        {
          "name": "theme::accent_button",
          "line": 1026,
          "doc": "",
          "span": 21
        },
        {
          "name": "render_diagnostics_and_logs",
          "line": 1047,
          "doc": "",
          "span": 78
        },
        {
          "name": "update",
          "line": 1125,
          "doc": "",
          "span": 63
        },
        {
          "name": "on_exit",
          "line": 1188,
          "doc": "",
          "span": 4
        }
      ],
      "deps": []
    },
    {
      "path": "platform/windows/launcher/target/.rustc_info.json",
      "module": "platform/windows",
      "lines": 1,
      "ext": ".json",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/README.md",
      "module": "shaders",
      "lines": 10,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/ui/hud_2d.frag",
      "module": "shaders",
      "lines": 33,
      "ext": ".frag",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/ui/hud_2d.vert",
      "module": "shaders",
      "lines": 19,
      "ext": ".vert",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/world/bsp_translucent.frag",
      "module": "shaders",
      "lines": 113,
      "ext": ".frag",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/world/bsp_world.frag",
      "module": "shaders",
      "lines": 111,
      "ext": ".frag",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/world/bsp_world.hlsl",
      "module": "shaders",
      "lines": 196,
      "ext": ".hlsl",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/world/bsp_world.vert",
      "module": "shaders",
      "lines": 30,
      "ext": ".vert",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/world/bsp_world_alphatest.frag",
      "module": "shaders",
      "lines": 93,
      "ext": ".frag",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/world/skybox.frag",
      "module": "shaders",
      "lines": 27,
      "ext": ".frag",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/world/skybox.vert",
      "module": "shaders",
      "lines": 18,
      "ext": ".vert",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/world/sprite.frag",
      "module": "shaders",
      "lines": 34,
      "ext": ".frag",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/world/sprite.vert",
      "module": "shaders",
      "lines": 22,
      "ext": ".vert",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "tests/test_ai_bots.cpp",
      "module": "tests",
      "lines": 1856,
      "ext": ".cpp",
      "symbol_count": 16,
      "symbols": [
        {
          "name": "test_v0100_shared_ai_core",
          "line": 5,
          "doc": "",
          "span": 75
        },
        {
          "name": "trace_line",
          "line": 80,
          "doc": "",
          "span": 3
        },
        {
          "name": "trace_hull",
          "line": 83,
          "doc": "",
          "span": 197
        },
        {
          "name": "test_v0100_phase3_bot_adapters",
          "line": 280,
          "doc": "",
          "span": 126
        },
        {
          "name": "test_v01001_bugfix_hotfix",
          "line": 406,
          "doc": "",
          "span": 130
        },
        {
          "name": "test_v01002_hardening_hotfix",
          "line": 536,
          "doc": "",
          "span": 73
        },
        {
          "name": "test_v0101_engine_ffi",
          "line": 609,
          "doc": "",
          "span": 78
        },
        {
          "name": "test_v01021_bugfix_hotfix",
          "line": 687,
          "doc": "",
          "span": 186
        },
        {
          "name": "std::fabs",
          "line": 873,
          "doc": "",
          "span": 22
        },
        {
          "name": "std::fabs",
          "line": 895,
          "doc": "",
          "span": 214
        },
        {
          "name": "test_v01022_multiplayer_bot_hotfix",
          "line": 1109,
          "doc": "",
          "span": 317
        },
        {
          "name": "test_v01023_bot_perception_audio_and_nav",
          "line": 1426,
          "doc": "",
          "span": 112
        },
        {
          "name": "test_v0103_bot_scavenging_and_confidence",
          "line": 1538,
          "doc": "",
          "span": 156
        },
        {
          "name": "test_v0103_bot_crouching_and_vents",
          "line": 1694,
          "doc": "",
          "span": 85
        },
        {
          "name": "test_v0103_ai_debug_studio",
          "line": 1779,
          "doc": "",
          "span": 65
        },
        {
          "name": "run_ai_bots_tests",
          "line": 1844,
          "doc": "",
          "span": 13
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_core_formats.cpp",
      "module": "tests",
      "lines": 702,
      "ext": ".cpp",
      "symbol_count": 16,
      "symbols": [
        {
          "name": "test_job_system",
          "line": 5,
          "doc": "",
          "span": 10
        },
        {
          "name": "test_cvar_and_console",
          "line": 15,
          "doc": "",
          "span": 18
        },
        {
          "name": "test_vfs_priority",
          "line": 33,
          "doc": "",
          "span": 27
        },
        {
          "name": "test_wad3_decode",
          "line": 60,
          "doc": "",
          "span": 25
        },
        {
          "name": "test_tga_and_spr2_decoders",
          "line": 85,
          "doc": "",
          "span": 35
        },
        {
          "name": "test_animated_mdl10_rle_and_slerp",
          "line": 120,
          "doc": "",
          "span": 89
        },
        {
          "name": "test_bsp_pvs_decompression",
          "line": 209,
          "doc": "",
          "span": 26
        },
        {
          "name": "test_wav_decoder_and_3d_audio_mixer",
          "line": 235,
          "doc": "",
          "span": 76
        },
        {
          "name": "test_bsp_tjunction_newell_winding",
          "line": 311,
          "doc": "",
          "span": 80
        },
        {
          "name": "test_math",
          "line": 391,
          "doc": "",
          "span": 12
        },
        {
          "name": "test_v087_fps_uncapper_and_pipeline_cache",
          "line": 403,
          "doc": "",
          "span": 42
        },
        {
          "name": "test_v0821_performance_optimizations",
          "line": 445,
          "doc": "",
          "span": 79
        },
        {
          "name": "test_v090_multi_rhi_hud_and_resolution",
          "line": 524,
          "doc": "",
          "span": 42
        },
        {
          "name": "test_v091_renderer_selector",
          "line": 566,
          "doc": "",
          "span": 39
        },
        {
          "name": "test_v01023_vfs_pak_and_console",
          "line": 605,
          "doc": "",
          "span": 81
        },
        {
          "name": "run_core_formats_tests",
          "line": 686,
          "doc": "",
          "span": 17
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_game_dll.cpp",
      "module": "tests",
      "lines": 188,
      "ext": ".cpp",
      "symbol_count": 16,
      "symbols": [
        {
          "name": "srv_game_init",
          "line": 21,
          "doc": "",
          "span": 14
        },
        {
          "name": "srv_key_value",
          "line": 35,
          "doc": "",
          "span": 11
        },
        {
          "name": "srv_spawn",
          "line": 46,
          "doc": "",
          "span": 11
        },
        {
          "name": "srv_think",
          "line": 57,
          "doc": "",
          "span": 18
        },
        {
          "name": "srv_server_activate",
          "line": 75,
          "doc": "",
          "span": 13
        },
        {
          "name": "srv_start_frame",
          "line": 88,
          "doc": "",
          "span": 7
        },
        {
          "name": "srv_game_shutdown",
          "line": 95,
          "doc": "",
          "span": 11
        },
        {
          "name": "cl_msg_health",
          "line": 106,
          "doc": "",
          "span": 14
        },
        {
          "name": "GiveFnptrsToDll",
          "line": 120,
          "doc": "",
          "span": 10
        },
        {
          "name": "GetEntityAPI",
          "line": 130,
          "doc": "",
          "span": 15
        },
        {
          "name": "GetEntityAPI2",
          "line": 145,
          "doc": "",
          "span": 7
        },
        {
          "name": "Initialize",
          "line": 152,
          "doc": "",
          "span": 8
        },
        {
          "name": "HUD_Init",
          "line": 160,
          "doc": "",
          "span": 6
        },
        {
          "name": "HUD_VidInit",
          "line": 166,
          "doc": "",
          "span": 4
        },
        {
          "name": "HUD_Redraw",
          "line": 170,
          "doc": "",
          "span": 10
        },
        {
          "name": "HUD_UpdateClientData",
          "line": 180,
          "doc": "",
          "span": 9
        }
      ],
      "deps": [
        "engine/compat"
      ]
    },
    {
      "path": "tests/test_harness.hpp",
      "module": "tests",
      "lines": 104,
      "ext": ".hpp",
      "symbol_count": 4,
      "symbols": [
        {
          "name": "expect",
          "line": 50,
          "doc": "",
          "span": 8
        },
        {
          "name": "append_le",
          "line": 58,
          "doc": "",
          "span": 7
        },
        {
          "name": "write_le",
          "line": 65,
          "doc": "",
          "span": 5
        },
        {
          "name": "make_synthetic_miptex",
          "line": 70,
          "doc": "",
          "span": 35
        }
      ],
      "deps": [
        "engine/ai",
        "engine/audio",
        "engine/core",
        "engine/formats",
        "engine/net",
        "engine/physics",
        "engine/runtime",
        "engine/ui",
        "engine/world"
      ]
    },
    {
      "path": "tests/test_main.cpp",
      "module": "tests",
      "lines": 42,
      "ext": ".cpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "main",
          "line": 7,
          "doc": "",
          "span": 36
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_multiplayer_ui.cpp",
      "module": "tests",
      "lines": 2381,
      "ext": ".cpp",
      "symbol_count": 19,
      "symbols": [
        {
          "name": "test_multiplayer_udp_loopback",
          "line": 5,
          "doc": "",
          "span": 204
        },
        {
          "name": "test_v0813_upgraded_multiplayer",
          "line": 209,
          "doc": "",
          "span": 140
        },
        {
          "name": "test_v0814_universal_mod_and_cs_weapons",
          "line": 349,
          "doc": "",
          "span": 101
        },
        {
          "name": "test_v0815_original_hl1_and_cs_ui",
          "line": 450,
          "doc": "",
          "span": 169
        },
        {
          "name": "test_v0816_core_engine_upgrades",
          "line": 619,
          "doc": "",
          "span": 205
        },
        {
          "name": "test_v0817_bots_objectives_and_voice",
          "line": 824,
          "doc": "",
          "span": 245
        },
        {
          "name": "test_v0818_gameplay_fixes",
          "line": 1069,
          "doc": "",
          "span": 142
        },
        {
          "name": "test_v0819_audit_fixes",
          "line": 1211,
          "doc": "",
          "span": 72
        },
        {
          "name": "test_v0820_bots_and_graphics",
          "line": 1283,
          "doc": "",
          "span": 93
        },
        {
          "name": "test_v093_cs16_multiplayer_browser_and_friends",
          "line": 1376,
          "doc": "",
          "span": 123
        },
        {
          "name": "test_v094_bugfix_regressions",
          "line": 1499,
          "doc": "",
          "span": 76
        },
        {
          "name": "test_v095_launcher_physics_and_hl1_fixes",
          "line": 1575,
          "doc": "",
          "span": 118
        },
        {
          "name": "test_v096_launcher_friends_and_bug_report",
          "line": 1693,
          "doc": "",
          "span": 76
        },
        {
          "name": "test_v0961_gameplay_hotfix",
          "line": 1769,
          "doc": "",
          "span": 111
        },
        {
          "name": "test_v0962_multiplayer_hotfix",
          "line": 1880,
          "doc": "",
          "span": 100
        },
        {
          "name": "test_v0963_physics_and_map_hotfix",
          "line": 1980,
          "doc": "",
          "span": 122
        },
        {
          "name": "test_v097_multiplayer_and_cs_overhaul",
          "line": 2102,
          "doc": "",
          "span": 104
        },
        {
          "name": "test_v0971_deathmatch_multiplayer_and_spectator_hotfix",
          "line": 2206,
          "doc": "",
          "span": 156
        },
        {
          "name": "run_multiplayer_ui_tests",
          "line": 2362,
          "doc": "",
          "span": 20
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_world_physics.cpp",
      "module": "tests",
      "lines": 1931,
      "ext": ".cpp",
      "symbol_count": 14,
      "symbols": [
        {
          "name": "test_bundled_testchamber_and_physics",
          "line": 5,
          "doc": "",
          "span": 43
        },
        {
          "name": "test_trains_and_player_carry",
          "line": 48,
          "doc": "",
          "span": 83
        },
        {
          "name": "test_translucent_batch_sorting",
          "line": 131,
          "doc": "",
          "span": 19
        },
        {
          "name": "test_visible_pickup_collapse_and_respawn",
          "line": 150,
          "doc": "",
          "span": 25
        },
        {
          "name": "std::abs",
          "line": 175,
          "doc": "",
          "span": 8
        },
        {
          "name": "test_impact_sparks_and_bullet_decals",
          "line": 183,
          "doc": "",
          "span": 31
        },
        {
          "name": "test_interactive_world_water_and_ladders",
          "line": 214,
          "doc": "",
          "span": 51
        },
        {
          "name": "test_goldsrc_compat_bridges_and_2d_hud",
          "line": 265,
          "doc": "",
          "span": 54
        },
        {
          "name": "test_weapons_damage_pickups_and_breakables",
          "line": 319,
          "doc": "",
          "span": 85
        },
        {
          "name": "test_v070_hardening_regressions",
          "line": 404,
          "doc": "",
          "span": 188
        },
        {
          "name": "test_starter_menu_and_valve_folder_launcher",
          "line": 592,
          "doc": "",
          "span": 47
        },
        {
          "name": "test_ent_dump_and_trigger_logic",
          "line": 639,
          "doc": "",
          "span": 48
        },
        {
          "name": "test_v083_tram_yaw_npcs_and_saveload",
          "line": 687,
          "doc": "",
          "span": 102
        },
        {
          "name": "test_v084_fences_plats_tram_wheels_and_npc_use",
          "line": 789,
          "doc": "",
          "span": 1143
        }
      ],
      "deps": []
    },
    {
      "path": "tools/export_testmap.cpp",
      "module": "tools",
      "lines": 22,
      "ext": ".cpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "main",
          "line": 6,
          "doc": "",
          "span": 17
        }
      ],
      "deps": [
        "engine/formats"
      ]
    },
    {
      "path": "tools/gsr_relay.cpp",
      "module": "tools",
      "lines": 378,
      "ext": ".cpp",
      "symbol_count": 5,
      "symbols": [
        {
          "name": "handle_signal",
          "line": 25,
          "doc": "",
          "span": 4
        },
        {
          "name": "now_sec",
          "line": 29,
          "doc": "",
          "span": 34
        },
        {
          "name": "addr_key",
          "line": 63,
          "doc": "",
          "span": 4
        },
        {
          "name": "is_valid_legacy_master_query",
          "line": 67,
          "doc": "",
          "span": 20
        },
        {
          "name": "main",
          "line": 87,
          "doc": "",
          "span": 292
        }
      ],
      "deps": [
        "engine/net"
      ]
    }
  ],
  "traces": [
    {
      "id": "smart-bots-ai",
      "title": "Smart Bots Core (gsr_ai) \u2014 Perception, NavGraph & Utility AI",
      "category": "AI & Bots (v0.10.0.1)",
      "summary": "Shared human-like bot architecture for CS 1.6 and HL1 Deathmatch with sensory memory, A* nav graphs, lead aiming, squad coordination, and personality profiles.",
      "steps": [
        {
          "file": "engine/ai/src/perception.cpp",
          "symbol": "PerceptionSystem::update",
          "role": "Tracks visual LOS threats, heard footsteps/gunfire, and decaying threat memory."
        },
        {
          "file": "engine/ai/src/nav_graph.cpp",
          "symbol": "NavGraph::find_path",
          "role": "Builds waypoint graphs from BSP geometry and computes A* paths with jump/crouch edges."
        },
        {
          "file": "engine/ai/src/utility_ai.cpp",
          "symbol": "UtilityScorer::select_best",
          "role": "Scores competing combat, objective, pickup, and retreat actions via personality weights."
        },
        {
          "file": "engine/ai/src/human_motor.cpp",
          "symbol": "HumanMotor::step",
          "role": "Drives smooth spring-damped aim, projectile lead prediction, strafing, and stuck recovery."
        },
        {
          "file": "engine/ai/src/squad_blackboard.cpp",
          "symbol": "SquadBlackboard",
          "role": "Coordinates team threat sharing, slot reservations, trade-frags, and DM anti-leader coalitions."
        },
        {
          "file": "engine/ai/src/cs_tactical_adapter.cpp",
          "symbol": "CsTacticalAdapter",
          "role": "Translates CS 1.6 economy, C4 bomb sites, and hostage state into tactical bot goals."
        },
        {
          "file": "engine/ai/src/dm_arena_adapter.cpp",
          "symbol": "DmArenaAdapter",
          "role": "Selects HL1 weapon/health/armor pickups, ALT-fire modes, and arena combat movement."
        }
      ]
    },
    {
      "id": "hl1-weapons-hud",
      "title": "HL1 11-Weapon Arsenal & 5-Bucket HUD",
      "category": "Gameplay & UI (v0.10.0.1)",
      "summary": "Full Half-Life 1 weapon progression across 5 HUD buckets (Melee, Sidearms, Rifles, Heavy/Energy, Explosives) with primary and ALT-fire modes.",
      "steps": [
        {
          "file": "engine/world/include/gsr/world/weapons.hpp",
          "symbol": "WeaponId & WeaponSpec",
          "role": "Defines all 11 HL1 weapons (Crowbar, 9mm Handgun/AR, Magnum, Shotgun, Crossbow, RPG, Tau, Gluon, Frag, Satchel, Tripmine, Snark)."
        },
        {
          "file": "engine/world/src/weapons.cpp",
          "symbol": "WeaponArsenal",
          "role": "Implements fire rates, spread, reload timings, bucket/slot ordering, and ALT-fire behaviors."
        },
        {
          "file": "engine/world/src/world_simulation.cpp",
          "symbol": "WorldSimulation::step",
          "role": "Simulates world weapon pickups, Satchel detonation, Tripmines, Snarks, and projectile impacts."
        },
        {
          "file": "engine/ui/src/hud_renderer.cpp",
          "symbol": "HudRenderer::draw_weapon_buckets",
          "role": "Renders the 5-bucket HL1 weapon selection bar, ammo counters, and active weapon highlight."
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "symbol": "Engine::step_simulation",
          "role": "Wires weapon switching (1-5 / scroll), primary/ALT fire input, viewmodel animations, and 3D sounds."
        }
      ]
    },
    {
      "id": "mp-movement",
      "title": "Multiplayer Movement & High-FPS Physics",
      "category": "Multiplayer",
      "summary": "How keyboard/mouse input becomes 100 Hz fixed-step UserCmds, moves the player on the server, and reconciles smoothly on the client at 60\u2013360+ FPS.",
      "steps": [
        {
          "file": "platform/desktop/main.cpp",
          "symbol": "Win32 / X11 Input Loop",
          "role": "Captures raw mouse deltas and WASD/Jump/Crouch/Shift keys into MoveCommand."
        },
        {
          "file": "engine/physics/src/player_move.cpp",
          "symbol": "PlayerMove::step",
          "role": "Runs 100 Hz (10 ms) fixed-step local prediction with GoldSrc friction, air-accel, and swept BSP collision."
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "symbol": "Engine::step_simulation",
          "role": "Accumulates frame dt in 10 ms slices with transient button latching and calls net_client_.send_user_cmd()."
        },
        {
          "file": "engine/net/src/client.cpp",
          "symbol": "NetClient::send_user_cmd",
          "role": "Encodes UserCmd into UDP packet, stores it in pred_ring_ for replay, and transmits."
        },
        {
          "file": "engine/net/src/server.cpp",
          "symbol": "NetServer",
          "role": "Validates burst cap, steps authoritative ClientSlot::move, records lag-comp history, and broadcasts snapshots."
        },
        {
          "file": "engine/net/src/client.cpp",
          "symbol": "NetClient::reconcile_local_player",
          "role": "Compares server snapshot vs local state; replays unacked commands if drift > 4u and smooths visual offset."
        }
      ]
    },
    {
      "id": "remote-models",
      "title": "CS 1.6 & HL1 Remote Player Rendering",
      "category": "Graphics & Multiplayer",
      "summary": "How connected players are interpolated and rendered with mod- and team-appropriate StudioMDL models.",
      "steps": [
        {
          "file": "engine/net/src/client.cpp",
          "symbol": "NetClient::sample_remote_players",
          "role": "Interpolates remote player origin, yaw, crouch, team, and model_name from the snapshot ring."
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "symbol": "Engine::resolve_remote_player_model_candidates",
          "role": "Picks CS 1.6 CT/T models (urban/gsg9/sas/gign or terror/leet/arctic/guerilla) in cstrike, or cl_model in HL1 DM."
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "symbol": "Engine::get_or_load_world_mdl",
          "role": "Parses and caches MDL10 geometry, bone sequences (idle/run/crouch/shoot), and textures."
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "symbol": "Engine::rebuild_dynamic_entity_texture_atlas",
          "role": "Uploads all cached player/bot/weapon textures into the active RHI backend once when dirty."
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "symbol": "Engine::update_remote_player_meshes",
          "role": "Evaluates skeletal pose and pushes animated world vertices to Vulkan / DX12 / Metal."
        }
      ]
    },
    {
      "id": "cs16-bots-round",
      "title": "CS 1.6 Match Loop, Buy Menu & Bots",
      "category": "Gameplay",
      "summary": "Offline and bot-assisted Counter-Strike 1.6 round timers, economy, C4 planting/defusing, hostages, and Smart Bot tactical combat.",
      "steps": [
        {
          "file": "engine/ai/src/cs_tactical_adapter.cpp",
          "symbol": "CsTacticalAdapter",
          "role": "Computes CS 1.6 bot buy plans, bomb site rotations, defuse priorities, and fire discipline."
        },
        {
          "file": "engine/world/src/cs_match.cpp",
          "symbol": "CsMatchSystem::step_bots",
          "role": "Drives bot navigation, enemy targeting, gunfire, reload, and death/respawn timers."
        },
        {
          "file": "engine/world/src/cs_match.cpp",
          "symbol": "CsMatchSystem::raycast_hit_bot_or_hostage",
          "role": "Performs hitscan ray vs bot/hostage hitboxes (including 2x headshot multiplier and friendly-fire rules)."
        },
        {
          "file": "engine/world/src/mod_weapons.cpp",
          "symbol": "CsWeaponArsenal",
          "role": "Handles CS 1.6 weapon stats, recoil, spread, buy prices, and ammo."
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "symbol": "Engine::apply_cs_match_events",
          "role": "Turns bot gunfire, hits, kills, C4 beeps, and round events into 3D audio, killfeed entries, and HUD updates."
        }
      ]
    },
    {
      "id": "hl1-world-triggers",
      "title": "HL1 World Entities, Doors, Trams & Crossfire Nuke",
      "category": "Gameplay",
      "summary": "How BSP brush entities (func_door, func_button, func_train, trigger_hurt, multi_manager) load and trigger each other.",
      "steps": [
        {
          "file": "engine/formats/src/bsp30.cpp",
          "symbol": "parse_bsp30",
          "role": "Extracts entity lump key-values, brush models, planes, faces, and lightmaps from .bsp files."
        },
        {
          "file": "engine/world/src/world_simulation.cpp",
          "symbol": "WorldSimulation::load_from_world",
          "role": "Instantiates doors, buttons, platforms, trigger_hurt zones, multi_managers, and filters SF_NOTDEATHMATCH / monsters in DM."
        },
        {
          "file": "engine/world/src/world_simulation.cpp",
          "symbol": "WorldSimulation::step",
          "role": "Advances moving brush solids, fires delayed multi_manager targets, and checks player overlap against trigger_hurt / trigger_teleport."
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "symbol": "Engine::step_simulation",
          "role": "Applies brush damage/healing, teleports, sounds, and pushes dynamic solid AABBs into BspCollisionWorld."
        }
      ]
    },
    {
      "id": "friends-launcher",
      "title": "Desktop Launcher, Friends Tab & Invite Codes",
      "category": "Platform & Social",
      "summary": "How the 4-tab Desktop Launcher detects Steam games, manages persistent identity/friends, and encodes GSR invite codes.",
      "steps": [
        {
          "file": "platform/desktop/main.cpp",
          "symbol": "Desktop Launcher UI",
          "role": "Renders the dark-slate native launcher tabs, Steam auto-detect, and F10 bug report link."
        },
        {
          "file": "engine/net/src/friends.cpp",
          "symbol": "RelayFriendService",
          "role": "Persists gsr_identity.json & gsr_friends.json and encodes/decodes Crockford Base32 GSR-XXXX-XXXX-XXXXX codes."
        },
        {
          "file": "tools/gsr_relay.cpp",
          "symbol": "gsr_relay",
          "role": "Lightweight relay for online presence heartbeats, friend requests, and lobby invite routing."
        },
        {
          "file": "engine/ui/src/multiplayer_dialogs.cpp",
          "symbol": "MultiplayerDialogs",
          "role": "In-game classic CS 1.6 Create Server / Find Servers / Friends dialogs wired to NetServer, NetClient, and Friends."
        }
      ]
    },
    {
      "id": "rhi-rendering",
      "title": "Multi-Backend Rendering (Vulkan / DX12 / Metal)",
      "category": "Graphics",
      "summary": "How one engine frame renders across Windows DirectX 12, Vulkan (Windows/Linux/Android), and Apple Metal.",
      "steps": [
        {
          "file": "engine/rhi/include/gsr/rhi/rhi_device.hpp",
          "symbol": "gsr::rhi::RhiDevice",
          "role": "Abstract RHI interface for uploading BSP worlds, dynamic entities, viewmodels, and HUD quads."
        },
        {
          "file": "engine/rhi/src/rhi_factory.cpp",
          "symbol": "create_rhi_device",
          "role": "Selects DX12, Vulkan, Metal, or Null based on r_backend cvar and platform support."
        },
        {
          "file": "engine/rhi/src/dx12/dx12_device.cpp",
          "symbol": "Dx12Device",
          "role": "Native Windows DirectX 12 renderer with DXGI 1.6 flip-model tearing and GPU mipmaps."
        },
        {
          "file": "engine/rhi/src/vulkan/vk_device.cpp",
          "symbol": "VulkanDevice",
          "role": "Cross-platform Vulkan renderer (Windows, Linux, Android) with unified-memory fast path."
        },
        {
          "file": "engine/rhi/src/metal/metal_device.mm",
          "symbol": "MetalDevice",
          "role": "Native macOS Apple Silicon renderer backed by CAMetalLayer triple buffering."
        }
      ]
    }
  ],
  "releases": [
    {
      "tag": "v0.10.3",
      "date": "2026-12-16",
      "title": "GoldSrc Reborn v0.10.3 \u2014 Smart Bot Scavenging, Dynamic Confidence, Vent Crouching, AI Debug Studio & Hazard Course Fixes",
      "prev_tag": "v0.10.2.3",
      "summary": "49 files changed, 4280 insertions(+), 378 deletions(-)",
      "commits": [
        "e91bf84 chore(release): v0.10.3 \u2014 Smart Bot Scavenging, Vent Crouching, AI Debug Studio & Hazard Course Fixes (#56)",
        "3a38050 fix(world,formats,runtime): Hazard Course spinning bridge, wall progress lights, and firing range (#55)",
        "beaa4f6 fix(world): Hazard Course weapons, changelevel loop & broken crates (#54)",
        "ece58a2 feat(ui): interactive AI Debug Studio (F4), live Bot Camera & 2D radar (#53)",
        "6664edb feat(ai): true bot crouching into vents/ducts, Hull-3 Z alignment & crouched hitbox parity (#52)",
        "d2e72f6 feat(ai): HL1 DM bot scavenging, finite ammo & Dynamic Confidence (#51)",
        "f403964 chore(workflow): add tools/preflight.py and adopt PR-branch + squash-merge workflow (#43)"
      ],
      "touched_files": [
        {
          "file": ".github/workflows/ci.yml",
          "changes": "10 +-"
        },
        {
          "file": "AGENTS.md",
          "changes": "20 +-"
        },
        {
          "file": "CHANGELOG.md",
          "changes": "21 +"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "3 +-"
        },
        {
          "file": "CONTRIBUTING.md",
          "changes": "7 +-"
        },
        {
          "file": "README.md",
          "changes": "36 +-"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "36 +-"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "7 +-"
        },
        {
          "file": "docs/operations/RELEASE_PLAYBOOK.md",
          "changes": "29 +-"
        },
        {
          "file": "engine/ai/include/gsr/ai/utility_ai.hpp",
          "changes": "12 +"
        },
        {
          "file": "engine/ai/include/gsr/ai/world_view.hpp",
          "changes": "3 +"
        },
        {
          "file": "engine/ai/src/dm_arena_adapter.cpp",
          "changes": "50 +-"
        },
        {
          "file": "engine/ai/src/nav_graph.cpp",
          "changes": "94 ++--"
        },
        {
          "file": "engine/formats/include/gsr/formats/bsp30.hpp",
          "changes": "8 +"
        },
        {
          "file": "engine/formats/src/bsp30.cpp",
          "changes": "142 +++++-"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "48 +-"
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "changes": "82 ++++"
        },
        {
          "file": "engine/runtime/src/engine_combat.cpp",
          "changes": "122 ++++-"
        },
        {
          "file": "engine/runtime/src/engine_commands.cpp",
          "changes": "53 ++"
        },
        {
          "file": "engine/runtime/src/engine_ffi.cpp",
          "changes": "2 +-"
        },
        {
          "file": "engine/runtime/src/engine_frame.cpp",
          "changes": "542 ++++++++++++++++++++-"
        },
        {
          "file": "engine/runtime/src/engine_net_diag.cpp",
          "changes": "9 +-"
        },
        {
          "file": "engine/runtime/src/engine_world_load.cpp",
          "changes": "115 ++++-"
        },
        {
          "file": "engine/ui/include/gsr/ui/ai_debug_studio.hpp",
          "changes": "152 ++++++"
        },
        {
          "file": "engine/ui/include/gsr/ui/hud_renderer.hpp",
          "changes": "4 +-"
        }
      ]
    },
    {
      "tag": "v0.10.2.3",
      "date": "2026-12-16",
      "title": "v0.10.2.3: Engine architecture, RHI, Bot AI, netcode & platform stability hotfix (fixes #42)",
      "prev_tag": "v0.10.2.2",
      "summary": "106 files changed, 33939 insertions(+), 25999 deletions(-)",
      "commits": [
        "7514420 Use open-floor coordinates in v0.10.2.3 NavGraph and rear-FOV unit tests",
        "7f3d7c4 Fix v0.10.2.3 unit test call signatures (detail::infer_default_weapon_slot & load_bsp_memory)",
        "df6ad7c v0.10.2.3: Engine architecture, RHI, Bot AI, netcode & platform stability hotfix (fixes #42)",
        "0cf25fb docs,ci: overhaul documentation hub, issue forms, Cargo.lock & CI/release gates",
        "4d68b3f Declare read_saved_backend_from_cfg in desktop_common.hpp",
        "d192a48 Move shared normalize_sound_clip_path and cs_weapon_buy_category into engine_internal.hpp",
        "72a479f Fix missing kCellSize constant in engine/ui/src/hud_menus.cpp",
        "8852661 refactor: modularize runtime, world, UI, desktop host, and test suites; add ASan/UBSan CI"
      ],
      "touched_files": [
        {
          "file": ".github/ISSUE_TEMPLATE/bug_report.yml",
          "changes": "4 +-"
        },
        {
          "file": ".github/ISSUE_TEMPLATE/config.yml",
          "changes": "8 +-"
        },
        {
          "file": ".github/ISSUE_TEMPLATE/map_compatibility.yml",
          "changes": "2 +-"
        },
        {
          "file": ".github/pull_request_template.md",
          "changes": "11 +-"
        },
        {
          "file": ".github/workflows/ci.yml",
          "changes": "65 +-"
        },
        {
          "file": ".github/workflows/release.yml",
          "changes": "127 +-"
        },
        {
          "file": ".gitignore",
          "changes": "8 +-"
        },
        {
          "file": "AGENTS.md",
          "changes": "81 +-"
        },
        {
          "file": "CHANGELOG.md",
          "changes": "77 +-"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "55 +-"
        },
        {
          "file": "CONTRIBUTING.md",
          "changes": "57 +-"
        },
        {
          "file": "README.md",
          "changes": "125 +-"
        },
        {
          "file": "SECURITY.md",
          "changes": "33 +"
        },
        {
          "file": "docs/ARCHITECTURE.md",
          "changes": "57 +-"
        },
        {
          "file": "docs/BOT_AI_DESIGN.md",
          "changes": "52 -"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "58 +-"
        },
        {
          "file": "docs/FRIENDS_AND_INVITES.md",
          "changes": "29 -"
        },
        {
          "file": "docs/PLAYTEST_CHECKLIST.md",
          "changes": "21 -"
        },
        {
          "file": "docs/README.md",
          "changes": "37 +"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "293 +-"
        },
        {
          "file": "docs/archive/PRE_V090_PLAN.md",
          "changes": "23 +-"
        },
        {
          "file": "docs/operations/PLAYTEST_CHECKLIST.md",
          "changes": "35 +"
        },
        {
          "file": "docs/operations/RELEASE_PLAYBOOK.md",
          "changes": "92 +"
        },
        {
          "file": "docs/specs/BOT_AI_DESIGN.md",
          "changes": "58 +"
        },
        {
          "file": "docs/specs/FRIENDS_AND_INVITES.md",
          "changes": "29 +"
        }
      ]
    },
    {
      "tag": "v0.10.2.2",
      "date": "2026-12-15",
      "title": "v0.10.2.2 \u2014 Multiplayer, Bot NavGraph, Audio & Launcher Hotfix",
      "prev_tag": "v0.10.2.1",
      "summary": "26 files changed, 1140 insertions(+), 166 deletions(-)",
      "commits": [
        "b93329a v0.10.2.2: Fix launcher relaunch & HL1 direct launch, indoor/glass NavGraph & Tau/Gluon audio loops"
      ],
      "touched_files": [
        {
          "file": "CHANGELOG.md",
          "changes": "15 +"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "2 +-"
        },
        {
          "file": "README.md",
          "changes": "22 +-"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "4 +-"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "5 +"
        },
        {
          "file": "engine/ai/src/nav_graph.cpp",
          "changes": "434 ++++++++++++++++-----"
        },
        {
          "file": "engine/audio/include/gsr/audio/audio_engine.hpp",
          "changes": "4 +"
        },
        {
          "file": "engine/audio/src/audio_engine.cpp",
          "changes": "27 +-"
        },
        {
          "file": ".../physics/include/gsr/physics/bsp_collision.hpp",
          "changes": "11 +"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "17 +-"
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "changes": "185 ++++++++-"
        },
        {
          "file": "engine/runtime/src/engine_ffi.cpp",
          "changes": "2 +-"
        },
        {
          "file": "engine/ui/include/gsr/ui/hud_renderer.hpp",
          "changes": "2 +-"
        },
        {
          "file": "engine/world/include/gsr/world/cs_match.hpp",
          "changes": "1 +"
        },
        {
          "file": "engine/world/include/gsr/world/weapons.hpp",
          "changes": "1 +"
        },
        {
          "file": "engine/world/src/cs_match.cpp",
          "changes": "79 +++-"
        },
        {
          "file": "engine/world/src/weapons.cpp",
          "changes": "16 +-"
        },
        {
          "file": "engine/world/src/world_simulation.cpp",
          "changes": "22 +-"
        },
        {
          "file": "platform/android/app/build.gradle.kts",
          "changes": "4 +-"
        },
        {
          "file": "platform/desktop/main.cpp",
          "changes": "102 ++++-"
        },
        {
          "file": "platform/desktop/main_macos.mm",
          "changes": "2 +-"
        },
        {
          "file": "platform/windows/launcher/Cargo.toml",
          "changes": "2 +-"
        },
        {
          "file": "platform/windows/launcher/src/main.rs",
          "changes": "10 +-"
        },
        {
          "file": "platform/windows/launcher/src/theme.rs",
          "changes": "3 +-"
        },
        {
          "file": "platform/windows/launcher/src/ui.rs",
          "changes": "10 +-"
        }
      ]
    },
    {
      "tag": "v0.10.2.1",
      "date": "2026-12-15",
      "title": "v0.10.2.1 \u2014 Bugfix & Stability Hotfix",
      "prev_tag": "v0.10.2",
      "summary": "36 files changed, 2079 insertions(+), 245 deletions(-)",
      "commits": [
        "958d224 Fix Clang u8 ternary narrowing, mod-switch coalition gate, and SPR320 fallback test path",
        "e5bef04 v0.10.2.1: Fix Windows launcher FFI ABI, CS coalition leak, DX12 lightmaps, kill log & scoreboard"
      ],
      "touched_files": [
        {
          "file": ".github/workflows/ci.yml",
          "changes": "14 +-"
        },
        {
          "file": ".github/workflows/release.yml",
          "changes": "9 +-"
        },
        {
          "file": ".gitignore",
          "changes": "1 +"
        },
        {
          "file": "CHANGELOG.md",
          "changes": "20 +"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "2 +-"
        },
        {
          "file": "README.md",
          "changes": "23 +-"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "6 +-"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "21 +-"
        },
        {
          "file": "engine/ai/include/gsr/ai/squad_blackboard.hpp",
          "changes": "1 +"
        },
        {
          "file": "engine/ai/src/squad_blackboard.cpp",
          "changes": "5 +"
        },
        {
          "file": ".../formats/include/gsr/formats/vgui_resources.hpp",
          "changes": "82 +++-"
        },
        {
          "file": "engine/formats/src/bsp30.cpp",
          "changes": "171 +++++++--"
        },
        {
          "file": "engine/rhi/src/dx12/dx12_device.cpp",
          "changes": "92 +++--"
        },
        {
          "file": "engine/rhi/src/metal/metal_device.mm",
          "changes": "4 +-"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "18 +-"
        },
        {
          "file": "engine/runtime/src/dialog_controller.cpp",
          "changes": "5 +-"
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "changes": "210 ++++++++--"
        },
        {
          "file": "engine/runtime/src/engine_ffi.cpp",
          "changes": "2 +-"
        },
        {
          "file": "engine/ui/include/gsr/ui/hud_renderer.hpp",
          "changes": "34 +-"
        },
        {
          "file": "engine/ui/src/hud_renderer.cpp",
          "changes": "350 +++++++++++++++--"
        },
        {
          "file": "engine/world/include/gsr/world/cs_match.hpp",
          "changes": "49 ++-"
        },
        {
          "file": "engine/world/src/cs_match.cpp",
          "changes": "117 +++++-"
        },
        {
          "file": "platform/android/app/build.gradle.kts",
          "changes": "4 +-"
        },
        {
          "file": "platform/desktop/main.cpp",
          "changes": "5 +-"
        },
        {
          "file": "platform/desktop/main_macos.mm",
          "changes": "2 +-"
        }
      ]
    },
    {
      "tag": "v0.10.2",
      "date": "2026-12-14",
      "title": "Release v0.10.2: Smart Bots, Detailed Map Learning & Windows Launcher Startup Fix",
      "prev_tag": "v0.10.1",
      "summary": "33 files changed, 2763 insertions(+), 97 deletions(-)",
      "commits": [
        "172500f feat(ai,launcher): v0.10.2 better bot paths, detailed map learning, tactical AI & Windows launcher startup fix",
        "83e52f5 docs: update README, CHANGELOG, ROADMAP, compatibility, and templates for v0.10.1"
      ],
      "touched_files": [
        {
          "file": ".github/ISSUE_TEMPLATE/bug_report.yml",
          "changes": "2 +-"
        },
        {
          "file": ".github/ISSUE_TEMPLATE/map_compatibility.yml",
          "changes": "2 +-"
        },
        {
          "file": "CHANGELOG.md",
          "changes": "28 ++"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "6 +-"
        },
        {
          "file": "README.md",
          "changes": "26 +-"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "2 +-"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "19 +-"
        },
        {
          "file": "engine/ai/include/gsr/ai/cs_tactical_adapter.hpp",
          "changes": "67 +++"
        },
        {
          "file": "engine/ai/include/gsr/ai/dm_arena_adapter.hpp",
          "changes": "108 +++++"
        },
        {
          "file": "engine/ai/include/gsr/ai/human_motor.hpp",
          "changes": "49 +++"
        },
        {
          "file": "engine/ai/include/gsr/ai/nav_graph.hpp",
          "changes": "110 ++++-"
        },
        {
          "file": "engine/ai/include/gsr/ai/perception.hpp",
          "changes": "8 +"
        },
        {
          "file": "engine/ai/include/gsr/ai/squad_blackboard.hpp",
          "changes": "99 ++++-"
        },
        {
          "file": "engine/ai/include/gsr/ai/world_view.hpp",
          "changes": "8 +-"
        },
        {
          "file": "engine/ai/src/cs_tactical_adapter.cpp",
          "changes": "149 +++++++"
        },
        {
          "file": "engine/ai/src/dm_arena_adapter.cpp",
          "changes": "257 +++++++++++"
        },
        {
          "file": "engine/ai/src/human_motor.cpp",
          "changes": "139 ++++++"
        },
        {
          "file": "engine/ai/src/nav_graph.cpp",
          "changes": "448 +++++++++++++++++++-"
        },
        {
          "file": "engine/ai/src/perception.cpp",
          "changes": "21 +"
        },
        {
          "file": "engine/ai/src/squad_blackboard.cpp",
          "changes": "243 +++++++++++"
        },
        {
          "file": "engine/world/include/gsr/world/cs_match.hpp",
          "changes": "122 +++++-"
        },
        {
          "file": "engine/world/src/cs_match.cpp",
          "changes": "471 ++++++++++++++++++++-"
        },
        {
          "file": "platform/android/app/build.gradle.kts",
          "changes": "4 +-"
        },
        {
          "file": ".../main/java/com/goldsrcreborn/app/data/Models.kt",
          "changes": "9 +"
        },
        {
          "file": ".../app/data/PreferencesRepository.kt",
          "changes": "20 +"
        }
      ]
    },
    {
      "tag": "v0.10.1",
      "date": "2026-12-14",
      "title": "Release v0.10.1: Kotlin Compose Android Launcher & Rust Direct FFI Windows Launcher",
      "prev_tag": "v0.10.0.2",
      "summary": "30 files changed, 6625 insertions(+), 2318 deletions(-)",
      "commits": [
        "b385f2e fix(android): enable android.useAndroidX=true for Jetpack Compose",
        "704a6e6 feat(launchers): remake Android launcher in Compose and add Windows Rust Direct FFI launcher (v0.10.1)"
      ],
      "touched_files": [
        {
          "file": ".github/workflows/ci.yml",
          "changes": "11 +"
        },
        {
          "file": ".github/workflows/release.yml",
          "changes": "11 +"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "30 +-"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine_ffi.h",
          "changes": "58 +"
        },
        {
          "file": "engine/runtime/src/engine_ffi.cpp",
          "changes": "287 +++"
        },
        {
          "file": "platform/android/app/build.gradle.kts",
          "changes": "20 +-"
        },
        {
          "file": ".../java/com/goldsrcreborn/app/MainActivity.kt",
          "changes": "2613 +++-----------------"
        },
        {
          "file": ".../goldsrcreborn/app/audio/VoiceCaptureManager.kt",
          "changes": "113 +"
        },
        {
          "file": ".../main/java/com/goldsrcreborn/app/data/Models.kt",
          "changes": "143 ++"
        },
        {
          "file": ".../app/data/PreferencesRepository.kt",
          "changes": "107 +"
        },
        {
          "file": ".../com/goldsrcreborn/app/data/SafRepository.kt",
          "changes": "676 +++++"
        },
        {
          "file": ".../com/goldsrcreborn/app/input/GamepadHandler.kt",
          "changes": "147 ++"
        },
        {
          "file": ".../goldsrcreborn/app/ui/ingame/GameHostScreen.kt",
          "changes": "809 ++++++"
        },
        {
          "file": ".../goldsrcreborn/app/ui/launcher/LauncherHub.kt",
          "changes": "1035 ++++++++"
        },
        {
          "file": ".../com/goldsrcreborn/app/ui/theme/GoldSrcTheme.kt",
          "changes": "108 +"
        },
        {
          "file": ".../app/viewmodel/LauncherViewModel.kt",
          "changes": "630 +++++"
        },
        {
          "file": ".../android/app/src/main/res/values/themes.xml",
          "changes": "2 +"
        },
        {
          "file": "platform/android/build.gradle.kts",
          "changes": "1 +"
        },
        {
          "file": "platform/android/gradle.properties",
          "changes": "2 +"
        },
        {
          "file": "platform/desktop/main.cpp",
          "changes": "10 +-"
        },
        {
          "file": "platform/windows/launcher/Cargo.toml",
          "changes": "19 +"
        },
        {
          "file": "platform/windows/launcher/build.rs",
          "changes": "61 +"
        },
        {
          "file": "platform/windows/launcher/src/ffi.rs",
          "changes": "244 ++"
        },
        {
          "file": "platform/windows/launcher/src/main.rs",
          "changes": "26 +"
        },
        {
          "file": "platform/windows/launcher/src/profile.rs",
          "changes": "80 +"
        }
      ]
    },
    {
      "tag": "v0.10.0.2",
      "date": "2026-12-14",
      "title": "Release v0.10.0.2",
      "prev_tag": "v0.10.0.1",
      "summary": "75 files changed, 4135 insertions(+), 1334 deletions(-)",
      "commits": [
        "c34fcc8 test(net): avoid loopback UDP timing flake in spectator replication check",
        "79cc4b1 fix(android): use arc4random_buf instead of getrandom on Android API 26",
        "f2ea0c3 fix(android): add NDK-compatible float parsing fallback for cvar and bsp30",
        "9be7b75 v0.10.0.2: Full-engine hardening, security, RHI, physics, AI, world & netcode hotfix",
        "3543cbf docs: Sync README, ROADMAP, COMPATIBILITY, AGENTS, issue templates & release workflow for v0.10.0.1"
      ],
      "touched_files": [
        {
          "file": ".github/ISSUE_TEMPLATE/bug_report.yml",
          "changes": "2 +-"
        },
        {
          "file": ".github/ISSUE_TEMPLATE/map_compatibility.yml",
          "changes": "2 +-"
        },
        {
          "file": ".github/workflows/ci.yml",
          "changes": "3 +"
        },
        {
          "file": ".github/workflows/release.yml",
          "changes": "48 +-"
        },
        {
          "file": "AGENTS.md",
          "changes": "8 +-"
        },
        {
          "file": "CHANGELOG.md",
          "changes": "20 +"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "13 +-"
        },
        {
          "file": "README.md",
          "changes": "45 +-"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "10 +-"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "29 +-"
        },
        {
          "file": "engine/ai/include/gsr/ai/cs_tactical_adapter.hpp",
          "changes": "5 +-"
        },
        {
          "file": "engine/ai/include/gsr/ai/human_motor.hpp",
          "changes": "3 +-"
        },
        {
          "file": "engine/ai/include/gsr/ai/nav_graph.hpp",
          "changes": "15 +"
        },
        {
          "file": "engine/ai/include/gsr/ai/squad_blackboard.hpp",
          "changes": "5 +-"
        },
        {
          "file": "engine/ai/src/cs_tactical_adapter.cpp",
          "changes": "14 +-"
        },
        {
          "file": "engine/ai/src/human_motor.cpp",
          "changes": "30 +-"
        },
        {
          "file": "engine/ai/src/nav_graph.cpp",
          "changes": "88 ++-"
        },
        {
          "file": "engine/ai/src/perception.cpp",
          "changes": "22 +-"
        },
        {
          "file": "engine/ai/src/squad_blackboard.cpp",
          "changes": "6 +-"
        },
        {
          "file": "engine/ai/src/utility_ai.cpp",
          "changes": "8 +-"
        },
        {
          "file": "engine/audio/include/gsr/audio/audio_engine.hpp",
          "changes": "50 +-"
        },
        {
          "file": "engine/audio/src/audio_engine.cpp",
          "changes": "157 ++++--"
        },
        {
          "file": "engine/audio/src/wav.cpp",
          "changes": "8 +"
        },
        {
          "file": "engine/compat/src/client_bridge.cpp",
          "changes": "6 +-"
        },
        {
          "file": "engine/compat/src/server_bridge.cpp",
          "changes": "44 +-"
        }
      ]
    },
    {
      "tag": "v0.10.0.1",
      "date": "2026-12-14",
      "title": "v0.10.0.1: Bugfix hotfix (#26, #27, #28, #30, #31)",
      "prev_tag": "v0.10.0",
      "summary": "20 files changed, 860 insertions(+), 122 deletions(-)",
      "commits": [
        "f979502 v0.10.0.1: Fix HL1 weapon buckets/Satchel, bot ALT-fire/sounds, DM coalition, and bot nav/debug"
      ],
      "touched_files": [
        {
          "file": "CHANGELOG.md",
          "changes": "17 ++"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "2 +-"
        },
        {
          "file": "README.md",
          "changes": "12 +-"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "15 ++"
        },
        {
          "file": "engine/ai/include/gsr/ai/squad_blackboard.hpp",
          "changes": "24 +++"
        },
        {
          "file": "engine/ai/src/nav_graph.cpp",
          "changes": "22 +-"
        },
        {
          "file": "engine/ai/src/squad_blackboard.cpp",
          "changes": "60 ++++++"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "1 +"
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "changes": "170 ++++++++++++----"
        },
        {
          "file": "engine/ui/include/gsr/ui/hud_renderer.hpp",
          "changes": "8 +"
        },
        {
          "file": "engine/ui/src/hud_renderer.cpp",
          "changes": "88 +++++++-"
        },
        {
          "file": "engine/world/include/gsr/world/cs_match.hpp",
          "changes": "4 +-"
        },
        {
          "file": "engine/world/include/gsr/world/weapons.hpp",
          "changes": "13 +-"
        },
        {
          "file": "engine/world/src/cs_match.cpp",
          "changes": "283 +++++++++++++++++++++-----"
        },
        {
          "file": "engine/world/src/weapons.cpp",
          "changes": "107 +++++++++-"
        },
        {
          "file": "engine/world/src/world_simulation.cpp",
          "changes": "2 +-"
        },
        {
          "file": "platform/android/app/build.gradle.kts",
          "changes": "4 +-"
        },
        {
          "file": "platform/desktop/main.cpp",
          "changes": "10 +-"
        },
        {
          "file": "platform/desktop/main_macos.mm",
          "changes": "4 +-"
        },
        {
          "file": "tests/core_tests.cpp",
          "changes": "136 ++++++++++++-"
        }
      ]
    },
    {
      "tag": "v0.10.0",
      "date": "2026-12-14",
      "title": "test: fix macOS loopback UDP timing flakes and empty voice packet segfault",
      "prev_tag": "v0.9.7.1",
      "summary": "31 files changed, 5369 insertions(+), 139 deletions(-)",
      "commits": [
        "b97773a test: fix macOS loopback UDP timing flakes and empty voice packet segfault",
        "23d6f4c v0.10.0: Next-Gen Smart Bots Overhaul & Shared AI Core",
        "c0f90d9 docs: announce v0.10.0 Smart Bots before v0.11.0 HL1 Campaign and refresh GitHub page for v0.9.7.1"
      ],
      "touched_files": [
        {
          "file": "CHANGELOG.md",
          "changes": "19 +"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "24 +-"
        },
        {
          "file": "README.md",
          "changes": "31 +-"
        },
        {
          "file": "docs/BOT_AI_DESIGN.md",
          "changes": "52 ++"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "6 +-"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "30 +-"
        },
        {
          "file": "engine/ai/include/gsr/ai/ai_agent.hpp",
          "changes": "70 +++"
        },
        {
          "file": "engine/ai/include/gsr/ai/cs_tactical_adapter.hpp",
          "changes": "121 ++++"
        },
        {
          "file": "engine/ai/include/gsr/ai/dm_arena_adapter.hpp",
          "changes": "97 +++"
        },
        {
          "file": "engine/ai/include/gsr/ai/human_motor.hpp",
          "changes": "153 +++++"
        },
        {
          "file": "engine/ai/include/gsr/ai/nav_graph.hpp",
          "changes": "157 +++++"
        },
        {
          "file": "engine/ai/include/gsr/ai/perception.hpp",
          "changes": "129 ++++"
        },
        {
          "file": "engine/ai/include/gsr/ai/personality.hpp",
          "changes": "71 +++"
        },
        {
          "file": "engine/ai/include/gsr/ai/squad_blackboard.hpp",
          "changes": "158 +++++"
        },
        {
          "file": "engine/ai/include/gsr/ai/utility_ai.hpp",
          "changes": "114 ++++"
        },
        {
          "file": "engine/ai/include/gsr/ai/world_view.hpp",
          "changes": "116 ++++"
        },
        {
          "file": "engine/ai/src/ai_agent.cpp",
          "changes": "57 ++"
        },
        {
          "file": "engine/ai/src/cs_tactical_adapter.cpp",
          "changes": "657 +++++++++++++++++++++"
        },
        {
          "file": "engine/ai/src/dm_arena_adapter.cpp",
          "changes": "587 ++++++++++++++++++"
        },
        {
          "file": "engine/ai/src/human_motor.cpp",
          "changes": "320 ++++++++++"
        },
        {
          "file": "engine/ai/src/nav_graph.cpp",
          "changes": "535 +++++++++++++++++"
        },
        {
          "file": "engine/ai/src/perception.cpp",
          "changes": "415 +++++++++++++"
        },
        {
          "file": "engine/ai/src/personality.cpp",
          "changes": "159 +++++"
        },
        {
          "file": "engine/ai/src/squad_blackboard.cpp",
          "changes": "268 +++++++++"
        },
        {
          "file": "engine/ai/src/utility_ai.cpp",
          "changes": "133 +++++"
        }
      ]
    },
    {
      "tag": "v0.9.7.1",
      "date": "2026-12-13",
      "title": "v0.9.7.1 \u2014 Multiplayer, Deathmatch & Spectator Hotfix",
      "prev_tag": "v0.9.7",
      "summary": "20 files changed, 388 insertions(+), 40 deletions(-)",
      "commits": [
        "93e7cef v0.9.7.1 \u2014 Multiplayer, Deathmatch & Spectator Hotfix (fixes #21, #22, #23, #24, #25)"
      ],
      "touched_files": [
        {
          "file": ".github/ISSUE_TEMPLATE/bug_report.yml",
          "changes": "2 +-"
        },
        {
          "file": ".github/ISSUE_TEMPLATE/map_compatibility.yml",
          "changes": "2 +-"
        },
        {
          "file": "CHANGELOG.md",
          "changes": "19 +++"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "2 +-"
        },
        {
          "file": "README.md",
          "changes": "2 +-"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "4 +-"
        },
        {
          "file": "engine/net/include/gsr/net/server.hpp",
          "changes": "1 +"
        },
        {
          "file": "engine/net/src/server.cpp",
          "changes": "12 ++"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "5 +-"
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "changes": "114 +++++++++++----"
        },
        {
          "file": "engine/ui/include/gsr/ui/hud_renderer.hpp",
          "changes": "2 +-"
        },
        {
          "file": "engine/world/include/gsr/world/weapons.hpp",
          "changes": "1 +"
        },
        {
          "file": ".../world/include/gsr/world/world_simulation.hpp",
          "changes": "1 +"
        },
        {
          "file": "engine/world/src/cs_match.cpp",
          "changes": "54 +++++++"
        },
        {
          "file": "engine/world/src/weapons.cpp",
          "changes": "36 +++++"
        },
        {
          "file": "engine/world/src/world_simulation.cpp",
          "changes": "5 +-"
        },
        {
          "file": "platform/android/app/build.gradle.kts",
          "changes": "4 +-"
        },
        {
          "file": "platform/desktop/main.cpp",
          "changes": "2 +-"
        },
        {
          "file": "platform/desktop/main_macos.mm",
          "changes": "2 +-"
        },
        {
          "file": "tests/core_tests.cpp",
          "changes": "158 ++++++++++++++++++++-"
        }
      ]
    },
    {
      "tag": "v0.9.7",
      "date": "2026-12-13",
      "title": "v0.9.7 \u2014 Multiplayer, Friends & CS 1.6 Overhaul",
      "prev_tag": "v0.9.6.3",
      "summary": "21 files changed, 435 insertions(+), 105 deletions(-)",
      "commits": [
        "0598876 v0.9.7: Multiplayer, Friends & CS 1.6 Overhaul",
        "d055980 docs: add v0.11.0 Next-Gen Smart Bots Overhaul to ROADMAP and align milestones"
      ],
      "touched_files": [
        {
          "file": ".github/ISSUE_TEMPLATE/bug_report.yml",
          "changes": "2 +-"
        },
        {
          "file": ".github/ISSUE_TEMPLATE/map_compatibility.yml",
          "changes": "2 +-"
        },
        {
          "file": "CHANGELOG.md",
          "changes": "8 ++"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "2 +-"
        },
        {
          "file": "README.md",
          "changes": "21 ++--"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "2 +-"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "30 +++++-"
        },
        {
          "file": "engine/net/include/gsr/net/server.hpp",
          "changes": "2 +"
        },
        {
          "file": "engine/net/src/server.cpp",
          "changes": "10 ++"
        },
        {
          "file": "engine/physics/src/player_move.cpp",
          "changes": "22 +++-"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "4 +-"
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "changes": "64 ++++++++++--"
        },
        {
          "file": "engine/ui/include/gsr/ui/hud_renderer.hpp",
          "changes": "4 +-"
        },
        {
          "file": "engine/ui/src/hud_renderer.cpp",
          "changes": "23 +++--"
        },
        {
          "file": "engine/world/include/gsr/world/cs_match.hpp",
          "changes": "3 +"
        },
        {
          "file": "engine/world/src/cs_match.cpp",
          "changes": "141 ++++++++++++++++----------"
        },
        {
          "file": "engine/world/src/mod_weapons.cpp",
          "changes": "30 ++++++"
        },
        {
          "file": "platform/android/app/build.gradle.kts",
          "changes": "4 +-"
        },
        {
          "file": "platform/desktop/main.cpp",
          "changes": "56 ++++++++--"
        },
        {
          "file": "platform/desktop/main_macos.mm",
          "changes": "2 +-"
        },
        {
          "file": "tests/core_tests.cpp",
          "changes": "108 +++++++++++++++++++-"
        }
      ]
    },
    {
      "tag": "v0.9.6.3",
      "date": "2026-12-13",
      "title": "v0.9.6.3 \u2014 Physics & Map Hotfix",
      "prev_tag": "v0.9.6.2",
      "summary": "23 files changed, 583 insertions(+), 195 deletions(-)",
      "commits": [
        "70822af v0.9.6.3: Physics & Map Hotfix",
        "1261921 Docs & Org: slim README updates with collapsible history, add CHANGELOG & PLAYTEST_CHECKLIST"
      ],
      "touched_files": [
        {
          "file": ".github/ISSUE_TEMPLATE/bug_report.yml",
          "changes": "4 +-"
        },
        {
          "file": ".github/ISSUE_TEMPLATE/map_compatibility.yml",
          "changes": "2 +-"
        },
        {
          "file": "AGENTS.md",
          "changes": "6 +"
        },
        {
          "file": "CHANGELOG.md",
          "changes": "170 ++++++++++++++++++++"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "2 +-"
        },
        {
          "file": "README.md",
          "changes": "176 +++------------------"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "6 +-"
        },
        {
          "file": "docs/PLAYTEST_CHECKLIST.md",
          "changes": "21 +++"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "5 +"
        },
        {
          "file": "PRE_V090_PLAN.md => docs/archive/PRE_V090_PLAN.md",
          "changes": "0"
        },
        {
          "file": "engine/physics/include/gsr/physics/player_move.hpp",
          "changes": "29 ++++"
        },
        {
          "file": "engine/physics/src/player_move.cpp",
          "changes": "2 +-"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "4 +-"
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "changes": "24 ++-"
        },
        {
          "file": "engine/ui/include/gsr/ui/hud_renderer.hpp",
          "changes": "2 +-"
        },
        {
          "file": "engine/world/include/gsr/world/cs_match.hpp",
          "changes": "11 ++"
        },
        {
          "file": ".../world/include/gsr/world/world_simulation.hpp",
          "changes": "13 +-"
        },
        {
          "file": "engine/world/src/cs_match.cpp",
          "changes": "33 +++-"
        },
        {
          "file": "engine/world/src/world_simulation.cpp",
          "changes": "112 +++++++++++--"
        },
        {
          "file": "platform/android/app/build.gradle.kts",
          "changes": "4 +-"
        },
        {
          "file": "platform/desktop/main.cpp",
          "changes": "25 ++-"
        },
        {
          "file": "platform/desktop/main_macos.mm",
          "changes": "2 +-"
        },
        {
          "file": "tests/core_tests.cpp",
          "changes": "125 ++++++++++++++-"
        }
      ]
    },
    {
      "tag": "v0.9.6.2",
      "date": "2026-12-13",
      "title": "v0.9.6.2 \u2014 Multiplayer Hotfix",
      "prev_tag": "v0.9.6.1",
      "summary": "20 files changed, 375 insertions(+), 193 deletions(-)",
      "commits": [
        "7d0f307 Release v0.9.6.2 \u2014 Multiplayer Hotfix",
        "289f8b9 Docs: sync all markdown docs and issue templates to v0.9.6.1"
      ],
      "touched_files": [
        {
          "file": ".github/ISSUE_TEMPLATE/bug_report.yml",
          "changes": "2 +-"
        },
        {
          "file": ".github/ISSUE_TEMPLATE/map_compatibility.yml",
          "changes": "2 +-"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "2 +-"
        },
        {
          "file": "CONTRIBUTING.md",
          "changes": "16 +-"
        },
        {
          "file": "PRE_V090_PLAN.md",
          "changes": "2 +"
        },
        {
          "file": "README.md",
          "changes": "16 +-"
        },
        {
          "file": "docs/ARCHITECTURE.md",
          "changes": "46 +++--"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "19 +-"
        },
        {
          "file": "docs/FRIENDS_AND_INVITES.md",
          "changes": "36 ++--"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "5 +"
        },
        {
          "file": "engine/net/src/client.cpp",
          "changes": "3 +-"
        },
        {
          "file": "engine/net/src/server.cpp",
          "changes": "2 +-"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "8 +-"
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "changes": "271 ++++++++++++++++----------"
        },
        {
          "file": "engine/ui/include/gsr/ui/hud_renderer.hpp",
          "changes": "2 +-"
        },
        {
          "file": "platform/android/app/build.gradle.kts",
          "changes": "4 +-"
        },
        {
          "file": "platform/desktop/main.cpp",
          "changes": "2 +-"
        },
        {
          "file": "platform/desktop/main_macos.mm",
          "changes": "2 +-"
        },
        {
          "file": "shaders/README.md",
          "changes": "20 +-"
        },
        {
          "file": "tests/core_tests.cpp",
          "changes": "108 +++++++++-"
        }
      ]
    },
    {
      "tag": "v0.9.6.1",
      "date": "2026-12-13",
      "title": "GoldSrc Reborn v0.9.6.1 \u2014 Gameplay Hotfix",
      "prev_tag": "v0.9.6",
      "summary": "19 files changed, 470 insertions(+), 94 deletions(-)",
      "commits": [
        "cd3277a Release v0.9.6.1 \u2014 Gameplay Hotfix & AGENTS.md release system",
        "1a17f82 docs: Add honest Early Alpha playability status table to README and COMPATIBILITY"
      ],
      "touched_files": [
        {
          "file": ".github/workflows/release.yml",
          "changes": "1 +"
        },
        {
          "file": "AGENTS.md",
          "changes": "65 ++++++----"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "2 +-"
        },
        {
          "file": "README.md",
          "changes": "37 +++++-"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "46 ++++---"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "8 ++"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "8 +-"
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "changes": "133 +++++++++++++++++----"
        },
        {
          "file": "engine/ui/include/gsr/ui/hud_renderer.hpp",
          "changes": "2 +-"
        },
        {
          "file": "engine/world/include/gsr/world/cs_match.hpp",
          "changes": "6 +"
        },
        {
          "file": "engine/world/include/gsr/world/weapons.hpp",
          "changes": "1 +"
        },
        {
          "file": ".../world/include/gsr/world/world_simulation.hpp",
          "changes": "3 +-"
        },
        {
          "file": "engine/world/src/cs_match.cpp",
          "changes": "109 ++++++++++++++---"
        },
        {
          "file": "engine/world/src/weapons.cpp",
          "changes": "6 +"
        },
        {
          "file": "engine/world/src/world_simulation.cpp",
          "changes": "14 ++-"
        },
        {
          "file": "platform/android/app/build.gradle.kts",
          "changes": "4 +-"
        },
        {
          "file": "platform/desktop/main.cpp",
          "changes": "2 +-"
        },
        {
          "file": "platform/desktop/main_macos.mm",
          "changes": "2 +-"
        },
        {
          "file": "tests/core_tests.cpp",
          "changes": "115 +++++++++++++++++-"
        }
      ]
    },
    {
      "tag": "v0.9.6",
      "date": "2026-12-13",
      "title": "GoldSrc Reborn v0.9.6",
      "prev_tag": "v0.9.5",
      "summary": "18 files changed, 1853 insertions(+), 52 deletions(-)",
      "commits": [
        "3ee4dd0 v0.9.6: Modern Launcher redesign, Friends tab, F10 Bug Reporter, GitHub Issue Forms & title bar fix"
      ],
      "touched_files": [
        {
          "file": ".github/ISSUE_TEMPLATE/bug_report.yml",
          "changes": "90 ++++"
        },
        {
          "file": ".github/ISSUE_TEMPLATE/config.yml",
          "changes": "8 +"
        },
        {
          "file": ".github/ISSUE_TEMPLATE/feature_request.yml",
          "changes": "27 +"
        },
        {
          "file": ".github/ISSUE_TEMPLATE/map_compatibility.yml",
          "changes": "41 ++"
        },
        {
          "file": ".github/pull_request_template.md",
          "changes": "11 +"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "2 +-"
        },
        {
          "file": "CONTRIBUTING.md",
          "changes": "19 +"
        },
        {
          "file": "README.md",
          "changes": "18 +-"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "33 ++"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "7 +-"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "11 +"
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "changes": "196 ++++++-"
        },
        {
          "file": "engine/ui/include/gsr/ui/hud_renderer.hpp",
          "changes": "104 ++++"
        },
        {
          "file": "engine/ui/src/hud_renderer.cpp",
          "changes": "718 +++++++++++++++++++++++++-"
        },
        {
          "file": "platform/android/app/build.gradle.kts",
          "changes": "4 +-"
        },
        {
          "file": "platform/desktop/main.cpp",
          "changes": "536 ++++++++++++++++++-"
        },
        {
          "file": "platform/desktop/main_macos.mm",
          "changes": "2 +-"
        },
        {
          "file": "tests/core_tests.cpp",
          "changes": "78 +++"
        }
      ]
    },
    {
      "tag": "v0.9.5",
      "date": "2026-12-13",
      "title": "GoldSrc Reborn v0.9.5",
      "prev_tag": "v0.9.4",
      "summary": "18 files changed, 1002 insertions(+), 157 deletions(-)",
      "commits": [
        "99d810f v0.9.5: Neutral Launcher, split configs, mouse scaling fix, 100 Hz physics & 16 HL1/CS 1.6 fixes"
      ],
      "touched_files": [
        {
          "file": "CMakeLists.txt",
          "changes": "2 +-"
        },
        {
          "file": "README.md",
          "changes": "19 +-"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "8 +-"
        },
        {
          "file": "engine/formats/include/gsr/formats/mdl10.hpp",
          "changes": "3 +-"
        },
        {
          "file": "engine/formats/src/mdl10.cpp",
          "changes": "14 +-"
        },
        {
          "file": "engine/physics/include/gsr/physics/player_move.hpp",
          "changes": "5 +"
        },
        {
          "file": "engine/physics/src/player_move.cpp",
          "changes": "63 +++-"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "29 ++"
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "changes": "351 ++++++++++++++++++++-"
        },
        {
          "file": "engine/ui/include/gsr/ui/hud_renderer.hpp",
          "changes": "8 +"
        },
        {
          "file": "engine/ui/src/hud_renderer.cpp",
          "changes": "177 ++++++++---"
        },
        {
          "file": "engine/world/include/gsr/world/mod_weapons.hpp",
          "changes": "3 +"
        },
        {
          "file": ".../world/include/gsr/world/world_simulation.hpp",
          "changes": "6 +"
        },
        {
          "file": "engine/world/src/world_simulation.cpp",
          "changes": "100 +++++-"
        },
        {
          "file": "platform/android/app/build.gradle.kts",
          "changes": "4 +-"
        },
        {
          "file": "platform/desktop/main.cpp",
          "changes": "239 +++++++++-----"
        },
        {
          "file": "platform/desktop/main_macos.mm",
          "changes": "2 +-"
        },
        {
          "file": "tests/core_tests.cpp",
          "changes": "126 +++++++-"
        }
      ]
    },
    {
      "tag": "v0.9.4",
      "date": "2026-12-13",
      "title": "GoldSrc Reborn v0.9.4 \u2014 Major CS 1.6 & HL1 QA Bugfix Pass",
      "prev_tag": "v0.9.3",
      "summary": "14 files changed, 469 insertions(+), 68 deletions(-)",
      "commits": [
        "bb3a16e v0.9.4: Fix 13 QA-reported CS 1.6 & HL1 gameplay, rendering, campaign & UI bugs"
      ],
      "touched_files": [
        {
          "file": "CMakeLists.txt",
          "changes": "2 +-"
        },
        {
          "file": "README.md",
          "changes": "26 ++-"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "6 +"
        },
        {
          "file": "engine/formats/include/gsr/formats/mdl10.hpp",
          "changes": "2 +"
        },
        {
          "file": "engine/formats/src/mdl10.cpp",
          "changes": "21 ++-"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "3 +"
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "changes": "205 +++++++++++++++++++--"
        },
        {
          "file": "engine/ui/src/hud_renderer.cpp",
          "changes": "5 +-"
        },
        {
          "file": ".../world/include/gsr/world/world_simulation.hpp",
          "changes": "4 +"
        },
        {
          "file": "engine/world/src/world_simulation.cpp",
          "changes": "134 ++++++++++++--"
        },
        {
          "file": "platform/android/app/build.gradle.kts",
          "changes": "4 +-"
        },
        {
          "file": "platform/desktop/main.cpp",
          "changes": "43 +++--"
        },
        {
          "file": "platform/desktop/main_macos.mm",
          "changes": "2 +-"
        },
        {
          "file": "tests/core_tests.cpp",
          "changes": "80 +++++++-"
        }
      ]
    },
    {
      "tag": "v0.9.3",
      "date": "2026-12-13",
      "title": "GoldSrc Reborn v0.9.3 \u2014 Classic CS 1.6 Create Server, Server Browser, Friends & gsr_relay (DLSS 5 temporarily removed)",
      "prev_tag": "v0.9.2",
      "summary": "27 files changed, 4420 insertions(+), 230 deletions(-)",
      "commits": [
        "776b7a6 v0.9.3: Classic CS 1.6 Create Server, 5-tab Server Browser, Friends & gsr_relay (temporarily remove DLSS 5)",
        "6af2c14 Add DLSS 5 Strength (structure/tone overdrive), Style, and Model controls in Graphics Settings",
        "af17476 docs: Update README and ROADMAP for v0.9.2 multi-RHI (Vulkan/DX12/Metal/DLSS 5)",
        "2cc34eb Guard against Streamline 2.12/2.13 vs 2.14+ sl::chi::ICompute ABI mismatch",
        "ce43db5 fix(dx12): complete DLSS 5 (kFeatureDLSS_NR) options, depth preservation, manual hooking & diagnostics"
      ],
      "touched_files": [
        {
          "file": "CMakeLists.txt",
          "changes": "20 +-"
        },
        {
          "file": "README.md",
          "changes": "53 +-"
        },
        {
          "file": "docs/FRIENDS_AND_INVITES.md",
          "changes": "2 +-"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "50 +-"
        },
        {
          "file": "engine/net/include/gsr/net/friends.hpp",
          "changes": "68 +-"
        },
        {
          "file": "engine/net/include/gsr/net/protocol.hpp",
          "changes": "21 +"
        },
        {
          "file": "engine/net/include/gsr/net/server.hpp",
          "changes": "11 +"
        },
        {
          "file": "engine/net/include/gsr/net/server_list_store.hpp",
          "changes": "86 ++"
        },
        {
          "file": "engine/net/src/client.cpp",
          "changes": "5 +-"
        },
        {
          "file": "engine/net/src/friends.cpp",
          "changes": "484 ++++++++++"
        },
        {
          "file": "engine/net/src/server.cpp",
          "changes": "35 +-"
        },
        {
          "file": "engine/net/src/server_list_store.cpp",
          "changes": "446 +++++++++"
        },
        {
          "file": "engine/rhi/include/gsr/rhi/rhi_types.hpp",
          "changes": "7 +"
        },
        {
          "file": "engine/rhi/src/dx12/dx12_device.cpp",
          "changes": "205 +++--"
        },
        {
          "file": "engine/rhi/src/dx12/streamline_dx12.cpp",
          "changes": "280 +++++-"
        },
        {
          "file": "engine/rhi/src/dx12/streamline_dx12.hpp",
          "changes": "23 +-"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "44 +-"
        },
        {
          "file": "engine/runtime/src/dialog_controller.cpp",
          "changes": "710 +++++++++++++++"
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "changes": "130 ++-"
        },
        {
          "file": "engine/ui/include/gsr/ui/multiplayer_dialogs.hpp",
          "changes": "284 ++++++"
        },
        {
          "file": "engine/ui/src/multiplayer_dialogs.cpp",
          "changes": "1059 ++++++++++++++++++++++"
        },
        {
          "file": "platform/android/app/build.gradle.kts",
          "changes": "4 +-"
        },
        {
          "file": "platform/desktop/main.cpp",
          "changes": "118 ++-"
        },
        {
          "file": "platform/desktop/main_macos.mm",
          "changes": "2 +-"
        },
        {
          "file": "tests/core_tests.cpp",
          "changes": "142 ++-"
        }
      ]
    },
    {
      "tag": "v0.9.2",
      "date": "2026-12-13",
      "title": "GoldSrc Reborn v0.9.2 - NVIDIA DLSS 5 (3D-Guided Neural Rendering)",
      "prev_tag": "v0.9.1",
      "summary": "21 files changed, 2686 insertions(+), 27 deletions(-)",
      "commits": [
        "2405d88 v0.9.2: Fix MSVC Mat4 identity, kBufferTypeMotionVectors, and mvec root signature",
        "29dea0f v0.9.2: NVIDIA DLSS 5 (3D-Guided Neural Rendering) via Streamline on DirectX 12"
      ],
      "touched_files": [
        {
          "file": "CMakeLists.txt",
          "changes": "6 +-"
        },
        {
          "file": "README.md",
          "changes": "18 +-"
        },
        {
          "file": "engine/rhi/include/gsr/rhi/rhi_device.hpp",
          "changes": "3 +"
        },
        {
          "file": "engine/rhi/include/gsr/rhi/rhi_types.hpp",
          "changes": "12 +"
        },
        {
          "file": "engine/rhi/src/dx12/dx12_device.cpp",
          "changes": "416 ++++++++++-"
        },
        {
          "file": "engine/rhi/src/dx12/streamline_dx12.cpp",
          "changes": "350 +++++++++"
        },
        {
          "file": "engine/rhi/src/dx12/streamline_dx12.hpp",
          "changes": "99 +++"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "3 +"
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "changes": "16 +-"
        },
        {
          "file": "platform/android/app/build.gradle.kts",
          "changes": "4 +-"
        },
        {
          "file": "platform/desktop/main.cpp",
          "changes": "29 +-"
        },
        {
          "file": "platform/desktop/main_macos.mm",
          "changes": "2 +-"
        },
        {
          "file": "tests/core_tests.cpp",
          "changes": "28 +-"
        },
        {
          "file": "third_party/streamline/include/sl_appidentity.h",
          "changes": "20 +"
        },
        {
          "file": "third_party/streamline/include/sl_consts.h",
          "changes": "260 +++++++"
        },
        {
          "file": "third_party/streamline/include/sl_core_api.h",
          "changes": "328 +++++++++"
        },
        {
          "file": "third_party/streamline/include/sl_core_types.h",
          "changes": "781 +++++++++++++++++++++"
        },
        {
          "file": ".../streamline/include/sl_device_wrappers.h",
          "changes": "20 +"
        },
        {
          "file": "third_party/streamline/include/sl_result.h",
          "changes": "77 ++"
        },
        {
          "file": "third_party/streamline/include/sl_struct.h",
          "changes": "142 ++++"
        },
        {
          "file": "third_party/streamline/include/sl_version.h",
          "changes": "99 +++"
        }
      ]
    },
    {
      "tag": "v0.9.1",
      "date": "2026-12-12",
      "title": "GoldSrc Reborn v0.9.1 - In-Settings Renderer Backend Selector",
      "prev_tag": "",
      "summary": "9 files changed, 303 insertions(+), 31 deletions(-)",
      "commits": [
        "bd81cb8 v0.9.1: In-settings renderer backend selector (DirectX 12 / Vulkan / Metal)",
        "781319f v0.9.0: DirectX 12 & Metal RHI backends, macOS Cocoa host, unified-memory Vulkan fast path, cl_showfps, net_graph 0..3 & resolution switching",
        "676c5d7 v0.8.21: Vulkan batched uploads & mipmaps, DEVICE_LOCAL world buffers, frustum culling, batch merging & zero-alloc skinning/AI",
        "1147f3a v0.8.20: Animated CS 1.6 bot models, NavGraph A* tactical AI, live graphics settings & desktop fullscreen",
        "1231932 v0.8.19: Full-codebase audit fixes across CS bots/C4/hostages/economy, radar/HUD, Vulkan/shaders/formats, physics/HL1, netcode/voice/audio, desktop/Android & compat",
        "d959aa3 v0.8.18: Playtest bugfixes \u2014 right-handed viewmodels, lethal C4 & real w_*.mdl models, 3D explosions, edge-triggered jump, team-change death & buyzone enforcement",
        "f432893 Fix Win32 win_mic scope and Android state_mutex voice queue for v0.8.17",
        "97a5974 v0.8.17: Offline CS bots, bomb/hostage objectives, grenades, buyzones & voice chat",
        "ed8042f v0.8.16: Auto-Audio, CS Round Spawn Reset, Authentic CS Movement, Raw Input & Android Mod Auto-Detect",
        "c36a2c3 docs: update README.md with v0.8.15 original HL1 & CS 1.6 UI highlights",
        "687cad7 v0.8.15: Original Half-Life 1 & Counter-Strike 1.6 VGUI2 & HUD Sprite UI",
        "8c128cc v0.8.14: Universal GoldSrc Mod Auto-Loader, MDL-Driven Weapons & Counter-Strike 1.6 Runtime"
      ],
      "touched_files": [
        {
          "file": "CMakeLists.txt",
          "changes": "2 +-"
        },
        {
          "file": "README.md",
          "changes": "18 ++--"
        },
        {
          "file": "engine/rhi/include/gsr/rhi/rhi_types.hpp",
          "changes": "39 ++++++++"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "3 +"
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "changes": "1 +"
        },
        {
          "file": "platform/android/app/build.gradle.kts",
          "changes": "4 +-"
        },
        {
          "file": "platform/desktop/main.cpp",
          "changes": "127 ++++++++++++++++++++++----"
        },
        {
          "file": "platform/desktop/main_macos.mm",
          "changes": "98 +++++++++++++++++++-"
        },
        {
          "file": "tests/core_tests.cpp",
          "changes": "42 ++++++++-"
        }
      ]
    }
  ]
};
