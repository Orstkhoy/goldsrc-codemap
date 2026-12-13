window.CODEMAP_DATA = {
  "repo_name": "goldsrc-reborn",
  "generated_at": "2026-12-13 21:45 UTC",
  "head_sha": "0598876",
  "latest_tag": "v0.9.7",
  "totals": {
    "files": 110,
    "lines": 71122,
    "modules": 19,
    "symbols": 1345
  },
  "modules": [
    {
      "id": "engine/world",
      "title": "World Simulation, Weapons & CS 1.6 Match",
      "layer": "Gameplay",
      "summary": "Interactive BSP brush entities (doors, buttons, trams, trigger_hurt, multi_manager), HL1/CS 1.6 weapon arsenals, projectiles, CS 1.6 round/economy/C4/hostage/bot logic.",
      "file_count": 8,
      "total_lines": 12028,
      "files": [
        "engine/world/include/gsr/world/cs_match.hpp",
        "engine/world/include/gsr/world/mod_weapons.hpp",
        "engine/world/include/gsr/world/weapons.hpp",
        "engine/world/include/gsr/world/world_simulation.hpp",
        "engine/world/src/cs_match.cpp",
        "engine/world/src/mod_weapons.cpp",
        "engine/world/src/weapons.cpp",
        "engine/world/src/world_simulation.cpp"
      ],
      "depends_on": [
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
      "id": "engine/rhi",
      "title": "Render Hardware Interface (RHI)",
      "layer": "Graphics",
      "summary": "Multi-backend GPU abstraction with native Vulkan, DirectX 12, Apple Metal, and headless Null implementations for BSP worlds, lightmaps, dynamic MDL entities, viewmodels, and 2D UI.",
      "file_count": 14,
      "total_lines": 10914,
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
      "id": "engine/runtime",
      "title": "Engine Runtime & Main Loop",
      "layer": "Core Runtime",
      "summary": "Central orchestrator tying together input, fixed-step physics, world simulation, CS 1.6 match state, multiplayer client/server sync, audio, HUD, and RHI frame submission.",
      "file_count": 3,
      "total_lines": 9576,
      "files": [
        "engine/runtime/include/gsr/runtime/engine.hpp",
        "engine/runtime/src/dialog_controller.cpp",
        "engine/runtime/src/engine.cpp"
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
      "id": "engine/net",
      "title": "Multiplayer Netcode, Server Browser & Friends",
      "layer": "Networking",
      "summary": "Authoritative UDP NetServer and predictive NetClient with 100 Hz UserCmds, snapshot interpolation, lag compensation, ADPCM voice chat, server list persistence, and Friends/Invite codes.",
      "file_count": 15,
      "total_lines": 5968,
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
      "total_lines": 5854,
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
      "file_count": 2,
      "total_lines": 5341,
      "files": [
        "platform/desktop/main.cpp",
        "platform/desktop/main_macos.mm"
      ],
      "depends_on": [
        "engine/core",
        "engine/runtime"
      ],
      "used_by": []
    },
    {
      "id": "tests",
      "title": "Automated Regression & Unit Test Suite",
      "layer": "Quality",
      "summary": "Fast (<1s) C++20 CTest suite verifying BSP/MDL parsing, physics parity, CS 1.6 & HL1 DM gameplay rules, multiplayer netcode, and hotfix regressions.",
      "file_count": 2,
      "total_lines": 4640,
      "files": [
        "tests/core_tests.cpp",
        "tests/test_game_dll.cpp"
      ],
      "depends_on": [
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
      "id": "engine/ui",
      "title": "HUD Renderer & VGUI2 Multiplayer Dialogs",
      "layer": "UI",
      "summary": "Crisp anti-aliased stroke font atlas, HL1/CS 1.6 HUD, buy menu, scoreboard, net_graph, and classic tabbed Create Server / Find Servers / Friends VGUI2 dialogs.",
      "file_count": 4,
      "total_lines": 4257,
      "files": [
        "engine/ui/include/gsr/ui/hud_renderer.hpp",
        "engine/ui/include/gsr/ui/multiplayer_dialogs.hpp",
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
      "id": "platform/android",
      "title": "Android App & Touch Controls",
      "layer": "Platform",
      "summary": "Kotlin/JNI Android host activity, Vulkan surface lifecycle, SAF game-folder picker, and mobile touch overlay targeting arm64-v8a.",
      "file_count": 2,
      "total_lines": 3520,
      "files": [
        "platform/android/app/src/main/cpp/android_main.cpp",
        "platform/android/app/src/main/java/com/goldsrcreborn/app/MainActivity.kt"
      ],
      "depends_on": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ],
      "used_by": []
    },
    {
      "id": "engine/compat",
      "title": "GoldSrc Mod Compatibility Bridges",
      "layer": "Compatibility",
      "summary": "Client/server ABI bridge scaffolding for Half-Life 1 and Counter-Strike 1.6 mod conventions and cvar/command compatibility.",
      "file_count": 5,
      "total_lines": 2116,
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
      "total_lines": 1775,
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
        "engine/net",
        "engine/runtime",
        "engine/world",
        "tests"
      ]
    },
    {
      "id": "engine/audio",
      "title": "Audio Mixer & Spatial Sound",
      "layer": "Audio",
      "summary": "WAV parser and real-time software mixer for 3D spatialized sound effects, footsteps, weapon fire, ambient loops, and multiplayer voice playback.",
      "file_count": 4,
      "total_lines": 1624,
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
      "id": "engine/core",
      "title": "Core Utilities (VFS, CVars, Jobs, Logging)",
      "layer": "Foundation",
      "summary": "Foundational types, virtual filesystem (mod overlay + PAK/loose files), console cvar/command registry, thread pool job system, and structured logging.",
      "file_count": 10,
      "total_lines": 1165,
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
      "id": "(root)",
      "title": "(root)",
      "layer": "Other",
      "summary": "Repository support files and configuration.",
      "file_count": 5,
      "total_lines": 992,
      "files": [
        "AGENTS.md",
        "CHANGELOG.md",
        "CMakeLists.txt",
        "CONTRIBUTING.md",
        "README.md"
      ],
      "depends_on": [],
      "used_by": []
    },
    {
      "id": "docs",
      "title": "Project Documentation",
      "layer": "Docs",
      "summary": "Architecture notes, compatibility/playability status, roadmap, friends/invites specification, and pre-release checklists.",
      "file_count": 6,
      "total_lines": 465,
      "files": [
        "docs/ARCHITECTURE.md",
        "docs/COMPATIBILITY.md",
        "docs/FRIENDS_AND_INVITES.md",
        "docs/PLAYTEST_CHECKLIST.md",
        "docs/ROADMAP.md",
        "docs/archive/PRE_V090_PLAN.md"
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
      "total_lines": 439,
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
      "id": "tools",
      "title": "Standalone Tools (`gsr_relay`, Test Map Exporter)",
      "layer": "Tools",
      "summary": "Zero-dependency self-hostable UDP relay & friends presence server (`gsr_relay`) and synthetic BSP test map generator.",
      "file_count": 2,
      "total_lines": 302,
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
      "id": "shaders",
      "title": "shaders",
      "layer": "Other",
      "summary": "Repository support files and configuration.",
      "file_count": 2,
      "total_lines": 86,
      "files": [
        "shaders/README.md",
        "shaders/world/bsp_world.hlsl"
      ],
      "depends_on": [],
      "used_by": []
    },
    {
      "id": "cmake",
      "title": "cmake",
      "layer": "Other",
      "summary": "Repository support files and configuration.",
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
      "path": "engine/runtime/src/engine.cpp",
      "module": "engine/runtime",
      "lines": 8250,
      "symbol_count": 127
    },
    {
      "path": "tests/core_tests.cpp",
      "module": "tests",
      "lines": 4452,
      "symbol_count": 55
    },
    {
      "path": "engine/rhi/src/vulkan/vk_device.cpp",
      "module": "engine/rhi",
      "lines": 4282,
      "symbol_count": 85
    },
    {
      "path": "engine/world/src/world_simulation.cpp",
      "module": "engine/world",
      "lines": 4243,
      "symbol_count": 64
    },
    {
      "path": "platform/desktop/main.cpp",
      "module": "platform/desktop",
      "lines": 3495,
      "symbol_count": 42
    },
    {
      "path": "engine/rhi/src/dx12/dx12_device.cpp",
      "module": "engine/rhi",
      "lines": 3206,
      "symbol_count": 87
    },
    {
      "path": "engine/world/src/cs_match.cpp",
      "module": "engine/world",
      "lines": 3094,
      "symbol_count": 56
    },
    {
      "path": "engine/ui/src/hud_renderer.cpp",
      "module": "engine/ui",
      "lines": 2517,
      "symbol_count": 29
    },
    {
      "path": "platform/android/app/src/main/java/com/goldsrcreborn/app/MainActivity.kt",
      "module": "platform/android",
      "lines": 2417,
      "symbol_count": 47
    },
    {
      "path": "engine/world/src/mod_weapons.cpp",
      "module": "engine/world",
      "lines": 2381,
      "symbol_count": 42
    },
    {
      "path": "engine/rhi/src/metal/metal_device.mm",
      "module": "engine/rhi",
      "lines": 2083,
      "symbol_count": 41
    },
    {
      "path": "platform/desktop/main_macos.mm",
      "module": "platform/desktop",
      "lines": 1846,
      "symbol_count": 19
    },
    {
      "path": "engine/net/src/server.cpp",
      "module": "engine/net",
      "lines": 1637,
      "symbol_count": 41
    },
    {
      "path": "engine/formats/include/gsr/formats/vgui_resources.hpp",
      "module": "engine/formats",
      "lines": 1358,
      "symbol_count": 26
    },
    {
      "path": "engine/formats/src/bsp30.cpp",
      "module": "engine/formats",
      "lines": 1329,
      "symbol_count": 19
    }
  ],
  "files": [
    {
      "path": "AGENTS.md",
      "module": "(root)",
      "lines": 104,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "CHANGELOG.md",
      "module": "(root)",
      "lines": 178,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "CMakeLists.txt",
      "module": "(root)",
      "lines": 459,
      "ext": ".txt",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "CONTRIBUTING.md",
      "module": "(root)",
      "lines": 29,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "README.md",
      "module": "(root)",
      "lines": 222,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": ".github/pull_request_template.md",
      "module": ".github",
      "lines": 11,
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
      "lines": 8,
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
      "lines": 94,
      "ext": ".yml",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": ".github/workflows/release.yml",
      "module": ".github",
      "lines": 168,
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
      "lines": 44,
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
      "path": "docs/FRIENDS_AND_INVITES.md",
      "module": "docs",
      "lines": 29,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "docs/PLAYTEST_CHECKLIST.md",
      "module": "docs",
      "lines": 21,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "docs/ROADMAP.md",
      "module": "docs",
      "lines": 231,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "docs/archive/PRE_V090_PLAN.md",
      "module": "docs",
      "lines": 96,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "engine/audio/include/gsr/audio/audio_engine.hpp",
      "module": "engine/audio",
      "lines": 149,
      "ext": ".hpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "backend_name",
          "line": 88,
          "doc": "",
          "span": 62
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
      "lines": 960,
      "ext": ".cpp",
      "symbol_count": 29,
      "symbols": [
        {
          "name": "start",
          "line": 68,
          "doc": "",
          "span": 23
        },
        {
          "name": "AAudioStream_getChannelCount",
          "line": 91,
          "doc": "",
          "span": 17
        },
        {
          "name": "stop",
          "line": 108,
          "doc": "",
          "span": 8
        },
        {
          "name": "reopen_if_needed",
          "line": 116,
          "doc": "",
          "span": 26
        },
        {
          "name": "start",
          "line": 142,
          "doc": "",
          "span": 44
        },
        {
          "name": "run_loop",
          "line": 186,
          "doc": "",
          "span": 27
        },
        {
          "name": "stop",
          "line": 213,
          "doc": "",
          "span": 44
        },
        {
          "name": "start",
          "line": 257,
          "doc": "",
          "span": 89
        },
        {
          "name": "stop",
          "line": 346,
          "doc": "",
          "span": 43
        },
        {
          "name": "AudioEngine::normalize_key",
          "line": 389,
          "doc": "",
          "span": 13
        },
        {
          "name": "AudioEngine::initialize",
          "line": 402,
          "doc": "",
          "span": 31
        },
        {
          "name": "AudioEngine::shutdown",
          "line": 433,
          "doc": "",
          "span": 20
        },
        {
          "name": "AudioEngine::register_builtin_clips",
          "line": 453,
          "doc": "",
          "span": 30
        },
        {
          "name": "AudioEngine::register_clip",
          "line": 483,
          "doc": "",
          "span": 14
        },
        {
          "name": "AudioEngine::load_wav_bytes",
          "line": 497,
          "doc": "",
          "span": 9
        },
        {
          "name": "AudioEngine::clear_external_clips",
          "line": 506,
          "doc": "",
          "span": 16
        },
        {
          "name": "AudioEngine::has_clip",
          "line": 522,
          "doc": "",
          "span": 5
        },
        {
          "name": "AudioEngine::clip_duration_seconds",
          "line": 527,
          "doc": "",
          "span": 9
        },
        {
          "name": "AudioEngine::set_master_volume",
          "line": 536,
          "doc": "",
          "span": 5
        },
        {
          "name": "AudioEngine::set_voice_scale",
          "line": 541,
          "doc": "",
          "span": 5
        },
        {
          "name": "AudioEngine::maybe_reopen_backend",
          "line": 546,
          "doc": "",
          "span": 8
        },
        {
          "name": "AudioEngine::update_listener",
          "line": 554,
          "doc": "",
          "span": 11
        },
        {
          "name": "AudioEngine::play",
          "line": 565,
          "doc": "",
          "span": 109
        },
        {
          "name": "AudioEngine::stop_voice",
          "line": 674,
          "doc": "",
          "span": 16
        },
        {
          "name": "AudioEngine::stop_all",
          "line": 690,
          "doc": "",
          "span": 19
        },
        {
          "name": "AudioEngine::push_voice_pcm",
          "line": 709,
          "doc": "",
          "span": 4
        },
        {
          "name": "AudioEngine::push_voice_pcm",
          "line": 713,
          "doc": "",
          "span": 49
        },
        {
          "name": "AudioEngine::active_voice_count",
          "line": 762,
          "doc": "",
          "span": 9
        },
        {
          "name": "AudioEngine::mix_stereo_f32",
          "line": 771,
          "doc": "",
          "span": 190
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
      "lines": 458,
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
          "span": 108
        },
        {
          "name": "synth_footstep",
          "line": 152,
          "doc": "",
          "span": 41
        },
        {
          "name": "synth_jump",
          "line": 193,
          "doc": "",
          "span": 16
        },
        {
          "name": "synth_land",
          "line": 209,
          "doc": "",
          "span": 20
        },
        {
          "name": "synth_water_splash",
          "line": 229,
          "doc": "",
          "span": 18
        },
        {
          "name": "synth_button_beep",
          "line": 247,
          "doc": "",
          "span": 17
        },
        {
          "name": "synth_door_slide",
          "line": 264,
          "doc": "",
          "span": 21
        },
        {
          "name": "synth_teleport",
          "line": 285,
          "doc": "",
          "span": 18
        },
        {
          "name": "synth_ambient_hum",
          "line": 303,
          "doc": "",
          "span": 22
        },
        {
          "name": "synth_crowbar_swing",
          "line": 325,
          "doc": "",
          "span": 18
        },
        {
          "name": "synth_crowbar_hit",
          "line": 343,
          "doc": "",
          "span": 18
        },
        {
          "name": "synth_gunshot",
          "line": 361,
          "doc": "",
          "span": 22
        },
        {
          "name": "synth_reload_click",
          "line": 383,
          "doc": "",
          "span": 20
        },
        {
          "name": "synth_pickup_chime",
          "line": 403,
          "doc": "",
          "span": 17
        },
        {
          "name": "synth_breakable_shatter",
          "line": 420,
          "doc": "",
          "span": 21
        },
        {
          "name": "synth_player_pain",
          "line": 441,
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
      "symbol_count": 0,
      "symbols": [],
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
      "lines": 478,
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
          "span": 14
        },
        {
          "name": "ClientBridge::frame",
          "line": 214,
          "doc": "",
          "span": 15
        },
        {
          "name": "ClientBridge::redraw",
          "line": 229,
          "doc": "",
          "span": 10
        },
        {
          "name": "ClientBridge::api_spr_load",
          "line": 239,
          "doc": "=============================================================================",
          "span": 20
        },
        {
          "name": "ClientBridge::api_spr_frames",
          "line": 259,
          "doc": "",
          "span": 6
        },
        {
          "name": "ClientBridge::api_spr_height",
          "line": 265,
          "doc": "",
          "span": 6
        },
        {
          "name": "ClientBridge::api_spr_width",
          "line": 271,
          "doc": "",
          "span": 6
        },
        {
          "name": "ClientBridge::api_spr_set",
          "line": 277,
          "doc": "",
          "span": 9
        },
        {
          "name": "ClientBridge::api_spr_draw",
          "line": 286,
          "doc": "",
          "span": 38
        },
        {
          "name": "ClientBridge::api_spr_draw_holes",
          "line": 324,
          "doc": "",
          "span": 4
        },
        {
          "name": "ClientBridge::api_spr_draw_additive",
          "line": 328,
          "doc": "",
          "span": 38
        },
        {
          "name": "ClientBridge::api_fill_rgba",
          "line": 366,
          "doc": "",
          "span": 12
        },
        {
          "name": "ClientBridge::api_get_screen_info",
          "line": 378,
          "doc": "",
          "span": 12
        },
        {
          "name": "ClientBridge::api_draw_console_string",
          "line": 390,
          "doc": "",
          "span": 10
        },
        {
          "name": "ClientBridge::api_draw_set_text_color",
          "line": 400,
          "doc": "",
          "span": 8
        },
        {
          "name": "ClientBridge::api_hook_user_msg",
          "line": 408,
          "doc": "",
          "span": 7
        },
        {
          "name": "ClientBridge::api_client_cmd",
          "line": 415,
          "doc": "",
          "span": 7
        },
        {
          "name": "ClientBridge::api_console_print",
          "line": 422,
          "doc": "",
          "span": 5
        },
        {
          "name": "ClientBridge::api_get_cvar_float",
          "line": 427,
          "doc": "",
          "span": 5
        },
        {
          "name": "ClientBridge::api_get_cvar_string",
          "line": 432,
          "doc": "",
          "span": 9
        },
        {
          "name": "ClientBridge::api_cvar_set_value",
          "line": 441,
          "doc": "",
          "span": 5
        },
        {
          "name": "ClientBridge::api_play_sound",
          "line": 446,
          "doc": "",
          "span": 5
        },
        {
          "name": "ClientBridge::api_get_client_time",
          "line": 451,
          "doc": "",
          "span": 5
        },
        {
          "name": "ClientBridge::api_studio_calloc",
          "line": 456,
          "doc": "",
          "span": 15
        },
        {
          "name": "ClientBridge::api_event_play_sound",
          "line": 471,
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
      "lines": 964,
      "ext": ".cpp",
      "symbol_count": 57,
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
          "span": 59
        },
        {
          "name": "open_shared_lib",
          "line": 97,
          "doc": "",
          "span": 17
        },
        {
          "name": "lookup_symbol",
          "line": 114,
          "doc": "",
          "span": 9
        },
        {
          "name": "close_shared_lib",
          "line": 123,
          "doc": "",
          "span": 14
        },
        {
          "name": "prev",
          "line": 137,
          "doc": "",
          "span": 19
        },
        {
          "name": "ServerBridge::reset_edicts",
          "line": 156,
          "doc": "",
          "span": 14
        },
        {
          "name": "ServerBridge::alloc_string",
          "line": 170,
          "doc": "",
          "span": 19
        },
        {
          "name": "ServerBridge::string_from_index",
          "line": 189,
          "doc": "",
          "span": 7
        },
        {
          "name": "ServerBridge::edict_at",
          "line": 196,
          "doc": "",
          "span": 5
        },
        {
          "name": "ServerBridge::active_edict_count",
          "line": 201,
          "doc": "",
          "span": 8
        },
        {
          "name": "ServerBridge::take_user_messages",
          "line": 209,
          "doc": "",
          "span": 6
        },
        {
          "name": "ServerBridge::sync_registered_cvars",
          "line": 215,
          "doc": "",
          "span": 13
        },
        {
          "name": "ServerBridge::sync_registered_cvar",
          "line": 228,
          "doc": "",
          "span": 13
        },
        {
          "name": "ServerBridge::populate_enginefuncs",
          "line": 241,
          "doc": "",
          "span": 42
        },
        {
          "name": "ServerBridge::load_library",
          "line": 283,
          "doc": "",
          "span": 78
        },
        {
          "name": "ServerBridge::deactivate_map",
          "line": 361,
          "doc": "",
          "span": 27
        },
        {
          "name": "ServerBridge::unload",
          "line": 388,
          "doc": "",
          "span": 77
        },
        {
          "name": "ServerBridge::tick",
          "line": 465,
          "doc": "",
          "span": 28
        },
        {
          "name": "ServerBridge::create_edict_internal",
          "line": 493,
          "doc": "",
          "span": 14
        },
        {
          "name": "ServerBridge::free_edict_internal",
          "line": 507,
          "doc": "",
          "span": 17
        },
        {
          "name": "ServerBridge::api_precache_model",
          "line": 524,
          "doc": "=============================================================================",
          "span": 10
        },
        {
          "name": "ServerBridge::api_precache_sound",
          "line": 534,
          "doc": "",
          "span": 10
        },
        {
          "name": "ServerBridge::api_set_model",
          "line": 544,
          "doc": "",
          "span": 7
        },
        {
          "name": "ServerBridge::api_model_index",
          "line": 551,
          "doc": "",
          "span": 9
        },
        {
          "name": "ServerBridge::api_set_size",
          "line": 560,
          "doc": "",
          "span": 9
        },
        {
          "name": "ServerBridge::api_set_origin",
          "line": 569,
          "doc": "",
          "span": 7
        },
        {
          "name": "ServerBridge::api_emit_sound",
          "line": 576,
          "doc": "",
          "span": 9
        },
        {
          "name": "ServerBridge::api_emit_ambient_sound",
          "line": 585,
          "doc": "",
          "span": 9
        },
        {
          "name": "ServerBridge::api_trace_line",
          "line": 594,
          "doc": "",
          "span": 4
        },
        {
          "name": "ServerBridge::api_trace_hull",
          "line": 598,
          "doc": "",
          "span": 86
        },
        {
          "name": "ServerBridge::api_point_contents",
          "line": 684,
          "doc": "",
          "span": 6
        },
        {
          "name": "ServerBridge::api_create_entity",
          "line": 690,
          "doc": "",
          "span": 5
        },
        {
          "name": "ServerBridge::api_remove_entity",
          "line": 695,
          "doc": "",
          "span": 5
        },
        {
          "name": "ServerBridge::api_create_named_entity",
          "line": 700,
          "doc": "",
          "span": 8
        },
        {
          "name": "ServerBridge::api_find_entity_in_sphere",
          "line": 708,
          "doc": "",
          "span": 28
        },
        {
          "name": "ServerBridge::api_find_entity_by_string",
          "line": 736,
          "doc": "",
          "span": 48
        },
        {
          "name": "ServerBridge::api_index_of_edict",
          "line": 784,
          "doc": "",
          "span": 13
        },
        {
          "name": "ServerBridge::api_pentity_of_ent_index",
          "line": 797,
          "doc": "",
          "span": 6
        },
        {
          "name": "ServerBridge::api_alloc_string",
          "line": 803,
          "doc": "",
          "span": 5
        },
        {
          "name": "ServerBridge::api_sz_from_index",
          "line": 808,
          "doc": "",
          "span": 5
        },
        {
          "name": "ServerBridge::api_cvar_register",
          "line": 813,
          "doc": "",
          "span": 23
        },
        {
          "name": "ServerBridge::api_cvar_get_float",
          "line": 836,
          "doc": "",
          "span": 6
        },
        {
          "name": "ServerBridge::api_cvar_get_string",
          "line": 842,
          "doc": "",
          "span": 9
        },
        {
          "name": "ServerBridge::api_cvar_set_float",
          "line": 851,
          "doc": "",
          "span": 7
        },
        {
          "name": "ServerBridge::api_cvar_set_string",
          "line": 858,
          "doc": "",
          "span": 7
        },
        {
          "name": "ServerBridge::api_alert_message",
          "line": 865,
          "doc": "",
          "span": 11
        },
        {
          "name": "ServerBridge::api_server_print",
          "line": 876,
          "doc": "",
          "span": 7
        },
        {
          "name": "ServerBridge::api_reg_user_msg",
          "line": 883,
          "doc": "",
          "span": 10
        },
        {
          "name": "ServerBridge::api_message_begin",
          "line": 893,
          "doc": "",
          "span": 19
        },
        {
          "name": "ServerBridge::api_message_end",
          "line": 912,
          "doc": "",
          "span": 8
        },
        {
          "name": "ServerBridge::api_write_byte",
          "line": 920,
          "doc": "",
          "span": 6
        },
        {
          "name": "ServerBridge::api_write_short",
          "line": 926,
          "doc": "",
          "span": 9
        },
        {
          "name": "ServerBridge::api_write_long",
          "line": 935,
          "doc": "",
          "span": 8
        },
        {
          "name": "ServerBridge::api_write_string",
          "line": 943,
          "doc": "",
          "span": 9
        },
        {
          "name": "ServerBridge::api_change_level",
          "line": 952,
          "doc": "",
          "span": 7
        },
        {
          "name": "ServerBridge::api_time",
          "line": 959,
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
      "lines": 69,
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
      "lines": 149,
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
          "span": 23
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
      "lines": 32,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/core/src/cvar.cpp",
      "module": "engine/core",
      "lines": 273,
      "ext": ".cpp",
      "symbol_count": 18,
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
          "span": 15
        },
        {
          "name": "Console::to_lower",
          "line": 37,
          "doc": "",
          "span": 9
        },
        {
          "name": "Console::update_parsed_values",
          "line": 46,
          "doc": "",
          "span": 12
        },
        {
          "name": "iequals_ascii",
          "line": 58,
          "doc": "",
          "span": 23
        },
        {
          "name": "Console::register_cvar",
          "line": 81,
          "doc": "",
          "span": 14
        },
        {
          "name": "Console::register_command",
          "line": 95,
          "doc": "",
          "span": 6
        },
        {
          "name": "Console::find_cvar",
          "line": 101,
          "doc": "",
          "span": 6
        },
        {
          "name": "Console::find_cvar",
          "line": 107,
          "doc": "",
          "span": 6
        },
        {
          "name": "Console::set_cvar",
          "line": 113,
          "doc": "",
          "span": 11
        },
        {
          "name": "Console::get_float",
          "line": 124,
          "doc": "",
          "span": 6
        },
        {
          "name": "Console::get_int",
          "line": 130,
          "doc": "",
          "span": 6
        },
        {
          "name": "Console::get_bool",
          "line": 136,
          "doc": "",
          "span": 6
        },
        {
          "name": "Console::get_string",
          "line": 142,
          "doc": "",
          "span": 6
        },
        {
          "name": "Console::print",
          "line": 148,
          "doc": "",
          "span": 9
        },
        {
          "name": "Console::tokenize_command",
          "line": 157,
          "doc": "",
          "span": 24
        },
        {
          "name": "Console::execute_line",
          "line": 181,
          "doc": "",
          "span": 67
        },
        {
          "name": "Console::execute_config",
          "line": 248,
          "doc": "",
          "span": 26
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/core/src/job_system.cpp",
      "module": "engine/core",
      "lines": 85,
      "ext": ".cpp",
      "symbol_count": 4,
      "symbols": [
        {
          "name": "JobSystem::enqueue",
          "line": 32,
          "doc": "",
          "span": 8
        },
        {
          "name": "JobSystem::wait_idle",
          "line": 40,
          "doc": "",
          "span": 7
        },
        {
          "name": "JobSystem::worker_loop",
          "line": 47,
          "doc": "",
          "span": 20
        },
        {
          "name": "~ActiveJobGuard",
          "line": 67,
          "doc": "",
          "span": 19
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
      "lines": 330,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "ascii_lower_byte",
          "line": 16,
          "doc": "",
          "span": 6
        },
        {
          "name": "iequals_u8_ascii",
          "line": 22,
          "doc": "",
          "span": 208
        },
        {
          "name": "Vfs::mount_directory",
          "line": 230,
          "doc": "",
          "span": 3
        },
        {
          "name": "std::stable_sort",
          "line": 233,
          "doc": "",
          "span": 5
        },
        {
          "name": "Vfs::clear_mounts",
          "line": 238,
          "doc": "",
          "span": 5
        },
        {
          "name": "Vfs::mount_count",
          "line": 243,
          "doc": "",
          "span": 5
        },
        {
          "name": "Vfs::exists",
          "line": 248,
          "doc": "",
          "span": 21
        },
        {
          "name": "Vfs::read_file",
          "line": 269,
          "doc": "",
          "span": 62
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/formats/include/gsr/formats/bsp30.hpp",
      "module": "engine/formats",
      "lines": 204,
      "ext": ".hpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "valid",
          "line": 155,
          "doc": "",
          "span": 50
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
      "lines": 555,
      "ext": ".hpp",
      "symbol_count": 22,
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
          "span": 58
        },
        {
          "name": "manifest_icontains",
          "line": 212,
          "doc": "",
          "span": 6
        },
        {
          "name": "manifest_icontains",
          "line": 218,
          "doc": "",
          "span": 5
        },
        {
          "name": "manifest_icontains",
          "line": 223,
          "doc": "",
          "span": 4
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
          "span": 15
        },
        {
          "name": "manifest_icontains",
          "line": 262,
          "doc": "",
          "span": 10
        },
        {
          "name": "manifest_icontains",
          "line": 272,
          "doc": "",
          "span": 12
        },
        {
          "name": "manifest_icontains",
          "line": 284,
          "doc": "",
          "span": 29
        },
        {
          "name": "manifest_icontains",
          "line": 313,
          "doc": "",
          "span": 88
        },
        {
          "name": "detect_mod_manifest",
          "line": 401,
          "doc": "<game_folder.parent_path()>/<fallback_dir> if that directory exists and differs from game_folder.",
          "span": 155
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
      "lines": 1358,
      "ext": ".hpp",
      "symbol_count": 26,
      "symbols": [
        {
          "name": "find",
          "line": 95,
          "doc": "",
          "span": 17
        },
        {
          "name": "vgui_rgb",
          "line": 112,
          "doc": "",
          "span": 9
        },
        {
          "name": "vgui_ascii_lower",
          "line": 121,
          "doc": "",
          "span": 7
        },
        {
          "name": "vgui_is_upper",
          "line": 128,
          "doc": "",
          "span": 4
        },
        {
          "name": "vgui_is_lower",
          "line": 132,
          "doc": "",
          "span": 4
        },
        {
          "name": "vgui_is_space",
          "line": 136,
          "doc": "",
          "span": 4
        },
        {
          "name": "vgui_to_lower",
          "line": 140,
          "doc": "",
          "span": 9
        },
        {
          "name": "vgui_iequals",
          "line": 149,
          "doc": "",
          "span": 12
        },
        {
          "name": "vgui_istarts_with",
          "line": 161,
          "doc": "",
          "span": 7
        },
        {
          "name": "vgui_strip_bom",
          "line": 168,
          "doc": "",
          "span": 10
        },
        {
          "name": "vgui_parse_i32",
          "line": 178,
          "doc": "",
          "span": 15
        },
        {
          "name": "vgui_parse_u32",
          "line": 193,
          "doc": "",
          "span": 15
        },
        {
          "name": "vgui_parse_rgba_tuple",
          "line": 208,
          "doc": "",
          "span": 79
        },
        {
          "name": "vgui_tokenize_kv",
          "line": 287,
          "doc": "",
          "span": 70
        },
        {
          "name": "vgui_iequals",
          "line": 357,
          "doc": "",
          "span": 4
        },
        {
          "name": "vgui_iequals",
          "line": 361,
          "doc": "",
          "span": 144
        },
        {
          "name": "vgui_skip_kv_block",
          "line": 505,
          "doc": "",
          "span": 16
        },
        {
          "name": "vgui_is_truthy",
          "line": 521,
          "doc": "",
          "span": 52
        },
        {
          "name": "default_vgui_scheme",
          "line": 573,
          "doc": "",
          "span": 131
        },
        {
          "name": "localize_vgui_token",
          "line": 704,
          "doc": "",
          "span": 56
        },
        {
          "name": "parse_game_menu_res",
          "line": 760,
          "doc": "",
          "span": 77
        },
        {
          "name": "default_game_menu_entries",
          "line": 837,
          "doc": "",
          "span": 25
        },
        {
          "name": "parse_background_layout",
          "line": 862,
          "doc": "",
          "span": 26
        },
        {
          "name": "detail::vgui_line_next_token",
          "line": 888,
          "doc": "",
          "span": 132
        },
        {
          "name": "parse_hud_sprite_defs",
          "line": 1020,
          "doc": "",
          "span": 163
        },
        {
          "name": "std::sort",
          "line": 1183,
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
      "lines": 1329,
      "ext": ".cpp",
      "symbol_count": 19,
      "symbols": [
        {
          "name": "read_le",
          "line": 25,
          "doc": "",
          "span": 8
        },
        {
          "name": "goldsrc_to_yup",
          "line": 33,
          "doc": "Determinant is +1, preserving triangle handedness.",
          "span": 4
        },
        {
          "name": "yup_to_goldsrc",
          "line": 37,
          "doc": "",
          "span": 46
        },
        {
          "name": "parse_entity_lump",
          "line": 83,
          "doc": "",
          "span": 60
        },
        {
          "name": "sanitize_f32",
          "line": 143,
          "doc": "",
          "span": 8
        },
        {
          "name": "parse_strict_u32",
          "line": 151,
          "doc": "",
          "span": 18
        },
        {
          "name": "parse_vec3_string",
          "line": 169,
          "doc": "",
          "span": 8
        },
        {
          "name": "is_invisible_tool_texture",
          "line": 177,
          "doc": "",
          "span": 11
        },
        {
          "name": "is_sky_texture",
          "line": 188,
          "doc": "",
          "span": 4
        },
        {
          "name": "is_liquid_texture",
          "line": 192,
          "doc": "",
          "span": 4
        },
        {
          "name": "make_fallback_texture",
          "line": 196,
          "doc": "",
          "span": 35
        },
        {
          "name": "width_",
          "line": 231,
          "doc": "",
          "span": 7
        },
        {
          "name": "allocate_and_write",
          "line": 238,
          "doc": "",
          "span": 56
        },
        {
          "name": "parse_bsp30_header",
          "line": 294,
          "doc": "",
          "span": 34
        },
        {
          "name": "inspect_bsp30",
          "line": 328,
          "doc": "",
          "span": 645
        },
        {
          "name": "std::abs",
          "line": 973,
          "doc": "",
          "span": 149
        },
        {
          "name": "BspPvsData::find_leaf_yup",
          "line": 1122,
          "doc": "",
          "span": 35
        },
        {
          "name": "BspPvsData::decompress_pvs",
          "line": 1157,
          "doc": "",
          "span": 111
        },
        {
          "name": "std::abs",
          "line": 1268,
          "doc": "",
          "span": 62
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
      "lines": 838,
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
          "span": 10
        },
        {
          "name": "extract_rle_anim_value",
          "line": 183,
          "doc": "Each 2-byte header has u8 valid, u8 total, followed by `valid` i16 sample deltas.",
          "span": 32
        },
        {
          "name": "make_default_skin",
          "line": 215,
          "doc": "",
          "span": 27
        },
        {
          "name": "table_in_bounds",
          "line": 242,
          "doc": "",
          "span": 66
        },
        {
          "name": "table_in_bounds",
          "line": 308,
          "doc": "",
          "span": 9
        },
        {
          "name": "ascii_lower",
          "line": 317,
          "doc": "",
          "span": 7
        },
        {
          "name": "iequals_ascii",
          "line": 324,
          "doc": "",
          "span": 12
        },
        {
          "name": "icontains_ascii",
          "line": 336,
          "doc": "",
          "span": 189
        },
        {
          "name": "table_in_bounds",
          "line": 525,
          "doc": "1. Parse Bones (rest value[6] + RLE scale[6])",
          "span": 21
        },
        {
          "name": "table_in_bounds",
          "line": 546,
          "doc": "2. Parse Sequences & Decode RLE mstudioanimvalue_t Keyframes (seqgroup == 0 and external IDSQ groups)",
          "span": 142
        },
        {
          "name": "table_in_bounds",
          "line": 688,
          "doc": "4. Parse Bodyparts -> Default Submodel 0 -> Meshes -> TriCmd Strips/Fans",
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
      "lines": 171,
      "ext": ".cpp",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "read_le",
          "line": 12,
          "doc": "",
          "span": 8
        },
        {
          "name": "parse_spr2",
          "line": 20,
          "doc": "",
          "span": 152
        }
      ],
      "deps": [
        "engine/formats"
      ]
    },
    {
      "path": "engine/formats/src/test_map_gen.cpp",
      "module": "engine/formats",
      "lines": 830,
      "ext": ".cpp",
      "symbol_count": 21,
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
          "span": 10
        },
        {
          "name": "std::abs",
          "line": 301,
          "doc": "",
          "span": 9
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
          "span": 139
        },
        {
          "name": "generate_testchamber_bsp30",
          "line": 580,
          "doc": "",
          "span": 251
        }
      ],
      "deps": [
        "engine/formats"
      ]
    },
    {
      "path": "engine/formats/src/tga.cpp",
      "module": "engine/formats",
      "lines": 151,
      "ext": ".cpp",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "read_u16_le",
          "line": 8,
          "doc": "",
          "span": 5
        },
        {
          "name": "decode_tga",
          "line": 13,
          "doc": "",
          "span": 139
        }
      ],
      "deps": [
        "engine/formats"
      ]
    },
    {
      "path": "engine/formats/src/wad3.cpp",
      "module": "engine/formats",
      "lines": 186,
      "ext": ".cpp",
      "symbol_count": 6,
      "symbols": [
        {
          "name": "read_le",
          "line": 15,
          "doc": "",
          "span": 6
        },
        {
          "name": "read_fixed_name",
          "line": 21,
          "doc": "",
          "span": 86
        },
        {
          "name": "to_lower_ascii",
          "line": 107,
          "doc": "",
          "span": 9
        },
        {
          "name": "parse_wad3_directory",
          "line": 116,
          "doc": "",
          "span": 39
        },
        {
          "name": "decode_goldsrc_miptex",
          "line": 155,
          "doc": "",
          "span": 4
        },
        {
          "name": "decode_wad3_textures",
          "line": 159,
          "doc": "",
          "span": 28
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
      "lines": 225,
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
      "symbol_count": 20,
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
          "span": 37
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
      "lines": 79,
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
      "lines": 208,
      "ext": ".hpp",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "set_world_entity_states",
          "line": 83,
          "doc": "",
          "span": 3
        },
        {
          "name": "set_npc_states",
          "line": 86,
          "doc": "",
          "span": 123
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
      "lines": 66,
      "ext": ".hpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "operator",
          "line": 31,
          "doc": "",
          "span": 36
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
      "lines": 1107,
      "ext": ".cpp",
      "symbol_count": 38,
      "symbols": [
        {
          "name": "lerp_angle",
          "line": 16,
          "doc": "",
          "span": 6
        },
        {
          "name": "hermite_vec3",
          "line": 22,
          "doc": "",
          "span": 93
        },
        {
          "name": "NetClient::disconnect",
          "line": 115,
          "doc": "",
          "span": 20
        },
        {
          "name": "NetClient::set_interp_delay",
          "line": 135,
          "doc": "",
          "span": 5
        },
        {
          "name": "NetClient::send_challenge_request",
          "line": 140,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetClient::send_connect_handshake",
          "line": 148,
          "doc": "",
          "span": 13
        },
        {
          "name": "NetClient::send_chat",
          "line": 161,
          "doc": "",
          "span": 9
        },
        {
          "name": "NetClient::send_team_select",
          "line": 170,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetClient::send_spectate",
          "line": 178,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetClient::send_rcon",
          "line": 186,
          "doc": "",
          "span": 10
        },
        {
          "name": "NetClient::send_voice_pcm",
          "line": 196,
          "doc": "",
          "span": 21
        },
        {
          "name": "NetClient::tick",
          "line": 217,
          "doc": "",
          "span": 9
        },
        {
          "name": "NetClient::send_user_cmd",
          "line": 226,
          "doc": "",
          "span": 53
        },
        {
          "name": "NetClient::handle_oob",
          "line": 279,
          "doc": "",
          "span": 67
        },
        {
          "name": "NetClient::handle_payload",
          "line": 346,
          "doc": "",
          "span": 280
        },
        {
          "name": "NetClient::update_bandwidth_stats",
          "line": 626,
          "doc": "",
          "span": 23
        },
        {
          "name": "NetClient::net_graph_stats",
          "line": 649,
          "doc": "",
          "span": 16
        },
        {
          "name": "NetClient::poll",
          "line": 665,
          "doc": "",
          "span": 121
        },
        {
          "name": "NetClient::sample_reconcile_offset_goldsrc",
          "line": 786,
          "doc": "",
          "span": 17
        },
        {
          "name": "NetClient::sample_remote_players",
          "line": 803,
          "doc": "",
          "span": 99
        },
        {
          "name": "NetClient::active_players",
          "line": 902,
          "doc": "",
          "span": 6
        },
        {
          "name": "std::sort",
          "line": 908,
          "doc": "",
          "span": 7
        },
        {
          "name": "NetClient::local_player_state",
          "line": 915,
          "doc": "",
          "span": 5
        },
        {
          "name": "NetClient::take_chat_events",
          "line": 920,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::take_kill_events",
          "line": 926,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::take_weapon_fire_events",
          "line": 932,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::take_world_entity_states",
          "line": 938,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetClient::take_map_change_event",
          "line": 946,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::take_hit_confirm_events",
          "line": 952,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::take_projectile_events",
          "line": 958,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::take_npc_states",
          "line": 964,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetClient::take_rcon_replies",
          "line": 972,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::consume_voice_packets",
          "line": 978,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::active_voice_speakers",
          "line": 984,
          "doc": "",
          "span": 18
        },
        {
          "name": "LanScanner::start_scan",
          "line": 1002,
          "doc": "=============================================================================",
          "span": 16
        },
        {
          "name": "LanScanner::query_a2s_info",
          "line": 1018,
          "doc": "",
          "span": 13
        },
        {
          "name": "LanScanner::poll",
          "line": 1031,
          "doc": "",
          "span": 72
        },
        {
          "name": "LanScanner::stop",
          "line": 1103,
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
      "lines": 484,
      "ext": ".cpp",
      "symbol_count": 21,
      "symbols": [
        {
          "name": "json_escape",
          "line": 16,
          "doc": "",
          "span": 18
        },
        {
          "name": "extract_str",
          "line": 34,
          "doc": "",
          "span": 29
        },
        {
          "name": "fnv1a_64",
          "line": 63,
          "doc": "",
          "span": 9
        },
        {
          "name": "random_hex",
          "line": 72,
          "doc": "",
          "span": 15
        },
        {
          "name": "random_discriminator",
          "line": 87,
          "doc": "",
          "span": 13
        },
        {
          "name": "parse_invite_link",
          "line": 100,
          "doc": "=============================================================================",
          "span": 20
        },
        {
          "name": "format_invite_link",
          "line": 120,
          "doc": "",
          "span": 4
        },
        {
          "name": "derive_invite_token",
          "line": 124,
          "doc": "",
          "span": 31
        },
        {
          "name": "RelayFriendService::set_display_name",
          "line": 155,
          "doc": "",
          "span": 8
        },
        {
          "name": "RelayFriendService::load_from_disk",
          "line": 163,
          "doc": "",
          "span": 61
        },
        {
          "name": "RelayFriendService::save_to_disk",
          "line": 224,
          "doc": "",
          "span": 39
        },
        {
          "name": "RelayFriendService::block_account",
          "line": 263,
          "doc": "",
          "span": 9
        },
        {
          "name": "RelayFriendService::is_blocked",
          "line": 272,
          "doc": "",
          "span": 1
        },
        {
          "name": "std::any_of",
          "line": 273,
          "doc": "",
          "span": 5
        },
        {
          "name": "RelayFriendService::send_friend_request",
          "line": 278,
          "doc": "",
          "span": 29
        },
        {
          "name": "RelayFriendService::accept_friend_request",
          "line": 307,
          "doc": "",
          "span": 14
        },
        {
          "name": "RelayFriendService::decline_friend_request",
          "line": 321,
          "doc": "",
          "span": 3
        },
        {
          "name": "std::remove_if",
          "line": 324,
          "doc": "",
          "span": 8
        },
        {
          "name": "RelayFriendService::set_relay_address",
          "line": 332,
          "doc": "",
          "span": 9
        },
        {
          "name": "RelayFriendService::send_invite",
          "line": 341,
          "doc": "",
          "span": 20
        },
        {
          "name": "RelayFriendService::poll",
          "line": 361,
          "doc": "",
          "span": 124
        }
      ],
      "deps": [
        "engine/net"
      ]
    },
    {
      "path": "engine/net/src/netchan.cpp",
      "module": "engine/net",
      "lines": 282,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "seq_gt",
          "line": 17,
          "doc": "",
          "span": 4
        },
        {
          "name": "seq_ge",
          "line": 21,
          "doc": "",
          "span": 4
        },
        {
          "name": "seq31_diff",
          "line": 25,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetChannel::reset",
          "line": 31,
          "doc": "",
          "span": 25
        },
        {
          "name": "NetChannel::queue_reliable",
          "line": 56,
          "doc": "",
          "span": 5
        },
        {
          "name": "NetChannel::queue_unreliable",
          "line": 61,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetChannel::transmit",
          "line": 69,
          "doc": "",
          "span": 73
        },
        {
          "name": "NetChannel::process_packet",
          "line": 142,
          "doc": "",
          "span": 141
        }
      ],
      "deps": [
        "engine/net"
      ]
    },
    {
      "path": "engine/net/src/server.cpp",
      "module": "engine/net",
      "lines": 1637,
      "ext": ".cpp",
      "symbol_count": 41,
      "symbols": [
        {
          "name": "ray_intersects_aabb",
          "line": 20,
          "doc": "",
          "span": 27
        },
        {
          "name": "player_state_differs",
          "line": 47,
          "doc": "",
          "span": 19
        },
        {
          "name": "trim_sv",
          "line": 66,
          "doc": "",
          "span": 6
        },
        {
          "name": "iequals",
          "line": 72,
          "doc": "",
          "span": 4
        },
        {
          "name": "std::tolower",
          "line": 76,
          "doc": "",
          "span": 7
        },
        {
          "name": "team_name_str",
          "line": 83,
          "doc": "",
          "span": 10
        },
        {
          "name": "game_mode_str",
          "line": 93,
          "doc": "",
          "span": 18
        },
        {
          "name": "NetServer::start",
          "line": 111,
          "doc": "",
          "span": 51
        },
        {
          "name": "NetServer::stop",
          "line": 162,
          "doc": "",
          "span": 18
        },
        {
          "name": "NetServer::set_map_info",
          "line": 180,
          "doc": "",
          "span": 15
        },
        {
          "name": "NetServer::set_move_params",
          "line": 195,
          "doc": "",
          "span": 9
        },
        {
          "name": "NetServer::set_spawn_points",
          "line": 204,
          "doc": "",
          "span": 4
        },
        {
          "name": "NetServer::connected_player_count",
          "line": 208,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetServer::pick_balanced_team",
          "line": 216,
          "doc": "",
          "span": 14
        },
        {
          "name": "NetServer::is_ip_banned",
          "line": 230,
          "doc": "",
          "span": 4
        },
        {
          "name": "NetServer::issue_challenge",
          "line": 234,
          "doc": "",
          "span": 25
        },
        {
          "name": "NetServer::verify_challenge",
          "line": 259,
          "doc": "",
          "span": 10
        },
        {
          "name": "NetServer::spawn_player",
          "line": 269,
          "doc": "",
          "span": 76
        },
        {
          "name": "NetServer::send_reliable_to_all",
          "line": 345,
          "doc": "",
          "span": 29
        },
        {
          "name": "NetServer::send_match_state_to",
          "line": 374,
          "doc": "",
          "span": 13
        },
        {
          "name": "NetServer::broadcast_match_state",
          "line": 387,
          "doc": "",
          "span": 13
        },
        {
          "name": "NetServer::kick_player",
          "line": 400,
          "doc": "",
          "span": 26
        },
        {
          "name": "NetServer::ban_ip",
          "line": 426,
          "doc": "",
          "span": 12
        },
        {
          "name": "NetServer::unban_all",
          "line": 438,
          "doc": "",
          "span": 4
        },
        {
          "name": "NetServer::status_report",
          "line": 442,
          "doc": "",
          "span": 22
        },
        {
          "name": "NetServer::restart_match",
          "line": 464,
          "doc": "",
          "span": 22
        },
        {
          "name": "NetServer::trigger_map_change",
          "line": 486,
          "doc": "",
          "span": 21
        },
        {
          "name": "NetServer::take_pending_map_change",
          "line": 507,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetServer::execute_rcon_command",
          "line": 513,
          "doc": "",
          "span": 56
        },
        {
          "name": "NetServer::handle_rcon_packet",
          "line": 569,
          "doc": "",
          "span": 22
        },
        {
          "name": "NetServer::handle_oob_packet",
          "line": 591,
          "doc": "",
          "span": 9
        },
        {
          "name": "std::memcmp",
          "line": 600,
          "doc": "",
          "span": 226
        },
        {
          "name": "NetServer::sample_lag_comp_origin",
          "line": 826,
          "doc": "",
          "span": 14
        },
        {
          "name": "NetServer::send_hit_confirm",
          "line": 840,
          "doc": "",
          "span": 466
        },
        {
          "name": "NetServer::process_incoming",
          "line": 1306,
          "doc": "",
          "span": 30
        },
        {
          "name": "NetServer::build_player_state",
          "line": 1336,
          "doc": "",
          "span": 27
        },
        {
          "name": "NetServer::broadcast_snapshots",
          "line": 1363,
          "doc": "",
          "span": 128
        },
        {
          "name": "NetServer::check_match_rules",
          "line": 1491,
          "doc": "",
          "span": 81
        },
        {
          "name": "NetServer::register_invite_token",
          "line": 1572,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetServer::validate_invite_token",
          "line": 1580,
          "doc": "",
          "span": 7
        },
        {
          "name": "NetServer::tick",
          "line": 1587,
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
      "lines": 446,
      "ext": ".cpp",
      "symbol_count": 21,
      "symbols": [
        {
          "name": "json_escape",
          "line": 15,
          "doc": "",
          "span": 18
        },
        {
          "name": "extract_json_string",
          "line": 33,
          "doc": "",
          "span": 29
        },
        {
          "name": "extract_json_i64",
          "line": 62,
          "doc": "",
          "span": 21
        },
        {
          "name": "parse_saved_list_json",
          "line": 83,
          "doc": "",
          "span": 47
        },
        {
          "name": "addr_key",
          "line": 130,
          "doc": "",
          "span": 10
        },
        {
          "name": "ServerListStore::load",
          "line": 140,
          "doc": "=============================================================================",
          "span": 19
        },
        {
          "name": "ServerListStore::save",
          "line": 159,
          "doc": "",
          "span": 6
        },
        {
          "name": "ServerListStore::add_favorite",
          "line": 165,
          "doc": "",
          "span": 15
        },
        {
          "name": "ServerListStore::remove_favorite",
          "line": 180,
          "doc": "",
          "span": 3
        },
        {
          "name": "std::remove_if",
          "line": 183,
          "doc": "",
          "span": 8
        },
        {
          "name": "ServerListStore::is_favorite",
          "line": 191,
          "doc": "",
          "span": 1
        },
        {
          "name": "std::any_of",
          "line": 192,
          "doc": "",
          "span": 5
        },
        {
          "name": "ServerListStore::record_history",
          "line": 197,
          "doc": "",
          "span": 9
        },
        {
          "name": "std::remove_if",
          "line": 206,
          "doc": "",
          "span": 56
        },
        {
          "name": "MasterServerClient::start_direct_probe",
          "line": 262,
          "doc": "",
          "span": 15
        },
        {
          "name": "MasterServerClient::enqueue_probe",
          "line": 277,
          "doc": "",
          "span": 10
        },
        {
          "name": "MasterServerClient::send_a2s_probe",
          "line": 287,
          "doc": "",
          "span": 9
        },
        {
          "name": "MasterServerClient::parse_goldsrc_master_reply",
          "line": 296,
          "doc": "",
          "span": 24
        },
        {
          "name": "MasterServerClient::parse_gsr_relay_master_reply",
          "line": 320,
          "doc": "",
          "span": 21
        },
        {
          "name": "MasterServerClient::poll",
          "line": 341,
          "doc": "",
          "span": 98
        },
        {
          "name": "MasterServerClient::stop",
          "line": 439,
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
      "lines": 358,
      "ext": ".cpp",
      "symbol_count": 15,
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
          "span": 58
        },
        {
          "name": "local_port_",
          "line": 153,
          "doc": "",
          "span": 17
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
          "span": 61
        },
        {
          "name": "UdpSocket::open_ephemeral",
          "line": 248,
          "doc": "",
          "span": 4
        },
        {
          "name": "UdpSocket::send_to",
          "line": 252,
          "doc": "",
          "span": 24
        },
        {
          "name": "UdpSocket::recv_from",
          "line": 276,
          "doc": "",
          "span": 48
        },
        {
          "name": "detect_local_ipv4",
          "line": 324,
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
      "lines": 104,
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
      "lines": 689,
      "ext": ".cpp",
      "symbol_count": 17,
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
          "span": 10
        },
        {
          "name": "point_in_aabb",
          "line": 53,
          "doc": "",
          "span": 6
        },
        {
          "name": "aabb_overlaps",
          "line": 59,
          "doc": "",
          "span": 8
        },
        {
          "name": "BspCollisionWorld::clear",
          "line": 67,
          "doc": "",
          "span": 11
        },
        {
          "name": "BspCollisionWorld::set_dynamic_solids",
          "line": 78,
          "doc": "",
          "span": 4
        },
        {
          "name": "BspCollisionWorld::set_water_volumes",
          "line": 82,
          "doc": "",
          "span": 4
        },
        {
          "name": "BspCollisionWorld::set_ladder_volumes",
          "line": 86,
          "doc": "",
          "span": 4
        },
        {
          "name": "BspCollisionWorld::load_from_bsp30",
          "line": 90,
          "doc": "",
          "span": 127
        },
        {
          "name": "BspCollisionWorld::hull_point_contents",
          "line": 217,
          "doc": "",
          "span": 23
        },
        {
          "name": "BspCollisionWorld::point_contents",
          "line": 240,
          "doc": "",
          "span": 36
        },
        {
          "name": "BspCollisionWorld::is_in_water",
          "line": 276,
          "doc": "",
          "span": 22
        },
        {
          "name": "BspCollisionWorld::is_touching_ladder",
          "line": 298,
          "doc": "",
          "span": 5
        },
        {
          "name": "BspCollisionWorld::find_ladder_normal",
          "line": 303,
          "doc": "",
          "span": 342
        },
        {
          "name": "BspCollisionWorld::trace_hull",
          "line": 645,
          "doc": "",
          "span": 45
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
      "lines": 776,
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
          "span": 95
        },
        {
          "name": "PlayerMove::step_slide_move",
          "line": 290,
          "doc": "",
          "span": 62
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
          "span": 48
        },
        {
          "name": "PlayerMove::step_fixed",
          "line": 551,
          "doc": "",
          "span": 189
        },
        {
          "name": "PlayerMove::resolve_moving_solid_push",
          "line": 740,
          "doc": "",
          "span": 37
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
      "lines": 285,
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
          "span": 240
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/rhi/src/rhi_factory.cpp",
      "module": "engine/rhi",
      "lines": 148,
      "ext": ".cpp",
      "symbol_count": 7,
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
          "span": 61
        },
        {
          "name": "std::sort",
          "line": 98,
          "doc": "",
          "span": 10
        },
        {
          "name": "load_pipeline_cache_bytes",
          "line": 108,
          "doc": "",
          "span": 14
        },
        {
          "name": "save_pipeline_cache_bytes",
          "line": 122,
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
      "lines": 3206,
      "ext": ".cpp",
      "symbol_count": 87,
      "symbols": [
        {
          "name": "create_dx12_device",
          "line": 7,
          "doc": "",
          "span": 122
        },
        {
          "name": "make_identity_mat4",
          "line": 129,
          "doc": "",
          "span": 10
        },
        {
          "name": "invert_mat4",
          "line": 139,
          "doc": "",
          "span": 31
        },
        {
          "name": "build_skybox_vertices",
          "line": 170,
          "doc": "",
          "span": 27
        },
        {
          "name": "perspective_dx12",
          "line": 197,
          "doc": "Matches math::perspective_vk with clip-space Y un-inverted for DX12.",
          "span": 6
        },
        {
          "name": "align_up",
          "line": 203,
          "doc": "",
          "span": 4
        },
        {
          "name": "wide_to_utf8",
          "line": 207,
          "doc": "",
          "span": 13
        },
        {
          "name": "make_heap_props",
          "line": 220,
          "doc": "",
          "span": 10
        },
        {
          "name": "make_buffer_desc",
          "line": 230,
          "doc": "",
          "span": 31
        },
        {
          "name": "make_rasterizer_desc",
          "line": 261,
          "doc": "",
          "span": 16
        },
        {
          "name": "make_blend_desc",
          "line": 277,
          "doc": "",
          "span": 65
        },
        {
          "name": "register",
          "line": 342,
          "doc": "",
          "span": 29
        },
        {
          "name": "safe_normalize",
          "line": 371,
          "doc": "",
          "span": 4
        },
        {
          "name": "eval_lightstyle",
          "line": 375,
          "doc": "",
          "span": 10
        },
        {
          "name": "eval_flashlight",
          "line": 385,
          "doc": "",
          "span": 11
        },
        {
          "name": "vs_main",
          "line": 396,
          "doc": "",
          "span": 118
        },
        {
          "name": "register",
          "line": 514,
          "doc": "",
          "span": 17
        },
        {
          "name": "vs_main",
          "line": 531,
          "doc": "",
          "span": 14
        },
        {
          "name": "register",
          "line": 545,
          "doc": "",
          "span": 22
        },
        {
          "name": "vs_main",
          "line": 567,
          "doc": "",
          "span": 19
        },
        {
          "name": "register",
          "line": 586,
          "doc": "",
          "span": 19
        },
        {
          "name": "vs_main",
          "line": 605,
          "doc": "",
          "span": 18
        },
        {
          "name": "register",
          "line": 623,
          "doc": "",
          "span": 19
        },
        {
          "name": "VSMain",
          "line": 642,
          "doc": "",
          "span": 7
        },
        {
          "name": "PSMain",
          "line": 649,
          "doc": "",
          "span": 30
        },
        {
          "name": "draw",
          "line": 679,
          "doc": "",
          "span": 6
        },
        {
          "name": "draw_indexed",
          "line": 685,
          "doc": "",
          "span": 15
        },
        {
          "name": "~Dx12Device",
          "line": 700,
          "doc": "",
          "span": 4
        },
        {
          "name": "initialize",
          "line": 704,
          "doc": "",
          "span": 34
        },
        {
          "name": "sizeof",
          "line": 738,
          "doc": "",
          "span": 12
        },
        {
          "name": "IID_PPV_ARGS",
          "line": 750,
          "doc": "",
          "span": 87
        },
        {
          "name": "IID_PPV_ARGS",
          "line": 837,
          "doc": "",
          "span": 6
        },
        {
          "name": "IID_PPV_ARGS",
          "line": 843,
          "doc": "",
          "span": 10
        },
        {
          "name": "IID_PPV_ARGS",
          "line": 853,
          "doc": "",
          "span": 43
        },
        {
          "name": "resize",
          "line": 896,
          "doc": "",
          "span": 40
        },
        {
          "name": "upload_world",
          "line": 936,
          "doc": "",
          "span": 79
        },
        {
          "name": "sizeof",
          "line": 1015,
          "doc": "",
          "span": 28
        },
        {
          "name": "upload_skybox",
          "line": 1043,
          "doc": "",
          "span": 13
        },
        {
          "name": "upload_sprites",
          "line": 1056,
          "doc": "",
          "span": 35
        },
        {
          "name": "upload_hud_font",
          "line": 1091,
          "doc": "",
          "span": 4
        },
        {
          "name": "upload_ui_texture",
          "line": 1095,
          "doc": "",
          "span": 22
        },
        {
          "name": "update_hud_vertices",
          "line": 1117,
          "doc": "",
          "span": 11
        },
        {
          "name": "sizeof",
          "line": 1128,
          "doc": "",
          "span": 9
        },
        {
          "name": "update_hud_batches",
          "line": 1137,
          "doc": "",
          "span": 4
        },
        {
          "name": "upload_viewmodel",
          "line": 1141,
          "doc": "",
          "span": 49
        },
        {
          "name": "update_viewmodel_vertices",
          "line": 1190,
          "doc": "",
          "span": 9
        },
        {
          "name": "upload_dynamic_entity_textures",
          "line": 1199,
          "doc": "",
          "span": 34
        },
        {
          "name": "sizeof",
          "line": 1233,
          "doc": "",
          "span": 10
        },
        {
          "name": "update_dynamic_sprites",
          "line": 1243,
          "doc": "",
          "span": 14
        },
        {
          "name": "sizeof",
          "line": 1257,
          "doc": "",
          "span": 9
        },
        {
          "name": "update_decals",
          "line": 1266,
          "doc": "",
          "span": 14
        },
        {
          "name": "sizeof",
          "line": 1280,
          "doc": "",
          "span": 11
        },
        {
          "name": "set_vsync",
          "line": 1291,
          "doc": "",
          "span": 6
        },
        {
          "name": "set_texture_filter",
          "line": 1297,
          "doc": "",
          "span": 17
        },
        {
          "name": "set_neural_render_config",
          "line": 1314,
          "doc": "",
          "span": 10
        },
        {
          "name": "neural_render_status",
          "line": 1324,
          "doc": "",
          "span": 9
        },
        {
          "name": "request_temporal_reset",
          "line": 1333,
          "doc": "",
          "span": 4
        },
        {
          "name": "wait_idle",
          "line": 1337,
          "doc": "",
          "span": 14
        },
        {
          "name": "render_demo_frame",
          "line": 1351,
          "doc": "",
          "span": 683
        },
        {
          "name": "shutdown",
          "line": 2034,
          "doc": "",
          "span": 33
        },
        {
          "name": "wait_for_fence_value",
          "line": 2067,
          "doc": "",
          "span": 11
        },
        {
          "name": "get_rtv_handle",
          "line": 2078,
          "doc": "",
          "span": 6
        },
        {
          "name": "get_dsv_handle",
          "line": 2084,
          "doc": "",
          "span": 6
        },
        {
          "name": "get_srv_cpu_handle",
          "line": 2090,
          "doc": "",
          "span": 6
        },
        {
          "name": "get_srv_gpu_handle",
          "line": 2096,
          "doc": "",
          "span": 6
        },
        {
          "name": "get_sampler_cpu_handle",
          "line": 2102,
          "doc": "",
          "span": 6
        },
        {
          "name": "get_sampler_gpu_handle",
          "line": 2108,
          "doc": "",
          "span": 6
        },
        {
          "name": "create_descriptor_heaps",
          "line": 2114,
          "doc": "",
          "span": 39
        },
        {
          "name": "update_samplers",
          "line": 2153,
          "doc": "",
          "span": 36
        },
        {
          "name": "create_swapchain_and_targets",
          "line": 2189,
          "doc": "",
          "span": 28
        },
        {
          "name": "create_render_target_views",
          "line": 2217,
          "doc": "",
          "span": 10
        },
        {
          "name": "create_depth_buffer",
          "line": 2227,
          "doc": "",
          "span": 23
        },
        {
          "name": "IID_PPV_ARGS",
          "line": 2250,
          "doc": "",
          "span": 25
        },
        {
          "name": "IID_PPV_ARGS",
          "line": 2275,
          "doc": "",
          "span": 12
        },
        {
          "name": "create_neural_render_targets",
          "line": 2287,
          "doc": "",
          "span": 18
        },
        {
          "name": "IID_PPV_ARGS",
          "line": 2305,
          "doc": "",
          "span": 9
        },
        {
          "name": "IID_PPV_ARGS",
          "line": 2314,
          "doc": "",
          "span": 11
        },
        {
          "name": "IID_PPV_ARGS",
          "line": 2325,
          "doc": "",
          "span": 12
        },
        {
          "name": "IID_PPV_ARGS",
          "line": 2337,
          "doc": "",
          "span": 139
        },
        {
          "name": "create_pipelines",
          "line": 2476,
          "doc": "",
          "span": 183
        },
        {
          "name": "FAILED",
          "line": 2659,
          "doc": "",
          "span": 33
        },
        {
          "name": "create_static_resources",
          "line": 2692,
          "doc": "",
          "span": 109
        },
        {
          "name": "IID_PPV_ARGS",
          "line": 2801,
          "doc": "",
          "span": 70
        },
        {
          "name": "IID_PPV_ARGS",
          "line": 2871,
          "doc": "",
          "span": 26
        },
        {
          "name": "FAILED",
          "line": 2897,
          "doc": "",
          "span": 49
        },
        {
          "name": "flush_frame_buffers",
          "line": 2946,
          "doc": "",
          "span": 249
        },
        {
          "name": "create_dx12_device",
          "line": 3195,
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
      "symbol_count": 13,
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
          "span": 54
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
      "lines": 2083,
      "ext": ".mm",
      "symbol_count": 41,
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
          "span": 272
        },
        {
          "name": "~MetalDevice",
          "line": 530,
          "doc": "",
          "span": 10
        },
        {
          "name": "initialize",
          "line": 540,
          "doc": "",
          "span": 108
        },
        {
          "name": "resize",
          "line": 648,
          "doc": "",
          "span": 10
        },
        {
          "name": "upload_world",
          "line": 658,
          "doc": "",
          "span": 55
        },
        {
          "name": "update_world_indices",
          "line": 713,
          "doc": "",
          "span": 6
        },
        {
          "name": "update_world_vertex_slice",
          "line": 719,
          "doc": "",
          "span": 9
        },
        {
          "name": "upload_skybox",
          "line": 728,
          "doc": "",
          "span": 14
        },
        {
          "name": "upload_sprites",
          "line": 742,
          "doc": "",
          "span": 33
        },
        {
          "name": "upload_hud_font",
          "line": 775,
          "doc": "",
          "span": 4
        },
        {
          "name": "upload_ui_texture",
          "line": 779,
          "doc": "",
          "span": 18
        },
        {
          "name": "update_hud_vertices",
          "line": 797,
          "doc": "",
          "span": 6
        },
        {
          "name": "update_hud_batches",
          "line": 803,
          "doc": "",
          "span": 4
        },
        {
          "name": "upload_viewmodel",
          "line": 807,
          "doc": "",
          "span": 50
        },
        {
          "name": "update_viewmodel_vertices",
          "line": 857,
          "doc": "",
          "span": 6
        },
        {
          "name": "upload_dynamic_entity_textures",
          "line": 863,
          "doc": "",
          "span": 35
        },
        {
          "name": "update_dynamic_sprites",
          "line": 898,
          "doc": "",
          "span": 12
        },
        {
          "name": "update_decals",
          "line": 910,
          "doc": "",
          "span": 14
        },
        {
          "name": "set_vsync",
          "line": 924,
          "doc": "",
          "span": 14
        },
        {
          "name": "set_texture_filter",
          "line": 938,
          "doc": "",
          "span": 16
        },
        {
          "name": "wait_idle",
          "line": 954,
          "doc": "",
          "span": 11
        },
        {
          "name": "render_demo_frame",
          "line": 965,
          "doc": "",
          "span": 554
        },
        {
          "name": "create_samplers",
          "line": 1519,
          "doc": "",
          "span": 23
        },
        {
          "name": "rebuild_diffuse_sampler",
          "line": 1542,
          "doc": "",
          "span": 20
        },
        {
          "name": "create_pipelines_and_depth_states",
          "line": 1562,
          "doc": "",
          "span": 180
        },
        {
          "name": "create_static_resources",
          "line": 1742,
          "doc": "",
          "span": 72
        },
        {
          "name": "ensure_depth_texture",
          "line": 1814,
          "doc": "",
          "span": 55
        },
        {
          "name": "generate_mipmaps_batch",
          "line": 1869,
          "doc": "",
          "span": 15
        },
        {
          "name": "create_rgba8_texture",
          "line": 1884,
          "doc": "",
          "span": 7
        },
        {
          "name": "ensure_buffer_capacity",
          "line": 1891,
          "doc": "",
          "span": 12
        },
        {
          "name": "sync_frame_buffers",
          "line": 1903,
          "doc": "",
          "span": 169
        },
        {
          "name": "create_metal_device",
          "line": 2072,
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
      "lines": 4282,
      "ext": ".cpp",
      "symbol_count": 85,
      "symbols": [
        {
          "name": "is_tile_based_vendor",
          "line": 49,
          "doc": "",
          "span": 35
        },
        {
          "name": "build_skybox_vertices",
          "line": 84,
          "doc": "",
          "span": 25
        },
        {
          "name": "has_instance_layer",
          "line": 109,
          "doc": "",
          "span": 17
        },
        {
          "name": "has_device_extension",
          "line": 126,
          "doc": "",
          "span": 21
        },
        {
          "name": "valid",
          "line": 147,
          "doc": "",
          "span": 8
        },
        {
          "name": "find_queue_families",
          "line": 155,
          "doc": "",
          "span": 29
        },
        {
          "name": "find_memory_type",
          "line": 184,
          "doc": "",
          "span": 12
        },
        {
          "name": "choose_depth_format",
          "line": 196,
          "doc": "",
          "span": 16
        },
        {
          "name": "choose_surface_format",
          "line": 212,
          "doc": "",
          "span": 15
        },
        {
          "name": "choose_composite_alpha",
          "line": 227,
          "doc": "",
          "span": 13
        },
        {
          "name": "is_rotated_90_or_270",
          "line": 240,
          "doc": "",
          "span": 5
        },
        {
          "name": "make_pre_transform_matrix",
          "line": 245,
          "doc": "",
          "span": 13
        },
        {
          "name": "create_native_surface",
          "line": 258,
          "doc": "",
          "span": 35
        },
        {
          "name": "has_native_surface_request",
          "line": 293,
          "doc": "",
          "span": 11
        },
        {
          "name": "choose_present_mode",
          "line": 304,
          "doc": "",
          "span": 22
        },
        {
          "name": "present_mode_name",
          "line": 326,
          "doc": "",
          "span": 56
        },
        {
          "name": "~VulkanDevice",
          "line": 382,
          "doc": "",
          "span": 27
        },
        {
          "name": "initialize_presentation",
          "line": 409,
          "doc": "",
          "span": 29
        },
        {
          "name": "display_extent",
          "line": 438,
          "doc": "",
          "span": 4
        },
        {
          "name": "set_vsync",
          "line": 442,
          "doc": "",
          "span": 8
        },
        {
          "name": "vsync_enabled",
          "line": 450,
          "doc": "",
          "span": 4
        },
        {
          "name": "set_texture_filter",
          "line": 454,
          "doc": "",
          "span": 86
        },
        {
          "name": "texture_filter_linear",
          "line": 540,
          "doc": "",
          "span": 4
        },
        {
          "name": "texture_anisotropy",
          "line": 544,
          "doc": "",
          "span": 4
        },
        {
          "name": "last_frame_stats",
          "line": 548,
          "doc": "",
          "span": 4
        },
        {
          "name": "upload_hud_font",
          "line": 552,
          "doc": "",
          "span": 4
        },
        {
          "name": "upload_ui_texture",
          "line": 556,
          "doc": "",
          "span": 37
        },
        {
          "name": "update_hud_vertices",
          "line": 593,
          "doc": "",
          "span": 13
        },
        {
          "name": "update_hud_batches",
          "line": 606,
          "doc": "",
          "span": 4
        },
        {
          "name": "upload_viewmodel",
          "line": 610,
          "doc": "",
          "span": 18
        },
        {
          "name": "vkMapMemory",
          "line": 628,
          "doc": "",
          "span": 69
        },
        {
          "name": "update_viewmodel_vertices",
          "line": 697,
          "doc": "",
          "span": 12
        },
        {
          "name": "upload_dynamic_entity_textures",
          "line": 709,
          "doc": "",
          "span": 73
        },
        {
          "name": "vkMapMemory",
          "line": 782,
          "doc": "",
          "span": 61
        },
        {
          "name": "update_dynamic_sprites",
          "line": 843,
          "doc": "",
          "span": 18
        },
        {
          "name": "vkMapMemory",
          "line": 861,
          "doc": "",
          "span": 55
        },
        {
          "name": "update_decals",
          "line": 916,
          "doc": "",
          "span": 18
        },
        {
          "name": "vkMapMemory",
          "line": 934,
          "doc": "",
          "span": 66
        },
        {
          "name": "resize",
          "line": 1000,
          "doc": "",
          "span": 6
        },
        {
          "name": "upload_world",
          "line": 1006,
          "doc": "",
          "span": 23
        },
        {
          "name": "vkMapMemory",
          "line": 1029,
          "doc": "",
          "span": 208
        },
        {
          "name": "update_world_indices",
          "line": 1237,
          "doc": "",
          "span": 18
        },
        {
          "name": "update_world_vertex_slice",
          "line": 1255,
          "doc": "",
          "span": 27
        },
        {
          "name": "std::erase_if",
          "line": 1282,
          "doc": "",
          "span": 13
        },
        {
          "name": "upload_skybox",
          "line": 1295,
          "doc": "",
          "span": 54
        },
        {
          "name": "upload_sprites",
          "line": 1349,
          "doc": "",
          "span": 77
        },
        {
          "name": "render_demo_frame",
          "line": 1426,
          "doc": "",
          "span": 109
        },
        {
          "name": "wait_idle",
          "line": 1535,
          "doc": "",
          "span": 18
        },
        {
          "name": "flush_dynamic_buffers",
          "line": 1553,
          "doc": "",
          "span": 70
        },
        {
          "name": "create_command_pool_and_sync",
          "line": 1623,
          "doc": "",
          "span": 26
        },
        {
          "name": "vkCreateFence",
          "line": 1649,
          "doc": "",
          "span": 7
        },
        {
          "name": "recover_failed_frame_sync",
          "line": 1656,
          "doc": "",
          "span": 70
        },
        {
          "name": "upload_rgba8_texture",
          "line": 1726,
          "doc": "",
          "span": 473
        },
        {
          "name": "create_skybox_vertex_buffer",
          "line": 2199,
          "doc": "",
          "span": 15
        },
        {
          "name": "create_render_pass",
          "line": 2214,
          "doc": "",
          "span": 57
        },
        {
          "name": "create_depth_resources",
          "line": 2271,
          "doc": "",
          "span": 34
        },
        {
          "name": "create_swapchain_and_framebuffers",
          "line": 2305,
          "doc": "",
          "span": 166
        },
        {
          "name": "build_diffuse_sampler_info",
          "line": 2471,
          "doc": "",
          "span": 20
        },
        {
          "name": "create_world_skybox_sprite_pipelines",
          "line": 2491,
          "doc": "",
          "span": 31
        },
        {
          "name": "create_graphics_pipelines",
          "line": 2522,
          "doc": "",
          "span": 14
        },
        {
          "name": "vkCreateShaderModule",
          "line": 2536,
          "doc": "",
          "span": 124
        },
        {
          "name": "vkCreateShaderModule",
          "line": 2660,
          "doc": "",
          "span": 61
        },
        {
          "name": "vkCreateShaderModule",
          "line": 2721,
          "doc": "",
          "span": 76
        },
        {
          "name": "vkCreateShaderModule",
          "line": 2797,
          "doc": "",
          "span": 79
        },
        {
          "name": "record_world_buffer_uploads",
          "line": 2876,
          "doc": "",
          "span": 161
        },
        {
          "name": "record_frame_commands",
          "line": 3037,
          "doc": "",
          "span": 482
        },
        {
          "name": "recreate_swapchain",
          "line": 3519,
          "doc": "",
          "span": 6
        },
        {
          "name": "destroy_gpu_texture",
          "line": 3525,
          "doc": "",
          "span": 7
        },
        {
          "name": "destroy_world_resources",
          "line": 3532,
          "doc": "",
          "span": 51
        },
        {
          "name": "destroy_skybox_resources",
          "line": 3583,
          "doc": "",
          "span": 10
        },
        {
          "name": "destroy_dynamic_fx_resources",
          "line": 3593,
          "doc": "",
          "span": 41
        },
        {
          "name": "destroy_dynamic_entity_model_textures",
          "line": 3634,
          "doc": "",
          "span": 10
        },
        {
          "name": "destroy_dynamic_entity_resources",
          "line": 3644,
          "doc": "",
          "span": 24
        },
        {
          "name": "destroy_viewmodel_resources",
          "line": 3668,
          "doc": "",
          "span": 26
        },
        {
          "name": "ensure_hud_base_resources",
          "line": 3694,
          "doc": "",
          "span": 12
        },
        {
          "name": "vkMapMemory",
          "line": 3706,
          "doc": "",
          "span": 52
        },
        {
          "name": "destroy_hud_resources",
          "line": 3758,
          "doc": "",
          "span": 25
        },
        {
          "name": "destroy_sprite_resources",
          "line": 3783,
          "doc": "",
          "span": 13
        },
        {
          "name": "destroy_swapchain_resources",
          "line": 3796,
          "doc": "",
          "span": 16
        },
        {
          "name": "destroy_graphics_pipelines",
          "line": 3812,
          "doc": "",
          "span": 16
        },
        {
          "name": "destroy_render_resources",
          "line": 3828,
          "doc": "",
          "span": 182
        },
        {
          "name": "init_pipeline_cache",
          "line": 4010,
          "doc": "",
          "span": 44
        },
        {
          "name": "save_and_destroy_pipeline_cache",
          "line": 4054,
          "doc": "",
          "span": 35
        },
        {
          "name": "create_vulkan_device",
          "line": 4089,
          "doc": "",
          "span": 187
        },
        {
          "name": "create_vulkan_device",
          "line": 4276,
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
      "lines": 616,
      "ext": ".hpp",
      "symbol_count": 3,
      "symbols": [
        {
          "name": "hit_test_launcher",
          "line": 111,
          "doc": "",
          "span": 179
        },
        {
          "name": "active_graphics_backend",
          "line": 290,
          "doc": "",
          "span": 3
        },
        {
          "name": "neural_render_status",
          "line": 293,
          "doc": "",
          "span": 324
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
      "path": "engine/runtime/src/dialog_controller.cpp",
      "module": "engine/runtime",
      "lines": 710,
      "ext": ".cpp",
      "symbol_count": 10,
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
          "span": 378
        },
        {
          "name": "Engine::handle_vgui_dialog_char",
          "line": 593,
          "doc": "",
          "span": 118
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
      "lines": 8250,
      "ext": ".cpp",
      "symbol_count": 127,
      "symbols": [
        {
          "name": "read_host_file",
          "line": 24,
          "doc": "",
          "span": 17
        },
        {
          "name": "normalize_rel_key",
          "line": 41,
          "doc": "",
          "span": 69
        },
        {
          "name": "generate_procedural_desert_skybox",
          "line": 110,
          "doc": "Generates a crisp procedural 6-sided Black Mesa canyon/desert skybox when no external TGA exists.",
          "span": 86
        },
        {
          "name": "generate_glow_sprite_texture",
          "line": 196,
          "doc": "",
          "span": 37
        },
        {
          "name": "trace_hull",
          "line": 233,
          "doc": "",
          "span": 14
        },
        {
          "name": "point_contents",
          "line": 247,
          "doc": "",
          "span": 4
        },
        {
          "name": "emit_sound",
          "line": 251,
          "doc": "",
          "span": 10
        },
        {
          "name": "register_cvar",
          "line": 261,
          "doc": "",
          "span": 6
        },
        {
          "name": "get_cvar_float",
          "line": 267,
          "doc": "",
          "span": 4
        },
        {
          "name": "get_cvar_string",
          "line": 271,
          "doc": "",
          "span": 4
        },
        {
          "name": "set_cvar_string",
          "line": 275,
          "doc": "",
          "span": 4
        },
        {
          "name": "console_print",
          "line": 279,
          "doc": "",
          "span": 4
        },
        {
          "name": "request_changelevel",
          "line": 283,
          "doc": "",
          "span": 28
        },
        {
          "name": "draw_fill_rgba",
          "line": 311,
          "doc": "",
          "span": 8
        },
        {
          "name": "draw_text",
          "line": 319,
          "doc": "",
          "span": 4
        },
        {
          "name": "draw_sprite_rect",
          "line": 323,
          "doc": "",
          "span": 4
        },
        {
          "name": "load_hud_sprite",
          "line": 327,
          "doc": "",
          "span": 7
        },
        {
          "name": "play_sound_by_name",
          "line": 334,
          "doc": "",
          "span": 7
        },
        {
          "name": "execute_client_cmd",
          "line": 341,
          "doc": "",
          "span": 4
        },
        {
          "name": "console_print",
          "line": 345,
          "doc": "",
          "span": 4
        },
        {
          "name": "get_cvar_float",
          "line": 349,
          "doc": "",
          "span": 4
        },
        {
          "name": "get_cvar_string",
          "line": 353,
          "doc": "",
          "span": 4
        },
        {
          "name": "set_cvar_float",
          "line": 357,
          "doc": "",
          "span": 19
        },
        {
          "name": "Engine::register_default_cvars_and_commands",
          "line": 376,
          "doc": "",
          "span": 966
        },
        {
          "name": "Engine::initialize",
          "line": 1342,
          "doc": "",
          "span": 105
        },
        {
          "name": "Engine::load_server_library",
          "line": 1447,
          "doc": "",
          "span": 7
        },
        {
          "name": "Engine::load_client_library",
          "line": 1454,
          "doc": "",
          "span": 7
        },
        {
          "name": "Engine::execute_command",
          "line": 1461,
          "doc": "",
          "span": 4
        },
        {
          "name": "Engine::console_append_char",
          "line": 1465,
          "doc": "",
          "span": 7
        },
        {
          "name": "Engine::console_backspace",
          "line": 1472,
          "doc": "",
          "span": 6
        },
        {
          "name": "Engine::console_submit_input",
          "line": 1478,
          "doc": "",
          "span": 10
        },
        {
          "name": "Engine::console_clear_input",
          "line": 1488,
          "doc": "",
          "span": 4
        },
        {
          "name": "Engine::register_wad_bytes",
          "line": 1492,
          "doc": "",
          "span": 20
        },
        {
          "name": "Engine::register_external_asset",
          "line": 1512,
          "doc": "",
          "span": 15
        },
        {
          "name": "Engine::unregister_external_asset",
          "line": 1527,
          "doc": "",
          "span": 12
        },
        {
          "name": "Engine::clear_registered_assets",
          "line": 1539,
          "doc": "",
          "span": 12
        },
        {
          "name": "Engine::load_bundled_testchamber",
          "line": 1551,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::set_game_folder",
          "line": 1556,
          "doc": "",
          "span": 40
        },
        {
          "name": "std::sort",
          "line": 1596,
          "doc": "",
          "span": 14
        },
        {
          "name": "Engine::start_new_game",
          "line": 1610,
          "doc": "",
          "span": 17
        },
        {
          "name": "Engine::start_hazard_course",
          "line": 1627,
          "doc": "",
          "span": 9
        },
        {
          "name": "Engine::consume_external_changelevel",
          "line": 1636,
          "doc": "",
          "span": 6
        },
        {
          "name": "Engine::load_bsp_file",
          "line": 1642,
          "doc": "",
          "span": 1007
        },
        {
          "name": "Engine::update_pvs_if_needed",
          "line": 2649,
          "doc": "",
          "span": 63
        },
        {
          "name": "Engine::update_animated_studios",
          "line": 2712,
          "doc": "",
          "span": 155
        },
        {
          "name": "Engine::toggle_flashlight",
          "line": 2867,
          "doc": "",
          "span": 13
        },
        {
          "name": "Engine::refresh_mod_from_assets",
          "line": 2880,
          "doc": "",
          "span": 110
        },
        {
          "name": "Engine::read_ui_asset_bytes",
          "line": 2990,
          "doc": "",
          "span": 88
        },
        {
          "name": "normalize_sound_clip_path",
          "line": 3078,
          "doc": "",
          "span": 18
        },
        {
          "name": "Engine::ensure_sound_loaded",
          "line": 3096,
          "doc": "",
          "span": 68
        },
        {
          "name": "Engine::play_sound_auto",
          "line": 3164,
          "doc": "",
          "span": 11
        },
        {
          "name": "Engine::play_ui_sound",
          "line": 3175,
          "doc": "",
          "span": 14
        },
        {
          "name": "Engine::load_original_ui_resources",
          "line": 3189,
          "doc": "",
          "span": 78
        },
        {
          "name": "Engine::update_buy_preview_texture",
          "line": 3267,
          "doc": "",
          "span": 21
        },
        {
          "name": "cs_weapon_buy_category",
          "line": 3288,
          "doc": "",
          "span": 13
        },
        {
          "name": "Engine::toggle_buy_menu",
          "line": 3301,
          "doc": "",
          "span": 18
        },
        {
          "name": "Engine::buy_menu_move",
          "line": 3319,
          "doc": "",
          "span": 16
        },
        {
          "name": "Engine::can_buy_now",
          "line": 3335,
          "doc": "",
          "span": 20
        },
        {
          "name": "Engine::buy_menu_select_number",
          "line": 3355,
          "doc": "",
          "span": 121
        },
        {
          "name": "Engine::buy_menu_confirm",
          "line": 3476,
          "doc": "",
          "span": 20
        },
        {
          "name": "Engine::toggle_team_menu",
          "line": 3496,
          "doc": "",
          "span": 10
        },
        {
          "name": "Engine::team_menu_move",
          "line": 3506,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::team_menu_select",
          "line": 3511,
          "doc": "",
          "span": 64
        },
        {
          "name": "Engine::select_weapon",
          "line": 3575,
          "doc": "",
          "span": 13
        },
        {
          "name": "Engine::cycle_weapon",
          "line": 3588,
          "doc": "",
          "span": 10
        },
        {
          "name": "Engine::drop_active_weapon",
          "line": 3598,
          "doc": "",
          "span": 35
        },
        {
          "name": "Engine::switch_last_weapon",
          "line": 3633,
          "doc": "",
          "span": 11
        },
        {
          "name": "Engine::reset_cs_round_spawn",
          "line": 3644,
          "doc": "",
          "span": 65
        },
        {
          "name": "Engine::push_local_voice_pcm",
          "line": 3709,
          "doc": "",
          "span": 8
        },
        {
          "name": "Engine::apply_cs_match_events",
          "line": 3717,
          "doc": "",
          "span": 85
        },
        {
          "name": "Engine::spawn_impact_sparks",
          "line": 3802,
          "doc": "",
          "span": 35
        },
        {
          "name": "Engine::spawn_bullet_decal",
          "line": 3837,
          "doc": "",
          "span": 50
        },
        {
          "name": "Engine::spawn_explosion_fx",
          "line": 3887,
          "doc": "",
          "span": 17
        },
        {
          "name": "Engine::detonate_explosion",
          "line": 3904,
          "doc": "",
          "span": 73
        },
        {
          "name": "Engine::step_projectiles",
          "line": 3977,
          "doc": "",
          "span": 139
        },
        {
          "name": "Engine::step_sparks_and_decals",
          "line": 4116,
          "doc": "",
          "span": 156
        },
        {
          "name": "Engine::trigger_screen_flash",
          "line": 4272,
          "doc": "",
          "span": 7
        },
        {
          "name": "Engine::apply_damage",
          "line": 4279,
          "doc": "",
          "span": 33
        },
        {
          "name": "Engine::apply_cs_damage",
          "line": 4312,
          "doc": "",
          "span": 31
        },
        {
          "name": "Engine::respawn_player",
          "line": 4343,
          "doc": "",
          "span": 77
        },
        {
          "name": "Engine::host_lan_server",
          "line": 4420,
          "doc": "",
          "span": 89
        },
        {
          "name": "Engine::connect_to_server",
          "line": 4509,
          "doc": "",
          "span": 34
        },
        {
          "name": "Engine::disconnect_multiplayer",
          "line": 4543,
          "doc": "",
          "span": 14
        },
        {
          "name": "Engine::discover_installed_mods",
          "line": 4557,
          "doc": "",
          "span": 113
        },
        {
          "name": "std::sort",
          "line": 4670,
          "doc": "",
          "span": 9
        },
        {
          "name": "Engine::cycle_spectator_cam_mode",
          "line": 4679,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::cycle_spectator_target",
          "line": 4684,
          "doc": "",
          "span": 21
        },
        {
          "name": "Engine::discover_steam_halflife_root",
          "line": 4705,
          "doc": "",
          "span": 60
        },
        {
          "name": "Engine::active_backend_display_name",
          "line": 4765,
          "doc": "",
          "span": 9
        },
        {
          "name": "Engine::format_system_diagnostics",
          "line": 4774,
          "doc": "",
          "span": 33
        },
        {
          "name": "Engine::capture_bug_report",
          "line": 4807,
          "doc": "",
          "span": 29
        },
        {
          "name": "Engine::build_github_bug_url",
          "line": 4836,
          "doc": "",
          "span": 60
        },
        {
          "name": "Engine::is_hl1_campaign_map",
          "line": 4896,
          "doc": "",
          "span": 18
        },
        {
          "name": "Engine::unload_world",
          "line": 4914,
          "doc": "",
          "span": 45
        },
        {
          "name": "Engine::send_chat_message",
          "line": 4959,
          "doc": "",
          "span": 10
        },
        {
          "name": "Engine::open_chat_input",
          "line": 4969,
          "doc": "",
          "span": 6
        },
        {
          "name": "Engine::chat_input_append_char",
          "line": 4975,
          "doc": "",
          "span": 7
        },
        {
          "name": "Engine::chat_input_backspace",
          "line": 4982,
          "doc": "",
          "span": 6
        },
        {
          "name": "Engine::chat_input_submit",
          "line": 4988,
          "doc": "",
          "span": 11
        },
        {
          "name": "Engine::chat_input_cancel",
          "line": 4999,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::start_lan_scan",
          "line": 5004,
          "doc": "",
          "span": 4
        },
        {
          "name": "Engine::scan_internet_servers",
          "line": 5008,
          "doc": "",
          "span": 15
        },
        {
          "name": "Engine::probe_server_addresses",
          "line": 5023,
          "doc": "",
          "span": 4
        },
        {
          "name": "Engine::load_multiplayer_stores",
          "line": 5027,
          "doc": "",
          "span": 15
        },
        {
          "name": "Engine::save_multiplayer_stores",
          "line": 5042,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::generate_active_invite_code",
          "line": 5047,
          "doc": "",
          "span": 19
        },
        {
          "name": "Engine::join_by_invite_code",
          "line": 5066,
          "doc": "",
          "span": 9
        },
        {
          "name": "Engine::multiplayer_status_summary",
          "line": 5075,
          "doc": "",
          "span": 78
        },
        {
          "name": "Engine::ensure_remote_player_model_loaded",
          "line": 5153,
          "doc": "",
          "span": 47
        },
        {
          "name": "Engine::get_or_load_world_mdl",
          "line": 5200,
          "doc": "",
          "span": 56
        },
        {
          "name": "Engine::rebuild_dynamic_entity_texture_atlas",
          "line": 5256,
          "doc": "",
          "span": 21
        },
        {
          "name": "Engine::update_remote_player_meshes",
          "line": 5277,
          "doc": "",
          "span": 533
        },
        {
          "name": "Engine::should_mirror_viewmodel_x",
          "line": 5810,
          "doc": "",
          "span": 10
        },
        {
          "name": "Engine::upload_active_viewmodel",
          "line": 5820,
          "doc": "",
          "span": 131
        },
        {
          "name": "Engine::update_viewmodel_animation",
          "line": 5951,
          "doc": "",
          "span": 118
        },
        {
          "name": "Engine::step_player",
          "line": 6069,
          "doc": "",
          "span": 1325
        },
        {
          "name": "Engine::resize",
          "line": 7394,
          "doc": "",
          "span": 7
        },
        {
          "name": "Engine::render_frame",
          "line": 7401,
          "doc": "",
          "span": 12
        },
        {
          "name": "std::abs",
          "line": 7413,
          "doc": "",
          "span": 552
        },
        {
          "name": "Engine::tick_once",
          "line": 7965,
          "doc": "",
          "span": 8
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/ui/include/gsr/ui/hud_renderer.hpp",
      "module": "engine/ui",
      "lines": 397,
      "ext": ".hpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "set_hud_sprite_entries",
          "line": 321,
          "doc": "",
          "span": 77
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
      "path": "engine/ui/src/hud_renderer.cpp",
      "module": "engine/ui",
      "lines": 2517,
      "ext": ".cpp",
      "symbol_count": 29,
      "symbols": [
        {
          "name": "ascii_to_cell",
          "line": 99,
          "doc": "",
          "span": 19
        },
        {
          "name": "compute_menu_layout",
          "line": 118,
          "doc": "",
          "span": 48
        },
        {
          "name": "parse_hud_txt",
          "line": 166,
          "doc": "",
          "span": 38
        },
        {
          "name": "HudRenderer::find_hud_sprite",
          "line": 204,
          "doc": "",
          "span": 7
        },
        {
          "name": "HudRenderer::build_bitmap_font_atlas",
          "line": 211,
          "doc": "",
          "span": 99
        },
        {
          "name": "HudRenderer::begin_frame",
          "line": 310,
          "doc": "",
          "span": 56
        },
        {
          "name": "HudRenderer::draw_rect",
          "line": 366,
          "doc": "",
          "span": 16
        },
        {
          "name": "HudRenderer::draw_text",
          "line": 382,
          "doc": "",
          "span": 40
        },
        {
          "name": "HudRenderer::draw_vgui_window",
          "line": 422,
          "doc": "",
          "span": 23
        },
        {
          "name": "HudRenderer::draw_vgui_panel",
          "line": 445,
          "doc": "",
          "span": 12
        },
        {
          "name": "HudRenderer::draw_vgui_button",
          "line": 457,
          "doc": "",
          "span": 46
        },
        {
          "name": "HudRenderer::draw_hud_number",
          "line": 503,
          "doc": "",
          "span": 29
        },
        {
          "name": "HudRenderer::draw_crosshair",
          "line": 532,
          "doc": "",
          "span": 15
        },
        {
          "name": "HudRenderer::draw_cs_radar",
          "line": 547,
          "doc": "",
          "span": 81
        },
        {
          "name": "HudRenderer::draw_cs_objective_icons",
          "line": 628,
          "doc": "",
          "span": 63
        },
        {
          "name": "HudRenderer::draw_action_progress_bar",
          "line": 691,
          "doc": "",
          "span": 38
        },
        {
          "name": "HudRenderer::draw_voice_indicators",
          "line": 729,
          "doc": "",
          "span": 50
        },
        {
          "name": "HudRenderer::draw_cs_buy_menu_vgui",
          "line": 779,
          "doc": "",
          "span": 79
        },
        {
          "name": "HudRenderer::draw_cs_team_menu_vgui",
          "line": 858,
          "doc": "",
          "span": 25
        },
        {
          "name": "HudRenderer::draw_scoreboard_vgui",
          "line": 883,
          "doc": "",
          "span": 113
        },
        {
          "name": "HudRenderer::draw_goldsrc_hud",
          "line": 996,
          "doc": "",
          "span": 670
        },
        {
          "name": "HudRenderer::draw_main_menu",
          "line": 1666,
          "doc": "",
          "span": 148
        },
        {
          "name": "HudRenderer::hit_test_main_menu",
          "line": 1814,
          "doc": "",
          "span": 10
        },
        {
          "name": "HudRenderer::draw_console_overlay",
          "line": 1824,
          "doc": "",
          "span": 83
        },
        {
          "name": "contains",
          "line": 1907,
          "doc": "",
          "span": 52
        },
        {
          "name": "compute_launcher_layout",
          "line": 1959,
          "doc": "",
          "span": 145
        },
        {
          "name": "clip_text_to_width",
          "line": 2104,
          "doc": "",
          "span": 11
        },
        {
          "name": "HudRenderer::draw_launcher",
          "line": 2115,
          "doc": "",
          "span": 344
        },
        {
          "name": "HudRenderer::hit_test_launcher",
          "line": 2459,
          "doc": "",
          "span": 59
        }
      ],
      "deps": [
        "engine/ui"
      ]
    },
    {
      "path": "engine/ui/src/multiplayer_dialogs.cpp",
      "module": "engine/ui",
      "lines": 1059,
      "ext": ".cpp",
      "symbol_count": 20,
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
          "span": 286
        },
        {
          "name": "compute_server_browser_layout",
          "line": 541,
          "doc": "",
          "span": 69
        },
        {
          "name": "draw_server_browser_dialog",
          "line": 610,
          "doc": "",
          "span": 204
        },
        {
          "name": "compute_friends_layout",
          "line": 814,
          "doc": "",
          "span": 38
        },
        {
          "name": "presence_label",
          "line": 852,
          "doc": "",
          "span": 13
        },
        {
          "name": "draw_friends_dialog",
          "line": 865,
          "doc": "",
          "span": 155
        },
        {
          "name": "compute_toast_rects",
          "line": 1020,
          "doc": "",
          "span": 13
        },
        {
          "name": "draw_invite_toast",
          "line": 1033,
          "doc": "",
          "span": 27
        }
      ],
      "deps": [
        "engine/ui"
      ]
    },
    {
      "path": "engine/world/include/gsr/world/cs_match.hpp",
      "module": "engine/world",
      "lines": 538,
      "ext": ".hpp",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "clear",
          "line": 233,
          "doc": "",
          "span": 195
        },
        {
          "name": "teleport_bot",
          "line": 428,
          "doc": "",
          "span": 111
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/physics"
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
      "lines": 180,
      "ext": ".hpp",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "set_slot_state",
          "line": 107,
          "doc": "",
          "span": 35
        },
        {
          "name": "slot",
          "line": 142,
          "doc": "",
          "span": 39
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
      "lines": 624,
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
      "lines": 3094,
      "ext": ".cpp",
      "symbol_count": 56,
      "symbols": [
        {
          "name": "to_lower_ascii",
          "line": 76,
          "doc": "",
          "span": 50
        },
        {
          "name": "parse_vec3",
          "line": 126,
          "doc": "",
          "span": 13
        },
        {
          "name": "parse_entity_yaw_rad",
          "line": 139,
          "doc": "",
          "span": 10
        },
        {
          "name": "vec_add",
          "line": 149,
          "doc": "",
          "span": 4
        },
        {
          "name": "vec_scale",
          "line": 153,
          "doc": "",
          "span": 4
        },
        {
          "name": "vec_len_sq",
          "line": 157,
          "doc": "",
          "span": 4
        },
        {
          "name": "vec_len",
          "line": 161,
          "doc": "",
          "span": 4
        },
        {
          "name": "vec_dist",
          "line": 165,
          "doc": "",
          "span": 4
        },
        {
          "name": "vec_dist_xy",
          "line": 169,
          "doc": "",
          "span": 6
        },
        {
          "name": "point_in_aabb",
          "line": 175,
          "doc": "",
          "span": 6
        },
        {
          "name": "segment_intersects_sphere",
          "line": 181,
          "doc": "",
          "span": 45
        },
        {
          "name": "is_primary_classname",
          "line": 226,
          "doc": "",
          "span": 9
        },
        {
          "name": "is_pistol_classname",
          "line": 235,
          "doc": "",
          "span": 52
        },
        {
          "name": "pack_nav_grid_key",
          "line": 287,
          "doc": "",
          "span": 14
        },
        {
          "name": "CsMatchSystem::clear",
          "line": 301,
          "doc": "============================================================================",
          "span": 20
        },
        {
          "name": "CsMatchSystem::next_rand",
          "line": 321,
          "doc": "",
          "span": 9
        },
        {
          "name": "CsMatchSystem::rand_unit",
          "line": 330,
          "doc": "",
          "span": 4
        },
        {
          "name": "CsMatchSystem::rand_range",
          "line": 334,
          "doc": "",
          "span": 4
        },
        {
          "name": "CsMatchSystem::find_bot",
          "line": 338,
          "doc": "",
          "span": 9
        },
        {
          "name": "CsMatchSystem::find_bot",
          "line": 347,
          "doc": "",
          "span": 13
        },
        {
          "name": "CsMatchSystem::load_from_world",
          "line": 360,
          "doc": "============================================================================",
          "span": 161
        },
        {
          "name": "CsMatchSystem::is_in_bomb_site",
          "line": 521,
          "doc": "",
          "span": 9
        },
        {
          "name": "CsMatchSystem::bomb_site_label",
          "line": 530,
          "doc": "",
          "span": 9
        },
        {
          "name": "CsMatchSystem::is_in_buyzone",
          "line": 539,
          "doc": "",
          "span": 32
        },
        {
          "name": "CsMatchSystem::is_in_rescue_zone",
          "line": 571,
          "doc": "",
          "span": 13
        },
        {
          "name": "CsMatchSystem::set_c4_timer_duration",
          "line": 584,
          "doc": "============================================================================",
          "span": 7
        },
        {
          "name": "CsMatchSystem::reset_bomb_state",
          "line": 591,
          "doc": "",
          "span": 6
        },
        {
          "name": "CsMatchSystem::detonate_c4",
          "line": 597,
          "doc": "",
          "span": 156
        },
        {
          "name": "CsMatchSystem::try_use_hostage",
          "line": 753,
          "doc": "============================================================================",
          "span": 126
        },
        {
          "name": "CsMatchSystem::damage_hostage",
          "line": 879,
          "doc": "",
          "span": 373
        },
        {
          "name": "CsMatchSystem::is_line_blocked_by_smoke",
          "line": 1252,
          "doc": "",
          "span": 15
        },
        {
          "name": "CsMatchSystem::build_nav_graph",
          "line": 1267,
          "doc": "============================================================================",
          "span": 192
        },
        {
          "name": "CsMatchSystem::find_nav_path",
          "line": 1459,
          "doc": "",
          "span": 106
        },
        {
          "name": "CsMatchSystem::assign_bot_goal",
          "line": 1565,
          "doc": "",
          "span": 15
        },
        {
          "name": "CsMatchSystem::alert_sound",
          "line": 1580,
          "doc": "",
          "span": 20
        },
        {
          "name": "CsMatchSystem::try_play_radio",
          "line": 1600,
          "doc": "",
          "span": 12
        },
        {
          "name": "CsMatchSystem::weapon_stats_for",
          "line": 1612,
          "doc": "",
          "span": 41
        },
        {
          "name": "CsMatchSystem::set_bot_difficulty",
          "line": 1653,
          "doc": "",
          "span": 4
        },
        {
          "name": "CsMatchSystem::resolve_bot_sound",
          "line": 1657,
          "doc": "",
          "span": 18
        },
        {
          "name": "CsMatchSystem::pick_dm_spawn",
          "line": 1675,
          "doc": "",
          "span": 30
        },
        {
          "name": "CsMatchSystem::pick_spawn_for_team",
          "line": 1705,
          "doc": "",
          "span": 19
        },
        {
          "name": "CsMatchSystem::equip_bot_for_round",
          "line": 1724,
          "doc": "",
          "span": 88
        },
        {
          "name": "CsMatchSystem::add_bot",
          "line": 1812,
          "doc": "",
          "span": 62
        },
        {
          "name": "CsMatchSystem::set_bot_quota",
          "line": 1874,
          "doc": "",
          "span": 24
        },
        {
          "name": "CsMatchSystem::kick_bots",
          "line": 1898,
          "doc": "",
          "span": 42
        },
        {
          "name": "CsMatchSystem::kill_all_bots",
          "line": 1940,
          "doc": "",
          "span": 149
        },
        {
          "name": "CsMatchSystem::pick_bot_goal",
          "line": 2089,
          "doc": "",
          "span": 145
        },
        {
          "name": "CsMatchSystem::drop_bot_gear",
          "line": 2234,
          "doc": "",
          "span": 91
        },
        {
          "name": "vec_dist",
          "line": 2325,
          "doc": "",
          "span": 178
        },
        {
          "name": "has_line_of_sight",
          "line": 2503,
          "doc": "",
          "span": 19
        },
        {
          "name": "has_line_of_sight",
          "line": 2522,
          "doc": "",
          "span": 66
        },
        {
          "name": "vec_dist",
          "line": 2588,
          "doc": "",
          "span": 24
        },
        {
          "name": "vec_dist",
          "line": 2612,
          "doc": "",
          "span": 226
        },
        {
          "name": "std::abs",
          "line": 2838,
          "doc": "",
          "span": 236
        },
        {
          "name": "CsMatchSystem::alive_ct_bots",
          "line": 3074,
          "doc": "",
          "span": 10
        },
        {
          "name": "CsMatchSystem::alive_t_bots",
          "line": 3084,
          "doc": "",
          "span": 11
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
      "lines": 2381,
      "ext": ".cpp",
      "symbol_count": 42,
      "symbols": [
        {
          "name": "to_lower_ascii",
          "line": 13,
          "doc": "",
          "span": 10
        },
        {
          "name": "normalize_path",
          "line": 23,
          "doc": "",
          "span": 10
        },
        {
          "name": "basename_no_ext",
          "line": 33,
          "doc": "",
          "span": 12
        },
        {
          "name": "contains_any",
          "line": 45,
          "doc": "",
          "span": 9
        },
        {
          "name": "prettify_stem",
          "line": 54,
          "doc": "",
          "span": 20
        },
        {
          "name": "extract_v_mdl_stem",
          "line": 74,
          "doc": "",
          "span": 9
        },
        {
          "name": "extract_script_stem",
          "line": 83,
          "doc": "",
          "span": 227
        },
        {
          "name": "build_cstrike_weapon_catalog",
          "line": 310,
          "doc": "",
          "span": 1082
        },
        {
          "name": "ModArsenal::configure",
          "line": 1392,
          "doc": "=============================================================================",
          "span": 28
        },
        {
          "name": "ModArsenal::reset_loadout",
          "line": 1420,
          "doc": "",
          "span": 54
        },
        {
          "name": "ModArsenal::find_by_classname",
          "line": 1474,
          "doc": "",
          "span": 10
        },
        {
          "name": "ModArsenal::give_weapon",
          "line": 1484,
          "doc": "",
          "span": 60
        },
        {
          "name": "ModArsenal::select_by_index",
          "line": 1544,
          "doc": "",
          "span": 24
        },
        {
          "name": "ModArsenal::select_slot",
          "line": 1568,
          "doc": "",
          "span": 24
        },
        {
          "name": "ModArsenal::cycle_weapon",
          "line": 1592,
          "doc": "",
          "span": 16
        },
        {
          "name": "ModArsenal::select_last_weapon",
          "line": 1608,
          "doc": "",
          "span": 9
        },
        {
          "name": "ModArsenal::remove_weapon",
          "line": 1617,
          "doc": "",
          "span": 32
        },
        {
          "name": "ModArsenal::drop_active",
          "line": 1649,
          "doc": "",
          "span": 407
        },
        {
          "name": "ModArsenal::set_money",
          "line": 2056,
          "doc": "",
          "span": 4
        },
        {
          "name": "ModArsenal::add_money",
          "line": 2060,
          "doc": "",
          "span": 5
        },
        {
          "name": "ModArsenal::buy_weapon",
          "line": 2065,
          "doc": "",
          "span": 35
        },
        {
          "name": "ModArsenal::refill_all_ammo",
          "line": 2100,
          "doc": "",
          "span": 14
        },
        {
          "name": "ModArsenal::refill_slot_ammo",
          "line": 2114,
          "doc": "",
          "span": 15
        },
        {
          "name": "ModArsenal::buy_catalog",
          "line": 2129,
          "doc": "",
          "span": 11
        },
        {
          "name": "ModArsenal::active_def",
          "line": 2140,
          "doc": "",
          "span": 7
        },
        {
          "name": "ModArsenal::active_slot_state",
          "line": 2147,
          "doc": "",
          "span": 7
        },
        {
          "name": "ModArsenal::active_max_speed",
          "line": 2154,
          "doc": "",
          "span": 16
        },
        {
          "name": "ModArsenal::zoom_fov",
          "line": 2170,
          "doc": "",
          "span": 14
        },
        {
          "name": "ModArsenal::is_silenced",
          "line": 2184,
          "doc": "",
          "span": 4
        },
        {
          "name": "ModArsenal::is_burst_mode",
          "line": 2188,
          "doc": "",
          "span": 4
        },
        {
          "name": "ModArsenal::owned_weapons",
          "line": 2192,
          "doc": "",
          "span": 18
        },
        {
          "name": "CsRoundManager::configure",
          "line": 2210,
          "doc": "",
          "span": 9
        },
        {
          "name": "CsRoundManager::set_freeze_time",
          "line": 2219,
          "doc": "",
          "span": 6
        },
        {
          "name": "CsRoundManager::set_round_time",
          "line": 2225,
          "doc": "",
          "span": 6
        },
        {
          "name": "CsRoundManager::set_c4_timer",
          "line": 2231,
          "doc": "",
          "span": 6
        },
        {
          "name": "CsRoundManager::reset",
          "line": 2237,
          "doc": "",
          "span": 13
        },
        {
          "name": "CsRoundManager::end_round",
          "line": 2250,
          "doc": "",
          "span": 31
        },
        {
          "name": "CsRoundManager::start_next_round",
          "line": 2281,
          "doc": "",
          "span": 12
        },
        {
          "name": "CsRoundManager::step",
          "line": 2293,
          "doc": "",
          "span": 61
        },
        {
          "name": "CsRoundManager::plant_bomb",
          "line": 2354,
          "doc": "",
          "span": 11
        },
        {
          "name": "CsRoundManager::defuse_bomb",
          "line": 2365,
          "doc": "",
          "span": 8
        },
        {
          "name": "CsRoundManager::force_round_end",
          "line": 2373,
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
      "lines": 672,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "weapon_spec",
          "line": 97,
          "doc": "",
          "span": 5
        },
        {
          "name": "build_procedural_viewmodel",
          "line": 102,
          "doc": "",
          "span": 85
        },
        {
          "name": "WeaponArsenal::reset_default_loadout",
          "line": 187,
          "doc": "",
          "span": 31
        },
        {
          "name": "WeaponArsenal::select_weapon",
          "line": 218,
          "doc": "",
          "span": 21
        },
        {
          "name": "WeaponArsenal::cycle_weapon",
          "line": 239,
          "doc": "",
          "span": 12
        },
        {
          "name": "WeaponArsenal::give_weapon",
          "line": 251,
          "doc": "",
          "span": 26
        },
        {
          "name": "WeaponArsenal::give_ammo",
          "line": 277,
          "doc": "",
          "span": 9
        },
        {
          "name": "WeaponArsenal::give_mp5_grenades",
          "line": 286,
          "doc": "",
          "span": 387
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
      "lines": 4243,
      "ext": ".cpp",
      "symbol_count": 64,
      "symbols": [
        {
          "name": "to_lower",
          "line": 32,
          "doc": "",
          "span": 8
        },
        {
          "name": "get_kv_float",
          "line": 40,
          "doc": "",
          "span": 10
        },
        {
          "name": "get_kv_str",
          "line": 50,
          "doc": "",
          "span": 5
        },
        {
          "name": "parse_vec3",
          "line": 55,
          "doc": "",
          "span": 5
        },
        {
          "name": "movedir_from_angle",
          "line": 60,
          "doc": "",
          "span": 7
        },
        {
          "name": "aabb_overlaps",
          "line": 67,
          "doc": "",
          "span": 6
        },
        {
          "name": "strip_leading_bang",
          "line": 73,
          "doc": "",
          "span": 7
        },
        {
          "name": "rot_axis_from_spawnflags",
          "line": 80,
          "doc": "",
          "span": 6
        },
        {
          "name": "parse_movedir_from_kv",
          "line": 86,
          "doc": "",
          "span": 19
        },
        {
          "name": "parse_rendercolor",
          "line": 105,
          "doc": "",
          "span": 9
        },
        {
          "name": "try_map_pickup_classname",
          "line": 114,
          "doc": "",
          "span": 33
        },
        {
          "name": "evaluate_goldsrc_lightstyles",
          "line": 147,
          "doc": "",
          "span": 18
        },
        {
          "name": "WorldSimulation::clear",
          "line": 165,
          "doc": "",
          "span": 45
        },
        {
          "name": "WorldSimulation::load_from_world",
          "line": 210,
          "doc": "",
          "span": 974
        },
        {
          "name": "std::abs",
          "line": 1184,
          "doc": "",
          "span": 166
        },
        {
          "name": "WorldSimulation::lookup_path_node",
          "line": 1350,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::is_master_triggered",
          "line": 1356,
          "doc": "",
          "span": 22
        },
        {
          "name": "WorldSimulation::current_offset_goldsrc",
          "line": 1378,
          "doc": "",
          "span": 31
        },
        {
          "name": "WorldSimulation::entity_world_aabb",
          "line": 1409,
          "doc": "",
          "span": 23
        },
        {
          "name": "std::abs",
          "line": 1432,
          "doc": "",
          "span": 22
        },
        {
          "name": "WorldSimulation::entity_center_yup",
          "line": 1454,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::queue_changelevel",
          "line": 1464,
          "doc": "",
          "span": 53
        },
        {
          "name": "WorldSimulation::kill_target",
          "line": 1517,
          "doc": "",
          "span": 84
        },
        {
          "name": "WorldSimulation::break_entity",
          "line": 1601,
          "doc": "",
          "span": 68
        },
        {
          "name": "WorldSimulation::trigger_scripted_sequence",
          "line": 1669,
          "doc": "",
          "span": 52
        },
        {
          "name": "WorldSimulation::emit_env_fx",
          "line": 1721,
          "doc": "",
          "span": 29
        },
        {
          "name": "WorldSimulation::activate_entity",
          "line": 1750,
          "doc": "",
          "span": 208
        },
        {
          "name": "WorldSimulation::fire_target",
          "line": 1958,
          "doc": "",
          "span": 4
        },
        {
          "name": "WorldSimulation::fire_target_impl",
          "line": 1962,
          "doc": "",
          "span": 221
        },
        {
          "name": "WorldSimulation::emit_dirty_slice",
          "line": 2183,
          "doc": "",
          "span": 71
        },
        {
          "name": "WorldSimulation::ground_entities",
          "line": 2254,
          "doc": "",
          "span": 51
        },
        {
          "name": "WorldSimulation::emit_collapsed_slice",
          "line": 2305,
          "doc": "",
          "span": 13
        },
        {
          "name": "WorldSimulation::damage_entity",
          "line": 2318,
          "doc": "",
          "span": 413
        },
        {
          "name": "std::abs",
          "line": 2731,
          "doc": "",
          "span": 393
        },
        {
          "name": "std::abs",
          "line": 3124,
          "doc": "",
          "span": 307
        },
        {
          "name": "WorldSimulation::collect_solid_boxes",
          "line": 3431,
          "doc": "",
          "span": 41
        },
        {
          "name": "std::abs",
          "line": 3472,
          "doc": "",
          "span": 92
        },
        {
          "name": "WorldSimulation::take_dirty_vertex_slices",
          "line": 3564,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::take_sound_events",
          "line": 3570,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::take_sentence_events",
          "line": 3576,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::take_teleport_events",
          "line": 3582,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::take_pickup_events",
          "line": 3588,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::take_damage_events",
          "line": 3594,
          "doc": "",
          "span": 33
        },
        {
          "name": "WorldSimulation::take_push_events",
          "line": 3627,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::take_fx_events",
          "line": 3633,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::take_weapon_strip_event",
          "line": 3639,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::set_global_state",
          "line": 3645,
          "doc": "",
          "span": 5
        },
        {
          "name": "WorldSimulation::take_changelevel_request",
          "line": 3650,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::apply_landmark_transition",
          "line": 3656,
          "doc": "",
          "span": 104
        },
        {
          "name": "WorldSimulation::intact_breakable_count",
          "line": 3760,
          "doc": "",
          "span": 8
        },
        {
          "name": "WorldSimulation::entity_state_by_targetname",
          "line": 3768,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::entity_offset_by_targetname",
          "line": 3778,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::entity_frame_delta",
          "line": 3788,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::is_entity_moving",
          "line": 3798,
          "doc": "",
          "span": 17
        },
        {
          "name": "WorldSimulation::entity_yaw_by_targetname",
          "line": 3815,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::entity_yaw_delta",
          "line": 3825,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::entity_world_pivot",
          "line": 3835,
          "doc": "",
          "span": 14
        },
        {
          "name": "WorldSimulation::alive_npc_count",
          "line": 3849,
          "doc": "",
          "span": 80
        },
        {
          "name": "WorldSimulation::damage_npc",
          "line": 3929,
          "doc": "",
          "span": 35
        },
        {
          "name": "WorldSimulation::notify_npc_script_finished",
          "line": 3964,
          "doc": "",
          "span": 14
        },
        {
          "name": "WorldSimulation::serialize_state",
          "line": 3978,
          "doc": "",
          "span": 61
        },
        {
          "name": "WorldSimulation::deserialize_state",
          "line": 4039,
          "doc": "",
          "span": 155
        },
        {
          "name": "WorldSimulation::export_replicated_states",
          "line": 4194,
          "doc": "",
          "span": 24
        },
        {
          "name": "WorldSimulation::apply_replicated_states",
          "line": 4218,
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
      "path": "platform/android/app/src/main/cpp/android_main.cpp",
      "module": "platform/android",
      "lines": 1103,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "jstring_to_std",
          "line": 121,
          "doc": "",
          "span": 10
        },
        {
          "name": "sanitize_modified_utf8",
          "line": 131,
          "doc": "so JNI env->NewStringUTF never aborts under ART CheckJNI.",
          "span": 55
        },
        {
          "name": "normalize_rel_key",
          "line": 186,
          "doc": "",
          "span": 9
        },
        {
          "name": "is_cstrike_map_label",
          "line": 195,
          "doc": "",
          "span": 18
        },
        {
          "name": "sync_cached_input_cvars_on_render_thread",
          "line": 213,
          "doc": "",
          "span": 9
        },
        {
          "name": "sync_cached_mod_state_on_render_thread",
          "line": 222,
          "doc": "",
          "span": 12
        },
        {
          "name": "apply_asset_ops_on_render_thread",
          "line": 234,
          "doc": "",
          "span": 40
        },
        {
          "name": "stop_render_loop",
          "line": 274,
          "doc": "",
          "span": 830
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
      "lines": 2417,
      "ext": ".kt",
      "symbol_count": 47,
      "symbols": [
        {
          "name": "ThumbstickOverlayView",
          "line": 61,
          "doc": "",
          "span": 20
        },
        {
          "name": "onDraw",
          "line": 81,
          "doc": "",
          "span": 85
        },
        {
          "name": "run",
          "line": 166,
          "doc": "",
          "span": 45
        },
        {
          "name": "onCreate",
          "line": 211,
          "doc": "",
          "span": 133
        },
        {
          "name": "when",
          "line": 344,
          "doc": "",
          "span": 43
        },
        {
          "name": "when",
          "line": 387,
          "doc": "",
          "span": 21
        },
        {
          "name": "when",
          "line": 408,
          "doc": "",
          "span": 79
        },
        {
          "name": "when",
          "line": 487,
          "doc": "",
          "span": 15
        },
        {
          "name": "when",
          "line": 502,
          "doc": "",
          "span": 311
        },
        {
          "name": "refreshStarterMenuState",
          "line": 813,
          "doc": "",
          "span": 51
        },
        {
          "name": "showModSwitcherDialog",
          "line": 864,
          "doc": "",
          "span": 28
        },
        {
          "name": "setMenuVisible",
          "line": 892,
          "doc": "",
          "span": 28
        },
        {
          "name": "onBackPressed",
          "line": 920,
          "doc": "",
          "span": 9
        },
        {
          "name": "startHalfLifeCampaign",
          "line": 929,
          "doc": "",
          "span": 22
        },
        {
          "name": "loadMapByName",
          "line": 951,
          "doc": "",
          "span": 62
        },
        {
          "name": "onPause",
          "line": 1013,
          "doc": "",
          "span": 6
        },
        {
          "name": "onStop",
          "line": 1019,
          "doc": "",
          "span": 6
        },
        {
          "name": "onDestroy",
          "line": 1025,
          "doc": "",
          "span": 14
        },
        {
          "name": "showManagedDialog",
          "line": 1039,
          "doc": "",
          "span": 13
        },
        {
          "name": "loadSavedOptions",
          "line": 1052,
          "doc": "",
          "span": 28
        },
        {
          "name": "saveAndApplyAllOptions",
          "line": 1080,
          "doc": "",
          "span": 58
        },
        {
          "name": "showOptionsDialog",
          "line": 1138,
          "doc": "",
          "span": 8
        },
        {
          "name": "addSection",
          "line": 1146,
          "doc": "",
          "span": 26
        },
        {
          "name": "onProgressChanged",
          "line": 1172,
          "doc": "",
          "span": 6
        },
        {
          "name": "onStopTrackingTouch",
          "line": 1178,
          "doc": "",
          "span": 9
        },
        {
          "name": "addSwitch",
          "line": 1187,
          "doc": "",
          "span": 155
        },
        {
          "name": "showMultiplayerDialog",
          "line": 1342,
          "doc": "",
          "span": 15
        },
        {
          "name": "when",
          "line": 1357,
          "doc": "",
          "span": 88
        },
        {
          "name": "showLanBrowserDialog",
          "line": 1445,
          "doc": "",
          "span": 27
        },
        {
          "name": "showConsoleDialog",
          "line": 1472,
          "doc": "",
          "span": 20
        },
        {
          "name": "openGameFolderPicker",
          "line": 1492,
          "doc": "",
          "span": 8
        },
        {
          "name": "openBspPicker",
          "line": 1500,
          "doc": "",
          "span": 9
        },
        {
          "name": "showMapPickerDialog",
          "line": 1509,
          "doc": "",
          "span": 46
        },
        {
          "name": "when",
          "line": 1555,
          "doc": "",
          "span": 15
        },
        {
          "name": "scanGameFolderTree",
          "line": 1570,
          "doc": "",
          "span": 34
        },
        {
          "name": "scanDir",
          "line": 1604,
          "doc": "",
          "span": 221
        },
        {
          "name": "preloadCoreWeaponAssets",
          "line": 1825,
          "doc": "",
          "span": 112
        },
        {
          "name": "preloadMapAssetsFromIndex",
          "line": 1937,
          "doc": "",
          "span": 109
        },
        {
          "name": "loadBspFromUri",
          "line": 2046,
          "doc": "",
          "span": 96
        },
        {
          "name": "onActivityResult",
          "line": 2142,
          "doc": "",
          "span": 34
        },
        {
          "name": "when",
          "line": 2176,
          "doc": "",
          "span": 59
        },
        {
          "name": "onWindowFocusChanged",
          "line": 2235,
          "doc": "",
          "span": 6
        },
        {
          "name": "enableImmersiveMode",
          "line": 2241,
          "doc": "",
          "span": 11
        },
        {
          "name": "surfaceCreated",
          "line": 2252,
          "doc": "",
          "span": 23
        },
        {
          "name": "surfaceChanged",
          "line": 2275,
          "doc": "",
          "span": 4
        },
        {
          "name": "surfaceDestroyed",
          "line": 2279,
          "doc": "",
          "span": 94
        },
        {
          "name": "stopVoiceCapture",
          "line": 2373,
          "doc": "",
          "span": 45
        }
      ],
      "deps": []
    },
    {
      "path": "platform/desktop/main.cpp",
      "module": "platform/desktop",
      "lines": 3495,
      "ext": ".cpp",
      "symbol_count": 42,
      "symbols": [
        {
          "name": "handle_dedicated_signal",
          "line": 43,
          "doc": "",
          "span": 4
        },
        {
          "name": "print_usage",
          "line": 47,
          "doc": "",
          "span": 21
        },
        {
          "name": "pace_frame_if_capped",
          "line": 68,
          "doc": "",
          "span": 57
        },
        {
          "name": "available_desktop_backends",
          "line": 125,
          "doc": "",
          "span": 15
        },
        {
          "name": "read_saved_backend_from_cfg",
          "line": 140,
          "doc": "",
          "span": 30
        },
        {
          "name": "ensure_desktop_graphics_cvars",
          "line": 170,
          "doc": "",
          "span": 19
        },
        {
          "name": "save_per_game_settings",
          "line": 189,
          "doc": "",
          "span": 18
        },
        {
          "name": "exec_cfg_file",
          "line": 207,
          "doc": "",
          "span": 13
        },
        {
          "name": "load_per_game_settings",
          "line": 220,
          "doc": "",
          "span": 5
        },
        {
          "name": "save_desktop_settings",
          "line": 225,
          "doc": "",
          "span": 33
        },
        {
          "name": "load_desktop_settings",
          "line": 258,
          "doc": "",
          "span": 11
        },
        {
          "name": "open_url_in_browser",
          "line": 269,
          "doc": "",
          "span": 12
        },
        {
          "name": "copy_text_to_clipboard",
          "line": 281,
          "doc": "",
          "span": 46
        },
        {
          "name": "load_saved_valve_folder",
          "line": 327,
          "doc": "",
          "span": 19
        },
        {
          "name": "save_valve_folder",
          "line": 346,
          "doc": "",
          "span": 5
        },
        {
          "name": "fmt_num",
          "line": 351,
          "doc": "",
          "span": 7
        },
        {
          "name": "handle_escape",
          "line": 358,
          "doc": "Returns true if menu was closed; false if it stepped back to Main page",
          "span": 24
        },
        {
          "name": "sync_to_engine",
          "line": 382,
          "doc": "",
          "span": 339
        },
        {
          "name": "apply_graphics_option",
          "line": 721,
          "doc": "",
          "span": 168
        },
        {
          "name": "adjust_selected",
          "line": 889,
          "doc": "",
          "span": 348
        },
        {
          "name": "handle_launcher_hover",
          "line": 1237,
          "doc": "",
          "span": 7
        },
        {
          "name": "handle_launcher_char",
          "line": 1244,
          "doc": "",
          "span": 9
        },
        {
          "name": "handle_launcher_backspace",
          "line": 1253,
          "doc": "",
          "span": 9
        },
        {
          "name": "submit_launcher_add_friend",
          "line": 1262,
          "doc": "",
          "span": 43
        },
        {
          "name": "handle_launcher_click",
          "line": 1305,
          "doc": "",
          "span": 271
        },
        {
          "name": "build_desktop_window_title",
          "line": 1576,
          "doc": "",
          "span": 40
        },
        {
          "name": "is_gameplay_overlay_open",
          "line": 1616,
          "doc": "",
          "span": 4
        },
        {
          "name": "team_menu_option_for_index",
          "line": 1620,
          "doc": "",
          "span": 102
        },
        {
          "name": "apply_win32_resolution",
          "line": 1722,
          "doc": "",
          "span": 19
        },
        {
          "name": "set_win32_mouse_lock",
          "line": 1741,
          "doc": "",
          "span": 29
        },
        {
          "name": "browse_win32_folder",
          "line": 1770,
          "doc": "",
          "span": 23
        },
        {
          "name": "update_win32_title",
          "line": 1793,
          "doc": "",
          "span": 6
        },
        {
          "name": "win32_wnd_proc",
          "line": 1799,
          "doc": "",
          "span": 496
        },
        {
          "name": "start",
          "line": 2295,
          "doc": "",
          "span": 18
        },
        {
          "name": "waveInAddBuffer",
          "line": 2313,
          "doc": "",
          "span": 12
        },
        {
          "name": "poll",
          "line": 2325,
          "doc": "",
          "span": 18
        },
        {
          "name": "stop",
          "line": 2343,
          "doc": "",
          "span": 19
        },
        {
          "name": "run_win32_windowed",
          "line": 2362,
          "doc": "",
          "span": 319
        },
        {
          "name": "apply_x11_fullscreen",
          "line": 2681,
          "doc": "",
          "span": 31
        },
        {
          "name": "apply_x11_resolution",
          "line": 2712,
          "doc": "",
          "span": 10
        },
        {
          "name": "run_x11_windowed",
          "line": 2722,
          "doc": "",
          "span": 576
        },
        {
          "name": "main",
          "line": 3298,
          "doc": "",
          "span": 198
        }
      ],
      "deps": [
        "engine/core",
        "engine/runtime"
      ]
    },
    {
      "path": "platform/desktop/main_macos.mm",
      "module": "platform/desktop",
      "lines": 1846,
      "ext": ".mm",
      "symbol_count": 19,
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
          "span": 4
        },
        {
          "name": "team_menu_option_for_index",
          "line": 248,
          "doc": "",
          "span": 5
        },
        {
          "name": "digit_for_keycode",
          "line": 253,
          "doc": "",
          "span": 16
        },
        {
          "name": "backend_label",
          "line": 269,
          "doc": "",
          "span": 21
        },
        {
          "name": "load_saved_valve_folder",
          "line": 290,
          "doc": "",
          "span": 9
        },
        {
          "name": "save_valve_folder",
          "line": 299,
          "doc": "",
          "span": 5
        },
        {
          "name": "fmt_num",
          "line": 304,
          "doc": "",
          "span": 6
        },
        {
          "name": "handle_escape",
          "line": 310,
          "doc": "",
          "span": 21
        },
        {
          "name": "sync_to_engine",
          "line": 331,
          "doc": "",
          "span": 590
        },
        {
          "name": "build_macos_window_title",
          "line": 921,
          "doc": "",
          "span": 737
        },
        {
          "name": "main",
          "line": 1658,
          "doc": "",
          "span": 189
        }
      ],
      "deps": [
        "engine/core",
        "engine/runtime"
      ]
    },
    {
      "path": "shaders/README.md",
      "module": "shaders",
      "lines": 13,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/world/bsp_world.hlsl",
      "module": "shaders",
      "lines": 73,
      "ext": ".hlsl",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "tests/core_tests.cpp",
      "module": "tests",
      "lines": 4452,
      "ext": ".cpp",
      "symbol_count": 55,
      "symbols": [
        {
          "name": "expect",
          "line": 45,
          "doc": "",
          "span": 8
        },
        {
          "name": "append_le",
          "line": 53,
          "doc": "",
          "span": 7
        },
        {
          "name": "write_le",
          "line": 60,
          "doc": "",
          "span": 4
        },
        {
          "name": "make_synthetic_miptex",
          "line": 64,
          "doc": "",
          "span": 31
        },
        {
          "name": "test_job_system",
          "line": 95,
          "doc": "",
          "span": 10
        },
        {
          "name": "test_cvar_and_console",
          "line": 105,
          "doc": "",
          "span": 18
        },
        {
          "name": "test_vfs_priority",
          "line": 123,
          "doc": "",
          "span": 27
        },
        {
          "name": "test_wad3_decode",
          "line": 150,
          "doc": "",
          "span": 25
        },
        {
          "name": "test_tga_and_spr2_decoders",
          "line": 175,
          "doc": "",
          "span": 35
        },
        {
          "name": "test_animated_mdl10_rle_and_slerp",
          "line": 210,
          "doc": "",
          "span": 89
        },
        {
          "name": "test_bsp_pvs_decompression",
          "line": 299,
          "doc": "",
          "span": 26
        },
        {
          "name": "test_bundled_testchamber_and_physics",
          "line": 325,
          "doc": "",
          "span": 43
        },
        {
          "name": "test_trains_and_player_carry",
          "line": 368,
          "doc": "",
          "span": 83
        },
        {
          "name": "test_translucent_batch_sorting",
          "line": 451,
          "doc": "",
          "span": 19
        },
        {
          "name": "test_visible_pickup_collapse_and_respawn",
          "line": 470,
          "doc": "",
          "span": 25
        },
        {
          "name": "std::abs",
          "line": 495,
          "doc": "",
          "span": 8
        },
        {
          "name": "test_impact_sparks_and_bullet_decals",
          "line": 503,
          "doc": "",
          "span": 31
        },
        {
          "name": "test_wav_decoder_and_3d_audio_mixer",
          "line": 534,
          "doc": "",
          "span": 76
        },
        {
          "name": "test_interactive_world_water_and_ladders",
          "line": 610,
          "doc": "",
          "span": 51
        },
        {
          "name": "test_goldsrc_compat_bridges_and_2d_hud",
          "line": 661,
          "doc": "",
          "span": 54
        },
        {
          "name": "test_bsp_tjunction_newell_winding",
          "line": 715,
          "doc": "",
          "span": 80
        },
        {
          "name": "test_math",
          "line": 795,
          "doc": "",
          "span": 12
        },
        {
          "name": "test_weapons_damage_pickups_and_breakables",
          "line": 807,
          "doc": "",
          "span": 85
        },
        {
          "name": "test_v070_hardening_regressions",
          "line": 892,
          "doc": "",
          "span": 188
        },
        {
          "name": "test_multiplayer_udp_loopback",
          "line": 1080,
          "doc": "",
          "span": 204
        },
        {
          "name": "test_starter_menu_and_valve_folder_launcher",
          "line": 1284,
          "doc": "",
          "span": 47
        },
        {
          "name": "test_ent_dump_and_trigger_logic",
          "line": 1331,
          "doc": "",
          "span": 49
        },
        {
          "name": "test_v083_tram_yaw_npcs_and_saveload",
          "line": 1380,
          "doc": "",
          "span": 103
        },
        {
          "name": "test_v084_fences_plats_tram_wheels_and_npc_use",
          "line": 1483,
          "doc": "",
          "span": 130
        },
        {
          "name": "test_v087_fps_uncapper_and_pipeline_cache",
          "line": 1613,
          "doc": "",
          "span": 42
        },
        {
          "name": "test_v088_pre090_gate",
          "line": 1655,
          "doc": "",
          "span": 178
        },
        {
          "name": "test_v089_hl1_weapons_and_tram_transitions",
          "line": 1833,
          "doc": "",
          "span": 108
        },
        {
          "name": "test_v0810_audit_hardening",
          "line": 1941,
          "doc": "",
          "span": 102
        },
        {
          "name": "test_v0811_hazard_course_entities",
          "line": 2043,
          "doc": "",
          "span": 91
        },
        {
          "name": "test_v0812_campaign_and_hazard_course_fixes",
          "line": 2134,
          "doc": "",
          "span": 110
        },
        {
          "name": "test_v0813_upgraded_multiplayer",
          "line": 2244,
          "doc": "",
          "span": 136
        },
        {
          "name": "test_v0814_universal_mod_and_cs_weapons",
          "line": 2380,
          "doc": "",
          "span": 102
        },
        {
          "name": "test_v0815_original_hl1_and_cs_ui",
          "line": 2482,
          "doc": "",
          "span": 170
        },
        {
          "name": "test_v0816_core_engine_upgrades",
          "line": 2652,
          "doc": "",
          "span": 206
        },
        {
          "name": "test_v0817_bots_objectives_and_voice",
          "line": 2858,
          "doc": "",
          "span": 236
        },
        {
          "name": "test_v0818_gameplay_fixes",
          "line": 3094,
          "doc": "",
          "span": 142
        },
        {
          "name": "test_v0819_audit_fixes",
          "line": 3236,
          "doc": "",
          "span": 73
        },
        {
          "name": "test_v0820_bots_and_graphics",
          "line": 3309,
          "doc": "",
          "span": 94
        },
        {
          "name": "test_v0821_performance_optimizations",
          "line": 3403,
          "doc": "",
          "span": 80
        },
        {
          "name": "test_v090_multi_rhi_hud_and_resolution",
          "line": 3483,
          "doc": "",
          "span": 42
        },
        {
          "name": "test_v091_renderer_selector",
          "line": 3525,
          "doc": "",
          "span": 39
        },
        {
          "name": "test_v093_cs16_multiplayer_browser_and_friends",
          "line": 3564,
          "doc": "",
          "span": 124
        },
        {
          "name": "test_v094_bugfix_regressions",
          "line": 3688,
          "doc": "",
          "span": 77
        },
        {
          "name": "test_v095_launcher_physics_and_hl1_fixes",
          "line": 3765,
          "doc": "",
          "span": 119
        },
        {
          "name": "test_v096_launcher_friends_and_bug_report",
          "line": 3884,
          "doc": "",
          "span": 77
        },
        {
          "name": "test_v0961_gameplay_hotfix",
          "line": 3961,
          "doc": "",
          "span": 111
        },
        {
          "name": "test_v0962_multiplayer_hotfix",
          "line": 4072,
          "doc": "",
          "span": 95
        },
        {
          "name": "test_v0963_physics_and_map_hotfix",
          "line": 4167,
          "doc": "",
          "span": 123
        },
        {
          "name": "test_v097_multiplayer_and_cs_overhaul",
          "line": 4290,
          "doc": "",
          "span": 104
        },
        {
          "name": "main",
          "line": 4394,
          "doc": "",
          "span": 59
        }
      ],
      "deps": [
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
      "path": "tests/test_game_dll.cpp",
      "module": "tests",
      "lines": 188,
      "ext": ".cpp",
      "symbol_count": 15,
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
          "span": 24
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
      "lines": 280,
      "ext": ".cpp",
      "symbol_count": 4,
      "symbols": [
        {
          "name": "handle_signal",
          "line": 22,
          "doc": "",
          "span": 4
        },
        {
          "name": "now_sec",
          "line": 26,
          "doc": "",
          "span": 22
        },
        {
          "name": "addr_key",
          "line": 48,
          "doc": "",
          "span": 6
        },
        {
          "name": "main",
          "line": 54,
          "doc": "",
          "span": 227
        }
      ],
      "deps": [
        "engine/net"
      ]
    }
  ],
  "traces": [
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
          "symbol": "Engine::step_simulation (Multiplayer Client Sync)",
          "role": "Accumulates frame dt in 10 ms slices with transient button latching and calls net_client_.send_user_cmd()."
        },
        {
          "file": "engine/net/src/client.cpp",
          "symbol": "NetClient::send_user_cmd",
          "role": "Encodes UserCmd into UDP packet, stores it in pred_ring_ for replay, and transmits."
        },
        {
          "file": "engine/net/src/server.cpp",
          "symbol": "NetServer (MsgType::UserCmd)",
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
      "summary": "Offline and bot-assisted Counter-Strike 1.6 round timers, economy, C4 planting/defusing, hostages, and bot combat.",
      "steps": [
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
          "symbol": "Desktop Launcher UI (Library / Friends / Graphics / Bug Report)",
          "role": "Renders the dark-slate native launcher tabs, Steam auto-detect, and F10 bug report link."
        },
        {
          "file": "engine/net/src/friends.cpp",
          "symbol": "RelayFriendService & encode/decode_invite_code",
          "role": "Persists gsr_identity.json & gsr_friends.json and encodes/decodes Crockford Base32 GSR-XXXX-XXXX-XXXXX codes."
        },
        {
          "file": "tools/gsr_relay.cpp",
          "symbol": "gsr_relay UDP Server",
          "role": "Lightweight relay for online presence heartbeats, friend requests, and lobby invite routing."
        },
        {
          "file": "engine/ui/src/multiplayer_dialogs.cpp",
          "symbol": "Create Server / Find Servers / Friends VGUI2 Dialogs",
          "role": "In-game classic CS 1.6 dialogs wired to NetServer, NetClient, and Friends."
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
          "file": "engine/rhi/include/gsr/rhi/device.hpp",
          "symbol": "gsr::rhi::Device",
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
      "prev_tag": "v0.9.0",
      "summary": "9 files changed, 303 insertions(+), 31 deletions(-)",
      "commits": [
        "bd81cb8 v0.9.1: In-settings renderer backend selector (DirectX 12 / Vulkan / Metal)"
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
    },
    {
      "tag": "v0.9.0",
      "date": "2026-12-12",
      "title": "GoldSrc Reborn v0.9.0 \u2014 DirectX 12 & Metal RHI Backends, Performance, cl_showfps, net_graph 0..3 & Resolution Switching",
      "prev_tag": "v0.8.21",
      "summary": "21 files changed, 7474 insertions(+), 147 deletions(-)",
      "commits": [
        "781319f v0.9.0: DirectX 12 & Metal RHI backends, macOS Cocoa host, unified-memory Vulkan fast path, cl_showfps, net_graph 0..3 & resolution switching"
      ],
      "touched_files": [
        {
          "file": ".github/workflows/ci.yml",
          "changes": "16 +-"
        },
        {
          "file": ".github/workflows/release.yml",
          "changes": "26 +-"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "45 +-"
        },
        {
          "file": "README.md",
          "changes": "21 +-"
        },
        {
          "file": "engine/rhi/include/gsr/rhi/rhi_device.hpp",
          "changes": "2 +"
        },
        {
          "file": "engine/rhi/include/gsr/rhi/rhi_types.hpp",
          "changes": "13 +-"
        },
        {
          "file": "engine/rhi/src/dx12/dx12_device.cpp",
          "changes": "2763 +++++++++++++++++++++++++"
        },
        {
          "file": "engine/rhi/src/dx12/dx12_device.hpp",
          "changes": "9 +"
        },
        {
          "file": "engine/rhi/src/metal/metal_device.hpp",
          "changes": "9 +"
        },
        {
          "file": "engine/rhi/src/metal/metal_device.mm",
          "changes": "2083 +++++++++++++++++++"
        },
        {
          "file": "engine/rhi/src/metal/metal_stub.cpp",
          "changes": "10 +"
        },
        {
          "file": "engine/rhi/src/rhi_factory.cpp",
          "changes": "45 +-"
        },
        {
          "file": "engine/rhi/src/vulkan/vk_device.cpp",
          "changes": "24 +-"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "5 +"
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "changes": "85 +-"
        },
        {
          "file": "engine/ui/include/gsr/ui/hud_renderer.hpp",
          "changes": "14 +"
        },
        {
          "file": "engine/ui/src/hud_renderer.cpp",
          "changes": "231 ++-"
        },
        {
          "file": "platform/android/app/build.gradle.kts",
          "changes": "4 +-"
        },
        {
          "file": "platform/desktop/main.cpp",
          "changes": "418 +++-"
        },
        {
          "file": "platform/desktop/main_macos.mm",
          "changes": "1752 ++++++++++++++++"
        },
        {
          "file": "tests/core_tests.cpp",
          "changes": "46 +-"
        }
      ]
    },
    {
      "tag": "v0.8.21",
      "date": "2026-12-12",
      "title": "GoldSrc Reborn v0.8.21 \u2014 Major Performance & Optimization Pass",
      "prev_tag": "",
      "summary": "12 files changed, 1161 insertions(+), 159 deletions(-)",
      "commits": [
        "676c5d7 v0.8.21: Vulkan batched uploads & mipmaps, DEVICE_LOCAL world buffers, frustum culling, batch merging & zero-alloc skinning/AI",
        "1147f3a v0.8.20: Animated CS 1.6 bot models, NavGraph A* tactical AI, live graphics settings & desktop fullscreen",
        "1231932 v0.8.19: Full-codebase audit fixes across CS bots/C4/hostages/economy, radar/HUD, Vulkan/shaders/formats, physics/HL1, netcode/voice/audio, desktop/Android & compat",
        "d959aa3 v0.8.18: Playtest bugfixes \u2014 right-handed viewmodels, lethal C4 & real w_*.mdl models, 3D explosions, edge-triggered jump, team-change death & buyzone enforcement",
        "f432893 Fix Win32 win_mic scope and Android state_mutex voice queue for v0.8.17",
        "97a5974 v0.8.17: Offline CS bots, bomb/hostage objectives, grenades, buyzones & voice chat",
        "ed8042f v0.8.16: Auto-Audio, CS Round Spawn Reset, Authentic CS Movement, Raw Input & Android Mod Auto-Detect",
        "c36a2c3 docs: update README.md with v0.8.15 original HL1 & CS 1.6 UI highlights",
        "687cad7 v0.8.15: Original Half-Life 1 & Counter-Strike 1.6 VGUI2 & HUD Sprite UI",
        "8c128cc v0.8.14: Universal GoldSrc Mod Auto-Loader, MDL-Driven Weapons & Counter-Strike 1.6 Runtime",
        "ee701bc v0.8.13: Upgraded Multiplayer System + v0.8.14 Friends/Invites Roots",
        "61486ef docs & fix(v0.8.12): upgrade GitHub README and unify all version strings via CMake GSR_VERSION_LABEL"
      ],
      "touched_files": [
        {
          "file": "CMakeLists.txt",
          "changes": "2 +-"
        },
        {
          "file": "README.md",
          "changes": "18 +-"
        },
        {
          "file": "engine/formats/src/mdl10.cpp",
          "changes": "27 +-"
        },
        {
          "file": "engine/rhi/include/gsr/rhi/rhi_device.hpp",
          "changes": "1 +"
        },
        {
          "file": "engine/rhi/include/gsr/rhi/rhi_types.hpp",
          "changes": "7 +"
        },
        {
          "file": "engine/rhi/src/vulkan/vk_device.cpp",
          "changes": "736 ++++++++++++++++++++++++--"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "19 +-"
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "changes": "201 +++++--"
        },
        {
          "file": "engine/world/include/gsr/world/cs_match.hpp",
          "changes": "20 +-"
        },
        {
          "file": "engine/world/src/cs_match.cpp",
          "changes": "202 +++++--"
        },
        {
          "file": "platform/android/app/build.gradle.kts",
          "changes": "4 +-"
        },
        {
          "file": "tests/core_tests.cpp",
          "changes": "83 ++-"
        }
      ]
    }
  ]
};
