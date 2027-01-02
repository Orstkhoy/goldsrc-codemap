window.CODEMAP_DATA = {
  "repo_name": "goldsrc-reborn",
  "generated_at": "2027-01-02 00:51 UTC",
  "head_sha": "d796d69",
  "latest_tag": "v0.11.7",
  "totals": {
    "files": 439,
    "lines": 188710,
    "modules": 21,
    "symbols": 4059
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
      "title": "World Simulation, Vehicles/Turrets, Weapons & CS 1.6 Match",
      "layer": "Gameplay",
      "summary": "Modularized BSP brush/trigger/vehicle/state simulation (world_simulation, world_sim_state, world_sim_load, world_sim_load_brushes, world_sim_triggers, world_sim_vehicles, world_sim_pushables), 11 HL1 weapons, CS 1.6 FireBullets3/KickBack arsenal (mod_weapons_cstrike), and modular CS 1.6 / HL1 DM match & bot systems (cs_match_bots, cs_match_bot_ballistics, cs_match_bot_physics, cs_match_tactical, cs_match_bot_puppeteer, hl1_dm_bot_weapons).",
      "file_count": 60,
      "total_lines": 30668,
      "files": [
        "engine/world/include/gsr/world/cs_match.hpp",
        "engine/world/include/gsr/world/cs_match_types.hpp",
        "engine/world/include/gsr/world/cs_spread.hpp",
        "engine/world/include/gsr/world/mod_weapons.hpp",
        "engine/world/include/gsr/world/npc_brain.hpp",
        "engine/world/include/gsr/world/npc_types.hpp",
        "engine/world/include/gsr/world/weapon_anim.hpp",
        "engine/world/include/gsr/world/weapons.hpp",
        "engine/world/include/gsr/world/world_events.hpp",
        "engine/world/include/gsr/world/world_simulation.hpp",
        "engine/world/src/cs_match.cpp",
        "engine/world/src/cs_match_bot_ballistics.cpp",
        "engine/world/src/cs_match_bot_combat.cpp",
        "engine/world/src/cs_match_bot_decisions.cpp",
        "engine/world/src/cs_match_bot_engage.cpp",
        "engine/world/src/cs_match_bot_locomotion.cpp",
        "engine/world/src/cs_match_bot_physics.cpp",
        "engine/world/src/cs_match_bot_puppeteer.cpp",
        "engine/world/src/cs_match_bot_senses.cpp",
        "engine/world/src/cs_match_bot_step.hpp",
        "engine/world/src/cs_match_bots.cpp",
        "engine/world/src/cs_match_dm.cpp",
        "engine/world/src/cs_match_internal.hpp",
        "engine/world/src/cs_match_nav.cpp",
        "engine/world/src/cs_match_objectives.cpp",
        "engine/world/src/cs_match_tactical.cpp",
        "engine/world/src/cs_spread.cpp",
        "engine/world/src/hl1_dm_bot_weapons.cpp",
        "engine/world/src/mod_weapons.cpp",
        "engine/world/src/mod_weapons_cstrike.cpp",
        "engine/world/src/mod_weapons_discover.cpp",
        "engine/world/src/weapon_anim.cpp",
        "engine/world/src/weapons.cpp",
        "engine/world/src/world_sim_bosses.cpp",
        "engine/world/src/world_sim_brains.cpp",
        "engine/world/src/world_sim_doors.cpp",
        "engine/world/src/world_sim_effects.cpp",
        "engine/world/src/world_sim_flyers.cpp",
        "engine/world/src/world_sim_interaction.cpp",
        "engine/world/src/world_sim_internal.hpp",
        "engine/world/src/world_sim_load.cpp",
        "engine/world/src/world_sim_load_brushes.cpp",
        "engine/world/src/world_sim_monsters.cpp",
        "engine/world/src/world_sim_npcs.cpp",
        "engine/world/src/world_sim_paths.cpp",
        "engine/world/src/world_sim_places.cpp",
        "engine/world/src/world_sim_pushables.cpp",
        "engine/world/src/world_sim_restore.cpp",
        "engine/world/src/world_sim_scenery.cpp",
        "engine/world/src/world_sim_scripts.cpp",
        "engine/world/src/world_sim_soldiers.cpp",
        "engine/world/src/world_sim_state.cpp",
        "engine/world/src/world_sim_story.cpp",
        "engine/world/src/world_sim_trains.cpp",
        "engine/world/src/world_sim_transitions.cpp",
        "engine/world/src/world_sim_triggers.cpp",
        "engine/world/src/world_sim_vehicles.cpp",
        "engine/world/src/world_sim_water.cpp",
        "engine/world/src/world_sim_zones.cpp",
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
        "tests",
        "tools"
      ]
    },
    {
      "id": "engine/rhi",
      "title": "Render Hardware Interface (RHI)",
      "layer": "Graphics",
      "summary": "Strictly isolated multi-backend GPU abstraction split into cohesive device, pipeline, resource, upload, and frame-recording modules across Vulkan (volk), DirectX 12, Apple Metal (ARC), and headless Null.",
      "file_count": 46,
      "total_lines": 28911,
      "files": [
        "engine/rhi/include/gsr/rhi/rhi_command_list.hpp",
        "engine/rhi/include/gsr/rhi/rhi_device.hpp",
        "engine/rhi/include/gsr/rhi/rhi_types.hpp",
        "engine/rhi/src/rhi_factory.cpp",
        "engine/rhi/src/dx12/dx12_device.cpp",
        "engine/rhi/src/dx12/dx12_device.hpp",
        "engine/rhi/src/dx12/dx12_device_internal.hpp",
        "engine/rhi/src/dx12/dx12_frame_record.cpp",
        "engine/rhi/src/dx12/dx12_pipelines.cpp",
        "engine/rhi/src/dx12/dx12_resources.cpp",
        "engine/rhi/src/dx12/dx12_rt_accel.cpp",
        "engine/rhi/src/dx12/dx12_rt_context.hpp",
        "engine/rhi/src/dx12/dx12_rt_gbuffer.cpp",
        "engine/rhi/src/dx12/dx12_rt_gbuffer_shaders.hpp",
        "engine/rhi/src/dx12/dx12_shaders.hpp",
        "engine/rhi/src/metal/metal_device.hpp",
        "engine/rhi/src/metal/metal_device.mm",
        "engine/rhi/src/metal/metal_device_internal.hpp",
        "engine/rhi/src/metal/metal_frame_record.mm",
        "engine/rhi/src/metal/metal_pipelines.mm",
        "engine/rhi/src/metal/metal_rt_context.hpp",
        "engine/rhi/src/metal/metal_rt_context.mm",
        "engine/rhi/src/metal/metal_rt_shaders.hpp",
        "engine/rhi/src/metal/metal_shaders.hpp",
        "engine/rhi/src/metal/metal_stub.cpp",
        "engine/rhi/src/null/null_device.cpp",
        "engine/rhi/src/upscalers/fidelityfx_adapter.cpp",
        "engine/rhi/src/upscalers/fidelityfx_adapter.hpp",
        "engine/rhi/src/upscalers/streamline_adapter.cpp",
        "engine/rhi/src/upscalers/streamline_adapter.hpp",
        "engine/rhi/src/upscalers/upscaler_adapter.hpp",
        "engine/rhi/src/upscalers/upscaler_registry.cpp",
        "engine/rhi/src/upscalers/upscaler_registry.hpp",
        "engine/rhi/src/vulkan/vk_device.cpp",
        "engine/rhi/src/vulkan/vk_device.hpp",
        "engine/rhi/src/vulkan/vk_device_internal.hpp",
        "engine/rhi/src/vulkan/vk_frame_record.cpp",
        "engine/rhi/src/vulkan/vk_pipelines.cpp",
        "engine/rhi/src/vulkan/vk_resources.cpp",
        "engine/rhi/src/vulkan/vk_rt_accel.cpp",
        "engine/rhi/src/vulkan/vk_rt_buffers.cpp",
        "engine/rhi/src/vulkan/vk_rt_context.hpp",
        "engine/rhi/src/vulkan/vk_rt_gbuffer.cpp",
        "engine/rhi/src/vulkan/vk_rt_gbuffer_pass.cpp",
        "engine/rhi/src/vulkan/vk_rt_pipelines.cpp",
        "engine/rhi/src/vulkan/vk_scene_uploads.cpp"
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
      "id": "tests",
      "title": "Automated Regression & Unit Test Suite",
      "layer": "Quality",
      "summary": "14 modular C++20 CTest translation units across 4 parallel domain suites (core_formats, world_physics, multiplayer_ui, ai_bots) plus synthetic gsr_test_game C-ABI library verified under Release and ASan/UBSan.",
      "file_count": 65,
      "total_lines": 25341,
      "files": [
        "tests/campaign_sim.hpp",
        "tests/small_model.hpp",
        "tests/test_ai_bots.cpp",
        "tests/test_ai_bots_physics.cpp",
        "tests/test_ai_bots_tactical.cpp",
        "tests/test_audio_and_console.cpp",
        "tests/test_blocked_doors.cpp",
        "tests/test_bot_senses.cpp",
        "tests/test_campaign_bosses.cpp",
        "tests/test_campaign_characters.cpp",
        "tests/test_campaign_delays.cpp",
        "tests/test_campaign_effects.cpp",
        "tests/test_campaign_flyers.cpp",
        "tests/test_campaign_hazards.cpp",
        "tests/test_campaign_items.cpp",
        "tests/test_campaign_monsters.cpp",
        "tests/test_campaign_movers.cpp",
        "tests/test_campaign_paths.cpp",
        "tests/test_campaign_places.cpp",
        "tests/test_campaign_scenery.cpp",
        "tests/test_campaign_scripts.cpp",
        "tests/test_campaign_story.cpp",
        "tests/test_campaign_titles.cpp",
        "tests/test_campaign_trains.cpp",
        "tests/test_campaign_transitions.cpp",
        "tests/test_campaign_triggers.cpp",
        "tests/test_campaign_turrets.cpp",
        "tests/test_console_key.cpp",
        "tests/test_core_formats.cpp",
        "tests/test_core_formats_contracts.cpp",
        "tests/test_crates.cpp",
        "tests/test_cs_rounds.cpp",
        "tests/test_cs_tactical.cpp",
        "tests/test_desktop_menu.cpp",
        "tests/test_fastdl.cpp",
        "tests/test_game_dll.cpp",
        "tests/test_gameplay_ai_ui.cpp",
        "tests/test_guest_rules.cpp",
        "tests/test_harness.hpp",
        "tests/test_hl1_dm_track4.cpp",
        "tests/test_hud_vgui.cpp",
        "tests/test_join_server.cpp",
        "tests/test_jump_pads.cpp",
        "tests/test_main.cpp",
        "tests/test_map_decals.cpp",
        "tests/test_multiplayer_ui.cpp",
        "tests/test_multiplayer_ui_regressions.cpp",
        "tests/test_net_hardening.cpp",
        "tests/test_npc_animation.cpp",
        "tests/test_npc_brain.cpp",
        "tests/test_original_movement.cpp",
        "tests/test_other_players.cpp",
        "tests/test_qa_session.cpp",
        "tests/test_renderer_lighting.cpp",
        "tests/test_rt_foundation.cpp",
        "tests/test_saved_games.cpp",
        "tests/test_soldiers.cpp",
        "tests/test_tram_ride.cpp",
        "tests/test_vehicles_and_gunplay.cpp",
        "tests/test_water_and_belts.cpp",
        "tests/test_weapon_anim.cpp",
        "tests/test_weapon_spread.cpp",
        "tests/test_world_physics.cpp",
        "tests/test_world_physics_campaign.cpp",
        "tests/two_players.hpp"
      ],
      "depends_on": [
        "engine/ai",
        "engine/audio",
        "engine/compat",
        "engine/core",
        "engine/formats",
        "engine/net",
        "engine/physics",
        "engine/rhi",
        "engine/runtime",
        "engine/ui",
        "engine/world"
      ],
      "used_by": []
    },
    {
      "id": "engine/runtime",
      "title": "Engine Runtime & Main Loop",
      "layer": "Core Runtime",
      "summary": "Modularized central orchestrator (engine, engine_frame, engine_render, engine_lighting_fx, engine_ballistics, engine_vgui_menus, engine_ai_studio, engine_bot_debug, engine_commands, engine_keybinds, engine_world_load, engine_world_assets, engine_combat, engine_net_diag, engine_remote_models, engine_audio_ui, dialog_controller, engine_ffi).",
      "file_count": 35,
      "total_lines": 22394,
      "files": [
        "engine/runtime/include/gsr/runtime/engine.hpp",
        "engine/runtime/include/gsr/runtime/engine_ffi.h",
        "engine/runtime/include/gsr/runtime/npc_animation.hpp",
        "engine/runtime/include/gsr/runtime/scripted_input.hpp",
        "engine/runtime/src/dialog_controller.cpp",
        "engine/runtime/src/engine.cpp",
        "engine/runtime/src/engine_ai_studio.cpp",
        "engine/runtime/src/engine_audio_ui.cpp",
        "engine/runtime/src/engine_ballistics.cpp",
        "engine/runtime/src/engine_bot_debug.cpp",
        "engine/runtime/src/engine_combat.cpp",
        "engine/runtime/src/engine_combat_damage.cpp",
        "engine/runtime/src/engine_commands.cpp",
        "engine/runtime/src/engine_cs_commands.cpp",
        "engine/runtime/src/engine_cs_rounds.cpp",
        "engine/runtime/src/engine_ffi.cpp",
        "engine/runtime/src/engine_frame.cpp",
        "engine/runtime/src/engine_guest_rules.cpp",
        "engine/runtime/src/engine_internal.hpp",
        "engine/runtime/src/engine_keybinds.cpp",
        "engine/runtime/src/engine_lighting_fx.cpp",
        "engine/runtime/src/engine_mp_features.cpp",
        "engine/runtime/src/engine_net_diag.cpp",
        "engine/runtime/src/engine_npc_fx.cpp",
        "engine/runtime/src/engine_other_players.cpp",
        "engine/runtime/src/engine_remote_mdl_cache.cpp",
        "engine/runtime/src/engine_remote_models.cpp",
        "engine/runtime/src/engine_render.cpp",
        "engine/runtime/src/engine_rt_scene.cpp",
        "engine/runtime/src/engine_story.cpp",
        "engine/runtime/src/engine_vgui_menus.cpp",
        "engine/runtime/src/engine_viewmodel.cpp",
        "engine/runtime/src/engine_world_assets.cpp",
        "engine/runtime/src/engine_world_load.cpp",
        "engine/runtime/src/npc_animation.cpp"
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
        "tests",
        "tools"
      ]
    },
    {
      "id": "engine/formats",
      "title": "GoldSrc Asset Parsers (BSP30, MDL10, WAD3, SPR, Aux)",
      "layer": "Assets",
      "summary": "Clean-room parsers for BSP30 (parse, world mesh, 64-lightstyles/R_LightPoint, PVS), StudioMDL v10 (geometry, animations, per-bone OBB hitboxes, controllers, bodygroups, skin families), WAD3 (MIPTEX/QPIC/FONT/decals), SPR, TGA, and materials.txt/titles.txt/skill.cfg.",
      "file_count": 26,
      "total_lines": 10987,
      "files": [
        "engine/formats/include/gsr/formats/bsp30.hpp",
        "engine/formats/include/gsr/formats/goldsrc_aux.hpp",
        "engine/formats/include/gsr/formats/mdl10.hpp",
        "engine/formats/include/gsr/formats/mod_manifest.hpp",
        "engine/formats/include/gsr/formats/rt_scene_extract.hpp",
        "engine/formats/include/gsr/formats/spr.hpp",
        "engine/formats/include/gsr/formats/test_map_gen.hpp",
        "engine/formats/include/gsr/formats/tga.hpp",
        "engine/formats/include/gsr/formats/vgui_resources.hpp",
        "engine/formats/include/gsr/formats/wad3.hpp",
        "engine/formats/src/bsp30.cpp",
        "engine/formats/src/bsp30_decals.cpp",
        "engine/formats/src/bsp30_internal.hpp",
        "engine/formats/src/bsp30_lighting.cpp",
        "engine/formats/src/bsp30_parse.cpp",
        "engine/formats/src/bsp30_pvs.cpp",
        "engine/formats/src/goldsrc_aux.cpp",
        "engine/formats/src/mdl10.cpp",
        "engine/formats/src/mdl10_anim.cpp",
        "engine/formats/src/mdl10_internal.hpp",
        "engine/formats/src/rt_scene_extract.cpp",
        "engine/formats/src/spr.cpp",
        "engine/formats/src/test_map_gen.cpp",
        "engine/formats/src/tga.cpp",
        "engine/formats/src/vgui_resources.cpp",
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
      "id": "engine/net",
      "title": "Multiplayer Netcode, Server Browser & Friends",
      "layer": "Networking",
      "summary": "Authoritative UDP NetServer (server, server_gameplay) and predictive NetClient with 100 Hz UserCmds, snapshot interpolation, lag compensation, ADPCM voice chat, server list persistence, and Friends/Invite codes.",
      "file_count": 22,
      "total_lines": 9224,
      "files": [
        "engine/net/include/gsr/net/bitbuf.hpp",
        "engine/net/include/gsr/net/client.hpp",
        "engine/net/include/gsr/net/invite_code.hpp",
        "engine/net/include/gsr/net/net_weapons.hpp",
        "engine/net/include/gsr/net/netchan.hpp",
        "engine/net/include/gsr/net/protocol.hpp",
        "engine/net/include/gsr/net/relay_server.hpp",
        "engine/net/include/gsr/net/server.hpp",
        "engine/net/include/gsr/net/server_list_store.hpp",
        "engine/net/include/gsr/net/udp_socket.hpp",
        "engine/net/include/gsr/net/voice.hpp",
        "engine/net/src/client.cpp",
        "engine/net/src/client_transfer_relay.cpp",
        "engine/net/src/netchan.cpp",
        "engine/net/src/relay_server.cpp",
        "engine/net/src/server.cpp",
        "engine/net/src/server_cs_rules.cpp",
        "engine/net/src/server_gameplay.cpp",
        "engine/net/src/server_internal.hpp",
        "engine/net/src/server_list_store.cpp",
        "engine/net/src/server_projectiles.cpp",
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
      "id": "engine/ui",
      "title": "HUD Renderer & VGUI2 Menus/Dialogs",
      "layer": "UI",
      "summary": "Modularized orthographic UI renderer (hud_renderer, hud_goldsrc, hud_hl1_weapons, hud_menus, multiplayer_dialogs, vgui_options_menus, rt_options_model) for 5-bucket HL1 HUD & fastswitch preview, CS 1.6 HUD/radar/buy/class/radio menus, console scrollback/autocomplete, MOTD, and 4-tab VGUI2 Options.",
      "file_count": 16,
      "total_lines": 8002,
      "files": [
        "engine/ui/include/gsr/ui/hud_hl1_weapons.hpp",
        "engine/ui/include/gsr/ui/hud_renderer.hpp",
        "engine/ui/include/gsr/ui/multiplayer_dialogs.hpp",
        "engine/ui/include/gsr/ui/rt_options_model.hpp",
        "engine/ui/include/gsr/ui/ui_font.hpp",
        "engine/ui/include/gsr/ui/ui_widgets.hpp",
        "engine/ui/include/gsr/ui/vgui_options_menus.hpp",
        "engine/ui/src/hud_goldsrc.cpp",
        "engine/ui/src/hud_hl1_weapons.cpp",
        "engine/ui/src/hud_menus.cpp",
        "engine/ui/src/hud_renderer.cpp",
        "engine/ui/src/multiplayer_dialogs.cpp",
        "engine/ui/src/rt_options_model.cpp",
        "engine/ui/src/ui_font.cpp",
        "engine/ui/src/ui_widgets.cpp",
        "engine/ui/src/vgui_options_menus.cpp"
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
      "id": "shaders",
      "title": "GPU Shaders (GLSL 450 -> SPIR-V)",
      "layer": "Graphics",
      "summary": "GLSL 450 vertex and fragment shaders compiled to embedded SPIR-V headers (with matching HLSL/MSL pipelines in engine/rhi) for opaque/alpha-test/translucent BSP, skybox, sprites, and 2D HUD.",
      "file_count": 28,
      "total_lines": 7763,
      "files": [
        "shaders/README.md",
        "shaders/rt/rt_canary.comp",
        "shaders/rt/rt_canary.hlsl",
        "shaders/rt/rt_composite_debug.comp",
        "shaders/rt/rt_composite_debug.hlsl",
        "shaders/rt/rt_gbuffer_alphatest.frag",
        "shaders/rt/rt_gbuffer_finalize.frag",
        "shaders/rt/rt_gbuffer_finalize.vert",
        "shaders/rt/rt_gbuffer_skybox.frag",
        "shaders/rt/rt_gbuffer_trans.frag",
        "shaders/rt/rt_gbuffer_world.frag",
        "shaders/rt/rt_lighting.comp",
        "shaders/rt/rt_lighting.hlsl",
        "shaders/rt/rt_svgf_atrous.comp",
        "shaders/rt/rt_svgf_atrous.hlsl",
        "shaders/rt/rt_svgf_temporal.comp",
        "shaders/rt/rt_svgf_temporal.hlsl",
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
      "id": "platform/android",
      "title": "Android Jetpack Compose Launcher & Touch Controls",
      "layer": "Platform",
      "summary": "Kotlin + Jetpack Compose Material 3 launcher, Coroutine SAF scanning, ViewModel state, Vulkan pre-rotated surface lifecycle, Touch Layout Editor, and Gamepad/Voice PTT targeting arm64-v8a.",
      "file_count": 21,
      "total_lines": 7616,
      "files": [
        "platform/android/build.gradle.kts",
        "platform/android/gradle.properties",
        "platform/android/settings.gradle.kts",
        "platform/android/app/build.gradle.kts",
        "platform/android/app/src/main/AndroidManifest.xml",
        "platform/android/app/src/main/cpp/android_bridge_helpers.hpp",
        "platform/android/app/src/main/cpp/android_main.cpp",
        "platform/android/app/src/main/java/com/goldsrcreborn/app/MainActivity.kt",
        "platform/android/app/src/main/java/com/goldsrcreborn/app/audio/VoiceCaptureManager.kt",
        "platform/android/app/src/main/java/com/goldsrcreborn/app/data/Models.kt",
        "platform/android/app/src/main/java/com/goldsrcreborn/app/data/PreferencesRepository.kt",
        "platform/android/app/src/main/java/com/goldsrcreborn/app/data/SafRepository.kt",
        "platform/android/app/src/main/java/com/goldsrcreborn/app/input/GamepadHandler.kt",
        "platform/android/app/src/main/java/com/goldsrcreborn/app/input/GyroAimManager.kt",
        "platform/android/app/src/main/java/com/goldsrcreborn/app/ui/ingame/GameHostScreen.kt",
        "platform/android/app/src/main/java/com/goldsrcreborn/app/ui/launcher/LauncherHub.kt",
        "platform/android/app/src/main/java/com/goldsrcreborn/app/ui/launcher/LauncherSettingsTabs.kt",
        "platform/android/app/src/main/java/com/goldsrcreborn/app/ui/theme/GoldSrcTheme.kt",
        "platform/android/app/src/main/java/com/goldsrcreborn/app/viewmodel/LauncherViewModel.kt",
        "platform/android/app/src/main/res/values/themes.xml",
        "platform/android/app/src/main/res/values-v28/themes.xml"
      ],
      "depends_on": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ],
      "used_by": []
    },
    {
      "id": "engine/ai",
      "title": "Smart Bots Core (gsr_ai)",
      "layer": "AI",
      "summary": "Shared C++20 AI core powering CS 1.6 and HL1 Deathmatch bots: BSP NavGraph builder & query solver (nav_graph, nav_graph_query), sensory PerceptionSystem, HumanMotor aim/locomotion, UtilityBrain, SquadBlackboard, and tactical/arena adapters.",
      "file_count": 20,
      "total_lines": 6902,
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
        "engine/ai/src/nav_graph_query.cpp",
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
      "id": "platform/desktop",
      "title": "Desktop Hosts & Menus (Win32 / X11 / macOS Cocoa)",
      "layer": "Platform",
      "summary": "Modularized native desktop hosts (main, desktop_menu, desktop_menu_actions, platform_win32, platform_x11, main_macos, macos_menu) with raw mouse input, live keybind routing, and built-in launcher.",
      "file_count": 13,
      "total_lines": 6315,
      "files": [
        "platform/desktop/desktop_common.hpp",
        "platform/desktop/desktop_menu.cpp",
        "platform/desktop/desktop_menu_actions.cpp",
        "platform/desktop/macos_menu.hpp",
        "platform/desktop/macos_menu.mm",
        "platform/desktop/main.cpp",
        "platform/desktop/main_macos.mm",
        "platform/desktop/platform_win32.cpp",
        "platform/desktop/platform_x11.cpp",
        "platform/desktop/play_recorder.cpp",
        "platform/desktop/play_recorder.hpp",
        "platform/desktop/replay_playback.cpp",
        "platform/desktop/replay_playback.hpp"
      ],
      "depends_on": [
        "engine/core",
        "engine/runtime"
      ],
      "used_by": []
    },
    {
      "id": "platform/windows",
      "title": "Windows Rust Launcher (eframe + Direct FFI)",
      "layer": "Platform",
      "summary": "Standalone Rust eframe/egui Windows launcher linking directly to gsr_engine_ffi for Steam/mod discovery, RHI selection, live AI Debug Studio, UDP A2S_INFO server browser, and Safe Mode recovery.",
      "file_count": 17,
      "total_lines": 6182,
      "files": [
        "platform/windows/launcher/Cargo.toml",
        "platform/windows/launcher/build.rs",
        "platform/windows/launcher/.cargo/config.toml",
        "platform/windows/launcher/src/ai_studio.rs",
        "platform/windows/launcher/src/ffi.rs",
        "platform/windows/launcher/src/hd_packs.rs",
        "platform/windows/launcher/src/main.rs",
        "platform/windows/launcher/src/profile.rs",
        "platform/windows/launcher/src/sdks.rs",
        "platform/windows/launcher/src/server_browser.rs",
        "platform/windows/launcher/src/steam_discovery.rs",
        "platform/windows/launcher/src/theme.rs",
        "platform/windows/launcher/src/ui.rs",
        "platform/windows/launcher/src/ui_tabs.rs",
        "platform/windows/launcher/src/sdks/get-amd-fsr.ps1",
        "platform/windows/launcher/src/sdks/get-d3d12.ps1",
        "platform/windows/launcher/src/sdks/get-nvidia-sdks.ps1"
      ],
      "depends_on": [],
      "used_by": []
    },
    {
      "id": "engine/audio",
      "title": "CHAN_* Spatial Audio, room_type DSP & ADPCM/MP3 Bus",
      "layer": "Audio",
      "summary": "Entity-tracked CHAN_* mixer (AAudio / WinMM / CoreAudio AudioQueue / ALSA / Null), 29-preset Schroeder-Moorer room_type reverb + underwater LPF (audio_dsp), PCM/MS-ADPCM/IMA-ADPCM WAV decoder, and cross-platform/portable MP3 music bus (mp3_decode).",
      "file_count": 9,
      "total_lines": 3990,
      "files": [
        "engine/audio/include/gsr/audio/audio_capture.hpp",
        "engine/audio/include/gsr/audio/audio_dsp.hpp",
        "engine/audio/include/gsr/audio/audio_engine.hpp",
        "engine/audio/include/gsr/audio/wav.hpp",
        "engine/audio/src/audio_capture_desktop.cpp",
        "engine/audio/src/audio_dsp.cpp",
        "engine/audio/src/audio_engine.cpp",
        "engine/audio/src/mp3_decode.cpp",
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
      "title": "Core Utilities (VFS, CVars/Cbuf, Math, Jobs, Logging)",
      "layer": "Foundation",
      "summary": "GoldSrc math (Mat3x4, Quaternion, angle_vectors_goldsrc, box_on_plane_side), full VFS search chain (_downloads/_addon/_hd/platform/.pak/SAF), flagged/bounded CVars + Cbuf/wait command queue, job system, and logging.",
      "file_count": 12,
      "total_lines": 3695,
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
        "engine/core/src/vfs.cpp",
        "engine/core/src/zip_archive.cpp",
        "engine/core/src/zip_archive.hpp"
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
        "tests",
        "tools"
      ]
    },
    {
      "id": "engine/physics",
      "title": "GoldSrc Movement, sv_physics & BSP Collision",
      "layer": "Physics",
      "summary": "100 Hz fixed-step GoldSrc PlayerMove (duck spline, jump stamina, fall/drown/hazard ticks, trace_texture footsteps), sv_physics entity movetypes & 3-axis brush mover push/carry, and swept BSP hull collision.",
      "file_count": 6,
      "total_lines": 3124,
      "files": [
        "engine/physics/include/gsr/physics/bsp_collision.hpp",
        "engine/physics/include/gsr/physics/player_move.hpp",
        "engine/physics/include/gsr/physics/sv_physics.hpp",
        "engine/physics/src/bsp_collision.cpp",
        "engine/physics/src/player_move.cpp",
        "engine/physics/src/sv_physics.cpp"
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
      "id": "(root)",
      "title": "(root)",
      "layer": "Other",
      "summary": "Repository support files and configuration.",
      "file_count": 7,
      "total_lines": 2293,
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
      "id": "engine/compat",
      "title": "GoldSrc Mod Compatibility Bridges",
      "layer": "Compatibility",
      "summary": "Isolated C-ABI client/server bridge (enginefuncs_t, cl_enginefunc_t) for Half-Life 1 and Counter-Strike 1.6 game shared libraries.",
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
      "id": "tools",
      "title": "Build, Hygiene & Standalone Tools",
      "layer": "Tools",
      "summary": "CI preflight gate (preflight.py), C++/Rust FFI ABI checker (check_ffi_abi.py), lockstep version bumper (bump_version.py), self-hostable UDP relay (gsr_relay), and synthetic BSP exporter.",
      "file_count": 9,
      "total_lines": 1537,
      "files": [
        "tools/export_testmap.cpp",
        "tools/gsr_relay.cpp",
        "tools/qa_worker/brush_watch.hpp",
        "tools/qa_worker/main.cpp",
        "tools/qa_worker/mover_watch.hpp",
        "tools/qa_worker/qa_session.cpp",
        "tools/qa_worker/qa_session.hpp",
        "tools/qa_worker/qa_shm_abi.h",
        "tools/qa_worker/ride_watch.hpp"
      ],
      "depends_on": [
        "engine/core",
        "engine/formats",
        "engine/net",
        "engine/runtime",
        "engine/world"
      ],
      "used_by": []
    },
    {
      "id": "docs",
      "title": "Project Documentation",
      "layer": "Docs",
      "summary": "One-Fact-One-File documentation hub: architecture, compatibility matrix, roadmap, RHI/shader & bot AI specs, friends/invites spec, and release/playtest runbooks.",
      "file_count": 12,
      "total_lines": 793,
      "files": [
        "docs/ARCHITECTURE.md",
        "docs/COMPATIBILITY.md",
        "docs/README.md",
        "docs/ROADMAP.md",
        "docs/archive/FRIENDS_AND_INVITES.md",
        "docs/archive/PRE_V090_PLAN.md",
        "docs/operations/PLAYTEST_CHECKLIST.md",
        "docs/operations/RELEASE_PLAYBOOK.md",
        "docs/specs/BOT_AI_DESIGN.md",
        "docs/specs/MULTIPLAYER_AND_RELAY.md",
        "docs/specs/RAY_TRACING.md",
        "docs/specs/SHADERS_AND_RHI.md"
      ],
      "depends_on": [],
      "used_by": []
    },
    {
      "id": ".github",
      "title": ".github",
      "layer": "Other",
      "summary": "Repository support files and configuration.",
      "file_count": 8,
      "total_lines": 724,
      "files": [
        ".github/pull_request_template.md",
        ".github/ISSUE_TEMPLATE/bug_report.yml",
        ".github/ISSUE_TEMPLATE/config.yml",
        ".github/ISSUE_TEMPLATE/feature_request.yml",
        ".github/ISSUE_TEMPLATE/map_compatibility.yml",
        ".github/workflows/ci-requeue.yml",
        ".github/workflows/ci.yml",
        ".github/workflows/release.yml"
      ],
      "depends_on": [],
      "used_by": []
    },
    {
      "id": "cmake",
      "title": "CMake Build Modules",
      "layer": "Build",
      "summary": "Toolchain helpers, compiler flags, and build system configuration modules.",
      "file_count": 2,
      "total_lines": 96,
      "files": [
        "cmake/EmbedDxil.cmake",
        "cmake/EmbedSpv.cmake"
      ],
      "depends_on": [],
      "used_by": []
    }
  ],
  "hotspots": [
    {
      "path": "engine/audio/src/audio_engine.cpp",
      "module": "engine/audio",
      "lines": 1349,
      "symbol_count": 49
    },
    {
      "path": "engine/runtime/src/engine_vgui_menus.cpp",
      "module": "engine/runtime",
      "lines": 1349,
      "symbol_count": 30
    },
    {
      "path": "engine/net/src/client.cpp",
      "module": "engine/net",
      "lines": 1344,
      "symbol_count": 44
    },
    {
      "path": "engine/world/src/mod_weapons.cpp",
      "module": "engine/world",
      "lines": 1332,
      "symbol_count": 52
    },
    {
      "path": "engine/runtime/src/engine_world_load.cpp",
      "module": "engine/runtime",
      "lines": 1325,
      "symbol_count": 9
    },
    {
      "path": "platform/windows/launcher/src/ui.rs",
      "module": "platform/windows",
      "lines": 1320,
      "symbol_count": 22
    },
    {
      "path": "engine/rhi/src/dx12/dx12_frame_record.cpp",
      "module": "engine/rhi",
      "lines": 1307,
      "symbol_count": 2
    },
    {
      "path": "engine/rhi/src/vulkan/vk_rt_gbuffer_pass.cpp",
      "module": "engine/rhi",
      "lines": 1307,
      "symbol_count": 5
    },
    {
      "path": "platform/windows/launcher/src/ai_studio.rs",
      "module": "platform/windows",
      "lines": 1305,
      "symbol_count": 20
    },
    {
      "path": "tests/test_multiplayer_ui.cpp",
      "module": "tests",
      "lines": 1304,
      "symbol_count": 9
    },
    {
      "path": "platform/desktop/main_macos.mm",
      "module": "platform/desktop",
      "lines": 1297,
      "symbol_count": 21
    },
    {
      "path": "engine/rhi/src/dx12/dx12_rt_gbuffer.cpp",
      "module": "engine/rhi",
      "lines": 1284,
      "symbol_count": 40
    },
    {
      "path": "engine/world/src/cs_match_objectives.cpp",
      "module": "engine/world",
      "lines": 1273,
      "symbol_count": 24
    },
    {
      "path": "tests/test_multiplayer_ui_regressions.cpp",
      "module": "tests",
      "lines": 1271,
      "symbol_count": 12
    },
    {
      "path": "platform/android/app/src/main/cpp/android_main.cpp",
      "module": "platform/android",
      "lines": 1269,
      "symbol_count": 52
    }
  ],
  "files": [
    {
      "path": "AGENTS.md",
      "module": "(root)",
      "lines": 128,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "CHANGELOG.md",
      "module": "(root)",
      "lines": 881,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "CMakeLists.txt",
      "module": "(root)",
      "lines": 883,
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
      "lines": 61,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "README.md",
      "module": "(root)",
      "lines": 267,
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
      "path": ".github/workflows/ci-requeue.yml",
      "module": ".github",
      "lines": 33,
      "ext": ".yml",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": ".github/workflows/ci.yml",
      "module": ".github",
      "lines": 232,
      "ext": ".yml",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": ".github/workflows/release.yml",
      "module": ".github",
      "lines": 273,
      "ext": ".yml",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "cmake/EmbedDxil.cmake",
      "module": "cmake",
      "lines": 36,
      "ext": ".cmake",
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
      "lines": 72,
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
      "lines": 39,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "docs/ROADMAP.md",
      "module": "docs",
      "lines": 102,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "docs/archive/FRIENDS_AND_INVITES.md",
      "module": "docs",
      "lines": 31,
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
      "lines": 42,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "docs/operations/RELEASE_PLAYBOOK.md",
      "module": "docs",
      "lines": 99,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "docs/specs/BOT_AI_DESIGN.md",
      "module": "docs",
      "lines": 59,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "docs/specs/MULTIPLAYER_AND_RELAY.md",
      "module": "docs",
      "lines": 100,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "docs/specs/RAY_TRACING.md",
      "module": "docs",
      "lines": 83,
      "ext": ".md",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "docs/specs/SHADERS_AND_RHI.md",
      "module": "docs",
      "lines": 37,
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
      "lines": 204,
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
      "symbol_count": 2,
      "symbols": [
        {
          "name": "build_from_world",
          "line": 176,
          "doc": "Alias matching world-learning terminology; builds NavGraph, analyzes exposure/cover, and logs report.",
          "span": 61
        },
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
      "lines": 139,
      "ext": ".hpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "threats",
          "line": 122,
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
      "lines": 284,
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
      "lines": 127,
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
      "symbol_count": 3,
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
          "span": 8
        },
        {
          "name": "AiAgent::capture_debug_snapshot",
          "line": 20,
          "doc": "",
          "span": 38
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
      "symbol_count": 26,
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
          "span": 4
        },
        {
          "name": "make_action",
          "line": 133,
          "doc": "",
          "span": 179
        },
        {
          "name": "plan_cs_buy",
          "line": 312,
          "doc": "",
          "span": 234
        },
        {
          "name": "cs_tactical_actions",
          "line": 546,
          "doc": "",
          "span": 4
        },
        {
          "name": "evaluate_cs_fire_discipline",
          "line": 550,
          "doc": "",
          "span": 97
        },
        {
          "name": "compute_lane_exposure_score",
          "line": 647,
          "doc": "",
          "span": 17
        },
        {
          "name": "plan_cs_utility_throw",
          "line": 664,
          "doc": "",
          "span": 54
        },
        {
          "name": "evaluate_cs_defuse_mindgame",
          "line": 718,
          "doc": "",
          "span": 39
        },
        {
          "name": "should_save_weapon",
          "line": 757,
          "doc": "",
          "span": 32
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
      "lines": 865,
      "ext": ".cpp",
      "symbol_count": 40,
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
          "span": 17
        },
        {
          "name": "is_direction_safe",
          "line": 100,
          "doc": "",
          "span": 31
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
          "span": 5
        },
        {
          "name": "input_safe_distance",
          "line": 216,
          "doc": "",
          "span": 10
        },
        {
          "name": "DmItemTimerTracker::reset",
          "line": 226,
          "doc": "============================================================================",
          "span": 4
        },
        {
          "name": "DmItemTimerTracker::record_pickup_taken",
          "line": 230,
          "doc": "",
          "span": 32
        },
        {
          "name": "DmItemTimerTracker::sync_from_pickups",
          "line": 262,
          "doc": "",
          "span": 37
        },
        {
          "name": "DmItemTimerTracker::find_imminent_power_item",
          "line": 299,
          "doc": "",
          "span": 37
        },
        {
          "name": "DmItemTimerTracker::tracked_count",
          "line": 336,
          "doc": "",
          "span": 12
        },
        {
          "name": "HazardMonitor::reset",
          "line": 348,
          "doc": "============================================================================",
          "span": 7
        },
        {
          "name": "HazardMonitor::trigger_crossfire_siren",
          "line": 355,
          "doc": "",
          "span": 12
        },
        {
          "name": "HazardMonitor::clear_siren",
          "line": 367,
          "doc": "",
          "span": 5
        },
        {
          "name": "HazardMonitor::is_siren_active",
          "line": 372,
          "doc": "",
          "span": 12
        },
        {
          "name": "HazardMonitor::evaluate_bunker_rush",
          "line": 384,
          "doc": "",
          "span": 34
        },
        {
          "name": "evaluate_satchel_trap",
          "line": 418,
          "doc": "============================================================================",
          "span": 42
        },
        {
          "name": "select_dm_pickup",
          "line": 460,
          "doc": "",
          "span": 87
        },
        {
          "name": "compute_dm_combat_move",
          "line": 547,
          "doc": "",
          "span": 140
        },
        {
          "name": "dm_arena_actions",
          "line": 687,
          "doc": "",
          "span": 131
        },
        {
          "name": "find_active_shelter_goal",
          "line": 818,
          "doc": "",
          "span": 32
        },
        {
          "name": "format_bounty_callout",
          "line": 850,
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
      "lines": 475,
      "ext": ".cpp",
      "symbol_count": 16,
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
          "span": 18
        },
        {
          "name": "HumanMotor::sample_lagged_target",
          "line": 92,
          "doc": "",
          "span": 17
        },
        {
          "name": "HumanMotor::step_aim",
          "line": 109,
          "doc": "",
          "span": 58
        },
        {
          "name": "HumanMotor::counter_strafe_ready",
          "line": 167,
          "doc": "",
          "span": 13
        },
        {
          "name": "HumanMotor::compute_lead_aim",
          "line": 180,
          "doc": "",
          "span": 51
        },
        {
          "name": "HumanMotor::execute_long_jump",
          "line": 231,
          "doc": "",
          "span": 38
        },
        {
          "name": "HumanMotor::air_strafe",
          "line": 269,
          "doc": "",
          "span": 48
        },
        {
          "name": "HumanMotor::apply_tactical_movement",
          "line": 317,
          "doc": "",
          "span": 51
        },
        {
          "name": "HumanMotor::update_stuck_watchdog",
          "line": 368,
          "doc": "",
          "span": 82
        },
        {
          "name": "HumanMotor::compute_separation",
          "line": 450,
          "doc": "",
          "span": 26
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
      "lines": 1186,
      "ext": ".cpp",
      "symbol_count": 16,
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
          "span": 676
        },
        {
          "name": "NavGraph::analyze_tactical_heuristics",
          "line": 935,
          "doc": "",
          "span": 252
        }
      ],
      "deps": [
        "engine/ai",
        "engine/core"
      ]
    },
    {
      "path": "engine/ai/src/nav_graph_query.cpp",
      "module": "engine/ai",
      "lines": 460,
      "ext": ".cpp",
      "symbol_count": 11,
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
          "name": "NavGraph::nearest_node",
          "line": 43,
          "doc": "",
          "span": 61
        },
        {
          "name": "NavGraph::smooth_path",
          "line": 104,
          "doc": "",
          "span": 93
        },
        {
          "name": "NavGraph::find_path",
          "line": 197,
          "doc": "",
          "span": 127
        },
        {
          "name": "NavGraph::record_death_danger",
          "line": 324,
          "doc": "",
          "span": 48
        },
        {
          "name": "NavGraph::decay_danger",
          "line": 372,
          "doc": "",
          "span": 11
        },
        {
          "name": "NavGraph::reserve_path",
          "line": 383,
          "doc": "",
          "span": 10
        },
        {
          "name": "NavGraph::decay_reservations",
          "line": 393,
          "doc": "",
          "span": 11
        },
        {
          "name": "NavGraph::collect_debug_edges",
          "line": 404,
          "doc": "",
          "span": 57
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
      "lines": 454,
      "ext": ".cpp",
      "symbol_count": 13,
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
          "span": 33
        },
        {
          "name": "PerceptionSystem::effective_hearing_radius",
          "line": 79,
          "doc": "",
          "span": 29
        },
        {
          "name": "PerceptionSystem::update_vision",
          "line": 108,
          "doc": "",
          "span": 172
        },
        {
          "name": "PerceptionSystem::process_sound",
          "line": 280,
          "doc": "",
          "span": 51
        },
        {
          "name": "PerceptionSystem::ingest_shared_threat",
          "line": 331,
          "doc": "",
          "span": 30
        },
        {
          "name": "PerceptionSystem::select_primary_target",
          "line": 361,
          "doc": "",
          "span": 42
        },
        {
          "name": "PerceptionSystem::is_near_lkp",
          "line": 403,
          "doc": "",
          "span": 21
        },
        {
          "name": "PerceptionSystem::extrapolate_lkp",
          "line": 424,
          "doc": "",
          "span": 18
        },
        {
          "name": "PerceptionSystem::strongest_recent_sound",
          "line": 442,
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
      "lines": 588,
      "ext": ".cpp",
      "symbol_count": 26,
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
          "span": 5
        },
        {
          "name": "SquadBlackboard::report_threat",
          "line": 52,
          "doc": "",
          "span": 48
        },
        {
          "name": "SquadBlackboard::forget_threat",
          "line": 100,
          "doc": "",
          "span": 6
        },
        {
          "name": "SquadBlackboard::collect_deliverable_threats",
          "line": 106,
          "doc": "",
          "span": 16
        },
        {
          "name": "SquadBlackboard::reserve_slot",
          "line": 122,
          "doc": "",
          "span": 38
        },
        {
          "name": "SquadBlackboard::bot_slot",
          "line": 160,
          "doc": "",
          "span": 9
        },
        {
          "name": "SquadBlackboard::is_grenade_flush_ready",
          "line": 169,
          "doc": "",
          "span": 11
        },
        {
          "name": "SquadBlackboard::record_teammate_death",
          "line": 180,
          "doc": "",
          "span": 14
        },
        {
          "name": "SquadBlackboard::has_trade_opportunity",
          "line": 194,
          "doc": "",
          "span": 11
        },
        {
          "name": "SquadBlackboard::report_bot_death",
          "line": 205,
          "doc": "",
          "span": 58
        },
        {
          "name": "SquadBlackboard::is_angle_recently_punished",
          "line": 263,
          "doc": "",
          "span": 24
        },
        {
          "name": "SquadBlackboard::is_node_recently_punished",
          "line": 287,
          "doc": "",
          "span": 24
        },
        {
          "name": "SquadBlackboard::active_death_memory_count",
          "line": 311,
          "doc": "",
          "span": 10
        },
        {
          "name": "SquadBlackboard::update_engage1_shadow",
          "line": 321,
          "doc": "",
          "span": 28
        },
        {
          "name": "SquadBlackboard::report_engage1_damaged",
          "line": 349,
          "doc": "",
          "span": 22
        },
        {
          "name": "SquadBlackboard::compute_trade_shadow_goal",
          "line": 371,
          "doc": "",
          "span": 44
        },
        {
          "name": "SquadBlackboard::request_bark",
          "line": 415,
          "doc": "",
          "span": 24
        },
        {
          "name": "SquadBlackboard::update_dm_bounty_coalition",
          "line": 439,
          "doc": "",
          "span": 65
        },
        {
          "name": "SquadBlackboard::report_cleared_sector",
          "line": 504,
          "doc": "",
          "span": 24
        },
        {
          "name": "SquadBlackboard::is_sector_recently_cleared",
          "line": 528,
          "doc": "",
          "span": 16
        },
        {
          "name": "SquadBlackboard::collect_cleared_sectors",
          "line": 544,
          "doc": "",
          "span": 14
        },
        {
          "name": "SquadBlackboard::tick_prune",
          "line": 558,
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
      "path": "engine/audio/include/gsr/audio/audio_capture.hpp",
      "module": "engine/audio",
      "lines": 38,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/audio/include/gsr/audio/audio_dsp.hpp",
      "module": "engine/audio",
      "lines": 121,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/audio",
        "engine/core"
      ]
    },
    {
      "path": "engine/audio/include/gsr/audio/audio_engine.hpp",
      "module": "engine/audio",
      "lines": 261,
      "ext": ".hpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "backend_name",
          "line": 139,
          "doc": "",
          "span": 123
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
      "path": "engine/audio/src/audio_capture_desktop.cpp",
      "module": "engine/audio",
      "lines": 327,
      "ext": ".cpp",
      "symbol_count": 16,
      "symbols": [
        {
          "name": "start",
          "line": 39,
          "doc": "",
          "span": 32
        },
        {
          "name": "stop",
          "line": 71,
          "doc": "",
          "span": 16
        },
        {
          "name": "drain",
          "line": 87,
          "doc": "",
          "span": 27
        },
        {
          "name": "input_cb",
          "line": 114,
          "doc": "",
          "span": 30
        },
        {
          "name": "start",
          "line": 144,
          "doc": "",
          "span": 32
        },
        {
          "name": "stop",
          "line": 176,
          "doc": "",
          "span": 12
        },
        {
          "name": "drain",
          "line": 188,
          "doc": "",
          "span": 33
        },
        {
          "name": "ensure_loaded",
          "line": 221,
          "doc": "",
          "span": 18
        },
        {
          "name": "start",
          "line": 239,
          "doc": "",
          "span": 19
        },
        {
          "name": "stop",
          "line": 258,
          "doc": "",
          "span": 8
        },
        {
          "name": "~Impl",
          "line": 266,
          "doc": "",
          "span": 8
        },
        {
          "name": "drain",
          "line": 274,
          "doc": "",
          "span": 33
        },
        {
          "name": "AudioCaptureDevice::start",
          "line": 307,
          "doc": "",
          "span": 4
        },
        {
          "name": "AudioCaptureDevice::stop",
          "line": 311,
          "doc": "",
          "span": 6
        },
        {
          "name": "AudioCaptureDevice::is_capturing",
          "line": 317,
          "doc": "",
          "span": 4
        },
        {
          "name": "AudioCaptureDevice::drain_pcm_16k",
          "line": 321,
          "doc": "",
          "span": 7
        }
      ],
      "deps": [
        "engine/audio"
      ]
    },
    {
      "path": "engine/audio/src/audio_dsp.cpp",
      "module": "engine/audio",
      "lines": 248,
      "ext": ".cpp",
      "symbol_count": 12,
      "symbols": [
        {
          "name": "goldsrc_room_type_name",
          "line": 64,
          "doc": "",
          "span": 5
        },
        {
          "name": "RoomReverbDsp::CombLine::resize_and_clear",
          "line": 69,
          "doc": "",
          "span": 6
        },
        {
          "name": "RoomReverbDsp::CombLine::clear",
          "line": 75,
          "doc": "",
          "span": 6
        },
        {
          "name": "RoomReverbDsp::CombLine::process",
          "line": 81,
          "doc": "",
          "span": 11
        },
        {
          "name": "RoomReverbDsp::AllpassLine::resize_and_clear",
          "line": 92,
          "doc": "",
          "span": 5
        },
        {
          "name": "RoomReverbDsp::AllpassLine::clear",
          "line": 97,
          "doc": "",
          "span": 5
        },
        {
          "name": "RoomReverbDsp::AllpassLine::process",
          "line": 102,
          "doc": "",
          "span": 10
        },
        {
          "name": "RoomReverbDsp::RoomReverbDsp",
          "line": 112,
          "doc": "",
          "span": 4
        },
        {
          "name": "RoomReverbDsp::reset",
          "line": 116,
          "doc": "",
          "span": 12
        },
        {
          "name": "RoomReverbDsp::configure",
          "line": 128,
          "doc": "",
          "span": 48
        },
        {
          "name": "RoomReverbDsp::process_stereo",
          "line": 176,
          "doc": "",
          "span": 63
        },
        {
          "name": "decode_audio_bytes",
          "line": 239,
          "doc": "",
          "span": 10
        }
      ],
      "deps": [
        "engine/audio",
        "engine/core"
      ]
    },
    {
      "path": "engine/audio/src/audio_engine.cpp",
      "module": "engine/audio",
      "lines": 1349,
      "ext": ".cpp",
      "symbol_count": 49,
      "symbols": [
        {
          "name": "error_callback",
          "line": 46,
          "doc": "",
          "span": 6
        },
        {
          "name": "data_callback",
          "line": 52,
          "doc": "",
          "span": 14
        },
        {
          "name": "start",
          "line": 66,
          "doc": "",
          "span": 38
        },
        {
          "name": "stop",
          "line": 104,
          "doc": "",
          "span": 8
        },
        {
          "name": "reopen_if_needed",
          "line": 112,
          "doc": "",
          "span": 29
        },
        {
          "name": "start",
          "line": 141,
          "doc": "",
          "span": 45
        },
        {
          "name": "run_loop",
          "line": 186,
          "doc": "",
          "span": 39
        },
        {
          "name": "stop",
          "line": 225,
          "doc": "",
          "span": 18
        },
        {
          "name": "reopen_if_needed",
          "line": 243,
          "doc": "",
          "span": 24
        },
        {
          "name": "aq_callback",
          "line": 267,
          "doc": "",
          "span": 18
        },
        {
          "name": "start",
          "line": 285,
          "doc": "",
          "span": 39
        },
        {
          "name": "stop",
          "line": 324,
          "doc": "",
          "span": 41
        },
        {
          "name": "start",
          "line": 365,
          "doc": "",
          "span": 92
        },
        {
          "name": "stop",
          "line": 457,
          "doc": "",
          "span": 14
        },
        {
          "name": "reopen_if_needed",
          "line": 471,
          "doc": "",
          "span": 28
        },
        {
          "name": "AudioEngine::AudioEngine",
          "line": 499,
          "doc": "=============================================================================",
          "span": 8
        },
        {
          "name": "AudioEngine::~AudioEngine",
          "line": 507,
          "doc": "",
          "span": 4
        },
        {
          "name": "AudioEngine::normalize_key",
          "line": 511,
          "doc": "",
          "span": 13
        },
        {
          "name": "AudioEngine::initialize",
          "line": 524,
          "doc": "",
          "span": 36
        },
        {
          "name": "AudioEngine::shutdown",
          "line": 560,
          "doc": "",
          "span": 26
        },
        {
          "name": "AudioEngine::register_builtin_clips",
          "line": 586,
          "doc": "",
          "span": 30
        },
        {
          "name": "AudioEngine::register_clip",
          "line": 616,
          "doc": "",
          "span": 24
        },
        {
          "name": "AudioEngine::load_wav_bytes",
          "line": 640,
          "doc": "",
          "span": 9
        },
        {
          "name": "AudioEngine::load_audio_bytes",
          "line": 649,
          "doc": "",
          "span": 9
        },
        {
          "name": "AudioEngine::clear_external_clips",
          "line": 658,
          "doc": "",
          "span": 21
        },
        {
          "name": "AudioEngine::has_clip",
          "line": 679,
          "doc": "",
          "span": 5
        },
        {
          "name": "AudioEngine::clip_repeats",
          "line": 684,
          "doc": "",
          "span": 6
        },
        {
          "name": "AudioEngine::clip_duration_seconds",
          "line": 690,
          "doc": "",
          "span": 9
        },
        {
          "name": "AudioEngine::set_master_volume",
          "line": 699,
          "doc": "",
          "span": 5
        },
        {
          "name": "AudioEngine::set_voice_scale",
          "line": 704,
          "doc": "",
          "span": 5
        },
        {
          "name": "AudioEngine::set_room_type",
          "line": 709,
          "doc": "",
          "span": 5
        },
        {
          "name": "AudioEngine::set_music_volume",
          "line": 714,
          "doc": "",
          "span": 5
        },
        {
          "name": "AudioEngine::play_music_bytes",
          "line": 719,
          "doc": "",
          "span": 19
        },
        {
          "name": "AudioEngine::play_music_clip",
          "line": 738,
          "doc": "",
          "span": 18
        },
        {
          "name": "AudioEngine::stop_music",
          "line": 756,
          "doc": "",
          "span": 11
        },
        {
          "name": "AudioEngine::is_music_playing",
          "line": 767,
          "doc": "",
          "span": 5
        },
        {
          "name": "AudioEngine::maybe_reopen_backend",
          "line": 772,
          "doc": "",
          "span": 8
        },
        {
          "name": "AudioEngine::update_listener",
          "line": 780,
          "doc": "",
          "span": 11
        },
        {
          "name": "AudioEngine::play",
          "line": 791,
          "doc": "",
          "span": 181
        },
        {
          "name": "AudioEngine::set_voice_pitch",
          "line": 972,
          "doc": "",
          "span": 12
        },
        {
          "name": "AudioEngine::set_voice_volume",
          "line": 984,
          "doc": "",
          "span": 12
        },
        {
          "name": "AudioEngine::stop_entity_channel",
          "line": 996,
          "doc": "",
          "span": 12
        },
        {
          "name": "AudioEngine::is_voice_active",
          "line": 1008,
          "doc": "",
          "span": 11
        },
        {
          "name": "AudioEngine::stop_voice",
          "line": 1019,
          "doc": "",
          "span": 20
        },
        {
          "name": "AudioEngine::stop_all",
          "line": 1039,
          "doc": "",
          "span": 23
        },
        {
          "name": "AudioEngine::push_voice_pcm",
          "line": 1062,
          "doc": "",
          "span": 4
        },
        {
          "name": "AudioEngine::push_voice_pcm",
          "line": 1066,
          "doc": "",
          "span": 45
        },
        {
          "name": "AudioEngine::active_voice_count",
          "line": 1111,
          "doc": "",
          "span": 9
        },
        {
          "name": "AudioEngine::mix_stereo_f32",
          "line": 1120,
          "doc": "",
          "span": 230
        }
      ],
      "deps": [
        "engine/audio",
        "engine/core"
      ]
    },
    {
      "path": "engine/audio/src/mp3_decode.cpp",
      "module": "engine/audio",
      "lines": 929,
      "ext": ".cpp",
      "symbol_count": 13,
      "symbols": [
        {
          "name": "parse_mpeg_header",
          "line": 70,
          "doc": "",
          "span": 51
        },
        {
          "name": "skip_leading_id3v2",
          "line": 121,
          "doc": "",
          "span": 22
        },
        {
          "name": "is_xing_or_info_vbr_header_frame",
          "line": 143,
          "doc": "",
          "span": 25
        },
        {
          "name": "mac_audio_read_proc",
          "line": 168,
          "doc": "",
          "span": 25
        },
        {
          "name": "mac_audio_size_proc",
          "line": 193,
          "doc": "",
          "span": 5
        },
        {
          "name": "try_decode_mp3_platform",
          "line": 198,
          "doc": "",
          "span": 68
        },
        {
          "name": "try_decode_mp3_platform",
          "line": 266,
          "doc": "",
          "span": 102
        },
        {
          "name": "try_decode_mp3_platform",
          "line": 368,
          "doc": "",
          "span": 96
        },
        {
          "name": "read_bits",
          "line": 464,
          "doc": "",
          "span": 19
        },
        {
          "name": "decode_mp3_portable_fallback",
          "line": 483,
          "doc": "subband samples or Layer II/III granule `global_gain` envelopes cleanly to exact-length PCM16.",
          "span": 129
        },
        {
          "name": "create_seekable_mp3_fd_android",
          "line": 612,
          "doc": "",
          "span": 31
        },
        {
          "name": "try_decode_mp3_android_ndk",
          "line": 643,
          "doc": "",
          "span": 225
        },
        {
          "name": "decode_mp3",
          "line": 868,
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
      "path": "engine/audio/src/wav.cpp",
      "module": "engine/audio",
      "lines": 660,
      "ext": ".cpp",
      "symbol_count": 22,
      "symbols": [
        {
          "name": "read_le",
          "line": 15,
          "doc": "",
          "span": 6
        },
        {
          "name": "tag_eq",
          "line": 21,
          "doc": "",
          "span": 7
        },
        {
          "name": "float_to_i16",
          "line": 28,
          "doc": "",
          "span": 9
        },
        {
          "name": "hash_noise",
          "line": 37,
          "doc": "Deterministic fast hash noise in [-1, 1]",
          "span": 29
        },
        {
          "name": "decode_ms_adpcm_nibble",
          "line": 66,
          "doc": "",
          "span": 10
        },
        {
          "name": "decode_ima_adpcm_nibble",
          "line": 76,
          "doc": "",
          "span": 16
        },
        {
          "name": "decode_wav",
          "line": 92,
          "doc": "",
          "span": 264
        },
        {
          "name": "synth_footstep",
          "line": 356,
          "doc": "",
          "span": 41
        },
        {
          "name": "synth_jump",
          "line": 397,
          "doc": "",
          "span": 16
        },
        {
          "name": "synth_land",
          "line": 413,
          "doc": "",
          "span": 20
        },
        {
          "name": "synth_water_splash",
          "line": 433,
          "doc": "",
          "span": 18
        },
        {
          "name": "synth_button_beep",
          "line": 451,
          "doc": "",
          "span": 17
        },
        {
          "name": "synth_door_slide",
          "line": 468,
          "doc": "",
          "span": 21
        },
        {
          "name": "synth_teleport",
          "line": 489,
          "doc": "",
          "span": 18
        },
        {
          "name": "synth_ambient_hum",
          "line": 507,
          "doc": "",
          "span": 20
        },
        {
          "name": "synth_crowbar_swing",
          "line": 527,
          "doc": "",
          "span": 18
        },
        {
          "name": "synth_crowbar_hit",
          "line": 545,
          "doc": "",
          "span": 18
        },
        {
          "name": "synth_gunshot",
          "line": 563,
          "doc": "",
          "span": 22
        },
        {
          "name": "synth_reload_click",
          "line": 585,
          "doc": "",
          "span": 20
        },
        {
          "name": "synth_pickup_chime",
          "line": 605,
          "doc": "",
          "span": 17
        },
        {
          "name": "synth_breakable_shatter",
          "line": 622,
          "doc": "",
          "span": 21
        },
        {
          "name": "synth_player_pain",
          "line": 643,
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
      "symbol_count": 34,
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
          "span": 8
        },
        {
          "name": "ClientBridge::ClientBridge",
          "line": 71,
          "doc": "",
          "span": 4
        },
        {
          "name": "ClientBridge::~ClientBridge",
          "line": 75,
          "doc": "",
          "span": 4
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
      "symbol_count": 61,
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
          "span": 8
        },
        {
          "name": "intersect_segment_aabb",
          "line": 46,
          "doc": "",
          "span": 73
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
          "span": 8
        },
        {
          "name": "ServerBridge::ServerBridge",
          "line": 167,
          "doc": "",
          "span": 7
        },
        {
          "name": "ServerBridge::~ServerBridge",
          "line": 174,
          "doc": "",
          "span": 4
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
      "lines": 178,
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
      "lines": 403,
      "ext": ".hpp",
      "symbol_count": 30,
      "symbols": [
        {
          "name": "add",
          "line": 47,
          "doc": "",
          "span": 4
        },
        {
          "name": "sub",
          "line": 51,
          "doc": "",
          "span": 4
        },
        {
          "name": "scale",
          "line": 55,
          "doc": "",
          "span": 4
        },
        {
          "name": "dot",
          "line": 59,
          "doc": "",
          "span": 4
        },
        {
          "name": "length_sq",
          "line": 63,
          "doc": "",
          "span": 4
        },
        {
          "name": "length",
          "line": 67,
          "doc": "",
          "span": 4
        },
        {
          "name": "distance",
          "line": 71,
          "doc": "",
          "span": 4
        },
        {
          "name": "cross",
          "line": 75,
          "doc": "",
          "span": 8
        },
        {
          "name": "normalize",
          "line": 83,
          "doc": "",
          "span": 10
        },
        {
          "name": "angle_vectors_goldsrc",
          "line": 93,
          "doc": "GoldSrc Z-up AngleVectors (angles_deg = {pitch, yaw, roll} in degrees; +pitch looks down).",
          "span": 38
        },
        {
          "name": "vector_angles_goldsrc",
          "line": 131,
          "doc": "matching AngleVectors convention (+pitch looks down, yaw in [0, 360)).",
          "span": 14
        },
        {
          "name": "quat_normalize",
          "line": 145,
          "doc": "",
          "span": 10
        },
        {
          "name": "quat_from_euler_rad",
          "line": 155,
          "doc": "GoldSrc StudioModel AngleQuaternion (Euler radians X=roll, Y=pitch, Z=yaw).",
          "span": 16
        },
        {
          "name": "quat_slerp",
          "line": 171,
          "doc": "Shortest-arc QuaternionSlerp matching GoldSrc mathlib.c.",
          "span": 26
        },
        {
          "name": "mat3x4_identity",
          "line": 197,
          "doc": "",
          "span": 4
        },
        {
          "name": "mat3x4_from_quat_pos",
          "line": 201,
          "doc": "",
          "span": 21
        },
        {
          "name": "mat3x4_from_angles_pos_goldsrc",
          "line": 222,
          "doc": "",
          "span": 10
        },
        {
          "name": "mat3x4_concat",
          "line": 232,
          "doc": "",
          "span": 11
        },
        {
          "name": "mat3x4_transform_point",
          "line": 243,
          "doc": "",
          "span": 8
        },
        {
          "name": "mat3x4_transform_vector",
          "line": 251,
          "doc": "",
          "span": 9
        },
        {
          "name": "mat3x4_inverse_transform_point",
          "line": 260,
          "doc": "GoldSrc VectorITransform (assumes orthonormal 3x3 rotation part).",
          "span": 12
        },
        {
          "name": "mat3x4_inverse_rotate_vector",
          "line": 272,
          "doc": "GoldSrc VectorIRotate (assumes orthonormal 3x3 rotation part).",
          "span": 10
        },
        {
          "name": "box_on_plane_side",
          "line": 282,
          "doc": "Returns: 1 = strictly in front, 2 = strictly behind, 3 = straddles plane.",
          "span": 23
        },
        {
          "name": "multiply",
          "line": 305,
          "doc": "",
          "span": 14
        },
        {
          "name": "translate",
          "line": 319,
          "doc": "",
          "span": 8
        },
        {
          "name": "rotate_y",
          "line": 327,
          "doc": "",
          "span": 11
        },
        {
          "name": "rotate_x",
          "line": 338,
          "doc": "",
          "span": 11
        },
        {
          "name": "rotate_z",
          "line": 349,
          "doc": "",
          "span": 12
        },
        {
          "name": "look_at",
          "line": 361,
          "doc": "Right-handed look-at view matrix.",
          "span": 21
        },
        {
          "name": "perspective_vk",
          "line": 382,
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
      "lines": 99,
      "ext": ".hpp",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "mount_dir",
          "line": 42,
          "doc": "",
          "span": 34
        },
        {
          "name": "read_bytes",
          "line": 76,
          "doc": "",
          "span": 24
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/core/src/cvar.cpp",
      "module": "engine/core",
      "lines": 888,
      "ext": ".cpp",
      "symbol_count": 45,
      "symbols": [
        {
          "name": "iequals_ascii",
          "line": 17,
          "doc": "",
          "span": 13
        },
        {
          "name": "parse_c_locale_double",
          "line": 30,
          "doc": "",
          "span": 113
        },
        {
          "name": "is_strictly_numeric_token",
          "line": 143,
          "doc": "",
          "span": 30
        },
        {
          "name": "UnlockGuard",
          "line": 173,
          "doc": "",
          "span": 3
        },
        {
          "name": "~UnlockGuard",
          "line": 176,
          "doc": "",
          "span": 7
        },
        {
          "name": "Console::to_lower",
          "line": 183,
          "doc": "",
          "span": 9
        },
        {
          "name": "Console::sanitize_printable",
          "line": 192,
          "doc": "",
          "span": 12
        },
        {
          "name": "Console::format_clamped_double",
          "line": 204,
          "doc": "",
          "span": 28
        },
        {
          "name": "Console::update_parsed_values",
          "line": 232,
          "doc": "",
          "span": 52
        },
        {
          "name": "Console::register_cvar",
          "line": 284,
          "doc": "",
          "span": 27
        },
        {
          "name": "Console::register_cvar_bounded",
          "line": 311,
          "doc": "",
          "span": 18
        },
        {
          "name": "Console::set_cvar_bounds",
          "line": 329,
          "doc": "",
          "span": 11
        },
        {
          "name": "Console::set_cvar_flags",
          "line": 340,
          "doc": "",
          "span": 7
        },
        {
          "name": "Console::set_cvar_change_callback",
          "line": 347,
          "doc": "",
          "span": 7
        },
        {
          "name": "Console::register_command",
          "line": 354,
          "doc": "",
          "span": 6
        },
        {
          "name": "Console::has_command",
          "line": 360,
          "doc": "",
          "span": 6
        },
        {
          "name": "Console::find_cvar",
          "line": 366,
          "doc": "",
          "span": 6
        },
        {
          "name": "Console::find_cvar",
          "line": 372,
          "doc": "",
          "span": 6
        },
        {
          "name": "Console::set_multiplayer_client_restricted",
          "line": 378,
          "doc": "",
          "span": 5
        },
        {
          "name": "Console::is_multiplayer_client_restricted",
          "line": 383,
          "doc": "",
          "span": 5
        },
        {
          "name": "Console::assign_cvar_locked",
          "line": 388,
          "doc": "",
          "span": 46
        },
        {
          "name": "Console::set_cvar",
          "line": 434,
          "doc": "",
          "span": 9
        },
        {
          "name": "Console::get_float",
          "line": 443,
          "doc": "",
          "span": 6
        },
        {
          "name": "Console::get_int",
          "line": 449,
          "doc": "",
          "span": 6
        },
        {
          "name": "Console::get_bool",
          "line": 455,
          "doc": "",
          "span": 6
        },
        {
          "name": "Console::get_string",
          "line": 461,
          "doc": "",
          "span": 6
        },
        {
          "name": "Console::serialize_archived_cvars",
          "line": 467,
          "doc": "",
          "span": 28
        },
        {
          "name": "Console::history",
          "line": 495,
          "doc": "",
          "span": 5
        },
        {
          "name": "Console::print",
          "line": 500,
          "doc": "",
          "span": 9
        },
        {
          "name": "Console::record_input_history",
          "line": 509,
          "doc": "",
          "span": 17
        },
        {
          "name": "Console::input_history",
          "line": 526,
          "doc": "",
          "span": 5
        },
        {
          "name": "Console::autocomplete",
          "line": 531,
          "doc": "",
          "span": 29
        },
        {
          "name": "Console::list_command_names",
          "line": 560,
          "doc": "",
          "span": 16
        },
        {
          "name": "Console::tokenize_command",
          "line": 576,
          "doc": "",
          "span": 24
        },
        {
          "name": "Console::split_statements",
          "line": 600,
          "doc": "",
          "span": 48
        },
        {
          "name": "Console::execute_single_statement_locked",
          "line": 648,
          "doc": "",
          "span": 73
        },
        {
          "name": "Console::execute_line",
          "line": 721,
          "doc": "",
          "span": 38
        },
        {
          "name": "Console::execute_config",
          "line": 759,
          "doc": "",
          "span": 30
        },
        {
          "name": "Console::cbuf_add_text",
          "line": 789,
          "doc": "",
          "span": 22
        },
        {
          "name": "Console::cbuf_insert_text",
          "line": 811,
          "doc": "",
          "span": 23
        },
        {
          "name": "Console::cbuf_execute",
          "line": 834,
          "doc": "",
          "span": 33
        },
        {
          "name": "Console::clear_output",
          "line": 867,
          "doc": "",
          "span": 5
        },
        {
          "name": "Console::cbuf_clear",
          "line": 872,
          "doc": "",
          "span": 6
        },
        {
          "name": "Console::has_pending_cbuf",
          "line": 878,
          "doc": "",
          "span": 5
        },
        {
          "name": "Console::cbuf_wait_frames",
          "line": 883,
          "doc": "",
          "span": 6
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
      "symbol_count": 5,
      "symbols": [
        {
          "name": "JobSystem::JobSystem",
          "line": 11,
          "doc": "",
          "span": 26
        },
        {
          "name": "JobSystem::~JobSystem",
          "line": 37,
          "doc": "",
          "span": 13
        },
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
          "span": 50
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
      "lines": 1140,
      "ext": ".cpp",
      "symbol_count": 35,
      "symbols": [
        {
          "name": "ascii_lower_byte",
          "line": 26,
          "doc": "",
          "span": 6
        },
        {
          "name": "iequals_u8_ascii",
          "line": 32,
          "doc": "",
          "span": 12
        },
        {
          "name": "normalize_virtual_path",
          "line": 44,
          "doc": "",
          "span": 86
        },
        {
          "name": "is_contained_under_root",
          "line": 130,
          "doc": "",
          "span": 18
        },
        {
          "name": "verify_contained_regular_file",
          "line": 148,
          "doc": "",
          "span": 19
        },
        {
          "name": "resolve_host_file",
          "line": 167,
          "doc": "",
          "span": 86
        },
        {
          "name": "~FdGuard",
          "line": 253,
          "doc": "",
          "span": 8
        },
        {
          "name": "to_lower_ascii_vfs",
          "line": 261,
          "doc": "",
          "span": 9
        },
        {
          "name": "iequals_ascii_vfs",
          "line": 270,
          "doc": "",
          "span": 14
        },
        {
          "name": "read_le_u32_pak",
          "line": 284,
          "doc": "",
          "span": 7
        },
        {
          "name": "join_normalized_key",
          "line": 291,
          "doc": "",
          "span": 9
        },
        {
          "name": "parse_pak_archive_number",
          "line": 300,
          "doc": "",
          "span": 19
        },
        {
          "name": "is_any_pak_filename",
          "line": 319,
          "doc": "",
          "span": 5
        },
        {
          "name": "is_any_zip_filename",
          "line": 324,
          "doc": "",
          "span": 6
        },
        {
          "name": "index_single_zip_archive",
          "line": 330,
          "doc": "",
          "span": 31
        },
        {
          "name": "read_host_slice",
          "line": 361,
          "doc": "",
          "span": 72
        },
        {
          "name": "index_single_pak_archive",
          "line": 433,
          "doc": "",
          "span": 69
        },
        {
          "name": "build_pak_mount_index",
          "line": 502,
          "doc": "",
          "span": 72
        },
        {
          "name": "find_case_insensitive_subdir",
          "line": 574,
          "doc": "",
          "span": 29
        },
        {
          "name": "Vfs::mount_directory",
          "line": 603,
          "doc": "",
          "span": 20
        },
        {
          "name": "Vfs::mount_zip",
          "line": 623,
          "doc": "",
          "span": 35
        },
        {
          "name": "Vfs::mount_goldsrc_search_chain",
          "line": 658,
          "doc": "",
          "span": 59
        },
        {
          "name": "Vfs::clear_mounts",
          "line": 717,
          "doc": "",
          "span": 7
        },
        {
          "name": "Vfs::set_write_directory",
          "line": 724,
          "doc": "",
          "span": 12
        },
        {
          "name": "Vfs::write_directory",
          "line": 736,
          "doc": "",
          "span": 5
        },
        {
          "name": "Vfs::write_file",
          "line": 741,
          "doc": "",
          "span": 61
        },
        {
          "name": "Vfs::register_memory_file",
          "line": 802,
          "doc": "",
          "span": 11
        },
        {
          "name": "Vfs::unregister_memory_file",
          "line": 813,
          "doc": "",
          "span": 11
        },
        {
          "name": "Vfs::clear_memory_files",
          "line": 824,
          "doc": "",
          "span": 5
        },
        {
          "name": "Vfs::mount_count",
          "line": 829,
          "doc": "",
          "span": 5
        },
        {
          "name": "Vfs::pak_archive_count",
          "line": 834,
          "doc": "",
          "span": 11
        },
        {
          "name": "Vfs::resolve_host_path",
          "line": 845,
          "doc": "",
          "span": 22
        },
        {
          "name": "Vfs::exists",
          "line": 867,
          "doc": "",
          "span": 28
        },
        {
          "name": "Vfs::read_file",
          "line": 895,
          "doc": "",
          "span": 96
        },
        {
          "name": "Vfs::list_files",
          "line": 991,
          "doc": "",
          "span": 150
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/core/src/zip_archive.cpp",
      "module": "engine/core",
      "lines": 597,
      "ext": ".cpp",
      "symbol_count": 14,
      "symbols": [
        {
          "name": "rd16",
          "line": 21,
          "doc": "",
          "span": 4
        },
        {
          "name": "rd32",
          "line": 25,
          "doc": "",
          "span": 7
        },
        {
          "name": "rd64",
          "line": 32,
          "doc": "",
          "span": 4
        },
        {
          "name": "read_file_range",
          "line": 36,
          "doc": "",
          "span": 37
        },
        {
          "name": "ensure",
          "line": 73,
          "doc": "",
          "span": 7
        },
        {
          "name": "read_bits",
          "line": 80,
          "doc": "",
          "span": 14
        },
        {
          "name": "align_byte",
          "line": 94,
          "doc": "",
          "span": 6
        },
        {
          "name": "read_aligned_bytes",
          "line": 100,
          "doc": "",
          "span": 28
        },
        {
          "name": "build",
          "line": 128,
          "doc": "",
          "span": 41
        },
        {
          "name": "decode",
          "line": 169,
          "doc": "",
          "span": 22
        },
        {
          "name": "inflate_huffman_block",
          "line": 191,
          "doc": "",
          "span": 74
        },
        {
          "name": "inflate_raw_deflate",
          "line": 265,
          "doc": "",
          "span": 145
        },
        {
          "name": "index_zip_archive_file",
          "line": 410,
          "doc": "",
          "span": 138
        },
        {
          "name": "read_zip_archive_entry",
          "line": 548,
          "doc": "",
          "span": 50
        }
      ],
      "deps": []
    },
    {
      "path": "engine/core/src/zip_archive.hpp",
      "module": "engine/core",
      "lines": 43,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/formats/include/gsr/formats/bsp30.hpp",
      "module": "engine/formats",
      "lines": 320,
      "ext": ".hpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "valid",
          "line": 224,
          "doc": "",
          "span": 97
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats"
      ]
    },
    {
      "path": "engine/formats/include/gsr/formats/goldsrc_aux.hpp",
      "module": "engine/formats",
      "lines": 97,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/formats/include/gsr/formats/mdl10.hpp",
      "module": "engine/formats",
      "lines": 342,
      "ext": ".hpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "neutral",
          "line": 78,
          "doc": "",
          "span": 265
        }
      ],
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
      "symbol_count": 15,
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
          "span": 37
        },
        {
          "name": "infer_default_weapon_slot",
          "line": 241,
          "doc": "",
          "span": 114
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
      "path": "engine/formats/include/gsr/formats/rt_scene_extract.hpp",
      "module": "engine/formats",
      "lines": 151,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core",
        "engine/formats"
      ]
    },
    {
      "path": "engine/formats/include/gsr/formats/spr.hpp",
      "module": "engine/formats",
      "lines": 91,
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
      "lines": 27,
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
      "lines": 584,
      "ext": ".hpp",
      "symbol_count": 6,
      "symbols": [
        {
          "name": "find",
          "line": 98,
          "doc": "",
          "span": 33
        },
        {
          "name": "vgui_ascii_lower",
          "line": 131,
          "doc": "",
          "span": 7
        },
        {
          "name": "vgui_to_lower",
          "line": 138,
          "doc": "",
          "span": 22
        },
        {
          "name": "stitch_background_tiles",
          "line": 160,
          "doc": "",
          "span": 87
        },
        {
          "name": "find_line_center",
          "line": 247,
          "doc": "middle. `counts` has the number of visible pixels in every row, and `length` is how many a full row has.",
          "span": 25
        },
        {
          "name": "build_hud_sprite_atlas",
          "line": 272,
          "doc": "",
          "span": 313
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
      "lines": 85,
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
      "lines": 1177,
      "ext": ".cpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "build_bsp30_world",
          "line": 16,
          "doc": "",
          "span": 1162
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats"
      ]
    },
    {
      "path": "engine/formats/src/bsp30_decals.cpp",
      "module": "engine/formats",
      "lines": 171,
      "ext": ".cpp",
      "symbol_count": 3,
      "symbols": [
        {
          "name": "cut",
          "line": 33,
          "doc": "Keeps the part of the polygon where side * value <= limit.",
          "span": 21
        },
        {
          "name": "decal_triangles",
          "line": 54,
          "doc": "The faces that can carry a decal: those of the world and of brushes that never move or break.",
          "span": 28
        },
        {
          "name": "place_bsp30_decals",
          "line": 82,
          "doc": "",
          "span": 90
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats"
      ]
    },
    {
      "path": "engine/formats/src/bsp30_internal.hpp",
      "module": "engine/formats",
      "lines": 180,
      "ext": ".hpp",
      "symbol_count": 3,
      "symbols": [
        {
          "name": "read_le",
          "line": 15,
          "doc": "",
          "span": 88
        },
        {
          "name": "LightmapAtlasPacker",
          "line": 103,
          "doc": "",
          "span": 27
        },
        {
          "name": "allocate_and_write",
          "line": 130,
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
      "path": "engine/formats/src/bsp30_lighting.cpp",
      "module": "engine/formats",
      "lines": 335,
      "ext": ".cpp",
      "symbol_count": 7,
      "symbols": [
        {
          "name": "write_padded_lightmap_block",
          "line": 9,
          "doc": "",
          "span": 41
        },
        {
          "name": "point_in_face_xy",
          "line": 50,
          "doc": "",
          "span": 34
        },
        {
          "name": "default_goldsrc_lightstyle_pattern",
          "line": 84,
          "doc": "",
          "span": 21
        },
        {
          "name": "evaluate_goldsrc_lightstyle_scale",
          "line": 105,
          "doc": "",
          "span": 16
        },
        {
          "name": "resolve_bsp30_animated_texture",
          "line": 121,
          "doc": "",
          "span": 28
        },
        {
          "name": "restage_bsp30_dynamic_lightmaps",
          "line": 149,
          "doc": "",
          "span": 64
        },
        {
          "name": "sample_bsp30_light_point_goldsrc",
          "line": 213,
          "doc": "",
          "span": 123
        }
      ],
      "deps": [
        "engine/formats"
      ]
    },
    {
      "path": "engine/formats/src/bsp30_parse.cpp",
      "module": "engine/formats",
      "lines": 375,
      "ext": ".cpp",
      "symbol_count": 15,
      "symbols": [
        {
          "name": "name_world_item",
          "line": 15,
          "doc": "`world_items` is an older way to place an item: `type` says which one. Some maps place the HEV suit like this (#65).",
          "span": 10
        },
        {
          "name": "parse_entity_lump",
          "line": 25,
          "doc": "",
          "span": 61
        },
        {
          "name": "sanitize_f32",
          "line": 86,
          "doc": "",
          "span": 4
        },
        {
          "name": "sanitize_vec3",
          "line": 90,
          "doc": "",
          "span": 4
        },
        {
          "name": "parse_strict_u32",
          "line": 94,
          "doc": "",
          "span": 18
        },
        {
          "name": "parse_c_f32",
          "line": 112,
          "doc": "",
          "span": 81
        },
        {
          "name": "parse_c_i32",
          "line": 193,
          "doc": "",
          "span": 27
        },
        {
          "name": "parse_vec3_string",
          "line": 220,
          "doc": "",
          "span": 23
        },
        {
          "name": "is_invisible_tool_texture",
          "line": 243,
          "doc": "",
          "span": 11
        },
        {
          "name": "is_sky_texture",
          "line": 254,
          "doc": "",
          "span": 4
        },
        {
          "name": "is_liquid_texture",
          "line": 258,
          "doc": "",
          "span": 4
        },
        {
          "name": "hash_face_tile_seed",
          "line": 262,
          "doc": "",
          "span": 13
        },
        {
          "name": "make_fallback_texture",
          "line": 275,
          "doc": "",
          "span": 38
        },
        {
          "name": "parse_bsp30_header",
          "line": 313,
          "doc": "",
          "span": 34
        },
        {
          "name": "inspect_bsp30",
          "line": 347,
          "doc": "",
          "span": 29
        }
      ],
      "deps": [
        "engine/formats"
      ]
    },
    {
      "path": "engine/formats/src/bsp30_pvs.cpp",
      "module": "engine/formats",
      "lines": 271,
      "ext": ".cpp",
      "symbol_count": 3,
      "symbols": [
        {
          "name": "BspPvsData::find_leaf_yup",
          "line": 7,
          "doc": "",
          "span": 35
        },
        {
          "name": "BspPvsData::decompress_pvs",
          "line": 42,
          "doc": "",
          "span": 39
        },
        {
          "name": "BspPvsData::build_visible_geometry",
          "line": 81,
          "doc": "",
          "span": 191
        }
      ],
      "deps": [
        "engine/formats"
      ]
    },
    {
      "path": "engine/formats/src/goldsrc_aux.cpp",
      "module": "engine/formats",
      "lines": 513,
      "ext": ".cpp",
      "symbol_count": 18,
      "symbols": [
        {
          "name": "is_valid_material_char",
          "line": 16,
          "doc": "",
          "span": 20
        },
        {
          "name": "trim_ws",
          "line": 36,
          "doc": "",
          "span": 6
        },
        {
          "name": "strip_line_comment",
          "line": 42,
          "doc": "",
          "span": 12
        },
        {
          "name": "parse_aux_f32",
          "line": 54,
          "doc": "",
          "span": 31
        },
        {
          "name": "parse_aux_i32",
          "line": 85,
          "doc": "",
          "span": 7
        },
        {
          "name": "split_ws_tokens",
          "line": 92,
          "doc": "",
          "span": 26
        },
        {
          "name": "canonicalize_material_texture_key",
          "line": 118,
          "doc": "-----------------------------------------------------------------------------",
          "span": 23
        },
        {
          "name": "MaterialSurfaceMap::set_entry",
          "line": 141,
          "doc": "",
          "span": 11
        },
        {
          "name": "MaterialSurfaceMap::load_materials_txt",
          "line": 152,
          "doc": "",
          "span": 26
        },
        {
          "name": "MaterialSurfaceMap::classify",
          "line": 178,
          "doc": "",
          "span": 67
        },
        {
          "name": "normalize_title_key",
          "line": 245,
          "doc": "",
          "span": 10
        },
        {
          "name": "TitleMessageTable::parse",
          "line": 255,
          "doc": "",
          "span": 126
        },
        {
          "name": "TitleMessageTable::find",
          "line": 381,
          "doc": "",
          "span": 10
        },
        {
          "name": "SkillTable::SkillTable",
          "line": 391,
          "doc": "-----------------------------------------------------------------------------",
          "span": 4
        },
        {
          "name": "SkillTable::reset_defaults",
          "line": 395,
          "doc": "",
          "span": 64
        },
        {
          "name": "SkillTable::set",
          "line": 459,
          "doc": "",
          "span": 7
        },
        {
          "name": "SkillTable::parse",
          "line": 466,
          "doc": "",
          "span": 26
        },
        {
          "name": "SkillTable::get",
          "line": 492,
          "doc": "",
          "span": 22
        }
      ],
      "deps": [
        "engine/formats"
      ]
    },
    {
      "path": "engine/formats/src/mdl10.cpp",
      "module": "engine/formats",
      "lines": 773,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "decode_rle_anim_channel",
          "line": 8,
          "doc": "Each 2-byte header has u8 valid, u8 total, followed by `valid` i16 sample deltas.",
          "span": 57
        },
        {
          "name": "make_default_skin",
          "line": 65,
          "doc": "",
          "span": 9
        },
        {
          "name": "decode_mdl_textures_from_buffer",
          "line": 74,
          "doc": "",
          "span": 106
        },
        {
          "name": "resolve_mdl10_skin_texture",
          "line": 180,
          "doc": "",
          "span": 22
        },
        {
          "name": "calc_mdl10_body_value",
          "line": 202,
          "doc": "",
          "span": 21
        },
        {
          "name": "hidden_mdl10_body_vertices",
          "line": 223,
          "doc": "",
          "span": 19
        },
        {
          "name": "select_mdl10_body_batches",
          "line": 242,
          "doc": "",
          "span": 36
        },
        {
          "name": "parse_mdl10",
          "line": 278,
          "doc": "",
          "span": 496
        }
      ],
      "deps": [
        "engine/formats"
      ]
    },
    {
      "path": "engine/formats/src/mdl10_anim.cpp",
      "module": "engine/formats",
      "lines": 1010,
      "ext": ".cpp",
      "symbol_count": 27,
      "symbols": [
        {
          "name": "euler_to_quat",
          "line": 14,
          "doc": "",
          "span": 17
        },
        {
          "name": "quat_slerp",
          "line": 31,
          "doc": "",
          "span": 38
        },
        {
          "name": "quat_pos_to_mat34",
          "line": 69,
          "doc": "",
          "span": 20
        },
        {
          "name": "concat_mat34",
          "line": 89,
          "doc": "",
          "span": 16
        },
        {
          "name": "to_math_mat3x4",
          "line": 105,
          "doc": "",
          "span": 6
        },
        {
          "name": "transform_point",
          "line": 111,
          "doc": "",
          "span": 8
        },
        {
          "name": "transform_normal",
          "line": 119,
          "doc": "",
          "span": 9
        },
        {
          "name": "calc_controller_adjustments",
          "line": 128,
          "doc": "Authentic GoldSrc StudioCalcBoneAdj() controller adjustment evaluation.",
          "span": 37
        },
        {
          "name": "apply_bone_controller_deltas",
          "line": 165,
          "doc": "",
          "span": 41
        },
        {
          "name": "sample_blend_bone_pose",
          "line": 206,
          "doc": "",
          "span": 26
        },
        {
          "name": "evaluate_sequence_locals",
          "line": 232,
          "doc": "",
          "span": 114
        },
        {
          "name": "is_upper_body_root_name",
          "line": 346,
          "doc": "",
          "span": 24
        },
        {
          "name": "compute_upper_body_bone_mask",
          "line": 370,
          "doc": "and upper-body action (Spine and all descendants -> 1), matching Valve's StudioSetupBones().",
          "span": 42
        },
        {
          "name": "skin_vertices_yup",
          "line": 412,
          "doc": "",
          "span": 33
        },
        {
          "name": "hitgroup_priority",
          "line": 445,
          "doc": "",
          "span": 16
        },
        {
          "name": "MdlControllerValues::encode_value",
          "line": 461,
          "doc": "",
          "span": 24
        },
        {
          "name": "find_mdl_sequence",
          "line": 485,
          "doc": "",
          "span": 27
        },
        {
          "name": "evaluate_mdl10_layered_pose",
          "line": 512,
          "doc": "",
          "span": 99
        },
        {
          "name": "evaluate_mdl10_pose",
          "line": 611,
          "doc": "",
          "span": 23
        },
        {
          "name": "evaluate_mdl10_merged_pose",
          "line": 634,
          "doc": "",
          "span": 94
        },
        {
          "name": "evaluate_mdl10_attachment_goldsrc",
          "line": 728,
          "doc": "",
          "span": 26
        },
        {
          "name": "evaluate_mdl10_attachment_yup",
          "line": 754,
          "doc": "",
          "span": 14
        },
        {
          "name": "find_mdl10_hand_anchor_yup",
          "line": 768,
          "doc": "",
          "span": 38
        },
        {
          "name": "raycast_mdl10_hitboxes_goldsrc",
          "line": 806,
          "doc": "",
          "span": 143
        },
        {
          "name": "raycast_mdl10_hitboxes_goldsrc",
          "line": 949,
          "doc": "",
          "span": 24
        },
        {
          "name": "hitgroup_damage_multiplier_goldsrc",
          "line": 973,
          "doc": "",
          "span": 15
        },
        {
          "name": "apply_mdl10_viewer_chrome_uvs",
          "line": 988,
          "doc": "",
          "span": 23
        }
      ],
      "deps": [
        "engine/formats"
      ]
    },
    {
      "path": "engine/formats/src/mdl10_internal.hpp",
      "module": "engine/formats",
      "lines": 135,
      "ext": ".hpp",
      "symbol_count": 10,
      "symbols": [
        {
          "name": "table_in_bounds",
          "line": 39,
          "doc": "",
          "span": 10
        },
        {
          "name": "read_le",
          "line": 49,
          "doc": "",
          "span": 6
        },
        {
          "name": "sanitize_f32",
          "line": 55,
          "doc": "",
          "span": 8
        },
        {
          "name": "lerp_vec3",
          "line": 63,
          "doc": "",
          "span": 8
        },
        {
          "name": "goldsrc_to_yup",
          "line": 71,
          "doc": "",
          "span": 4
        },
        {
          "name": "read_fixed_cstr",
          "line": 75,
          "doc": "",
          "span": 9
        },
        {
          "name": "ascii_lower",
          "line": 84,
          "doc": "",
          "span": 7
        },
        {
          "name": "trim_bone_name",
          "line": 91,
          "doc": "",
          "span": 10
        },
        {
          "name": "iequals_ascii",
          "line": 101,
          "doc": "",
          "span": 14
        },
        {
          "name": "icontains_ascii",
          "line": 115,
          "doc": "",
          "span": 21
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats"
      ]
    },
    {
      "path": "engine/formats/src/rt_scene_extract.cpp",
      "module": "engine/formats",
      "lines": 1063,
      "ext": ".cpp",
      "symbol_count": 16,
      "symbols": [
        {
          "name": "to_lower_copy",
          "line": 17,
          "doc": "",
          "span": 9
        },
        {
          "name": "goldsrc_to_yup_vec",
          "line": 26,
          "doc": "",
          "span": 4
        },
        {
          "name": "srgb_channel_to_linear",
          "line": 30,
          "doc": "",
          "span": 8
        },
        {
          "name": "srgb255_to_linear",
          "line": 38,
          "doc": "",
          "span": 8
        },
        {
          "name": "parse_vec3_str",
          "line": 46,
          "doc": "",
          "span": 5
        },
        {
          "name": "parse_light_kv",
          "line": 51,
          "doc": "",
          "span": 22
        },
        {
          "name": "normalize_safe",
          "line": 73,
          "doc": "",
          "span": 9
        },
        {
          "name": "goldsrc_angles_forward",
          "line": 82,
          "doc": "",
          "span": 10
        },
        {
          "name": "contains_any",
          "line": 92,
          "doc": "",
          "span": 9
        },
        {
          "name": "starts_with_any",
          "line": 101,
          "doc": "",
          "span": 11
        },
        {
          "name": "LightsRadTable::parse",
          "line": 112,
          "doc": "",
          "span": 44
        },
        {
          "name": "LightsRadTable::set_entry",
          "line": 156,
          "doc": "",
          "span": 7
        },
        {
          "name": "LightsRadTable::find",
          "line": 163,
          "doc": "",
          "span": 17
        },
        {
          "name": "classify_goldsrc_pbr_material",
          "line": 180,
          "doc": "",
          "span": 337
        },
        {
          "name": "extract_bsp_rt_lighting",
          "line": 517,
          "doc": "",
          "span": 432
        },
        {
          "name": "partition_bsp_rt_geometry",
          "line": 949,
          "doc": "",
          "span": 115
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
      "lines": 339,
      "ext": ".cpp",
      "symbol_count": 5,
      "symbols": [
        {
          "name": "read_le",
          "line": 16,
          "doc": "",
          "span": 6
        },
        {
          "name": "sanitize_spr_f32",
          "line": 22,
          "doc": "",
          "span": 6
        },
        {
          "name": "parse_spr2",
          "line": 28,
          "doc": "",
          "span": 183
        },
        {
          "name": "select_spr2_frame",
          "line": 211,
          "doc": "",
          "span": 39
        },
        {
          "name": "compute_spr2_orientation_axes_yup",
          "line": 250,
          "doc": "",
          "span": 90
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats"
      ]
    },
    {
      "path": "engine/formats/src/test_map_gen.cpp",
      "module": "engine/formats",
      "lines": 840,
      "ext": ".cpp",
      "symbol_count": 23,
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
          "span": 10
        },
        {
          "name": "encode_miptex",
          "line": 36,
          "doc": "Encodes an RGBA8 image into a genuine 256-color paletted GoldSrc miptex_t block.",
          "span": 46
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
          "span": 19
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
          "span": 9
        },
        {
          "name": "add_quad",
          "line": 325,
          "doc": "Adds a convex quad face with baked smooth RGB lightmap and optional GoldSrc dynamic lightstyle (0..11)!",
          "span": 84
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
          "span": 261
        }
      ],
      "deps": [
        "engine/formats"
      ]
    },
    {
      "path": "engine/formats/src/tga.cpp",
      "module": "engine/formats",
      "lines": 178,
      "ext": ".cpp",
      "symbol_count": 3,
      "symbols": [
        {
          "name": "read_u16_le",
          "line": 12,
          "doc": "",
          "span": 5
        },
        {
          "name": "decode_tga",
          "line": 17,
          "doc": "",
          "span": 141
        },
        {
          "name": "arrange_sky_faces",
          "line": 158,
          "doc": "",
          "span": 21
        }
      ],
      "deps": [
        "engine/formats"
      ]
    },
    {
      "path": "engine/formats/src/vgui_resources.cpp",
      "module": "engine/formats",
      "lines": 889,
      "ext": ".cpp",
      "symbol_count": 23,
      "symbols": [
        {
          "name": "vgui_rgb",
          "line": 12,
          "doc": "",
          "span": 9
        },
        {
          "name": "vgui_is_upper",
          "line": 21,
          "doc": "",
          "span": 4
        },
        {
          "name": "vgui_is_lower",
          "line": 25,
          "doc": "",
          "span": 4
        },
        {
          "name": "vgui_is_space",
          "line": 29,
          "doc": "",
          "span": 4
        },
        {
          "name": "vgui_iequals",
          "line": 33,
          "doc": "",
          "span": 12
        },
        {
          "name": "vgui_istarts_with",
          "line": 45,
          "doc": "",
          "span": 7
        },
        {
          "name": "vgui_strip_bom",
          "line": 52,
          "doc": "",
          "span": 10
        },
        {
          "name": "vgui_parse_i32",
          "line": 62,
          "doc": "",
          "span": 15
        },
        {
          "name": "vgui_parse_u32",
          "line": 77,
          "doc": "",
          "span": 15
        },
        {
          "name": "vgui_parse_rgba_tuple",
          "line": 92,
          "doc": "",
          "span": 31
        },
        {
          "name": "vgui_line_next_token",
          "line": 123,
          "doc": "",
          "span": 48
        },
        {
          "name": "vgui_tokenize_kv",
          "line": 171,
          "doc": "",
          "span": 218
        },
        {
          "name": "vgui_skip_kv_block",
          "line": 389,
          "doc": "",
          "span": 16
        },
        {
          "name": "vgui_is_truthy",
          "line": 405,
          "doc": "",
          "span": 4
        },
        {
          "name": "vgui_apply_scheme_color",
          "line": 409,
          "doc": "",
          "span": 49
        },
        {
          "name": "default_vgui_scheme",
          "line": 458,
          "doc": "",
          "span": 35
        },
        {
          "name": "parse_client_scheme_res",
          "line": 493,
          "doc": "",
          "span": 96
        },
        {
          "name": "localize_vgui_token",
          "line": 589,
          "doc": "",
          "span": 56
        },
        {
          "name": "parse_game_menu_res",
          "line": 645,
          "doc": "",
          "span": 77
        },
        {
          "name": "default_game_menu_entries",
          "line": 722,
          "doc": "",
          "span": 25
        },
        {
          "name": "is_game_menu_entry_shown",
          "line": 747,
          "doc": "",
          "span": 6
        },
        {
          "name": "parse_background_layout",
          "line": 753,
          "doc": "",
          "span": 75
        },
        {
          "name": "parse_hud_sprite_defs",
          "line": 828,
          "doc": "",
          "span": 62
        }
      ],
      "deps": [
        "engine/formats"
      ]
    },
    {
      "path": "engine/formats/src/wad3.cpp",
      "module": "engine/formats",
      "lines": 418,
      "ext": ".cpp",
      "symbol_count": 11,
      "symbols": [
        {
          "name": "read_le",
          "line": 19,
          "doc": "",
          "span": 6
        },
        {
          "name": "read_fixed_name",
          "line": 25,
          "doc": "",
          "span": 9
        },
        {
          "name": "decode_goldsrc_miptex_impl",
          "line": 34,
          "doc": "",
          "span": 94
        },
        {
          "name": "to_lower_ascii",
          "line": 128,
          "doc": "",
          "span": 9
        },
        {
          "name": "parse_wad3_directory",
          "line": 137,
          "doc": "",
          "span": 39
        },
        {
          "name": "decode_goldsrc_miptex",
          "line": 176,
          "doc": "",
          "span": 4
        },
        {
          "name": "decode_goldsrc_qpic",
          "line": 180,
          "doc": "",
          "span": 51
        },
        {
          "name": "decode_goldsrc_qfont",
          "line": 231,
          "doc": "",
          "span": 76
        },
        {
          "name": "decode_wad3_textures",
          "line": 307,
          "doc": "",
          "span": 39
        },
        {
          "name": "decode_wad3_decal_textures",
          "line": 346,
          "doc": "",
          "span": 37
        },
        {
          "name": "decode_wad3_fonts",
          "line": 383,
          "doc": "",
          "span": 36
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
      "lines": 324,
      "ext": ".hpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "stun_reflexive_address",
          "line": 101,
          "doc": "",
          "span": 224
        }
      ],
      "deps": [
        "engine/core",
        "engine/net",
        "engine/physics"
      ]
    },
    {
      "path": "engine/net/include/gsr/net/invite_code.hpp",
      "module": "engine/net",
      "lines": 188,
      "ext": ".hpp",
      "symbol_count": 10,
      "symbols": [
        {
          "name": "parity_bit",
          "line": 20,
          "doc": "",
          "span": 11
        },
        {
          "name": "decode_char",
          "line": 31,
          "doc": "",
          "span": 13
        },
        {
          "name": "encode",
          "line": 44,
          "doc": "",
          "span": 25
        },
        {
          "name": "decode",
          "line": 69,
          "doc": "",
          "span": 56
        },
        {
          "name": "encode_invite_code",
          "line": 125,
          "doc": "",
          "span": 4
        },
        {
          "name": "decode_invite_code",
          "line": 129,
          "doc": "",
          "span": 4
        },
        {
          "name": "parse_invite_link",
          "line": 133,
          "doc": "",
          "span": 20
        },
        {
          "name": "format_invite_link",
          "line": 153,
          "doc": "",
          "span": 4
        },
        {
          "name": "derive_invite_token",
          "line": 157,
          "doc": "",
          "span": 17
        },
        {
          "name": "generate_ephemeral_room_secret",
          "line": 174,
          "doc": "",
          "span": 15
        }
      ],
      "deps": [
        "engine/core",
        "engine/net"
      ]
    },
    {
      "path": "engine/net/include/gsr/net/net_weapons.hpp",
      "module": "engine/net",
      "lines": 203,
      "ext": ".hpp",
      "symbol_count": 9,
      "symbols": [
        {
          "name": "ascii_ieq",
          "line": 81,
          "doc": "",
          "span": 13
        },
        {
          "name": "net_weapon_meta",
          "line": 94,
          "doc": "",
          "span": 5
        },
        {
          "name": "is_cs16_net_weapon",
          "line": 99,
          "doc": "",
          "span": 4
        },
        {
          "name": "net_weapon_id_from_classname",
          "line": 103,
          "doc": "",
          "span": 25
        },
        {
          "name": "net_weapon_classname",
          "line": 128,
          "doc": "",
          "span": 4
        },
        {
          "name": "net_weapon_display_name",
          "line": 132,
          "doc": "",
          "span": 4
        },
        {
          "name": "net_weapon_fire_sound",
          "line": 136,
          "doc": "",
          "span": 9
        },
        {
          "name": "crc32_ieee",
          "line": 145,
          "doc": "Standard IEEE 802.3 CRC32 (poly 0xEDB88320) for .bsp integrity verification across FastDL and UDP map transfer.",
          "span": 22
        },
        {
          "name": "sanitize_download_map_basename",
          "line": 167,
          "doc": "Rejects '..', '/', '\\', ':', control chars, or non-[a-zA-Z0-9_-] basenames; returns \"<lower_base>.bsp\" or empty.",
          "span": 37
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/net/include/gsr/net/netchan.hpp",
      "module": "engine/net",
      "lines": 114,
      "ext": ".hpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "set_relay_tunnel",
          "line": 40,
          "doc": "",
          "span": 75
        }
      ],
      "deps": [
        "engine/core",
        "engine/net"
      ]
    },
    {
      "path": "engine/net/include/gsr/net/protocol.hpp",
      "module": "engine/net",
      "lines": 386,
      "ext": ".hpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "format_hud_chat_line",
          "line": 285,
          "doc": "",
          "span": 102
        }
      ],
      "deps": [
        "engine/core",
        "engine/net",
        "engine/world"
      ]
    },
    {
      "path": "engine/net/include/gsr/net/relay_server.hpp",
      "module": "engine/net",
      "lines": 77,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core",
        "engine/net"
      ]
    },
    {
      "path": "engine/net/include/gsr/net/server.hpp",
      "module": "engine/net",
      "lines": 392,
      "ext": ".hpp",
      "symbol_count": 5,
      "symbols": [
        {
          "name": "set_map_rules",
          "line": 102,
          "doc": "",
          "span": 23
        },
        {
          "name": "stun_reflexive_address",
          "line": 125,
          "doc": "",
          "span": 13
        },
        {
          "name": "set_world_entity_states",
          "line": 138,
          "doc": "",
          "span": 3
        },
        {
          "name": "set_npc_states",
          "line": 141,
          "doc": "",
          "span": 5
        },
        {
          "name": "take_bot_hit_events",
          "line": 146,
          "doc": "",
          "span": 247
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
      "lines": 89,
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
      "lines": 72,
      "ext": ".hpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "operator",
          "line": 31,
          "doc": "",
          "span": 42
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
      "lines": 1344,
      "ext": ".cpp",
      "symbol_count": 44,
      "symbols": [
        {
          "name": "lerp_angle",
          "line": 20,
          "doc": "",
          "span": 6
        },
        {
          "name": "is_safe_map_name",
          "line": 26,
          "doc": "",
          "span": 4
        },
        {
          "name": "hermite_vec3",
          "line": 30,
          "doc": "",
          "span": 16
        },
        {
          "name": "NetClient::NetClient",
          "line": 46,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::connect",
          "line": 52,
          "doc": "",
          "span": 88
        },
        {
          "name": "NetClient::disconnect",
          "line": 140,
          "doc": "",
          "span": 23
        },
        {
          "name": "NetClient::set_interp_delay",
          "line": 163,
          "doc": "",
          "span": 5
        },
        {
          "name": "NetClient::send_challenge_request",
          "line": 168,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetClient::send_connect_handshake",
          "line": 176,
          "doc": "",
          "span": 13
        },
        {
          "name": "NetClient::send_chat",
          "line": 189,
          "doc": "",
          "span": 9
        },
        {
          "name": "NetClient::send_team_select",
          "line": 198,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetClient::send_spectate",
          "line": 206,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetClient::send_buy_request",
          "line": 214,
          "doc": "",
          "span": 9
        },
        {
          "name": "NetClient::send_rcon",
          "line": 223,
          "doc": "",
          "span": 10
        },
        {
          "name": "NetClient::send_voice_pcm",
          "line": 233,
          "doc": "",
          "span": 21
        },
        {
          "name": "NetClient::tick",
          "line": 254,
          "doc": "",
          "span": 9
        },
        {
          "name": "NetClient::send_user_cmd",
          "line": 263,
          "doc": "",
          "span": 61
        },
        {
          "name": "NetClient::handle_oob",
          "line": 324,
          "doc": "",
          "span": 83
        },
        {
          "name": "NetClient::handle_payload",
          "line": 407,
          "doc": "",
          "span": 392
        },
        {
          "name": "NetClient::update_bandwidth_stats",
          "line": 799,
          "doc": "",
          "span": 23
        },
        {
          "name": "NetClient::net_graph_stats",
          "line": 822,
          "doc": "",
          "span": 12
        },
        {
          "name": "NetClient::poll",
          "line": 834,
          "doc": "",
          "span": 68
        },
        {
          "name": "NetClient::reconcile_local_player",
          "line": 902,
          "doc": "",
          "span": 86
        },
        {
          "name": "NetClient::sample_reconcile_offset_goldsrc",
          "line": 988,
          "doc": "",
          "span": 16
        },
        {
          "name": "NetClient::sample_remote_players",
          "line": 1004,
          "doc": "",
          "span": 116
        },
        {
          "name": "NetClient::active_players",
          "line": 1120,
          "doc": "",
          "span": 16
        },
        {
          "name": "NetClient::local_player_state",
          "line": 1136,
          "doc": "",
          "span": 5
        },
        {
          "name": "NetClient::take_chat_events",
          "line": 1141,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::take_kill_events",
          "line": 1147,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::take_weapon_fire_events",
          "line": 1153,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::take_world_entity_states",
          "line": 1159,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetClient::take_map_change_event",
          "line": 1167,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::take_hit_confirm_events",
          "line": 1173,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::take_projectile_events",
          "line": 1179,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::take_npc_states",
          "line": 1185,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetClient::take_loadout_sync",
          "line": 1193,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::take_pickup_events",
          "line": 1199,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::take_rcon_replies",
          "line": 1205,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::consume_voice_packets",
          "line": 1211,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::active_voice_speakers",
          "line": 1217,
          "doc": "",
          "span": 18
        },
        {
          "name": "LanScanner::start_scan",
          "line": 1235,
          "doc": "=============================================================================",
          "span": 17
        },
        {
          "name": "LanScanner::query_a2s_info",
          "line": 1252,
          "doc": "",
          "span": 13
        },
        {
          "name": "LanScanner::poll",
          "line": 1265,
          "doc": "",
          "span": 74
        },
        {
          "name": "LanScanner::stop",
          "line": 1339,
          "doc": "",
          "span": 6
        }
      ],
      "deps": [
        "engine/core",
        "engine/net"
      ]
    },
    {
      "path": "engine/net/src/client_transfer_relay.cpp",
      "module": "engine/net",
      "lines": 494,
      "ext": ".cpp",
      "symbol_count": 16,
      "symbols": [
        {
          "name": "NetClient::send_spray",
          "line": 33,
          "doc": "",
          "span": 11
        },
        {
          "name": "NetClient::take_spray_events",
          "line": 44,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetClient::configure_relay",
          "line": 50,
          "doc": "",
          "span": 5
        },
        {
          "name": "NetClient::send_raw_to_server",
          "line": 55,
          "doc": "",
          "span": 4
        },
        {
          "name": "NetClient::send_stun_and_hole_punch",
          "line": 59,
          "doc": "",
          "span": 18
        },
        {
          "name": "NetClient::unwrap_relay_datagram",
          "line": 77,
          "doc": "",
          "span": 53
        },
        {
          "name": "NetClient::begin_inband_map_download",
          "line": 130,
          "doc": "",
          "span": 28
        },
        {
          "name": "NetClient::cancel_map_download",
          "line": 158,
          "doc": "",
          "span": 11
        },
        {
          "name": "NetClient::pump_map_download_requests",
          "line": 169,
          "doc": "",
          "span": 28
        },
        {
          "name": "NetClient::handle_map_chunk_data",
          "line": 197,
          "doc": "",
          "span": 55
        },
        {
          "name": "NetClient::take_completed_map_download",
          "line": 252,
          "doc": "",
          "span": 10
        },
        {
          "name": "fetch_fastdl_map_http",
          "line": 262,
          "doc": "",
          "span": 206
        },
        {
          "name": "FastDlTask::FastDlTask",
          "line": 468,
          "doc": "",
          "span": 11
        },
        {
          "name": "FastDlTask::~FastDlTask",
          "line": 479,
          "doc": "",
          "span": 4
        },
        {
          "name": "FastDlTask::finished",
          "line": 483,
          "doc": "",
          "span": 4
        },
        {
          "name": "FastDlTask::take_result",
          "line": 487,
          "doc": "",
          "span": 8
        }
      ],
      "deps": [
        "engine/core",
        "engine/net"
      ]
    },
    {
      "path": "engine/net/src/netchan.cpp",
      "module": "engine/net",
      "lines": 412,
      "ext": ".cpp",
      "symbol_count": 12,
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
          "span": 4
        },
        {
          "name": "loss_bucket_for_time",
          "line": 30,
          "doc": "",
          "span": 7
        },
        {
          "name": "send_via_optional_relay",
          "line": 37,
          "doc": "",
          "span": 26
        },
        {
          "name": "NetChannel::reset",
          "line": 63,
          "doc": "",
          "span": 30
        },
        {
          "name": "NetChannel::record_loss_sample",
          "line": 93,
          "doc": "",
          "span": 14
        },
        {
          "name": "NetChannel::rolling_loss_pct",
          "line": 107,
          "doc": "",
          "span": 21
        },
        {
          "name": "NetChannel::queue_reliable",
          "line": 128,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetChannel::queue_unreliable",
          "line": 134,
          "doc": "",
          "span": 7
        },
        {
          "name": "NetChannel::transmit",
          "line": 141,
          "doc": "",
          "span": 77
        },
        {
          "name": "NetChannel::process_packet",
          "line": 218,
          "doc": "",
          "span": 195
        }
      ],
      "deps": [
        "engine/net"
      ]
    },
    {
      "path": "engine/net/src/relay_server.cpp",
      "module": "engine/net",
      "lines": 219,
      "ext": ".cpp",
      "symbol_count": 10,
      "symbols": [
        {
          "name": "is_valid_legacy_master_query",
          "line": 17,
          "doc": "",
          "span": 7
        },
        {
          "name": "write_header",
          "line": 24,
          "doc": "",
          "span": 7
        },
        {
          "name": "RelayServer::rate_for",
          "line": 31,
          "doc": "",
          "span": 16
        },
        {
          "name": "RelayServer::prune",
          "line": 47,
          "doc": "",
          "span": 8
        },
        {
          "name": "RelayServer::handle_packet",
          "line": 55,
          "doc": "",
          "span": 68
        },
        {
          "name": "RelayServer::handle_legacy_master_query",
          "line": 123,
          "doc": "",
          "span": 24
        },
        {
          "name": "RelayServer::handle_heartbeat",
          "line": 147,
          "doc": "",
          "span": 13
        },
        {
          "name": "RelayServer::handle_master_query",
          "line": 160,
          "doc": "",
          "span": 17
        },
        {
          "name": "RelayServer::handle_hole_punch",
          "line": 177,
          "doc": "",
          "span": 13
        },
        {
          "name": "RelayServer::handle_forward",
          "line": 190,
          "doc": "",
          "span": 30
        }
      ],
      "deps": [
        "engine/net"
      ]
    },
    {
      "path": "engine/net/src/server.cpp",
      "module": "engine/net",
      "lines": 1246,
      "ext": ".cpp",
      "symbol_count": 43,
      "symbols": [
        {
          "name": "parse_mapcycle_text",
          "line": 5,
          "doc": "",
          "span": 25
        },
        {
          "name": "NetServer::NetServer",
          "line": 30,
          "doc": "",
          "span": 7
        },
        {
          "name": "NetServer::send_raw_to",
          "line": 37,
          "doc": "",
          "span": 5
        },
        {
          "name": "NetServer::start",
          "line": 42,
          "doc": "",
          "span": 65
        },
        {
          "name": "NetServer::stop",
          "line": 107,
          "doc": "",
          "span": 19
        },
        {
          "name": "NetServer::set_map_cycle",
          "line": 126,
          "doc": "",
          "span": 21
        },
        {
          "name": "NetServer::next_map_name",
          "line": 147,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetServer::format_timeleft_str",
          "line": 155,
          "doc": "",
          "span": 12
        },
        {
          "name": "NetServer::set_game_dir",
          "line": 167,
          "doc": "",
          "span": 7
        },
        {
          "name": "NetServer::set_bot_states",
          "line": 174,
          "doc": "",
          "span": 20
        },
        {
          "name": "NetServer::set_map_info",
          "line": 194,
          "doc": "",
          "span": 19
        },
        {
          "name": "NetServer::set_move_params",
          "line": 213,
          "doc": "",
          "span": 9
        },
        {
          "name": "NetServer::apply_external_damage",
          "line": 222,
          "doc": "",
          "span": 23
        },
        {
          "name": "NetServer::set_spawn_points",
          "line": 245,
          "doc": "",
          "span": 4
        },
        {
          "name": "NetServer::connected_player_count",
          "line": 249,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetServer::pick_balanced_team",
          "line": 257,
          "doc": "",
          "span": 14
        },
        {
          "name": "NetServer::is_ip_banned",
          "line": 271,
          "doc": "",
          "span": 4
        },
        {
          "name": "NetServer::issue_challenge",
          "line": 275,
          "doc": "",
          "span": 26
        },
        {
          "name": "NetServer::verify_challenge",
          "line": 301,
          "doc": "",
          "span": 12
        },
        {
          "name": "NetServer::spawn_player",
          "line": 313,
          "doc": "",
          "span": 103
        },
        {
          "name": "NetServer::send_reliable_to_all",
          "line": 416,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetServer::broadcast_chat",
          "line": 424,
          "doc": "",
          "span": 23
        },
        {
          "name": "NetServer::send_match_state_to",
          "line": 447,
          "doc": "",
          "span": 14
        },
        {
          "name": "NetServer::broadcast_match_state",
          "line": 461,
          "doc": "",
          "span": 14
        },
        {
          "name": "NetServer::set_allow_sprint",
          "line": 475,
          "doc": "",
          "span": 16
        },
        {
          "name": "NetServer::kick_player",
          "line": 491,
          "doc": "",
          "span": 27
        },
        {
          "name": "NetServer::ban_ip",
          "line": 518,
          "doc": "",
          "span": 12
        },
        {
          "name": "NetServer::unban_ip",
          "line": 530,
          "doc": "",
          "span": 7
        },
        {
          "name": "NetServer::unban_all",
          "line": 537,
          "doc": "",
          "span": 4
        },
        {
          "name": "NetServer::status_report",
          "line": 541,
          "doc": "",
          "span": 23
        },
        {
          "name": "NetServer::restart_match",
          "line": 564,
          "doc": "",
          "span": 27
        },
        {
          "name": "NetServer::trigger_map_change",
          "line": 591,
          "doc": "",
          "span": 43
        },
        {
          "name": "NetServer::take_pending_map_change",
          "line": 634,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetServer::take_pending_rcon_engine_commands",
          "line": 640,
          "doc": "",
          "span": 6
        },
        {
          "name": "NetServer::evaluate_rtv_threshold",
          "line": 646,
          "doc": "",
          "span": 20
        },
        {
          "name": "NetServer::handle_chat_command",
          "line": 666,
          "doc": "",
          "span": 65
        },
        {
          "name": "NetServer::execute_rcon_command",
          "line": 731,
          "doc": "",
          "span": 155
        },
        {
          "name": "NetServer::auth_locked",
          "line": 886,
          "doc": "",
          "span": 1
        },
        {
          "name": "std::any_of",
          "line": 887,
          "doc": "",
          "span": 5
        },
        {
          "name": "NetServer::record_auth_failure",
          "line": 892,
          "doc": "",
          "span": 21
        },
        {
          "name": "NetServer::clear_auth_failures",
          "line": 913,
          "doc": "",
          "span": 4
        },
        {
          "name": "NetServer::handle_rcon_packet",
          "line": 917,
          "doc": "",
          "span": 37
        },
        {
          "name": "NetServer::handle_oob_packet",
          "line": 954,
          "doc": "",
          "span": 293
        }
      ],
      "deps": []
    },
    {
      "path": "engine/net/src/server_cs_rules.cpp",
      "module": "engine/net",
      "lines": 495,
      "ext": ".cpp",
      "symbol_count": 12,
      "symbols": [
        {
          "name": "NetServer::init_cs_round_director",
          "line": 7,
          "doc": "",
          "span": 19
        },
        {
          "name": "NetServer::is_client_in_buy_zone",
          "line": 26,
          "doc": "",
          "span": 24
        },
        {
          "name": "NetServer::send_loadout_sync",
          "line": 50,
          "doc": "",
          "span": 59
        },
        {
          "name": "NetServer::send_cs_round_state_to",
          "line": 109,
          "doc": "",
          "span": 15
        },
        {
          "name": "NetServer::broadcast_cs_round_state",
          "line": 124,
          "doc": "",
          "span": 9
        },
        {
          "name": "NetServer::start_new_cs_round",
          "line": 133,
          "doc": "",
          "span": 66
        },
        {
          "name": "NetServer::report_bomb_planted",
          "line": 199,
          "doc": "",
          "span": 10
        },
        {
          "name": "NetServer::report_bomb_exploded",
          "line": 209,
          "doc": "",
          "span": 4
        },
        {
          "name": "NetServer::report_round_won",
          "line": 213,
          "doc": "",
          "span": 4
        },
        {
          "name": "NetServer::end_cs_round",
          "line": 217,
          "doc": "",
          "span": 43
        },
        {
          "name": "NetServer::handle_buy_request",
          "line": 260,
          "doc": "",
          "span": 82
        },
        {
          "name": "NetServer::step_cs_round_director",
          "line": 342,
          "doc": "",
          "span": 154
        }
      ],
      "deps": []
    },
    {
      "path": "engine/net/src/server_gameplay.cpp",
      "module": "engine/net",
      "lines": 1189,
      "ext": ".cpp",
      "symbol_count": 15,
      "symbols": [
        {
          "name": "NetServer::lerp_history_ring",
          "line": 5,
          "doc": "",
          "span": 56
        },
        {
          "name": "NetServer::sample_lag_comp_origin",
          "line": 61,
          "doc": "",
          "span": 5
        },
        {
          "name": "NetServer::sample_bot_lag_comp_origin",
          "line": 66,
          "doc": "",
          "span": 17
        },
        {
          "name": "NetServer::send_hit_confirm",
          "line": 83,
          "doc": "",
          "span": 12
        },
        {
          "name": "NetServer::apply_damage",
          "line": 95,
          "doc": "",
          "span": 117
        },
        {
          "name": "NetServer::resolve_hitscan",
          "line": 212,
          "doc": "",
          "span": 194
        },
        {
          "name": "NetServer::resolve_cs_fire",
          "line": 406,
          "doc": "",
          "span": 31
        },
        {
          "name": "NetServer::handle_client_payload",
          "line": 437,
          "doc": "",
          "span": 310
        },
        {
          "name": "NetServer::process_incoming",
          "line": 747,
          "doc": "",
          "span": 89
        },
        {
          "name": "NetServer::build_player_state",
          "line": 836,
          "doc": "",
          "span": 35
        },
        {
          "name": "NetServer::broadcast_snapshots",
          "line": 871,
          "doc": "",
          "span": 153
        },
        {
          "name": "NetServer::check_match_rules",
          "line": 1024,
          "doc": "",
          "span": 86
        },
        {
          "name": "NetServer::register_invite_token",
          "line": 1110,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetServer::validate_invite_token",
          "line": 1118,
          "doc": "",
          "span": 7
        },
        {
          "name": "NetServer::tick",
          "line": 1125,
          "doc": "",
          "span": 65
        }
      ],
      "deps": []
    },
    {
      "path": "engine/net/src/server_internal.hpp",
      "module": "engine/net",
      "lines": 305,
      "ext": ".hpp",
      "symbol_count": 12,
      "symbols": [
        {
          "name": "lerp_angle_rad",
          "line": 47,
          "doc": "",
          "span": 6
        },
        {
          "name": "ray_intersects_aabb",
          "line": 53,
          "doc": "",
          "span": 30
        },
        {
          "name": "trace_player_hitgroups_goldsrc",
          "line": 83,
          "doc": "Left/Right Legs, and Tactical Shield (strictly gated behind `allow_shield`).",
          "span": 106
        },
        {
          "name": "hitgroup_damage_multiplier",
          "line": 189,
          "doc": "",
          "span": 14
        },
        {
          "name": "player_state_differs",
          "line": 203,
          "doc": "",
          "span": 19
        },
        {
          "name": "trim_sv",
          "line": 222,
          "doc": "",
          "span": 6
        },
        {
          "name": "iequals",
          "line": 228,
          "doc": "",
          "span": 11
        },
        {
          "name": "team_name_str",
          "line": 239,
          "doc": "",
          "span": 10
        },
        {
          "name": "csprng_u32",
          "line": 249,
          "doc": "",
          "span": 19
        },
        {
          "name": "constant_time_equals",
          "line": 268,
          "doc": "",
          "span": 11
        },
        {
          "name": "is_valid_map_name",
          "line": 279,
          "doc": "",
          "span": 15
        },
        {
          "name": "game_mode_str",
          "line": 294,
          "doc": "",
          "span": 12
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
      "lines": 502,
      "ext": ".cpp",
      "symbol_count": 24,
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
          "span": 11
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
          "span": 24
        },
        {
          "name": "MasterServerClient::start_internet_query",
          "line": 271,
          "doc": "=============================================================================",
          "span": 42
        },
        {
          "name": "MasterServerClient::start_direct_probe",
          "line": 313,
          "doc": "",
          "span": 16
        },
        {
          "name": "MasterServerClient::enqueue_probe",
          "line": 329,
          "doc": "",
          "span": 10
        },
        {
          "name": "MasterServerClient::send_a2s_probe",
          "line": 339,
          "doc": "",
          "span": 9
        },
        {
          "name": "MasterServerClient::parse_goldsrc_master_reply",
          "line": 348,
          "doc": "",
          "span": 24
        },
        {
          "name": "MasterServerClient::parse_gsr_relay_master_reply",
          "line": 372,
          "doc": "",
          "span": 21
        },
        {
          "name": "MasterServerClient::poll",
          "line": 393,
          "doc": "",
          "span": 102
        },
        {
          "name": "MasterServerClient::stop",
          "line": 495,
          "doc": "",
          "span": 8
        }
      ],
      "deps": [
        "engine/net"
      ]
    },
    {
      "path": "engine/net/src/server_projectiles.cpp",
      "module": "engine/net",
      "lines": 431,
      "ext": ".cpp",
      "symbol_count": 11,
      "symbols": [
        {
          "name": "NetServer::set_map_binary",
          "line": 7,
          "doc": "",
          "span": 10
        },
        {
          "name": "NetServer::set_map_pickups",
          "line": 17,
          "doc": "",
          "span": 12
        },
        {
          "name": "NetServer::set_bombsite_centers",
          "line": 29,
          "doc": "",
          "span": 4
        },
        {
          "name": "NetServer::handle_map_chunk_request",
          "line": 33,
          "doc": "",
          "span": 28
        },
        {
          "name": "NetServer::spawn_server_projectile",
          "line": 61,
          "doc": "",
          "span": 76
        },
        {
          "name": "NetServer::send_projectile",
          "line": 137,
          "doc": "Tells everybody that something flies from here, or that it ended here. A tripmine does not fly: it says which way its wall looks.",
          "span": 16
        },
        {
          "name": "NetServer::laser_dot_of",
          "line": 153,
          "doc": "",
          "span": 11
        },
        {
          "name": "NetServer::detonate_client_satchels",
          "line": 164,
          "doc": "",
          "span": 8
        },
        {
          "name": "NetServer::step_server_projectiles",
          "line": 172,
          "doc": "",
          "span": 162
        },
        {
          "name": "NetServer::send_all_pickup_states_to",
          "line": 334,
          "doc": "",
          "span": 13
        },
        {
          "name": "NetServer::step_server_pickups",
          "line": 347,
          "doc": "",
          "span": 85
        }
      ],
      "deps": []
    },
    {
      "path": "engine/net/src/udp_socket.cpp",
      "module": "engine/net",
      "lines": 375,
      "ext": ".cpp",
      "symbol_count": 20,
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
          "span": 47
        },
        {
          "name": "UdpSocket::UdpSocket",
          "line": 142,
          "doc": "",
          "span": 4
        },
        {
          "name": "UdpSocket::~UdpSocket",
          "line": 146,
          "doc": "",
          "span": 5
        },
        {
          "name": "UdpSocket::UdpSocket",
          "line": 151,
          "doc": "",
          "span": 19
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
          "span": 4
        },
        {
          "name": "UdpSocket::bind_loopback",
          "line": 191,
          "doc": "",
          "span": 4
        },
        {
          "name": "UdpSocket::bind_internal",
          "line": 195,
          "doc": "",
          "span": 68
        },
        {
          "name": "UdpSocket::open_ephemeral",
          "line": 263,
          "doc": "",
          "span": 4
        },
        {
          "name": "UdpSocket::send_to",
          "line": 267,
          "doc": "",
          "span": 24
        },
        {
          "name": "UdpSocket::try_recv_from",
          "line": 291,
          "doc": "",
          "span": 46
        },
        {
          "name": "UdpSocket::recv_from",
          "line": 337,
          "doc": "",
          "span": 4
        },
        {
          "name": "detect_local_ipv4",
          "line": 341,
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
      "lines": 170,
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
      "lines": 278,
      "ext": ".hpp",
      "symbol_count": 11,
      "symbols": [
        {
          "name": "add_velocity_goldsrc",
          "line": 91,
          "doc": "",
          "span": 5
        },
        {
          "name": "apply_trigger_push_goldsrc",
          "line": 96,
          "doc": "",
          "span": 26
        },
        {
          "name": "restore_state_goldsrc",
          "line": 122,
          "doc": "",
          "span": 29
        },
        {
          "name": "set_base_velocity_goldsrc",
          "line": 151,
          "doc": "",
          "span": 14
        },
        {
          "name": "set_gravity_scale",
          "line": 165,
          "doc": "",
          "span": 4
        },
        {
          "name": "set_friction_scale",
          "line": 169,
          "doc": "",
          "span": 27
        },
        {
          "name": "compute_goldsrc_fall_damage",
          "line": 196,
          "doc": "0 below 580 ups, linear up to 100 HP at 1024 ups (`PLAYER_MAX_SAFE_FALL_SPEED`..`PLAYER_FATAL_FALL_SPEED`).",
          "span": 31
        },
        {
          "name": "effective_gravity",
          "line": 227,
          "doc": "",
          "span": 3
        },
        {
          "name": "effective_friction",
          "line": 230,
          "doc": "",
          "span": 3
        },
        {
          "name": "effective_accelerate",
          "line": 233,
          "doc": "",
          "span": 3
        },
        {
          "name": "effective_air_accelerate",
          "line": 236,
          "doc": "",
          "span": 43
        }
      ],
      "deps": [
        "engine/core",
        "engine/physics"
      ]
    },
    {
      "path": "engine/physics/include/gsr/physics/sv_physics.hpp",
      "module": "engine/physics",
      "lines": 96,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core",
        "engine/physics"
      ]
    },
    {
      "path": "engine/physics/src/bsp_collision.cpp",
      "module": "engine/physics",
      "lines": 1120,
      "ext": ".cpp",
      "symbol_count": 31,
      "symbols": [
        {
          "name": "read_le",
          "line": 28,
          "doc": "",
          "span": 6
        },
        {
          "name": "is_finite_vec3",
          "line": 34,
          "doc": "",
          "span": 4
        },
        {
          "name": "plane_distance",
          "line": 38,
          "doc": "",
          "span": 9
        },
        {
          "name": "hull_half_extents",
          "line": 47,
          "doc": "",
          "span": 16
        },
        {
          "name": "SolidSpace",
          "line": 63,
          "doc": "",
          "span": 8
        },
        {
          "name": "to_local",
          "line": 71,
          "doc": "",
          "span": 4
        },
        {
          "name": "to_world",
          "line": 75,
          "doc": "",
          "span": 6
        },
        {
          "name": "turn",
          "line": 81,
          "doc": "",
          "span": 14
        },
        {
          "name": "point_in_aabb",
          "line": 95,
          "doc": "",
          "span": 6
        },
        {
          "name": "aabb_overlaps",
          "line": 101,
          "doc": "",
          "span": 6
        },
        {
          "name": "point_in_convex_polygon_3d",
          "line": 107,
          "doc": "",
          "span": 41
        },
        {
          "name": "BspCollisionWorld::clear",
          "line": 148,
          "doc": "",
          "span": 15
        },
        {
          "name": "BspCollisionWorld::set_dynamic_solids",
          "line": 163,
          "doc": "",
          "span": 4
        },
        {
          "name": "BspCollisionWorld::set_water_volumes",
          "line": 167,
          "doc": "",
          "span": 4
        },
        {
          "name": "BspCollisionWorld::set_ladder_volumes",
          "line": 171,
          "doc": "",
          "span": 4
        },
        {
          "name": "BspCollisionWorld::load_from_bsp30",
          "line": 175,
          "doc": "",
          "span": 222
        },
        {
          "name": "BspCollisionWorld::hull_point_contents",
          "line": 397,
          "doc": "",
          "span": 23
        },
        {
          "name": "BspCollisionWorld::point_contents",
          "line": 420,
          "doc": "",
          "span": 60
        },
        {
          "name": "BspCollisionWorld::water_contents_at",
          "line": 480,
          "doc": "",
          "span": 26
        },
        {
          "name": "BspCollisionWorld::is_in_water",
          "line": 506,
          "doc": "",
          "span": 4
        },
        {
          "name": "BspCollisionWorld::is_touching_ladder",
          "line": 510,
          "doc": "",
          "span": 5
        },
        {
          "name": "BspCollisionWorld::find_ladder_normal",
          "line": 515,
          "doc": "",
          "span": 33
        },
        {
          "name": "BspCollisionWorld::recursive_hull_check",
          "line": 548,
          "doc": "",
          "span": 129
        },
        {
          "name": "BspCollisionWorld::hull_inside_solid",
          "line": 677,
          "doc": "",
          "span": 10
        },
        {
          "name": "BspCollisionWorld::hull_touches_solid",
          "line": 687,
          "doc": "",
          "span": 6
        },
        {
          "name": "BspCollisionWorld::trace_dynamic_solids",
          "line": 693,
          "doc": "",
          "span": 180
        },
        {
          "name": "BspCollisionWorld::trace_hull",
          "line": 873,
          "doc": "",
          "span": 4
        },
        {
          "name": "BspCollisionWorld::trace_hull_ignoring",
          "line": 877,
          "doc": "",
          "span": 49
        },
        {
          "name": "BspCollisionWorld::raycast_model_faces",
          "line": 926,
          "doc": "",
          "span": 75
        },
        {
          "name": "BspCollisionWorld::trace_texture",
          "line": 1001,
          "doc": "",
          "span": 51
        },
        {
          "name": "BspCollisionWorld::trace_wall_exit_goldsrc",
          "line": 1052,
          "doc": "",
          "span": 69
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
      "lines": 1008,
      "ext": ".cpp",
      "symbol_count": 29,
      "symbols": [
        {
          "name": "clip_velocity",
          "line": 38,
          "doc": "",
          "span": 14
        },
        {
          "name": "view_direction",
          "line": 52,
          "doc": "Where the player looks, in GoldSrc coordinates.",
          "span": 7
        },
        {
          "name": "PlayerMove::spawn_at_yup",
          "line": 59,
          "doc": "",
          "span": 29
        },
        {
          "name": "PlayerMove::teleport_to_yup",
          "line": 88,
          "doc": "",
          "span": 5
        },
        {
          "name": "PlayerMove::teleport_to_goldsrc",
          "line": 93,
          "doc": "",
          "span": 18
        },
        {
          "name": "PlayerMove::translate_goldsrc",
          "line": 111,
          "doc": "",
          "span": 9
        },
        {
          "name": "PlayerMove::eye_position_yup",
          "line": 120,
          "doc": "",
          "span": 12
        },
        {
          "name": "PlayerMove::horizontal_speed_ups",
          "line": 132,
          "doc": "",
          "span": 4
        },
        {
          "name": "PlayerMove::step_noclip",
          "line": 136,
          "doc": "",
          "span": 23
        },
        {
          "name": "PlayerMove::apply_friction",
          "line": 159,
          "doc": "",
          "span": 18
        },
        {
          "name": "PlayerMove::accelerate",
          "line": 177,
          "doc": "",
          "span": 13
        },
        {
          "name": "PlayerMove::air_accelerate",
          "line": 190,
          "doc": "",
          "span": 14
        },
        {
          "name": "PlayerMove::categorize_position",
          "line": 204,
          "doc": "",
          "span": 35
        },
        {
          "name": "PlayerMove::step_duck",
          "line": 239,
          "doc": "",
          "span": 86
        },
        {
          "name": "PlayerMove::fly_move",
          "line": 325,
          "doc": "",
          "span": 103
        },
        {
          "name": "PlayerMove::step_slide_move",
          "line": 428,
          "doc": "",
          "span": 55
        },
        {
          "name": "PlayerMove::ladder_normal",
          "line": 483,
          "doc": "",
          "span": 6
        },
        {
          "name": "PlayerMove::step_ladder_move",
          "line": 489,
          "doc": "",
          "span": 36
        },
        {
          "name": "PlayerMove::start_water_exit",
          "line": 525,
          "doc": "A player who swims at the surface towards a wall climbs out, if there is room above its edge. No jump key is needed.",
          "span": 22
        },
        {
          "name": "PlayerMove::step_water_exit",
          "line": 547,
          "doc": "",
          "span": 9
        },
        {
          "name": "PlayerMove::step_water_move",
          "line": 556,
          "doc": "",
          "span": 54
        },
        {
          "name": "PlayerMove::ride",
          "line": 610,
          "doc": "",
          "span": 6
        },
        {
          "name": "PlayerMove::leave_ride",
          "line": 616,
          "doc": "",
          "span": 11
        },
        {
          "name": "PlayerMove::take_base_velocity",
          "line": 627,
          "doc": "away again after a wall has stopped the player.",
          "span": 6
        },
        {
          "name": "PlayerMove::check_jump",
          "line": 633,
          "doc": "",
          "span": 43
        },
        {
          "name": "PlayerMove::enter_zones",
          "line": 676,
          "doc": "Who leaves a zone keeps the speed that it gave them. Upwards it was the player's own speed all the time.",
          "span": 13
        },
        {
          "name": "PlayerMove::step",
          "line": 689,
          "doc": "",
          "span": 62
        },
        {
          "name": "PlayerMove::step_fixed",
          "line": 751,
          "doc": "",
          "span": 221
        },
        {
          "name": "PlayerMove::resolve_moving_solid_push",
          "line": 972,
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
      "path": "engine/physics/src/sv_physics.cpp",
      "module": "engine/physics",
      "lines": 452,
      "ext": ".cpp",
      "symbol_count": 10,
      "symbols": [
        {
          "name": "is_finite_v3",
          "line": 16,
          "doc": "",
          "span": 4
        },
        {
          "name": "clamp_entity_velocity",
          "line": 20,
          "doc": "",
          "span": 9
        },
        {
          "name": "sv_clip_velocity",
          "line": 29,
          "doc": "",
          "span": 13
        },
        {
          "name": "hull_half_height",
          "line": 42,
          "doc": "",
          "span": 7
        },
        {
          "name": "update_water_transition",
          "line": 49,
          "doc": "",
          "span": 29
        },
        {
          "name": "integrate_angles",
          "line": 78,
          "doc": "",
          "span": 6
        },
        {
          "name": "sv_push_entity",
          "line": 84,
          "doc": "",
          "span": 30
        },
        {
          "name": "step_sv_physics_entity",
          "line": 114,
          "doc": "",
          "span": 238
        },
        {
          "name": "compute_3axis_rider_carry_goldsrc",
          "line": 352,
          "doc": "",
          "span": 27
        },
        {
          "name": "resolve_3axis_brush_push_goldsrc",
          "line": 379,
          "doc": "",
          "span": 74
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
      "lines": 70,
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
      "lines": 742,
      "ext": ".hpp",
      "symbol_count": 10,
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
          "span": 152
        },
        {
          "name": "to_string",
          "line": 198,
          "doc": "",
          "span": 9
        },
        {
          "name": "to_string",
          "line": 207,
          "doc": "",
          "span": 11
        },
        {
          "name": "to_string",
          "line": 218,
          "doc": "",
          "span": 11
        },
        {
          "name": "to_string",
          "line": 229,
          "doc": "",
          "span": 11
        },
        {
          "name": "to_string",
          "line": 240,
          "doc": "",
          "span": 10
        },
        {
          "name": "to_string",
          "line": 250,
          "doc": "",
          "span": 246
        },
        {
          "name": "drawn_fov_degrees",
          "line": 496,
          "doc": "The field of view that all renderers draw, 4:3 horizontal. Low enough for the second zoom of the AWP, 10 degrees (#145).",
          "span": 247
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/rhi/src/rhi_factory.cpp",
      "module": "engine/rhi",
      "lines": 801,
      "ext": ".cpp",
      "symbol_count": 31,
      "symbols": [
        {
          "name": "normalize_enum_token",
          "line": 35,
          "doc": "",
          "span": 21
        },
        {
          "name": "is_vulkan_compiled_in",
          "line": 56,
          "doc": "",
          "span": 8
        },
        {
          "name": "is_dx12_compiled_in",
          "line": 64,
          "doc": "",
          "span": 8
        },
        {
          "name": "is_metal_compiled_in",
          "line": 72,
          "doc": "",
          "span": 8
        },
        {
          "name": "is_vk_rt_shaders_compiled_in",
          "line": 80,
          "doc": "",
          "span": 8
        },
        {
          "name": "is_dxil_rt_shaders_compiled_in",
          "line": 88,
          "doc": "",
          "span": 8
        },
        {
          "name": "validate_embedded_rt_canary_shaders",
          "line": 96,
          "doc": "",
          "span": 39
        },
        {
          "name": "parse_rt_denoiser_backend",
          "line": 135,
          "doc": "",
          "span": 13
        },
        {
          "name": "parse_upscaler_backend",
          "line": 148,
          "doc": "",
          "span": 9
        },
        {
          "name": "parse_upscaler_quality",
          "line": 157,
          "doc": "",
          "span": 11
        },
        {
          "name": "parse_frame_gen_mode",
          "line": 168,
          "doc": "",
          "span": 8
        },
        {
          "name": "parse_low_latency_mode",
          "line": 176,
          "doc": "",
          "span": 7
        },
        {
          "name": "resolve_effective_rt_denoiser",
          "line": 183,
          "doc": "",
          "span": 25
        },
        {
          "name": "resolve_effective_upscaler",
          "line": 208,
          "doc": "",
          "span": 21
        },
        {
          "name": "resolve_effective_frame_gen",
          "line": 229,
          "doc": "",
          "span": 19
        },
        {
          "name": "compute_upscaler_render_extent",
          "line": 248,
          "doc": "",
          "span": 23
        },
        {
          "name": "compute_upscaler_mip_bias",
          "line": 271,
          "doc": "",
          "span": 8
        },
        {
          "name": "compute_jitter_phase_count",
          "line": 279,
          "doc": "",
          "span": 9
        },
        {
          "name": "halton_sequence",
          "line": 288,
          "doc": "",
          "span": 16
        },
        {
          "name": "halton_jitter_pixels",
          "line": 304,
          "doc": "",
          "span": 9
        },
        {
          "name": "build_ray_tracing_status",
          "line": 313,
          "doc": "",
          "span": 40
        },
        {
          "name": "create_device",
          "line": 353,
          "doc": "",
          "span": 58
        },
        {
          "name": "sort_translucent_back_to_front",
          "line": 411,
          "doc": "",
          "span": 36
        },
        {
          "name": "build_scene_fx_uniforms",
          "line": 447,
          "doc": "",
          "span": 48
        },
        {
          "name": "pack_studio_ambient_rgb",
          "line": 495,
          "doc": "",
          "span": 7
        },
        {
          "name": "unpack_studio_ambient_rgb",
          "line": 502,
          "doc": "",
          "span": 12
        },
        {
          "name": "evaluate_goldsrc_renderfx_alpha",
          "line": 514,
          "doc": "",
          "span": 61
        },
        {
          "name": "compute_camera_up_with_roll",
          "line": 575,
          "doc": "",
          "span": 26
        },
        {
          "name": "build_procedural_decal_atlas_rgba8",
          "line": 601,
          "doc": "",
          "span": 160
        },
        {
          "name": "load_pipeline_cache_bytes",
          "line": 761,
          "doc": "",
          "span": 14
        },
        {
          "name": "save_pipeline_cache_bytes",
          "line": 775,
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
      "lines": 800,
      "ext": ".cpp",
      "symbol_count": 33,
      "symbols": [
        {
          "name": "create_dx12_device",
          "line": 13,
          "doc": "",
          "span": 11
        },
        {
          "name": "Dx12Device::~Dx12Device",
          "line": 24,
          "doc": "",
          "span": 4
        },
        {
          "name": "Dx12Device::initialize",
          "line": 28,
          "doc": "",
          "span": 219
        },
        {
          "name": "Dx12Device::resize",
          "line": 247,
          "doc": "",
          "span": 52
        },
        {
          "name": "Dx12Device::set_vsync",
          "line": 299,
          "doc": "",
          "span": 4
        },
        {
          "name": "Dx12Device::set_texture_filter",
          "line": 303,
          "doc": "",
          "span": 13
        },
        {
          "name": "Dx12Device::set_neural_render_config",
          "line": 316,
          "doc": "",
          "span": 10
        },
        {
          "name": "Dx12Device::neural_render_status",
          "line": 326,
          "doc": "",
          "span": 4
        },
        {
          "name": "Dx12Device::set_ray_tracing_config",
          "line": 330,
          "doc": "",
          "span": 46
        },
        {
          "name": "Dx12Device::ray_tracing_status",
          "line": 376,
          "doc": "",
          "span": 20
        },
        {
          "name": "Dx12Device::upload_rt_world_scene",
          "line": 396,
          "doc": "",
          "span": 13
        },
        {
          "name": "Dx12Device::update_rt_frame_motion",
          "line": 409,
          "doc": "",
          "span": 10
        },
        {
          "name": "Dx12Device::rt_scene_stats",
          "line": 419,
          "doc": "",
          "span": 4
        },
        {
          "name": "Dx12Device::request_temporal_reset",
          "line": 423,
          "doc": "",
          "span": 4
        },
        {
          "name": "Dx12Device::wait_idle",
          "line": 427,
          "doc": "",
          "span": 14
        },
        {
          "name": "Dx12Device::shutdown",
          "line": 441,
          "doc": "",
          "span": 26
        },
        {
          "name": "Dx12Device::unmap_buffer_array",
          "line": 467,
          "doc": "",
          "span": 13
        },
        {
          "name": "Dx12Device::wait_for_fence_value",
          "line": 480,
          "doc": "",
          "span": 11
        },
        {
          "name": "Dx12Device::get_rtv_handle",
          "line": 491,
          "doc": "",
          "span": 6
        },
        {
          "name": "Dx12Device::get_dsv_handle",
          "line": 497,
          "doc": "",
          "span": 6
        },
        {
          "name": "Dx12Device::get_srv_cpu_handle",
          "line": 503,
          "doc": "",
          "span": 6
        },
        {
          "name": "Dx12Device::get_srv_gpu_handle",
          "line": 509,
          "doc": "",
          "span": 6
        },
        {
          "name": "Dx12Device::get_sampler_cpu_handle",
          "line": 515,
          "doc": "",
          "span": 6
        },
        {
          "name": "Dx12Device::get_sampler_gpu_handle",
          "line": 521,
          "doc": "",
          "span": 6
        },
        {
          "name": "Dx12Device::create_descriptor_heaps",
          "line": 527,
          "doc": "",
          "span": 39
        },
        {
          "name": "Dx12Device::update_samplers",
          "line": 566,
          "doc": "",
          "span": 49
        },
        {
          "name": "Dx12Device::create_swapchain_and_targets",
          "line": 615,
          "doc": "",
          "span": 38
        },
        {
          "name": "Dx12Device::create_render_target_views",
          "line": 653,
          "doc": "",
          "span": 10
        },
        {
          "name": "Dx12Device::create_depth_buffer",
          "line": 663,
          "doc": "",
          "span": 44
        },
        {
          "name": "constexpr",
          "line": 707,
          "doc": "",
          "span": 18
        },
        {
          "name": "Dx12Device::create_neural_render_targets",
          "line": 725,
          "doc": "",
          "span": 1
        },
        {
          "name": "constexpr",
          "line": 726,
          "doc": "",
          "span": 63
        },
        {
          "name": "create_dx12_device",
          "line": 789,
          "doc": "",
          "span": 12
        }
      ],
      "deps": []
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
      "path": "engine/rhi/src/dx12/dx12_device_internal.hpp",
      "module": "engine/rhi",
      "lines": 626,
      "ext": ".hpp",
      "symbol_count": 13,
      "symbols": [
        {
          "name": "make_identity_mat4",
          "line": 123,
          "doc": "",
          "span": 10
        },
        {
          "name": "invert_mat4",
          "line": 133,
          "doc": "",
          "span": 31
        },
        {
          "name": "build_skybox_vertices",
          "line": 164,
          "doc": "",
          "span": 27
        },
        {
          "name": "perspective_dx12",
          "line": 191,
          "doc": "Matches math::perspective_vk with clip-space Y un-inverted for DX12.",
          "span": 6
        },
        {
          "name": "wide_to_utf8",
          "line": 197,
          "doc": "",
          "span": 13
        },
        {
          "name": "make_heap_props",
          "line": 210,
          "doc": "",
          "span": 10
        },
        {
          "name": "make_buffer_desc",
          "line": 220,
          "doc": "",
          "span": 16
        },
        {
          "name": "make_transition_barrier",
          "line": 236,
          "doc": "",
          "span": 15
        },
        {
          "name": "make_rasterizer_desc",
          "line": 251,
          "doc": "",
          "span": 16
        },
        {
          "name": "make_blend_desc",
          "line": 267,
          "doc": "",
          "span": 37
        },
        {
          "name": "make_depth_desc",
          "line": 304,
          "doc": "",
          "span": 28
        },
        {
          "name": "draw",
          "line": 332,
          "doc": "",
          "span": 6
        },
        {
          "name": "draw_indexed",
          "line": 338,
          "doc": "",
          "span": 289
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/rhi/src/dx12/dx12_frame_record.cpp",
      "module": "engine/rhi",
      "lines": 1307,
      "ext": ".cpp",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "Dx12Device::record_rt_scene_frame",
          "line": 13,
          "doc": "",
          "span": 413
        },
        {
          "name": "Dx12Device::render_demo_frame",
          "line": 426,
          "doc": "",
          "span": 882
        }
      ],
      "deps": []
    },
    {
      "path": "engine/rhi/src/dx12/dx12_pipelines.cpp",
      "module": "engine/rhi",
      "lines": 470,
      "ext": ".cpp",
      "symbol_count": 5,
      "symbols": [
        {
          "name": "Dx12Device::compile_hlsl",
          "line": 8,
          "doc": "",
          "span": 34
        },
        {
          "name": "Dx12Device::create_root_signature_common",
          "line": 42,
          "doc": "",
          "span": 105
        },
        {
          "name": "Dx12Device::create_pipelines",
          "line": 147,
          "doc": "",
          "span": 175
        },
        {
          "name": "constexpr",
          "line": 322,
          "doc": "Motion Vector + Merged Depth Fullscreen Pass (for DLSS 5 / Streamline)",
          "span": 60
        },
        {
          "name": "Dx12Device::create_static_resources",
          "line": 382,
          "doc": "",
          "span": 89
        }
      ],
      "deps": []
    },
    {
      "path": "engine/rhi/src/dx12/dx12_resources.cpp",
      "module": "engine/rhi",
      "lines": 786,
      "ext": ".cpp",
      "symbol_count": 24,
      "symbols": [
        {
          "name": "Dx12Device::upload_world",
          "line": 7,
          "doc": "",
          "span": 65
        },
        {
          "name": "Dx12Device::update_world_indices",
          "line": 72,
          "doc": "",
          "span": 24
        },
        {
          "name": "Dx12Device::update_world_vertex_slice",
          "line": 96,
          "doc": "",
          "span": 21
        },
        {
          "name": "Dx12Device::update_world_lightmap",
          "line": 117,
          "doc": "",
          "span": 11
        },
        {
          "name": "Dx12Device::upload_skybox",
          "line": 128,
          "doc": "",
          "span": 19
        },
        {
          "name": "Dx12Device::upload_sprites",
          "line": 147,
          "doc": "",
          "span": 38
        },
        {
          "name": "Dx12Device::update_sprite_vertices",
          "line": 185,
          "doc": "",
          "span": 12
        },
        {
          "name": "Dx12Device::upload_hud_font",
          "line": 197,
          "doc": "",
          "span": 4
        },
        {
          "name": "Dx12Device::upload_ui_texture",
          "line": 201,
          "doc": "",
          "span": 22
        },
        {
          "name": "Dx12Device::update_hud_vertices",
          "line": 223,
          "doc": "",
          "span": 20
        },
        {
          "name": "Dx12Device::update_hud_batches",
          "line": 243,
          "doc": "",
          "span": 4
        },
        {
          "name": "Dx12Device::upload_viewmodel",
          "line": 247,
          "doc": "",
          "span": 52
        },
        {
          "name": "Dx12Device::update_viewmodel_vertices",
          "line": 299,
          "doc": "",
          "span": 9
        },
        {
          "name": "Dx12Device::upload_dynamic_entity_textures",
          "line": 308,
          "doc": "",
          "span": 19
        },
        {
          "name": "Dx12Device::update_dynamic_entities",
          "line": 327,
          "doc": "",
          "span": 28
        },
        {
          "name": "Dx12Device::update_dynamic_sprites",
          "line": 355,
          "doc": "",
          "span": 23
        },
        {
          "name": "Dx12Device::update_decals",
          "line": 378,
          "doc": "",
          "span": 23
        },
        {
          "name": "Dx12Device::create_upload_buffer",
          "line": 401,
          "doc": "",
          "span": 23
        },
        {
          "name": "Dx12Device::ensure_upload_buffer_array",
          "line": 424,
          "doc": "",
          "span": 24
        },
        {
          "name": "Dx12Device::generate_rgba8_mip_level",
          "line": 448,
          "doc": "",
          "span": 29
        },
        {
          "name": "Dx12Device::encode_rgba8_texture_upload",
          "line": 477,
          "doc": "",
          "span": 149
        },
        {
          "name": "Dx12Device::upload_rgba8_textures_batch",
          "line": 626,
          "doc": "",
          "span": 39
        },
        {
          "name": "Dx12Device::upload_rgba8_texture",
          "line": 665,
          "doc": "",
          "span": 26
        },
        {
          "name": "Dx12Device::flush_frame_buffers",
          "line": 691,
          "doc": "",
          "span": 96
        }
      ],
      "deps": []
    },
    {
      "path": "engine/rhi/src/dx12/dx12_rt_accel.cpp",
      "module": "engine/rhi",
      "lines": 1070,
      "ext": ".cpp",
      "symbol_count": 28,
      "symbols": [
        {
          "name": "align_up",
          "line": 17,
          "doc": "",
          "span": 4
        },
        {
          "name": "make_heap",
          "line": 21,
          "doc": "",
          "span": 6
        },
        {
          "name": "make_buf_desc",
          "line": 27,
          "doc": "",
          "span": 16
        },
        {
          "name": "make_transition",
          "line": 43,
          "doc": "",
          "span": 11
        },
        {
          "name": "make_uav_barrier",
          "line": 54,
          "doc": "",
          "span": 7
        },
        {
          "name": "make_tri_geom",
          "line": 61,
          "doc": "",
          "span": 20
        },
        {
          "name": "make_instance",
          "line": 81,
          "doc": "",
          "span": 17
        },
        {
          "name": "unmap_ring",
          "line": 98,
          "doc": "",
          "span": 15
        },
        {
          "name": "Dx12RtContext::~Dx12RtContext",
          "line": 113,
          "doc": "",
          "span": 4
        },
        {
          "name": "Dx12RtContext::initialize",
          "line": 117,
          "doc": "",
          "span": 10
        },
        {
          "name": "Dx12RtContext::shutdown",
          "line": 127,
          "doc": "",
          "span": 99
        },
        {
          "name": "Dx12RtContext::create_upload_buffer",
          "line": 226,
          "doc": "",
          "span": 25
        },
        {
          "name": "Dx12RtContext::create_default_buffer",
          "line": 251,
          "doc": "",
          "span": 16
        },
        {
          "name": "Dx12RtContext::retire_resource",
          "line": 267,
          "doc": "",
          "span": 6
        },
        {
          "name": "Dx12RtContext::ensure_scratch_buffer",
          "line": 273,
          "doc": "",
          "span": 18
        },
        {
          "name": "Dx12RtContext::ensure_frame_lights_buffer",
          "line": 291,
          "doc": "",
          "span": 23
        },
        {
          "name": "Dx12RtContext::ensure_prev_pos_buffer",
          "line": 314,
          "doc": "",
          "span": 30
        },
        {
          "name": "Dx12RtContext::ensure_default_fallback_buffers",
          "line": 344,
          "doc": "",
          "span": 56
        },
        {
          "name": "Dx12RtContext::materials_gpu_va",
          "line": 400,
          "doc": "",
          "span": 7
        },
        {
          "name": "Dx12RtContext::frame_lights_gpu_va",
          "line": 407,
          "doc": "",
          "span": 5
        },
        {
          "name": "Dx12RtContext::world_prev_pos_vbv",
          "line": 412,
          "doc": "",
          "span": 6
        },
        {
          "name": "Dx12RtContext::dyn_prev_pos_vbv",
          "line": 418,
          "doc": "",
          "span": 6
        },
        {
          "name": "Dx12RtContext::has_world_prev_pos_stream",
          "line": 424,
          "doc": "",
          "span": 6
        },
        {
          "name": "Dx12RtContext::has_dyn_prev_pos_stream",
          "line": 430,
          "doc": "",
          "span": 5
        },
        {
          "name": "Dx12RtContext::upload_world_scene",
          "line": 435,
          "doc": "",
          "span": 163
        },
        {
          "name": "Dx12RtContext::update_frame_motion",
          "line": 598,
          "doc": "",
          "span": 66
        },
        {
          "name": "Dx12RtContext::record_accel_builds",
          "line": 664,
          "doc": "",
          "span": 400
        },
        {
          "name": "Dx12RtContext::stats",
          "line": 1064,
          "doc": "",
          "span": 7
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/rhi/src/dx12/dx12_rt_context.hpp",
      "module": "engine/rhi",
      "lines": 590,
      "ext": ".hpp",
      "symbol_count": 5,
      "symbols": [
        {
          "name": "reset",
          "line": 214,
          "doc": "",
          "span": 116
        },
        {
          "name": "compute_pipelines_ready",
          "line": 330,
          "doc": "",
          "span": 4
        },
        {
          "name": "svgf_pipelines_ready",
          "line": 334,
          "doc": "",
          "span": 3
        },
        {
          "name": "has_valid_tlas",
          "line": 337,
          "doc": "",
          "span": 43
        },
        {
          "name": "tlas",
          "line": 380,
          "doc": "",
          "span": 211
        }
      ],
      "deps": [
        "engine/core",
        "engine/rhi"
      ]
    },
    {
      "path": "engine/rhi/src/dx12/dx12_rt_gbuffer.cpp",
      "module": "engine/rhi",
      "lines": 1284,
      "ext": ".cpp",
      "symbol_count": 40,
      "symbols": [
        {
          "name": "default_heap",
          "line": 22,
          "doc": "",
          "span": 4
        },
        {
          "name": "color_clear",
          "line": 26,
          "doc": "",
          "span": 7
        },
        {
          "name": "depth_clear",
          "line": 33,
          "doc": "",
          "span": 7
        },
        {
          "name": "gbuf_raster",
          "line": 40,
          "doc": "",
          "span": 9
        },
        {
          "name": "gbuf_depth",
          "line": 49,
          "doc": "",
          "span": 15
        },
        {
          "name": "gbuf_opaque_blend",
          "line": 64,
          "doc": "",
          "span": 12
        },
        {
          "name": "gbuf_translucent_blend",
          "line": 76,
          "doc": "and TransparencyMask (RT6), and alpha/additive blends SceneColorHDR (RT7).",
          "span": 27
        },
        {
          "name": "transition",
          "line": 103,
          "doc": "",
          "span": 11
        },
        {
          "name": "transition_many",
          "line": 114,
          "doc": "",
          "span": 6
        },
        {
          "name": "transition_raw",
          "line": 120,
          "doc": "",
          "span": 10
        },
        {
          "name": "uav",
          "line": 130,
          "doc": "",
          "span": 10
        },
        {
          "name": "flush",
          "line": 140,
          "doc": "",
          "span": 12
        },
        {
          "name": "compile_rt_hlsl",
          "line": 152,
          "doc": "",
          "span": 24
        },
        {
          "name": "write_srv",
          "line": 176,
          "doc": "",
          "span": 15
        },
        {
          "name": "write_uav",
          "line": 191,
          "doc": "",
          "span": 10
        },
        {
          "name": "Dx12RtContext::rtv_cpu",
          "line": 201,
          "doc": "",
          "span": 6
        },
        {
          "name": "Dx12RtContext::dsv_cpu",
          "line": 207,
          "doc": "",
          "span": 6
        },
        {
          "name": "Dx12RtContext::srv_uav_cpu",
          "line": 213,
          "doc": "",
          "span": 6
        },
        {
          "name": "Dx12RtContext::srv_uav_gpu",
          "line": 219,
          "doc": "",
          "span": 6
        },
        {
          "name": "Dx12RtContext::ensure_descriptor_heaps",
          "line": 225,
          "doc": "",
          "span": 32
        },
        {
          "name": "Dx12RtContext::create_tracked_texture",
          "line": 257,
          "doc": "",
          "span": 32
        },
        {
          "name": "Dx12RtContext::release_targets",
          "line": 289,
          "doc": "",
          "span": 19
        },
        {
          "name": "Dx12RtContext::ensure_targets",
          "line": 308,
          "doc": "",
          "span": 98
        },
        {
          "name": "Dx12RtContext::update_tlas_srv",
          "line": 406,
          "doc": "",
          "span": 11
        },
        {
          "name": "Dx12RtContext::update_tri_surfaces_srv",
          "line": 417,
          "doc": "",
          "span": 18
        },
        {
          "name": "Dx12RtContext::populate_all_descriptors",
          "line": 435,
          "doc": "",
          "span": 111
        },
        {
          "name": "Dx12RtContext::ensure_gbuffer_pipelines",
          "line": 546,
          "doc": "",
          "span": 113
        },
        {
          "name": "Dx12RtContext::create_compute_root_signature",
          "line": 659,
          "doc": "",
          "span": 63
        },
        {
          "name": "Dx12RtContext::build_compute_pipelines",
          "line": 722,
          "doc": "",
          "span": 44
        },
        {
          "name": "Dx12RtContext::begin_gbuffer_pass",
          "line": 766,
          "doc": "",
          "span": 49
        },
        {
          "name": "Dx12RtContext::begin_viewmodel_gbuffer_pass",
          "line": 815,
          "doc": "",
          "span": 18
        },
        {
          "name": "Dx12RtContext::end_gbuffer_pass",
          "line": 833,
          "doc": "",
          "span": 13
        },
        {
          "name": "make_rt_push_constants",
          "line": 846,
          "doc": "",
          "span": 70
        },
        {
          "name": "dispatch_svgf_and_composite",
          "line": 916,
          "doc": "",
          "span": 138
        },
        {
          "name": "Dx12RtContext::record_rt_passes_pre_upscale",
          "line": 1054,
          "doc": "",
          "span": 110
        },
        {
          "name": "Dx12RtContext::record_rt_post_upscaler_tonemap",
          "line": 1164,
          "doc": "",
          "span": 47
        },
        {
          "name": "Dx12RtContext::record_rt_svgf_fallback",
          "line": 1211,
          "doc": "",
          "span": 34
        },
        {
          "name": "Dx12RtContext::record_rt_history_snapshot",
          "line": 1245,
          "doc": "",
          "span": 15
        },
        {
          "name": "Dx12RtContext::record_rt_passes",
          "line": 1260,
          "doc": "",
          "span": 5
        },
        {
          "name": "Dx12RtContext::copy_hudless_to_backbuffer",
          "line": 1265,
          "doc": "",
          "span": 20
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/rhi/src/dx12/dx12_rt_gbuffer_shaders.hpp",
      "module": "engine/rhi",
      "lines": 792,
      "ext": ".hpp",
      "symbol_count": 31,
      "symbols": [
        {
          "name": "register",
          "line": 33,
          "doc": "",
          "span": 14
        },
        {
          "name": "register",
          "line": 47,
          "doc": "",
          "span": 79
        },
        {
          "name": "safe_normalize",
          "line": 126,
          "doc": "",
          "span": 5
        },
        {
          "name": "calc_luma",
          "line": 131,
          "doc": "",
          "span": 4
        },
        {
          "name": "srgb_to_linear",
          "line": 135,
          "doc": "",
          "span": 7
        },
        {
          "name": "eval_lightstyle",
          "line": 142,
          "doc": "",
          "span": 10
        },
        {
          "name": "unpack_studio_ambient",
          "line": 152,
          "doc": "",
          "span": 11
        },
        {
          "name": "compute_linear_depth",
          "line": 163,
          "doc": "",
          "span": 7
        },
        {
          "name": "compute_motion_pixels",
          "line": 170,
          "doc": "",
          "span": 13
        },
        {
          "name": "fetch_material",
          "line": 183,
          "doc": "",
          "span": 19
        },
        {
          "name": "get_micro_bump_scale",
          "line": 202,
          "doc": "",
          "span": 13
        },
        {
          "name": "perturb_micro_normal",
          "line": 215,
          "doc": "",
          "span": 80
        },
        {
          "name": "env_brdf_approx2",
          "line": 295,
          "doc": "Official NVIDIA DLSS-RR EnvBRDFApprox2 [Ray Tracing Gems, Ch. 32 / ProgrammingGuideDLSS_RR.md \u00a74.2.1]",
          "span": 14
        },
        {
          "name": "eval_water_ripple_normal",
          "line": 309,
          "doc": "",
          "span": 23
        },
        {
          "name": "vs_gbuffer_static",
          "line": 332,
          "doc": "",
          "span": 14
        },
        {
          "name": "vs_gbuffer_dynamic",
          "line": 346,
          "doc": "",
          "span": 16
        },
        {
          "name": "vs_gbuffer_viewmodel",
          "line": 362,
          "doc": "",
          "span": 15
        },
        {
          "name": "vs_gbuffer_skybox",
          "line": 377,
          "doc": "",
          "span": 12
        },
        {
          "name": "shade_gbuffer_common",
          "line": 389,
          "doc": "",
          "span": 147
        },
        {
          "name": "maybe_warp_uv",
          "line": 536,
          "doc": "",
          "span": 11
        },
        {
          "name": "ps_gbuffer_opaque",
          "line": 547,
          "doc": "",
          "span": 6
        },
        {
          "name": "ps_gbuffer_alphatest",
          "line": 553,
          "doc": "",
          "span": 8
        },
        {
          "name": "ps_gbuffer_translucent",
          "line": 561,
          "doc": "",
          "span": 13
        },
        {
          "name": "ps_gbuffer_viewmodel",
          "line": 574,
          "doc": "",
          "span": 8
        },
        {
          "name": "ps_gbuffer_skybox",
          "line": 582,
          "doc": "",
          "span": 16
        },
        {
          "name": "rt_gbuffer_hlsl_source",
          "line": 598,
          "doc": "",
          "span": 15
        },
        {
          "name": "register",
          "line": 613,
          "doc": "",
          "span": 17
        },
        {
          "name": "register",
          "line": 630,
          "doc": "",
          "span": 39
        },
        {
          "name": "linear_to_srgb",
          "line": 669,
          "doc": "",
          "span": 7
        },
        {
          "name": "aces_tonemap",
          "line": 676,
          "doc": "",
          "span": 8
        },
        {
          "name": "main",
          "line": 684,
          "doc": "",
          "span": 109
        }
      ],
      "deps": []
    },
    {
      "path": "engine/rhi/src/dx12/dx12_shaders.hpp",
      "module": "engine/rhi",
      "lines": 514,
      "ext": ".hpp",
      "symbol_count": 18,
      "symbols": [
        {
          "name": "register",
          "line": 12,
          "doc": "",
          "span": 6
        },
        {
          "name": "register",
          "line": 18,
          "doc": "",
          "span": 32
        },
        {
          "name": "safe_normalize",
          "line": 50,
          "doc": "",
          "span": 4
        },
        {
          "name": "eval_lightstyle",
          "line": 54,
          "doc": "",
          "span": 10
        },
        {
          "name": "unpack_studio_ambient",
          "line": 64,
          "doc": "",
          "span": 11
        },
        {
          "name": "eval_dlights",
          "line": 75,
          "doc": "",
          "span": 31
        },
        {
          "name": "finalize_scene_rgb",
          "line": 106,
          "doc": "",
          "span": 26
        },
        {
          "name": "eval_flashlight",
          "line": 132,
          "doc": "",
          "span": 13
        },
        {
          "name": "vs_main",
          "line": 145,
          "doc": "",
          "span": 208
        },
        {
          "name": "register",
          "line": 353,
          "doc": "",
          "span": 17
        },
        {
          "name": "vs_main",
          "line": 370,
          "doc": "",
          "span": 14
        },
        {
          "name": "register",
          "line": 384,
          "doc": "",
          "span": 22
        },
        {
          "name": "vs_main",
          "line": 406,
          "doc": "",
          "span": 19
        },
        {
          "name": "register",
          "line": 425,
          "doc": "",
          "span": 19
        },
        {
          "name": "vs_main",
          "line": 444,
          "doc": "",
          "span": 18
        },
        {
          "name": "register",
          "line": 462,
          "doc": "",
          "span": 19
        },
        {
          "name": "VSMain",
          "line": 481,
          "doc": "",
          "span": 7
        },
        {
          "name": "PSMain",
          "line": 488,
          "doc": "",
          "span": 27
        }
      ],
      "deps": []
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
      "lines": 613,
      "ext": ".mm",
      "symbol_count": 31,
      "symbols": [
        {
          "name": "create_metal_device",
          "line": 8,
          "doc": "",
          "span": 10
        },
        {
          "name": "MetalDevice::~MetalDevice",
          "line": 18,
          "doc": "",
          "span": 20
        },
        {
          "name": "MetalDevice::initialize",
          "line": 38,
          "doc": "",
          "span": 129
        },
        {
          "name": "MetalDevice::resize",
          "line": 167,
          "doc": "",
          "span": 16
        },
        {
          "name": "MetalDevice::set_ray_tracing_config",
          "line": 183,
          "doc": "",
          "span": 35
        },
        {
          "name": "MetalDevice::ray_tracing_status",
          "line": 218,
          "doc": "",
          "span": 16
        },
        {
          "name": "MetalDevice::upload_rt_world_scene",
          "line": 234,
          "doc": "",
          "span": 11
        },
        {
          "name": "MetalDevice::update_rt_frame_motion",
          "line": 245,
          "doc": "",
          "span": 5
        },
        {
          "name": "MetalDevice::rt_scene_stats",
          "line": 250,
          "doc": "",
          "span": 4
        },
        {
          "name": "MetalDevice::request_temporal_reset",
          "line": 254,
          "doc": "",
          "span": 8
        },
        {
          "name": "MetalDevice::upload_world",
          "line": 262,
          "doc": "",
          "span": 61
        },
        {
          "name": "MetalDevice::update_world_indices",
          "line": 323,
          "doc": "",
          "span": 6
        },
        {
          "name": "MetalDevice::update_world_vertex_slice",
          "line": 329,
          "doc": "",
          "span": 15
        },
        {
          "name": "MetalDevice::update_world_lightmap",
          "line": 344,
          "doc": "",
          "span": 13
        },
        {
          "name": "MetalDevice::upload_skybox",
          "line": 357,
          "doc": "",
          "span": 14
        },
        {
          "name": "MetalDevice::upload_sprites",
          "line": 371,
          "doc": "",
          "span": 33
        },
        {
          "name": "MetalDevice::update_sprite_vertices",
          "line": 404,
          "doc": "",
          "span": 10
        },
        {
          "name": "MetalDevice::upload_hud_font",
          "line": 414,
          "doc": "",
          "span": 4
        },
        {
          "name": "MetalDevice::upload_ui_texture",
          "line": 418,
          "doc": "",
          "span": 18
        },
        {
          "name": "MetalDevice::update_hud_vertices",
          "line": 436,
          "doc": "",
          "span": 6
        },
        {
          "name": "MetalDevice::update_hud_batches",
          "line": 442,
          "doc": "",
          "span": 4
        },
        {
          "name": "MetalDevice::upload_viewmodel",
          "line": 446,
          "doc": "",
          "span": 52
        },
        {
          "name": "MetalDevice::update_viewmodel_vertices",
          "line": 498,
          "doc": "",
          "span": 6
        },
        {
          "name": "MetalDevice::upload_dynamic_entity_textures",
          "line": 504,
          "doc": "",
          "span": 18
        },
        {
          "name": "MetalDevice::update_dynamic_entities",
          "line": 522,
          "doc": "",
          "span": 17
        },
        {
          "name": "MetalDevice::update_dynamic_sprites",
          "line": 539,
          "doc": "",
          "span": 12
        },
        {
          "name": "MetalDevice::update_decals",
          "line": 551,
          "doc": "",
          "span": 12
        },
        {
          "name": "MetalDevice::set_vsync",
          "line": 563,
          "doc": "",
          "span": 12
        },
        {
          "name": "MetalDevice::set_texture_filter",
          "line": 575,
          "doc": "",
          "span": 12
        },
        {
          "name": "MetalDevice::wait_idle",
          "line": 587,
          "doc": "",
          "span": 15
        },
        {
          "name": "create_metal_device",
          "line": 602,
          "doc": "",
          "span": 12
        }
      ],
      "deps": []
    },
    {
      "path": "engine/rhi/src/metal/metal_device_internal.hpp",
      "module": "engine/rhi",
      "lines": 415,
      "ext": ".hpp",
      "symbol_count": 7,
      "symbols": [
        {
          "name": "ObjCPtr",
          "line": 52,
          "doc": "",
          "span": 11
        },
        {
          "name": "ObjCPtr",
          "line": 63,
          "doc": "",
          "span": 26
        },
        {
          "name": "ObjCPtr",
          "line": 89,
          "doc": "",
          "span": 13
        },
        {
          "name": "reset",
          "line": 102,
          "doc": "",
          "span": 58
        },
        {
          "name": "perspective_metal",
          "line": 160,
          "doc": "X in [-1, 1], Y in [-1, 1] (+Y up), Z in [0, 1].",
          "span": 22
        },
        {
          "name": "build_skybox_vertices",
          "line": 182,
          "doc": "",
          "span": 26
        },
        {
          "name": "invert_mat4",
          "line": 208,
          "doc": "",
          "span": 208
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/rhi/src/metal/metal_frame_record.mm",
      "module": "engine/rhi",
      "lines": 826,
      "ext": ".mm",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "MetalDevice::render_demo_frame",
          "line": 8,
          "doc": "",
          "span": 819
        }
      ],
      "deps": []
    },
    {
      "path": "engine/rhi/src/metal/metal_pipelines.mm",
      "module": "engine/rhi",
      "lines": 511,
      "ext": ".mm",
      "symbol_count": 10,
      "symbols": [
        {
          "name": "MetalDevice::create_samplers",
          "line": 8,
          "doc": "",
          "span": 23
        },
        {
          "name": "MetalDevice::rebuild_diffuse_sampler",
          "line": 31,
          "doc": "",
          "span": 20
        },
        {
          "name": "MetalDevice::create_pipelines_and_depth_states",
          "line": 51,
          "doc": "",
          "span": 184
        },
        {
          "name": "MetalDevice::create_static_resources",
          "line": 235,
          "doc": "",
          "span": 54
        },
        {
          "name": "MetalDevice::ensure_depth_texture",
          "line": 289,
          "doc": "",
          "span": 15
        },
        {
          "name": "MetalDevice::create_rgba8_texture_deferred_mips",
          "line": 304,
          "doc": "",
          "span": 70
        },
        {
          "name": "MetalDevice::flush_texture_uploads",
          "line": 374,
          "doc": "",
          "span": 40
        },
        {
          "name": "MetalDevice::create_rgba8_texture",
          "line": 414,
          "doc": "",
          "span": 7
        },
        {
          "name": "MetalDevice::ensure_buffer_capacity",
          "line": 421,
          "doc": "",
          "span": 12
        },
        {
          "name": "MetalDevice::sync_frame_buffers",
          "line": 433,
          "doc": "",
          "span": 79
        }
      ],
      "deps": []
    },
    {
      "path": "engine/rhi/src/metal/metal_rt_context.hpp",
      "module": "engine/rhi",
      "lines": 291,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "engine/rhi/src/metal/metal_rt_context.mm",
      "module": "engine/rhi",
      "lines": 1174,
      "ext": ".mm",
      "symbol_count": 21,
      "symbols": [
        {
          "name": "align_up_256",
          "line": 22,
          "doc": "",
          "span": 4
        },
        {
          "name": "bytes_per_pixel",
          "line": 26,
          "doc": "",
          "span": 13
        },
        {
          "name": "grid_groups_8x8",
          "line": 39,
          "doc": "",
          "span": 8
        },
        {
          "name": "MetalRtContext::~MetalRtContext",
          "line": 47,
          "doc": "",
          "span": 4
        },
        {
          "name": "MetalRtContext::initialize",
          "line": 51,
          "doc": "",
          "span": 30
        },
        {
          "name": "MetalRtContext::release_targets",
          "line": 81,
          "doc": "",
          "span": 29
        },
        {
          "name": "MetalRtContext::shutdown",
          "line": 110,
          "doc": "",
          "span": 60
        },
        {
          "name": "MetalRtContext::create_private_texture",
          "line": 170,
          "doc": "",
          "span": 22
        },
        {
          "name": "MetalRtContext::ensure_shared_buffer",
          "line": 192,
          "doc": "",
          "span": 20
        },
        {
          "name": "MetalRtContext::ensure_private_buffer",
          "line": 212,
          "doc": "",
          "span": 20
        },
        {
          "name": "MetalRtContext::ensure_pipelines",
          "line": 232,
          "doc": "",
          "span": 79
        },
        {
          "name": "MetalRtContext::ensure_ring_buffers",
          "line": 311,
          "doc": "",
          "span": 29
        },
        {
          "name": "MetalRtContext::ensure_targets",
          "line": 340,
          "doc": "",
          "span": 82
        },
        {
          "name": "MetalRtContext::upload_world_scene",
          "line": 422,
          "doc": "",
          "span": 69
        },
        {
          "name": "MetalRtContext::update_frame_motion",
          "line": 491,
          "doc": "",
          "span": 16
        },
        {
          "name": "MetalRtContext::request_temporal_reset",
          "line": 507,
          "doc": "",
          "span": 5
        },
        {
          "name": "MetalRtContext::sync_static_scene_and_blas",
          "line": 512,
          "doc": "",
          "span": 42
        },
        {
          "name": "MetalRtContext::build_and_compact_static_world_blas",
          "line": 554,
          "doc": "",
          "span": 112
        },
        {
          "name": "MetalRtContext::encode_dynamic_blas_and_tlas",
          "line": 666,
          "doc": "",
          "span": 217
        },
        {
          "name": "MetalRtContext::upload_frame_lights",
          "line": 883,
          "doc": "",
          "span": 18
        },
        {
          "name": "MetalRtContext::encode_rt_frame",
          "line": 901,
          "doc": "",
          "span": 274
        }
      ],
      "deps": []
    },
    {
      "path": "engine/rhi/src/metal/metal_rt_shaders.hpp",
      "module": "engine/rhi",
      "lines": 1144,
      "ext": ".hpp",
      "symbol_count": 24,
      "symbols": [
        {
          "name": "rt_safe_normalize",
          "line": 130,
          "doc": "",
          "span": 5
        },
        {
          "name": "rt_luminance",
          "line": 135,
          "doc": "",
          "span": 4
        },
        {
          "name": "pcg_hash",
          "line": 139,
          "doc": "",
          "span": 6
        },
        {
          "name": "rng_init",
          "line": 145,
          "doc": "",
          "span": 5
        },
        {
          "name": "rng_next_f32",
          "line": 150,
          "doc": "",
          "span": 5
        },
        {
          "name": "build_onb",
          "line": 155,
          "doc": "",
          "span": 6
        },
        {
          "name": "sample_cosine_hemisphere",
          "line": 161,
          "doc": "",
          "span": 11
        },
        {
          "name": "sample_ggx_half_vector",
          "line": 172,
          "doc": "",
          "span": 13
        },
        {
          "name": "fresnel_schlick",
          "line": 185,
          "doc": "",
          "span": 6
        },
        {
          "name": "eval_ggx_direct_split",
          "line": 191,
          "doc": "",
          "span": 35
        },
        {
          "name": "eval_lightstyle",
          "line": 226,
          "doc": "",
          "span": 7
        },
        {
          "name": "eval_sky_radiance",
          "line": 233,
          "doc": "",
          "span": 14
        },
        {
          "name": "approx_material_class_albedo",
          "line": 247,
          "doc": "",
          "span": 19
        },
        {
          "name": "trace_shadow_occluded",
          "line": 266,
          "doc": "",
          "span": 22
        },
        {
          "name": "shade_secondary_hit",
          "line": 288,
          "doc": "",
          "span": 105
        },
        {
          "name": "rt_lighting_kernel",
          "line": 393,
          "doc": "",
          "span": 320
        },
        {
          "name": "rt_svgf_temporal_kernel",
          "line": 713,
          "doc": "",
          "span": 137
        },
        {
          "name": "rt_svgf_atrous_kernel",
          "line": 850,
          "doc": "",
          "span": 103
        },
        {
          "name": "aces_filmic_tonemap",
          "line": 953,
          "doc": "",
          "span": 7
        },
        {
          "name": "linear_to_srgb",
          "line": 960,
          "doc": "",
          "span": 6
        },
        {
          "name": "finalize_ldr",
          "line": 966,
          "doc": "",
          "span": 12
        },
        {
          "name": "rt_composite_debug_kernel",
          "line": 978,
          "doc": "",
          "span": 123
        },
        {
          "name": "all_chunks_pedantic_safe",
          "line": 1101,
          "doc": "",
          "span": 9
        },
        {
          "name": "total_chunk_bytes",
          "line": 1110,
          "doc": "",
          "span": 35
        }
      ],
      "deps": []
    },
    {
      "path": "engine/rhi/src/metal/metal_shaders.hpp",
      "module": "engine/rhi",
      "lines": 480,
      "ext": ".hpp",
      "symbol_count": 16,
      "symbols": [
        {
          "name": "safe_normalize",
          "line": 45,
          "doc": "",
          "span": 4
        },
        {
          "name": "sample_lightstyle_bounded",
          "line": 49,
          "doc": "",
          "span": 10
        },
        {
          "name": "eval_flashlight",
          "line": 59,
          "doc": "",
          "span": 15
        },
        {
          "name": "unpack_studio_ambient",
          "line": 74,
          "doc": "",
          "span": 11
        },
        {
          "name": "eval_dlights",
          "line": 85,
          "doc": "",
          "span": 27
        },
        {
          "name": "finalize_scene_rgb",
          "line": 112,
          "doc": "",
          "span": 26
        },
        {
          "name": "bsp_world_vert",
          "line": 138,
          "doc": "",
          "span": 24
        },
        {
          "name": "bsp_world_frag",
          "line": 162,
          "doc": "",
          "span": 66
        },
        {
          "name": "bsp_world_alphatest_frag",
          "line": 228,
          "doc": "",
          "span": 52
        },
        {
          "name": "bsp_translucent_frag",
          "line": 280,
          "doc": "",
          "span": 96
        },
        {
          "name": "skybox_vert",
          "line": 376,
          "doc": "",
          "span": 11
        },
        {
          "name": "skybox_frag",
          "line": 387,
          "doc": "",
          "span": 27
        },
        {
          "name": "sprite_vert",
          "line": 414,
          "doc": "",
          "span": 12
        },
        {
          "name": "sprite_frag",
          "line": 426,
          "doc": "",
          "span": 28
        },
        {
          "name": "hud_vert",
          "line": 454,
          "doc": "",
          "span": 11
        },
        {
          "name": "hud_frag",
          "line": 465,
          "doc": "",
          "span": 16
        }
      ],
      "deps": []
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
      "lines": 187,
      "ext": ".cpp",
      "symbol_count": 13,
      "symbols": [
        {
          "name": "upload_world",
          "line": 44,
          "doc": "",
          "span": 4
        },
        {
          "name": "update_world_indices",
          "line": 48,
          "doc": "",
          "span": 4
        },
        {
          "name": "update_world_lightmap",
          "line": 52,
          "doc": "",
          "span": 9
        },
        {
          "name": "upload_ui_texture",
          "line": 61,
          "doc": "",
          "span": 10
        },
        {
          "name": "update_hud_batches",
          "line": 71,
          "doc": "",
          "span": 6
        },
        {
          "name": "update_dynamic_entities",
          "line": 77,
          "doc": "",
          "span": 7
        },
        {
          "name": "render_demo_frame",
          "line": 84,
          "doc": "",
          "span": 33
        },
        {
          "name": "set_ray_tracing_config",
          "line": 117,
          "doc": "",
          "span": 11
        },
        {
          "name": "ray_tracing_status",
          "line": 128,
          "doc": "",
          "span": 3
        },
        {
          "name": "upload_rt_world_scene",
          "line": 131,
          "doc": "",
          "span": 16
        },
        {
          "name": "update_rt_frame_motion",
          "line": 147,
          "doc": "",
          "span": 10
        },
        {
          "name": "rt_scene_stats",
          "line": 157,
          "doc": "",
          "span": 26
        },
        {
          "name": "create_null_device",
          "line": 183,
          "doc": "",
          "span": 5
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/rhi/src/upscalers/fidelityfx_adapter.cpp",
      "module": "engine/rhi",
      "lines": 641,
      "ext": ".cpp",
      "symbol_count": 21,
      "symbols": [
        {
          "name": "get_executable_dir",
          "line": 156,
          "doc": "",
          "span": 6
        },
        {
          "name": "collect_fidelityfx_search_dirs",
          "line": 162,
          "doc": "",
          "span": 39
        },
        {
          "name": "to_lower_ascii",
          "line": 201,
          "doc": "",
          "span": 7
        },
        {
          "name": "wide_to_lower_ascii",
          "line": 208,
          "doc": "",
          "span": 10
        },
        {
          "name": "query_windows_build_number",
          "line": 218,
          "doc": "Queries true Windows build number via ntdll!RtlGetVersion (immune to manifest shims).",
          "span": 15
        },
        {
          "name": "detect_amd_rdna4",
          "line": 233,
          "doc": "Detects AMD RDNA 4 / Radeon RX 9000+ GPUs (PCI 0x1002 + Navi 4x IDs or naming).",
          "span": 11
        },
        {
          "name": "parse_semver",
          "line": 244,
          "doc": "",
          "span": 16
        },
        {
          "name": "ver_gt",
          "line": 260,
          "doc": "",
          "span": 4
        },
        {
          "name": "query_effect_versions",
          "line": 264,
          "doc": "",
          "span": 24
        },
        {
          "name": "pick_best",
          "line": 288,
          "doc": "",
          "span": 9
        },
        {
          "name": "make_tex",
          "line": 297,
          "doc": "",
          "span": 8
        },
        {
          "name": "ffx_message_callback",
          "line": 305,
          "doc": "",
          "span": 9
        },
        {
          "name": "create_ffx_ctx",
          "line": 314,
          "doc": "",
          "span": 30
        },
        {
          "name": "FidelityFxAdapter::reset_function_pointers",
          "line": 344,
          "doc": "",
          "span": 4
        },
        {
          "name": "FidelityFxAdapter::initialize",
          "line": 348,
          "doc": "",
          "span": 119
        },
        {
          "name": "FidelityFxAdapter::ensure_upscale_context",
          "line": 467,
          "doc": "",
          "span": 18
        },
        {
          "name": "FidelityFxAdapter::ensure_denoiser_context",
          "line": 485,
          "doc": "",
          "span": 20
        },
        {
          "name": "FidelityFxAdapter::ensure_frame_gen_context",
          "line": 505,
          "doc": "",
          "span": 10
        },
        {
          "name": "FidelityFxAdapter::evaluate",
          "line": 515,
          "doc": "",
          "span": 88
        },
        {
          "name": "FidelityFxAdapter::free_viewport_resources",
          "line": 603,
          "doc": "",
          "span": 11
        },
        {
          "name": "FidelityFxAdapter::shutdown",
          "line": 614,
          "doc": "",
          "span": 28
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/rhi/src/upscalers/fidelityfx_adapter.hpp",
      "module": "engine/rhi",
      "lines": 107,
      "ext": ".hpp",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "kind",
          "line": 36,
          "doc": "",
          "span": 4
        },
        {
          "name": "capabilities",
          "line": 40,
          "doc": "",
          "span": 68
        }
      ],
      "deps": []
    },
    {
      "path": "engine/rhi/src/upscalers/streamline_adapter.cpp",
      "module": "engine/rhi",
      "lines": 1042,
      "ext": ".cpp",
      "symbol_count": 24,
      "symbols": [
        {
          "name": "to_sl_matrix",
          "line": 306,
          "doc": "in row-major order \u2014 matching Streamline row-vector multiplication (v_row * M_sl).",
          "span": 8
        },
        {
          "name": "to_sl_dlss_mode",
          "line": 314,
          "doc": "",
          "span": 11
        },
        {
          "name": "get_executable_dir",
          "line": 325,
          "doc": "",
          "span": 6
        },
        {
          "name": "get_env_path_w",
          "line": 331,
          "doc": "",
          "span": 7
        },
        {
          "name": "collect_streamline_search_dirs",
          "line": 338,
          "doc": "",
          "span": 38
        },
        {
          "name": "find_file_in_dirs",
          "line": 376,
          "doc": "",
          "span": 10
        },
        {
          "name": "read_dll_file_version",
          "line": 386,
          "doc": "",
          "span": 18
        },
        {
          "name": "format_dll_version",
          "line": 404,
          "doc": "",
          "span": 6
        },
        {
          "name": "is_sl_214_or_newer",
          "line": 410,
          "doc": "Streamline 2.14+ inserted latency-ID slots in sl::chi::ICompute (+2 vtable shift).",
          "span": 4
        },
        {
          "name": "sl_log_callback",
          "line": 414,
          "doc": "",
          "span": 15
        },
        {
          "name": "append_unique_str",
          "line": 429,
          "doc": "",
          "span": 10
        },
        {
          "name": "StreamlineAdapter::reset_function_pointers",
          "line": 439,
          "doc": "",
          "span": 9
        },
        {
          "name": "StreamlineAdapter::load_and_init_core",
          "line": 448,
          "doc": "",
          "span": 133
        },
        {
          "name": "StreamlineAdapter::probe_supported_features",
          "line": 581,
          "doc": "",
          "span": 57
        },
        {
          "name": "StreamlineAdapter::preload_for_vulkan",
          "line": 638,
          "doc": "",
          "span": 19
        },
        {
          "name": "StreamlineAdapter::attach_vulkan_device",
          "line": 657,
          "doc": "",
          "span": 28
        },
        {
          "name": "StreamlineAdapter::initialize",
          "line": 685,
          "doc": "",
          "span": 26
        },
        {
          "name": "StreamlineAdapter::upgrade_swapchain",
          "line": 711,
          "doc": "",
          "span": 7
        },
        {
          "name": "StreamlineAdapter::apply_low_latency",
          "line": 718,
          "doc": "",
          "span": 23
        },
        {
          "name": "StreamlineAdapter::set_pcl_marker",
          "line": 741,
          "doc": "",
          "span": 9
        },
        {
          "name": "StreamlineAdapter::evaluate",
          "line": 750,
          "doc": "",
          "span": 212
        },
        {
          "name": "StreamlineAdapter::tag_hudless_for_present",
          "line": 962,
          "doc": "",
          "span": 28
        },
        {
          "name": "StreamlineAdapter::free_viewport_resources",
          "line": 990,
          "doc": "",
          "span": 18
        },
        {
          "name": "StreamlineAdapter::shutdown",
          "line": 1008,
          "doc": "",
          "span": 35
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/rhi/src/upscalers/streamline_adapter.hpp",
      "module": "engine/rhi",
      "lines": 159,
      "ext": ".hpp",
      "symbol_count": 3,
      "symbols": [
        {
          "name": "kind",
          "line": 53,
          "doc": "",
          "span": 4
        },
        {
          "name": "capabilities",
          "line": 57,
          "doc": "",
          "span": 30
        },
        {
          "name": "set_neural_render_config",
          "line": 87,
          "doc": "Updates optional DLSS 5 (kFeatureDLSS_NR) tuning parameters.",
          "span": 73
        }
      ],
      "deps": []
    },
    {
      "path": "engine/rhi/src/upscalers/upscaler_adapter.hpp",
      "module": "engine/rhi",
      "lines": 98,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core",
        "engine/rhi"
      ]
    },
    {
      "path": "engine/rhi/src/upscalers/upscaler_registry.cpp",
      "module": "engine/rhi",
      "lines": 353,
      "ext": ".cpp",
      "symbol_count": 24,
      "symbols": [
        {
          "name": "adapter_for_denoiser",
          "line": 10,
          "doc": "",
          "span": 12
        },
        {
          "name": "adapter_for_upscaler",
          "line": 22,
          "doc": "",
          "span": 14
        },
        {
          "name": "adapter_for_frame_gen",
          "line": 36,
          "doc": "",
          "span": 11
        },
        {
          "name": "selection_uses_adapter",
          "line": 47,
          "doc": "",
          "span": 8
        },
        {
          "name": "UpscalerRegistry::~UpscalerRegistry",
          "line": 55,
          "doc": "",
          "span": 4
        },
        {
          "name": "UpscalerRegistry::initialize",
          "line": 59,
          "doc": "",
          "span": 18
        },
        {
          "name": "UpscalerRegistry::preload_vulkan",
          "line": 77,
          "doc": "",
          "span": 5
        },
        {
          "name": "UpscalerRegistry::attach_vulkan",
          "line": 82,
          "doc": "",
          "span": 35
        },
        {
          "name": "UpscalerRegistry::merge_capabilities",
          "line": 117,
          "doc": "",
          "span": 4
        },
        {
          "name": "UpscalerRegistry::merge_adapter_capabilities",
          "line": 121,
          "doc": "",
          "span": 15
        },
        {
          "name": "UpscalerRegistry::resolve_selection",
          "line": 136,
          "doc": "",
          "span": 24
        },
        {
          "name": "UpscalerRegistry::release_stale_viewport_resources",
          "line": 160,
          "doc": "",
          "span": 26
        },
        {
          "name": "UpscalerRegistry::evaluate",
          "line": 186,
          "doc": "",
          "span": 74
        },
        {
          "name": "UpscalerRegistry::upgrade_swapchain",
          "line": 260,
          "doc": "",
          "span": 7
        },
        {
          "name": "UpscalerRegistry::tag_hudless_for_present",
          "line": 267,
          "doc": "",
          "span": 12
        },
        {
          "name": "UpscalerRegistry::begin_frame_low_latency",
          "line": 279,
          "doc": "",
          "span": 16
        },
        {
          "name": "UpscalerRegistry::set_reflex_marker",
          "line": 295,
          "doc": "",
          "span": 7
        },
        {
          "name": "UpscalerRegistry::set_neural_render_config",
          "line": 302,
          "doc": "",
          "span": 4
        },
        {
          "name": "UpscalerRegistry::neural_render_status",
          "line": 306,
          "doc": "",
          "span": 10
        },
        {
          "name": "UpscalerRegistry::free_viewport_resources",
          "line": 316,
          "doc": "",
          "span": 7
        },
        {
          "name": "UpscalerRegistry::shutdown",
          "line": 323,
          "doc": "",
          "span": 7
        },
        {
          "name": "UpscalerRegistry::adapter",
          "line": 330,
          "doc": "",
          "span": 9
        },
        {
          "name": "UpscalerRegistry::adapter",
          "line": 339,
          "doc": "",
          "span": 9
        },
        {
          "name": "UpscalerRegistry::diagnostic_summary",
          "line": 348,
          "doc": "",
          "span": 6
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/rhi/src/upscalers/upscaler_registry.hpp",
      "module": "engine/rhi",
      "lines": 127,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "engine/rhi/src/vulkan/vk_device.cpp",
      "module": "engine/rhi",
      "lines": 893,
      "ext": ".cpp",
      "symbol_count": 25,
      "symbols": [
        {
          "name": "VulkanDevice::~VulkanDevice",
          "line": 14,
          "doc": "",
          "span": 32
        },
        {
          "name": "VulkanDevice::initialize_presentation",
          "line": 46,
          "doc": "",
          "span": 25
        },
        {
          "name": "VulkanDevice::set_vsync",
          "line": 71,
          "doc": "",
          "span": 8
        },
        {
          "name": "VulkanDevice::set_texture_filter",
          "line": 79,
          "doc": "",
          "span": 86
        },
        {
          "name": "VulkanDevice::initialize_ray_tracing_and_upscalers",
          "line": 165,
          "doc": "",
          "span": 51
        },
        {
          "name": "VulkanDevice::ensure_rt_compute_pipelines",
          "line": 216,
          "doc": "",
          "span": 33
        },
        {
          "name": "VulkanDevice::sync_pending_rt_vertices",
          "line": 249,
          "doc": "",
          "span": 14
        },
        {
          "name": "VulkanDevice::resize",
          "line": 263,
          "doc": "",
          "span": 20
        },
        {
          "name": "VulkanDevice::set_neural_render_config",
          "line": 283,
          "doc": "",
          "span": 15
        },
        {
          "name": "VulkanDevice::neural_render_status",
          "line": 298,
          "doc": "",
          "span": 7
        },
        {
          "name": "VulkanDevice::set_ray_tracing_config",
          "line": 305,
          "doc": "",
          "span": 32
        },
        {
          "name": "VulkanDevice::resolve_rt_render_extent",
          "line": 337,
          "doc": "",
          "span": 12
        },
        {
          "name": "VulkanDevice::ray_tracing_status",
          "line": 349,
          "doc": "",
          "span": 21
        },
        {
          "name": "VulkanDevice::upload_rt_world_scene",
          "line": 370,
          "doc": "",
          "span": 9
        },
        {
          "name": "VulkanDevice::update_rt_frame_motion",
          "line": 379,
          "doc": "",
          "span": 8
        },
        {
          "name": "VulkanDevice::rt_scene_stats",
          "line": 387,
          "doc": "",
          "span": 4
        },
        {
          "name": "VulkanDevice::request_temporal_reset",
          "line": 391,
          "doc": "",
          "span": 6
        },
        {
          "name": "VulkanDevice::wait_idle",
          "line": 397,
          "doc": "",
          "span": 6
        },
        {
          "name": "VulkanDevice::create_command_pool_and_sync",
          "line": 403,
          "doc": "",
          "span": 33
        },
        {
          "name": "VulkanDevice::recover_failed_frame_sync",
          "line": 436,
          "doc": "",
          "span": 22
        },
        {
          "name": "VulkanDevice::recreate_swapchain",
          "line": 458,
          "doc": "",
          "span": 13
        },
        {
          "name": "VulkanDevice::init_pipeline_cache",
          "line": 471,
          "doc": "",
          "span": 44
        },
        {
          "name": "VulkanDevice::save_and_destroy_pipeline_cache",
          "line": 515,
          "doc": "",
          "span": 24
        },
        {
          "name": "create_vulkan_device",
          "line": 539,
          "doc": "",
          "span": 348
        },
        {
          "name": "create_vulkan_device",
          "line": 887,
          "doc": "",
          "span": 7
        }
      ],
      "deps": []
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
      "path": "engine/rhi/src/vulkan/vk_device_internal.hpp",
      "module": "engine/rhi",
      "lines": 834,
      "ext": ".hpp",
      "symbol_count": 28,
      "symbols": [
        {
          "name": "is_tile_based_vendor",
          "line": 42,
          "doc": "",
          "span": 37
        },
        {
          "name": "is_srgb_vk_format",
          "line": 79,
          "doc": "",
          "span": 11
        },
        {
          "name": "srgb_channel_to_linear",
          "line": 90,
          "doc": "",
          "span": 5
        },
        {
          "name": "build_skybox_vertices",
          "line": 95,
          "doc": "",
          "span": 25
        },
        {
          "name": "has_instance_layer",
          "line": 120,
          "doc": "",
          "span": 17
        },
        {
          "name": "has_instance_extension",
          "line": 137,
          "doc": "",
          "span": 20
        },
        {
          "name": "push_unique_extension",
          "line": 157,
          "doc": "",
          "span": 13
        },
        {
          "name": "vk_handle_to_void_ptr",
          "line": 170,
          "doc": "",
          "span": 1
        },
        {
          "name": "constexpr",
          "line": 171,
          "doc": "",
          "span": 7
        },
        {
          "name": "invert_mat4",
          "line": 178,
          "doc": "",
          "span": 31
        },
        {
          "name": "has_device_extension",
          "line": 209,
          "doc": "",
          "span": 21
        },
        {
          "name": "valid",
          "line": 230,
          "doc": "",
          "span": 8
        },
        {
          "name": "find_queue_families",
          "line": 238,
          "doc": "",
          "span": 29
        },
        {
          "name": "find_memory_type",
          "line": 267,
          "doc": "",
          "span": 12
        },
        {
          "name": "choose_depth_format",
          "line": 279,
          "doc": "",
          "span": 16
        },
        {
          "name": "choose_surface_format",
          "line": 295,
          "doc": "",
          "span": 15
        },
        {
          "name": "choose_composite_alpha",
          "line": 310,
          "doc": "",
          "span": 13
        },
        {
          "name": "is_rotated_90_or_270",
          "line": 323,
          "doc": "",
          "span": 5
        },
        {
          "name": "make_pre_transform_matrix",
          "line": 328,
          "doc": "",
          "span": 13
        },
        {
          "name": "create_native_surface",
          "line": 341,
          "doc": "",
          "span": 35
        },
        {
          "name": "has_native_surface_request",
          "line": 376,
          "doc": "",
          "span": 11
        },
        {
          "name": "choose_present_mode",
          "line": 387,
          "doc": "",
          "span": 22
        },
        {
          "name": "present_mode_name",
          "line": 409,
          "doc": "",
          "span": 68
        },
        {
          "name": "display_extent",
          "line": 477,
          "doc": "",
          "span": 4
        },
        {
          "name": "vsync_enabled",
          "line": 481,
          "doc": "",
          "span": 4
        },
        {
          "name": "texture_filter_linear",
          "line": 485,
          "doc": "",
          "span": 3
        },
        {
          "name": "texture_anisotropy",
          "line": 488,
          "doc": "",
          "span": 3
        },
        {
          "name": "last_frame_stats",
          "line": 491,
          "doc": "",
          "span": 344
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/rhi/src/vulkan/vk_frame_record.cpp",
      "module": "engine/rhi",
      "lines": 1236,
      "ext": ".cpp",
      "symbol_count": 4,
      "symbols": [
        {
          "name": "VulkanDevice::render_demo_frame",
          "line": 7,
          "doc": "",
          "span": 114
        },
        {
          "name": "VulkanDevice::record_world_buffer_uploads",
          "line": 121,
          "doc": "",
          "span": 161
        },
        {
          "name": "VulkanDevice::record_frame_commands",
          "line": 282,
          "doc": "",
          "span": 847
        },
        {
          "name": "VulkanDevice::record_rt_post_world_passes",
          "line": 1129,
          "doc": "",
          "span": 108
        }
      ],
      "deps": []
    },
    {
      "path": "engine/rhi/src/vulkan/vk_pipelines.cpp",
      "module": "engine/rhi",
      "lines": 745,
      "ext": ".cpp",
      "symbol_count": 6,
      "symbols": [
        {
          "name": "VulkanDevice::create_render_pass",
          "line": 20,
          "doc": "",
          "span": 57
        },
        {
          "name": "VulkanDevice::create_depth_resources",
          "line": 77,
          "doc": "",
          "span": 47
        },
        {
          "name": "VulkanDevice::create_swapchain_and_framebuffers",
          "line": 124,
          "doc": "",
          "span": 169
        },
        {
          "name": "VulkanDevice::build_diffuse_sampler_info",
          "line": 293,
          "doc": "",
          "span": 20
        },
        {
          "name": "VulkanDevice::create_world_skybox_sprite_pipelines",
          "line": 313,
          "doc": "",
          "span": 40
        },
        {
          "name": "VulkanDevice::create_graphics_pipelines",
          "line": 353,
          "doc": "",
          "span": 393
        }
      ],
      "deps": []
    },
    {
      "path": "engine/rhi/src/vulkan/vk_resources.cpp",
      "module": "engine/rhi",
      "lines": 1024,
      "ext": ".cpp",
      "symbol_count": 22,
      "symbols": [
        {
          "name": "VulkanDevice::flush_dynamic_buffers",
          "line": 7,
          "doc": "",
          "span": 70
        },
        {
          "name": "VulkanDevice::create_buffer",
          "line": 77,
          "doc": "",
          "span": 48
        },
        {
          "name": "VulkanDevice::upload_rgba8_texture",
          "line": 125,
          "doc": "",
          "span": 140
        },
        {
          "name": "VulkanDevice::create_texture_images_batch",
          "line": 265,
          "doc": "",
          "span": 333
        },
        {
          "name": "VulkanDevice::create_skybox_vertex_buffer",
          "line": 598,
          "doc": "",
          "span": 15
        },
        {
          "name": "VulkanDevice::destroy_gpu_texture",
          "line": 613,
          "doc": "",
          "span": 7
        },
        {
          "name": "VulkanDevice::destroy_world_resources",
          "line": 620,
          "doc": "",
          "span": 51
        },
        {
          "name": "VulkanDevice::destroy_skybox_resources",
          "line": 671,
          "doc": "",
          "span": 10
        },
        {
          "name": "VulkanDevice::destroy_dynamic_sprite_resources",
          "line": 681,
          "doc": "",
          "span": 21
        },
        {
          "name": "VulkanDevice::destroy_decal_resources",
          "line": 702,
          "doc": "",
          "span": 22
        },
        {
          "name": "VulkanDevice::destroy_dynamic_fx_resources",
          "line": 724,
          "doc": "",
          "span": 5
        },
        {
          "name": "VulkanDevice::destroy_dynamic_entity_model_textures",
          "line": 729,
          "doc": "",
          "span": 10
        },
        {
          "name": "VulkanDevice::destroy_dynamic_entity_resources",
          "line": 739,
          "doc": "",
          "span": 24
        },
        {
          "name": "VulkanDevice::destroy_viewmodel_resources",
          "line": 763,
          "doc": "",
          "span": 27
        },
        {
          "name": "VulkanDevice::ensure_scene_fx_resources",
          "line": 790,
          "doc": "",
          "span": 52
        },
        {
          "name": "VulkanDevice::destroy_scene_fx_resources",
          "line": 842,
          "doc": "",
          "span": 22
        },
        {
          "name": "VulkanDevice::ensure_hud_base_resources",
          "line": 864,
          "doc": "",
          "span": 64
        },
        {
          "name": "VulkanDevice::destroy_hud_resources",
          "line": 928,
          "doc": "",
          "span": 25
        },
        {
          "name": "VulkanDevice::destroy_sprite_resources",
          "line": 953,
          "doc": "",
          "span": 14
        },
        {
          "name": "VulkanDevice::destroy_swapchain_resources",
          "line": 967,
          "doc": "",
          "span": 16
        },
        {
          "name": "VulkanDevice::destroy_graphics_pipelines",
          "line": 983,
          "doc": "",
          "span": 20
        },
        {
          "name": "VulkanDevice::destroy_render_resources",
          "line": 1003,
          "doc": "",
          "span": 22
        }
      ],
      "deps": []
    },
    {
      "path": "engine/rhi/src/vulkan/vk_rt_accel.cpp",
      "module": "engine/rhi",
      "lines": 860,
      "ext": ".cpp",
      "symbol_count": 15,
      "symbols": [
        {
          "name": "make_identity_vk_transform",
          "line": 16,
          "doc": "",
          "span": 11
        },
        {
          "name": "VkRtContext::destroy_acceleration_structures",
          "line": 27,
          "doc": "",
          "span": 30
        },
        {
          "name": "VkRtContext::record_accel_to_accel_barrier",
          "line": 57,
          "doc": "",
          "span": 22
        },
        {
          "name": "VkRtContext::record_accel_to_compute_barrier",
          "line": 79,
          "doc": "",
          "span": 24
        },
        {
          "name": "VkRtContext::destroy_accel_struct",
          "line": 103,
          "doc": "",
          "span": 11
        },
        {
          "name": "VkRtContext::defer_destroy_accel_struct",
          "line": 114,
          "doc": "",
          "span": 10
        },
        {
          "name": "VkRtContext::allocate_scratch_slice",
          "line": 124,
          "doc": "",
          "span": 39
        },
        {
          "name": "VkRtContext::create_accel_struct_storage",
          "line": 163,
          "doc": "",
          "span": 38
        },
        {
          "name": "VkRtContext::build_static_world_blas",
          "line": 201,
          "doc": "",
          "span": 184
        },
        {
          "name": "VkRtContext::try_compact_static_blas",
          "line": 385,
          "doc": "",
          "span": 65
        },
        {
          "name": "VkRtContext::build_or_refit_dynamic_submodel_blas",
          "line": 450,
          "doc": "",
          "span": 113
        },
        {
          "name": "VkRtContext::build_or_refit_dynamic_entity_blas",
          "line": 563,
          "doc": "",
          "span": 97
        },
        {
          "name": "VkRtContext::build_tlas",
          "line": 660,
          "doc": "",
          "span": 128
        },
        {
          "name": "VkRtContext::try_compact_static_blas",
          "line": 788,
          "doc": "",
          "span": 6
        },
        {
          "name": "VkRtContext::record_acceleration_structure_builds",
          "line": 794,
          "doc": "",
          "span": 67
        }
      ],
      "deps": []
    },
    {
      "path": "engine/rhi/src/vulkan/vk_rt_buffers.cpp",
      "module": "engine/rhi",
      "lines": 845,
      "ext": ".cpp",
      "symbol_count": 25,
      "symbols": [
        {
          "name": "ranges_overlap",
          "line": 16,
          "doc": "",
          "span": 9
        },
        {
          "name": "VkRtContext::~VkRtContext",
          "line": 25,
          "doc": "",
          "span": 4
        },
        {
          "name": "VkRtContext::initialize",
          "line": 29,
          "doc": "",
          "span": 87
        },
        {
          "name": "VkRtContext::shutdown",
          "line": 116,
          "doc": "",
          "span": 48
        },
        {
          "name": "VkRtContext::streamline_vulkan_info",
          "line": 164,
          "doc": "",
          "span": 19
        },
        {
          "name": "VkRtContext::begin_frame_slot",
          "line": 183,
          "doc": "",
          "span": 8
        },
        {
          "name": "VkRtContext::request_temporal_reset",
          "line": 191,
          "doc": "",
          "span": 6
        },
        {
          "name": "VkRtContext::find_memory_type",
          "line": 197,
          "doc": "",
          "span": 12
        },
        {
          "name": "VkRtContext::align_up",
          "line": 209,
          "doc": "",
          "span": 5
        },
        {
          "name": "VkRtContext::get_buffer_device_address",
          "line": 214,
          "doc": "",
          "span": 17
        },
        {
          "name": "VkRtContext::get_acceleration_structure_device_address",
          "line": 231,
          "doc": "",
          "span": 14
        },
        {
          "name": "VkRtContext::create_rt_buffer",
          "line": 245,
          "doc": "",
          "span": 76
        },
        {
          "name": "VkRtContext::destroy_rt_buffer",
          "line": 321,
          "doc": "",
          "span": 14
        },
        {
          "name": "VkRtContext::defer_destroy_buffer",
          "line": 335,
          "doc": "",
          "span": 9
        },
        {
          "name": "VkRtContext::ensure_host_ssbo",
          "line": 344,
          "doc": "",
          "span": 34
        },
        {
          "name": "VkRtContext::ensure_default_scene_buffers",
          "line": 378,
          "doc": "",
          "span": 80
        },
        {
          "name": "VkRtContext::destroy_scene_buffers",
          "line": 458,
          "doc": "",
          "span": 23
        },
        {
          "name": "VkRtContext::flush_deferred_destroy_slot",
          "line": 481,
          "doc": "",
          "span": 18
        },
        {
          "name": "VkRtContext::upload_rt_world_scene",
          "line": 499,
          "doc": "",
          "span": 133
        },
        {
          "name": "VkRtContext::upload_world_vertices",
          "line": 632,
          "doc": "",
          "span": 37
        },
        {
          "name": "VkRtContext::update_world_vertex_slice",
          "line": 669,
          "doc": "",
          "span": 19
        },
        {
          "name": "VkRtContext::upload_dynamic_entity_vertices",
          "line": 688,
          "doc": "",
          "span": 34
        },
        {
          "name": "VkRtContext::update_rt_frame_motion",
          "line": 722,
          "doc": "",
          "span": 79
        },
        {
          "name": "VkRtContext::packed_material_hint",
          "line": 801,
          "doc": "",
          "span": 21
        },
        {
          "name": "VkRtContext::accel_stats",
          "line": 822,
          "doc": "",
          "span": 24
        }
      ],
      "deps": []
    },
    {
      "path": "engine/rhi/src/vulkan/vk_rt_context.hpp",
      "module": "engine/rhi",
      "lines": 686,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core",
        "engine/rhi"
      ]
    },
    {
      "path": "engine/rhi/src/vulkan/vk_rt_gbuffer.cpp",
      "module": "engine/rhi",
      "lines": 420,
      "ext": ".cpp",
      "symbol_count": 9,
      "symbols": [
        {
          "name": "VkRtContext::create_rt_image",
          "line": 16,
          "doc": "",
          "span": 97
        },
        {
          "name": "VkRtContext::destroy_rt_image",
          "line": 113,
          "doc": "",
          "span": 12
        },
        {
          "name": "VkRtContext::create_samplers",
          "line": 125,
          "doc": "",
          "span": 35
        },
        {
          "name": "VkRtContext::destroy_samplers",
          "line": 160,
          "doc": "",
          "span": 13
        },
        {
          "name": "VkRtContext::ensure_targets",
          "line": 173,
          "doc": "",
          "span": 124
        },
        {
          "name": "VkRtContext::destroy_targets",
          "line": 297,
          "doc": "",
          "span": 37
        },
        {
          "name": "VkRtContext::record_image_layout_transition",
          "line": 334,
          "doc": "",
          "span": 28
        },
        {
          "name": "VkRtContext::record_copy_image",
          "line": 362,
          "doc": "",
          "span": 38
        },
        {
          "name": "VkRtContext::record_compute_to_compute_barrier",
          "line": 400,
          "doc": "",
          "span": 21
        }
      ],
      "deps": []
    },
    {
      "path": "engine/rhi/src/vulkan/vk_rt_gbuffer_pass.cpp",
      "module": "engine/rhi",
      "lines": 1307,
      "ext": ".cpp",
      "symbol_count": 5,
      "symbols": [
        {
          "name": "VulkanDevice::destroy_rt_gbuffer_framebuffers",
          "line": 34,
          "doc": "",
          "span": 16
        },
        {
          "name": "VulkanDevice::destroy_rt_gbuffer_pass_resources",
          "line": 50,
          "doc": "",
          "span": 58
        },
        {
          "name": "VulkanDevice::ensure_rt_gbuffer_pass_resources",
          "line": 108,
          "doc": "",
          "span": 573
        },
        {
          "name": "VulkanDevice::record_rt_gbuffer_passes",
          "line": 681,
          "doc": "",
          "span": 579
        },
        {
          "name": "VulkanDevice::record_rt_hudless_swapchain_quad",
          "line": 1260,
          "doc": "",
          "span": 48
        }
      ],
      "deps": []
    },
    {
      "path": "engine/rhi/src/vulkan/vk_rt_pipelines.cpp",
      "module": "engine/rhi",
      "lines": 1034,
      "ext": ".cpp",
      "symbol_count": 20,
      "symbols": [
        {
          "name": "ceil_div",
          "line": 17,
          "doc": "",
          "span": 4
        },
        {
          "name": "make_sampled_image_info",
          "line": 21,
          "doc": "",
          "span": 8
        },
        {
          "name": "make_storage_image_info",
          "line": 29,
          "doc": "",
          "span": 8
        },
        {
          "name": "make_buffer_write",
          "line": 37,
          "doc": "",
          "span": 16
        },
        {
          "name": "make_image_write",
          "line": 53,
          "doc": "",
          "span": 18
        },
        {
          "name": "VkRtContext::mark_all_descriptors_dirty",
          "line": 71,
          "doc": "",
          "span": 6
        },
        {
          "name": "VkRtContext::ensure_descriptor_layouts_and_pool",
          "line": 77,
          "doc": "",
          "span": 183
        },
        {
          "name": "VkRtContext::destroy_descriptor_layouts_and_pool",
          "line": 260,
          "doc": "",
          "span": 27
        },
        {
          "name": "VkRtContext::create_compute_pipeline",
          "line": 287,
          "doc": "",
          "span": 53
        },
        {
          "name": "VkRtContext::create_compute_pipelines",
          "line": 340,
          "doc": "",
          "span": 9
        },
        {
          "name": "VkRtContext::destroy_compute_pipelines",
          "line": 349,
          "doc": "",
          "span": 13
        },
        {
          "name": "VkRtContext::has_compute_pipeline",
          "line": 362,
          "doc": "",
          "span": 5
        },
        {
          "name": "VkRtContext::all_compute_pipelines_ready",
          "line": 367,
          "doc": "",
          "span": 7
        },
        {
          "name": "VkRtContext::refresh_lighting_descriptor_set",
          "line": 374,
          "doc": "",
          "span": 79
        },
        {
          "name": "VkRtContext::refresh_svgf_and_composite_descriptor_sets",
          "line": 453,
          "doc": "",
          "span": 136
        },
        {
          "name": "VkRtContext::update_frame_uniforms",
          "line": 589,
          "doc": "",
          "span": 103
        },
        {
          "name": "VkRtContext::record_rt_lighting_pass",
          "line": 692,
          "doc": "",
          "span": 73
        },
        {
          "name": "VkRtContext::record_svgf_denoise_passes",
          "line": 765,
          "doc": "",
          "span": 152
        },
        {
          "name": "VkRtContext::record_composite_debug_pass",
          "line": 917,
          "doc": "",
          "span": 98
        },
        {
          "name": "VkRtContext::record_rt_passes",
          "line": 1015,
          "doc": "",
          "span": 20
        }
      ],
      "deps": []
    },
    {
      "path": "engine/rhi/src/vulkan/vk_scene_uploads.cpp",
      "module": "engine/rhi",
      "lines": 948,
      "ext": ".cpp",
      "symbol_count": 17,
      "symbols": [
        {
          "name": "VulkanDevice::upload_hud_font",
          "line": 7,
          "doc": "",
          "span": 4
        },
        {
          "name": "VulkanDevice::upload_ui_texture",
          "line": 11,
          "doc": "",
          "span": 37
        },
        {
          "name": "VulkanDevice::update_hud_vertices",
          "line": 48,
          "doc": "",
          "span": 13
        },
        {
          "name": "VulkanDevice::update_hud_batches",
          "line": 61,
          "doc": "",
          "span": 4
        },
        {
          "name": "VulkanDevice::upload_viewmodel",
          "line": 65,
          "doc": "",
          "span": 88
        },
        {
          "name": "VulkanDevice::update_viewmodel_vertices",
          "line": 153,
          "doc": "",
          "span": 12
        },
        {
          "name": "VulkanDevice::upload_dynamic_entity_textures",
          "line": 165,
          "doc": "",
          "span": 52
        },
        {
          "name": "VulkanDevice::update_dynamic_entities",
          "line": 217,
          "doc": "",
          "span": 93
        },
        {
          "name": "VulkanDevice::update_dynamic_sprites",
          "line": 310,
          "doc": "",
          "span": 73
        },
        {
          "name": "VulkanDevice::update_decals",
          "line": 383,
          "doc": "",
          "span": 62
        },
        {
          "name": "VulkanDevice::upload_world",
          "line": 445,
          "doc": "",
          "span": 264
        },
        {
          "name": "VulkanDevice::update_world_indices",
          "line": 709,
          "doc": "",
          "span": 18
        },
        {
          "name": "VulkanDevice::update_world_vertex_slice",
          "line": 727,
          "doc": "",
          "span": 50
        },
        {
          "name": "VulkanDevice::update_world_lightmap",
          "line": 777,
          "doc": "",
          "span": 24
        },
        {
          "name": "VulkanDevice::upload_skybox",
          "line": 801,
          "doc": "",
          "span": 54
        },
        {
          "name": "VulkanDevice::upload_sprites",
          "line": 855,
          "doc": "",
          "span": 78
        },
        {
          "name": "VulkanDevice::update_sprite_vertices",
          "line": 933,
          "doc": "",
          "span": 16
        }
      ],
      "deps": []
    },
    {
      "path": "engine/runtime/include/gsr/runtime/engine.hpp",
      "module": "engine/runtime",
      "lines": 1202,
      "ext": ".hpp",
      "symbol_count": 10,
      "symbols": [
        {
          "name": "place_player_goldsrc",
          "line": 272,
          "doc": "For test tools: puts a healthy player at an exact place.",
          "span": 58
        },
        {
          "name": "view_punch_angle_deg",
          "line": 330,
          "doc": "",
          "span": 8
        },
        {
          "name": "has_active_weapon_loop_sound",
          "line": 338,
          "doc": "",
          "span": 74
        },
        {
          "name": "is_multiplayer_active",
          "line": 412,
          "doc": "Hosting, connected or still connecting",
          "span": 39
        },
        {
          "name": "is_gameplay_overlay_open",
          "line": 451,
          "doc": "",
          "span": 38
        },
        {
          "name": "active_graphics_backend",
          "line": 489,
          "doc": "",
          "span": 3
        },
        {
          "name": "neural_render_status",
          "line": 492,
          "doc": "",
          "span": 3
        },
        {
          "name": "ray_tracing_caps",
          "line": 495,
          "doc": "",
          "span": 3
        },
        {
          "name": "ray_tracing_status",
          "line": 498,
          "doc": "",
          "span": 3
        },
        {
          "name": "rt_scene_stats",
          "line": 501,
          "doc": "",
          "span": 702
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
        "engine/runtime",
        "engine/ui",
        "engine/world"
      ]
    },
    {
      "path": "engine/runtime/include/gsr/runtime/engine_ffi.h",
      "module": "engine/runtime",
      "lines": 215,
      "ext": ".h",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "engine/runtime/include/gsr/runtime/npc_animation.hpp",
      "module": "engine/runtime",
      "lines": 30,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/world"
      ]
    },
    {
      "path": "engine/runtime/include/gsr/runtime/scripted_input.hpp",
      "module": "engine/runtime",
      "lines": 97,
      "ext": ".hpp",
      "symbol_count": 3,
      "symbols": [
        {
          "name": "start",
          "line": 48,
          "doc": "",
          "span": 6
        },
        {
          "name": "begin",
          "line": 54,
          "doc": "Call once per decision, then pass the result to `Engine::step_player` for every tick.",
          "span": 28
        },
        {
          "name": "look",
          "line": 82,
          "doc": "Turns the view to an absolute direction, in the convention of `yaw()` and `pitch()`.",
          "span": 16
        }
      ],
      "deps": [
        "engine/core",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/dialog_controller.cpp",
      "module": "engine/runtime",
      "lines": 861,
      "ext": ".cpp",
      "symbol_count": 17,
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
          "span": 5
        },
        {
          "name": "Engine::open_create_server_dialog",
          "line": 32,
          "doc": "",
          "span": 36
        },
        {
          "name": "server_search_text",
          "line": 68,
          "doc": "Shown while the list of a tab is being searched",
          "span": 7
        },
        {
          "name": "Engine::open_server_browser_dialog",
          "line": 75,
          "doc": "",
          "span": 36
        },
        {
          "name": "Engine::is_searching_servers",
          "line": 111,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::show_server_search_result",
          "line": 116,
          "doc": "Says how a search ended, and why the list is empty.",
          "span": 20
        },
        {
          "name": "Engine::open_join_room_code_dialog",
          "line": 136,
          "doc": "",
          "span": 8
        },
        {
          "name": "Engine::refresh_server_browser_rows",
          "line": 144,
          "doc": "",
          "span": 58
        },
        {
          "name": "Engine::handle_vgui_dialog_click",
          "line": 202,
          "doc": "",
          "span": 443
        },
        {
          "name": "Engine::handle_vgui_dialog_char",
          "line": 645,
          "doc": "",
          "span": 29
        },
        {
          "name": "Engine::handle_vgui_dialog_key",
          "line": 674,
          "doc": "",
          "span": 106
        },
        {
          "name": "Engine::handle_vgui_dialog_mouse_move",
          "line": 780,
          "doc": "",
          "span": 16
        },
        {
          "name": "Engine::handle_vgui_dialog_mouse_up",
          "line": 796,
          "doc": "",
          "span": 8
        },
        {
          "name": "Engine::handle_vgui_dialog_wheel",
          "line": 804,
          "doc": "",
          "span": 31
        },
        {
          "name": "Engine::handle_vgui_dialog_bind_capture",
          "line": 835,
          "doc": "",
          "span": 27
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
      "lines": 1139,
      "ext": ".cpp",
      "symbol_count": 40,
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
          "span": 15
        },
        {
          "name": "Engine::~Engine",
          "line": 188,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::initialize",
          "line": 193,
          "doc": "",
          "span": 125
        },
        {
          "name": "Engine::load_server_library",
          "line": 318,
          "doc": "",
          "span": 7
        },
        {
          "name": "Engine::load_client_library",
          "line": 325,
          "doc": "",
          "span": 8
        },
        {
          "name": "Engine::register_wad_bytes",
          "line": 333,
          "doc": "",
          "span": 20
        },
        {
          "name": "Engine::register_external_asset",
          "line": 353,
          "doc": "",
          "span": 16
        },
        {
          "name": "Engine::unregister_external_asset",
          "line": 369,
          "doc": "",
          "span": 13
        },
        {
          "name": "Engine::clear_registered_assets",
          "line": 382,
          "doc": "",
          "span": 14
        },
        {
          "name": "Engine::consume_external_changelevel",
          "line": 396,
          "doc": "",
          "span": 6
        },
        {
          "name": "Engine::step_world_sound_fx_and_sentences",
          "line": 402,
          "doc": "",
          "span": 205
        },
        {
          "name": "Engine::step_compat_bridges_and_changelevel",
          "line": 607,
          "doc": "",
          "span": 89
        },
        {
          "name": "Engine::resize",
          "line": 696,
          "doc": "",
          "span": 8
        },
        {
          "name": "Engine::tick_once",
          "line": 704,
          "doc": "",
          "span": 9
        },
        {
          "name": "Engine::shutdown",
          "line": 713,
          "doc": "",
          "span": 97
        },
        {
          "name": "Engine::serialize_save_state",
          "line": 810,
          "doc": "",
          "span": 29
        },
        {
          "name": "Engine::deserialize_save_state",
          "line": 839,
          "doc": "",
          "span": 154
        },
        {
          "name": "Engine::take_restored_view_angles",
          "line": 993,
          "doc": "",
          "span": 8
        },
        {
          "name": "Engine::save_game",
          "line": 1001,
          "doc": "",
          "span": 30
        },
        {
          "name": "Engine::has_save_slot",
          "line": 1031,
          "doc": "",
          "span": 13
        },
        {
          "name": "Engine::load_game",
          "line": 1044,
          "doc": "",
          "span": 65
        },
        {
          "name": "Engine::reload_after_failure",
          "line": 1109,
          "doc": "",
          "span": 31
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_ai_studio.cpp",
      "module": "engine/runtime",
      "lines": 703,
      "ext": ".cpp",
      "symbol_count": 16,
      "symbols": [
        {
          "name": "copy_ai_cstr",
          "line": 35,
          "doc": "",
          "span": 13
        },
        {
          "name": "Engine::register_active_ffi_instance",
          "line": 48,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::unregister_active_ffi_instance",
          "line": 53,
          "doc": "",
          "span": 7
        },
        {
          "name": "Engine::read_active_ai_studio_snapshot",
          "line": 60,
          "doc": "",
          "span": 10
        },
        {
          "name": "Engine::dispatch_active_ai_studio_command",
          "line": 70,
          "doc": "",
          "span": 9
        },
        {
          "name": "Engine::set_ai_debug_studio_open",
          "line": 79,
          "doc": "",
          "span": 15
        },
        {
          "name": "Engine::toggle_ai_debug_studio",
          "line": 94,
          "doc": "",
          "span": 7
        },
        {
          "name": "Engine::ai_debug_studio_cycle_bot",
          "line": 101,
          "doc": "",
          "span": 13
        },
        {
          "name": "Engine::ai_debug_studio_cycle_cam",
          "line": 114,
          "doc": "",
          "span": 13
        },
        {
          "name": "Engine::enqueue_ai_studio_command",
          "line": 127,
          "doc": "",
          "span": 7
        },
        {
          "name": "Engine::apply_ai_studio_command",
          "line": 134,
          "doc": "",
          "span": 167
        },
        {
          "name": "Engine::poll_ai_studio_bridge",
          "line": 301,
          "doc": "",
          "span": 43
        },
        {
          "name": "Engine::read_cached_ai_studio_snapshot",
          "line": 344,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::refresh_ai_studio_cached_snapshot",
          "line": 349,
          "doc": "",
          "span": 7
        },
        {
          "name": "Engine::update_ai_debug_studio_camera",
          "line": 356,
          "doc": "",
          "span": 62
        },
        {
          "name": "Engine::export_ai_studio_snapshot",
          "line": 418,
          "doc": "",
          "span": 286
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
      "lines": 845,
      "ext": ".cpp",
      "symbol_count": 22,
      "symbols": [
        {
          "name": "Engine::ensure_sound_loaded",
          "line": 31,
          "doc": "",
          "span": 78
        },
        {
          "name": "Engine::play_sound_auto",
          "line": 109,
          "doc": "",
          "span": 11
        },
        {
          "name": "Engine::set_main_menu_state",
          "line": 120,
          "doc": "",
          "span": 11
        },
        {
          "name": "Engine::toggle_console_overlay",
          "line": 131,
          "doc": "",
          "span": 11
        },
        {
          "name": "Engine::stop_weapon_loop_sounds",
          "line": 142,
          "doc": "",
          "span": 20
        },
        {
          "name": "Engine::update_weapon_loop_sounds",
          "line": 162,
          "doc": "",
          "span": 72
        },
        {
          "name": "Engine::push_pickup_notice",
          "line": 234,
          "doc": "",
          "span": 13
        },
        {
          "name": "Engine::play_ui_sound",
          "line": 247,
          "doc": "",
          "span": 14
        },
        {
          "name": "Engine::load_original_ui_resources",
          "line": 261,
          "doc": "",
          "span": 122
        },
        {
          "name": "Engine::clear_buy_preview_texture",
          "line": 383,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::update_buy_preview_texture",
          "line": 388,
          "doc": "",
          "span": 20
        },
        {
          "name": "Engine::toggle_buy_menu",
          "line": 408,
          "doc": "",
          "span": 22
        },
        {
          "name": "Engine::buy_menu_move",
          "line": 430,
          "doc": "",
          "span": 16
        },
        {
          "name": "Engine::can_buy_now",
          "line": 446,
          "doc": "",
          "span": 20
        },
        {
          "name": "Engine::buy_menu_select_number",
          "line": 466,
          "doc": "",
          "span": 138
        },
        {
          "name": "Engine::buy_menu_confirm",
          "line": 604,
          "doc": "",
          "span": 20
        },
        {
          "name": "Engine::toggle_team_menu",
          "line": 624,
          "doc": "",
          "span": 13
        },
        {
          "name": "Engine::team_menu_move",
          "line": 637,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::team_menu_select",
          "line": 642,
          "doc": "",
          "span": 76
        },
        {
          "name": "build_cs_overlay_hit_state",
          "line": 718,
          "doc": "",
          "span": 29
        },
        {
          "name": "Engine::handle_cs_overlay_mouse_move",
          "line": 747,
          "doc": "",
          "span": 40
        },
        {
          "name": "Engine::handle_cs_overlay_click",
          "line": 787,
          "doc": "",
          "span": 59
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime",
        "engine/ui"
      ]
    },
    {
      "path": "engine/runtime/src/engine_ballistics.cpp",
      "module": "engine/runtime",
      "lines": 990,
      "ext": ".cpp",
      "symbol_count": 9,
      "symbols": [
        {
          "name": "material_penetration_retention",
          "line": 24,
          "doc": "",
          "span": 23
        },
        {
          "name": "footstep_wavs_for_material",
          "line": 47,
          "doc": "",
          "span": 54
        },
        {
          "name": "is_knife_backstab",
          "line": 101,
          "doc": "",
          "span": 15
        },
        {
          "name": "Engine::toggle_nightvision",
          "line": 116,
          "doc": "",
          "span": 11
        },
        {
          "name": "Engine::load_surface_materials",
          "line": 127,
          "doc": "",
          "span": 33
        },
        {
          "name": "Engine::trace_ground_surface_material",
          "line": 160,
          "doc": "",
          "span": 12
        },
        {
          "name": "Engine::play_material_footstep",
          "line": 172,
          "doc": "",
          "span": 9
        },
        {
          "name": "Engine::step_player_hazards_and_footsteps",
          "line": 181,
          "doc": "",
          "span": 124
        },
        {
          "name": "Engine::execute_player_weapon_and_turret_fire",
          "line": 305,
          "doc": "",
          "span": 686
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_bot_debug.cpp",
      "module": "engine/runtime",
      "lines": 672,
      "ext": ".cpp",
      "symbol_count": 9,
      "symbols": [
        {
          "name": "lower_trim",
          "line": 24,
          "doc": "",
          "span": 11
        },
        {
          "name": "bot_anim_state_short_label",
          "line": 35,
          "doc": "",
          "span": 16
        },
        {
          "name": "Engine::resolve_watched_bot_index",
          "line": 51,
          "doc": "",
          "span": 19
        },
        {
          "name": "Engine::resolve_first_person_bot_ids",
          "line": 70,
          "doc": "",
          "span": 18
        },
        {
          "name": "Engine::trace_player_crosshair_ground_goldsrc",
          "line": 88,
          "doc": "",
          "span": 31
        },
        {
          "name": "Engine::configure_bot_pip_camera",
          "line": 119,
          "doc": "",
          "span": 91
        },
        {
          "name": "Engine::draw_bot_pip_hud_overlay",
          "line": 210,
          "doc": "",
          "span": 66
        },
        {
          "name": "Engine::append_bot_hitbox_debug_ribbons",
          "line": 276,
          "doc": "",
          "span": 52
        },
        {
          "name": "Engine::register_bot_debug_cvars_and_commands",
          "line": 328,
          "doc": "",
          "span": 345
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
      "lines": 529,
      "ext": ".cpp",
      "symbol_count": 16,
      "symbols": [
        {
          "name": "Engine::toggle_flashlight",
          "line": 30,
          "doc": "",
          "span": 13
        },
        {
          "name": "Engine::select_weapon",
          "line": 43,
          "doc": "",
          "span": 18
        },
        {
          "name": "Engine::select_weapon_slot",
          "line": 61,
          "doc": "",
          "span": 17
        },
        {
          "name": "Engine::cycle_weapon",
          "line": 78,
          "doc": "",
          "span": 15
        },
        {
          "name": "Engine::drop_active_weapon",
          "line": 93,
          "doc": "",
          "span": 42
        },
        {
          "name": "Engine::switch_last_weapon",
          "line": 135,
          "doc": "",
          "span": 12
        },
        {
          "name": "Engine::clear_kill_feed",
          "line": 147,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::push_kill_feed_entry",
          "line": 152,
          "doc": "",
          "span": 31
        },
        {
          "name": "Engine::tick_kill_feed",
          "line": 183,
          "doc": "",
          "span": 19
        },
        {
          "name": "Engine::apply_cs_match_events",
          "line": 202,
          "doc": "",
          "span": 175
        },
        {
          "name": "Engine::spawn_impact_sparks",
          "line": 377,
          "doc": "",
          "span": 35
        },
        {
          "name": "Engine::spawn_bubbles",
          "line": 412,
          "doc": "",
          "span": 24
        },
        {
          "name": "Engine::spawn_funnel",
          "line": 436,
          "doc": "",
          "span": 25
        },
        {
          "name": "Engine::spawn_debris_chunks",
          "line": 461,
          "doc": "",
          "span": 33
        },
        {
          "name": "Engine::spawn_bullet_decal",
          "line": 494,
          "doc": "",
          "span": 18
        },
        {
          "name": "Engine::spawn_explosion_fx",
          "line": 512,
          "doc": "",
          "span": 18
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_combat_damage.cpp",
      "module": "engine/runtime",
      "lines": 1204,
      "ext": ".cpp",
      "symbol_count": 12,
      "symbols": [
        {
          "name": "ray_intersects_aabb_g",
          "line": 22,
          "doc": "",
          "span": 33
        },
        {
          "name": "Engine::detonate_explosion",
          "line": 55,
          "doc": "",
          "span": 102
        },
        {
          "name": "Engine::release_wild_snarks",
          "line": 157,
          "doc": "The snarks of a broken nest. They live and bite like thrown ones, but they want the player.",
          "span": 15
        },
        {
          "name": "Engine::step_projectiles",
          "line": 172,
          "doc": "",
          "span": 463
        },
        {
          "name": "Engine::step_sparks_and_decals",
          "line": 635,
          "doc": "",
          "span": 306
        },
        {
          "name": "Engine::trigger_screen_flash",
          "line": 941,
          "doc": "",
          "span": 7
        },
        {
          "name": "Engine::apply_damage",
          "line": 948,
          "doc": "",
          "span": 41
        },
        {
          "name": "Engine::active_net_weapon_code",
          "line": 989,
          "doc": "",
          "span": 9
        },
        {
          "name": "Engine::active_net_weapon_id",
          "line": 998,
          "doc": "",
          "span": 31
        },
        {
          "name": "Engine::apply_cs_damage",
          "line": 1029,
          "doc": "",
          "span": 42
        },
        {
          "name": "Engine::drop_cs_death_gear",
          "line": 1071,
          "doc": "",
          "span": 42
        },
        {
          "name": "Engine::respawn_player",
          "line": 1113,
          "doc": "",
          "span": 92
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
      "symbol_count": 1,
      "symbols": [
        {
          "name": "Engine::register_default_cvars_and_commands",
          "line": 31,
          "doc": "",
          "span": 1087
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_cs_commands.cpp",
      "module": "engine/runtime",
      "lines": 346,
      "ext": ".cpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "Engine::register_cs_gameplay_commands",
          "line": 32,
          "doc": "",
          "span": 315
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_cs_rounds.cpp",
      "module": "engine/runtime",
      "lines": 226,
      "ext": ".cpp",
      "symbol_count": 6,
      "symbols": [
        {
          "name": "Engine::follows_server_round",
          "line": 13,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::round_of_server",
          "line": 18,
          "doc": "The server tells its time once a second. In between the clock goes on here.",
          "span": 19
        },
        {
          "name": "Engine::end_cs_round_here",
          "line": 37,
          "doc": "A bomb or the hostages decide a round. On a server only the host may say so, and the server ends the round for everybody.",
          "span": 6
        },
        {
          "name": "Engine::step_cs_round",
          "line": 43,
          "doc": "",
          "span": 51
        },
        {
          "name": "Engine::show_new_round_phase",
          "line": 94,
          "doc": "",
          "span": 17
        },
        {
          "name": "Engine::reset_cs_round_spawn",
          "line": 111,
          "doc": "",
          "span": 116
        }
      ],
      "deps": [
        "engine/core",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_ffi.cpp",
      "module": "engine/runtime",
      "lines": 309,
      "ext": ".cpp",
      "symbol_count": 13,
      "symbols": [
        {
          "name": "clear_err",
          "line": 32,
          "doc": "",
          "span": 6
        },
        {
          "name": "write_err",
          "line": 38,
          "doc": "",
          "span": 11
        },
        {
          "name": "copy_cstr",
          "line": 49,
          "doc": "",
          "span": 11
        },
        {
          "name": "ascii_iequals",
          "line": 60,
          "doc": "",
          "span": 14
        },
        {
          "name": "path_from_utf8",
          "line": 74,
          "doc": "",
          "span": 9
        },
        {
          "name": "count_bsp_maps_in_mod",
          "line": 83,
          "doc": "",
          "span": 41
        },
        {
          "name": "gsr_ffi_version",
          "line": 124,
          "doc": "",
          "span": 8
        },
        {
          "name": "gsr_ffi_default_launch_options",
          "line": 132,
          "doc": "",
          "span": 20
        },
        {
          "name": "gsr_ffi_probe_mod",
          "line": 152,
          "doc": "",
          "span": 31
        },
        {
          "name": "gsr_ffi_run_headless_smoke",
          "line": 183,
          "doc": "",
          "span": 38
        },
        {
          "name": "gsr_ffi_launch_desktop",
          "line": 221,
          "doc": "",
          "span": 74
        },
        {
          "name": "gsr_ffi_get_ai_studio_snapshot",
          "line": 295,
          "doc": "",
          "span": 7
        },
        {
          "name": "gsr_ffi_send_ai_studio_command",
          "line": 302,
          "doc": "",
          "span": 8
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
      "lines": 1036,
      "ext": ".cpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "Engine::step_player",
          "line": 30,
          "doc": "",
          "span": 1007
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_guest_rules.cpp",
      "module": "engine/runtime",
      "lines": 32,
      "ext": ".cpp",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "Engine::why_not_as_guest",
          "line": 12,
          "doc": "",
          "span": 16
        },
        {
          "name": "Engine::leave_server_of_others",
          "line": 28,
          "doc": "Whoever starts a game of their own says goodbye first. Else the server would go on moving the player on the wrong map.",
          "span": 5
        }
      ],
      "deps": [
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_internal.hpp",
      "module": "engine/runtime",
      "lines": 450,
      "ext": ".hpp",
      "symbol_count": 14,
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
          "span": 8
        },
        {
          "name": "resolve_case_insensitive_in_dir",
          "line": 47,
          "doc": "Case-insensitive relative path resolution inside a host directory (fixes mixed-case assets on Linux/Android).",
          "span": 77
        },
        {
          "name": "decode_wad_bytes_into",
          "line": 124,
          "doc": "",
          "span": 21
        },
        {
          "name": "scan_wads_in_vfs",
          "line": 145,
          "doc": "",
          "span": 19
        },
        {
          "name": "scan_wads_in_directory",
          "line": 164,
          "doc": "",
          "span": 29
        },
        {
          "name": "load_asset_bytes",
          "line": 193,
          "doc": "",
          "span": 30
        },
        {
          "name": "generate_procedural_desert_skybox",
          "line": 223,
          "doc": "Generates a crisp procedural 6-sided Black Mesa canyon/desert skybox when no external TGA exists.",
          "span": 86
        },
        {
          "name": "generate_glow_sprite_texture",
          "line": 309,
          "doc": "",
          "span": 24
        },
        {
          "name": "normalize_sound_clip_path",
          "line": 333,
          "doc": "",
          "span": 16
        },
        {
          "name": "cs_weapon_buy_category",
          "line": 349,
          "doc": "",
          "span": 12
        },
        {
          "name": "sanitize_hd_texture_stem",
          "line": 361,
          "doc": "",
          "span": 20
        },
        {
          "name": "apply_hd_world_texture_overrides",
          "line": 381,
          "doc": "",
          "span": 30
        },
        {
          "name": "apply_hd_mdl_texture_overrides",
          "line": 411,
          "doc": "",
          "span": 40
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_keybinds.cpp",
      "module": "engine/runtime",
      "lines": 392,
      "ext": ".cpp",
      "symbol_count": 21,
      "symbols": [
        {
          "name": "normalize_bind_key_name",
          "line": 33,
          "doc": "",
          "span": 17
        },
        {
          "name": "build_release_command_for_bind",
          "line": 50,
          "doc": "",
          "span": 33
        },
        {
          "name": "Engine::reset_default_key_binds",
          "line": 83,
          "doc": "",
          "span": 54
        },
        {
          "name": "Engine::bind_key",
          "line": 137,
          "doc": "",
          "span": 12
        },
        {
          "name": "Engine::unbind_key",
          "line": 149,
          "doc": "",
          "span": 14
        },
        {
          "name": "Engine::is_console_key",
          "line": 163,
          "doc": "The console key works everywhere: in the menu, in a dialog and in the console itself. A key that types something only types there.",
          "span": 7
        },
        {
          "name": "Engine::unbind_all_keys",
          "line": 170,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::get_key_binding",
          "line": 175,
          "doc": "",
          "span": 6
        },
        {
          "name": "Engine::serialize_key_bindings",
          "line": 181,
          "doc": "",
          "span": 16
        },
        {
          "name": "Engine::serialize_config_cfg",
          "line": 197,
          "doc": "",
          "span": 7
        },
        {
          "name": "Engine::handle_key_event",
          "line": 204,
          "doc": "",
          "span": 31
        },
        {
          "name": "Engine::handle_mouse_wheel",
          "line": 235,
          "doc": "",
          "span": 11
        },
        {
          "name": "Engine::clear_held_key_binds",
          "line": 246,
          "doc": "",
          "span": 10
        },
        {
          "name": "Engine::take_bound_view_angle_delta",
          "line": 256,
          "doc": "",
          "span": 13
        },
        {
          "name": "Engine::execute_command",
          "line": 269,
          "doc": "",
          "span": 4
        },
        {
          "name": "Engine::console_append_char",
          "line": 273,
          "doc": "",
          "span": 8
        },
        {
          "name": "Engine::console_backspace",
          "line": 281,
          "doc": "",
          "span": 7
        },
        {
          "name": "Engine::console_autocomplete_input",
          "line": 288,
          "doc": "",
          "span": 66
        },
        {
          "name": "Engine::console_history_navigate",
          "line": 354,
          "doc": "",
          "span": 19
        },
        {
          "name": "Engine::console_submit_input",
          "line": 373,
          "doc": "",
          "span": 13
        },
        {
          "name": "Engine::console_clear_input",
          "line": 386,
          "doc": "",
          "span": 7
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_lighting_fx.cpp",
      "module": "engine/runtime",
      "lines": 998,
      "ext": ".cpp",
      "symbol_count": 16,
      "symbols": [
        {
          "name": "safe_norm3",
          "line": 23,
          "doc": "",
          "span": 14
        },
        {
          "name": "Engine::sample_entity_ambient_rgb",
          "line": 37,
          "doc": "",
          "span": 22
        },
        {
          "name": "Engine::sample_entity_ambient_packed",
          "line": 59,
          "doc": "",
          "span": 4
        },
        {
          "name": "Engine::load_and_upload_sprites",
          "line": 63,
          "doc": "",
          "span": 205
        },
        {
          "name": "Engine::apply_world_sim_visual_events",
          "line": 268,
          "doc": "",
          "span": 49
        },
        {
          "name": "Engine::update_world_sprites_and_lightmaps",
          "line": 317,
          "doc": "",
          "span": 163
        },
        {
          "name": "Engine::populate_frame_lighting_and_fx",
          "line": 480,
          "doc": "",
          "span": 197
        },
        {
          "name": "Engine::spawn_surface_decal",
          "line": 677,
          "doc": "",
          "span": 106
        },
        {
          "name": "Engine::marks_yup",
          "line": 783,
          "doc": "",
          "span": 10
        },
        {
          "name": "Engine::keep_newest_marks",
          "line": 793,
          "doc": "",
          "span": 7
        },
        {
          "name": "Engine::move_marks_with_things",
          "line": 800,
          "doc": "A hole in a door goes along when the door opens, and one in a window is gone with the glass",
          "span": 28
        },
        {
          "name": "Engine::clear_traces_of_fight",
          "line": 828,
          "doc": "What a fight leaves behind. The logos of the players stay.",
          "span": 11
        },
        {
          "name": "Engine::spawn_blood_decal",
          "line": 839,
          "doc": "",
          "span": 4
        },
        {
          "name": "Engine::spawn_spray_decal",
          "line": 843,
          "doc": "",
          "span": 4
        },
        {
          "name": "Engine::spawn_blood_fx",
          "line": 847,
          "doc": "",
          "span": 71
        },
        {
          "name": "Engine::append_beam_ribbon_quads",
          "line": 918,
          "doc": "",
          "span": 81
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_mp_features.cpp",
      "module": "engine/runtime",
      "lines": 480,
      "ext": ".cpp",
      "symbol_count": 12,
      "symbols": [
        {
          "name": "trim_cfg_sv",
          "line": 24,
          "doc": "",
          "span": 6
        },
        {
          "name": "tokenize_cfg_line",
          "line": 30,
          "doc": "",
          "span": 27
        },
        {
          "name": "is_safe_legacy_bind_key",
          "line": 57,
          "doc": "",
          "span": 7
        },
        {
          "name": "is_safe_legacy_bind_cmd",
          "line": 64,
          "doc": "",
          "span": 33
        },
        {
          "name": "Engine::set_voice_push_to_talk",
          "line": 97,
          "doc": "",
          "span": 14
        },
        {
          "name": "Engine::step_voice_rcon_and_chat",
          "line": 111,
          "doc": "",
          "span": 53
        },
        {
          "name": "Engine::collect_spectator_targets",
          "line": 164,
          "doc": "",
          "span": 38
        },
        {
          "name": "Engine::cycle_spectator_target",
          "line": 202,
          "doc": "",
          "span": 17
        },
        {
          "name": "Engine::update_spectator_camera",
          "line": 219,
          "doc": "",
          "span": 88
        },
        {
          "name": "Engine::try_spray_decal",
          "line": 307,
          "doc": "",
          "span": 69
        },
        {
          "name": "Engine::load_active_mapcycle_entries",
          "line": 376,
          "doc": "",
          "span": 26
        },
        {
          "name": "Engine::import_legacy_goldsrc_cfg_if_needed",
          "line": 402,
          "doc": "",
          "span": 79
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
      "lines": 1049,
      "ext": ".cpp",
      "symbol_count": 42,
      "symbols": [
        {
          "name": "Engine::push_local_voice_pcm",
          "line": 42,
          "doc": "",
          "span": 9
        },
        {
          "name": "Engine::host_lan_server",
          "line": 51,
          "doc": "",
          "span": 93
        },
        {
          "name": "is_numeric_ipv4_host",
          "line": 144,
          "doc": "",
          "span": 12
        },
        {
          "name": "Engine::poll_async_dns_connect",
          "line": 156,
          "doc": "",
          "span": 59
        },
        {
          "name": "Engine::connect_to_server",
          "line": 215,
          "doc": "",
          "span": 71
        },
        {
          "name": "Engine::disconnect_multiplayer",
          "line": 286,
          "doc": "",
          "span": 25
        },
        {
          "name": "Engine::discover_installed_mods",
          "line": 311,
          "doc": "",
          "span": 122
        },
        {
          "name": "Engine::cycle_spectator_cam_mode",
          "line": 433,
          "doc": "",
          "span": 12
        },
        {
          "name": "Engine::steam_autodetect_enabled",
          "line": 445,
          "doc": "cycle_spectator_target moved to engine_mp_features.cpp (supports both remote humans & bots)",
          "span": 10
        },
        {
          "name": "Engine::discover_steam_halflife_root",
          "line": 455,
          "doc": "",
          "span": 61
        },
        {
          "name": "Engine::active_backend_display_name",
          "line": 516,
          "doc": "",
          "span": 9
        },
        {
          "name": "Engine::format_system_diagnostics",
          "line": 525,
          "doc": "",
          "span": 33
        },
        {
          "name": "Engine::capture_bug_report",
          "line": 558,
          "doc": "",
          "span": 29
        },
        {
          "name": "Engine::build_github_bug_url",
          "line": 587,
          "doc": "",
          "span": 60
        },
        {
          "name": "Engine::is_hl1_campaign_map",
          "line": 647,
          "doc": "",
          "span": 19
        },
        {
          "name": "Engine::send_chat_message",
          "line": 666,
          "doc": "",
          "span": 10
        },
        {
          "name": "Engine::open_chat_input",
          "line": 676,
          "doc": "",
          "span": 6
        },
        {
          "name": "Engine::chat_input_append_char",
          "line": 682,
          "doc": "",
          "span": 7
        },
        {
          "name": "Engine::chat_input_backspace",
          "line": 689,
          "doc": "",
          "span": 6
        },
        {
          "name": "Engine::chat_input_submit",
          "line": 695,
          "doc": "",
          "span": 11
        },
        {
          "name": "Engine::chat_input_cancel",
          "line": 706,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::start_lan_scan",
          "line": 711,
          "doc": "",
          "span": 4
        },
        {
          "name": "Engine::scan_internet_servers",
          "line": 715,
          "doc": "",
          "span": 15
        },
        {
          "name": "Engine::probe_server_addresses",
          "line": 730,
          "doc": "",
          "span": 4
        },
        {
          "name": "Engine::load_multiplayer_stores",
          "line": 734,
          "doc": "",
          "span": 4
        },
        {
          "name": "Engine::save_multiplayer_stores",
          "line": 738,
          "doc": "",
          "span": 4
        },
        {
          "name": "Engine::generate_active_invite_code",
          "line": 742,
          "doc": "",
          "span": 22
        },
        {
          "name": "Engine::join_by_invite_code",
          "line": 764,
          "doc": "",
          "span": 9
        },
        {
          "name": "Engine::multiplayer_status_summary",
          "line": 773,
          "doc": "",
          "span": 23
        },
        {
          "name": "Engine::downloaded_maps_dir",
          "line": 796,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::save_and_load_downloaded_map",
          "line": 801,
          "doc": "",
          "span": 14
        },
        {
          "name": "Engine::begin_server_map_download",
          "line": 815,
          "doc": "The current server map is missing locally: try the verified cache, then FastDL, then in-band UDP.",
          "span": 24
        },
        {
          "name": "Engine::begin_inband_map_download",
          "line": 839,
          "doc": "",
          "span": 9
        },
        {
          "name": "Engine::step_server_map_download",
          "line": 848,
          "doc": "",
          "span": 11
        },
        {
          "name": "Engine::follow_server_map",
          "line": 859,
          "doc": "Loads the map of the server we are connected to, and downloads it first if it is missing.",
          "span": 25
        },
        {
          "name": "Engine::step_frame",
          "line": 884,
          "doc": "",
          "span": 10
        },
        {
          "name": "Engine::step_network_only",
          "line": 894,
          "doc": "",
          "span": 19
        },
        {
          "name": "Engine::tell_server_about_items",
          "line": 913,
          "doc": "The server decides about health, armor, ammo and the long jump module. So it has to know what lies on the map.",
          "span": 19
        },
        {
          "name": "Engine::poll_server_lists",
          "line": 932,
          "doc": "Shows servers in the open server list as soon as they answer, and keeps the selected one selected.",
          "span": 22
        },
        {
          "name": "Engine::note_connection_end",
          "line": 954,
          "doc": "",
          "span": 9
        },
        {
          "name": "Engine::take_connection_notice",
          "line": 963,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::drain_net_client_events",
          "line": 968,
          "doc": "",
          "span": 82
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_npc_fx.cpp",
      "module": "engine/runtime",
      "lines": 58,
      "ext": ".cpp",
      "symbol_count": 3,
      "symbols": [
        {
          "name": "Engine::show_fights_of_soldiers",
          "line": 13,
          "doc": "",
          "span": 27
        },
        {
          "name": "Engine::warn_of_grenades",
          "line": 40,
          "doc": "Soldiers run from a grenade when it is about to explode. Call before the world moves on.",
          "span": 8
        },
        {
          "name": "Engine::pick_sentence",
          "line": 48,
          "doc": "One of NAME0, NAME1 and so on. Empty when there is none, or when somebody else speaks.",
          "span": 11
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_other_players.cpp",
      "module": "engine/runtime",
      "lines": 211,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "enters_body",
          "line": 20,
          "doc": "Where a line enters an upright box around `center`, as a part of the line. 1 when it misses.",
          "span": 28
        },
        {
          "name": "Engine::other_players",
          "line": 48,
          "doc": "Everybody but this player. Our own server also sends our bots back to us, and those are drawn from `cs_match_` already.",
          "span": 7
        },
        {
          "name": "Engine::effects",
          "line": 55,
          "doc": "",
          "span": 11
        },
        {
          "name": "Engine::body_on_line",
          "line": 66,
          "doc": "The first living player on a line. For a shot of this player, the bots of our own game have a better test of their own.",
          "span": 22
        },
        {
          "name": "Engine::laser_dot_of_other",
          "line": 88,
          "doc": "",
          "span": 12
        },
        {
          "name": "Engine::show_shot_of_other",
          "line": 100,
          "doc": "A shot that is there at once: the beam of a Tau or Gluon gun, bullets, or the swing of a crowbar.",
          "span": 53
        },
        {
          "name": "Engine::show_projectile_of_other",
          "line": 153,
          "doc": "Rockets, grenades and all else that flies or lies around. The server says when one starts, and when and where it ends.",
          "span": 44
        },
        {
          "name": "Engine::hits_other_player",
          "line": 197,
          "doc": "Something of this player touches another one. The server knows that as well, and counts the damage.",
          "span": 15
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_remote_mdl_cache.cpp",
      "module": "engine/runtime",
      "lines": 516,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "Engine::resolve_remote_player_model_candidates",
          "line": 32,
          "doc": "",
          "span": 62
        },
        {
          "name": "Engine::ensure_remote_player_model_loaded",
          "line": 94,
          "doc": "",
          "span": 48
        },
        {
          "name": "Engine::classify_weapon_grip",
          "line": 142,
          "doc": "",
          "span": 38
        },
        {
          "name": "Engine::weapon_pose",
          "line": 180,
          "doc": "",
          "span": 10
        },
        {
          "name": "Engine::resolve_held_weapon_model_candidates",
          "line": 190,
          "doc": "",
          "span": 120
        },
        {
          "name": "Engine::resolve_held_weapon_mdl",
          "line": 310,
          "doc": "",
          "span": 14
        },
        {
          "name": "Engine::get_or_load_world_mdl",
          "line": 324,
          "doc": "",
          "span": 170
        },
        {
          "name": "Engine::rebuild_dynamic_entity_texture_atlas",
          "line": 494,
          "doc": "",
          "span": 23
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_remote_models.cpp",
      "module": "engine/runtime",
      "lines": 1038,
      "ext": ".cpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "Engine::update_remote_player_meshes",
          "line": 35,
          "doc": "",
          "span": 1004
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_render.cpp",
      "module": "engine/runtime",
      "lines": 938,
      "ext": ".cpp",
      "symbol_count": 3,
      "symbols": [
        {
          "name": "Engine::active_zoom_fov",
          "line": 30,
          "doc": "",
          "span": 6
        },
        {
          "name": "Engine::look_scale",
          "line": 36,
          "doc": "",
          "span": 6
        },
        {
          "name": "Engine::render_frame",
          "line": 42,
          "doc": "",
          "span": 897
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_rt_scene.cpp",
      "module": "engine/runtime",
      "lines": 637,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "pack_rgba8",
          "line": 21,
          "doc": "",
          "span": 7
        },
        {
          "name": "encode_oct_normal",
          "line": 28,
          "doc": "",
          "span": 14
        },
        {
          "name": "wrap_angle_delta_rad",
          "line": 42,
          "doc": "",
          "span": 8
        },
        {
          "name": "camera_forward_yup",
          "line": 50,
          "doc": "",
          "span": 11
        },
        {
          "name": "Engine::build_and_upload_rt_world_scene",
          "line": 61,
          "doc": "",
          "span": 363
        },
        {
          "name": "Engine::upload_world_vertex_slice_tracked",
          "line": 424,
          "doc": "",
          "span": 35
        },
        {
          "name": "Engine::resolve_dynamic_entity_prev_positions",
          "line": 459,
          "doc": "",
          "span": 58
        },
        {
          "name": "Engine::submit_rt_frame_motion",
          "line": 517,
          "doc": "",
          "span": 121
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_story.cpp",
      "module": "engine/runtime",
      "lines": 149,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "scan_seconds",
          "line": 24,
          "doc": "",
          "span": 6
        },
        {
          "name": "Engine::show_title",
          "line": 30,
          "doc": "",
          "span": 20
        },
        {
          "name": "Engine::hud_titles",
          "line": 50,
          "doc": "",
          "span": 24
        },
        {
          "name": "Engine::place_map_decals",
          "line": 74,
          "doc": "",
          "span": 23
        },
        {
          "name": "Engine::show_map_decals",
          "line": 97,
          "doc": "",
          "span": 14
        },
        {
          "name": "Engine::show_told_map_decals",
          "line": 111,
          "doc": "Those of a saved game: some have appeared by then, and some not yet",
          "span": 10
        },
        {
          "name": "Engine::shown_map_decal_count",
          "line": 121,
          "doc": "",
          "span": 4
        },
        {
          "name": "Engine::step_story",
          "line": 125,
          "doc": "",
          "span": 25
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_vgui_menus.cpp",
      "module": "engine/runtime",
      "lines": 1349,
      "ext": ".cpp",
      "symbol_count": 30,
      "symbols": [
        {
          "name": "parse_vox_modifier_group",
          "line": 24,
          "doc": "",
          "span": 36
        },
        {
          "name": "strip_motd_html_to_text",
          "line": 60,
          "doc": "",
          "span": 39
        },
        {
          "name": "build_rt_ui_caps",
          "line": 99,
          "doc": "",
          "span": 45
        },
        {
          "name": "Engine::parse_goldsrc_sentence_tokens",
          "line": 144,
          "doc": "=============================================================================",
          "span": 126
        },
        {
          "name": "Engine::load_sentences_from_text",
          "line": 270,
          "doc": "",
          "span": 22
        },
        {
          "name": "Engine::enqueue_sentence_or_vox",
          "line": 292,
          "doc": "",
          "span": 49
        },
        {
          "name": "Engine::open_options_dialog",
          "line": 341,
          "doc": "=============================================================================",
          "span": 65
        },
        {
          "name": "Engine::sync_options_keybinds",
          "line": 406,
          "doc": "",
          "span": 71
        },
        {
          "name": "Engine::set_options_dialog_slider",
          "line": 477,
          "doc": "",
          "span": 19
        },
        {
          "name": "Engine::select_options_dialog_dropdown_item",
          "line": 496,
          "doc": "",
          "span": 45
        },
        {
          "name": "Engine::apply_options_dialog_to_cvars",
          "line": 541,
          "doc": "",
          "span": 68
        },
        {
          "name": "Engine::adjust_options_dialog_row",
          "line": 609,
          "doc": "",
          "span": 109
        },
        {
          "name": "Engine::load_map_motd",
          "line": 718,
          "doc": "",
          "span": 45
        },
        {
          "name": "Engine::open_motd_dialog",
          "line": 763,
          "doc": "",
          "span": 20
        },
        {
          "name": "Engine::open_class_menu",
          "line": 783,
          "doc": "",
          "span": 12
        },
        {
          "name": "Engine::class_menu_move",
          "line": 795,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::class_menu_select",
          "line": 800,
          "doc": "",
          "span": 16
        },
        {
          "name": "Engine::toggle_radio_menu",
          "line": 816,
          "doc": "",
          "span": 20
        },
        {
          "name": "Engine::radio_menu_move",
          "line": 836,
          "doc": "",
          "span": 7
        },
        {
          "name": "Engine::radio_menu_select",
          "line": 843,
          "doc": "",
          "span": 51
        },
        {
          "name": "Engine::collect_bucket_entries",
          "line": 894,
          "doc": "=============================================================================",
          "span": 21
        },
        {
          "name": "Engine::handle_fastswitch_slot_key",
          "line": 915,
          "doc": "",
          "span": 32
        },
        {
          "name": "Engine::cycle_fastswitch_preview",
          "line": 947,
          "doc": "",
          "span": 41
        },
        {
          "name": "Engine::confirm_fastswitch_preview",
          "line": 988,
          "doc": "",
          "span": 27
        },
        {
          "name": "Engine::cancel_fastswitch_preview",
          "line": 1015,
          "doc": "",
          "span": 7
        },
        {
          "name": "Engine::populate_crosshair_and_menu_hud",
          "line": 1022,
          "doc": "",
          "span": 42
        },
        {
          "name": "Engine::console_scroll",
          "line": 1064,
          "doc": "=============================================================================",
          "span": 6
        },
        {
          "name": "Engine::collect_console_argument_candidates",
          "line": 1070,
          "doc": "",
          "span": 47
        },
        {
          "name": "Engine::compute_console_autocomplete_hint",
          "line": 1117,
          "doc": "",
          "span": 25
        },
        {
          "name": "Engine::register_music_and_menu_commands",
          "line": 1142,
          "doc": "",
          "span": 208
        }
      ],
      "deps": [
        "engine/audio",
        "engine/core",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_viewmodel.cpp",
      "module": "engine/runtime",
      "lines": 290,
      "ext": ".cpp",
      "symbol_count": 7,
      "symbols": [
        {
          "name": "Engine::should_mirror_viewmodel_x",
          "line": 14,
          "doc": "",
          "span": 10
        },
        {
          "name": "Engine::upload_active_viewmodel",
          "line": 24,
          "doc": "",
          "span": 137
        },
        {
          "name": "Engine::viewmodel_anim_input",
          "line": 161,
          "doc": "",
          "span": 26
        },
        {
          "name": "Engine::viewmodel_plays_action_sound",
          "line": 187,
          "doc": "",
          "span": 17
        },
        {
          "name": "Engine::play_viewmodel_event_sounds",
          "line": 204,
          "doc": "",
          "span": 8
        },
        {
          "name": "Engine::play_weapon_sound",
          "line": 212,
          "doc": "",
          "span": 8
        },
        {
          "name": "Engine::update_viewmodel_animation",
          "line": 220,
          "doc": "",
          "span": 71
        }
      ],
      "deps": [
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/engine_world_assets.cpp",
      "module": "engine/runtime",
      "lines": 727,
      "ext": ".cpp",
      "symbol_count": 6,
      "symbols": [
        {
          "name": "Engine::update_pvs_if_needed",
          "line": 30,
          "doc": "",
          "span": 123
        },
        {
          "name": "Engine::update_animated_studios",
          "line": 153,
          "doc": "",
          "span": 216
        },
        {
          "name": "Engine::refresh_mod_from_assets",
          "line": 369,
          "doc": "",
          "span": 126
        },
        {
          "name": "Engine::read_registered_asset",
          "line": 495,
          "doc": "",
          "span": 22
        },
        {
          "name": "Engine::read_ui_asset_bytes",
          "line": 517,
          "doc": "",
          "span": 90
        },
        {
          "name": "Engine::unload_world",
          "line": 607,
          "doc": "",
          "span": 121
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
      "lines": 1325,
      "ext": ".cpp",
      "symbol_count": 9,
      "symbols": [
        {
          "name": "free_place_near",
          "line": 33,
          "doc": "`origin` itself, or a place close to it where a player is not stuck.",
          "span": 18
        },
        {
          "name": "Engine::load_bundled_testchamber",
          "line": 51,
          "doc": "",
          "span": 5
        },
        {
          "name": "Engine::set_game_folder",
          "line": 56,
          "doc": "",
          "span": 99
        },
        {
          "name": "Engine::mount_hd_pack",
          "line": 155,
          "doc": "",
          "span": 12
        },
        {
          "name": "Engine::start_new_game",
          "line": 167,
          "doc": "",
          "span": 18
        },
        {
          "name": "Engine::start_hazard_course",
          "line": 185,
          "doc": "",
          "span": 11
        },
        {
          "name": "Engine::load_bsp_file",
          "line": 196,
          "doc": "",
          "span": 32
        },
        {
          "name": "Engine::load_and_upload_skybox",
          "line": 228,
          "doc": "",
          "span": 44
        },
        {
          "name": "Engine::load_bsp_memory",
          "line": 272,
          "doc": "",
          "span": 1054
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/runtime/src/npc_animation.cpp",
      "module": "engine/runtime",
      "lines": 234,
      "ext": ".cpp",
      "symbol_count": 14,
      "symbols": [
        {
          "name": "length_of",
          "line": 38,
          "doc": "",
          "span": 5
        },
        {
          "name": "with_mark",
          "line": 43,
          "doc": "One of the animations with this mark. Those with a higher weight come more often.",
          "span": 16
        },
        {
          "name": "with_mark",
          "line": 59,
          "doc": "",
          "span": 7
        },
        {
          "name": "with_name",
          "line": 66,
          "doc": "",
          "span": 8
        },
        {
          "name": "with_word",
          "line": 74,
          "doc": "The first animation whose name contains one of these words, or the first one at all",
          "span": 13
        },
        {
          "name": "key_of",
          "line": 87,
          "doc": "",
          "span": 6
        },
        {
          "name": "lying_pose",
          "line": 93,
          "doc": "A body that lies on the map from the start. Its key `pose` is a number from the list of its kind.",
          "span": 18
        },
        {
          "name": "turret_animation",
          "line": 111,
          "doc": "A turret comes out when it has an enemy, and folds up again without one.",
          "span": 19
        },
        {
          "name": "soldier_animation",
          "line": 130,
          "doc": "What a soldier does, apart from walking and dying",
          "span": 21
        },
        {
          "name": "attack_animation",
          "line": 151,
          "doc": "",
          "span": 7
        },
        {
          "name": "idle_animation",
          "line": 158,
          "doc": "",
          "span": 9
        },
        {
          "name": "next_animation",
          "line": 167,
          "doc": "",
          "span": 31
        },
        {
          "name": "npc_pace_of",
          "line": 198,
          "doc": "",
          "span": 13
        },
        {
          "name": "step_npc_animation",
          "line": 211,
          "doc": "",
          "span": 24
        }
      ],
      "deps": [
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "engine/ui/include/gsr/ui/hud_hl1_weapons.hpp",
      "module": "engine/ui",
      "lines": 53,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/ui"
      ]
    },
    {
      "path": "engine/ui/include/gsr/ui/hud_renderer.hpp",
      "module": "engine/ui",
      "lines": 423,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/ui"
      ]
    },
    {
      "path": "engine/ui/include/gsr/ui/multiplayer_dialogs.hpp",
      "module": "engine/ui",
      "lines": 220,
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
      "path": "engine/ui/include/gsr/ui/rt_options_model.hpp",
      "module": "engine/ui",
      "lines": 249,
      "ext": ".hpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "cycle_rt_option_row",
          "line": 213,
          "doc": "",
          "span": 4
        },
        {
          "name": "format_rt_status_badge",
          "line": 217,
          "doc": "",
          "span": 4
        },
        {
          "name": "row_view",
          "line": 221,
          "doc": "",
          "span": 4
        },
        {
          "name": "build_rows",
          "line": 225,
          "doc": "",
          "span": 4
        },
        {
          "name": "serialize_cvar_commands",
          "line": 229,
          "doc": "",
          "span": 4
        },
        {
          "name": "serialize_cvar_script",
          "line": 233,
          "doc": "",
          "span": 4
        },
        {
          "name": "load_from_console",
          "line": 237,
          "doc": "",
          "span": 4
        },
        {
          "name": "apply_to_console",
          "line": 241,
          "doc": "",
          "span": 9
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/ui/include/gsr/ui/ui_font.hpp",
      "module": "engine/ui",
      "lines": 49,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/ui/include/gsr/ui/ui_widgets.hpp",
      "module": "engine/ui",
      "lines": 177,
      "ext": ".hpp",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "contains",
          "line": 18,
          "doc": "",
          "span": 32
        },
        {
          "name": "modern_ui_theme",
          "line": 50,
          "doc": "",
          "span": 128
        }
      ],
      "deps": [
        "engine/core",
        "engine/ui"
      ]
    },
    {
      "path": "engine/ui/include/gsr/ui/vgui_options_menus.hpp",
      "module": "engine/ui",
      "lines": 175,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core",
        "engine/ui"
      ]
    },
    {
      "path": "engine/ui/src/hud_goldsrc.cpp",
      "module": "engine/ui",
      "lines": 901,
      "ext": ".cpp",
      "symbol_count": 4,
      "symbols": [
        {
          "name": "snap_px",
          "line": 17,
          "doc": "",
          "span": 4
        },
        {
          "name": "to_lower_str",
          "line": 21,
          "doc": "",
          "span": 9
        },
        {
          "name": "find_weapon_aux_sprite",
          "line": 30,
          "doc": "",
          "span": 16
        },
        {
          "name": "HudRenderer::draw_goldsrc_hud",
          "line": 46,
          "doc": "",
          "span": 856
        }
      ],
      "deps": [
        "engine/ui"
      ]
    },
    {
      "path": "engine/ui/src/hud_hl1_weapons.cpp",
      "module": "engine/ui",
      "lines": 385,
      "ext": ".cpp",
      "symbol_count": 9,
      "symbols": [
        {
          "name": "snap_px",
          "line": 12,
          "doc": "",
          "span": 4
        },
        {
          "name": "to_lower_ascii",
          "line": 16,
          "doc": "",
          "span": 9
        },
        {
          "name": "weapon_has_no_ammo_bar",
          "line": 25,
          "doc": "",
          "span": 7
        },
        {
          "name": "lookup_weapon_card_sprite",
          "line": 32,
          "doc": "",
          "span": 27
        },
        {
          "name": "draw_goldsrc_ammo_bar",
          "line": 59,
          "doc": "",
          "span": 32
        },
        {
          "name": "parse_weapon_hud_sprite_defs",
          "line": 91,
          "doc": "",
          "span": 30
        },
        {
          "name": "hl1_weapon_intentionally_no_crosshair",
          "line": 121,
          "doc": "",
          "span": 14
        },
        {
          "name": "draw_hl1_crosshair",
          "line": 135,
          "doc": "",
          "span": 60
        },
        {
          "name": "draw_hl1_weapon_buckets",
          "line": 195,
          "doc": "",
          "span": 191
        }
      ],
      "deps": [
        "engine/ui"
      ]
    },
    {
      "path": "engine/ui/src/hud_menus.cpp",
      "module": "engine/ui",
      "lines": 315,
      "ext": ".cpp",
      "symbol_count": 4,
      "symbols": [
        {
          "name": "compute_menu_layout",
          "line": 28,
          "doc": "",
          "span": 48
        },
        {
          "name": "HudRenderer::draw_main_menu",
          "line": 76,
          "doc": "",
          "span": 118
        },
        {
          "name": "HudRenderer::hit_test_main_menu",
          "line": 194,
          "doc": "",
          "span": 10
        },
        {
          "name": "HudRenderer::draw_console_overlay",
          "line": 204,
          "doc": "",
          "span": 112
        }
      ],
      "deps": [
        "engine/ui"
      ]
    },
    {
      "path": "engine/ui/src/hud_renderer.cpp",
      "module": "engine/ui",
      "lines": 1062,
      "ext": ".cpp",
      "symbol_count": 36,
      "symbols": [
        {
          "name": "snap_px",
          "line": 17,
          "doc": "",
          "span": 6
        },
        {
          "name": "compute_goldsrc_hud_scale",
          "line": 23,
          "doc": "",
          "span": 16
        },
        {
          "name": "parse_hud_txt",
          "line": 39,
          "doc": "",
          "span": 32
        },
        {
          "name": "HudRenderer::HudRenderer",
          "line": 71,
          "doc": "",
          "span": 6
        },
        {
          "name": "resolve_death_notice_weapon",
          "line": 77,
          "doc": "",
          "span": 114
        },
        {
          "name": "sort_scoreboard_entries",
          "line": 191,
          "doc": "",
          "span": 9
        },
        {
          "name": "HudRenderer::set_hud_sprite_entries",
          "line": 200,
          "doc": "",
          "span": 22
        },
        {
          "name": "HudRenderer::find_hud_sprite",
          "line": 222,
          "doc": "",
          "span": 19
        },
        {
          "name": "HudRenderer::build_bitmap_font_atlas",
          "line": 241,
          "doc": "",
          "span": 10
        },
        {
          "name": "HudRenderer::measure_text",
          "line": 251,
          "doc": "",
          "span": 4
        },
        {
          "name": "HudRenderer::clip_text",
          "line": 255,
          "doc": "",
          "span": 4
        },
        {
          "name": "HudRenderer::push_clip_rect",
          "line": 259,
          "doc": "",
          "span": 25
        },
        {
          "name": "HudRenderer::pop_clip_rect",
          "line": 284,
          "doc": "",
          "span": 6
        },
        {
          "name": "HudRenderer::clear_clip_rects",
          "line": 290,
          "doc": "",
          "span": 4
        },
        {
          "name": "HudRenderer::begin_frame",
          "line": 294,
          "doc": "",
          "span": 26
        },
        {
          "name": "HudRenderer::push_quad",
          "line": 320,
          "doc": "",
          "span": 52
        },
        {
          "name": "HudRenderer::draw_rect",
          "line": 372,
          "doc": "",
          "span": 6
        },
        {
          "name": "HudRenderer::draw_outline_rect",
          "line": 378,
          "doc": "",
          "span": 4
        },
        {
          "name": "HudRenderer::draw_textured_rect",
          "line": 382,
          "doc": "",
          "span": 10
        },
        {
          "name": "HudRenderer::draw_text",
          "line": 392,
          "doc": "",
          "span": 32
        },
        {
          "name": "HudRenderer::draw_vgui_window",
          "line": 424,
          "doc": "",
          "span": 4
        },
        {
          "name": "HudRenderer::draw_vgui_panel",
          "line": 428,
          "doc": "",
          "span": 4
        },
        {
          "name": "HudRenderer::draw_vgui_button",
          "line": 432,
          "doc": "",
          "span": 4
        },
        {
          "name": "HudRenderer::draw_hud_sprite",
          "line": 436,
          "doc": "",
          "span": 17
        },
        {
          "name": "HudRenderer::draw_hud_number",
          "line": 453,
          "doc": "",
          "span": 29
        },
        {
          "name": "HudRenderer::draw_crosshair",
          "line": 482,
          "doc": "",
          "span": 14
        },
        {
          "name": "HudRenderer::draw_cs_radar",
          "line": 496,
          "doc": "",
          "span": 60
        },
        {
          "name": "HudRenderer::draw_cs_objective_icons",
          "line": 556,
          "doc": "",
          "span": 55
        },
        {
          "name": "HudRenderer::draw_action_progress_bar",
          "line": 611,
          "doc": "",
          "span": 22
        },
        {
          "name": "HudRenderer::draw_voice_indicators",
          "line": 633,
          "doc": "",
          "span": 45
        },
        {
          "name": "compute_cs_buy_menu_geom",
          "line": 678,
          "doc": "",
          "span": 24
        },
        {
          "name": "HudRenderer::hit_test_cs_buy_menu",
          "line": 702,
          "doc": "",
          "span": 24
        },
        {
          "name": "HudRenderer::hit_test_cs_team_menu",
          "line": 726,
          "doc": "",
          "span": 18
        },
        {
          "name": "HudRenderer::draw_cs_buy_menu_vgui",
          "line": 744,
          "doc": "",
          "span": 167
        },
        {
          "name": "HudRenderer::draw_cs_team_menu_vgui",
          "line": 911,
          "doc": "",
          "span": 25
        },
        {
          "name": "HudRenderer::draw_scoreboard_vgui",
          "line": 936,
          "doc": "",
          "span": 127
        }
      ],
      "deps": [
        "engine/ui"
      ]
    },
    {
      "path": "engine/ui/src/multiplayer_dialogs.cpp",
      "module": "engine/ui",
      "lines": 865,
      "ext": ".cpp",
      "symbol_count": 17,
      "symbols": [
        {
          "name": "contains",
          "line": 19,
          "doc": "",
          "span": 5
        },
        {
          "name": "compute_ui_scale",
          "line": 24,
          "doc": "",
          "span": 5
        },
        {
          "name": "contains_ci",
          "line": 29,
          "doc": "",
          "span": 17
        },
        {
          "name": "truncate_str",
          "line": 46,
          "doc": "",
          "span": 10
        },
        {
          "name": "draw_close_x",
          "line": 56,
          "doc": "=============================================================================",
          "span": 4
        },
        {
          "name": "draw_vgui_tab",
          "line": 60,
          "doc": "",
          "span": 4
        },
        {
          "name": "draw_vgui_checkbox",
          "line": 64,
          "doc": "",
          "span": 18
        },
        {
          "name": "draw_vgui_radio",
          "line": 82,
          "doc": "",
          "span": 15
        },
        {
          "name": "draw_vgui_textbox",
          "line": 97,
          "doc": "",
          "span": 64
        },
        {
          "name": "compute_create_server_layout",
          "line": 161,
          "doc": "",
          "span": 79
        },
        {
          "name": "draw_stepper_val",
          "line": 240,
          "doc": "",
          "span": 12
        },
        {
          "name": "draw_create_server_dialog",
          "line": 252,
          "doc": "",
          "span": 137
        },
        {
          "name": "hit_test_create_server_dialog",
          "line": 389,
          "doc": "",
          "span": 85
        },
        {
          "name": "filter_and_sort_server_rows",
          "line": 474,
          "doc": "=============================================================================",
          "span": 75
        },
        {
          "name": "compute_server_browser_layout",
          "line": 549,
          "doc": "",
          "span": 71
        },
        {
          "name": "draw_server_browser_dialog",
          "line": 620,
          "doc": "",
          "span": 185
        },
        {
          "name": "hit_test_server_browser_dialog",
          "line": 805,
          "doc": "",
          "span": 61
        }
      ],
      "deps": [
        "engine/ui"
      ]
    },
    {
      "path": "engine/ui/src/rt_options_model.cpp",
      "module": "engine/ui",
      "lines": 819,
      "ext": ".cpp",
      "symbol_count": 40,
      "symbols": [
        {
          "name": "normalize_token_lower",
          "line": 38,
          "doc": "",
          "span": 19
        },
        {
          "name": "canonical_denoiser_token",
          "line": 57,
          "doc": "",
          "span": 9
        },
        {
          "name": "canonical_upscaler_token",
          "line": 66,
          "doc": "",
          "span": 9
        },
        {
          "name": "canonical_quality_token",
          "line": 75,
          "doc": "",
          "span": 9
        },
        {
          "name": "canonical_frame_gen_token",
          "line": 84,
          "doc": "",
          "span": 8
        },
        {
          "name": "canonical_reflex_token",
          "line": 92,
          "doc": "",
          "span": 7
        },
        {
          "name": "wrap_index",
          "line": 99,
          "doc": "",
          "span": 6
        },
        {
          "name": "cycle_token_choices",
          "line": 105,
          "doc": "",
          "span": 23
        },
        {
          "name": "any_upscaler_available",
          "line": 128,
          "doc": "",
          "span": 4
        },
        {
          "name": "any_frame_gen_available",
          "line": 132,
          "doc": "",
          "span": 4
        },
        {
          "name": "short_denoiser_badge",
          "line": 136,
          "doc": "",
          "span": 8
        },
        {
          "name": "short_upscaler_badge",
          "line": 144,
          "doc": "",
          "span": 7
        },
        {
          "name": "short_fg_badge",
          "line": 151,
          "doc": "",
          "span": 6
        },
        {
          "name": "row_meta",
          "line": 157,
          "doc": "",
          "span": 10
        },
        {
          "name": "rt_option_cvar_name",
          "line": 167,
          "doc": "",
          "span": 4
        },
        {
          "name": "rt_option_label",
          "line": 171,
          "doc": "",
          "span": 4
        },
        {
          "name": "rt_option_description",
          "line": 175,
          "doc": "",
          "span": 4
        },
        {
          "name": "rt_option_triggers_temporal_reset",
          "line": 179,
          "doc": "",
          "span": 4
        },
        {
          "name": "format_rt_mode_label",
          "line": 183,
          "doc": "",
          "span": 8
        },
        {
          "name": "format_rt_debug_label",
          "line": 191,
          "doc": "",
          "span": 16
        },
        {
          "name": "format_rt_denoiser_label",
          "line": 207,
          "doc": "",
          "span": 9
        },
        {
          "name": "format_upscaler_label",
          "line": 216,
          "doc": "",
          "span": 9
        },
        {
          "name": "format_upscaler_quality_label",
          "line": 225,
          "doc": "",
          "span": 9
        },
        {
          "name": "format_frame_gen_label",
          "line": 234,
          "doc": "",
          "span": 8
        },
        {
          "name": "format_reflex_label",
          "line": 242,
          "doc": "",
          "span": 7
        },
        {
          "name": "normalize_rt_option_token",
          "line": 249,
          "doc": "",
          "span": 40
        },
        {
          "name": "rt_caps_can_trace",
          "line": 289,
          "doc": "",
          "span": 4
        },
        {
          "name": "resolve_effective_denoiser_token",
          "line": 293,
          "doc": "",
          "span": 21
        },
        {
          "name": "resolve_effective_upscaler_token",
          "line": 314,
          "doc": "",
          "span": 14
        },
        {
          "name": "resolve_effective_frame_gen_token",
          "line": 328,
          "doc": "",
          "span": 13
        },
        {
          "name": "is_rt_option_row_interactive",
          "line": 341,
          "doc": "",
          "span": 33
        },
        {
          "name": "cycle_rt_option_row",
          "line": 374,
          "doc": "",
          "span": 105
        },
        {
          "name": "format_rt_status_badge",
          "line": 479,
          "doc": "",
          "span": 110
        },
        {
          "name": "build_rt_option_row_view",
          "line": 589,
          "doc": "",
          "span": 141
        },
        {
          "name": "build_rt_option_rows",
          "line": 730,
          "doc": "",
          "span": 11
        },
        {
          "name": "serialize_rt_option_cvar_command",
          "line": 741,
          "doc": "",
          "span": 24
        },
        {
          "name": "serialize_rt_cvar_commands",
          "line": 765,
          "doc": "",
          "span": 9
        },
        {
          "name": "serialize_rt_cvar_script",
          "line": 774,
          "doc": "",
          "span": 8
        },
        {
          "name": "load_rt_options_from_console",
          "line": 782,
          "doc": "",
          "span": 15
        },
        {
          "name": "apply_rt_options_to_console",
          "line": 797,
          "doc": "",
          "span": 23
        }
      ],
      "deps": [
        "engine/core",
        "engine/ui"
      ]
    },
    {
      "path": "engine/ui/src/ui_font.cpp",
      "module": "engine/ui",
      "lines": 806,
      "ext": ".cpp",
      "symbol_count": 10,
      "symbols": [
        {
          "name": "line",
          "line": 30,
          "doc": "",
          "span": 4
        },
        {
          "name": "quad",
          "line": 34,
          "doc": "",
          "span": 4
        },
        {
          "name": "dot",
          "line": 38,
          "doc": "",
          "span": 5
        },
        {
          "name": "oval",
          "line": 43,
          "doc": "Smooth 4-quadrant oval from (cx - rx, cy - ry) to (cx + rx, cy + ry)",
          "span": 9
        },
        {
          "name": "dist_to_segment",
          "line": 52,
          "doc": "",
          "span": 13
        },
        {
          "name": "dist_to_prim",
          "line": 65,
          "doc": "",
          "span": 20
        },
        {
          "name": "define_glyph",
          "line": 85,
          "doc": "",
          "span": 567
        },
        {
          "name": "build_proportional_ui_font_atlas",
          "line": 652,
          "doc": "",
          "span": 82
        },
        {
          "name": "measure_ui_text_width",
          "line": 734,
          "doc": "",
          "span": 29
        },
        {
          "name": "clip_ui_text_to_px",
          "line": 763,
          "doc": "",
          "span": 44
        }
      ],
      "deps": [
        "engine/ui"
      ]
    },
    {
      "path": "engine/ui/src/ui_widgets.cpp",
      "module": "engine/ui",
      "lines": 450,
      "ext": ".cpp",
      "symbol_count": 17,
      "symbols": [
        {
          "name": "snap_px",
          "line": 10,
          "doc": "",
          "span": 4
        },
        {
          "name": "slider_value_box_w",
          "line": 14,
          "doc": "",
          "span": 4
        },
        {
          "name": "slider_track_hit_rect",
          "line": 18,
          "doc": "",
          "span": 9
        },
        {
          "name": "draw_modern_outline",
          "line": 27,
          "doc": "",
          "span": 17
        },
        {
          "name": "draw_modern_window",
          "line": 44,
          "doc": "",
          "span": 45
        },
        {
          "name": "draw_modern_panel",
          "line": 89,
          "doc": "",
          "span": 16
        },
        {
          "name": "draw_modern_button",
          "line": 105,
          "doc": "",
          "span": 35
        },
        {
          "name": "draw_modern_tab",
          "line": 140,
          "doc": "",
          "span": 34
        },
        {
          "name": "slider_norm_from_mouse_x",
          "line": 174,
          "doc": "",
          "span": 8
        },
        {
          "name": "draw_modern_slider",
          "line": 182,
          "doc": "",
          "span": 56
        },
        {
          "name": "draw_modern_toggle",
          "line": 238,
          "doc": "",
          "span": 39
        },
        {
          "name": "draw_modern_dropdown",
          "line": 277,
          "doc": "",
          "span": 38
        },
        {
          "name": "compute_modern_dropdown_menu_rect",
          "line": 315,
          "doc": "",
          "span": 16
        },
        {
          "name": "draw_modern_dropdown_menu",
          "line": 331,
          "doc": "",
          "span": 40
        },
        {
          "name": "hit_test_modern_dropdown_menu",
          "line": 371,
          "doc": "",
          "span": 20
        },
        {
          "name": "draw_modern_keybind_badge",
          "line": 391,
          "doc": "",
          "span": 35
        },
        {
          "name": "draw_modern_scrollbar",
          "line": 426,
          "doc": "",
          "span": 25
        }
      ],
      "deps": [
        "engine/ui"
      ]
    },
    {
      "path": "engine/ui/src/vgui_options_menus.cpp",
      "module": "engine/ui",
      "lines": 1053,
      "ext": ".cpp",
      "symbol_count": 26,
      "symbols": [
        {
          "name": "snap_px",
          "line": 14,
          "doc": "",
          "span": 73
        },
        {
          "name": "match_rt_features_preset",
          "line": 87,
          "doc": "",
          "span": 14
        },
        {
          "name": "fmt_pct",
          "line": 101,
          "doc": "",
          "span": 6
        },
        {
          "name": "fmt_f2",
          "line": 107,
          "doc": "",
          "span": 6
        },
        {
          "name": "crosshair_color_label",
          "line": 113,
          "doc": "",
          "span": 9
        },
        {
          "name": "format_rhi_display",
          "line": 122,
          "doc": "",
          "span": 9
        },
        {
          "name": "build_options_rows",
          "line": 131,
          "doc": "",
          "span": 146
        },
        {
          "name": "compute_options_layout",
          "line": 277,
          "doc": "",
          "span": 90
        },
        {
          "name": "draw_live_crosshair_preview",
          "line": 367,
          "doc": "",
          "span": 58
        },
        {
          "name": "compute_motd_layout",
          "line": 425,
          "doc": "",
          "span": 51
        },
        {
          "name": "options_tab_row_count",
          "line": 476,
          "doc": "",
          "span": 12
        },
        {
          "name": "format_rt_features_preset_label",
          "line": 488,
          "doc": "",
          "span": 19
        },
        {
          "name": "cycle_rt_features_preset",
          "line": 507,
          "doc": "",
          "span": 22
        },
        {
          "name": "draw_options_dialog",
          "line": 529,
          "doc": "",
          "span": 197
        },
        {
          "name": "compute_options_slider_drag_norm",
          "line": 726,
          "doc": "",
          "span": 12
        },
        {
          "name": "hit_test_options_dialog",
          "line": 738,
          "doc": "",
          "span": 96
        },
        {
          "name": "draw_motd_dialog",
          "line": 834,
          "doc": "",
          "span": 38
        },
        {
          "name": "hit_test_motd_dialog",
          "line": 872,
          "doc": "",
          "span": 14
        },
        {
          "name": "cs_radio_menu_items",
          "line": 886,
          "doc": "",
          "span": 9
        },
        {
          "name": "cs_radio_menu_title",
          "line": 895,
          "doc": "",
          "span": 9
        },
        {
          "name": "cs_class_model_name",
          "line": 904,
          "doc": "",
          "span": 11
        },
        {
          "name": "cs_class_display_label",
          "line": 915,
          "doc": "",
          "span": 19
        },
        {
          "name": "draw_cs_class_menu_vgui",
          "line": 934,
          "doc": "",
          "span": 37
        },
        {
          "name": "draw_cs_radio_menu_vgui",
          "line": 971,
          "doc": "",
          "span": 40
        },
        {
          "name": "hit_test_cs_class_menu",
          "line": 1011,
          "doc": "",
          "span": 18
        },
        {
          "name": "hit_test_cs_radio_menu",
          "line": 1029,
          "doc": "",
          "span": 25
        }
      ],
      "deps": [
        "engine/ui"
      ]
    },
    {
      "path": "engine/world/include/gsr/world/cs_match.hpp",
      "module": "engine/world",
      "lines": 734,
      "ext": ".hpp",
      "symbol_count": 12,
      "symbols": [
        {
          "name": "alert_hostages_threat",
          "line": 73,
          "doc": "3. Hostage Rescue",
          "span": 64
        },
        {
          "name": "nav_node_count",
          "line": 137,
          "doc": "",
          "span": 4
        },
        {
          "name": "ai_squad",
          "line": 141,
          "doc": "",
          "span": 3
        },
        {
          "name": "set_dm_pickups",
          "line": 144,
          "doc": "",
          "span": 5
        },
        {
          "name": "trigger_dm_crossfire_siren",
          "line": 149,
          "doc": "",
          "span": 61
        },
        {
          "name": "set_player_match_stats",
          "line": 210,
          "doc": "",
          "span": 28
        },
        {
          "name": "consume_bot_bullet_impacts",
          "line": 238,
          "doc": "",
          "span": 5
        },
        {
          "name": "set_player_telemetry",
          "line": 243,
          "doc": "",
          "span": 55
        },
        {
          "name": "set_bounty_coalition_enabled",
          "line": 298,
          "doc": "",
          "span": 8
        },
        {
          "name": "is_bounty_coalition_active",
          "line": 306,
          "doc": "",
          "span": 90
        },
        {
          "name": "teleport_bot",
          "line": 396,
          "doc": "",
          "span": 29
        },
        {
          "name": "set_player_status",
          "line": 425,
          "doc": "",
          "span": 310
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
      "path": "engine/world/include/gsr/world/cs_match_types.hpp",
      "module": "engine/world",
      "lines": 618,
      "ext": ".hpp",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "bot_tactical_intent_name",
          "line": 46,
          "doc": "",
          "span": 535
        },
        {
          "name": "clear",
          "line": 581,
          "doc": "",
          "span": 38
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
      "path": "engine/world/include/gsr/world/cs_spread.hpp",
      "module": "engine/world",
      "lines": 78,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/world/include/gsr/world/mod_weapons.hpp",
      "module": "engine/world",
      "lines": 383,
      "ext": ".hpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "slot_state",
          "line": 188,
          "doc": "",
          "span": 196
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/include/gsr/world/npc_brain.hpp",
      "module": "engine/world",
      "lines": 55,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/ai"
      ]
    },
    {
      "path": "engine/world/include/gsr/world/npc_types.hpp",
      "module": "engine/world",
      "lines": 190,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "engine/world/include/gsr/world/weapon_anim.hpp",
      "module": "engine/world",
      "lines": 87,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core",
        "engine/formats"
      ]
    },
    {
      "path": "engine/world/include/gsr/world/weapons.hpp",
      "module": "engine/world",
      "lines": 227,
      "ext": ".hpp",
      "symbol_count": 3,
      "symbols": [
        {
          "name": "has_active_weapon",
          "line": 125,
          "doc": "",
          "span": 9
        },
        {
          "name": "set_slot_state",
          "line": 134,
          "doc": "",
          "span": 38
        },
        {
          "name": "slot",
          "line": 172,
          "doc": "",
          "span": 56
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/include/gsr/world/world_events.hpp",
      "module": "engine/world",
      "lines": 341,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/include/gsr/world/world_simulation.hpp",
      "module": "engine/world",
      "lines": 1166,
      "ext": ".hpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "set_player_has_suit",
          "line": 174,
          "doc": "",
          "span": 993
        }
      ],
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
      "lines": 854,
      "ext": ".cpp",
      "symbol_count": 10,
      "symbols": [
        {
          "name": "CsMatchSystem::pick_dm_spawn",
          "line": 22,
          "doc": "============================================================================",
          "span": 30
        },
        {
          "name": "CsMatchSystem::pick_spawn_for_team",
          "line": 52,
          "doc": "",
          "span": 19
        },
        {
          "name": "CsMatchSystem::equip_bot_for_round",
          "line": 71,
          "doc": "",
          "span": 103
        },
        {
          "name": "CsMatchSystem::add_bot",
          "line": 174,
          "doc": "",
          "span": 84
        },
        {
          "name": "CsMatchSystem::set_bot_quota",
          "line": 258,
          "doc": "",
          "span": 29
        },
        {
          "name": "CsMatchSystem::kick_bots",
          "line": 287,
          "doc": "",
          "span": 46
        },
        {
          "name": "CsMatchSystem::kill_all_bots",
          "line": 333,
          "doc": "",
          "span": 27
        },
        {
          "name": "CsMatchSystem::reset_bots_for_new_round",
          "line": 360,
          "doc": "",
          "span": 218
        },
        {
          "name": "CsMatchSystem::pick_bot_goal",
          "line": 578,
          "doc": "",
          "span": 229
        },
        {
          "name": "CsMatchSystem::apply_player_radio_command",
          "line": 807,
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
      "path": "engine/world/src/cs_match_bot_ballistics.cpp",
      "module": "engine/world",
      "lines": 357,
      "ext": ".cpp",
      "symbol_count": 6,
      "symbols": [
        {
          "name": "wallbang_penetration_depth_for",
          "line": 17,
          "doc": "",
          "span": 16
        },
        {
          "name": "wallbang_damage_scale_for",
          "line": 33,
          "doc": "",
          "span": 8
        },
        {
          "name": "pellet_count_for",
          "line": 41,
          "doc": "",
          "span": 7
        },
        {
          "name": "spread_cone_deg_for",
          "line": 48,
          "doc": "",
          "span": 35
        },
        {
          "name": "raycast_player_obb",
          "line": 83,
          "doc": "`player_pos_g` is PlayerMove::origin_goldsrc() (Hull-1 center = feet+36u standing; Hull-3 center = feet+18u crouched).",
          "span": 57
        },
        {
          "name": "CsMatchSystem::fire_bot_ballistic_shot",
          "line": 140,
          "doc": "",
          "span": 218
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/cs_match_bot_combat.cpp",
      "module": "engine/world",
      "lines": 722,
      "ext": ".cpp",
      "symbol_count": 9,
      "symbols": [
        {
          "name": "CsMatchSystem::move_actor_with_collision",
          "line": 22,
          "doc": "",
          "span": 168
        },
        {
          "name": "CsMatchSystem::drop_bot_gear",
          "line": 190,
          "doc": "",
          "span": 50
        },
        {
          "name": "CsMatchSystem::step_bot_plant",
          "line": 240,
          "doc": "",
          "span": 52
        },
        {
          "name": "CsMatchSystem::step_bot_defuse",
          "line": 292,
          "doc": "",
          "span": 110
        },
        {
          "name": "CsMatchSystem::damage_bot",
          "line": 402,
          "doc": "",
          "span": 157
        },
        {
          "name": "CsMatchSystem::record_bot_kill_on_player",
          "line": 559,
          "doc": "",
          "span": 38
        },
        {
          "name": "CsMatchSystem::raycast_hit_bot_or_hostage",
          "line": 597,
          "doc": "",
          "span": 104
        },
        {
          "name": "CsMatchSystem::alive_ct_bots",
          "line": 701,
          "doc": "",
          "span": 10
        },
        {
          "name": "CsMatchSystem::alive_t_bots",
          "line": 711,
          "doc": "",
          "span": 12
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/cs_match_bot_decisions.cpp",
      "module": "engine/world",
      "lines": 216,
      "ext": ".cpp",
      "symbol_count": 5,
      "symbols": [
        {
          "name": "CsMatchSystem::step_bot_objectives",
          "line": 17,
          "doc": "Objective interactions (Dropped C4 pickup / bomb plant / defuse / hostage escort)",
          "span": 51
        },
        {
          "name": "CsMatchSystem::step_bot_utility",
          "line": 68,
          "doc": "Per-bot Utility AI evaluation (populates Confidence, Weapon Need, Pickup Utility & top-6 scores)",
          "span": 49
        },
        {
          "name": "CsMatchSystem::sync_bot_intent",
          "line": 117,
          "doc": "Sync winning UtilityBrain action into live bot tactical_intent & steering",
          "span": 41
        },
        {
          "name": "CsMatchSystem::step_bot_save_weapon",
          "line": 158,
          "doc": "CS 1.6 Save-Weapon evaluation when retake is unwinnable",
          "span": 21
        },
        {
          "name": "CsMatchSystem::step_bot_trade",
          "line": 179,
          "doc": "True Trade double-peek shadow coordination & Anti-Pattern Death Memory avoidance",
          "span": 38
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/cs_match_bot_engage.cpp",
      "module": "engine/world",
      "lines": 434,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "CsMatchSystem::aim_bot_at_enemy",
          "line": 18,
          "doc": "Turns the bot towards its enemy like a person would, and shares the enemy with the squad.",
          "span": 56
        },
        {
          "name": "CsMatchSystem::step_bot_grenade_throw",
          "line": 74,
          "doc": "v0.10.2 CS 1.6 Utility Lineup Planner (Pop-flash punished/LKP corners, Smoke sniper lanes, HE-flush)",
          "span": 68
        },
        {
          "name": "CsMatchSystem::step_bot_melee",
          "line": 142,
          "doc": "",
          "span": 28
        },
        {
          "name": "CsMatchSystem::start_bot_reload_or_fallback",
          "line": 170,
          "doc": "Reloads, or takes another weapon out when there is no ammunition left.",
          "span": 47
        },
        {
          "name": "CsMatchSystem::try_bot_alt_fire",
          "line": 217,
          "doc": "v0.10.0.1 (#27): Tactical Bot ALT-Fire (Shotgun double-blast, MP5 M203 grenade, Gauss charged shot, Crossbow zoom, CS burst)",
          "span": 63
        },
        {
          "name": "CsMatchSystem::fire_bot_weapon",
          "line": 280,
          "doc": "",
          "span": 77
        },
        {
          "name": "CsMatchSystem::step_bot_attack",
          "line": 357,
          "doc": "Attacks when the bot has reacted, is ready to fire and thinks that it will hit.",
          "span": 53
        },
        {
          "name": "CsMatchSystem::step_bot_combat",
          "line": 410,
          "doc": "360-degree bounty omniscient override removed (#42) \u2014 coalition hunters use PerceptionSystem forward FOV + shared LKP + corner audio!",
          "span": 25
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/cs_match_bot_locomotion.cpp",
      "module": "engine/world",
      "lines": 655,
      "ext": ".cpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "CsMatchSystem::step_bot_locomotion",
          "line": 13,
          "doc": "",
          "span": 643
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/cs_match_bot_physics.cpp",
      "module": "engine/world",
      "lines": 487,
      "ext": ".cpp",
      "symbol_count": 12,
      "symbols": [
        {
          "name": "content_severity",
          "line": 26,
          "doc": "",
          "span": 7
        },
        {
          "name": "try_push_actor_hull",
          "line": 33,
          "doc": "",
          "span": 32
        },
        {
          "name": "compute_aabb_separation_xy",
          "line": 65,
          "doc": "",
          "span": 31
        },
        {
          "name": "CsMatchSystem::sync_bot_to_player_move",
          "line": 96,
          "doc": "",
          "span": 14
        },
        {
          "name": "CsMatchSystem::sync_bot_from_player_move",
          "line": 110,
          "doc": "",
          "span": 13
        },
        {
          "name": "CsMatchSystem::configure_bot_move_params",
          "line": 123,
          "doc": "",
          "span": 22
        },
        {
          "name": "CsMatchSystem::compute_bot_water_level",
          "line": 145,
          "doc": "",
          "span": 25
        },
        {
          "name": "CsMatchSystem::step_bot_water_and_hazards",
          "line": 170,
          "doc": "",
          "span": 86
        },
        {
          "name": "CsMatchSystem::step_bot_mover_carry",
          "line": 256,
          "doc": "",
          "span": 45
        },
        {
          "name": "CsMatchSystem::apply_bot_fall_damage",
          "line": 301,
          "doc": "",
          "span": 19
        },
        {
          "name": "CsMatchSystem::resolve_actor_collisions",
          "line": 320,
          "doc": "",
          "span": 78
        },
        {
          "name": "CsMatchSystem::resolve_player_actor_collision",
          "line": 398,
          "doc": "",
          "span": 90
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/cs_match_bot_puppeteer.cpp",
      "module": "engine/world",
      "lines": 525,
      "ext": ".cpp",
      "symbol_count": 9,
      "symbols": [
        {
          "name": "transform_mdl_bone_point",
          "line": 15,
          "doc": "",
          "span": 8
        },
        {
          "name": "normalize_weapon_classname",
          "line": 23,
          "doc": "",
          "span": 31
        },
        {
          "name": "CsMatchSystem::teleport_bot_grounded",
          "line": 54,
          "doc": "",
          "span": 48
        },
        {
          "name": "CsMatchSystem::equip_bot_weapon",
          "line": 102,
          "doc": "",
          "span": 41
        },
        {
          "name": "CsMatchSystem::force_bot_mdl_sequence",
          "line": 143,
          "doc": "",
          "span": 16
        },
        {
          "name": "CsMatchSystem::execute_bot_puppeteer_action",
          "line": 159,
          "doc": "",
          "span": 268
        },
        {
          "name": "CsMatchSystem::sync_bot_posed_hitbox",
          "line": 427,
          "doc": "",
          "span": 20
        },
        {
          "name": "CsMatchSystem::clear_posed_hitboxes",
          "line": 447,
          "doc": "",
          "span": 7
        },
        {
          "name": "CsMatchSystem::collect_bot_hitbox_obbs",
          "line": 454,
          "doc": "",
          "span": 72
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/cs_match_bot_senses.cpp",
      "module": "engine/world",
      "lines": 383,
      "ext": ".cpp",
      "symbol_count": 4,
      "symbols": [
        {
          "name": "CsMatchSystem::step_bot_timers",
          "line": 17,
          "doc": "Runs down every timer of the bot, reloads its weapon and forgets the poses of the last step.",
          "span": 112
        },
        {
          "name": "CsMatchSystem::step_bot_senses",
          "line": 129,
          "doc": "Unified 10 Hz staggered PerceptionSystem vision (strict forward elliptical FOV \u2014 fixes #42 rear-vision bug!)",
          "span": 134
        },
        {
          "name": "CsMatchSystem::step_bot_weapon_choice",
          "line": 263,
          "doc": "HL1 DM: Dynamic weapon-range switching & dry-weapon fallback (zero free ammo!)",
          "span": 20
        },
        {
          "name": "CsMatchSystem::step_bot_confidence",
          "line": 283,
          "doc": "Per-tick Dynamic Confidence (0..1) + local NavGraph geometry telemetry",
          "span": 101
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/cs_match_bot_step.hpp",
      "module": "engine/world",
      "lines": 67,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/cs_match_bots.cpp",
      "module": "engine/world",
      "lines": 372,
      "ext": ".cpp",
      "symbol_count": 7,
      "symbols": [
        {
          "name": "CsMatchSystem::step_fallen_bots",
          "line": 19,
          "doc": "Always advance death timers for fallen bots so corpse animations/fades progress cleanly",
          "span": 57
        },
        {
          "name": "CsMatchSystem::collect_bot_targets",
          "line": 76,
          "doc": "Everyone a bot can see or shoot at: the player and all bots.",
          "span": 46
        },
        {
          "name": "CsMatchSystem::update_bounty_coalition",
          "line": 122,
          "doc": "Strictly disabled in Counter-Strike (!deathmatch_ffa_) and non-HL1 DM modes (#32).",
          "span": 28
        },
        {
          "name": "CsMatchSystem::step_frozen_bots",
          "line": 150,
          "doc": "bot_freeze: freeze movement while allowing human-like spring aim tracking (yaw + torso pitch)!",
          "span": 38
        },
        {
          "name": "CsMatchSystem::solve_deferred_paths",
          "line": 188,
          "doc": "Drain up to 8 deferred A* path solves round-robin before stepping movement",
          "span": 14
        },
        {
          "name": "CsMatchSystem::step_bot_movement",
          "line": 202,
          "doc": "Navigation, waypoint locomotion, obstacle steering & animation state",
          "span": 27
        },
        {
          "name": "CsMatchSystem::step_bots",
          "line": 229,
          "doc": "",
          "span": 144
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/cs_match_dm.cpp",
      "module": "engine/world",
      "lines": 932,
      "ext": ".cpp",
      "symbol_count": 24,
      "symbols": [
        {
          "name": "CsMatchSystem::weapon_stats_for",
          "line": 22,
          "doc": "============================================================================",
          "span": 130
        },
        {
          "name": "CsMatchSystem::set_bot_difficulty",
          "line": 152,
          "doc": "",
          "span": 12
        },
        {
          "name": "CsMatchSystem::set_bot_aggression",
          "line": 164,
          "doc": "",
          "span": 11
        },
        {
          "name": "CsMatchSystem::set_bot_teamwork",
          "line": 175,
          "doc": "",
          "span": 11
        },
        {
          "name": "CsMatchSystem::set_bot_confidence_override",
          "line": 186,
          "doc": "",
          "span": 15
        },
        {
          "name": "CsMatchSystem::dm_weapon_classname",
          "line": 201,
          "doc": "",
          "span": 21
        },
        {
          "name": "CsMatchSystem::dm_weapon_id_from_classname",
          "line": 222,
          "doc": "",
          "span": 18
        },
        {
          "name": "CsMatchSystem::dm_weapon_tier_score",
          "line": 240,
          "doc": "",
          "span": 21
        },
        {
          "name": "CsMatchSystem::switch_bot_dm_weapon",
          "line": 261,
          "doc": "",
          "span": 25
        },
        {
          "name": "CsMatchSystem::select_best_dm_weapon",
          "line": 286,
          "doc": "",
          "span": 52
        },
        {
          "name": "CsMatchSystem::bot_needs_dm_pickup",
          "line": 338,
          "doc": "",
          "span": 45
        },
        {
          "name": "CsMatchSystem::apply_dm_pickup_to_bot",
          "line": 383,
          "doc": "",
          "span": 74
        },
        {
          "name": "CsMatchSystem::score_dm_pickup_for_bot",
          "line": 457,
          "doc": "",
          "span": 58
        },
        {
          "name": "CsMatchSystem::select_best_dm_pickup_index",
          "line": 515,
          "doc": "",
          "span": 17
        },
        {
          "name": "CsMatchSystem::set_deathmatch_mode",
          "line": 532,
          "doc": "",
          "span": 28
        },
        {
          "name": "CsMatchSystem::set_custom_bot_names",
          "line": 560,
          "doc": "",
          "span": 27
        },
        {
          "name": "CsMatchSystem::disarm_bot_satchels",
          "line": 587,
          "doc": "",
          "span": 11
        },
        {
          "name": "CsMatchSystem::resolve_bot_sound",
          "line": 598,
          "doc": "",
          "span": 24
        },
        {
          "name": "CsMatchSystem::map_learning_stats",
          "line": 622,
          "doc": "",
          "span": 17
        },
        {
          "name": "CsMatchSystem::sector_callouts",
          "line": 639,
          "doc": "",
          "span": 28
        },
        {
          "name": "CsMatchSystem::collect_bot_debug_edges",
          "line": 667,
          "doc": "",
          "span": 40
        },
        {
          "name": "CsMatchSystem::collect_bot_brain_inspectors",
          "line": 707,
          "doc": "",
          "span": 19
        },
        {
          "name": "CsMatchSystem::build_bot_debug_lines",
          "line": 726,
          "doc": "",
          "span": 49
        },
        {
          "name": "CsMatchSystem::step_bot_dm_tactics",
          "line": 775,
          "doc": "",
          "span": 158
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
      "lines": 489,
      "ext": ".hpp",
      "symbol_count": 27,
      "symbols": [
        {
          "name": "to_lower_ascii",
          "line": 86,
          "doc": "",
          "span": 9
        },
        {
          "name": "get_kv_str",
          "line": 95,
          "doc": "",
          "span": 8
        },
        {
          "name": "get_kv_float",
          "line": 103,
          "doc": "",
          "span": 17
        },
        {
          "name": "get_kv_int",
          "line": 120,
          "doc": "",
          "span": 16
        },
        {
          "name": "parse_vec3",
          "line": 136,
          "doc": "",
          "span": 13
        },
        {
          "name": "parse_entity_yaw_rad",
          "line": 149,
          "doc": "",
          "span": 10
        },
        {
          "name": "vec_add",
          "line": 159,
          "doc": "",
          "span": 4
        },
        {
          "name": "vec_scale",
          "line": 163,
          "doc": "",
          "span": 4
        },
        {
          "name": "vec_len_sq",
          "line": 167,
          "doc": "",
          "span": 4
        },
        {
          "name": "vec_len",
          "line": 171,
          "doc": "",
          "span": 4
        },
        {
          "name": "vec_dist",
          "line": 175,
          "doc": "",
          "span": 4
        },
        {
          "name": "vec_dist_xy",
          "line": 179,
          "doc": "",
          "span": 6
        },
        {
          "name": "point_in_aabb",
          "line": 185,
          "doc": "",
          "span": 6
        },
        {
          "name": "segment_intersects_sphere",
          "line": 191,
          "doc": "",
          "span": 12
        },
        {
          "name": "ray_intersects_aabb",
          "line": 203,
          "doc": "",
          "span": 34
        },
        {
          "name": "weapon_class_for",
          "line": 237,
          "doc": "",
          "span": 23
        },
        {
          "name": "trace_line",
          "line": 260,
          "doc": "",
          "span": 14
        },
        {
          "name": "trace_hull",
          "line": 274,
          "doc": "",
          "span": 14
        },
        {
          "name": "count_walls_between",
          "line": 288,
          "doc": "",
          "span": 37
        },
        {
          "name": "is_primary_classname",
          "line": 325,
          "doc": "",
          "span": 9
        },
        {
          "name": "is_pistol_classname",
          "line": 334,
          "doc": "",
          "span": 5
        },
        {
          "name": "has_line_of_sight",
          "line": 339,
          "doc": "",
          "span": 12
        },
        {
          "name": "push_sound",
          "line": 351,
          "doc": "",
          "span": 15
        },
        {
          "name": "push_kill_feed",
          "line": 366,
          "doc": "",
          "span": 22
        },
        {
          "name": "pack_nav_grid_key",
          "line": 388,
          "doc": "",
          "span": 8
        },
        {
          "name": "identity_single_bone",
          "line": 396,
          "doc": "",
          "span": 9
        },
        {
          "name": "canonical_humanoid_hitbox_rig",
          "line": 405,
          "doc": "",
          "span": 85
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/cs_match_nav.cpp",
      "module": "engine/world",
      "lines": 651,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "CsMatchSystem::build_nav_graph",
          "line": 25,
          "doc": "============================================================================",
          "span": 226
        },
        {
          "name": "CsMatchSystem::find_nav_path_waypoints",
          "line": 251,
          "doc": "",
          "span": 135
        },
        {
          "name": "CsMatchSystem::find_nav_path",
          "line": 386,
          "doc": "",
          "span": 116
        },
        {
          "name": "CsMatchSystem::execute_bot_repath",
          "line": 502,
          "doc": "",
          "span": 24
        },
        {
          "name": "CsMatchSystem::assign_bot_goal",
          "line": 526,
          "doc": "",
          "span": 32
        },
        {
          "name": "CsMatchSystem::emit_ai_sound",
          "line": 558,
          "doc": "",
          "span": 57
        },
        {
          "name": "CsMatchSystem::alert_sound",
          "line": 615,
          "doc": "",
          "span": 24
        },
        {
          "name": "CsMatchSystem::try_play_radio",
          "line": 639,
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
      "path": "engine/world/src/cs_match_objectives.cpp",
      "module": "engine/world",
      "lines": 1273,
      "ext": ".cpp",
      "symbol_count": 24,
      "symbols": [
        {
          "name": "CsMatchSystem::clear",
          "line": 25,
          "doc": "============================================================================",
          "span": 49
        },
        {
          "name": "CsMatchSystem::next_rand",
          "line": 74,
          "doc": "",
          "span": 9
        },
        {
          "name": "CsMatchSystem::rand_unit",
          "line": 83,
          "doc": "",
          "span": 4
        },
        {
          "name": "CsMatchSystem::rand_range",
          "line": 87,
          "doc": "",
          "span": 4
        },
        {
          "name": "CsMatchSystem::find_bot",
          "line": 91,
          "doc": "",
          "span": 9
        },
        {
          "name": "CsMatchSystem::find_bot",
          "line": 100,
          "doc": "",
          "span": 13
        },
        {
          "name": "CsMatchSystem::load_from_world",
          "line": 113,
          "doc": "============================================================================",
          "span": 4
        },
        {
          "name": "CsMatchSystem::load_from_bsp_entities",
          "line": 117,
          "doc": "",
          "span": 227
        },
        {
          "name": "CsMatchSystem::is_in_bomb_site",
          "line": 344,
          "doc": "",
          "span": 9
        },
        {
          "name": "CsMatchSystem::bomb_site_label",
          "line": 353,
          "doc": "",
          "span": 9
        },
        {
          "name": "CsMatchSystem::is_in_buyzone",
          "line": 362,
          "doc": "",
          "span": 32
        },
        {
          "name": "CsMatchSystem::is_in_rescue_zone",
          "line": 394,
          "doc": "",
          "span": 30
        },
        {
          "name": "CsMatchSystem::set_c4_timer_duration",
          "line": 424,
          "doc": "============================================================================",
          "span": 7
        },
        {
          "name": "CsMatchSystem::reset_bomb_state",
          "line": 431,
          "doc": "",
          "span": 6
        },
        {
          "name": "CsMatchSystem::detonate_c4",
          "line": 437,
          "doc": "",
          "span": 39
        },
        {
          "name": "CsMatchSystem::step_player_c4",
          "line": 476,
          "doc": "",
          "span": 128
        },
        {
          "name": "CsMatchSystem::try_use_hostage",
          "line": 604,
          "doc": "============================================================================",
          "span": 46
        },
        {
          "name": "CsMatchSystem::step_hostages",
          "line": 650,
          "doc": "",
          "span": 158
        },
        {
          "name": "CsMatchSystem::damage_hostage",
          "line": 808,
          "doc": "",
          "span": 52
        },
        {
          "name": "CsMatchSystem::drop_weapon",
          "line": 860,
          "doc": "============================================================================",
          "span": 41
        },
        {
          "name": "CsMatchSystem::try_pickup_weapons",
          "line": 901,
          "doc": "",
          "span": 76
        },
        {
          "name": "CsMatchSystem::throw_grenade",
          "line": 977,
          "doc": "",
          "span": 34
        },
        {
          "name": "CsMatchSystem::step_grenades",
          "line": 1011,
          "doc": "",
          "span": 250
        },
        {
          "name": "CsMatchSystem::is_line_blocked_by_smoke",
          "line": 1261,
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
      "path": "engine/world/src/cs_match_tactical.cpp",
      "module": "engine/world",
      "lines": 544,
      "ext": ".cpp",
      "symbol_count": 15,
      "symbols": [
        {
          "name": "is_explosive_or_non_bullet_weapon",
          "line": 23,
          "doc": "",
          "span": 15
        },
        {
          "name": "CsMatchSystem::alive_ct_members",
          "line": 38,
          "doc": "============================================================================",
          "span": 8
        },
        {
          "name": "CsMatchSystem::alive_t_members",
          "line": 46,
          "doc": "",
          "span": 12
        },
        {
          "name": "CsMatchSystem::can_defuse_c4",
          "line": 58,
          "doc": "============================================================================",
          "span": 22
        },
        {
          "name": "CsMatchSystem::is_another_defuser_active",
          "line": 80,
          "doc": "",
          "span": 19
        },
        {
          "name": "CsMatchSystem::is_bot_escorting_hostage",
          "line": 99,
          "doc": "============================================================================",
          "span": 12
        },
        {
          "name": "CsMatchSystem::find_hostage_nav_path",
          "line": 111,
          "doc": "",
          "span": 15
        },
        {
          "name": "CsMatchSystem::notify_hostages_threat",
          "line": 126,
          "doc": "",
          "span": 29
        },
        {
          "name": "CsMatchSystem::step_hostage_navigation",
          "line": 155,
          "doc": "",
          "span": 175
        },
        {
          "name": "CsMatchSystem::is_cs_shotgun_classname",
          "line": 330,
          "doc": "============================================================================",
          "span": 4
        },
        {
          "name": "CsMatchSystem::cs_weapon_reload_duration",
          "line": 334,
          "doc": "",
          "span": 27
        },
        {
          "name": "CsMatchSystem::cs_weapon_tier",
          "line": 361,
          "doc": "",
          "span": 24
        },
        {
          "name": "CsMatchSystem::try_bot_scavenge_dropped_rifle",
          "line": 385,
          "doc": "",
          "span": 95
        },
        {
          "name": "CsMatchSystem::is_shield_deflecting",
          "line": 480,
          "doc": "============================================================================",
          "span": 24
        },
        {
          "name": "CsMatchSystem::apply_cs_hitgroup_and_backstab",
          "line": 504,
          "doc": "",
          "span": 41
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/cs_spread.cpp",
      "module": "engine/world",
      "lines": 185,
      "ext": ".cpp",
      "symbol_count": 16,
      "symbols": [
        {
          "name": "automatic",
          "line": 20,
          "doc": "Rifles and submachine guns shoot the same standing and ducked.",
          "span": 14
        },
        {
          "name": "pistol",
          "line": 34,
          "doc": "",
          "span": 11
        },
        {
          "name": "with_special",
          "line": 45,
          "doc": "",
          "span": 6
        },
        {
          "name": "sniper",
          "line": 51,
          "doc": "",
          "span": 9
        },
        {
          "name": "auto_sniper",
          "line": 60,
          "doc": "",
          "span": 8
        },
        {
          "name": "awp",
          "line": 68,
          "doc": "",
          "span": 7
        },
        {
          "name": "shotgun",
          "line": 75,
          "doc": "",
          "span": 7
        },
        {
          "name": "famas",
          "line": 82,
          "doc": "",
          "span": 37
        },
        {
          "name": "find_cs_spread_rule",
          "line": 119,
          "doc": "",
          "span": 5
        },
        {
          "name": "CsAccuracy::reset",
          "line": 124,
          "doc": "",
          "span": 7
        },
        {
          "name": "CsAccuracy::step",
          "line": 131,
          "doc": "",
          "span": 14
        },
        {
          "name": "CsAccuracy::shot",
          "line": 145,
          "doc": "",
          "span": 6
        },
        {
          "name": "CsAccuracy::after_pause",
          "line": 151,
          "doc": "",
          "span": 5
        },
        {
          "name": "CsAccuracy::inaccuracy",
          "line": 156,
          "doc": "",
          "span": 6
        },
        {
          "name": "cs_spread",
          "line": 162,
          "doc": "",
          "span": 13
        },
        {
          "name": "next_bullet_offset",
          "line": 175,
          "doc": "",
          "span": 11
        }
      ],
      "deps": [
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/hl1_dm_bot_weapons.cpp",
      "module": "engine/world",
      "lines": 445,
      "ext": ".cpp",
      "symbol_count": 7,
      "symbols": [
        {
          "name": "CsMatchSystem::spawn_dm_projectile",
          "line": 13,
          "doc": "",
          "span": 72
        },
        {
          "name": "CsMatchSystem::emit_dm_beam",
          "line": 85,
          "doc": "",
          "span": 90
        },
        {
          "name": "CsMatchSystem::step_dm_beams",
          "line": 175,
          "doc": "",
          "span": 14
        },
        {
          "name": "CsMatchSystem::detonate_dm_projectile",
          "line": 189,
          "doc": "",
          "span": 69
        },
        {
          "name": "CsMatchSystem::step_dm_projectiles",
          "line": 258,
          "doc": "",
          "span": 107
        },
        {
          "name": "CsMatchSystem::select_best_dm_charger_index",
          "line": 365,
          "doc": "",
          "span": 30
        },
        {
          "name": "CsMatchSystem::step_bot_charger_use",
          "line": 395,
          "doc": "",
          "span": 51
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
      "lines": 1332,
      "ext": ".cpp",
      "symbol_count": 52,
      "symbols": [
        {
          "name": "iequals_ascii",
          "line": 15,
          "doc": "",
          "span": 11
        },
        {
          "name": "to_lower_ascii",
          "line": 26,
          "doc": "",
          "span": 12
        },
        {
          "name": "ModArsenal::set_anim",
          "line": 38,
          "doc": "",
          "span": 9
        },
        {
          "name": "ModArsenal::set_planting",
          "line": 47,
          "doc": "",
          "span": 6
        },
        {
          "name": "ModArsenal::select_best_owned",
          "line": 53,
          "doc": "",
          "span": 12
        },
        {
          "name": "ModArsenal::finish_grenade_throw",
          "line": 65,
          "doc": "",
          "span": 13
        },
        {
          "name": "ModArsenal::advance_shell_reload",
          "line": 78,
          "doc": "",
          "span": 19
        },
        {
          "name": "ModArsenal::sync_loadout",
          "line": 97,
          "doc": "",
          "span": 21
        },
        {
          "name": "ModArsenal::configure",
          "line": 118,
          "doc": "",
          "span": 34
        },
        {
          "name": "ModArsenal::cancel_active_actions",
          "line": 152,
          "doc": "",
          "span": 24
        },
        {
          "name": "ModArsenal::reset_loadout",
          "line": 176,
          "doc": "",
          "span": 59
        },
        {
          "name": "ModArsenal::find_by_classname",
          "line": 235,
          "doc": "",
          "span": 9
        },
        {
          "name": "ModArsenal::give_weapon",
          "line": 244,
          "doc": "",
          "span": 27
        },
        {
          "name": "ModArsenal::set_weapon_alt_flags",
          "line": 271,
          "doc": "",
          "span": 8
        },
        {
          "name": "ModArsenal::give_weapon_with_ammo",
          "line": 279,
          "doc": "",
          "span": 33
        },
        {
          "name": "ModArsenal::select_by_index",
          "line": 312,
          "doc": "",
          "span": 31
        },
        {
          "name": "ModArsenal::select_slot",
          "line": 343,
          "doc": "",
          "span": 23
        },
        {
          "name": "ModArsenal::cycle_weapon",
          "line": 366,
          "doc": "",
          "span": 16
        },
        {
          "name": "ModArsenal::select_last_weapon",
          "line": 382,
          "doc": "",
          "span": 9
        },
        {
          "name": "ModArsenal::remove_weapon",
          "line": 391,
          "doc": "",
          "span": 23
        },
        {
          "name": "ModArsenal::drop_active",
          "line": 414,
          "doc": "",
          "span": 23
        },
        {
          "name": "ModArsenal::compute_spread",
          "line": 437,
          "doc": "",
          "span": 29
        },
        {
          "name": "ModArsenal::take_shot_spread",
          "line": 466,
          "doc": "",
          "span": 12
        },
        {
          "name": "ModArsenal::drop_punch_angle",
          "line": 478,
          "doc": "",
          "span": 17
        },
        {
          "name": "ModArsenal::apply_kickback",
          "line": 495,
          "doc": "",
          "span": 48
        },
        {
          "name": "ModArsenal::step",
          "line": 543,
          "doc": "",
          "span": 420
        },
        {
          "name": "ModArsenal::set_money",
          "line": 963,
          "doc": "",
          "span": 4
        },
        {
          "name": "ModArsenal::add_money",
          "line": 967,
          "doc": "",
          "span": 5
        },
        {
          "name": "ModArsenal::buy_weapon",
          "line": 972,
          "doc": "",
          "span": 43
        },
        {
          "name": "ModArsenal::refill_all_ammo",
          "line": 1015,
          "doc": "",
          "span": 14
        },
        {
          "name": "ModArsenal::refill_slot_ammo",
          "line": 1029,
          "doc": "",
          "span": 15
        },
        {
          "name": "ModArsenal::buy_catalog",
          "line": 1044,
          "doc": "",
          "span": 11
        },
        {
          "name": "ModArsenal::active_def",
          "line": 1055,
          "doc": "",
          "span": 7
        },
        {
          "name": "ModArsenal::active_slot_state",
          "line": 1062,
          "doc": "",
          "span": 7
        },
        {
          "name": "ModArsenal::active_max_speed",
          "line": 1069,
          "doc": "",
          "span": 16
        },
        {
          "name": "ModArsenal::zoom_fov",
          "line": 1085,
          "doc": "",
          "span": 14
        },
        {
          "name": "ModArsenal::is_silenced",
          "line": 1099,
          "doc": "",
          "span": 4
        },
        {
          "name": "ModArsenal::is_burst_mode",
          "line": 1103,
          "doc": "",
          "span": 4
        },
        {
          "name": "ModArsenal::owned_weapons",
          "line": 1107,
          "doc": "",
          "span": 14
        },
        {
          "name": "CsRoundManager::CsRoundManager",
          "line": 1121,
          "doc": "=============================================================================",
          "span": 4
        },
        {
          "name": "CsRoundManager::configure",
          "line": 1125,
          "doc": "",
          "span": 9
        },
        {
          "name": "CsRoundManager::set_freeze_time",
          "line": 1134,
          "doc": "",
          "span": 6
        },
        {
          "name": "CsRoundManager::set_round_time",
          "line": 1140,
          "doc": "",
          "span": 6
        },
        {
          "name": "CsRoundManager::set_c4_timer",
          "line": 1146,
          "doc": "",
          "span": 6
        },
        {
          "name": "CsRoundManager::reset",
          "line": 1152,
          "doc": "",
          "span": 14
        },
        {
          "name": "CsRoundManager::end_round",
          "line": 1166,
          "doc": "",
          "span": 43
        },
        {
          "name": "CsRoundManager::start_next_round",
          "line": 1209,
          "doc": "",
          "span": 15
        },
        {
          "name": "CsRoundManager::follow",
          "line": 1224,
          "doc": "",
          "span": 20
        },
        {
          "name": "CsRoundManager::step",
          "line": 1244,
          "doc": "",
          "span": 61
        },
        {
          "name": "CsRoundManager::plant_bomb",
          "line": 1305,
          "doc": "",
          "span": 11
        },
        {
          "name": "CsRoundManager::defuse_bomb",
          "line": 1316,
          "doc": "",
          "span": 8
        },
        {
          "name": "CsRoundManager::force_round_end",
          "line": 1324,
          "doc": "",
          "span": 9
        }
      ],
      "deps": [
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/mod_weapons_cstrike.cpp",
      "module": "engine/world",
      "lines": 973,
      "ext": ".cpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "build_cstrike_weapon_catalog",
          "line": 11,
          "doc": "",
          "span": 963
        }
      ],
      "deps": [
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/mod_weapons_discover.cpp",
      "module": "engine/world",
      "lines": 430,
      "ext": ".cpp",
      "symbol_count": 9,
      "symbols": [
        {
          "name": "normalize_path",
          "line": 13,
          "doc": "",
          "span": 10
        },
        {
          "name": "basename_no_ext",
          "line": 23,
          "doc": "",
          "span": 12
        },
        {
          "name": "contains_any",
          "line": 35,
          "doc": "",
          "span": 9
        },
        {
          "name": "prettify_stem",
          "line": 44,
          "doc": "",
          "span": 20
        },
        {
          "name": "extract_v_mdl_stem",
          "line": 64,
          "doc": "",
          "span": 9
        },
        {
          "name": "extract_script_stem",
          "line": 73,
          "doc": "",
          "span": 10
        },
        {
          "name": "find_matching_wav",
          "line": 83,
          "doc": "",
          "span": 23
        },
        {
          "name": "synthesize_generic_weapon",
          "line": 106,
          "doc": "",
          "span": 194
        },
        {
          "name": "discover_mod_weapons",
          "line": 300,
          "doc": "",
          "span": 131
        }
      ],
      "deps": [
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/weapon_anim.cpp",
      "module": "engine/world",
      "lines": 343,
      "ext": ".cpp",
      "symbol_count": 13,
      "symbols": [
        {
          "name": "iequals",
          "line": 16,
          "doc": "",
          "span": 7
        },
        {
          "name": "find_exact",
          "line": 23,
          "doc": "First exact name match, in the order the names are listed.",
          "span": 10
        },
        {
          "name": "find_variant",
          "line": 33,
          "doc": "Cycles through every sequence with one of these names. Some models repeat a name (v_tmp has three \"shoot\").",
          "span": 14
        },
        {
          "name": "first_of",
          "line": 47,
          "doc": "",
          "span": 7
        },
        {
          "name": "sequence_duration",
          "line": 54,
          "doc": "",
          "span": 4
        },
        {
          "name": "select_attack",
          "line": 58,
          "doc": "",
          "span": 47
        },
        {
          "name": "select_viewmodel_sequence",
          "line": 105,
          "doc": "",
          "span": 74
        },
        {
          "name": "viewmodel_action_has_sound",
          "line": 179,
          "doc": "",
          "span": 4
        },
        {
          "name": "std::any_of",
          "line": 183,
          "doc": "",
          "span": 5
        },
        {
          "name": "ViewmodelAnimator::update",
          "line": 188,
          "doc": "",
          "span": 73
        },
        {
          "name": "player_pose_index",
          "line": 261,
          "doc": "",
          "span": 36
        },
        {
          "name": "make_tripmine_world_model",
          "line": 297,
          "doc": "",
          "span": 14
        },
        {
          "name": "pick_weapon_sound_variant",
          "line": 311,
          "doc": "",
          "span": 33
        }
      ],
      "deps": [
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/weapons.cpp",
      "module": "engine/world",
      "lines": 1129,
      "ext": ".cpp",
      "symbol_count": 23,
      "symbols": [
        {
          "name": "append_vm_box",
          "line": 90,
          "doc": "",
          "span": 32
        },
        {
          "name": "weapon_spec",
          "line": 122,
          "doc": "",
          "span": 5
        },
        {
          "name": "launch_velocity",
          "line": 127,
          "doc": "",
          "span": 7
        },
        {
          "name": "projectile_gravity",
          "line": 134,
          "doc": "",
          "span": 11
        },
        {
          "name": "steer_rocket",
          "line": 145,
          "doc": "",
          "span": 12
        },
        {
          "name": "build_procedural_viewmodel",
          "line": 157,
          "doc": "",
          "span": 97
        },
        {
          "name": "WeaponArsenal::set_anim",
          "line": 254,
          "doc": "",
          "span": 9
        },
        {
          "name": "WeaponArsenal::reset_action_timers",
          "line": 263,
          "doc": "",
          "span": 7
        },
        {
          "name": "WeaponArsenal::advance_shell_reload",
          "line": 270,
          "doc": "",
          "span": 19
        },
        {
          "name": "WeaponArsenal::finish_throwable_use",
          "line": 289,
          "doc": "",
          "span": 23
        },
        {
          "name": "WeaponArsenal::WeaponArsenal",
          "line": 312,
          "doc": "",
          "span": 4
        },
        {
          "name": "WeaponArsenal::reset_default_loadout",
          "line": 316,
          "doc": "",
          "span": 35
        },
        {
          "name": "WeaponArsenal::reset_empty_loadout",
          "line": 351,
          "doc": "",
          "span": 32
        },
        {
          "name": "WeaponArsenal::has_any_weapon",
          "line": 383,
          "doc": "",
          "span": 7
        },
        {
          "name": "WeaponArsenal::reset_deathmatch_loadout",
          "line": 390,
          "doc": "",
          "span": 38
        },
        {
          "name": "WeaponArsenal::select_weapon",
          "line": 428,
          "doc": "",
          "span": 35
        },
        {
          "name": "WeaponArsenal::cancel_active_actions",
          "line": 463,
          "doc": "",
          "span": 14
        },
        {
          "name": "WeaponArsenal::select_slot",
          "line": 477,
          "doc": "",
          "span": 24
        },
        {
          "name": "WeaponArsenal::cycle_weapon",
          "line": 501,
          "doc": "",
          "span": 12
        },
        {
          "name": "WeaponArsenal::give_weapon",
          "line": 513,
          "doc": "",
          "span": 39
        },
        {
          "name": "WeaponArsenal::give_ammo",
          "line": 552,
          "doc": "",
          "span": 9
        },
        {
          "name": "WeaponArsenal::give_mp5_grenades",
          "line": 561,
          "doc": "",
          "span": 6
        },
        {
          "name": "WeaponArsenal::step",
          "line": 567,
          "doc": "",
          "span": 563
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/world_sim_bosses.cpp",
      "module": "engine/world",
      "lines": 523,
      "ext": ".cpp",
      "symbol_count": 14,
      "symbols": [
        {
          "name": "WorldSimulation::report_noise",
          "line": 61,
          "doc": "----------------------------------------------------------------------------------------------------------------",
          "span": 6
        },
        {
          "name": "WorldSimulation::step_noises",
          "line": 67,
          "doc": "",
          "span": 22
        },
        {
          "name": "WorldSimulation::strike_with_tentacle",
          "line": 89,
          "doc": "----------------------------------------------------------------------------------------------------------------",
          "span": 19
        },
        {
          "name": "WorldSimulation::step_tentacle",
          "line": 108,
          "doc": "Blind, but it hears everything around its pit.",
          "span": 76
        },
        {
          "name": "WorldSimulation::animate_tentacle",
          "line": 184,
          "doc": "Its model has animations of its own for the floor and for three heights above it. All others show it deep in its pit.",
          "span": 18
        },
        {
          "name": "WorldSimulation::load_boss_node",
          "line": 202,
          "doc": "----------------------------------------------------------------------------------------------------------------",
          "span": 21
        },
        {
          "name": "WorldSimulation::prepare_bosses",
          "line": 223,
          "doc": "",
          "span": 40
        },
        {
          "name": "WorldSimulation::boss_travel_keys",
          "line": 263,
          "doc": "landmark, and the node where it waits is right behind the seam. From anywhere else, it starts at a node there.",
          "span": 11
        },
        {
          "name": "WorldSimulation::reach_boss_node",
          "line": 274,
          "doc": "",
          "span": 16
        },
        {
          "name": "WorldSimulation::leap_down",
          "line": 290,
          "doc": "Off the ledge first, then down. Where a wall is in the way, straight down.",
          "span": 22
        },
        {
          "name": "WorldSimulation::step_big_momma",
          "line": 312,
          "doc": "",
          "span": 97
        },
        {
          "name": "WorldSimulation::step_nihilanth",
          "line": 409,
          "doc": "----------------------------------------------------------------------------------------------------------------",
          "span": 51
        },
        {
          "name": "WorldSimulation::step_dying_nihilanth",
          "line": 460,
          "doc": "Fires \"n_dead\" when it is beaten. The map of the original then triggers it once more to end the game (trigger_npcs).",
          "span": 37
        },
        {
          "name": "WorldSimulation::survive_boss_damage",
          "line": 497,
          "doc": "Bosses that a weapon cannot kill now. Returns whether that is so. If not, the damage counts as usual.",
          "span": 27
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/world_sim_brains.cpp",
      "module": "engine/world",
      "lines": 577,
      "ext": ".cpp",
      "symbol_count": 24,
      "symbols": [
        {
          "name": "nature_of",
          "line": 64,
          "doc": "",
          "span": 13
        },
        {
          "name": "strike_of",
          "line": 77,
          "doc": "",
          "span": 15
        },
        {
          "name": "trace_line",
          "line": 92,
          "doc": "",
          "span": 28
        },
        {
          "name": "trace_hull",
          "line": 120,
          "doc": "",
          "span": 14
        },
        {
          "name": "count_walls_between",
          "line": 134,
          "doc": "",
          "span": 36
        },
        {
          "name": "stances",
          "line": 170,
          "doc": "",
          "span": 22
        },
        {
          "name": "sim_detail::npc_eye",
          "line": 192,
          "doc": "----------------------------------------------------------------------------------------------------------------",
          "span": 4
        },
        {
          "name": "WorldSimulation::brain_of",
          "line": 196,
          "doc": "",
          "span": 25
        },
        {
          "name": "WorldSimulation::squad_of",
          "line": 221,
          "doc": "",
          "span": 5
        },
        {
          "name": "WorldSimulation::forget_brains",
          "line": 226,
          "doc": "",
          "span": 5
        },
        {
          "name": "WorldSimulation::set_player_visibility",
          "line": 231,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::possible_enemies",
          "line": 241,
          "doc": "Everybody whom the NPC would fight, if it saw them",
          "span": 44
        },
        {
          "name": "WorldSimulation::listen",
          "line": 285,
          "doc": "Who hears something turns around and looks. Walls make it quieter.",
          "span": 18
        },
        {
          "name": "WorldSimulation::learn_from_squad",
          "line": 303,
          "doc": "What the others of the squad have called out, a moment after they saw it",
          "span": 21
        },
        {
          "name": "WorldSimulation::look_for_enemy",
          "line": 324,
          "doc": "About ten times a second. Noticing somebody takes longer in the dark, far away and at the edge of the view.",
          "span": 45
        },
        {
          "name": "WorldSimulation::aim_npc",
          "line": 369,
          "doc": "Turns towards the target like a person: not at once, a bit behind, and never quite still.",
          "span": 20
        },
        {
          "name": "WorldSimulation::aim_point",
          "line": 389,
          "doc": "The place at that distance at which its weapon points",
          "span": 6
        },
        {
          "name": "WorldSimulation::is_aimed_at",
          "line": 395,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::strafe_npc",
          "line": 401,
          "doc": "Steps aside while it aims, and keeps the distance that is good for its weapon.",
          "span": 34
        },
        {
          "name": "WorldSimulation::squad_loses",
          "line": 435,
          "doc": "Somebody of the squad is dead. The others lose heart, and remember the place.",
          "span": 11
        },
        {
          "name": "WorldSimulation::decide_stance",
          "line": 446,
          "doc": "",
          "span": 35
        },
        {
          "name": "WorldSimulation::go_to_place",
          "line": 481,
          "doc": "On its way to another place. False when it has arrived, or does not get on.",
          "span": 18
        },
        {
          "name": "WorldSimulation::land_strike",
          "line": 499,
          "doc": "",
          "span": 24
        },
        {
          "name": "WorldSimulation::step_npc_combat",
          "line": 523,
          "doc": "Monsters that walk or stand, and turrets.",
          "span": 55
        }
      ],
      "deps": [
        "engine/ai",
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/world_sim_doors.cpp",
      "module": "engine/world",
      "lines": 490,
      "ext": ".cpp",
      "symbol_count": 18,
      "symbols": [
        {
          "name": "step_out_of_rounding_error",
          "line": 19,
          "doc": "That is no blockade: a step of 1/256 unit gets the player out of it.",
          "span": 16
        },
        {
          "name": "WorldSimulation::mover_rotation_deg",
          "line": 35,
          "doc": "",
          "span": 7
        },
        {
          "name": "WorldSimulation::has_axis_rotation",
          "line": 42,
          "doc": "",
          "span": 11
        },
        {
          "name": "WorldSimulation::is_yaw_parented_child",
          "line": 53,
          "doc": "",
          "span": 7
        },
        {
          "name": "WorldSimulation::is_turned_train",
          "line": 60,
          "doc": "",
          "span": 5
        },
        {
          "name": "WorldSimulation::current_offset_goldsrc",
          "line": 65,
          "doc": "",
          "span": 41
        },
        {
          "name": "WorldSimulation::entity_world_aabb",
          "line": 106,
          "doc": "",
          "span": 52
        },
        {
          "name": "WorldSimulation::entity_center_yup",
          "line": 158,
          "doc": "",
          "span": 7
        },
        {
          "name": "WorldSimulation::emit_dirty_slice",
          "line": 165,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::emit_slice_as_seen",
          "line": 175,
          "doc": "",
          "span": 8
        },
        {
          "name": "WorldSimulation::entity_pose",
          "line": 183,
          "doc": "",
          "span": 14
        },
        {
          "name": "WorldSimulation::place_vertices",
          "line": 197,
          "doc": "Moves vertices from where the map file has them to where the entity is now",
          "span": 88
        },
        {
          "name": "WorldSimulation::emit_collapsed_slice",
          "line": 285,
          "doc": "",
          "span": 13
        },
        {
          "name": "WorldSimulation::step_mover_state",
          "line": 298,
          "doc": "",
          "span": 94
        },
        {
          "name": "WorldSimulation::door_holds_hull",
          "line": 392,
          "doc": "",
          "span": 33
        },
        {
          "name": "WorldSimulation::undo_door_step",
          "line": 425,
          "doc": "",
          "span": 19
        },
        {
          "name": "WorldSimulation::turn_door_around",
          "line": 444,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::block_doors",
          "line": 454,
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
      "path": "engine/world/src/world_sim_effects.cpp",
      "module": "engine/world",
      "lines": 83,
      "ext": ".cpp",
      "symbol_count": 4,
      "symbols": [
        {
          "name": "WorldSimulation::load_funnel",
          "line": 24,
          "doc": "env_funnel: once, when it is triggered. Flag 1 blows the particles away instead of sucking them in.",
          "span": 15
        },
        {
          "name": "WorldSimulation::load_bubbles",
          "line": 39,
          "doc": "env_bubbles: a volume of water. `density` is how many come at once, and `frequency` how often.",
          "span": 12
        },
        {
          "name": "WorldSimulation::step_bubbles",
          "line": 51,
          "doc": "",
          "span": 19
        },
        {
          "name": "WorldSimulation::load_soda_machine",
          "line": 70,
          "doc": "",
          "span": 14
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/world_sim_flyers.cpp",
      "module": "engine/world",
      "lines": 323,
      "ext": ".cpp",
      "symbol_count": 13,
      "symbols": [
        {
          "name": "model_origin",
          "line": 46,
          "doc": "An aircraft hangs below its origin, and the corners are for the origin",
          "span": 4
        },
        {
          "name": "turned_to",
          "line": 50,
          "doc": "",
          "span": 11
        },
        {
          "name": "WorldSimulation::path_corner_after",
          "line": 61,
          "doc": "----------------------------------------------------------------------------------------------------------------",
          "span": 9
        },
        {
          "name": "WorldSimulation::fly_aircraft",
          "line": 70,
          "doc": "Changes the speed smoothly. The paths of the maps are in free air, and what sticks out a bit must not stop an aircraft.",
          "span": 12
        },
        {
          "name": "WorldSimulation::step_apache",
          "line": 82,
          "doc": "",
          "span": 54
        },
        {
          "name": "WorldSimulation::step_osprey",
          "line": 136,
          "doc": "It circles over the map. When some of the soldiers there are dead, it brings others.",
          "span": 53
        },
        {
          "name": "WorldSimulation::let_down_soldier",
          "line": 189,
          "doc": "A soldier who died makes room for the next one, so the number of NPCs stays the same.",
          "span": 23
        },
        {
          "name": "WorldSimulation::step_rope",
          "line": 212,
          "doc": "",
          "span": 17
        },
        {
          "name": "WorldSimulation::explode_npc",
          "line": 229,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::shoot_down",
          "line": 239,
          "doc": "",
          "span": 7
        },
        {
          "name": "WorldSimulation::step_crash",
          "line": 246,
          "doc": "Spins down to the ground and blows up there",
          "span": 22
        },
        {
          "name": "WorldSimulation::load_flock",
          "line": 268,
          "doc": "A flock is one entity with many birds. A real map gives us its keys in small letters. The first one leads, and the others keep their places ",
          "span": 30
        },
        {
          "name": "WorldSimulation::step_bird",
          "line": 298,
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
      "path": "engine/world/src/world_sim_interaction.cpp",
      "module": "engine/world",
      "lines": 745,
      "ext": ".cpp",
      "symbol_count": 17,
      "symbols": [
        {
          "name": "WorldSimulation::drive_momentary_targets",
          "line": 19,
          "doc": "A crank wheel turns the brushes it targets along with it.",
          "span": 120
        },
        {
          "name": "WorldSimulation::step_momentary_button",
          "line": 139,
          "doc": "bridges are strictly non-usable directly by the player \u2014 only the crankwheel drives them!",
          "span": 63
        },
        {
          "name": "WorldSimulation::consider_brush_for_use",
          "line": 202,
          "doc": "Is this brush the best one to press [E] on? Wall chargers are used right away.",
          "span": 112
        },
        {
          "name": "WorldSimulation::is_in_zone",
          "line": 314,
          "doc": "everybody on the map. `from` and `to` are the middle of a hull. Everything that is no zone counts as touched.",
          "span": 22
        },
        {
          "name": "WorldSimulation::is_npc_in_zone",
          "line": 336,
          "doc": "",
          "span": 8
        },
        {
          "name": "WorldSimulation::is_brush_touched",
          "line": 344,
          "doc": "Does the player, or whatever else may set off this brush, touch it?",
          "span": 58
        },
        {
          "name": "WorldSimulation::step_trigger_hurt",
          "line": 402,
          "doc": "",
          "span": 40
        },
        {
          "name": "WorldSimulation::touch_brush",
          "line": 442,
          "doc": "What happens when the player touches a trigger, door, conveyor and so on.",
          "span": 57
        },
        {
          "name": "WorldSimulation::step_brush_interactions",
          "line": 499,
          "doc": "",
          "span": 41
        },
        {
          "name": "WorldSimulation::find_usable_npc",
          "line": 540,
          "doc": "Check Friendly followable NPCs within [E] USE reach (<= 118 units)",
          "span": 29
        },
        {
          "name": "WorldSimulation::apply_use",
          "line": 569,
          "doc": "The player just pressed [E].",
          "span": 22
        },
        {
          "name": "WorldSimulation::emit_pickup_slice",
          "line": 591,
          "doc": "Shows a pickup in the world, or hides it.",
          "span": 14
        },
        {
          "name": "WorldSimulation::drop_crate_item",
          "line": 605,
          "doc": "The items of all crates lie ready from the start, so this only has to bring one out.",
          "span": 18
        },
        {
          "name": "WorldSimulation::put_item_back",
          "line": 623,
          "doc": "An item of a saved game. `in`: the rest of its line, which games from before v0.11.7 do not have.",
          "span": 28
        },
        {
          "name": "WorldSimulation::dispense_can",
          "line": 651,
          "doc": "A soda machine gives one can after another, but never a second one while the first is still there.",
          "span": 15
        },
        {
          "name": "WorldSimulation::step_pickups",
          "line": 666,
          "doc": "Point Pickups (healthkits, HEV batteries, weapons, ammo)",
          "span": 70
        },
        {
          "name": "WorldSimulation::take_teleport",
          "line": 736,
          "doc": "",
          "span": 10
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
      "lines": 294,
      "ext": ".hpp",
      "symbol_count": 18,
      "symbols": [
        {
          "name": "to_lower",
          "line": 17,
          "doc": "",
          "span": 8
        },
        {
          "name": "aabb_overlaps",
          "line": 25,
          "doc": "",
          "span": 6
        },
        {
          "name": "segment_intersects_aabb",
          "line": 31,
          "doc": "",
          "span": 24
        },
        {
          "name": "rotate_aabb_xy",
          "line": 55,
          "doc": "",
          "span": 26
        },
        {
          "name": "get_kv_float",
          "line": 81,
          "doc": "",
          "span": 10
        },
        {
          "name": "get_kv_str",
          "line": 91,
          "doc": "",
          "span": 5
        },
        {
          "name": "parse_vec3",
          "line": 96,
          "doc": "",
          "span": 5
        },
        {
          "name": "movedir_from_angle",
          "line": 101,
          "doc": "",
          "span": 7
        },
        {
          "name": "strip_leading_bang",
          "line": 108,
          "doc": "",
          "span": 10
        },
        {
          "name": "npc_speed",
          "line": 118,
          "doc": "",
          "span": 7
        },
        {
          "name": "rot_axis_from_spawnflags",
          "line": 125,
          "doc": "",
          "span": 6
        },
        {
          "name": "parse_movedir_from_kv",
          "line": 131,
          "doc": "",
          "span": 19
        },
        {
          "name": "parse_rendercolor",
          "line": 150,
          "doc": "",
          "span": 9
        },
        {
          "name": "try_map_pickup_classname",
          "line": 159,
          "doc": "",
          "span": 35
        },
        {
          "name": "breakable_spawn_object_classname",
          "line": 194,
          "doc": "What a crate can hold, by the number that map makers choose (`spawnobject`, 0 = nothing).",
          "span": 30
        },
        {
          "name": "try_map_weaponbox_kv",
          "line": 224,
          "doc": "Maps a `weaponbox` key/value pair (HL1 ammo-name keys from weapons.cpp:1246-1395 or weapon_*/ammo_* names).",
          "span": 34
        },
        {
          "name": "move_pickup",
          "line": 258,
          "doc": "Everybody fights the other side. Soldiers and aliens also fight each other.",
          "span": 14
        },
        {
          "name": "npc_middle",
          "line": 272,
          "doc": "",
          "span": 23
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/world_sim_load.cpp",
      "module": "engine/world",
      "lines": 1154,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "WorldSimulation::clear",
          "line": 20,
          "doc": "",
          "span": 87
        },
        {
          "name": "WorldSimulation::load_from_world",
          "line": 107,
          "doc": "",
          "span": 810
        },
        {
          "name": "WorldSimulation::ground_entities",
          "line": 917,
          "doc": "",
          "span": 35
        },
        {
          "name": "WorldSimulation::settle_bodies",
          "line": 952,
          "doc": "brush entities, so their solids have to be there already.",
          "span": 17
        },
        {
          "name": "WorldSimulation::bind_pickup_mesh",
          "line": 969,
          "doc": "",
          "span": 21
        },
        {
          "name": "WorldSimulation::fire_auto_triggers",
          "line": 990,
          "doc": "",
          "span": 32
        },
        {
          "name": "WorldSimulation::shut_door_behind_player",
          "line": 1022,
          "doc": "Without this, `changetarget` shuts it and the player is thrown out of the map at once.",
          "span": 20
        },
        {
          "name": "WorldSimulation::apply_landmark_transition",
          "line": 1042,
          "doc": "",
          "span": 113
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/world_sim_load_brushes.cpp",
      "module": "engine/world",
      "lines": 701,
      "ext": ".cpp",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "crate_item_of",
          "line": 16,
          "doc": "",
          "span": 18
        },
        {
          "name": "WorldSimulation::load_brush_entity_from_world",
          "line": 34,
          "doc": "",
          "span": 668
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/world_sim_monsters.cpp",
      "module": "engine/world",
      "lines": 994,
      "ext": ".cpp",
      "symbol_count": 29,
      "symbols": [
        {
          "name": "set_up_flyer",
          "line": 30,
          "doc": "The Ichthyosaur, the Apache and the Osprey. Returns false for everybody else.",
          "span": 38
        },
        {
          "name": "side_of",
          "line": 68,
          "doc": "",
          "span": 8
        },
        {
          "name": "are_enemies",
          "line": 76,
          "doc": "",
          "span": 6
        },
        {
          "name": "make_npc",
          "line": 82,
          "doc": "",
          "span": 283
        },
        {
          "name": "apply_npc_keys",
          "line": 365,
          "doc": "The keys that every NPC can have, whatever its class is",
          "span": 79
        },
        {
          "name": "line_touches_box",
          "line": 444,
          "doc": "Does the line from `a` to `b` touch the box?",
          "span": 13
        },
        {
          "name": "npc_box",
          "line": 457,
          "doc": "",
          "span": 5
        },
        {
          "name": "beam",
          "line": 462,
          "doc": "",
          "span": 18
        },
        {
          "name": "WorldSimulation::find_npc_enemy",
          "line": 480,
          "doc": "----------------------------------------------------------------------------------------------------------------",
          "span": 17
        },
        {
          "name": "WorldSimulation::npc_sees",
          "line": 497,
          "doc": "Walls block the view. Other NPCs do not.",
          "span": 6
        },
        {
          "name": "WorldSimulation::is_free_view",
          "line": 503,
          "doc": "",
          "span": 13
        },
        {
          "name": "WorldSimulation::is_near_player",
          "line": 516,
          "doc": "",
          "span": 5
        },
        {
          "name": "WorldSimulation::is_in_water",
          "line": 521,
          "doc": "",
          "span": 9
        },
        {
          "name": "WorldSimulation::hurt_npc_enemy",
          "line": 530,
          "doc": "",
          "span": 5
        },
        {
          "name": "WorldSimulation::play_npc_sound",
          "line": 535,
          "doc": "",
          "span": 9
        },
        {
          "name": "WorldSimulation::step_npc_friend",
          "line": 544,
          "doc": "----------------------------------------------------------------------------------------------------------------",
          "span": 57
        },
        {
          "name": "WorldSimulation::explode_tripmine",
          "line": 601,
          "doc": "----------------------------------------------------------------------------------------------------------------",
          "span": 14
        },
        {
          "name": "WorldSimulation::step_tripmine",
          "line": 615,
          "doc": "",
          "span": 40
        },
        {
          "name": "WorldSimulation::player_is_held",
          "line": 655,
          "doc": "----------------------------------------------------------------------------------------------------------------",
          "span": 1
        },
        {
          "name": "std::any_of",
          "line": 656,
          "doc": "",
          "span": 5
        },
        {
          "name": "WorldSimulation::step_barnacle",
          "line": 661,
          "doc": "",
          "span": 94
        },
        {
          "name": "WorldSimulation::step_leech",
          "line": 755,
          "doc": "----------------------------------------------------------------------------------------------------------------",
          "span": 48
        },
        {
          "name": "WorldSimulation::step_controller",
          "line": 803,
          "doc": "----------------------------------------------------------------------------------------------------------------",
          "span": 59
        },
        {
          "name": "WorldSimulation::burst_npc_shot",
          "line": 862,
          "doc": "",
          "span": 20
        },
        {
          "name": "WorldSimulation::step_npc_shots",
          "line": 882,
          "doc": "",
          "span": 49
        },
        {
          "name": "WorldSimulation::trigger_npcs",
          "line": 931,
          "doc": "a noise at the player's place, like at the ladder of c1a4i. The beaten Nihilanth sends the player to the end of the game.",
          "span": 20
        },
        {
          "name": "WorldSimulation::fire_npc_condition",
          "line": 951,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::serialize_npc_ai",
          "line": 957,
          "doc": "",
          "span": 12
        },
        {
          "name": "WorldSimulation::deserialize_npc_ai_line",
          "line": 969,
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
      "path": "engine/world/src/world_sim_npcs.cpp",
      "module": "engine/world",
      "lines": 262,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "WorldSimulation::npc_runs_into_player",
          "line": 18,
          "doc": "who shares space with a solid character cannot move any more. Getting out again is always allowed.",
          "span": 18
        },
        {
          "name": "WorldSimulation::move_npc",
          "line": 36,
          "doc": "Walks a character, up stairs and along walls, and keeps it on the floor. It stops in front of the player.",
          "span": 77
        },
        {
          "name": "WorldSimulation::fly_npc",
          "line": 113,
          "doc": "One step through air or water, along walls. It stops in front of the player too.",
          "span": 21
        },
        {
          "name": "WorldSimulation::find_monster_clip",
          "line": 134,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::place_npc",
          "line": 144,
          "doc": "Moves an NPC unless a monster clip is in its way. One that lies below it carries it. Returns whether it moved.",
          "span": 13
        },
        {
          "name": "WorldSimulation::step_npc_script",
          "line": 157,
          "doc": "Returns false if the NPC is in no script.",
          "span": 38
        },
        {
          "name": "WorldSimulation::set_npc_pace",
          "line": 195,
          "doc": "",
          "span": 9
        },
        {
          "name": "WorldSimulation::step_npcs",
          "line": 204,
          "doc": "Every NPC takes its turn.",
          "span": 59
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/world_sim_paths.cpp",
      "module": "engine/world",
      "lines": 252,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "WorldSimulation::door_for_npc",
          "line": 48,
          "doc": "name waits for its button, except when it is one that has to be used.",
          "span": 10
        },
        {
          "name": "WorldSimulation::open_door_for_npc",
          "line": 58,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::can_walk",
          "line": 68,
          "doc": "Could this NPC walk straight on from one place to another, apart from what is in `met`?",
          "span": 37
        },
        {
          "name": "WorldSimulation::can_walk_straight",
          "line": 105,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::step_walk_nodes",
          "line": 111,
          "doc": "Finds the links of a few nodes, once somebody needs a way. They stay the same for the whole map.",
          "span": 27
        },
        {
          "name": "WorldSimulation::walk_floor",
          "line": 138,
          "doc": "Mappers put nodes a bit above the floor",
          "span": 16
        },
        {
          "name": "WorldSimulation::find_way",
          "line": 154,
          "doc": "The shortest way along the nodes. Empty when there is none.",
          "span": 60
        },
        {
          "name": "WorldSimulation::walk_npc",
          "line": 214,
          "doc": "Walks up to `distance` towards `goal`: straight on, and along the nodes when something is in the way.",
          "span": 39
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/world_sim_places.cpp",
      "module": "engine/world",
      "lines": 170,
      "ext": ".cpp",
      "symbol_count": 6,
      "symbols": [
        {
          "name": "WorldSimulation::is_place_taken",
          "line": 32,
          "doc": "Is somebody of his side there already, or on his way, or has somebody died there?",
          "span": 11
        },
        {
          "name": "WorldSimulation::is_good_place",
          "line": 43,
          "doc": "",
          "span": 14
        },
        {
          "name": "WorldSimulation::find_place_in_network",
          "line": 57,
          "doc": "The way there goes into `npc.way`, and walk_npc follows it.",
          "span": 41
        },
        {
          "name": "WorldSimulation::find_way_in_network",
          "line": 98,
          "doc": "The shortest way in the network of the bots. Empty when there is none that somebody can walk.",
          "span": 23
        },
        {
          "name": "WorldSimulation::find_fight_place",
          "line": 121,
          "doc": "",
          "span": 33
        },
        {
          "name": "WorldSimulation::find_way_out",
          "line": 154,
          "doc": "Away from a grenade: as far as possible, and best around a corner.",
          "span": 17
        }
      ],
      "deps": [
        "engine/ai",
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/world_sim_pushables.cpp",
      "module": "engine/world",
      "lines": 530,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "point_to_aabb_dist",
          "line": 18,
          "doc": "Returns shortest Euclidean distance from a point to an AABB (0 when inside).",
          "span": 11
        },
        {
          "name": "aabb_surface_dist",
          "line": 29,
          "doc": "Returns shortest horizontal+vertical surface distance between two AABBs (0 when overlapping).",
          "span": 9
        },
        {
          "name": "sweep_aabb_vs_aabb_axis",
          "line": 38,
          "doc": "against an obstacle box [obs_min, obs_max] with `skin` separation. Returns clamped delta.",
          "span": 47
        },
        {
          "name": "sweep_aabb_vs_bsp_axis",
          "line": 85,
          "doc": "The samples start inside the box, and the box is one of those brushes, so it has to leave out itself.",
          "span": 75
        },
        {
          "name": "WorldSimulation::find_crate_in_hand",
          "line": 160,
          "doc": "crate, although the one at the player's feet may leave the middle of the view. Returns -1 for none.",
          "span": 28
        },
        {
          "name": "WorldSimulation::step_pushables",
          "line": 188,
          "doc": "",
          "span": 270
        },
        {
          "name": "WorldSimulation::crate_holds_hull",
          "line": 458,
          "doc": "",
          "span": 15
        },
        {
          "name": "WorldSimulation::free_player_from_crates",
          "line": 473,
          "doc": "",
          "span": 58
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/world_sim_restore.cpp",
      "module": "engine/world",
      "lines": 125,
      "ext": ".cpp",
      "symbol_count": 7,
      "symbols": [
        {
          "name": "visit_all",
          "line": 18,
          "doc": "",
          "span": 19
        },
        {
          "name": "WorldSimulation::keep_map_start",
          "line": 37,
          "doc": "",
          "span": 4
        },
        {
          "name": "WorldSimulation::switch_back_to_start",
          "line": 41,
          "doc": "",
          "span": 29
        },
        {
          "name": "WorldSimulation::forget_what_happened",
          "line": 70,
          "doc": "",
          "span": 17
        },
        {
          "name": "WorldSimulation::has_told",
          "line": 87,
          "doc": "",
          "span": 4
        },
        {
          "name": "WorldSimulation::serialize_switches",
          "line": 91,
          "doc": "",
          "span": 11
        },
        {
          "name": "WorldSimulation::deserialize_switch_line",
          "line": 102,
          "doc": "",
          "span": 24
        }
      ],
      "deps": [
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/world_sim_scenery.cpp",
      "module": "engine/world",
      "lines": 75,
      "ext": ".cpp",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "sim_detail::make_scenery",
          "line": 44,
          "doc": "",
          "span": 26
        },
        {
          "name": "WorldSimulation::load_scenery",
          "line": 70,
          "doc": "",
          "span": 6
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/world_sim_scripts.cpp",
      "module": "engine/world",
      "lines": 738,
      "ext": ".cpp",
      "symbol_count": 31,
      "symbols": [
        {
          "name": "WorldSimulation::load_scripted_sequence",
          "line": 46,
          "doc": "----------------------------------------------------------------------------------------------------------------",
          "span": 34
        },
        {
          "name": "WorldSimulation::find_script_actor",
          "line": 80,
          "doc": "A monster that is busy with another sequence cannot be taken, so `sq` has to wait for it.",
          "span": 26
        },
        {
          "name": "WorldSimulation::trigger_scripted_sequence",
          "line": 106,
          "doc": "",
          "span": 36
        },
        {
          "name": "WorldSimulation::play_npc_script",
          "line": 142,
          "doc": "The monster is on its mark. Without an animation the sequence is already over.",
          "span": 15
        },
        {
          "name": "WorldSimulation::release_npc_script",
          "line": 157,
          "doc": "Frees the monster without firing anything. The sequence can be triggered again.",
          "span": 15
        },
        {
          "name": "WorldSimulation::finish_npc_script",
          "line": 172,
          "doc": "Frees the monster before the targets fire, because the next sequence of a chain often wants the same monster.",
          "span": 23
        },
        {
          "name": "WorldSimulation::notify_npc_script_finished",
          "line": 195,
          "doc": "",
          "span": 8
        },
        {
          "name": "WorldSimulation::step_scripted_sequences",
          "line": 203,
          "doc": "",
          "span": 21
        },
        {
          "name": "WorldSimulation::load_monster_maker",
          "line": 224,
          "doc": "----------------------------------------------------------------------------------------------------------------",
          "span": 24
        },
        {
          "name": "WorldSimulation::create_monster_maker_pools",
          "line": 248,
          "doc": "mesh from the start, ids stay the same, and a saved game finds all of them again.",
          "span": 35
        },
        {
          "name": "WorldSimulation::trigger_monster_maker",
          "line": 283,
          "doc": "",
          "span": 11
        },
        {
          "name": "WorldSimulation::step_monster_makers",
          "line": 294,
          "doc": "",
          "span": 27
        },
        {
          "name": "WorldSimulation::release_snark",
          "line": 321,
          "doc": "A living snark is a thing in flight, and not an NPC: it jumps, bites and bursts in the hands of the runtime.",
          "span": 6
        },
        {
          "name": "WorldSimulation::make_monster",
          "line": 327,
          "doc": "",
          "span": 63
        },
        {
          "name": "WorldSimulation::fire_script_entities",
          "line": 390,
          "doc": "----------------------------------------------------------------------------------------------------------------",
          "span": 16
        },
        {
          "name": "WorldSimulation::kill_script_entities",
          "line": 406,
          "doc": "",
          "span": 16
        },
        {
          "name": "WorldSimulation::serialize_scripts",
          "line": 422,
          "doc": "",
          "span": 18
        },
        {
          "name": "WorldSimulation::deserialize_script_line",
          "line": 440,
          "doc": "",
          "span": 61
        },
        {
          "name": "approach",
          "line": 501,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::load_camera",
          "line": 507,
          "doc": "",
          "span": 20
        },
        {
          "name": "WorldSimulation::find_entity_position",
          "line": 527,
          "doc": "",
          "span": 15
        },
        {
          "name": "WorldSimulation::camera_view",
          "line": 542,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::trigger_camera",
          "line": 548,
          "doc": "",
          "span": 32
        },
        {
          "name": "WorldSimulation::step_cameras",
          "line": 580,
          "doc": "",
          "span": 59
        },
        {
          "name": "WorldSimulation::serialize_cameras",
          "line": 639,
          "doc": "",
          "span": 11
        },
        {
          "name": "WorldSimulation::deserialize_camera_line",
          "line": 650,
          "doc": "",
          "span": 31
        },
        {
          "name": "WorldSimulation::load_player_loadsaved",
          "line": 681,
          "doc": "----------------------------------------------------------------------------------------------------------------",
          "span": 19
        },
        {
          "name": "WorldSimulation::trigger_player_loadsaved",
          "line": 700,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::step_player_loadsaved",
          "line": 710,
          "doc": "",
          "span": 11
        },
        {
          "name": "WorldSimulation::failure_fade",
          "line": 721,
          "doc": "",
          "span": 8
        },
        {
          "name": "WorldSimulation::take_reload_request",
          "line": 729,
          "doc": "",
          "span": 10
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/world_sim_soldiers.cpp",
      "module": "engine/world",
      "lines": 574,
      "ext": ".cpp",
      "symbol_count": 19,
      "symbols": [
        {
          "name": "weapons_of",
          "line": 77,
          "doc": "",
          "span": 10
        },
        {
          "name": "begin",
          "line": 87,
          "doc": "",
          "span": 12
        },
        {
          "name": "sim_detail::set_up_soldier",
          "line": 99,
          "doc": "----------------------------------------------------------------------------------------------------------------",
          "span": 10
        },
        {
          "name": "WorldSimulation::npc_random",
          "line": 109,
          "doc": "",
          "span": 9
        },
        {
          "name": "WorldSimulation::is_squad_mate",
          "line": 118,
          "doc": "----------------------------------------------------------------------------------------------------------------",
          "span": 8
        },
        {
          "name": "WorldSimulation::soldier_says",
          "line": 126,
          "doc": "One of the sentences HG_<about>0, HG_<about>1 and so on. Only one soldier talks at a time.",
          "span": 19
        },
        {
          "name": "WorldSimulation::friend_in_the_way",
          "line": 145,
          "doc": "Would a shot hit a friend first?",
          "span": 2
        },
        {
          "name": "std::any_of",
          "line": 147,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::shoot_bullets",
          "line": 157,
          "doc": "Bullets fly where the gun points, more or less. They hit the first thing in their way.",
          "span": 53
        },
        {
          "name": "WorldSimulation::aim_grenade",
          "line": 210,
          "doc": "How fast a grenade has to leave the hand to come down at the target. False when something is in its way, or a friend stands there.",
          "span": 29
        },
        {
          "name": "WorldSimulation::claims_fight",
          "line": 239,
          "doc": "Two of a squad shoot at the same enemy. The others move, wait or reload until it is their turn.",
          "span": 8
        },
        {
          "name": "WorldSimulation::go_on_with_task",
          "line": 247,
          "doc": "Goes on with what he has begun. Returns false when it is over.",
          "span": 102
        },
        {
          "name": "WorldSimulation::choose_task",
          "line": 349,
          "doc": "What to do next, with an enemy around.",
          "span": 78
        },
        {
          "name": "WorldSimulation::step_soldier",
          "line": 427,
          "doc": "",
          "span": 57
        },
        {
          "name": "WorldSimulation::chat",
          "line": 484,
          "doc": "Nothing happens: now and then somebody says something, and a mate answers.",
          "span": 26
        },
        {
          "name": "WorldSimulation::prepare_dropped_weapons",
          "line": 510,
          "doc": "Like the items in crates, the weapons are there from the start, and nobody can see them until their owner dies.",
          "span": 25
        },
        {
          "name": "WorldSimulation::drop_weapons",
          "line": 535,
          "doc": "",
          "span": 18
        },
        {
          "name": "WorldSimulation::serialize_dropped_weapons",
          "line": 553,
          "doc": "",
          "span": 8
        },
        {
          "name": "WorldSimulation::deserialize_dropped_weapon_line",
          "line": 561,
          "doc": "",
          "span": 14
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/world_sim_state.cpp",
      "module": "engine/world",
      "lines": 1126,
      "ext": ".cpp",
      "symbol_count": 40,
      "symbols": [
        {
          "name": "WorldSimulation::collect_solid_boxes",
          "line": 20,
          "doc": "",
          "span": 142
        },
        {
          "name": "WorldSimulation::take_dirty_vertex_slices",
          "line": 162,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::take_sound_events",
          "line": 168,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::take_sentence_events",
          "line": 174,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::take_teleport_events",
          "line": 180,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::pickup_count",
          "line": 186,
          "doc": "",
          "span": 4
        },
        {
          "name": "WorldSimulation::take_pickup_events",
          "line": 190,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::take_damage_events",
          "line": 196,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::check_teleport_overlap",
          "line": 202,
          "doc": "",
          "span": 27
        },
        {
          "name": "WorldSimulation::take_submodel_tex_frame_events",
          "line": 229,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::take_sprite_toggle_events",
          "line": 235,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::entity_tex_frame_by_targetname",
          "line": 241,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::sprite_active_by_targetname",
          "line": 251,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::take_push_events",
          "line": 261,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::take_fx_events",
          "line": 267,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::take_weapon_strip_event",
          "line": 273,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::set_global_state",
          "line": 279,
          "doc": "",
          "span": 5
        },
        {
          "name": "WorldSimulation::take_changelevel_request",
          "line": 284,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::intact_breakable_count",
          "line": 290,
          "doc": "",
          "span": 8
        },
        {
          "name": "WorldSimulation::entity_state_by_targetname",
          "line": 298,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::entity_offset_by_targetname",
          "line": 308,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::entity_frame_delta",
          "line": 318,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::is_entity_moving",
          "line": 328,
          "doc": "",
          "span": 17
        },
        {
          "name": "WorldSimulation::query_actor_volume_effects",
          "line": 345,
          "doc": "",
          "span": 48
        },
        {
          "name": "WorldSimulation::query_actor_ground_mover",
          "line": 393,
          "doc": "",
          "span": 46
        },
        {
          "name": "WorldSimulation::entity_yaw_by_targetname",
          "line": 439,
          "doc": "",
          "span": 13
        },
        {
          "name": "WorldSimulation::entity_yaw_delta",
          "line": 452,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::entity_world_pivot",
          "line": 462,
          "doc": "",
          "span": 14
        },
        {
          "name": "WorldSimulation::alive_npc_count",
          "line": 476,
          "doc": "",
          "span": 8
        },
        {
          "name": "WorldSimulation::raycast_npc",
          "line": 484,
          "doc": "",
          "span": 15
        },
        {
          "name": "WorldSimulation::damage_npc",
          "line": 499,
          "doc": "",
          "span": 62
        },
        {
          "name": "WorldSimulation::serialize_state",
          "line": 561,
          "doc": "",
          "span": 97
        },
        {
          "name": "WorldSimulation::deserialize_state",
          "line": 658,
          "doc": "",
          "span": 243
        },
        {
          "name": "WorldSimulation::try_collect_pickup_for_actor",
          "line": 901,
          "doc": "",
          "span": 45
        },
        {
          "name": "WorldSimulation::append_interaction_keys",
          "line": 946,
          "doc": "",
          "span": 31
        },
        {
          "name": "WorldSimulation::probe_brushes",
          "line": 977,
          "doc": "",
          "span": 20
        },
        {
          "name": "WorldSimulation::probe_movers",
          "line": 997,
          "doc": "",
          "span": 54
        },
        {
          "name": "WorldSimulation::movers_behind",
          "line": 1051,
          "doc": "",
          "span": 26
        },
        {
          "name": "WorldSimulation::export_replicated_states",
          "line": 1077,
          "doc": "",
          "span": 24
        },
        {
          "name": "WorldSimulation::apply_replicated_states",
          "line": 1101,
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
      "path": "engine/world/src/world_sim_story.cpp",
      "module": "engine/world",
      "lines": 107,
      "ext": ".cpp",
      "symbol_count": 6,
      "symbols": [
        {
          "name": "WorldSimulation::load_story_entity",
          "line": 19,
          "doc": "",
          "span": 28
        },
        {
          "name": "WorldSimulation::load_gib_shooter",
          "line": 47,
          "doc": "env_shooter and gibshooter throw pieces of wood, metal and so on, and env_blood splashes. We show them as debris or sparks, not as models.",
          "span": 28
        },
        {
          "name": "WorldSimulation::tell_story",
          "line": 75,
          "doc": "",
          "span": 9
        },
        {
          "name": "WorldSimulation::fire_story_entities",
          "line": 84,
          "doc": "",
          "span": 7
        },
        {
          "name": "WorldSimulation::kill_story_entities",
          "line": 91,
          "doc": "",
          "span": 7
        },
        {
          "name": "WorldSimulation::step_story_entities",
          "line": 98,
          "doc": "A target_cdaudio plays as soon as the player comes near.",
          "span": 10
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/world_sim_trains.cpp",
      "module": "engine/world",
      "lines": 460,
      "ext": ".cpp",
      "symbol_count": 12,
      "symbols": [
        {
          "name": "WorldSimulation::train_on_trackchange",
          "line": 16,
          "doc": "",
          "span": 20
        },
        {
          "name": "WorldSimulation::activate_trackchange",
          "line": 36,
          "doc": "",
          "span": 49
        },
        {
          "name": "WorldSimulation::activate_train",
          "line": 85,
          "doc": "",
          "span": 19
        },
        {
          "name": "WorldSimulation::step_trackchange_carry",
          "line": 104,
          "doc": "",
          "span": 21
        },
        {
          "name": "WorldSimulation::finish_trackchange",
          "line": 125,
          "doc": "",
          "span": 28
        },
        {
          "name": "WorldSimulation::crush_rider",
          "line": 153,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::step_train",
          "line": 163,
          "doc": "",
          "span": 185
        },
        {
          "name": "WorldSimulation::yaw_on_track",
          "line": 348,
          "doc": "",
          "span": 19
        },
        {
          "name": "WorldSimulation::next_track_after_level_change",
          "line": 367,
          "doc": "",
          "span": 35
        },
        {
          "name": "WorldSimulation::entity_id_by_targetname",
          "line": 402,
          "doc": "",
          "span": 8
        },
        {
          "name": "WorldSimulation::is_inside_or_above",
          "line": 410,
          "doc": "",
          "span": 20
        },
        {
          "name": "WorldSimulation::sync_parented_children",
          "line": 430,
          "doc": "",
          "span": 31
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/world_sim_transitions.cpp",
      "module": "engine/world",
      "lines": 223,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "text",
          "line": 30,
          "doc": "",
          "span": 15
        },
        {
          "name": "WorldSimulation::in_transition_volume",
          "line": 45,
          "doc": "Volumes with the name of the landmark say who goes along. Without one, everybody may.",
          "span": 10
        },
        {
          "name": "WorldSimulation::collect_travellers",
          "line": 55,
          "doc": "",
          "span": 44
        },
        {
          "name": "arriving_companions",
          "line": 99,
          "doc": "Companions become entities of the new map, so that they get a model and a place in saved games like all others.",
          "span": 50
        },
        {
          "name": "add_companions",
          "line": 149,
          "doc": "",
          "span": 14
        },
        {
          "name": "write_companions",
          "line": 163,
          "doc": "",
          "span": 12
        },
        {
          "name": "read_companions",
          "line": 175,
          "doc": "",
          "span": 17
        },
        {
          "name": "WorldSimulation::place_arriving_crates",
          "line": 192,
          "doc": "name, with the same size at the same place.",
          "span": 32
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
      "lines": 1200,
      "ext": ".cpp",
      "symbol_count": 18,
      "symbols": [
        {
          "name": "WorldSimulation::lookup_path_node",
          "line": 17,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::is_multisource_ready",
          "line": 23,
          "doc": "",
          "span": 12
        },
        {
          "name": "WorldSimulation::is_master_triggered",
          "line": 35,
          "doc": "",
          "span": 11
        },
        {
          "name": "WorldSimulation::queue_changelevel",
          "line": 46,
          "doc": "",
          "span": 56
        },
        {
          "name": "WorldSimulation::kill_target",
          "line": 102,
          "doc": "",
          "span": 121
        },
        {
          "name": "WorldSimulation::break_entity",
          "line": 223,
          "doc": "",
          "span": 105
        },
        {
          "name": "WorldSimulation::fire_entity_targets",
          "line": 328,
          "doc": "",
          "span": 17
        },
        {
          "name": "WorldSimulation::emit_env_fx",
          "line": 345,
          "doc": "",
          "span": 38
        },
        {
          "name": "WorldSimulation::step_env_beams",
          "line": 383,
          "doc": "",
          "span": 112
        },
        {
          "name": "WorldSimulation::damage_breakables_in_radius",
          "line": 495,
          "doc": "",
          "span": 39
        },
        {
          "name": "WorldSimulation::activate_entity",
          "line": 534,
          "doc": "",
          "span": 208
        },
        {
          "name": "WorldSimulation::fire_target",
          "line": 742,
          "doc": "",
          "span": 4
        },
        {
          "name": "WorldSimulation::fire_target_impl",
          "line": 746,
          "doc": "",
          "span": 308
        },
        {
          "name": "WorldSimulation::damage_entity",
          "line": 1054,
          "doc": "",
          "span": 64
        },
        {
          "name": "WorldSimulation::trigger_nearby_use",
          "line": 1118,
          "doc": "",
          "span": 36
        },
        {
          "name": "WorldSimulation::export_charger_stations",
          "line": 1154,
          "doc": "",
          "span": 26
        },
        {
          "name": "WorldSimulation::drain_charger",
          "line": 1180,
          "doc": "",
          "span": 14
        },
        {
          "name": "WorldSimulation::take_crossfire_siren_event",
          "line": 1194,
          "doc": "",
          "span": 7
        }
      ],
      "deps": [
        "engine/core",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/world_sim_vehicles.cpp",
      "module": "engine/world",
      "lines": 794,
      "ext": ".cpp",
      "symbol_count": 12,
      "symbols": [
        {
          "name": "wrap_angle_pi",
          "line": 18,
          "doc": "",
          "span": 6
        },
        {
          "name": "single_identity_bone",
          "line": 24,
          "doc": "",
          "span": 11
        },
        {
          "name": "WorldSimulation::dismount_vehicle_and_turret",
          "line": 35,
          "doc": "",
          "span": 17
        },
        {
          "name": "WorldSimulation::controlled_vehicle_speed",
          "line": 52,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::take_turret_fire_events",
          "line": 62,
          "doc": "",
          "span": 6
        },
        {
          "name": "WorldSimulation::entity_angle_delta_deg",
          "line": 68,
          "doc": "",
          "span": 10
        },
        {
          "name": "WorldSimulation::lookup_prev_path_node",
          "line": 78,
          "doc": "",
          "span": 17
        },
        {
          "name": "WorldSimulation::reset_for_new_round",
          "line": 95,
          "doc": "",
          "span": 52
        },
        {
          "name": "WorldSimulation::train_driven_from_deck",
          "line": 147,
          "doc": "A train without `func_traincontrols` is driven from anywhere on it, like those of On a Rail. Returns its id, or -1.",
          "span": 18
        },
        {
          "name": "WorldSimulation::try_toggle_vehicle_or_turret_use",
          "line": 165,
          "doc": "",
          "span": 162
        },
        {
          "name": "WorldSimulation::step_vehicles_and_turrets",
          "line": 327,
          "doc": "",
          "span": 403
        },
        {
          "name": "WorldSimulation::raycast_npc_hitbox",
          "line": 730,
          "doc": "",
          "span": 65
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/world_sim_water.cpp",
      "module": "engine/world",
      "lines": 57,
      "ext": ".cpp",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "WorldSimulation::load_moving_water",
          "line": 15,
          "doc": "",
          "span": 29
        },
        {
          "name": "WorldSimulation::move_water",
          "line": 44,
          "doc": "The volumes in which one swims follow the water that one sees.",
          "span": 14
        }
      ],
      "deps": [
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/world_sim_zones.cpp",
      "module": "engine/world",
      "lines": 56,
      "ext": ".cpp",
      "symbol_count": 3,
      "symbols": [
        {
          "name": "WorldSimulation::zone_effects",
          "line": 9,
          "doc": "",
          "span": 29
        },
        {
          "name": "WorldSimulation::teleport_of",
          "line": 38,
          "doc": "Where a teleport sends this player: the floor of its destination.",
          "span": 12
        },
        {
          "name": "WorldSimulation::set_item_there",
          "line": 50,
          "doc": "",
          "span": 7
        }
      ],
      "deps": [
        "engine/physics",
        "engine/world"
      ]
    },
    {
      "path": "engine/world/src/world_simulation.cpp",
      "module": "engine/world",
      "lines": 358,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "evaluate_goldsrc_lightstyles",
          "line": 40,
          "doc": "",
          "span": 18
        },
        {
          "name": "WorldSimulation::evaluate_lightstyle_scales_64",
          "line": 58,
          "doc": "",
          "span": 22
        },
        {
          "name": "WorldSimulation::is_lightstyle_active",
          "line": 80,
          "doc": "",
          "span": 15
        },
        {
          "name": "WorldSimulation::step_delayed_fires",
          "line": 95,
          "doc": "Advance delayed target fires (multi_manager, trigger_relay, delayed trigger_auto)",
          "span": 27
        },
        {
          "name": "WorldSimulation::step_env_sound_zones",
          "line": 122,
          "doc": "The nearest env_sound the player can hear sets the room echo.",
          "span": 26
        },
        {
          "name": "WorldSimulation::build_step_boxes",
          "line": 148,
          "doc": "Fills in where the player moved from and which moving boxes can set off triggers.",
          "span": 32
        },
        {
          "name": "WorldSimulation::step_movers",
          "line": 180,
          "doc": "Advance mover state machines & emit updated vertex slices",
          "span": 84
        },
        {
          "name": "WorldSimulation::step",
          "line": 264,
          "doc": "",
          "span": 95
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
      "path": "platform/android/app/src/main/cpp/android_bridge_helpers.hpp",
      "module": "platform/android",
      "lines": 344,
      "ext": ".hpp",
      "symbol_count": 12,
      "symbols": [
        {
          "name": "jstring_to_std",
          "line": 33,
          "doc": "",
          "span": 10
        },
        {
          "name": "sanitize_modified_utf8",
          "line": 43,
          "doc": "so JNI env->NewStringUTF never aborts under ART CheckJNI.",
          "span": 55
        },
        {
          "name": "normalize_rel_key",
          "line": 98,
          "doc": "",
          "span": 9
        },
        {
          "name": "is_cstrike_map_label",
          "line": 107,
          "doc": "",
          "span": 18
        },
        {
          "name": "ensure_android_extra_cvars",
          "line": 125,
          "doc": "",
          "span": 15
        },
        {
          "name": "exec_cfg_file_if_present",
          "line": 140,
          "doc": "",
          "span": 19
        },
        {
          "name": "load_android_engine_settings",
          "line": 159,
          "doc": "",
          "span": 13
        },
        {
          "name": "save_android_engine_settings",
          "line": 172,
          "doc": "",
          "span": 71
        },
        {
          "name": "dispatch_pointer_events",
          "line": 243,
          "doc": "",
          "span": 32
        },
        {
          "name": "dispatch_wheel_delta",
          "line": 275,
          "doc": "",
          "span": 11
        },
        {
          "name": "dispatch_key_events",
          "line": 286,
          "doc": "",
          "span": 37
        },
        {
          "name": "format_lan_servers_rows",
          "line": 323,
          "doc": "",
          "span": 22
        }
      ],
      "deps": [
        "engine/core",
        "engine/formats",
        "engine/runtime"
      ]
    },
    {
      "path": "platform/android/app/src/main/cpp/android_main.cpp",
      "module": "platform/android",
      "lines": 1269,
      "ext": ".cpp",
      "symbol_count": 52,
      "symbols": [
        {
          "name": "sync_cached_input_cvars_on_render_thread",
          "line": 150,
          "doc": "",
          "span": 9
        },
        {
          "name": "sync_cached_mod_state_on_render_thread",
          "line": 159,
          "doc": "",
          "span": 26
        },
        {
          "name": "mount_archive_on_render_thread",
          "line": 185,
          "doc": "",
          "span": 16
        },
        {
          "name": "apply_asset_ops_on_render_thread",
          "line": 201,
          "doc": "",
          "span": 44
        },
        {
          "name": "stop_render_loop",
          "line": 245,
          "doc": "",
          "span": 48
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeStart",
          "line": 293,
          "doc": "",
          "span": 450
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeResize",
          "line": 743,
          "doc": "",
          "span": 8
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeOnTouchDrag",
          "line": 751,
          "doc": "",
          "span": 12
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeOnPointerEvent",
          "line": 763,
          "doc": "",
          "span": 18
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeOnMouseWheel",
          "line": 781,
          "doc": "",
          "span": 6
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeHandleKeyEvent",
          "line": 787,
          "doc": "",
          "span": 15
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeOpenOptionsDialog",
          "line": 802,
          "doc": "",
          "span": 6
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeSelectWeaponSlot",
          "line": 808,
          "doc": "",
          "span": 8
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeIsEngineUiOpen",
          "line": 816,
          "doc": "",
          "span": 5
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeIsRayTracingSupported",
          "line": 821,
          "doc": "",
          "span": 5
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeGetGpuName",
          "line": 826,
          "doc": "",
          "span": 11
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeMountArchivePath",
          "line": 837,
          "doc": "",
          "span": 28
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeSetMoveInput",
          "line": 865,
          "doc": "",
          "span": 7
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeSetJump",
          "line": 872,
          "doc": "",
          "span": 6
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeSetUse",
          "line": 878,
          "doc": "",
          "span": 6
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeSetFire",
          "line": 884,
          "doc": "",
          "span": 6
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeTriggerReload",
          "line": 890,
          "doc": "",
          "span": 6
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeCycleWeapon",
          "line": 896,
          "doc": "",
          "span": 6
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeSetAltFire",
          "line": 902,
          "doc": "",
          "span": 6
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeSetSprint",
          "line": 908,
          "doc": "",
          "span": 6
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeSetCrouch",
          "line": 914,
          "doc": "",
          "span": 6
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeSetNoclip",
          "line": 920,
          "doc": "",
          "span": 7
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeSetFullbright",
          "line": 927,
          "doc": "",
          "span": 7
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeExecuteCommand",
          "line": 934,
          "doc": "",
          "span": 8
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeRefreshMod",
          "line": 942,
          "doc": "",
          "span": 8
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeGetModTitle",
          "line": 950,
          "doc": "",
          "span": 11
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeIsCounterStrike",
          "line": 961,
          "doc": "",
          "span": 5
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeSetVoicePtt",
          "line": 966,
          "doc": "",
          "span": 6
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativePushVoicePcm",
          "line": 972,
          "doc": "",
          "span": 14
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeToggleBuyMenu",
          "line": 986,
          "doc": "",
          "span": 6
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeBuyMenuNumber",
          "line": 992,
          "doc": "",
          "span": 6
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeToggleTeamMenu",
          "line": 998,
          "doc": "",
          "span": 6
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeTeamMenuSelect",
          "line": 1004,
          "doc": "",
          "span": 6
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeIsBuyMenuOpen",
          "line": 1010,
          "doc": "",
          "span": 5
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeIsTeamMenuOpen",
          "line": 1015,
          "doc": "",
          "span": 5
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeRegisterWadBytes",
          "line": 1020,
          "doc": "",
          "span": 43
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeRegisterExternalAsset",
          "line": 1063,
          "doc": "",
          "span": 83
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeClearRegisteredAssets",
          "line": 1146,
          "doc": "",
          "span": 25
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeClearMapAssets",
          "line": 1171,
          "doc": "",
          "span": 21
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeLoadBspBytes",
          "line": 1192,
          "doc": "",
          "span": 23
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeConsumeChangelevelRequest",
          "line": 1215,
          "doc": "",
          "span": 12
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeGetFps",
          "line": 1227,
          "doc": "",
          "span": 5
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeGetSpeedUps",
          "line": 1232,
          "doc": "",
          "span": 5
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeHasNearbyUsable",
          "line": 1237,
          "doc": "",
          "span": 5
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeGetMpStatus",
          "line": 1242,
          "doc": "",
          "span": 11
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeGetLanServers",
          "line": 1253,
          "doc": "",
          "span": 11
        },
        {
          "name": "Java_com_goldsrcreborn_app_MainActivity_nativeStop",
          "line": 1264,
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
      "path": "platform/android/app/src/main/java/com/goldsrcreborn/app/MainActivity.kt",
      "module": "platform/android",
      "lines": 535,
      "ext": ".kt",
      "symbol_count": 56,
      "symbols": [
        {
          "name": "onCreate",
          "line": 97,
          "doc": "",
          "span": 156
        },
        {
          "name": "handleVoicePtt",
          "line": 253,
          "doc": "",
          "span": 15
        },
        {
          "name": "dispatchKeyEvent",
          "line": 268,
          "doc": "",
          "span": 7
        },
        {
          "name": "dispatchGenericMotionEvent",
          "line": 275,
          "doc": "",
          "span": 12
        },
        {
          "name": "onWindowFocusChanged",
          "line": 287,
          "doc": "",
          "span": 5
        },
        {
          "name": "onResume",
          "line": 292,
          "doc": "",
          "span": 6
        },
        {
          "name": "onPause",
          "line": 298,
          "doc": "",
          "span": 10
        },
        {
          "name": "onDestroy",
          "line": 308,
          "doc": "",
          "span": 8
        },
        {
          "name": "enableImmersiveMode",
          "line": 316,
          "doc": "",
          "span": 17
        },
        {
          "name": "startEngine",
          "line": 333,
          "doc": "--- NativeEngineBridge delegation ---",
          "span": 12
        },
        {
          "name": "resizeEngine",
          "line": 345,
          "doc": "",
          "span": 4
        },
        {
          "name": "stopEngine",
          "line": 349,
          "doc": "",
          "span": 5
        },
        {
          "name": "onTouchDrag",
          "line": 354,
          "doc": "",
          "span": 4
        },
        {
          "name": "onPointerEvent",
          "line": 358,
          "doc": "",
          "span": 4
        },
        {
          "name": "onMouseWheel",
          "line": 362,
          "doc": "",
          "span": 4
        },
        {
          "name": "handleKeyEvent",
          "line": 366,
          "doc": "",
          "span": 4
        },
        {
          "name": "openOptionsDialog",
          "line": 370,
          "doc": "",
          "span": 4
        },
        {
          "name": "selectWeaponSlot",
          "line": 374,
          "doc": "",
          "span": 4
        },
        {
          "name": "isEngineUiOpen",
          "line": 378,
          "doc": "",
          "span": 3
        },
        {
          "name": "isRayTracingSupported",
          "line": 381,
          "doc": "",
          "span": 3
        },
        {
          "name": "getGpuName",
          "line": 384,
          "doc": "",
          "span": 3
        },
        {
          "name": "mountArchivePath",
          "line": 387,
          "doc": "",
          "span": 3
        },
        {
          "name": "setMoveInput",
          "line": 390,
          "doc": "",
          "span": 4
        },
        {
          "name": "setJump",
          "line": 394,
          "doc": "",
          "span": 4
        },
        {
          "name": "setUse",
          "line": 398,
          "doc": "",
          "span": 4
        },
        {
          "name": "setFire",
          "line": 402,
          "doc": "",
          "span": 4
        },
        {
          "name": "triggerReload",
          "line": 406,
          "doc": "",
          "span": 4
        },
        {
          "name": "cycleWeapon",
          "line": 410,
          "doc": "",
          "span": 4
        },
        {
          "name": "setAltFire",
          "line": 414,
          "doc": "",
          "span": 4
        },
        {
          "name": "setSprint",
          "line": 418,
          "doc": "",
          "span": 4
        },
        {
          "name": "setCrouch",
          "line": 422,
          "doc": "",
          "span": 4
        },
        {
          "name": "setNoclip",
          "line": 426,
          "doc": "",
          "span": 4
        },
        {
          "name": "setFullbright",
          "line": 430,
          "doc": "",
          "span": 4
        },
        {
          "name": "executeCommand",
          "line": 434,
          "doc": "",
          "span": 4
        },
        {
          "name": "refreshMod",
          "line": 438,
          "doc": "",
          "span": 1
        },
        {
          "name": "getModTitle",
          "line": 439,
          "doc": "",
          "span": 1
        },
        {
          "name": "isCounterStrike",
          "line": 440,
          "doc": "",
          "span": 1
        },
        {
          "name": "setVoicePtt",
          "line": 441,
          "doc": "",
          "span": 4
        },
        {
          "name": "pushVoicePcm",
          "line": 445,
          "doc": "",
          "span": 4
        },
        {
          "name": "toggleBuyMenu",
          "line": 449,
          "doc": "",
          "span": 4
        },
        {
          "name": "buyMenuNumber",
          "line": 453,
          "doc": "",
          "span": 4
        },
        {
          "name": "toggleTeamMenu",
          "line": 457,
          "doc": "",
          "span": 4
        },
        {
          "name": "teamMenuSelect",
          "line": 461,
          "doc": "",
          "span": 4
        },
        {
          "name": "isBuyMenuOpen",
          "line": 465,
          "doc": "",
          "span": 1
        },
        {
          "name": "isTeamMenuOpen",
          "line": 466,
          "doc": "",
          "span": 1
        },
        {
          "name": "registerWadBytes",
          "line": 467,
          "doc": "",
          "span": 1
        },
        {
          "name": "registerExternalAsset",
          "line": 468,
          "doc": "",
          "span": 3
        },
        {
          "name": "clearRegisteredAssets",
          "line": 471,
          "doc": "",
          "span": 1
        },
        {
          "name": "clearMapAssets",
          "line": 472,
          "doc": "",
          "span": 1
        },
        {
          "name": "loadBspBytes",
          "line": 473,
          "doc": "",
          "span": 1
        },
        {
          "name": "consumeChangelevelRequest",
          "line": 474,
          "doc": "",
          "span": 1
        },
        {
          "name": "getFps",
          "line": 475,
          "doc": "",
          "span": 1
        },
        {
          "name": "getSpeedUps",
          "line": 476,
          "doc": "",
          "span": 1
        },
        {
          "name": "hasNearbyUsable",
          "line": 477,
          "doc": "",
          "span": 1
        },
        {
          "name": "getMpStatus",
          "line": 478,
          "doc": "",
          "span": 1
        },
        {
          "name": "getLanServers",
          "line": 479,
          "doc": "",
          "span": 57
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
          "name": "hasRecordPermission",
          "line": 23,
          "doc": "",
          "span": 5
        },
        {
          "name": "start",
          "line": 28,
          "doc": "",
          "span": 62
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
      "lines": 190,
      "ext": ".kt",
      "symbol_count": 47,
      "symbols": [
        {
          "name": "startEngine",
          "line": 143,
          "doc": "",
          "span": 1
        },
        {
          "name": "resizeEngine",
          "line": 144,
          "doc": "",
          "span": 1
        },
        {
          "name": "stopEngine",
          "line": 145,
          "doc": "",
          "span": 1
        },
        {
          "name": "onTouchDrag",
          "line": 146,
          "doc": "",
          "span": 1
        },
        {
          "name": "onPointerEvent",
          "line": 147,
          "doc": "",
          "span": 1
        },
        {
          "name": "onMouseWheel",
          "line": 148,
          "doc": "",
          "span": 1
        },
        {
          "name": "handleKeyEvent",
          "line": 149,
          "doc": "",
          "span": 1
        },
        {
          "name": "openOptionsDialog",
          "line": 150,
          "doc": "",
          "span": 1
        },
        {
          "name": "selectWeaponSlot",
          "line": 151,
          "doc": "",
          "span": 1
        },
        {
          "name": "isEngineUiOpen",
          "line": 152,
          "doc": "",
          "span": 1
        },
        {
          "name": "isRayTracingSupported",
          "line": 153,
          "doc": "",
          "span": 1
        },
        {
          "name": "getGpuName",
          "line": 154,
          "doc": "",
          "span": 1
        },
        {
          "name": "mountArchivePath",
          "line": 155,
          "doc": "",
          "span": 1
        },
        {
          "name": "setMoveInput",
          "line": 156,
          "doc": "",
          "span": 1
        },
        {
          "name": "setJump",
          "line": 157,
          "doc": "",
          "span": 1
        },
        {
          "name": "setUse",
          "line": 158,
          "doc": "",
          "span": 1
        },
        {
          "name": "setFire",
          "line": 159,
          "doc": "",
          "span": 1
        },
        {
          "name": "triggerReload",
          "line": 160,
          "doc": "",
          "span": 1
        },
        {
          "name": "cycleWeapon",
          "line": 161,
          "doc": "",
          "span": 1
        },
        {
          "name": "setAltFire",
          "line": 162,
          "doc": "",
          "span": 1
        },
        {
          "name": "setSprint",
          "line": 163,
          "doc": "",
          "span": 1
        },
        {
          "name": "setCrouch",
          "line": 164,
          "doc": "",
          "span": 1
        },
        {
          "name": "setNoclip",
          "line": 165,
          "doc": "",
          "span": 1
        },
        {
          "name": "setFullbright",
          "line": 166,
          "doc": "",
          "span": 1
        },
        {
          "name": "executeCommand",
          "line": 167,
          "doc": "",
          "span": 1
        },
        {
          "name": "refreshMod",
          "line": 168,
          "doc": "",
          "span": 1
        },
        {
          "name": "getModTitle",
          "line": 169,
          "doc": "",
          "span": 1
        },
        {
          "name": "isCounterStrike",
          "line": 170,
          "doc": "",
          "span": 1
        },
        {
          "name": "setVoicePtt",
          "line": 171,
          "doc": "",
          "span": 1
        },
        {
          "name": "pushVoicePcm",
          "line": 172,
          "doc": "",
          "span": 1
        },
        {
          "name": "toggleBuyMenu",
          "line": 173,
          "doc": "",
          "span": 1
        },
        {
          "name": "buyMenuNumber",
          "line": 174,
          "doc": "",
          "span": 1
        },
        {
          "name": "toggleTeamMenu",
          "line": 175,
          "doc": "",
          "span": 1
        },
        {
          "name": "teamMenuSelect",
          "line": 176,
          "doc": "",
          "span": 1
        },
        {
          "name": "isBuyMenuOpen",
          "line": 177,
          "doc": "",
          "span": 1
        },
        {
          "name": "isTeamMenuOpen",
          "line": 178,
          "doc": "",
          "span": 1
        },
        {
          "name": "registerWadBytes",
          "line": 179,
          "doc": "",
          "span": 1
        },
        {
          "name": "registerExternalAsset",
          "line": 180,
          "doc": "",
          "span": 1
        },
        {
          "name": "clearRegisteredAssets",
          "line": 181,
          "doc": "",
          "span": 1
        },
        {
          "name": "clearMapAssets",
          "line": 182,
          "doc": "",
          "span": 1
        },
        {
          "name": "loadBspBytes",
          "line": 183,
          "doc": "",
          "span": 1
        },
        {
          "name": "consumeChangelevelRequest",
          "line": 184,
          "doc": "",
          "span": 1
        },
        {
          "name": "getFps",
          "line": 185,
          "doc": "",
          "span": 1
        },
        {
          "name": "getSpeedUps",
          "line": 186,
          "doc": "",
          "span": 1
        },
        {
          "name": "hasNearbyUsable",
          "line": 187,
          "doc": "",
          "span": 1
        },
        {
          "name": "getMpStatus",
          "line": 188,
          "doc": "",
          "span": 1
        },
        {
          "name": "getLanServers",
          "line": 189,
          "doc": "",
          "span": 2
        }
      ],
      "deps": []
    },
    {
      "path": "platform/android/app/src/main/java/com/goldsrcreborn/app/data/PreferencesRepository.kt",
      "module": "platform/android",
      "lines": 181,
      "ext": ".kt",
      "symbol_count": 12,
      "symbols": [
        {
          "name": "loadGameOptions",
          "line": 8,
          "doc": "",
          "span": 52
        },
        {
          "name": "saveGameOptions",
          "line": 60,
          "doc": "",
          "span": 52
        },
        {
          "name": "loadBotConfig",
          "line": 112,
          "doc": "",
          "span": 6
        },
        {
          "name": "saveBotConfig",
          "line": 118,
          "doc": "",
          "span": 8
        },
        {
          "name": "loadTouchLayoutConfig",
          "line": 126,
          "doc": "",
          "span": 14
        },
        {
          "name": "saveTouchLayoutConfig",
          "line": 140,
          "doc": "",
          "span": 16
        },
        {
          "name": "getSavedValveTreeUri",
          "line": 156,
          "doc": "",
          "span": 2
        },
        {
          "name": "setSavedValveTreeUri",
          "line": 158,
          "doc": "",
          "span": 6
        },
        {
          "name": "getSelectedModSubdir",
          "line": 164,
          "doc": "",
          "span": 2
        },
        {
          "name": "setSelectedModSubdir",
          "line": 166,
          "doc": "",
          "span": 6
        },
        {
          "name": "isVoicePttEnabled",
          "line": 172,
          "doc": "",
          "span": 2
        },
        {
          "name": "setVoicePttEnabled",
          "line": 174,
          "doc": "",
          "span": 8
        }
      ],
      "deps": []
    },
    {
      "path": "platform/android/app/src/main/java/com/goldsrcreborn/app/data/SafRepository.kt",
      "module": "platform/android",
      "lines": 915,
      "ext": ".kt",
      "symbol_count": 19,
      "symbols": [
        {
          "name": "scanGameFolderTree",
          "line": 46,
          "doc": "",
          "span": 26
        },
        {
          "name": "addUniqueMap",
          "line": 72,
          "doc": "",
          "span": 8
        },
        {
          "name": "scanDir",
          "line": 80,
          "doc": "",
          "span": 261
        },
        {
          "name": "importHdPackFromUri",
          "line": 341,
          "doc": "",
          "span": 19
        },
        {
          "name": "dirHasLiblistOrMapsOrPak",
          "line": 360,
          "doc": "",
          "span": 22
        },
        {
          "name": "preloadCoreWeaponAssets",
          "line": 382,
          "doc": "",
          "span": 118
        },
        {
          "name": "loadBspFromUri",
          "line": 500,
          "doc": "",
          "span": 48
        },
        {
          "name": "preloadMapAssetsFromIndex",
          "line": 548,
          "doc": "",
          "span": 1
        },
        {
          "name": "le32",
          "line": 549,
          "doc": "",
          "span": 116
        },
        {
          "name": "stageUriToDisk",
          "line": 665,
          "doc": "",
          "span": 48
        },
        {
          "name": "extractPakBspEntries",
          "line": 713,
          "doc": "",
          "span": 12
        },
        {
          "name": "le32",
          "line": 725,
          "doc": "",
          "span": 40
        },
        {
          "name": "readPakEntryBytes",
          "line": 765,
          "doc": "",
          "span": 20
        },
        {
          "name": "sanitizeFileName",
          "line": 785,
          "doc": "",
          "span": 5
        },
        {
          "name": "readUriBytesBounded",
          "line": 790,
          "doc": "",
          "span": 24
        },
        {
          "name": "queryDisplayName",
          "line": 814,
          "doc": "",
          "span": 16
        },
        {
          "name": "queryFileSize",
          "line": 830,
          "doc": "",
          "span": 21
        },
        {
          "name": "friendlyModDisplayName",
          "line": 851,
          "doc": "",
          "span": 14
        },
        {
          "name": "friendlyChapterLabel",
          "line": 865,
          "doc": "",
          "span": 51
        }
      ],
      "deps": []
    },
    {
      "path": "platform/android/app/src/main/java/com/goldsrcreborn/app/input/GamepadHandler.kt",
      "module": "platform/android",
      "lines": 157,
      "ext": ".kt",
      "symbol_count": 4,
      "symbols": [
        {
          "name": "handleKeyEvent",
          "line": 25,
          "doc": "",
          "span": 67
        },
        {
          "name": "handleGenericMotionEvent",
          "line": 92,
          "doc": "",
          "span": 50
        },
        {
          "name": "reset",
          "line": 142,
          "doc": "",
          "span": 9
        },
        {
          "name": "applyDeadzone",
          "line": 151,
          "doc": "",
          "span": 7
        }
      ],
      "deps": []
    },
    {
      "path": "platform/android/app/src/main/java/com/goldsrcreborn/app/input/GyroAimManager.kt",
      "module": "platform/android",
      "lines": 125,
      "ext": ".kt",
      "symbol_count": 6,
      "symbols": [
        {
          "name": "onResume",
          "line": 42,
          "doc": "",
          "span": 5
        },
        {
          "name": "onPause",
          "line": 47,
          "doc": "",
          "span": 5
        },
        {
          "name": "updateRegistration",
          "line": 52,
          "doc": "",
          "span": 14
        },
        {
          "name": "onSensorChanged",
          "line": 66,
          "doc": "",
          "span": 44
        },
        {
          "name": "onAccuracyChanged",
          "line": 110,
          "doc": "",
          "span": 4
        },
        {
          "name": "currentDisplayRotation",
          "line": 114,
          "doc": "",
          "span": 12
        }
      ],
      "deps": []
    },
    {
      "path": "platform/android/app/src/main/java/com/goldsrcreborn/app/ui/ingame/GameHostScreen.kt",
      "module": "platform/android",
      "lines": 1060,
      "ext": ".kt",
      "symbol_count": 11,
      "symbols": [
        {
          "name": "GameHostScreen",
          "line": 89,
          "doc": "",
          "span": 199
        },
        {
          "name": "surfaceCreated",
          "line": 288,
          "doc": "",
          "span": 5
        },
        {
          "name": "surfaceChanged",
          "line": 293,
          "doc": "",
          "span": 9
        },
        {
          "name": "surfaceDestroyed",
          "line": 302,
          "doc": "",
          "span": 39
        },
        {
          "name": "EngineVguiTouchBridgeLayer",
          "line": 341,
          "doc": "the in-engine v0.11.1/v0.11.2 #11151B VGUI2 dialogs (6-tab Options, CS Buy/Team/Class/Radio menus).",
          "span": 110
        },
        {
          "name": "InGameHudOverlay",
          "line": 451,
          "doc": "",
          "span": 385
        },
        {
          "name": "FireDragButton",
          "line": 836,
          "doc": "Multi-touch safe Fire + Aim-Drag button (pins its exact PointerId so left-thumb movement never drops fire!)",
          "span": 60
        },
        {
          "name": "HudHoldButton",
          "line": 896,
          "doc": "Multi-touch safe Hold button (pins its exact PointerId!)",
          "span": 56
        },
        {
          "name": "HudTapRoundButton",
          "line": 952,
          "doc": "",
          "span": 28
        },
        {
          "name": "HudTapChip",
          "line": 980,
          "doc": "",
          "span": 33
        },
        {
          "name": "HudHoldChip",
          "line": 1013,
          "doc": "",
          "span": 48
        }
      ],
      "deps": []
    },
    {
      "path": "platform/android/app/src/main/java/com/goldsrcreborn/app/ui/launcher/LauncherHub.kt",
      "module": "platform/android",
      "lines": 798,
      "ext": ".kt",
      "symbol_count": 5,
      "symbols": [
        {
          "name": "LauncherHub",
          "line": 91,
          "doc": "",
          "span": 119
        },
        {
          "name": "LauncherNavigationRail",
          "line": 210,
          "doc": "",
          "span": 68
        },
        {
          "name": "PlayTab",
          "line": 278,
          "doc": "",
          "span": 192
        },
        {
          "name": "MapsTab",
          "line": 470,
          "doc": "",
          "span": 115
        },
        {
          "name": "MultiplayerTab",
          "line": 585,
          "doc": "",
          "span": 214
        }
      ],
      "deps": []
    },
    {
      "path": "platform/android/app/src/main/java/com/goldsrcreborn/app/ui/launcher/LauncherSettingsTabs.kt",
      "module": "platform/android",
      "lines": 917,
      "ext": ".kt",
      "symbol_count": 9,
      "symbols": [
        {
          "name": "ControlsTab",
          "line": 71,
          "doc": "",
          "span": 155
        },
        {
          "name": "SettingsAndLogsTab",
          "line": 226,
          "doc": "",
          "span": 89
        },
        {
          "name": "VideoAndRtSection",
          "line": 315,
          "doc": "",
          "span": 205
        },
        {
          "name": "HudAndCrosshairSection",
          "line": 520,
          "doc": "",
          "span": 112
        },
        {
          "name": "AudioAndSavesSection",
          "line": 632,
          "doc": "",
          "span": 81
        },
        {
          "name": "BotsAndConsoleSection",
          "line": 713,
          "doc": "",
          "span": 144
        },
        {
          "name": "GlassSectionCard",
          "line": 857,
          "doc": "",
          "span": 17
        },
        {
          "name": "LabeledSlider",
          "line": 874,
          "doc": "",
          "span": 28
        },
        {
          "name": "LabeledSwitch",
          "line": 902,
          "doc": "",
          "span": 16
        }
      ],
      "deps": []
    },
    {
      "path": "platform/android/app/src/main/java/com/goldsrcreborn/app/ui/theme/GoldSrcTheme.kt",
      "module": "platform/android",
      "lines": 110,
      "ext": ".kt",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "GoldSrcTheme",
          "line": 104,
          "doc": "",
          "span": 7
        }
      ],
      "deps": []
    },
    {
      "path": "platform/android/app/src/main/java/com/goldsrcreborn/app/viewmodel/LauncherViewModel.kt",
      "module": "platform/android",
      "lines": 757,
      "ext": ".kt",
      "symbol_count": 51,
      "symbols": [
        {
          "name": "attachEngine",
          "line": 90,
          "doc": "",
          "span": 32
        },
        {
          "name": "detachEngine",
          "line": 122,
          "doc": "",
          "span": 6
        },
        {
          "name": "updateMicPermission",
          "line": 128,
          "doc": "",
          "span": 4
        },
        {
          "name": "selectTab",
          "line": 132,
          "doc": "",
          "span": 4
        },
        {
          "name": "setMenuVisible",
          "line": 136,
          "doc": "",
          "span": 19
        },
        {
          "name": "openInEngineOptions",
          "line": 155,
          "doc": "",
          "span": 10
        },
        {
          "name": "onSurfaceCreated",
          "line": 165,
          "doc": "",
          "span": 27
        },
        {
          "name": "onSurfaceChanged",
          "line": 192,
          "doc": "",
          "span": 4
        },
        {
          "name": "onSurfaceDestroyed",
          "line": 196,
          "doc": "",
          "span": 19
        },
        {
          "name": "startTelemetryLoop",
          "line": 215,
          "doc": "",
          "span": 46
        },
        {
          "name": "onTreeUriPicked",
          "line": 261,
          "doc": "",
          "span": 15
        },
        {
          "name": "importHdPackUri",
          "line": 276,
          "doc": "",
          "span": 15
        },
        {
          "name": "rescanGameFolder",
          "line": 291,
          "doc": "",
          "span": 9
        },
        {
          "name": "scanFolder",
          "line": 300,
          "doc": "",
          "span": 30
        },
        {
          "name": "selectMod",
          "line": 330,
          "doc": "",
          "span": 13
        },
        {
          "name": "setMapSearchQuery",
          "line": 343,
          "doc": "",
          "span": 4
        },
        {
          "name": "loadMap",
          "line": 347,
          "doc": "",
          "span": 4
        },
        {
          "name": "loadBspUri",
          "line": 351,
          "doc": "",
          "span": 32
        },
        {
          "name": "loadMapByName",
          "line": 383,
          "doc": "",
          "span": 14
        },
        {
          "name": "startNewGame",
          "line": 397,
          "doc": "",
          "span": 18
        },
        {
          "name": "startHazardCourse",
          "line": 415,
          "doc": "",
          "span": 10
        },
        {
          "name": "resumeGame",
          "line": 425,
          "doc": "",
          "span": 6
        },
        {
          "name": "updateGameOptions",
          "line": 431,
          "doc": "",
          "span": 7
        },
        {
          "name": "applyOptionsToEngine",
          "line": 438,
          "doc": "",
          "span": 73
        },
        {
          "name": "updateBotConfig",
          "line": 511,
          "doc": "",
          "span": 12
        },
        {
          "name": "applyBotConfigToEngine",
          "line": 523,
          "doc": "",
          "span": 11
        },
        {
          "name": "pushBotConfigToEngine",
          "line": 534,
          "doc": "",
          "span": 13
        },
        {
          "name": "updateTouchConfig",
          "line": 547,
          "doc": "",
          "span": 6
        },
        {
          "name": "setVoicePttEnabled",
          "line": 553,
          "doc": "",
          "span": 5
        },
        {
          "name": "setVoicePttActive",
          "line": 558,
          "doc": "",
          "span": 5
        },
        {
          "name": "toggleNoclip",
          "line": 563,
          "doc": "",
          "span": 6
        },
        {
          "name": "toggleSprint",
          "line": 569,
          "doc": "",
          "span": 6
        },
        {
          "name": "setSprintDirect",
          "line": 575,
          "doc": "",
          "span": 7
        },
        {
          "name": "toggleCrouch",
          "line": 582,
          "doc": "",
          "span": 6
        },
        {
          "name": "setCrouchDirect",
          "line": 588,
          "doc": "",
          "span": 7
        },
        {
          "name": "toggleFullbright",
          "line": 595,
          "doc": "",
          "span": 6
        },
        {
          "name": "saveSlot",
          "line": 601,
          "doc": "",
          "span": 6
        },
        {
          "name": "loadSlot",
          "line": 607,
          "doc": "",
          "span": 7
        },
        {
          "name": "quickSave",
          "line": 614,
          "doc": "",
          "span": 2
        },
        {
          "name": "quickLoad",
          "line": 616,
          "doc": "",
          "span": 2
        },
        {
          "name": "runConsoleCommand",
          "line": 618,
          "doc": "",
          "span": 7
        },
        {
          "name": "updateDirectConnectAddress",
          "line": 625,
          "doc": "",
          "span": 4
        },
        {
          "name": "hostLanMatch",
          "line": 629,
          "doc": "",
          "span": 19
        },
        {
          "name": "scanLanServers",
          "line": 648,
          "doc": "",
          "span": 48
        },
        {
          "name": "connectToServer",
          "line": 696,
          "doc": "",
          "span": 11
        },
        {
          "name": "generateRoomCode",
          "line": 707,
          "doc": "",
          "span": 5
        },
        {
          "name": "disconnectMultiplayer",
          "line": 712,
          "doc": "",
          "span": 5
        },
        {
          "name": "clearStatusMessage",
          "line": 717,
          "doc": "",
          "span": 4
        },
        {
          "name": "showStatus",
          "line": 721,
          "doc": "",
          "span": 4
        },
        {
          "name": "appendLog",
          "line": 725,
          "doc": "",
          "span": 13
        },
        {
          "name": "isValidServerAddress",
          "line": 738,
          "doc": "",
          "span": 20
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
      "path": "platform/android/app/src/main/res/values-v28/themes.xml",
      "module": "platform/android",
      "lines": 9,
      "ext": ".xml",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "platform/desktop/desktop_common.hpp",
      "module": "platform/desktop",
      "lines": 122,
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
      "lines": 869,
      "ext": ".cpp",
      "symbol_count": 25,
      "symbols": [
        {
          "name": "pace_frame_if_capped",
          "line": 24,
          "doc": "",
          "span": 55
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
          "span": 19
        },
        {
          "name": "exec_cfg_file",
          "line": 162,
          "doc": "",
          "span": 13
        },
        {
          "name": "load_per_game_settings",
          "line": 175,
          "doc": "",
          "span": 5
        },
        {
          "name": "save_desktop_settings",
          "line": 180,
          "doc": "",
          "span": 33
        },
        {
          "name": "load_desktop_settings",
          "line": 213,
          "doc": "",
          "span": 11
        },
        {
          "name": "is_allowed_http_url",
          "line": 224,
          "doc": "",
          "span": 18
        },
        {
          "name": "is_safe_cli_connect",
          "line": 242,
          "doc": "",
          "span": 10
        },
        {
          "name": "sanitize_cli_name",
          "line": 252,
          "doc": "",
          "span": 12
        },
        {
          "name": "is_safe_cli_exec",
          "line": 264,
          "doc": "",
          "span": 11
        },
        {
          "name": "is_safe_map_ident",
          "line": 275,
          "doc": "",
          "span": 20
        },
        {
          "name": "open_url_in_browser",
          "line": 295,
          "doc": "",
          "span": 42
        },
        {
          "name": "set_win32_clipboard_utf8",
          "line": 337,
          "doc": "",
          "span": 23
        },
        {
          "name": "copy_text_to_clipboard",
          "line": 360,
          "doc": "",
          "span": 16
        },
        {
          "name": "DesktopMenuController::load_saved_valve_folder",
          "line": 376,
          "doc": "",
          "span": 19
        },
        {
          "name": "DesktopMenuController::save_valve_folder",
          "line": 395,
          "doc": "",
          "span": 5
        },
        {
          "name": "DesktopMenuController::fmt_num",
          "line": 400,
          "doc": "",
          "span": 7
        },
        {
          "name": "DesktopMenuController::handle_escape",
          "line": 407,
          "doc": "Returns true if menu was closed; false if it stepped back to Main page",
          "span": 21
        },
        {
          "name": "DesktopMenuController::enter_game",
          "line": 428,
          "doc": "",
          "span": 12
        },
        {
          "name": "DesktopMenuController::follow_connection",
          "line": 440,
          "doc": "",
          "span": 30
        },
        {
          "name": "DesktopMenuController::sync_to_engine",
          "line": 470,
          "doc": "",
          "span": 231
        },
        {
          "name": "DesktopMenuController::apply_graphics_option",
          "line": 701,
          "doc": "",
          "span": 169
        }
      ],
      "deps": []
    },
    {
      "path": "platform/desktop/desktop_menu_actions.cpp",
      "module": "platform/desktop",
      "lines": 451,
      "ext": ".cpp",
      "symbol_count": 7,
      "symbols": [
        {
          "name": "DesktopMenuController::adjust_selected",
          "line": 24,
          "doc": "",
          "span": 13
        },
        {
          "name": "DesktopMenuController::activate_selected",
          "line": 37,
          "doc": "Returns true if user selected QUIT",
          "span": 349
        },
        {
          "name": "DesktopMenuController::open_change_game_page",
          "line": 386,
          "doc": "",
          "span": 8
        },
        {
          "name": "DesktopMenuController::switch_game_folder",
          "line": 394,
          "doc": "",
          "span": 10
        },
        {
          "name": "build_desktop_window_title",
          "line": 404,
          "doc": "",
          "span": 36
        },
        {
          "name": "is_gameplay_overlay_open",
          "line": 440,
          "doc": "",
          "span": 4
        },
        {
          "name": "team_menu_option_for_index",
          "line": 444,
          "doc": "",
          "span": 8
        }
      ],
      "deps": []
    },
    {
      "path": "platform/desktop/macos_menu.hpp",
      "module": "platform/desktop",
      "lines": 48,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "platform/desktop/macos_menu.mm",
      "module": "platform/desktop",
      "lines": 800,
      "ext": ".mm",
      "symbol_count": 15,
      "symbols": [
        {
          "name": "available_macos_backends",
          "line": 11,
          "doc": "",
          "span": 12
        },
        {
          "name": "read_saved_backend_from_cfg",
          "line": 23,
          "doc": "",
          "span": 27
        },
        {
          "name": "ensure_desktop_graphics_cvars",
          "line": 50,
          "doc": "",
          "span": 13
        },
        {
          "name": "save_desktop_settings",
          "line": 63,
          "doc": "",
          "span": 28
        },
        {
          "name": "load_desktop_settings",
          "line": 91,
          "doc": "",
          "span": 20
        },
        {
          "name": "is_gameplay_overlay_open",
          "line": 111,
          "doc": "",
          "span": 4
        },
        {
          "name": "team_menu_option_for_index",
          "line": 115,
          "doc": "",
          "span": 6
        },
        {
          "name": "backend_label",
          "line": 121,
          "doc": "",
          "span": 12
        },
        {
          "name": "MacMenuController::load_saved_valve_folder",
          "line": 133,
          "doc": "",
          "span": 9
        },
        {
          "name": "MacMenuController::save_valve_folder",
          "line": 142,
          "doc": "",
          "span": 5
        },
        {
          "name": "MacMenuController::fmt_num",
          "line": 147,
          "doc": "",
          "span": 6
        },
        {
          "name": "MacMenuController::handle_escape",
          "line": 153,
          "doc": "",
          "span": 21
        },
        {
          "name": "MacMenuController::sync_to_engine",
          "line": 174,
          "doc": "",
          "span": 197
        },
        {
          "name": "MacMenuController::activate_selected",
          "line": 371,
          "doc": "",
          "span": 395
        },
        {
          "name": "build_macos_window_title",
          "line": 766,
          "doc": "",
          "span": 35
        }
      ],
      "deps": []
    },
    {
      "path": "platform/desktop/main.cpp",
      "module": "platform/desktop",
      "lines": 401,
      "ext": ".cpp",
      "symbol_count": 4,
      "symbols": [
        {
          "name": "handle_dedicated_signal",
          "line": 27,
          "doc": "",
          "span": 6
        },
        {
          "name": "split_pre_world_startup_cmd",
          "line": 33,
          "doc": "while preserving all other startup commands for post-config execution.",
          "span": 49
        },
        {
          "name": "print_usage",
          "line": 82,
          "doc": "",
          "span": 316
        },
        {
          "name": "main",
          "line": 398,
          "doc": "",
          "span": 4
        }
      ],
      "deps": []
    },
    {
      "path": "platform/desktop/main_macos.mm",
      "module": "platform/desktop",
      "lines": 1297,
      "ext": ".mm",
      "symbol_count": 21,
      "symbols": [
        {
          "name": "handle_dedicated_signal",
          "line": 105,
          "doc": "",
          "span": 4
        },
        {
          "name": "print_usage",
          "line": 109,
          "doc": "",
          "span": 24
        },
        {
          "name": "pace_frame_if_capped",
          "line": 133,
          "doc": "",
          "span": 16
        },
        {
          "name": "digit_for_keycode",
          "line": 149,
          "doc": "",
          "span": 39
        },
        {
          "name": "initWithFrame",
          "line": 188,
          "doc": "",
          "span": 9
        },
        {
          "name": "makeBackingLayer",
          "line": 197,
          "doc": "",
          "span": 4
        },
        {
          "name": "wantsUpdateLayer",
          "line": 201,
          "doc": "",
          "span": 4
        },
        {
          "name": "acceptsFirstResponder",
          "line": 205,
          "doc": "",
          "span": 11
        },
        {
          "name": "syncDrawableSizeForWindow",
          "line": 216,
          "doc": "",
          "span": 30
        },
        {
          "name": "windowShouldClose",
          "line": 246,
          "doc": "",
          "span": 8
        },
        {
          "name": "windowDidResize",
          "line": 254,
          "doc": "",
          "span": 5
        },
        {
          "name": "windowDidChangeBackingProperties",
          "line": 259,
          "doc": "",
          "span": 5
        },
        {
          "name": "windowDidBecomeKey",
          "line": 264,
          "doc": "",
          "span": 7
        },
        {
          "name": "windowDidResignKey",
          "line": 271,
          "doc": "",
          "span": 8
        },
        {
          "name": "windowDidMiniaturize",
          "line": 279,
          "doc": "",
          "span": 9
        },
        {
          "name": "windowDidDeminiaturize",
          "line": 288,
          "doc": "",
          "span": 7
        },
        {
          "name": "windowDidEnterFullScreen",
          "line": 295,
          "doc": "",
          "span": 11
        },
        {
          "name": "windowDidExitFullScreen",
          "line": 306,
          "doc": "",
          "span": 11
        },
        {
          "name": "applicationShouldTerminate",
          "line": 317,
          "doc": "",
          "span": 11
        },
        {
          "name": "run_macos_windowed",
          "line": 328,
          "doc": "",
          "span": 734
        },
        {
          "name": "main",
          "line": 1062,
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
      "lines": 1263,
      "ext": ".cpp",
      "symbol_count": 11,
      "symbols": [
        {
          "name": "apply_win32_fullscreen",
          "line": 50,
          "doc": "",
          "span": 68
        },
        {
          "name": "apply_win32_resolution",
          "line": 118,
          "doc": "",
          "span": 19
        },
        {
          "name": "set_win32_mouse_lock",
          "line": 137,
          "doc": "",
          "span": 29
        },
        {
          "name": "browse_win32_folder",
          "line": 166,
          "doc": "",
          "span": 23
        },
        {
          "name": "update_win32_title",
          "line": 189,
          "doc": "",
          "span": 7
        },
        {
          "name": "win32_key_name",
          "line": 196,
          "doc": "The name of a key in `bind`. The one left of 1 is \"`\" on every keyboard, whatever it prints. On a German one that is ^.",
          "span": 44
        },
        {
          "name": "win32_wnd_proc",
          "line": 240,
          "doc": "",
          "span": 557
        },
        {
          "name": "start",
          "line": 797,
          "doc": "",
          "span": 30
        },
        {
          "name": "poll",
          "line": 827,
          "doc": "",
          "span": 18
        },
        {
          "name": "stop",
          "line": 845,
          "doc": "",
          "span": 19
        },
        {
          "name": "run_win32_windowed",
          "line": 864,
          "doc": "",
          "span": 400
        }
      ],
      "deps": []
    },
    {
      "path": "platform/desktop/platform_x11.cpp",
      "module": "platform/desktop",
      "lines": 778,
      "ext": ".cpp",
      "symbol_count": 3,
      "symbols": [
        {
          "name": "apply_x11_fullscreen",
          "line": 20,
          "doc": "",
          "span": 31
        },
        {
          "name": "apply_x11_resolution",
          "line": 51,
          "doc": "",
          "span": 10
        },
        {
          "name": "run_x11_windowed",
          "line": 61,
          "doc": "",
          "span": 718
        }
      ],
      "deps": []
    },
    {
      "path": "platform/desktop/play_recorder.cpp",
      "module": "platform/desktop",
      "lines": 91,
      "ext": ".cpp",
      "symbol_count": 6,
      "symbols": [
        {
          "name": "buttons_of",
          "line": 15,
          "doc": "",
          "span": 12
        },
        {
          "name": "PlayRecorder::create",
          "line": 27,
          "doc": "end                    (missing if the game was closed hard)",
          "span": 15
        },
        {
          "name": "PlayRecorder::before_step",
          "line": 42,
          "doc": "",
          "span": 19
        },
        {
          "name": "PlayRecorder::after_step",
          "line": 61,
          "doc": "",
          "span": 17
        },
        {
          "name": "PlayRecorder::pause",
          "line": 78,
          "doc": "",
          "span": 5
        },
        {
          "name": "PlayRecorder::finish",
          "line": 83,
          "doc": "",
          "span": 9
        }
      ],
      "deps": [
        "engine/core",
        "engine/runtime"
      ]
    },
    {
      "path": "platform/desktop/play_recorder.hpp",
      "module": "platform/desktop",
      "lines": 37,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/runtime"
      ]
    },
    {
      "path": "platform/desktop/replay_playback.cpp",
      "module": "platform/desktop",
      "lines": 113,
      "ext": ".cpp",
      "symbol_count": 5,
      "symbols": [
        {
          "name": "is_plain_name",
          "line": 16,
          "doc": "The map name becomes part of a path.",
          "span": 12
        },
        {
          "name": "ReplayPlayback::load",
          "line": 28,
          "doc": "in <ticks> <forward> <side> <up> <yaw> <pitch> <buttons> <weapon>",
          "span": 36
        },
        {
          "name": "ReplayPlayback::release",
          "line": 64,
          "doc": "",
          "span": 6
        },
        {
          "name": "ReplayPlayback::advance",
          "line": 70,
          "doc": "",
          "span": 28
        },
        {
          "name": "ReplayPlayback::finish",
          "line": 98,
          "doc": "",
          "span": 16
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "platform/desktop/replay_playback.hpp",
      "module": "platform/desktop",
      "lines": 45,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/runtime"
      ]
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
      "lines": 67,
      "ext": ".rs",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "main",
          "line": 4,
          "doc": "",
          "span": 64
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
      "path": "platform/windows/launcher/src/ai_studio.rs",
      "module": "platform/windows",
      "lines": 1305,
      "ext": ".rs",
      "symbol_count": 20,
      "symbols": [
        {
          "name": "default",
          "line": 46,
          "doc": "",
          "span": 6
        },
        {
          "name": "new",
          "line": 52,
          "doc": "",
          "span": 26
        },
        {
          "name": "is_detached",
          "line": 78,
          "doc": "",
          "span": 4
        },
        {
          "name": "set_detached",
          "line": 82,
          "doc": "",
          "span": 4
        },
        {
          "name": "target_udp_addr",
          "line": 86,
          "doc": "",
          "span": 16
        },
        {
          "name": "decode_snapshot_bytes",
          "line": 102,
          "doc": "",
          "span": 18
        },
        {
          "name": "ingest_snapshot",
          "line": 120,
          "doc": "",
          "span": 36
        },
        {
          "name": "drain_udp_replies",
          "line": 156,
          "doc": "",
          "span": 26
        },
        {
          "name": "poll",
          "line": 182,
          "doc": "",
          "span": 39
        },
        {
          "name": "send_command",
          "line": 221,
          "doc": "",
          "span": 16
        },
        {
          "name": "render_detached_viewport_if_open",
          "line": 237,
          "doc": "",
          "span": 33
        },
        {
          "name": "render",
          "line": 270,
          "doc": "",
          "span": 5
        },
        {
          "name": "render_body",
          "line": 275,
          "doc": "",
          "span": 24
        },
        {
          "name": "render_top_bar",
          "line": 299,
          "doc": "",
          "span": 76
        },
        {
          "name": "render_disconnected_card",
          "line": 375,
          "doc": "",
          "span": 24
        },
        {
          "name": "render_controls_ribbon",
          "line": 399,
          "doc": "",
          "span": 210
        },
        {
          "name": "render_roster_and_loadout",
          "line": 609,
          "doc": "",
          "span": 278
        },
        {
          "name": "render_confidence_and_brain",
          "line": 887,
          "doc": "",
          "span": 186
        },
        {
          "name": "render_sparkline",
          "line": 1073,
          "doc": "",
          "span": 44
        },
        {
          "name": "render_tactical_radar",
          "line": 1117,
          "doc": "",
          "span": 189
        }
      ],
      "deps": []
    },
    {
      "path": "platform/windows/launcher/src/ffi.rs",
      "module": "platform/windows",
      "lines": 646,
      "ext": ".rs",
      "symbol_count": 24,
      "symbols": [
        {
          "name": "default",
          "line": 50,
          "doc": "",
          "span": 32
        },
        {
          "name": "default",
          "line": 82,
          "doc": "",
          "span": 57
        },
        {
          "name": "default",
          "line": 139,
          "doc": "",
          "span": 27
        },
        {
          "name": "default",
          "line": 166,
          "doc": "",
          "span": 93
        },
        {
          "name": "default",
          "line": 259,
          "doc": "",
          "span": 90
        },
        {
          "name": "default",
          "line": 349,
          "doc": "",
          "span": 13
        },
        {
          "name": "new",
          "line": 362,
          "doc": "",
          "span": 16
        },
        {
          "name": "gsr_ffi_run_headless_smoke",
          "line": 378,
          "doc": "",
          "span": 5
        },
        {
          "name": "gsr_ffi_launch_desktop",
          "line": 383,
          "doc": "",
          "span": 27
        },
        {
          "name": "default",
          "line": 410,
          "doc": "",
          "span": 29
        },
        {
          "name": "cstr_ptr_to_string",
          "line": 439,
          "doc": "",
          "span": 9
        },
        {
          "name": "fixed_buf_to_string",
          "line": 448,
          "doc": "",
          "span": 9
        },
        {
          "name": "make_cstring",
          "line": 457,
          "doc": "",
          "span": 9
        },
        {
          "name": "make_optional_cstring",
          "line": 466,
          "doc": "",
          "span": 20
        },
        {
          "name": "from_safe",
          "line": 486,
          "doc": "",
          "span": 40
        },
        {
          "name": "default_launch_options_raw",
          "line": 526,
          "doc": "",
          "span": 6
        },
        {
          "name": "ffi_version",
          "line": 532,
          "doc": "",
          "span": 10
        },
        {
          "name": "probe_mod",
          "line": 542,
          "doc": "",
          "span": 37
        },
        {
          "name": "run_headless_smoke",
          "line": 579,
          "doc": "",
          "span": 14
        },
        {
          "name": "launch_desktop",
          "line": 593,
          "doc": "",
          "span": 9
        },
        {
          "name": "get_ai_studio_snapshot",
          "line": 602,
          "doc": "",
          "span": 4
        },
        {
          "name": "send_ai_studio_command",
          "line": 606,
          "doc": "",
          "span": 4
        },
        {
          "name": "verify_abi_layout",
          "line": 610,
          "doc": "",
          "span": 34
        },
        {
          "name": "cstr_ptr_preview",
          "line": 644,
          "doc": "",
          "span": 3
        }
      ],
      "deps": []
    },
    {
      "path": "platform/windows/launcher/src/hd_packs.rs",
      "module": "platform/windows",
      "lines": 321,
      "ext": ".rs",
      "symbol_count": 13,
      "symbols": [
        {
          "name": "dropdown_label",
          "line": 20,
          "doc": "",
          "span": 18
        },
        {
          "name": "format_size",
          "line": 38,
          "doc": "",
          "span": 17
        },
        {
          "name": "friendly_pack_name",
          "line": 55,
          "doc": "",
          "span": 13
        },
        {
          "name": "stem_matches_mod_prefix",
          "line": 68,
          "doc": "",
          "span": 9
        },
        {
          "name": "pack_matches_selected_mod",
          "line": 77,
          "doc": "",
          "span": 27
        },
        {
          "name": "canonical_key",
          "line": 104,
          "doc": "",
          "span": 8
        },
        {
          "name": "paths_equal_ci",
          "line": 112,
          "doc": "",
          "span": 10
        },
        {
          "name": "scan_hd_packs",
          "line": 122,
          "doc": "",
          "span": 96
        },
        {
          "name": "find_companion_valve_pack",
          "line": 218,
          "doc": "in the same folder as a secondary VFS mount so shared `halflife.wad` textures match.",
          "span": 35
        },
        {
          "name": "sanitize_console_path",
          "line": 253,
          "doc": "",
          "span": 8
        },
        {
          "name": "build_hd_pack_startup_cmds",
          "line": 261,
          "doc": "",
          "span": 23
        },
        {
          "name": "selection_short_label",
          "line": 284,
          "doc": "",
          "span": 27
        },
        {
          "name": "pick_hd_pack_file",
          "line": 311,
          "doc": "",
          "span": 11
        }
      ],
      "deps": []
    },
    {
      "path": "platform/windows/launcher/src/main.rs",
      "module": "platform/windows",
      "lines": 355,
      "ext": ".rs",
      "symbol_count": 7,
      "symbols": [
        {
          "name": "log_path",
          "line": 21,
          "doc": "",
          "span": 7
        },
        {
          "name": "append_log",
          "line": 28,
          "doc": "",
          "span": 9
        },
        {
          "name": "show_error_dialog",
          "line": 37,
          "doc": "",
          "span": 9
        },
        {
          "name": "MessageBoxW",
          "line": 46,
          "doc": "",
          "span": 24
        },
        {
          "name": "show_error_dialog",
          "line": 70,
          "doc": "",
          "span": 4
        },
        {
          "name": "run_self_test",
          "line": 74,
          "doc": "",
          "span": 164
        },
        {
          "name": "main",
          "line": 238,
          "doc": "",
          "span": 118
        }
      ],
      "deps": []
    },
    {
      "path": "platform/windows/launcher/src/profile.rs",
      "module": "platform/windows",
      "lines": 170,
      "ext": ".rs",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "default",
          "line": 24,
          "doc": "",
          "span": 30
        },
        {
          "name": "default",
          "line": 54,
          "doc": "",
          "span": 17
        },
        {
          "name": "active_hd_pack_for",
          "line": 71,
          "doc": "",
          "span": 16
        },
        {
          "name": "set_hd_pack_for",
          "line": 87,
          "doc": "",
          "span": 29
        },
        {
          "name": "default",
          "line": 116,
          "doc": "",
          "span": 20
        },
        {
          "name": "profile_path",
          "line": 136,
          "doc": "",
          "span": 15
        },
        {
          "name": "load",
          "line": 151,
          "doc": "",
          "span": 8
        },
        {
          "name": "save",
          "line": 159,
          "doc": "",
          "span": 12
        }
      ],
      "deps": []
    },
    {
      "path": "platform/windows/launcher/src/sdks.rs",
      "module": "platform/windows",
      "lines": 295,
      "ext": ".rs",
      "symbol_count": 16,
      "symbols": [
        {
          "name": "nvidia_ready",
          "line": 33,
          "doc": "",
          "span": 4
        },
        {
          "name": "amd_ready",
          "line": 37,
          "doc": "",
          "span": 4
        },
        {
          "name": "agility_ready",
          "line": 41,
          "doc": "",
          "span": 5
        },
        {
          "name": "runtime_home",
          "line": 46,
          "doc": "",
          "span": 19
        },
        {
          "name": "victory_runtime_home",
          "line": 65,
          "doc": "",
          "span": 10
        },
        {
          "name": "auto_fetch_disabled",
          "line": 75,
          "doc": "",
          "span": 4
        },
        {
          "name": "find_dir_with",
          "line": 79,
          "doc": "",
          "span": 4
        },
        {
          "name": "collect_search_candidates",
          "line": 83,
          "doc": "",
          "span": 63
        },
        {
          "name": "probe_runtime_status",
          "line": 146,
          "doc": "",
          "span": 35
        },
        {
          "name": "auto_wire_runtime_paths",
          "line": 181,
          "doc": "automatically without manual DLL copying.",
          "span": 25
        },
        {
          "name": "run_embedded_ps1",
          "line": 206,
          "doc": "",
          "span": 42
        },
        {
          "name": "get_dlss",
          "line": 248,
          "doc": "",
          "span": 8
        },
        {
          "name": "get_fsr",
          "line": 256,
          "doc": "",
          "span": 8
        },
        {
          "name": "get_d3d12",
          "line": 264,
          "doc": "",
          "span": 8
        },
        {
          "name": "get_all_runtimes",
          "line": 272,
          "doc": "",
          "span": 8
        },
        {
          "name": "ensure_for_play",
          "line": 280,
          "doc": "(skipped when `GSR_NO_AUTO_FETCH=1` or when `auto_fetch` is false).",
          "span": 16
        }
      ],
      "deps": []
    },
    {
      "path": "platform/windows/launcher/src/server_browser.rs",
      "module": "platform/windows",
      "lines": 284,
      "ext": ".rs",
      "symbol_count": 7,
      "symbols": [
        {
          "name": "read_cstring",
          "line": 23,
          "doc": "",
          "span": 15
        },
        {
          "name": "read_u8",
          "line": 38,
          "doc": "",
          "span": 10
        },
        {
          "name": "read_u16_le",
          "line": 48,
          "doc": "",
          "span": 15
        },
        {
          "name": "parse_a2s_packet",
          "line": 63,
          "doc": "",
          "span": 88
        },
        {
          "name": "query_single_server",
          "line": 151,
          "doc": "",
          "span": 33
        },
        {
          "name": "discover_lan_servers",
          "line": 184,
          "doc": "",
          "span": 48
        },
        {
          "name": "refresh_all",
          "line": 232,
          "doc": "",
          "span": 53
        }
      ],
      "deps": []
    },
    {
      "path": "platform/windows/launcher/src/steam_discovery.rs",
      "module": "platform/windows",
      "lines": 228,
      "ext": ".rs",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "read_steam_roots_from_registry",
          "line": 13,
          "doc": "",
          "span": 32
        },
        {
          "name": "read_steam_roots_from_registry",
          "line": 45,
          "doc": "",
          "span": 4
        },
        {
          "name": "unescape_vdf_path",
          "line": 49,
          "doc": "",
          "span": 4
        },
        {
          "name": "parse_library_folders_vdf",
          "line": 53,
          "doc": "",
          "span": 43
        },
        {
          "name": "discover_half_life_dir",
          "line": 96,
          "doc": "",
          "span": 44
        },
        {
          "name": "pick_half_life_folder",
          "line": 140,
          "doc": "",
          "span": 6
        },
        {
          "name": "scan_maps",
          "line": 146,
          "doc": "",
          "span": 24
        },
        {
          "name": "scan_mods",
          "line": 170,
          "doc": "",
          "span": 59
        }
      ],
      "deps": []
    },
    {
      "path": "platform/windows/launcher/src/theme.rs",
      "module": "platform/windows",
      "lines": 91,
      "ext": ".rs",
      "symbol_count": 4,
      "symbols": [
        {
          "name": "apply_theme",
          "line": 16,
          "doc": "",
          "span": 45
        },
        {
          "name": "card_frame",
          "line": 61,
          "doc": "",
          "span": 11
        },
        {
          "name": "status_badge",
          "line": 72,
          "doc": "",
          "span": 13
        },
        {
          "name": "accent_button",
          "line": 85,
          "doc": "",
          "span": 7
        }
      ],
      "deps": []
    },
    {
      "path": "platform/windows/launcher/src/ui.rs",
      "module": "platform/windows",
      "lines": 1320,
      "ext": ".rs",
      "symbol_count": 22,
      "symbols": [
        {
          "name": "new",
          "line": 78,
          "doc": "",
          "span": 43
        },
        {
          "name": "active_mod_key",
          "line": 121,
          "doc": "",
          "span": 9
        },
        {
          "name": "rescan_hd_packs",
          "line": 130,
          "doc": "",
          "span": 20
        },
        {
          "name": "render_hd_pack_selector",
          "line": 150,
          "doc": "",
          "span": 182
        },
        {
          "name": "rescan_mods",
          "line": 332,
          "doc": "",
          "span": 36
        },
        {
          "name": "selected_mod",
          "line": 368,
          "doc": "",
          "span": 7
        },
        {
          "name": "set_status",
          "line": 375,
          "doc": "",
          "span": 5
        },
        {
          "name": "find_log_path",
          "line": 380,
          "doc": "",
          "span": 15
        },
        {
          "name": "read_log_text",
          "line": 395,
          "doc": "",
          "span": 8
        },
        {
          "name": "read_log_tail_static",
          "line": 403,
          "doc": "",
          "span": 31
        },
        {
          "name": "refresh_log_contents",
          "line": 434,
          "doc": "",
          "span": 4
        },
        {
          "name": "build_startup_cmd",
          "line": 438,
          "doc": "",
          "span": 73
        },
        {
          "name": "build_base_launch_options",
          "line": 511,
          "doc": "",
          "span": 38
        },
        {
          "name": "spawn_engine_task",
          "line": 549,
          "doc": "",
          "span": 45
        },
        {
          "name": "spawn_runtime_fetch",
          "line": 594,
          "doc": "",
          "span": 33
        },
        {
          "name": "spawn_server_refresh",
          "line": 627,
          "doc": "",
          "span": 20
        },
        {
          "name": "poll_background_tasks",
          "line": 647,
          "doc": "",
          "span": 57
        },
        {
          "name": "render_header",
          "line": 704,
          "doc": "",
          "span": 87
        },
        {
          "name": "render_play_and_mods",
          "line": 791,
          "doc": "",
          "span": 202
        },
        {
          "name": "render_multiplayer",
          "line": 993,
          "doc": "",
          "span": 242
        },
        {
          "name": "update",
          "line": 1235,
          "doc": "",
          "span": 82
        },
        {
          "name": "on_exit",
          "line": 1317,
          "doc": "",
          "span": 4
        }
      ],
      "deps": []
    },
    {
      "path": "platform/windows/launcher/src/ui_tabs.rs",
      "module": "platform/windows",
      "lines": 523,
      "ext": ".rs",
      "symbol_count": 3,
      "symbols": [
        {
          "name": "render_bots_and_ai",
          "line": 5,
          "doc": "",
          "span": 123
        },
        {
          "name": "render_graphics_and_config",
          "line": 128,
          "doc": "",
          "span": 320
        },
        {
          "name": "render_diagnostics_and_logs",
          "line": 448,
          "doc": "",
          "span": 76
        }
      ],
      "deps": []
    },
    {
      "path": "platform/windows/launcher/src/sdks/get-amd-fsr.ps1",
      "module": "platform/windows",
      "lines": 98,
      "ext": ".ps1",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "platform/windows/launcher/src/sdks/get-d3d12.ps1",
      "module": "platform/windows",
      "lines": 84,
      "ext": ".ps1",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "platform/windows/launcher/src/sdks/get-nvidia-sdks.ps1",
      "module": "platform/windows",
      "lines": 374,
      "ext": ".ps1",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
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
      "path": "shaders/rt/rt_canary.comp",
      "module": "shaders",
      "lines": 30,
      "ext": ".comp",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/rt/rt_canary.hlsl",
      "module": "shaders",
      "lines": 23,
      "ext": ".hlsl",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/rt/rt_composite_debug.comp",
      "module": "shaders",
      "lines": 641,
      "ext": ".comp",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/rt/rt_composite_debug.hlsl",
      "module": "shaders",
      "lines": 640,
      "ext": ".hlsl",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/rt/rt_gbuffer_alphatest.frag",
      "module": "shaders",
      "lines": 119,
      "ext": ".frag",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/rt/rt_gbuffer_finalize.frag",
      "module": "shaders",
      "lines": 60,
      "ext": ".frag",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/rt/rt_gbuffer_finalize.vert",
      "module": "shaders",
      "lines": 10,
      "ext": ".vert",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/rt/rt_gbuffer_skybox.frag",
      "module": "shaders",
      "lines": 38,
      "ext": ".frag",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/rt/rt_gbuffer_trans.frag",
      "module": "shaders",
      "lines": 77,
      "ext": ".frag",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/rt/rt_gbuffer_world.frag",
      "module": "shaders",
      "lines": 219,
      "ext": ".frag",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/rt/rt_lighting.comp",
      "module": "shaders",
      "lines": 1522,
      "ext": ".comp",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/rt/rt_lighting.hlsl",
      "module": "shaders",
      "lines": 1642,
      "ext": ".hlsl",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/rt/rt_svgf_atrous.comp",
      "module": "shaders",
      "lines": 354,
      "ext": ".comp",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/rt/rt_svgf_atrous.hlsl",
      "module": "shaders",
      "lines": 404,
      "ext": ".hlsl",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/rt/rt_svgf_temporal.comp",
      "module": "shaders",
      "lines": 427,
      "ext": ".comp",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/rt/rt_svgf_temporal.hlsl",
      "module": "shaders",
      "lines": 580,
      "ext": ".hlsl",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/ui/hud_2d.frag",
      "module": "shaders",
      "lines": 40,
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
      "lines": 204,
      "ext": ".frag",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/world/bsp_world.frag",
      "module": "shaders",
      "lines": 185,
      "ext": ".frag",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/world/bsp_world.hlsl",
      "module": "shaders",
      "lines": 204,
      "ext": ".hlsl",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/world/bsp_world.vert",
      "module": "shaders",
      "lines": 45,
      "ext": ".vert",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "shaders/world/bsp_world_alphatest.frag",
      "module": "shaders",
      "lines": 166,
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
      "path": "tests/campaign_sim.hpp",
      "module": "tests",
      "lines": 132,
      "ext": ".hpp",
      "symbol_count": 11,
      "symbols": [
        {
          "name": "entity",
          "line": 21,
          "doc": "",
          "span": 6
        },
        {
          "name": "bell",
          "line": 27,
          "doc": "Firing `name` speaks the sentence `name`, so that a test can hear which targets fired.",
          "span": 15
        },
        {
          "name": "Sim",
          "line": 42,
          "doc": "",
          "span": 12
        },
        {
          "name": "run",
          "line": 54,
          "doc": "",
          "span": 8
        },
        {
          "name": "fire",
          "line": 62,
          "doc": "",
          "span": 4
        },
        {
          "name": "listen",
          "line": 66,
          "doc": "",
          "span": 10
        },
        {
          "name": "end_animation",
          "line": 76,
          "doc": "The model code reports the end of an animation, and there are no models here.",
          "span": 4
        },
        {
          "name": "reload",
          "line": 80,
          "doc": "",
          "span": 7
        },
        {
          "name": "living",
          "line": 87,
          "doc": "",
          "span": 14
        },
        {
          "name": "Chamber",
          "line": 101,
          "doc": "",
          "span": 24
        },
        {
          "name": "run",
          "line": 125,
          "doc": "",
          "span": 8
        }
      ],
      "deps": []
    },
    {
      "path": "tests/small_model.hpp",
      "module": "tests",
      "lines": 87,
      "ext": ".hpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "small_animated_model",
          "line": 9,
          "doc": "",
          "span": 79
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_ai_bots.cpp",
      "module": "tests",
      "lines": 1119,
      "ext": ".cpp",
      "symbol_count": 7,
      "symbols": [
        {
          "name": "test_v0100_shared_ai_core",
          "line": 5,
          "doc": "",
          "span": 275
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
          "span": 424
        },
        {
          "name": "run_ai_bots_tests",
          "line": 1111,
          "doc": "",
          "span": 9
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_ai_bots_physics.cpp",
      "module": "tests",
      "lines": 394,
      "ext": ".cpp",
      "symbol_count": 7,
      "symbols": [
        {
          "name": "make_submodel_box_world",
          "line": 8,
          "doc": "",
          "span": 42
        },
        {
          "name": "test_track2_actor_hull_collision_and_head_boost",
          "line": 50,
          "doc": "",
          "span": 40
        },
        {
          "name": "test_track2_water_buoyancy_swimming_and_drowning",
          "line": 90,
          "doc": "",
          "span": 34
        },
        {
          "name": "test_track2_fall_damage_hazards_and_push",
          "line": 124,
          "doc": "",
          "span": 146
        },
        {
          "name": "test_track2_bot_rides_rising_func_plat",
          "line": 270,
          "doc": "",
          "span": 38
        },
        {
          "name": "test_issue77_bot_playermove_no_flying",
          "line": 308,
          "doc": "",
          "span": 80
        },
        {
          "name": "run_ai_bots_physics_tests",
          "line": 388,
          "doc": "",
          "span": 7
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_ai_bots_tactical.cpp",
      "module": "tests",
      "lines": 1248,
      "ext": ".cpp",
      "symbol_count": 9,
      "symbols": [
        {
          "name": "test_v01022_multiplayer_bot_hotfix",
          "line": 4,
          "doc": "",
          "span": 317
        },
        {
          "name": "test_v01023_bot_perception_audio_and_nav",
          "line": 321,
          "doc": "",
          "span": 112
        },
        {
          "name": "test_v0103_bot_scavenging_and_confidence",
          "line": 433,
          "doc": "",
          "span": 156
        },
        {
          "name": "test_v0103_bot_crouching_and_vents",
          "line": 589,
          "doc": "",
          "span": 85
        },
        {
          "name": "test_v0103_ai_debug_studio",
          "line": 674,
          "doc": "",
          "span": 122
        },
        {
          "name": "test_v0103_hl1_cs_split_and_bot_traversal",
          "line": 796,
          "doc": "",
          "span": 108
        },
        {
          "name": "test_v0105_batch1_pip_puppeteer_hitboxes",
          "line": 904,
          "doc": "",
          "span": 198
        },
        {
          "name": "test_v0105_batch2_ballistics_stealth_brain",
          "line": 1102,
          "doc": "",
          "span": 135
        },
        {
          "name": "run_ai_bots_tactical_tests",
          "line": 1237,
          "doc": "",
          "span": 12
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_audio_and_console.cpp",
      "module": "tests",
      "lines": 656,
      "ext": ".cpp",
      "symbol_count": 9,
      "symbols": [
        {
          "name": "make_synthetic_ms_adpcm_wav",
          "line": 9,
          "doc": "Synthesizes a clean-room Microsoft ADPCM (format tag 0x0002) mono RIFF/WAVE buffer.",
          "span": 46
        },
        {
          "name": "make_synthetic_ima_adpcm_wav",
          "line": 55,
          "doc": "Synthesizes a clean-room IMA / DVI ADPCM (format tag 0x0011) mono RIFF/WAVE buffer.",
          "span": 43
        },
        {
          "name": "make_synthetic_mp3_stream",
          "line": 98,
          "doc": "Linux libmpg123, ffmpeg, and the built-in portable MP3 frame decoder.",
          "span": 27
        },
        {
          "name": "make_batch5_env_sound_bsp30",
          "line": 125,
          "doc": "Minimal BSP v30 with an `env_sound` zone near spawn for spatial room_type verification.",
          "span": 114
        },
        {
          "name": "test_v0104_audio_channels_dsp_adpcm_and_mp3",
          "line": 239,
          "doc": "",
          "span": 153
        },
        {
          "name": "test_v0104_sentences_env_sound_vgui_menus_and_console_ux",
          "line": 392,
          "doc": "",
          "span": 207
        },
        {
          "name": "test_map_sounds_repeat_only_with_a_mark",
          "line": 599,
          "doc": "The gates of c1a0 unlock with two short clanks. The map does not say that they play once, only their files do.",
          "span": 50
        },
        {
          "name": "run_audio_tests",
          "line": 649,
          "doc": "",
          "span": 5
        },
        {
          "name": "run_vgui_console_tests",
          "line": 654,
          "doc": "",
          "span": 3
        }
      ],
      "deps": [
        "engine/audio",
        "engine/ui"
      ]
    },
    {
      "path": "tests/test_blocked_doors.cpp",
      "module": "tests",
      "lines": 354,
      "ext": ".cpp",
      "symbol_count": 18,
      "symbols": [
        {
          "name": "text",
          "line": 39,
          "doc": "",
          "span": 8
        },
        {
          "name": "Chamber",
          "line": 47,
          "doc": "",
          "span": 24
        },
        {
          "name": "step",
          "line": 71,
          "doc": "",
          "span": 5
        },
        {
          "name": "run",
          "line": 76,
          "doc": "",
          "span": 3
        },
        {
          "name": "run_until_hurt",
          "line": 79,
          "doc": "",
          "span": 10
        },
        {
          "name": "moved",
          "line": 89,
          "doc": "How far a sliding door is away from its closed place.",
          "span": 10
        },
        {
          "name": "falling_block",
          "line": 99,
          "doc": "A block 128 units above the player's head that falls to the floor.",
          "span": 4
        },
        {
          "name": "test_falling_rock_kills",
          "line": 103,
          "doc": "",
          "span": 17
        },
        {
          "name": "test_negative_wait_keeps_pressing",
          "line": 120,
          "doc": "",
          "span": 26
        },
        {
          "name": "test_reverses",
          "line": 146,
          "doc": "",
          "span": 29
        },
        {
          "name": "test_rotating_door",
          "line": 175,
          "doc": "",
          "span": 15
        },
        {
          "name": "test_paired_doors",
          "line": 190,
          "doc": "",
          "span": 24
        },
        {
          "name": "test_lift_under_ceiling",
          "line": 214,
          "doc": "",
          "span": 18
        },
        {
          "name": "test_lift_comes_down_on_player",
          "line": 232,
          "doc": "`CFuncPlat::Blocked`: a lift that comes down on the player hurts them a little and goes back up.",
          "span": 22
        },
        {
          "name": "test_not_blocked",
          "line": 254,
          "doc": "Everything below must be as it was before blocked doors were handled.",
          "span": 47
        },
        {
          "name": "test_tilted_hatch",
          "line": 301,
          "doc": "south wall. The hatch itself never comes closer than 58 units.",
          "span": 24
        },
        {
          "name": "test_floor_tilts_away",
          "line": 325,
          "doc": "The pipe of `c1a4j` and other floors that tilt away under the player. The box around the tilted brush must not hold them.",
          "span": 18
        },
        {
          "name": "run_blocked_door_tests",
          "line": 343,
          "doc": "",
          "span": 12
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_bot_senses.cpp",
      "module": "tests",
      "lines": 157,
      "ext": ".cpp",
      "symbol_count": 10,
      "symbols": [
        {
          "name": "trace_line",
          "line": 24,
          "doc": "",
          "span": 21
        },
        {
          "name": "test_callouts",
          "line": 45,
          "doc": "",
          "span": 16
        },
        {
          "name": "test_hiding_behind_a_crate",
          "line": 61,
          "doc": "",
          "span": 19
        },
        {
          "name": "test_delay_of_the_aim",
          "line": 80,
          "doc": "The hand follows a moving target with the same delay on a fast and on a slow PC.",
          "span": 18
        },
        {
          "name": "Field",
          "line": 98,
          "doc": "",
          "span": 7
        },
        {
          "name": "place",
          "line": 105,
          "doc": "",
          "span": 4
        },
        {
          "name": "step",
          "line": 109,
          "doc": "",
          "span": 7
        },
        {
          "name": "test_rivals",
          "line": 116,
          "doc": "",
          "span": 16
        },
        {
          "name": "test_darkness",
          "line": 132,
          "doc": "",
          "span": 19
        },
        {
          "name": "run_bot_sense_tests",
          "line": 151,
          "doc": "",
          "span": 7
        }
      ],
      "deps": [
        "engine/ai",
        "engine/world"
      ]
    },
    {
      "path": "tests/test_campaign_bosses.cpp",
      "module": "tests",
      "lines": 425,
      "ext": ".cpp",
      "symbol_count": 18,
      "symbols": [
        {
          "name": "walk",
          "line": 12,
          "doc": "",
          "span": 7
        },
        {
          "name": "tentacle",
          "line": 19,
          "doc": "",
          "span": 4
        },
        {
          "name": "test_tentacle_hears",
          "line": 23,
          "doc": "",
          "span": 51
        },
        {
          "name": "test_tentacle_defeat",
          "line": 74,
          "doc": "",
          "span": 32
        },
        {
          "name": "test_tentacle_second_hazard",
          "line": 106,
          "doc": "",
          "span": 15
        },
        {
          "name": "test_tentacle_shows_itself",
          "line": 121,
          "doc": "Its model shows it at the height where it strikes. Every other animation lies in the pit, where nobody sees it.",
          "span": 21
        },
        {
          "name": "test_tentacle_switched_on",
          "line": 142,
          "doc": "The ladder of c1a4i switches the tentacles \"on\". That is a noise at the player's place, and only the rocket beats them.",
          "span": 18
        },
        {
          "name": "test_throwing_is_silent",
          "line": 160,
          "doc": "The trick of Blast Pit: a grenade makes its noise where it explodes, not where it is thrown.",
          "span": 24
        },
        {
          "name": "test_tentacle_walls",
          "line": 184,
          "doc": "The test chamber: the door *2 stands between the tentacle and the player.",
          "span": 16
        },
        {
          "name": "test_gonarch",
          "line": 200,
          "doc": "",
          "span": 43
        },
        {
          "name": "test_gonarch_fights",
          "line": 243,
          "doc": "",
          "span": 28
        },
        {
          "name": "test_gonarch_waits_at_the_seam",
          "line": 271,
          "doc": "Its fight goes over three maps. At the seam it waits for the player, and the nodes there have the same names.",
          "span": 14
        },
        {
          "name": "test_gonarch_runs_and_roars",
          "line": 285,
          "doc": "",
          "span": 16
        },
        {
          "name": "test_gonarch_falls_with_the_clip",
          "line": 301,
          "doc": "In its last map it stands on a monster clip, until the map takes that away.",
          "span": 25
        },
        {
          "name": "test_nihilanth",
          "line": 326,
          "doc": "",
          "span": 33
        },
        {
          "name": "test_nihilanth_ends_the_game",
          "line": 359,
          "doc": "c4a3: n_dead starts the last scene, and that triggers the Nihilanth, which sends the player through n_ending.",
          "span": 19
        },
        {
          "name": "test_trigger_conditions_from_bsp",
          "line": 378,
          "doc": "",
          "span": 31
        },
        {
          "name": "run_campaign_boss_tests",
          "line": 409,
          "doc": "",
          "span": 17
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_campaign_characters.cpp",
      "module": "tests",
      "lines": 101,
      "ext": ".cpp",
      "symbol_count": 6,
      "symbols": [
        {
          "name": "Scene",
          "line": 24,
          "doc": "",
          "span": 15
        },
        {
          "name": "run",
          "line": 39,
          "doc": "",
          "span": 16
        },
        {
          "name": "test_characters_walk",
          "line": 55,
          "doc": "",
          "span": 14
        },
        {
          "name": "test_characters_stop_at_the_player",
          "line": 69,
          "doc": "",
          "span": 15
        },
        {
          "name": "test_characters_stay_on_the_edge",
          "line": 84,
          "doc": "",
          "span": 13
        },
        {
          "name": "run_campaign_character_tests",
          "line": 97,
          "doc": "",
          "span": 5
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_campaign_delays.cpp",
      "module": "tests",
      "lines": 380,
      "ext": ".cpp",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "make_delay_submodel",
          "line": 7,
          "doc": "",
          "span": 17
        },
        {
          "name": "run_campaign_delay_tests",
          "line": 24,
          "doc": "",
          "span": 357
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_campaign_effects.cpp",
      "module": "tests",
      "lines": 102,
      "ext": ".cpp",
      "symbol_count": 6,
      "symbols": [
        {
          "name": "watch",
          "line": 13,
          "doc": "Runs for a while and collects what there is to see",
          "span": 10
        },
        {
          "name": "test_bubbles",
          "line": 23,
          "doc": "",
          "span": 25
        },
        {
          "name": "test_funnel_and_blood",
          "line": 48,
          "doc": "",
          "span": 16
        },
        {
          "name": "test_particles",
          "line": 64,
          "doc": "",
          "span": 9
        },
        {
          "name": "test_soda_machine",
          "line": 73,
          "doc": "",
          "span": 24
        },
        {
          "name": "run_campaign_effect_tests",
          "line": 97,
          "doc": "",
          "span": 6
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_campaign_flyers.cpp",
      "module": "tests",
      "lines": 164,
      "ext": ".cpp",
      "symbol_count": 10,
      "symbols": [
        {
          "name": "corner",
          "line": 12,
          "doc": "",
          "span": 4
        },
        {
          "name": "apache",
          "line": 16,
          "doc": "",
          "span": 4
        },
        {
          "name": "test_apache_flies",
          "line": 20,
          "doc": "",
          "span": 23
        },
        {
          "name": "test_apache_shoots",
          "line": 43,
          "doc": "",
          "span": 11
        },
        {
          "name": "test_apache_goes_down",
          "line": 54,
          "doc": "",
          "span": 28
        },
        {
          "name": "test_osprey_brings_soldiers",
          "line": 82,
          "doc": "",
          "span": 28
        },
        {
          "name": "test_soldier_lands",
          "line": 110,
          "doc": "",
          "span": 9
        },
        {
          "name": "test_ichthyosaur",
          "line": 119,
          "doc": "",
          "span": 16
        },
        {
          "name": "test_flock",
          "line": 135,
          "doc": "",
          "span": 21
        },
        {
          "name": "run_campaign_flyer_tests",
          "line": 156,
          "doc": "",
          "span": 9
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_campaign_hazards.cpp",
      "module": "tests",
      "lines": 270,
      "ext": ".cpp",
      "symbol_count": 4,
      "symbols": [
        {
          "name": "test_trigger_hurt_dps_flags_and_targets",
          "line": 23,
          "doc": "",
          "span": 96
        },
        {
          "name": "test_suit_persistence_and_func_recharge_check",
          "line": 119,
          "doc": "",
          "span": 84
        },
        {
          "name": "test_func_rotating_hurt_and_non_z_rotated_solid_offset",
          "line": 203,
          "doc": "",
          "span": 63
        },
        {
          "name": "run_campaign_hazard_tests",
          "line": 266,
          "doc": "",
          "span": 5
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_campaign_items.cpp",
      "module": "tests",
      "lines": 248,
      "ext": ".cpp",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "make_item_submodel",
          "line": 7,
          "doc": "",
          "span": 17
        },
        {
          "name": "run_campaign_item_tests",
          "line": 24,
          "doc": "",
          "span": 225
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_campaign_monsters.cpp",
      "module": "tests",
      "lines": 402,
      "ext": ".cpp",
      "symbol_count": 18,
      "symbols": [
        {
          "name": "test_prisoner",
          "line": 19,
          "doc": "",
          "span": 14
        },
        {
          "name": "test_waiting",
          "line": 33,
          "doc": "",
          "span": 35
        },
        {
          "name": "test_turrets",
          "line": 68,
          "doc": "",
          "span": 36
        },
        {
          "name": "test_guard_and_sleeping_turret",
          "line": 104,
          "doc": "t0a0d: a turret sleeps in the ceiling above a guard, who aimed at it with an empty hand.",
          "span": 14
        },
        {
          "name": "test_dead_player",
          "line": 118,
          "doc": "",
          "span": 8
        },
        {
          "name": "test_friends",
          "line": 126,
          "doc": "",
          "span": 34
        },
        {
          "name": "test_line_of_sight",
          "line": 160,
          "doc": "A door of the test chamber, 128 wide and 112 high, stands between the player and a soldier.",
          "span": 16
        },
        {
          "name": "test_tripmine",
          "line": 176,
          "doc": "",
          "span": 43
        },
        {
          "name": "test_barnacle",
          "line": 219,
          "doc": "",
          "span": 30
        },
        {
          "name": "test_leech",
          "line": 249,
          "doc": "",
          "span": 28
        },
        {
          "name": "test_controller",
          "line": 277,
          "doc": "",
          "span": 24
        },
        {
          "name": "test_hurt_prisoner_stays",
          "line": 301,
          "doc": "A captive monster may be hurt, but it stays where it is.",
          "span": 10
        },
        {
          "name": "test_leech_at_the_surface",
          "line": 311,
          "doc": "The way to a player at the surface goes up a little, and the water ends there.",
          "span": 15
        },
        {
          "name": "test_loading_clears_shots",
          "line": 326,
          "doc": "Energy balls belong to the moment, not to the saved game.",
          "span": 16
        },
        {
          "name": "test_controller_follows_its_victim",
          "line": 342,
          "doc": "",
          "span": 17
        },
        {
          "name": "test_flyers_and_monsterclip",
          "line": 359,
          "doc": "",
          "span": 16
        },
        {
          "name": "test_vortigaunt",
          "line": 375,
          "doc": "",
          "span": 9
        },
        {
          "name": "run_campaign_monster_tests",
          "line": 384,
          "doc": "",
          "span": 19
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_campaign_movers.cpp",
      "module": "tests",
      "lines": 235,
      "ext": ".cpp",
      "symbol_count": 7,
      "symbols": [
        {
          "name": "step_away",
          "line": 22,
          "doc": "",
          "span": 6
        },
        {
          "name": "test_start_open_func_door_rests_and_closes_on_trigger",
          "line": 28,
          "doc": "",
          "span": 50
        },
        {
          "name": "test_start_open_func_door_rotating",
          "line": 78,
          "doc": "",
          "span": 26
        },
        {
          "name": "test_named_func_plat_starts_at_top_and_goes_down_on_call",
          "line": 104,
          "doc": "",
          "span": 54
        },
        {
          "name": "test_func_platrot_rotates_while_moving",
          "line": 158,
          "doc": "",
          "span": 49
        },
        {
          "name": "test_negative_height_goes_up",
          "line": 207,
          "doc": "The lifts of `c1a0b` (-216) and `c4a1e` (-976) go up when they are called.",
          "span": 22
        },
        {
          "name": "run_campaign_mover_tests",
          "line": 229,
          "doc": "",
          "span": 7
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_campaign_paths.cpp",
      "module": "tests",
      "lines": 114,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "walk",
          "line": 18,
          "doc": "The longest step of the first NPC in one tick: a jump to the end of its way is one, too",
          "span": 11
        },
        {
          "name": "test_monster_gets_around_a_wall",
          "line": 29,
          "doc": "",
          "span": 15
        },
        {
          "name": "to_mark",
          "line": 44,
          "doc": "",
          "span": 4
        },
        {
          "name": "test_actor_gets_around_a_wall",
          "line": 48,
          "doc": "",
          "span": 11
        },
        {
          "name": "test_monster_clip_on_the_way",
          "line": 59,
          "doc": "The Gonarch is large, and monster clips fence it in.",
          "span": 19
        },
        {
          "name": "opens",
          "line": 78,
          "doc": "The blast door *2 between an actor and his mark: x from -64 to 64, y from -420 to -404",
          "span": 14
        },
        {
          "name": "test_doors",
          "line": 92,
          "doc": "",
          "span": 17
        },
        {
          "name": "run_campaign_path_tests",
          "line": 109,
          "doc": "",
          "span": 6
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_campaign_places.cpp",
      "module": "tests",
      "lines": 122,
      "ext": ".cpp",
      "symbol_count": 9,
      "symbols": [
        {
          "name": "Room",
          "line": 20,
          "doc": "",
          "span": 18
        },
        {
          "name": "stuck",
          "line": 38,
          "doc": "",
          "span": 6
        },
        {
          "name": "teleport_to",
          "line": 44,
          "doc": "",
          "span": 6
        },
        {
          "name": "test_teleport_puts_feet_on_the_floor",
          "line": 50,
          "doc": "A map gives the place for the feet. Half of all teleports of the campaign put the player into the floor.",
          "span": 15
        },
        {
          "name": "test_crouched_teleport",
          "line": 65,
          "doc": "",
          "span": 12
        },
        {
          "name": "test_start_inside_a_crate",
          "line": 77,
          "doc": "The start of `c1a2d` is 5 units inside a crate.",
          "span": 8
        },
        {
          "name": "test_the_suit_stands_on_the_floor",
          "line": 85,
          "doc": "The map holds the HEV suit 32 units above its platform on c1a0d, and like all items it drops",
          "span": 12
        },
        {
          "name": "test_scientists_are_no_hostages",
          "line": 97,
          "doc": "Old Counter-Strike maps call their hostages monster_scientist. In the campaign that gave every scientist a second body.",
          "span": 19
        },
        {
          "name": "run_campaign_place_tests",
          "line": 116,
          "doc": "",
          "span": 7
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "tests/test_campaign_scenery.cpp",
      "module": "tests",
      "lines": 93,
      "ext": ".cpp",
      "symbol_count": 5,
      "symbols": [
        {
          "name": "garden",
          "line": 13,
          "doc": "",
          "span": 14
        },
        {
          "name": "find",
          "line": 27,
          "doc": "",
          "span": 6
        },
        {
          "name": "test_models_stand_there_once",
          "line": 33,
          "doc": "The hologram of t0a0d stood there twice, because every model that a map names was a still prop as well.",
          "span": 20
        },
        {
          "name": "test_parts_of_a_model",
          "line": 53,
          "doc": "",
          "span": 16
        },
        {
          "name": "run_campaign_scenery_tests",
          "line": 69,
          "doc": "",
          "span": 25
        }
      ],
      "deps": [
        "engine/world"
      ]
    },
    {
      "path": "tests/test_campaign_scripts.cpp",
      "module": "tests",
      "lines": 359,
      "ext": ".cpp",
      "symbol_count": 21,
      "symbols": [
        {
          "name": "sequence",
          "line": 12,
          "doc": "",
          "span": 7
        },
        {
          "name": "at_mark",
          "line": 19,
          "doc": "",
          "span": 4
        },
        {
          "name": "test_unnamed_sequence_starts_by_itself",
          "line": 23,
          "doc": "",
          "span": 16
        },
        {
          "name": "test_pose_stays",
          "line": 39,
          "doc": "The guard at the desk of c1a0: no name, no animation to play, only a pose.",
          "span": 17
        },
        {
          "name": "test_walk_play_finish",
          "line": 56,
          "doc": "",
          "span": 20
        },
        {
          "name": "test_move_types",
          "line": 76,
          "doc": "",
          "span": 10
        },
        {
          "name": "test_chains",
          "line": 86,
          "doc": "",
          "span": 26
        },
        {
          "name": "test_playing_again",
          "line": 112,
          "doc": "",
          "span": 15
        },
        {
          "name": "test_ai_sequence_interrupts_a_fight",
          "line": 127,
          "doc": "",
          "span": 15
        },
        {
          "name": "test_dead_actor_and_killed_sequence",
          "line": 142,
          "doc": "",
          "span": 18
        },
        {
          "name": "test_sequence_save",
          "line": 160,
          "doc": "",
          "span": 21
        },
        {
          "name": "maker",
          "line": 181,
          "doc": "",
          "span": 9
        },
        {
          "name": "test_maker_limits",
          "line": 190,
          "doc": "",
          "span": 21
        },
        {
          "name": "test_maker_never_stops",
          "line": 211,
          "doc": "",
          "span": 13
        },
        {
          "name": "test_maker_triggers",
          "line": 224,
          "doc": "",
          "span": 21
        },
        {
          "name": "test_maker_waits_for_space",
          "line": 245,
          "doc": "",
          "span": 13
        },
        {
          "name": "test_maker_kill_and_bad_class",
          "line": 258,
          "doc": "",
          "span": 22
        },
        {
          "name": "test_monster_clip",
          "line": 280,
          "doc": "",
          "span": 15
        },
        {
          "name": "test_maker_save",
          "line": 295,
          "doc": "",
          "span": 20
        },
        {
          "name": "test_real_map",
          "line": 315,
          "doc": "The same with a real map, where every NPC is a solid box itself.",
          "span": 26
        },
        {
          "name": "run_campaign_script_tests",
          "line": 341,
          "doc": "",
          "span": 19
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_campaign_story.cpp",
      "module": "tests",
      "lines": 176,
      "ext": ".cpp",
      "symbol_count": 7,
      "symbols": [
        {
          "name": "box_model",
          "line": 13,
          "doc": "",
          "span": 10
        },
        {
          "name": "wait",
          "line": 23,
          "doc": "",
          "span": 7
        },
        {
          "name": "test_door_fires_when_it_has_closed",
          "line": 30,
          "doc": "#49: the elevators of `t0a0c` and `t0a0d` change the level when their doors have closed.",
          "span": 25
        },
        {
          "name": "test_airlock_way_back",
          "line": 55,
          "doc": "The airlocks of Blast Pit: who comes back to `c1a4b` stands behind a door that was open when the map began.",
          "span": 42
        },
        {
          "name": "test_world_items",
          "line": 97,
          "doc": "#65: the suit of `c1a0d` is a `world_items` of type 45, and opens the way through its target.",
          "span": 30
        },
        {
          "name": "test_gun_targets",
          "line": 127,
          "doc": "#48: the targets of the firing range drive up and down until they are shot. The last one opens the exit.",
          "span": 44
        },
        {
          "name": "run_campaign_story_tests",
          "line": 171,
          "doc": "",
          "span": 6
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_campaign_titles.cpp",
      "module": "tests",
      "lines": 130,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "step",
          "line": 15,
          "doc": "",
          "span": 4
        },
        {
          "name": "test_story_events_of_the_world",
          "line": 19,
          "doc": "",
          "span": 50
        },
        {
          "name": "Room",
          "line": 69,
          "doc": "",
          "span": 18
        },
        {
          "name": "~Room",
          "line": 87,
          "doc": "",
          "span": 4
        },
        {
          "name": "run",
          "line": 91,
          "doc": "",
          "span": 7
        },
        {
          "name": "test_autosave_and_end_of_the_training",
          "line": 98,
          "doc": "",
          "span": 14
        },
        {
          "name": "test_title_on_the_screen",
          "line": 112,
          "doc": "",
          "span": 14
        },
        {
          "name": "run_campaign_title_tests",
          "line": 126,
          "doc": "",
          "span": 5
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_campaign_trains.cpp",
      "module": "tests",
      "lines": 460,
      "ext": ".cpp",
      "symbol_count": 4,
      "symbols": [
        {
          "name": "make_box_submodel",
          "line": 7,
          "doc": "",
          "span": 19
        },
        {
          "name": "test_cart_without_controls",
          "line": 26,
          "doc": "train without an origin brush has the same track. It belongs far away, not into the middle of the cart.",
          "span": 54
        },
        {
          "name": "test_train_between_track_stops",
          "line": 80,
          "doc": "For a `func_train` it means: wait here for the next trigger.",
          "span": 21
        },
        {
          "name": "run_campaign_train_tests",
          "line": 101,
          "doc": "",
          "span": 360
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_campaign_transitions.cpp",
      "module": "tests",
      "lines": 435,
      "ext": ".cpp",
      "symbol_count": 19,
      "symbols": [
        {
          "name": "add_models",
          "line": 19,
          "doc": "Brush models: *1 the exit at the origin, *2 the volume (x and y from -200 to 200), *3 and *4 crates",
          "span": 15
        },
        {
          "name": "make_follow",
          "line": 34,
          "doc": "",
          "span": 6
        },
        {
          "name": "test_volume_gates_the_exit",
          "line": 40,
          "doc": "",
          "span": 17
        },
        {
          "name": "leave_with_two",
          "line": 57,
          "doc": "",
          "span": 13
        },
        {
          "name": "test_travellers",
          "line": 70,
          "doc": "",
          "span": 50
        },
        {
          "name": "test_actor_for_a_scene",
          "line": 120,
          "doc": "c0a0e: the guard who opens the tram stands in the map before, and nobody has asked him to come along.",
          "span": 20
        },
        {
          "name": "arrival",
          "line": 140,
          "doc": "",
          "span": 9
        },
        {
          "name": "test_companion_wakes_up",
          "line": 149,
          "doc": "Whatever held a companion back at home is over once he follows the player.",
          "span": 11
        },
        {
          "name": "test_crates_with_one_name",
          "line": 160,
          "doc": "",
          "span": 15
        },
        {
          "name": "chamber_map",
          "line": 175,
          "doc": "",
          "span": 19
        },
        {
          "name": "clear",
          "line": 194,
          "doc": "",
          "span": 6
        },
        {
          "name": "test_real_level_change",
          "line": 200,
          "doc": "",
          "span": 38
        },
        {
          "name": "test_gonarch_crosses",
          "line": 238,
          "doc": "The Gonarch goes on in the next map with the node where it was, however far away the player is.",
          "span": 43
        },
        {
          "name": "test_camera",
          "line": 281,
          "doc": "",
          "span": 50
        },
        {
          "name": "test_camera_freezes_player",
          "line": 331,
          "doc": "",
          "span": 14
        },
        {
          "name": "test_loadsaved",
          "line": 345,
          "doc": "",
          "span": 47
        },
        {
          "name": "test_loadsaved_when_dead",
          "line": 392,
          "doc": "",
          "span": 14
        },
        {
          "name": "test_teleported_player_touches_nothing_on_the_way",
          "line": 406,
          "doc": "The ride at the end of the game: the way from one scene to the next goes past the trigger that leads back to the start",
          "span": 16
        },
        {
          "name": "run_campaign_transition_tests",
          "line": 422,
          "doc": "",
          "span": 14
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_campaign_triggers.cpp",
      "module": "tests",
      "lines": 410,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "make_box_submodel",
          "line": 11,
          "doc": "",
          "span": 10
        },
        {
          "name": "test_multisource_and_logic_with_globalstate",
          "line": 21,
          "doc": "",
          "span": 56
        },
        {
          "name": "test_multisource_zero_inputs_global_only_and_killtarget",
          "line": 77,
          "doc": "",
          "span": 55
        },
        {
          "name": "test_multisource_save_preserves_active_callers",
          "line": 132,
          "doc": "",
          "span": 55
        },
        {
          "name": "test_trigger_auto_after_landmark_transition_globals",
          "line": 187,
          "doc": "",
          "span": 85
        },
        {
          "name": "test_trigger_auto_state_killtarget_delay_and_fireonce",
          "line": 272,
          "doc": "",
          "span": 79
        },
        {
          "name": "test_engine_transition_defers_trigger_auto",
          "line": 351,
          "doc": "",
          "span": 52
        },
        {
          "name": "run_campaign_trigger_tests",
          "line": 403,
          "doc": "",
          "span": 8
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_campaign_turrets.cpp",
      "module": "tests",
      "lines": 202,
      "ext": ".cpp",
      "symbol_count": 2,
      "symbols": [
        {
          "name": "make_turret_submodel",
          "line": 7,
          "doc": "",
          "span": 19
        },
        {
          "name": "run_campaign_turret_tests",
          "line": 26,
          "doc": "",
          "span": 177
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_console_key.cpp",
      "module": "tests",
      "lines": 67,
      "ext": ".cpp",
      "symbol_count": 5,
      "symbols": [
        {
          "name": "row_of",
          "line": 9,
          "doc": "",
          "span": 8
        },
        {
          "name": "start",
          "line": 17,
          "doc": "",
          "span": 7
        },
        {
          "name": "test_change_the_key",
          "line": 24,
          "doc": "",
          "span": 26
        },
        {
          "name": "test_a_letter_as_console_key",
          "line": 50,
          "doc": "",
          "span": 14
        },
        {
          "name": "run_console_key_tests",
          "line": 64,
          "doc": "",
          "span": 4
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_core_formats.cpp",
      "module": "tests",
      "lines": 680,
      "ext": ".cpp",
      "symbol_count": 17,
      "symbols": [
        {
          "name": "test_job_system",
          "line": 6,
          "doc": "",
          "span": 10
        },
        {
          "name": "test_cvar_and_console",
          "line": 16,
          "doc": "",
          "span": 18
        },
        {
          "name": "test_vfs_priority",
          "line": 34,
          "doc": "",
          "span": 27
        },
        {
          "name": "test_wad3_decode",
          "line": 61,
          "doc": "",
          "span": 25
        },
        {
          "name": "test_tga_and_spr2_decoders",
          "line": 86,
          "doc": "",
          "span": 35
        },
        {
          "name": "test_animated_mdl10_rle_and_slerp",
          "line": 121,
          "doc": "",
          "span": 13
        },
        {
          "name": "test_bsp_pvs_decompression",
          "line": 134,
          "doc": "",
          "span": 26
        },
        {
          "name": "test_wav_decoder_and_3d_audio_mixer",
          "line": 160,
          "doc": "",
          "span": 76
        },
        {
          "name": "test_bsp_tjunction_newell_winding",
          "line": 236,
          "doc": "",
          "span": 80
        },
        {
          "name": "test_math",
          "line": 316,
          "doc": "",
          "span": 12
        },
        {
          "name": "test_v087_fps_uncapper_and_pipeline_cache",
          "line": 328,
          "doc": "",
          "span": 42
        },
        {
          "name": "test_v0821_performance_optimizations",
          "line": 370,
          "doc": "",
          "span": 79
        },
        {
          "name": "test_v090_multi_rhi_hud_and_resolution",
          "line": 449,
          "doc": "",
          "span": 42
        },
        {
          "name": "test_v091_renderer_selector",
          "line": 491,
          "doc": "",
          "span": 39
        },
        {
          "name": "test_v01023_vfs_pak_and_console",
          "line": 530,
          "doc": "",
          "span": 81
        },
        {
          "name": "test_sky_faces_fit_together",
          "line": 611,
          "doc": "Six files as a map maker draws them: every pixel has the color of the direction in which the player sees it (GoldSrc axes).",
          "span": 48
        },
        {
          "name": "run_core_formats_tests",
          "line": 659,
          "doc": "",
          "span": 22
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_core_formats_contracts.cpp",
      "module": "tests",
      "lines": 967,
      "ext": ".cpp",
      "symbol_count": 4,
      "symbols": [
        {
          "name": "test_v0103_mdl10_layered_blends_and_p_model_merge",
          "line": 3,
          "doc": "",
          "span": 221
        },
        {
          "name": "test_v0104_core_spine_and_input",
          "line": 224,
          "doc": "",
          "span": 202
        },
        {
          "name": "test_v0104_formats_contracts",
          "line": 426,
          "doc": "",
          "span": 537
        },
        {
          "name": "run_core_formats_contract_tests",
          "line": 963,
          "doc": "",
          "span": 5
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_crates.cpp",
      "module": "tests",
      "lines": 458,
      "ext": ".cpp",
      "symbol_count": 26,
      "symbols": [
        {
          "name": "Chamber",
          "line": 43,
          "doc": "`slim` makes the first thing a barrel, see `make_slim`.",
          "span": 25
        },
        {
          "name": "run",
          "line": 68,
          "doc": "",
          "span": 19
        },
        {
          "name": "walks_out",
          "line": 87,
          "doc": "Can the player walk out along +X?",
          "span": 9
        },
        {
          "name": "moved",
          "line": 96,
          "doc": "How far a crate is away from the place where it started.",
          "span": 11
        },
        {
          "name": "test_push",
          "line": 107,
          "doc": "",
          "span": 8
        },
        {
          "name": "test_pull",
          "line": 115,
          "doc": "",
          "span": 18
        },
        {
          "name": "test_who_pushes",
          "line": 133,
          "doc": "Standing next to a crate was enough to make it slide away.",
          "span": 23
        },
        {
          "name": "test_things_in_the_way",
          "line": 156,
          "doc": "",
          "span": 17
        },
        {
          "name": "test_fall",
          "line": 173,
          "doc": "",
          "span": 15
        },
        {
          "name": "test_float",
          "line": 188,
          "doc": "",
          "span": 20
        },
        {
          "name": "read_i32",
          "line": 208,
          "doc": "",
          "span": 8
        },
        {
          "name": "make_slim",
          "line": 216,
          "doc": "smaller than its box on every side but the top and the bottom.",
          "span": 34
        },
        {
          "name": "test_zone_has_its_own_shape",
          "line": 250,
          "doc": "c2a2a: the zone along the rail hurt everybody on the map, because the engine only knew the box around it.",
          "span": 17
        },
        {
          "name": "test_no_shove_into_a_wall",
          "line": 267,
          "doc": "not the barrel. The engine used to shove them out of the box and into the wall, where they stayed for good.",
          "span": 10
        },
        {
          "name": "test_use_on_top",
          "line": 277,
          "doc": "and into the next wall.",
          "span": 16
        },
        {
          "name": "belt",
          "line": 293,
          "doc": "A conveyor belt that moves things towards the south wall. Its top is one unit above the floor.",
          "span": 5
        },
        {
          "name": "test_carried_against_a_wall",
          "line": 298,
          "doc": "",
          "span": 10
        },
        {
          "name": "test_moves_against_the_player",
          "line": 308,
          "doc": "",
          "span": 9
        },
        {
          "name": "test_falls_on_the_player",
          "line": 317,
          "doc": "",
          "span": 12
        },
        {
          "name": "test_rises_with_the_player",
          "line": 329,
          "doc": "",
          "span": 19
        },
        {
          "name": "item_of",
          "line": 348,
          "doc": "The only item of the map, which a crate drops.",
          "span": 8
        },
        {
          "name": "model_distance",
          "line": 356,
          "doc": "How far the drawn model of an item is away from the place where a player can take it.",
          "span": 9
        },
        {
          "name": "test_item_in_crate",
          "line": 365,
          "doc": "",
          "span": 35
        },
        {
          "name": "test_item_falls",
          "line": 400,
          "doc": "",
          "span": 15
        },
        {
          "name": "test_item_breaks_crates",
          "line": 415,
          "doc": "Taking an item may fire a target that breaks crates. Their items must not disturb the list that is being walked.",
          "span": 26
        },
        {
          "name": "run_crate_tests",
          "line": 441,
          "doc": "",
          "span": 18
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_cs_rounds.cpp",
      "module": "tests",
      "lines": 184,
      "ext": ".cpp",
      "symbol_count": 7,
      "symbols": [
        {
          "name": "shoot",
          "line": 17,
          "doc": "",
          "span": 13
        },
        {
          "name": "wait",
          "line": 30,
          "doc": "",
          "span": 4
        },
        {
          "name": "test_marks_belong_to_things",
          "line": 34,
          "doc": "",
          "span": 29
        },
        {
          "name": "test_map_starts_again",
          "line": 63,
          "doc": "",
          "span": 22
        },
        {
          "name": "test_new_round_is_clean",
          "line": 85,
          "doc": "",
          "span": 39
        },
        {
          "name": "test_server_counts_the_rounds",
          "line": 124,
          "doc": "",
          "span": 55
        },
        {
          "name": "run_cs_round_tests",
          "line": 179,
          "doc": "",
          "span": 6
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_cs_tactical.cpp",
      "module": "tests",
      "lines": 320,
      "ext": ".cpp",
      "symbol_count": 7,
      "symbols": [
        {
          "name": "make_wall_bsp30",
          "line": 22,
          "doc": "x > split_max              => CONTENTS_EMPTY (-1)",
          "span": 64
        },
        {
          "name": "test_cs1_c4_los_range_ground_and_single_defuser_lock",
          "line": 86,
          "doc": "",
          "span": 48
        },
        {
          "name": "test_cs2_alive_members_and_1v1_fake_defuse",
          "line": 134,
          "doc": "",
          "span": 39
        },
        {
          "name": "test_cs3_hostage_astar_and_no_hostage_ladder_avoidance",
          "line": 173,
          "doc": "",
          "span": 38
        },
        {
          "name": "test_cs4_reload_durations_reserve_ammo_and_rifle_scavenging",
          "line": 211,
          "doc": "",
          "span": 42
        },
        {
          "name": "test_cs4_tactical_shield_and_hitgroup_backstab",
          "line": 253,
          "doc": "",
          "span": 61
        },
        {
          "name": "run_cs_tactical_tests",
          "line": 314,
          "doc": "",
          "span": 7
        }
      ],
      "deps": [
        "engine/ai",
        "engine/formats",
        "engine/physics",
        "engine/world"
      ]
    },
    {
      "path": "tests/test_desktop_menu.cpp",
      "module": "tests",
      "lines": 184,
      "ext": ".cpp",
      "symbol_count": 5,
      "symbols": [
        {
          "name": "activate",
          "line": 11,
          "doc": "",
          "span": 14
        },
        {
          "name": "write_game",
          "line": 25,
          "doc": "",
          "span": 9
        },
        {
          "name": "test_issue112_no_builtin_launcher",
          "line": 34,
          "doc": "#112: the engine boots into the game's own main menu; CHANGE GAME is a plain, reversible menu page",
          "span": 55
        },
        {
          "name": "test_entries_of_the_main_menu",
          "line": 89,
          "doc": "single player game, not in the main menu.",
          "span": 89
        },
        {
          "name": "run_desktop_menu_tests",
          "line": 178,
          "doc": "",
          "span": 7
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_fastdl.cpp",
      "module": "tests",
      "lines": 160,
      "ext": ".cpp",
      "symbol_count": 9,
      "symbols": [
        {
          "name": "LoopbackHttp",
          "line": 43,
          "doc": "",
          "span": 26
        },
        {
          "name": "~LoopbackHttp",
          "line": 69,
          "doc": "",
          "span": 4
        },
        {
          "name": "finish",
          "line": 73,
          "doc": "",
          "span": 5
        },
        {
          "name": "url",
          "line": 78,
          "doc": "",
          "span": 15
        },
        {
          "name": "test_fastdl_rejects_unsafe_urls",
          "line": 93,
          "doc": "",
          "span": 14
        },
        {
          "name": "test_fastdl_task_downloads_in_background",
          "line": 107,
          "doc": "",
          "span": 2
        },
        {
          "name": "http",
          "line": 109,
          "doc": "",
          "span": 20
        },
        {
          "name": "test_fastdl_stalling_server_cannot_hang_the_client",
          "line": 129,
          "doc": "",
          "span": 24
        },
        {
          "name": "run_fastdl_tests",
          "line": 153,
          "doc": "",
          "span": 8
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
      "path": "tests/test_gameplay_ai_ui.cpp",
      "module": "tests",
      "lines": 863,
      "ext": ".cpp",
      "symbol_count": 10,
      "symbols": [
        {
          "name": "make_floor_and_optional_wall_bsp30",
          "line": 29,
          "doc": "and an optional solid vertical wall slab x in [wall_min_x, wall_max_x] when has_wall == true.",
          "span": 78
        },
        {
          "name": "test_issue96_blood_atlas_tagging_and_hit_audio",
          "line": 107,
          "doc": "#96: Procedural 128x64 blood decal tiles + CS 1.6 bullet tagging velocity slowdown + headshot/kevlar/flesh sounds",
          "span": 47
        },
        {
          "name": "test_issue92_and_89_round_respawn_and_team_spawns",
          "line": 154,
          "doc": "#92 & #89: CS 1.6 round-end bot respawn (no PlayerMove snapback to corpse/CT spawn) + strict team spawn separation",
          "span": 72
        },
        {
          "name": "test_issue94_and_78_bot_difficulty_and_mp5_m203",
          "line": 226,
          "doc": "#94 & #78: Bot difficulty aliases + Condition-Zero Easy vs Expert curves + crouched chest aim + Bot MP5 M203 projectile",
          "span": 56
        },
        {
          "name": "test_issue95_smart_hostage_fear_and_playermove_rescue",
          "line": 282,
          "doc": "#95: Hostage monster_scientist + body/skin parsing, gunfire fear/cower, CT +use reassurance, PlayerMove rescue, single +$1000 reward",
          "span": 60
        },
        {
          "name": "test_issues_37_38_65_hl1_tram_door_and_hev_suit",
          "line": 342,
          "doc": "#37, #38, #65: Tram 1:1 rider carry (no 2x drift), parented tram cabin door + landmark carry, c1a0d glass-blocked HEV suit + boot sequence",
          "span": 85
        },
        {
          "name": "test_issue93_cs16_vgui_buy_menu_and_mouse_hit_testing",
          "line": 427,
          "doc": "#93: Authentic CS 1.6 VGUI2 Buy Menu layout, mouse hit-testing (rows + quick-buy 100..103), and default keybinds",
          "span": 55
        },
        {
          "name": "test_android_vgui_touch_bridge_pak_zip_vfs_and_mp3",
          "line": 482,
          "doc": "",
          "span": 107
        },
        {
          "name": "test_v0114_issue99_issue100_and_all_14_hl1_weapons",
          "line": 589,
          "doc": "",
          "span": 265
        },
        {
          "name": "run_gameplay_ai_ui_tests",
          "line": 854,
          "doc": "",
          "span": 10
        }
      ],
      "deps": [
        "engine/ai",
        "engine/audio",
        "engine/formats",
        "engine/net",
        "engine/physics",
        "engine/rhi",
        "engine/runtime",
        "engine/ui",
        "engine/world"
      ]
    },
    {
      "path": "tests/test_guest_rules.cpp",
      "module": "tests",
      "lines": 62,
      "ext": ".cpp",
      "symbol_count": 4,
      "symbols": [
        {
          "name": "test_guests_cannot_cheat",
          "line": 9,
          "doc": "",
          "span": 23
        },
        {
          "name": "test_own_game_leaves_the_server",
          "line": 32,
          "doc": "",
          "span": 11
        },
        {
          "name": "test_cheats_stay_at_home",
          "line": 43,
          "doc": "",
          "span": 15
        },
        {
          "name": "run_guest_rule_tests",
          "line": 58,
          "doc": "",
          "span": 5
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_harness.hpp",
      "module": "tests",
      "lines": 150,
      "ext": ".hpp",
      "symbol_count": 4,
      "symbols": [
        {
          "name": "expect",
          "line": 51,
          "doc": "",
          "span": 8
        },
        {
          "name": "append_le",
          "line": 59,
          "doc": "",
          "span": 7
        },
        {
          "name": "write_le",
          "line": 66,
          "doc": "",
          "span": 5
        },
        {
          "name": "make_synthetic_miptex",
          "line": 71,
          "doc": "",
          "span": 80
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
      "path": "tests/test_hl1_dm_track4.cpp",
      "module": "tests",
      "lines": 201,
      "ext": ".cpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "run_track4_tests",
          "line": 6,
          "doc": "",
          "span": 196
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_hud_vgui.cpp",
      "module": "tests",
      "lines": 754,
      "ext": ".cpp",
      "symbol_count": 11,
      "symbols": [
        {
          "name": "make_synthetic_spr2",
          "line": 21,
          "doc": "Clean-room synthetic SPR v2 builder (additive / indexalpha / alphatest) for unit tests.",
          "span": 49
        },
        {
          "name": "count_hud_sprite_verts",
          "line": 70,
          "doc": "",
          "span": 10
        },
        {
          "name": "test_issue79_video_tab_rhi_switcher",
          "line": 80,
          "doc": "",
          "span": 37
        },
        {
          "name": "test_issue80_hl1_weapon_crosshairs",
          "line": 117,
          "doc": "",
          "span": 98
        },
        {
          "name": "test_issue110_sniper_scope_reticle",
          "line": 215,
          "doc": "",
          "span": 43
        },
        {
          "name": "test_issue145_scope_is_aligned",
          "line": 258,
          "doc": "The lines of the original scope picture cross in column 127 and row 129 of 256. They must meet in the middle of the screen.",
          "span": 51
        },
        {
          "name": "test_issue81_hl1_weapon_bucket_ui",
          "line": 309,
          "doc": "",
          "span": 45
        },
        {
          "name": "test_issue62_pre_hev_suit_hud_gate",
          "line": 354,
          "doc": "",
          "span": 22
        },
        {
          "name": "test_v0111_authentic_hud_and_modern_settings",
          "line": 376,
          "doc": "",
          "span": 158
        },
        {
          "name": "test_v0114_pr4_voice_spectator_rtv_sprays_and_qol",
          "line": 534,
          "doc": "",
          "span": 211
        },
        {
          "name": "run_hud_vgui_tests",
          "line": 745,
          "doc": "",
          "span": 10
        }
      ],
      "deps": [
        "engine/audio",
        "engine/formats",
        "engine/rhi",
        "engine/runtime",
        "engine/ui"
      ]
    },
    {
      "path": "tests/test_join_server.cpp",
      "module": "tests",
      "lines": 301,
      "ext": ".cpp",
      "symbol_count": 11,
      "symbols": [
        {
          "name": "Player",
          "line": 21,
          "doc": "",
          "span": 12
        },
        {
          "name": "~Player",
          "line": 33,
          "doc": "",
          "span": 5
        },
        {
          "name": "frame",
          "line": 38,
          "doc": "",
          "span": 8
        },
        {
          "name": "run_until",
          "line": 46,
          "doc": "",
          "span": 8
        },
        {
          "name": "test_join_without_a_map",
          "line": 54,
          "doc": "",
          "span": 76
        },
        {
          "name": "test_no_answer",
          "line": 130,
          "doc": "",
          "span": 22
        },
        {
          "name": "test_clock_with_many_frames",
          "line": 152,
          "doc": "A menu can draw thousands of frames per second. The clock of the network must not run faster because of it.",
          "span": 12
        },
        {
          "name": "test_internet_tab",
          "line": 164,
          "doc": "The Internet tab: without a list, with an empty list, and with a server in the list",
          "span": 46
        },
        {
          "name": "test_join_through_relay",
          "line": 210,
          "doc": "An internet server behind a relay. The guest can only reach it with the relay, and joins with the room code.",
          "span": 44
        },
        {
          "name": "test_menu_while_joining",
          "line": 254,
          "doc": "",
          "span": 38
        },
        {
          "name": "run_join_server_tests",
          "line": 292,
          "doc": "",
          "span": 10
        }
      ],
      "deps": [
        "engine/net"
      ]
    },
    {
      "path": "tests/test_jump_pads.cpp",
      "module": "tests",
      "lines": 141,
      "ext": ".cpp",
      "symbol_count": 9,
      "symbols": [
        {
          "name": "height_of_push",
          "line": 16,
          "doc": "How high a player gets who stands in a zone of 164 units with this upward push",
          "span": 17
        },
        {
          "name": "test_push_is_an_acceleration",
          "line": 33,
          "doc": "",
          "span": 9
        },
        {
          "name": "test_belt_and_leaving_it",
          "line": 42,
          "doc": "",
          "span": 17
        },
        {
          "name": "test_gravity_stays_until_the_next_zone",
          "line": 59,
          "doc": "",
          "span": 15
        },
        {
          "name": "test_pad_on_a_server",
          "line": 74,
          "doc": "",
          "span": 16
        },
        {
          "name": "test_teleport_on_a_server",
          "line": 90,
          "doc": "",
          "span": 10
        },
        {
          "name": "test_long_jump_on_a_server",
          "line": 100,
          "doc": "",
          "span": 18
        },
        {
          "name": "test_long_jump_in_a_save",
          "line": 118,
          "doc": "",
          "span": 15
        },
        {
          "name": "run_jump_pad_tests",
          "line": 133,
          "doc": "",
          "span": 9
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_main.cpp",
      "module": "tests",
      "lines": 96,
      "ext": ".cpp",
      "symbol_count": 1,
      "symbols": [
        {
          "name": "main",
          "line": 8,
          "doc": "",
          "span": 89
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_map_decals.cpp",
      "module": "tests",
      "lines": 114,
      "ext": ".cpp",
      "symbol_count": 4,
      "symbols": [
        {
          "name": "two_walls",
          "line": 14,
          "doc": "Two walls that face +X, 100 units apart, each 128 wide and 128 high. The second one belongs to brush *1.",
          "span": 24
        },
        {
          "name": "add_decal",
          "line": 38,
          "doc": "",
          "span": 10
        },
        {
          "name": "shape_of",
          "line": 48,
          "doc": "",
          "span": 23
        },
        {
          "name": "run_map_decal_tests",
          "line": 71,
          "doc": "",
          "span": 44
        }
      ],
      "deps": [
        "engine/formats",
        "engine/world"
      ]
    },
    {
      "path": "tests/test_multiplayer_ui.cpp",
      "module": "tests",
      "lines": 1304,
      "ext": ".cpp",
      "symbol_count": 9,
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
          "span": 210
        },
        {
          "name": "test_v0817_bots_objectives_and_voice",
          "line": 829,
          "doc": "",
          "span": 245
        },
        {
          "name": "test_v0818_gameplay_fixes",
          "line": 1074,
          "doc": "",
          "span": 142
        },
        {
          "name": "test_v0819_audit_fixes",
          "line": 1216,
          "doc": "",
          "span": 76
        },
        {
          "name": "run_multiplayer_ui_tests",
          "line": 1292,
          "doc": "",
          "span": 13
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_multiplayer_ui_regressions.cpp",
      "module": "tests",
      "lines": 1271,
      "ext": ".cpp",
      "symbol_count": 12,
      "symbols": [
        {
          "name": "test_v0820_bots_and_graphics",
          "line": 4,
          "doc": "",
          "span": 93
        },
        {
          "name": "test_v093_cs16_multiplayer_browser_and_friends",
          "line": 97,
          "doc": "",
          "span": 150
        },
        {
          "name": "test_v094_bugfix_regressions",
          "line": 247,
          "doc": "",
          "span": 76
        },
        {
          "name": "test_v095_launcher_physics_and_hl1_fixes",
          "line": 323,
          "doc": "",
          "span": 118
        },
        {
          "name": "test_v096_font_atlas_and_bug_report",
          "line": 441,
          "doc": "",
          "span": 33
        },
        {
          "name": "test_v0961_gameplay_hotfix",
          "line": 474,
          "doc": "",
          "span": 111
        },
        {
          "name": "test_v0962_multiplayer_hotfix",
          "line": 585,
          "doc": "",
          "span": 100
        },
        {
          "name": "test_v0963_physics_and_map_hotfix",
          "line": 685,
          "doc": "",
          "span": 122
        },
        {
          "name": "test_v097_multiplayer_and_cs_overhaul",
          "line": 807,
          "doc": "",
          "span": 104
        },
        {
          "name": "test_v0971_deathmatch_multiplayer_and_spectator_hotfix",
          "line": 911,
          "doc": "",
          "span": 155
        },
        {
          "name": "test_v0114_authoritative_mp_relay_and_fastdl",
          "line": 1066,
          "doc": "",
          "span": 193
        },
        {
          "name": "run_multiplayer_ui_regression_tests",
          "line": 1259,
          "doc": "",
          "span": 13
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_net_hardening.cpp",
      "module": "tests",
      "lines": 188,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "relay_msg",
          "line": 14,
          "doc": "",
          "span": 7
        },
        {
          "name": "heartbeat",
          "line": 21,
          "doc": "",
          "span": 7
        },
        {
          "name": "forward",
          "line": 28,
          "doc": "",
          "span": 9
        },
        {
          "name": "test_relay_server_rules",
          "line": 37,
          "doc": "",
          "span": 2
        },
        {
          "name": "relay",
          "line": 39,
          "doc": "",
          "span": 51
        },
        {
          "name": "test_relay_envelopes_only_from_configured_relay",
          "line": 90,
          "doc": "",
          "span": 39
        },
        {
          "name": "test_join_attempts_are_rate_limited",
          "line": 129,
          "doc": "",
          "span": 55
        },
        {
          "name": "run_net_hardening_tests",
          "line": 184,
          "doc": "",
          "span": 5
        }
      ],
      "deps": [
        "engine/net"
      ]
    },
    {
      "path": "tests/test_npc_animation.cpp",
      "module": "tests",
      "lines": 189,
      "ext": ".cpp",
      "symbol_count": 11,
      "symbols": [
        {
          "name": "model_with",
          "line": 18,
          "doc": "",
          "span": 16
        },
        {
          "name": "npc_of",
          "line": 34,
          "doc": "",
          "span": 9
        },
        {
          "name": "plays",
          "line": 43,
          "doc": "The name of the animation after some time",
          "span": 5
        },
        {
          "name": "plays",
          "line": 48,
          "doc": "",
          "span": 6
        },
        {
          "name": "test_animation_by_mark",
          "line": 54,
          "doc": "In the order of the original models, where the first name that fits is often the wrong one.",
          "span": 41
        },
        {
          "name": "test_death",
          "line": 95,
          "doc": "",
          "span": 14
        },
        {
          "name": "test_turret",
          "line": 109,
          "doc": "",
          "span": 16
        },
        {
          "name": "test_pace",
          "line": 125,
          "doc": "",
          "span": 19
        },
        {
          "name": "test_pace_of_a_loaded_model",
          "line": 144,
          "doc": "The same through the whole engine, which reads the pace from the file of the model.",
          "span": 16
        },
        {
          "name": "test_body_and_seat",
          "line": 160,
          "doc": "27 bodies of the campaign hung in the air, and the scientists in the control room stood there on nothing.",
          "span": 22
        },
        {
          "name": "run_npc_animation_tests",
          "line": 182,
          "doc": "",
          "span": 8
        }
      ],
      "deps": [
        "engine/runtime"
      ]
    },
    {
      "path": "tests/test_npc_brain.cpp",
      "module": "tests",
      "lines": 181,
      "ext": ".cpp",
      "symbol_count": 10,
      "symbols": [
        {
          "name": "notices_after",
          "line": 21,
          "doc": "",
          "span": 11
        },
        {
          "name": "test_eyes",
          "line": 32,
          "doc": "",
          "span": 11
        },
        {
          "name": "test_callouts",
          "line": 43,
          "doc": "One sees the player, and calls it out. The other one looks away, and hears it a moment later.",
          "span": 20
        },
        {
          "name": "test_dodging",
          "line": 63,
          "doc": "The lightning of a slave needs a moment. Who stays gets hit, and who is gone by then does not.",
          "span": 39
        },
        {
          "name": "test_strafing",
          "line": 102,
          "doc": "He steps to the side while he shoots, and does not stand there like a tree.",
          "span": 15
        },
        {
          "name": "test_guard",
          "line": 117,
          "doc": "A guard shoots real bullets at a monster now, and none of them hurts the player.",
          "span": 17
        },
        {
          "name": "test_aim_while_moving",
          "line": 134,
          "doc": "He knows his own steps, so he also hits a close monster while he strafes.",
          "span": 14
        },
        {
          "name": "sees",
          "line": 148,
          "doc": "",
          "span": 7
        },
        {
          "name": "test_cover",
          "line": 155,
          "doc": "A badly hurt soldier goes behind one of the two pillars of the doorway.",
          "span": 18
        },
        {
          "name": "run_npc_brain_tests",
          "line": 173,
          "doc": "",
          "span": 9
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_original_movement.cpp",
      "module": "tests",
      "lines": 287,
      "ext": ".cpp",
      "symbol_count": 12,
      "symbols": [
        {
          "name": "ground",
          "line": 19,
          "doc": "A world that is only ground: solid below a plane through the origin that falls towards +x with this angle.",
          "span": 36
        },
        {
          "name": "box",
          "line": 55,
          "doc": "",
          "span": 14
        },
        {
          "name": "forward",
          "line": 69,
          "doc": "",
          "span": 8
        },
        {
          "name": "run",
          "line": 77,
          "doc": "",
          "span": 6
        },
        {
          "name": "test_crouch_walking",
          "line": 83,
          "doc": "",
          "span": 21
        },
        {
          "name": "test_leaning_on_a_wall",
          "line": 104,
          "doc": "c0a0d: a player leans on the front wall of the moving tram, and the wall touches them by a rounding error in every tick.",
          "span": 13
        },
        {
          "name": "test_edges_and_ramps",
          "line": 117,
          "doc": "",
          "span": 50
        },
        {
          "name": "test_swimming",
          "line": 167,
          "doc": "",
          "span": 31
        },
        {
          "name": "test_climbing_out_of_water",
          "line": 198,
          "doc": "",
          "span": 21
        },
        {
          "name": "test_ladders",
          "line": 219,
          "doc": "",
          "span": 30
        },
        {
          "name": "test_direction_at_the_start",
          "line": 249,
          "doc": "Angles on a map turn from east over north: 0 is +x, 90 is +y.",
          "span": 30
        },
        {
          "name": "run_original_movement_tests",
          "line": 279,
          "doc": "",
          "span": 9
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_other_players.cpp",
      "module": "tests",
      "lines": 151,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "see",
          "line": 11,
          "doc": "",
          "span": 9
        },
        {
          "name": "look_at",
          "line": 20,
          "doc": "The view of a player who looks from one place to another",
          "span": 6
        },
        {
          "name": "test_direction_of_the_model",
          "line": 26,
          "doc": "",
          "span": 20
        },
        {
          "name": "fire",
          "line": 46,
          "doc": "",
          "span": 8
        },
        {
          "name": "test_shots_of_others",
          "line": 54,
          "doc": "",
          "span": 49
        },
        {
          "name": "test_blood",
          "line": 103,
          "doc": "",
          "span": 30
        },
        {
          "name": "test_bots_of_the_host_are_there_once",
          "line": 133,
          "doc": "",
          "span": 13
        },
        {
          "name": "run_other_player_tests",
          "line": 146,
          "doc": "",
          "span": 6
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_qa_session.cpp",
      "module": "tests",
      "lines": 646,
      "ext": ".cpp",
      "symbol_count": 15,
      "symbols": [
        {
          "name": "expect",
          "line": 24,
          "doc": "",
          "span": 6
        },
        {
          "name": "test_config",
          "line": 30,
          "doc": "",
          "span": 9
        },
        {
          "name": "set_action",
          "line": 39,
          "doc": "",
          "span": 9
        },
        {
          "name": "play",
          "line": 48,
          "doc": "Plays a fixed varied input and returns everything the trainer would have seen.",
          "span": 29
        },
        {
          "name": "ride",
          "line": 77,
          "doc": "",
          "span": 24
        },
        {
          "name": "test_ride_watch",
          "line": 101,
          "doc": "",
          "span": 58
        },
        {
          "name": "CrateScene",
          "line": 159,
          "doc": "",
          "span": 12
        },
        {
          "name": "run",
          "line": 171,
          "doc": "Per tick, the crate moves by `crate_x` and the player by `player_x`.",
          "span": 13
        },
        {
          "name": "test_brush_watch",
          "line": 184,
          "doc": "",
          "span": 99
        },
        {
          "name": "MoverScene",
          "line": 283,
          "doc": "",
          "span": 19
        },
        {
          "name": "step",
          "line": 302,
          "doc": "",
          "span": 3
        },
        {
          "name": "wait",
          "line": 305,
          "doc": "",
          "span": 5
        },
        {
          "name": "turn",
          "line": 310,
          "doc": "Per step, the wheel turns by `wheel` and the bridge by `bridge`.",
          "span": 10
        },
        {
          "name": "test_mover_watch",
          "line": 320,
          "doc": "",
          "span": 93
        },
        {
          "name": "main",
          "line": 413,
          "doc": "",
          "span": 234
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "tests/test_renderer_lighting.cpp",
      "module": "tests",
      "lines": 521,
      "ext": ".cpp",
      "symbol_count": 5,
      "symbols": [
        {
          "name": "build_batch4_lighting_bsp30",
          "line": 9,
          "doc": "a translucent brush submodel (*1) with rendermode/renderfx/rendercolor, switchable light style 32, and env_fog.",
          "span": 214
        },
        {
          "name": "test_v0104_rhi_fx_uniforms_renderfx_and_decal_atlas",
          "line": 223,
          "doc": "",
          "span": 92
        },
        {
          "name": "test_v0104_sprite_orientations_and_studio_chrome_uvs",
          "line": 315,
          "doc": "",
          "span": 68
        },
        {
          "name": "test_v0104_switchable_64_lightstyles_env_fog_and_engine_fx",
          "line": 383,
          "doc": "",
          "span": 134
        },
        {
          "name": "run_renderer_lighting_tests",
          "line": 517,
          "doc": "",
          "span": 5
        }
      ],
      "deps": [
        "engine/rhi"
      ]
    },
    {
      "path": "tests/test_rt_foundation.cpp",
      "module": "tests",
      "lines": 1034,
      "ext": ".cpp",
      "symbol_count": 10,
      "symbols": [
        {
          "name": "test_rt_denoiser_mutual_exclusion_and_upscaler_contracts",
          "line": 16,
          "doc": "",
          "span": 146
        },
        {
          "name": "test_rt_canary_shaders_and_engine_cvars",
          "line": 162,
          "doc": "",
          "span": 63
        },
        {
          "name": "test_rt_pr2_scene_lights_materials_and_motion",
          "line": 225,
          "doc": "",
          "span": 169
        },
        {
          "name": "test_rt_pr3_4_5_options_ui_and_hardware_pipeline",
          "line": 394,
          "doc": "",
          "span": 188
        },
        {
          "name": "build_minimal_tga_24",
          "line": 582,
          "doc": "",
          "span": 18
        },
        {
          "name": "build_synthetic_zip",
          "line": 600,
          "doc": "",
          "span": 62
        },
        {
          "name": "test_zip_vfs_and_hd_texture_pack_overrides",
          "line": 662,
          "doc": "",
          "span": 185
        },
        {
          "name": "test_rt_blas_partition_and_emissive_stability",
          "line": 847,
          "doc": "",
          "span": 133
        },
        {
          "name": "test_android_tbdr_rt_scaling_and_embedded_shaders",
          "line": 980,
          "doc": "",
          "span": 46
        },
        {
          "name": "run_rt_foundation_tests",
          "line": 1026,
          "doc": "",
          "span": 9
        }
      ],
      "deps": [
        "engine/formats",
        "engine/rhi",
        "engine/ui"
      ]
    },
    {
      "path": "tests/test_saved_games.cpp",
      "module": "tests",
      "lines": 132,
      "ext": ".cpp",
      "symbol_count": 9,
      "symbols": [
        {
          "name": "all_kinds",
          "line": 17,
          "doc": "One of everything that a trigger can switch, fire or take away",
          "span": 19
        },
        {
          "name": "World",
          "line": 36,
          "doc": "",
          "span": 10
        },
        {
          "name": "state_of",
          "line": 46,
          "doc": "",
          "span": 7
        },
        {
          "name": "difference",
          "line": 53,
          "doc": "The first line that is not the same",
          "span": 11
        },
        {
          "name": "is_drawn",
          "line": 64,
          "doc": "",
          "span": 8
        },
        {
          "name": "test_everything_goes_back",
          "line": 72,
          "doc": "",
          "span": 27
        },
        {
          "name": "test_crate_is_full_again",
          "line": 99,
          "doc": "",
          "span": 16
        },
        {
          "name": "test_old_saves",
          "line": 115,
          "doc": "",
          "span": 13
        },
        {
          "name": "run_saved_game_tests",
          "line": 128,
          "doc": "",
          "span": 5
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_soldiers.cpp",
      "module": "tests",
      "lines": 188,
      "ext": ".cpp",
      "symbol_count": 7,
      "symbols": [
        {
          "name": "test_senses",
          "line": 22,
          "doc": "Nobody sneaks up on a guard from the front, but from behind it works.",
          "span": 23
        },
        {
          "name": "test_shooting",
          "line": 45,
          "doc": "",
          "span": 43
        },
        {
          "name": "test_squad",
          "line": 88,
          "doc": "",
          "span": 25
        },
        {
          "name": "test_grenades",
          "line": 113,
          "doc": "",
          "span": 26
        },
        {
          "name": "test_sides",
          "line": 139,
          "doc": "Aliens and soldiers hate each other, and whoever is hit goes after the one who did it.",
          "span": 21
        },
        {
          "name": "test_dropped_weapons",
          "line": 160,
          "doc": "",
          "span": 21
        },
        {
          "name": "run_soldier_tests",
          "line": 181,
          "doc": "",
          "span": 8
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_tram_ride.cpp",
      "module": "tests",
      "lines": 366,
      "ext": ".cpp",
      "symbol_count": 21,
      "symbols": [
        {
          "name": "text",
          "line": 15,
          "doc": "",
          "span": 60
        },
        {
          "name": "place",
          "line": 75,
          "doc": "Where the player is, as seen from the tram.",
          "span": 6
        },
        {
          "name": "block",
          "line": 81,
          "doc": "A block of 48 x 48 x 48 units with its lowest corner at `at`. It rides along if it is near the tram.",
          "span": 4
        },
        {
          "name": "jump_key",
          "line": 85,
          "doc": "",
          "span": 7
        },
        {
          "name": "jump_once",
          "line": 92,
          "doc": "One press of the jump key for one frame, then 1.2 seconds. Returns how far the player got away from their place meanwhile.",
          "span": 16
        },
        {
          "name": "test_jump_keeps_the_place",
          "line": 108,
          "doc": "",
          "span": 17
        },
        {
          "name": "test_held_jump_key_does_not_push",
          "line": 125,
          "doc": "",
          "span": 8
        },
        {
          "name": "test_getting_off",
          "line": 133,
          "doc": "",
          "span": 21
        },
        {
          "name": "test_beam_above_the_track",
          "line": 154,
          "doc": "",
          "span": 10
        },
        {
          "name": "test_wall_holds_a_rider_back",
          "line": 164,
          "doc": "c2a3: the train carried its rider through solid walls.",
          "span": 11
        },
        {
          "name": "test_jump_off_a_conveyor",
          "line": 175,
          "doc": "",
          "span": 23
        },
        {
          "name": "add",
          "line": 198,
          "doc": "",
          "span": 11
        },
        {
          "name": "box",
          "line": 209,
          "doc": "",
          "span": 7
        },
        {
          "name": "tram",
          "line": 216,
          "doc": "",
          "span": 6
        },
        {
          "name": "run",
          "line": 222,
          "doc": "",
          "span": 9
        },
        {
          "name": "test_tram_waits_and_starts_again",
          "line": 231,
          "doc": "c0a0c: the tram switches itself off at a track point and waits until the forklifts have passed.",
          "span": 16
        },
        {
          "name": "test_track_elevator_takes_the_tram",
          "line": 247,
          "doc": "c0a0b and c0a0d: the end of the track calls the elevator under the tram, which turns it towards the lower track.",
          "span": 26
        },
        {
          "name": "test_tram_at_the_end_of_its_track",
          "line": 273,
          "doc": "c0a0e: when the map is loaded directly, the tram starts at the last point of its track, with nothing ahead of it.",
          "span": 13
        },
        {
          "name": "test_door_of_the_tram_is_turned",
          "line": 286,
          "doc": "c0a0e: the door of the tram is a train of its own, and the map turns it.",
          "span": 21
        },
        {
          "name": "test_tram_stays_on_track_after_level_change",
          "line": 307,
          "doc": "c0a0a: the tram arrives far away from the track point where it starts when the map is loaded directly.",
          "span": 47
        },
        {
          "name": "run_tram_ride_tests",
          "line": 354,
          "doc": "",
          "span": 13
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_vehicles_and_gunplay.cpp",
      "module": "tests",
      "lines": 879,
      "ext": ".cpp",
      "symbol_count": 6,
      "symbols": [
        {
          "name": "test_v0104_sv_physics_and_3axis_push",
          "line": 6,
          "doc": "",
          "span": 146
        },
        {
          "name": "test_v0104_pmove_duck_fuser2_fall_materials_and_hazards",
          "line": 152,
          "doc": "",
          "span": 159
        },
        {
          "name": "test_v0104_npc_studio_hitgroups_vehicles_and_turrets",
          "line": 311,
          "doc": "",
          "span": 251
        },
        {
          "name": "test_v0104_cs_gunplay_wallbang_backstab_nvg_and_round_reset",
          "line": 562,
          "doc": "",
          "span": 309
        },
        {
          "name": "run_physics_vehicle_tests",
          "line": 871,
          "doc": "",
          "span": 6
        },
        {
          "name": "run_cs_gunplay_tests",
          "line": 877,
          "doc": "",
          "span": 3
        }
      ],
      "deps": [
        "engine/physics"
      ]
    },
    {
      "path": "tests/test_water_and_belts.cpp",
      "module": "tests",
      "lines": 109,
      "ext": ".cpp",
      "symbol_count": 6,
      "symbols": [
        {
          "name": "water",
          "line": 12,
          "doc": "",
          "span": 11
        },
        {
          "name": "test_moving_water",
          "line": 23,
          "doc": "",
          "span": 33
        },
        {
          "name": "test_swimmer",
          "line": 56,
          "doc": "The pool of the test chamber (240 x 360 x 44) around the player",
          "span": 9
        },
        {
          "name": "test_belts",
          "line": 65,
          "doc": "",
          "span": 19
        },
        {
          "name": "test_makers",
          "line": 84,
          "doc": "",
          "span": 20
        },
        {
          "name": "run_water_and_belt_tests",
          "line": 104,
          "doc": "",
          "span": 6
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_weapon_anim.cpp",
      "module": "tests",
      "lines": 358,
      "ext": ".cpp",
      "symbol_count": 11,
      "symbols": [
        {
          "name": "make_rig",
          "line": 20,
          "doc": "Synthetic rig: 1-second sequences at 30 fps with the names used by the original viewmodels",
          "span": 13
        },
        {
          "name": "pick",
          "line": 33,
          "doc": "",
          "span": 5
        },
        {
          "name": "action",
          "line": 38,
          "doc": "",
          "span": 10
        },
        {
          "name": "test_sequence_selection",
          "line": 48,
          "doc": "",
          "span": 58
        },
        {
          "name": "test_animator_finishes_one_shots",
          "line": 106,
          "doc": "",
          "span": 23
        },
        {
          "name": "test_cs_arsenal",
          "line": 129,
          "doc": "",
          "span": 93
        },
        {
          "name": "test_hl1_arsenal",
          "line": 222,
          "doc": "",
          "span": 66
        },
        {
          "name": "test_player_poses",
          "line": 288,
          "doc": "",
          "span": 19
        },
        {
          "name": "test_tripmine_world_model",
          "line": 307,
          "doc": "",
          "span": 30
        },
        {
          "name": "test_sound_variants",
          "line": 337,
          "doc": "",
          "span": 13
        },
        {
          "name": "run_weapon_anim_tests",
          "line": 350,
          "doc": "",
          "span": 9
        }
      ],
      "deps": [
        "engine/world"
      ]
    },
    {
      "path": "tests/test_weapon_spread.cpp",
      "module": "tests",
      "lines": 206,
      "ext": ".cpp",
      "symbol_count": 10,
      "symbols": [
        {
          "name": "Shooter",
          "line": 26,
          "doc": "",
          "span": 9
        },
        {
          "name": "wait",
          "line": 35,
          "doc": "",
          "span": 3
        },
        {
          "name": "press_alt",
          "line": 38,
          "doc": "",
          "span": 16
        },
        {
          "name": "test_first_shots",
          "line": 54,
          "doc": "",
          "span": 33
        },
        {
          "name": "test_scopes",
          "line": 87,
          "doc": "",
          "span": 34
        },
        {
          "name": "test_sprays_and_pauses",
          "line": 121,
          "doc": "",
          "span": 25
        },
        {
          "name": "test_silencer_and_burst",
          "line": 146,
          "doc": "",
          "span": 13
        },
        {
          "name": "test_other_mods_and_half_life",
          "line": 159,
          "doc": "",
          "span": 19
        },
        {
          "name": "test_bullets_go_near_the_middle",
          "line": 178,
          "doc": "",
          "span": 21
        },
        {
          "name": "run_weapon_spread_tests",
          "line": 199,
          "doc": "",
          "span": 8
        }
      ],
      "deps": [
        "engine/world"
      ]
    },
    {
      "path": "tests/test_world_physics.cpp",
      "module": "tests",
      "lines": 1238,
      "ext": ".cpp",
      "symbol_count": 13,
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
          "span": 46
        },
        {
          "name": "test_impact_sparks_and_bullet_decals",
          "line": 196,
          "doc": "",
          "span": 31
        },
        {
          "name": "test_interactive_world_water_and_ladders",
          "line": 227,
          "doc": "",
          "span": 51
        },
        {
          "name": "test_goldsrc_compat_bridges_and_2d_hud",
          "line": 278,
          "doc": "",
          "span": 54
        },
        {
          "name": "test_weapons_damage_pickups_and_breakables",
          "line": 332,
          "doc": "",
          "span": 85
        },
        {
          "name": "test_v070_hardening_regressions",
          "line": 417,
          "doc": "",
          "span": 188
        },
        {
          "name": "test_starter_menu_and_valve_folder_launcher",
          "line": 605,
          "doc": "",
          "span": 47
        },
        {
          "name": "test_ent_dump_and_trigger_logic",
          "line": 652,
          "doc": "",
          "span": 48
        },
        {
          "name": "test_v083_tram_yaw_npcs_and_saveload",
          "line": 700,
          "doc": "",
          "span": 102
        },
        {
          "name": "test_v084_fences_plats_tram_wheels_and_npc_use",
          "line": 802,
          "doc": "",
          "span": 437
        }
      ],
      "deps": []
    },
    {
      "path": "tests/test_world_physics_campaign.cpp",
      "module": "tests",
      "lines": 1113,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "test_v089_hl1_weapons_and_tram_transitions",
          "line": 4,
          "doc": "",
          "span": 107
        },
        {
          "name": "test_v0810_audit_hardening",
          "line": 111,
          "doc": "",
          "span": 101
        },
        {
          "name": "test_v0811_hazard_course_entities",
          "line": 212,
          "doc": "",
          "span": 91
        },
        {
          "name": "test_v0812_campaign_and_hazard_course_fixes",
          "line": 303,
          "doc": "",
          "span": 107
        },
        {
          "name": "test_v0103_hazard_course_weapons_changelevel_crates",
          "line": 410,
          "doc": "",
          "span": 131
        },
        {
          "name": "test_v0103_hazard_course_bridge_lights_range",
          "line": 541,
          "doc": "",
          "span": 399
        },
        {
          "name": "test_v01101_track3_shift_pushables_elevator_button",
          "line": 940,
          "doc": "",
          "span": 165
        },
        {
          "name": "run_world_physics_campaign_tests",
          "line": 1105,
          "doc": "",
          "span": 9
        }
      ],
      "deps": []
    },
    {
      "path": "tests/two_players.hpp",
      "module": "tests",
      "lines": 115,
      "ext": ".hpp",
      "symbol_count": 9,
      "symbols": [
        {
          "name": "chamber_with",
          "line": 18,
          "doc": "The test chamber with other texts in its list of entities. `changes`: what to replace, and with what.",
          "span": 31
        },
        {
          "name": "Player",
          "line": 49,
          "doc": "",
          "span": 13
        },
        {
          "name": "~Player",
          "line": 62,
          "doc": "",
          "span": 5
        },
        {
          "name": "load",
          "line": 67,
          "doc": "",
          "span": 12
        },
        {
          "name": "Game",
          "line": 79,
          "doc": "",
          "span": 12
        },
        {
          "name": "run",
          "line": 91,
          "doc": "",
          "span": 8
        },
        {
          "name": "run",
          "line": 99,
          "doc": "",
          "span": 3
        },
        {
          "name": "is_guest_alive",
          "line": 102,
          "doc": "",
          "span": 5
        },
        {
          "name": "seen_at",
          "line": 107,
          "doc": "Where a player is for the server, as it told the other one",
          "span": 9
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
      "lines": 86,
      "ext": ".cpp",
      "symbol_count": 4,
      "symbols": [
        {
          "name": "handle_signal",
          "line": 23,
          "doc": "",
          "span": 4
        },
        {
          "name": "now_sec",
          "line": 27,
          "doc": "",
          "span": 8
        },
        {
          "name": "main",
          "line": 35,
          "doc": "",
          "span": 32
        },
        {
          "name": "relay",
          "line": 67,
          "doc": "",
          "span": 20
        }
      ],
      "deps": [
        "engine/net"
      ]
    },
    {
      "path": "tools/qa_worker/brush_watch.hpp",
      "module": "tools",
      "lines": 167,
      "ext": ".hpp",
      "symbol_count": 7,
      "symbols": [
        {
          "name": "reset",
          "line": 41,
          "doc": "",
          "span": 8
        },
        {
          "name": "tick",
          "line": 49,
          "doc": "",
          "span": 43
        },
        {
          "name": "once",
          "line": 92,
          "doc": "",
          "span": 6
        },
        {
          "name": "check_broken",
          "line": 98,
          "doc": "",
          "span": 9
        },
        {
          "name": "check_hits",
          "line": 107,
          "doc": "",
          "span": 11
        },
        {
          "name": "check_crate",
          "line": 118,
          "doc": "",
          "span": 38
        },
        {
          "name": "looks_at",
          "line": 156,
          "doc": "",
          "span": 12
        }
      ],
      "deps": [
        "engine/world"
      ]
    },
    {
      "path": "tools/qa_worker/main.cpp",
      "module": "tools",
      "lines": 220,
      "ext": ".cpp",
      "symbol_count": 8,
      "symbols": [
        {
          "name": "is_safe_name",
          "line": 40,
          "doc": "Map, mod and segment names become parts of paths.",
          "span": 8
        },
        {
          "name": "SharedSlot",
          "line": 48,
          "doc": "",
          "span": 15
        },
        {
          "name": "~SharedSlot",
          "line": 63,
          "doc": "",
          "span": 23
        },
        {
          "name": "ParentWatch",
          "line": 86,
          "doc": "",
          "span": 5
        },
        {
          "name": "~ParentWatch",
          "line": 91,
          "doc": "",
          "span": 8
        },
        {
          "name": "alive",
          "line": 99,
          "doc": "",
          "span": 16
        },
        {
          "name": "fail",
          "line": 115,
          "doc": "",
          "span": 7
        },
        {
          "name": "main",
          "line": 122,
          "doc": "",
          "span": 99
        }
      ],
      "deps": [
        "engine/core"
      ]
    },
    {
      "path": "tools/qa_worker/mover_watch.hpp",
      "module": "tools",
      "lines": 187,
      "ext": ".hpp",
      "symbol_count": 11,
      "symbols": [
        {
          "name": "reset",
          "line": 30,
          "doc": "",
          "span": 12
        },
        {
          "name": "tick",
          "line": 42,
          "doc": "",
          "span": 51
        },
        {
          "name": "once",
          "line": 93,
          "doc": "",
          "span": 6
        },
        {
          "name": "far",
          "line": 99,
          "doc": "",
          "span": 5
        },
        {
          "name": "moved",
          "line": 104,
          "doc": "A door that is held by a player turns around, which is an answer too.",
          "span": 4
        },
        {
          "name": "check_stop",
          "line": 108,
          "doc": "",
          "span": 8
        },
        {
          "name": "check_press",
          "line": 116,
          "doc": "",
          "span": 14
        },
        {
          "name": "check_wheel",
          "line": 130,
          "doc": "",
          "span": 12
        },
        {
          "name": "check_answers",
          "line": 142,
          "doc": "",
          "span": 11
        },
        {
          "name": "find_riders",
          "line": 153,
          "doc": "Buttons inside a lift when the map starts",
          "span": 14
        },
        {
          "name": "check_riders",
          "line": 167,
          "doc": "",
          "span": 21
        }
      ],
      "deps": [
        "engine/world"
      ]
    },
    {
      "path": "tools/qa_worker/qa_session.cpp",
      "module": "tools",
      "lines": 462,
      "ext": ".cpp",
      "symbol_count": 21,
      "symbols": [
        {
          "name": "finite",
          "line": 41,
          "doc": "",
          "span": 4
        },
        {
          "name": "finite_or_zero",
          "line": 45,
          "doc": "",
          "span": 4
        },
        {
          "name": "crc32",
          "line": 49,
          "doc": "",
          "span": 15
        },
        {
          "name": "cell_hash",
          "line": 64,
          "doc": "",
          "span": 12
        },
        {
          "name": "QaSession::~QaSession",
          "line": 76,
          "doc": "",
          "span": 4
        },
        {
          "name": "QaSession::reset",
          "line": 80,
          "doc": "",
          "span": 27
        },
        {
          "name": "QaSession::place",
          "line": 107,
          "doc": "",
          "span": 21
        },
        {
          "name": "QaSession::ignore_initial_state",
          "line": 128,
          "doc": "",
          "span": 7
        },
        {
          "name": "QaSession::track_interactions",
          "line": 135,
          "doc": "",
          "span": 9
        },
        {
          "name": "QaSession::track_map_change",
          "line": 144,
          "doc": "",
          "span": 9
        },
        {
          "name": "QaSession::platform_under_player",
          "line": 153,
          "doc": "",
          "span": 8
        },
        {
          "name": "QaSession::platform_carry",
          "line": 161,
          "doc": "",
          "span": 11
        },
        {
          "name": "pressed_direction",
          "line": 172,
          "doc": "The direction the player presses, with a length of up to one.",
          "span": 7
        },
        {
          "name": "QaSession::track_ride",
          "line": 179,
          "doc": "",
          "span": 45
        },
        {
          "name": "QaSession::has_room",
          "line": 224,
          "doc": "",
          "span": 21
        },
        {
          "name": "std::none_of",
          "line": 245,
          "doc": "",
          "span": 6
        },
        {
          "name": "QaSession::track_brushes",
          "line": 251,
          "doc": "",
          "span": 42
        },
        {
          "name": "QaSession::track_movers",
          "line": 293,
          "doc": "",
          "span": 10
        },
        {
          "name": "QaSession::step",
          "line": 303,
          "doc": "",
          "span": 51
        },
        {
          "name": "QaSession::observe",
          "line": 354,
          "doc": "",
          "span": 74
        },
        {
          "name": "QaSession::cast_rays",
          "line": 428,
          "doc": "",
          "span": 35
        }
      ],
      "deps": []
    },
    {
      "path": "tools/qa_worker/qa_session.hpp",
      "module": "tools",
      "lines": 83,
      "ext": ".hpp",
      "symbol_count": 0,
      "symbols": [],
      "deps": [
        "engine/runtime"
      ]
    },
    {
      "path": "tools/qa_worker/qa_shm_abi.h",
      "module": "tools",
      "lines": 180,
      "ext": ".h",
      "symbol_count": 0,
      "symbols": [],
      "deps": []
    },
    {
      "path": "tools/qa_worker/ride_watch.hpp",
      "module": "tools",
      "lines": 130,
      "ext": ".hpp",
      "symbol_count": 4,
      "symbols": [
        {
          "name": "ride",
          "line": 33,
          "doc": "",
          "span": 23
        },
        {
          "name": "jump",
          "line": 56,
          "doc": "and `wish` the direction they press, with a length of up to one.",
          "span": 19
        },
        {
          "name": "fly",
          "line": 75,
          "doc": "speed that the platform had, and later they may have steered anywhere or met a wall.",
          "span": 27
        },
        {
          "name": "mean_speed",
          "line": 102,
          "doc": "Mean speed over half a window, starting `skip` ticks after the oldest one.",
          "span": 29
        }
      ],
      "deps": [
        "engine/core"
      ]
    }
  ],
  "traces": [
    {
      "id": "v01101-bots-hud-hazard",
      "title": "1:1 Bot PlayerMove Physics, VGUI2 Graphics API Switcher, Original HL1 Crosshairs & 640hud Weapon UI, Vanilla Shift & Hazard Course Fixes",
      "category": "Gameplay, HUD & Physics Parity (v0.11.0.1)",
      "summary": "Complete bot physics migration onto physics::PlayerMove (#77), in-game VGUI2 RHI backend switcher + config persistence (#79), authentic crosshairs.spr reticles (#80), 640hud1..7.spr 5-bucket weapon UI (#81), pre-suit HEV gate (#62), vanilla HL1 Always-Run + cl_hl1_shift_mode & sv_allow_sprint (#82), func_pushable +use pulling/sweep (#63), and t0a0d elevator button fixes (#64).",
      "steps": [
        {
          "file": "engine/world/src/cs_match_bot_physics.cpp",
          "symbol": "CsMatchSystem::step_bot_player_move",
          "role": "Steps CS 1.6 and HL1 DM bots directly through physics::PlayerMove for 1:1 gravity, Hull-1/Hull-3 crouch transitions, 18u step-up, ladders, and water."
        },
        {
          "file": "engine/ui/src/vgui_options_menus.cpp",
          "symbol": "draw_options_dialog",
          "role": "Exposes GRAPHICS API (RHI) (Auto/DX12/Vulkan/Metal) in OPTIONS -> VIDEO and SHIFT KEY MODE (cl_hl1_shift_mode 0/1/2) in OPTIONS -> MOUSE."
        },
        {
          "file": "engine/ui/src/hud_hl1_weapons.cpp",
          "symbol": "draw_hl1_original_weapon_buckets",
          "role": "Renders authentic Half-Life 640hud1..7.spr 5-bucket headers, collapsed bucket0 pips, weapon/weapon_s silhouettes, additive selection frames, and reserve ammo bars."
        },
        {
          "file": "engine/ui/src/hud_goldsrc.cpp",
          "symbol": "GoldSrcHudAssets::load_weapon_txt_hud_sprites",
          "role": "Parses sprites/weapon_*.txt and sprites/hud.txt crosshair entries (crosshairs.spr) and suppresses reticles on melee/throwables/empty hands."
        },
        {
          "file": "engine/world/src/world_sim_pushables.cpp",
          "symbol": "WorldSimulation::resolve_player_pushable_separation",
          "role": "Implements CPushable::Use (+use crate pulling within 64u) and swept solid AABB hull separation against static BSP, dynamic brushes, and the player."
        },
        {
          "file": "engine/world/src/world_sim_triggers.cpp",
          "symbol": "WorldSimulation::interact_use",
          "role": "Prioritizes aimed buttons over passive/hologram monster_generic guides, adds inflated look-ray AABB intersection for recessed buttons, and carries parented elevator buttons."
        }
      ]
    },
    {
      "id": "v0105-bot-pip-ballistics-physics-net",
      "title": "Live PiP Bot Camera, Posed OBB Hitboxes, Puppeteer, Shot-Time Ballistics, Bot Physics & Net Bot Replication",
      "category": "Smart Bots & Debugger (v0.10.5)",
      "summary": "Multi-backend corner PiP bot sub-viewport (Vulkan/DX12/Metal), 1st-person self-culling + local player 3D model, posed per-bone StudioMDL OBB hitboxes, Bot Puppeteer, shot-time wallbang ballistics, water/hazard/platform physics, CS 1.6 C4/hostage/shield fixes, HL1 DM projectiles/chargers/siren, and NetServer/NetClient BotSnapshot replication.",
      "steps": [
        {
          "file": "engine/runtime/src/engine_bot_debug.cpp",
          "symbol": "Engine::register_bot_debug_commands",
          "role": "Registers bot_pip (0/1/2), bot_pose_freeze, bot_debug_hitboxes, bot_tp/bot_bring/bot_goto, and bot_cmd puppeteer actions plus 3D OBB wireframe overlays."
        },
        {
          "file": "engine/world/src/cs_match_bot_puppeteer.cpp",
          "symbol": "CsMatchSystem::execute_bot_puppeteer_action",
          "role": "Drives grounded teleportation, mid-action pose freeze, forced animations, and on-demand reload/crouch/jump/shoot/plant/defuse/throw commands."
        },
        {
          "file": "engine/world/src/cs_match_bot_ballistics.cpp",
          "symbol": "CsMatchSystem::fire_bot_ballistic_shot",
          "role": "Executes shot-time 3D raycast ballistics with CS 1.6 wallbang penetration, shotgun pellet cones, teammate/hostage body-blocking, and bullet impact decals."
        },
        {
          "file": "engine/world/src/cs_match_bot_physics.cpp",
          "symbol": "CsMatchSystem::step_bot_water_and_hazards",
          "role": "Resolves solid actor-vs-actor hull collision, water buoyancy/swimming/drowning, fall damage, trigger_hurt/lava/slime/push volumes, and func_plat carry."
        },
        {
          "file": "engine/world/src/cs_match_tactical.cpp",
          "symbol": "CsMatchSystem::can_defuse_c4",
          "role": "Enforces 96u + Hull-0 LOS + single-defuser C4 lock, human-inclusive 1v1 fake-defuse, hostage A* kNoHostage routing, per-weapon reloads, eco scavenging, and Tactical Shield."
        },
        {
          "file": "engine/world/src/hl1_dm_bot_weapons.cpp",
          "symbol": "CsMatchSystem::step_dm_projectiles",
          "role": "Simulates physical HL1 DM RPG rockets, Crossbow bolts, arcing M203 grenades, hand grenades, 3D Gauss/Egon beams, and wall-charger +use channeling."
        },
        {
          "file": "engine/net/src/server_gameplay.cpp",
          "symbol": "NetServer::broadcast_snapshots",
          "role": "Replicates live server bots via MsgType::BotSnapshot (slots >= kBotSlotBase) and resolves remote client hitscan damage against server bots."
        }
      ]
    },
    {
      "id": "v0104-spine-vfs-cvar-binds",
      "title": "GoldSrc VFS Search Chain, Flagged CVars, Cbuf/wait & Live Keybinds",
      "category": "Engine Spine (v0.10.4)",
      "summary": "Authentic GoldSrc directory/.pak priority mounting, FCVAR_* flags with numeric bounds, frame-queued Cbuf execution with wait, and live bind/+action hold routing.",
      "steps": [
        {
          "file": "engine/core/src/vfs.cpp",
          "symbol": "Vfs::mount_goldsrc_search_chain",
          "role": "Mounts <mod>_downloads, <mod>_addon, <mod>_hd, <mod>, fallback mod (valve), and platform loose + pak0..pakN archives in priority order."
        },
        {
          "file": "engine/core/src/cvar.cpp",
          "symbol": "Console::register_cvar_bounded",
          "role": "Registers CVars with FCVAR_ARCHIVE/SERVER/CHEAT/PROTECTED flags, numeric min/max clamping, and Cbuf command queueing."
        },
        {
          "file": "engine/runtime/src/engine_commands.cpp",
          "symbol": "Engine::register_default_cvars_and_commands",
          "role": "Wires GoldSrc console commands, exec, alias, wait, map switching, and config persistence."
        },
        {
          "file": "engine/runtime/src/engine_keybinds.cpp",
          "symbol": "Engine::handle_key_event",
          "role": "Routes physical key & mouse wheel events through live bind tables, +/- hold actions, and config.cfg serialization."
        }
      ]
    },
    {
      "id": "v0104-studio-bsp-formats",
      "title": "Studio MDL v10 Hitboxes/Controllers, BSP30 64-Lightstyles & Aux Formats",
      "category": "Formats & Assets (v0.10.4)",
      "summary": "Per-bone Studio OBB hitboxes, bone controllers/attachments/bodygroups, 4-layer dynamic BSP30 lightmaps + R_LightPoint, WAD3 QPIC/FONT, and materials.txt/titles.txt/skill.cfg.",
      "steps": [
        {
          "file": "engine/formats/src/mdl10.cpp",
          "symbol": "parse_mdl10",
          "role": "Parses StudioMDL v10 headers, bones, hitboxes (mstudiobbox_t), bone controllers, attachments, bodyparts, and skin families."
        },
        {
          "file": "engine/formats/src/mdl10_anim.cpp",
          "symbol": "raycast_mdl10_hitboxes_goldsrc",
          "role": "Evaluates skeletal poses with controller deltas and intersects rays against per-bone OBB hitboxes with GoldSrc hitgroup multipliers."
        },
        {
          "file": "engine/formats/src/bsp30_lighting.cpp",
          "symbol": "sample_bsp30_light_point_goldsrc",
          "role": "Restages 4-layer 0..63 animated lightstyle blocks and samples recursive R_LightPoint ambient + direct world lighting."
        },
        {
          "file": "engine/formats/src/wad3.cpp",
          "symbol": "decode_goldsrc_qpic",
          "role": "Decodes WAD3 MIPTEX (0x43), QPIC HUD icons (0x42), bitmap qfont_t fonts (0x46), and index-alpha decals.wad lumps."
        },
        {
          "file": "engine/formats/src/goldsrc_aux.cpp",
          "symbol": "MaterialSurfaceMap::load_materials_txt",
          "role": "Parses sound/materials.txt texture-to-surface mappings alongside titles.txt HUD messages and skill.cfg difficulty tables."
        }
      ]
    },
    {
      "id": "v0104-physics-gunplay-vehicles",
      "title": "sv_physics, CS 1.6 FireBullets3 Gunplay & Controllable Vehicles/Turrets",
      "category": "Physics & Combat (v0.10.4)",
      "summary": "GoldSrc entity movetypes & 3-axis brush push/carry, 7-hitgroup OBB raycasting, multi-wallbang FireBullets3 + 2D KickBack + backstabs, drivable func_tracktrain/func_vehicle, and mountable func_tank* turrets.",
      "steps": [
        {
          "file": "engine/physics/src/sv_physics.cpp",
          "symbol": "step_entity_physics",
          "role": "Simulates MOVETYPE_PUSH/STEP/TOSS/BOUNCE/FLY/FLYMISSILE and resolves 3-axis mover push/carry with blocked reversal."
        },
        {
          "file": "engine/physics/src/player_move.cpp",
          "symbol": "PlayerMove::step",
          "role": "Implements 0.4s duck-hull spline transitions, jump stamina, PM_CheckFalling (>580 ups), drowning, and trace_texture footsteps."
        },
        {
          "file": "engine/world/src/world_sim_vehicles.cpp",
          "symbol": "WorldSimulation::step_vehicles_and_turrets",
          "role": "Drives player-controlled func_tracktrain / func_vehicle throttle gears (-1..4) & steering and func_tank* gun/laser/rocket/mortar turrets."
        },
        {
          "file": "engine/world/src/mod_weapons.cpp",
          "symbol": "ModArsenal::step",
          "role": "Applies 2D CS 1.6 KickBack recoil, directional punchangle decay, pin-pull grenade hold, and tactical shield states."
        },
        {
          "file": "engine/runtime/src/engine_ballistics.cpp",
          "symbol": "Engine::execute_player_weapon_and_turret_fire",
          "role": "Executes 7-hitgroup Studio OBB raycasting, 3.0x knife backstabs, and multi-surface FireBullets3 wallbang penetration."
        }
      ]
    },
    {
      "id": "v0104-dynamic-lighting-fx",
      "title": "Dynamic Point/Entity Lighting, RenderFX, Surface-Lit Decals & sRGB Parity",
      "category": "Graphics & FX (v0.10.4)",
      "summary": "16 GPU dynamic dlight_t sources, live 64-style lightmap restaging, R_LightPoint MDL ambient shading, 6 rendermodes + renderfx, 5 sprite orientations, lightmap-tinted decals, fog, and cl_righthand 0.",
      "steps": [
        {
          "file": "engine/runtime/src/engine_lighting_fx.cpp",
          "symbol": "Engine::populate_frame_lighting_and_fx",
          "role": "Populates dynamic dlights, projected flashlight, env_fog, gamma/brightness, V_CalcRoll, underwater warp, and NVG post-FX."
        },
        {
          "file": "engine/runtime/src/engine_lighting_fx.cpp",
          "symbol": "Engine::update_world_sprites_and_lightmaps",
          "role": "Restages dirty 64-style BSP30 lightmaps, orients 5 GoldSrc 3D sprite types, and builds camera-facing TE_BEAM* ribbons."
        },
        {
          "file": "engine/runtime/src/engine_lighting_fx.cpp",
          "symbol": "Engine::spawn_surface_decal",
          "role": "Projects depth-biased impact/scorch decals tinted by R_LightPoint surface ambient RGB and capped by r_decals."
        },
        {
          "file": "shaders/world/bsp_world.frag",
          "symbol": "main",
          "role": "Evaluates overbright lightmaps, 16 dynamic point/spot lights, rendermode/renderfx modulation, exponential/linear fog, and gamma."
        }
      ]
    },
    {
      "id": "v0104-audio-dsp-vgui2-menus",
      "title": "CHAN_* Audio DSP, ADPCM/MP3 Music Bus, VGUI2 Options/MOTD/Radio & Console UX",
      "category": "Audio & VGUI2 (v0.10.4)",
      "summary": "Entity-tracked CHAN_* channels & SND_* flags, 29-preset room_type Schroeder-Moorer reverb + underwater LPF, MS/IMA ADPCM & MP3 music bus, rich VOX sentences, VGUI2 4-tab Options/MOTD/Class/Radio menus, and console scrollback/autocomplete.",
      "steps": [
        {
          "file": "engine/audio/src/audio_engine.cpp",
          "symbol": "AudioEngine::play",
          "role": "Manages entity+channel voice replacement, SND_STOP/SND_CHANGE_VOL/SND_CHANGE_PITCH, dedicated MP3Volume bus, and CoreAudio/WinMM/ALSA/AAudio output."
        },
        {
          "file": "engine/audio/src/audio_dsp.cpp",
          "symbol": "RoomReverbDsp::process_stereo",
          "role": "Applies 29 GoldSrc room_type (0..28) stereo comb/allpass reverb presets and 2-pole underwater low-pass muffling."
        },
        {
          "file": "engine/audio/src/mp3_decode.cpp",
          "symbol": "decode_mp3",
          "role": "Decodes MPEG-1/2/2.5 Layer I/II/III soundtracks (with ID3v2/ID3v1 stripping) via native OS codecs and clean-room fallback."
        },
        {
          "file": "engine/ui/src/vgui_options_menus.cpp",
          "symbol": "draw_options_dialog",
          "role": "Renders and hit-tests the 4-tab VGUI2 Options dialog, scrollable MOTD briefing window, CS Class selector, and Z/X/C Radio menus."
        },
        {
          "file": "engine/runtime/src/engine_vgui_menus.cpp",
          "symbol": "Engine::register_batch5_cvars_and_commands",
          "role": "Wires rich sentences.txt VOX modifiers, hud_fastswitch 0 bucket preview, mp3/cd/speak/motd/radio1..3, console scrollback, and map/exec Tab-completion."
        }
      ]
    },
    {
      "id": "smart-bots-ai",
      "title": "Smart Bots Core (gsr_ai) \u2014 Perception, NavGraph & Utility AI",
      "category": "AI & Bots",
      "summary": "Shared human-like bot architecture for CS 1.6 and HL1 Deathmatch with sensory memory, A* nav graphs, lead aiming, squad coordination, and personality profiles.",
      "steps": [
        {
          "file": "engine/ai/src/perception.cpp",
          "symbol": "PerceptionSystem::update_vision",
          "role": "Tracks visual LOS threats, smoke attenuation, heard footsteps/gunfire, and decaying threat memory."
        },
        {
          "file": "engine/ai/src/nav_graph.cpp",
          "symbol": "NavGraph::build_from_bsp",
          "role": "Samples indoor/outdoor BSP floors, walkable glass, vents, ladders, doors, and jump/crouch links into a tactical waypoint graph."
        },
        {
          "file": "engine/ai/src/nav_graph_query.cpp",
          "symbol": "NavGraph::find_path",
          "role": "Solves hazard- and danger-weighted A* paths with edge flags for crouch, jump, ladder, door, and breakable traversal."
        },
        {
          "file": "engine/ai/src/utility_ai.cpp",
          "symbol": "UtilityBrain::evaluate",
          "role": "Scores competing combat, objective, scavenging, and retreat actions via response curves and personality weights."
        },
        {
          "file": "engine/ai/src/human_motor.cpp",
          "symbol": "HumanMotor::step_aim",
          "role": "Drives smooth spring-damped aim, projectile lead prediction, counter-strafing, and stuck watchdogs."
        },
        {
          "file": "engine/ai/src/squad_blackboard.cpp",
          "symbol": "SquadBlackboard::report_threat",
          "role": "Coordinates team threat sharing, slot reservations, trade-frags, cleared sectors, and DM anti-leader coalitions."
        },
        {
          "file": "engine/runtime/src/engine_ai_studio.cpp",
          "symbol": "Engine::export_ai_studio_snapshot",
          "role": "Streams live bot utility scores, nav paths, confidence, and free/follow camera controls to the AI Debug Studio."
        }
      ]
    },
    {
      "id": "cs16-bots-round",
      "title": "CS 1.6 Match Loop, Tactical Bot Combat & Locomotion",
      "category": "Gameplay & AI",
      "summary": "Modular Counter-Strike 1.6 & HL1 DM bot simulation split across perception/utility decisions, hitscan/projectile combat, and A* obstacle-steering locomotion.",
      "steps": [
        {
          "file": "engine/ai/src/cs_tactical_adapter.cpp",
          "symbol": "evaluate_cs_fire_discipline",
          "role": "Computes CS 1.6 bot buy plans, bomb site rotations, defuse priorities, and tap/burst/spray fire discipline."
        },
        {
          "file": "engine/world/src/cs_match_bots.cpp",
          "symbol": "CsMatchSystem::step_bots",
          "role": "Steps per-bot perception, squad blackboard sync, scavenging, satchel traps, and weapon firing."
        },
        {
          "file": "engine/world/src/cs_match_bot_locomotion.cpp",
          "symbol": "CsMatchSystem::step_bot_locomotion",
          "role": "Executes A* waypoint traversal, proactive Hull-3 vent crouching, ladder climbing, 4-ray obstacle steering, and unstuck recovery."
        },
        {
          "file": "engine/world/src/cs_match_bot_combat.cpp",
          "symbol": "CsMatchSystem::raycast_hit_bot_or_hostage",
          "role": "Performs hitscan ray vs bot/hostage hitboxes, damage/armor application, gear drops, and kill-feed emission."
        },
        {
          "file": "engine/world/src/mod_weapons_cstrike.cpp",
          "symbol": "build_cstrike_weapon_catalog",
          "role": "Registers CS 1.6 pistols, shotguns, SMGs, rifles, snipers, machine gun, buy prices, recoil, and armor penetration."
        },
        {
          "file": "engine/runtime/src/engine_combat.cpp",
          "symbol": "Engine::apply_cs_match_events",
          "role": "Turns bot gunfire, hits, kills, C4 beeps, and round events into 3D audio, killfeed entries, and HUD updates."
        }
      ]
    },
    {
      "id": "hl1-weapons-hud",
      "title": "HL1 11-Weapon Arsenal & 5-Bucket GoldSrc HUD",
      "category": "Gameplay & UI",
      "summary": "Full Half-Life 1 weapon progression across 5 HUD buckets (Melee, Sidearms, Rifles, Heavy/Energy, Explosives) with primary and ALT-fire modes.",
      "steps": [
        {
          "file": "engine/world/include/gsr/world/weapons.hpp",
          "symbol": "WeaponId",
          "role": "Defines all HL1 weapons (Crowbar, 9mm Handgun/AR, .357, Shotgun, Crossbow, RPG, Tau, Gluon, Frag, Satchel, Tripmine, Snark)."
        },
        {
          "file": "engine/world/src/weapons.cpp",
          "symbol": "WeaponArsenal::select_slot",
          "role": "Implements fire rates, spread, reload timings, 5-bucket slot ordering, Tau charge, and ALT-fire behaviors."
        },
        {
          "file": "engine/ui/src/hud_goldsrc.cpp",
          "symbol": "HudRenderer::draw_goldsrc_hud",
          "role": "Renders the authentic GoldSrc 5-bucket weapon selection bar, ammo counters, crosshair, radar, and damage indicators."
        },
        {
          "file": "engine/runtime/src/engine_frame.cpp",
          "symbol": "Engine::step_player",
          "role": "Processes 100 Hz player movement, weapon switching, primary/ALT fire commands, and interaction rays."
        },
        {
          "file": "engine/runtime/src/engine_render.cpp",
          "symbol": "Engine::render_frame",
          "role": "Builds PVS-culled world slices, viewmodel poses, HUD batches, and submits the frame to the active RHI device."
        }
      ]
    },
    {
      "id": "mp-movement",
      "title": "Multiplayer Movement & High-FPS 100 Hz Physics",
      "category": "Multiplayer",
      "summary": "How keyboard/mouse input becomes 100 Hz fixed-step UserCmds, moves the player on the server, and reconciles smoothly on the client at 60\u2013360+ FPS.",
      "steps": [
        {
          "file": "platform/desktop/platform_win32.cpp",
          "symbol": "run_win32_windowed",
          "role": "Captures raw mouse deltas and keyboard scan codes, routing gameplay binds into MoveCommand."
        },
        {
          "file": "engine/physics/src/player_move.cpp",
          "symbol": "PlayerMove::step",
          "role": "Runs 100 Hz (10 ms) fixed-step local prediction with GoldSrc friction, air-accel, and swept BSP collision."
        },
        {
          "file": "engine/net/src/client.cpp",
          "symbol": "NetClient::send_user_cmd",
          "role": "Encodes UserCmd into UDP packet, stores it in pred_ring_ for replay, and transmits."
        },
        {
          "file": "engine/net/src/server.cpp",
          "symbol": "NetServer::start",
          "role": "Validates burst cap, steps authoritative ClientSlot::move, records lag-comp history, and broadcasts snapshots."
        },
        {
          "file": "engine/net/src/server_gameplay.cpp",
          "symbol": "NetServer::resolve_hitscan",
          "role": "Resolves lag-compensated authoritative server hitscan/projectile combat, round rules, and score broadcasts."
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
      "title": "CS 1.6 & HL1 Dynamic StudioMDL Entity Rendering",
      "category": "Graphics & Multiplayer",
      "summary": "How remote players, bots, hostages, NPCs, dropped weapons, and 3D projectiles are posed and batched for GPU rendering.",
      "steps": [
        {
          "file": "engine/net/src/client.cpp",
          "symbol": "NetClient::sample_remote_players",
          "role": "Interpolates remote player origin, yaw, crouch, team, and model_name from the snapshot ring."
        },
        {
          "file": "engine/runtime/src/engine_remote_models.cpp",
          "symbol": "Engine::resolve_remote_player_model_candidates",
          "role": "Picks CS 1.6 CT/T models (urban/gsg9/sas/gign or terror/leet/arctic/guerilla) in cstrike, or cl_model in HL1 DM."
        },
        {
          "file": "engine/runtime/src/engine_remote_models.cpp",
          "symbol": "Engine::get_or_load_world_mdl",
          "role": "Loads and caches MDL10 geometry, upper/lower skeletal sequences, hitboxes, and embedded/external textures."
        },
        {
          "file": "engine/runtime/src/engine_remote_models.cpp",
          "symbol": "Engine::rebuild_dynamic_entity_texture_atlas",
          "role": "Uploads all cached player/bot/NPC/weapon skins into the active RHI backend once when dirty."
        },
        {
          "file": "engine/runtime/src/engine_remote_models.cpp",
          "symbol": "Engine::update_remote_player_meshes",
          "role": "Evaluates layered upper/lower skeletal poses and submits batched dynamic entity vertices to Vulkan / DX12 / Metal."
        }
      ]
    },
    {
      "id": "hl1-world-triggers",
      "title": "HL1 World Entities, Brush Movers, Triggers & State Persistence",
      "category": "Gameplay",
      "summary": "How BSP point and brush entities load, animate, trigger multi_manager chains, and serialize across save/load and multiplayer.",
      "steps": [
        {
          "file": "engine/formats/src/bsp30_parse.cpp",
          "symbol": "parse_entity_lump",
          "role": "Tokenizes the BSP entity lump key-value blocks and validates GoldSrc v30 lump headers."
        },
        {
          "file": "engine/formats/src/bsp30.cpp",
          "symbol": "build_bsp30_world",
          "role": "Builds batched world & submodel meshes, WAD3 textures, +0/+a/-0/scroll animations, and lightmap atlases."
        },
        {
          "file": "engine/world/src/world_sim_load.cpp",
          "symbol": "WorldSimulation::load_from_world",
          "role": "Loads point entities, relays, multi_managers, scripted sequences, ambient emitters, pickups, and HL1 NPCs."
        },
        {
          "file": "engine/world/src/world_sim_load_brushes.cpp",
          "symbol": "WorldSimulation::load_brush_entity_from_world",
          "role": "Configures brush entities (*N submodels): doors, rotators, buttons, platforms, trains, chargers, breakables, and triggers."
        },
        {
          "file": "engine/world/src/world_simulation.cpp",
          "symbol": "WorldSimulation::step",
          "role": "Advances moving brush solids, NPCs, touch/use triggers, and pending target fires each tick."
        },
        {
          "file": "engine/world/src/world_sim_state.cpp",
          "symbol": "WorldSimulation::collect_solid_boxes",
          "role": "Serializes and restores deterministic world entity & globalstate snapshots for quick save/load and level transitions."
        }
      ]
    },
    {
      "id": "friends-launcher",
      "title": "Platform Launchers, Direct FFI, Friends & Invite Codes",
      "category": "Platform & Social",
      "summary": "How the Rust Windows Launcher, Desktop Menus, and Android Compose Hub connect to the engine, Steam libraries, and Friends relay.",
      "steps": [
        {
          "file": "engine/runtime/src/engine_ffi.cpp",
          "symbol": "gsr_ffi_launch_desktop",
          "role": "Exposes the C-ABI Direct FFI boundary verified in lockstep with Rust via tools/check_ffi_abi.py."
        },
        {
          "file": "platform/windows/launcher/src/ui.rs",
          "symbol": "spawn_engine_task",
          "role": "Standalone eframe/egui Windows hub for Steam mod discovery, RHI switching, server browser, and AI Debug Studio."
        },
        {
          "file": "platform/desktop/desktop_menu.cpp",
          "symbol": "DesktopMenuController::sync_to_engine",
          "role": "Drives the built-in dark-slate launcher/options state on Win32 and Linux X11 (mirrored by macos_menu.mm on macOS)."
        },
        {
          "file": "engine/net/src/friends.cpp",
          "symbol": "RelayFriendService",
          "role": "Persists local identity & friends list and encodes/decodes Crockford Base32 GSR-XXXX-XXXX-XXXXX invite codes."
        },
        {
          "file": "tools/gsr_relay.cpp",
          "symbol": "main",
          "role": "Zero-dependency self-hostable UDP relay for presence heartbeats, friend requests, and lobby invite routing."
        }
      ]
    },
    {
      "id": "rhi-rendering",
      "title": "Modular Multi-Backend Rendering (Vulkan / DirectX 12 / Metal)",
      "category": "Graphics",
      "summary": "How one engine frame renders identically across modularized Vulkan, DirectX 12, and Apple Metal backends with strict symbol isolation.",
      "steps": [
        {
          "file": "engine/rhi/include/gsr/rhi/rhi_device.hpp",
          "symbol": "create_device",
          "role": "Backend-agnostic RHI Device contract for BSP worlds, lightmap slices, dynamic StudioMDLs, sprites, decals, and HUD batches."
        },
        {
          "file": "engine/rhi/src/rhi_factory.cpp",
          "symbol": "create_device",
          "role": "Selects DirectX 12, Vulkan, Metal, or Null based on r_backend and compiled platform capabilities."
        },
        {
          "file": "engine/rhi/src/vulkan/vk_pipelines.cpp",
          "symbol": "VulkanDevice::create_graphics_pipelines",
          "role": "Builds Early-Z opaque, { alpha-cutout, translucent, additive, skybox, sprite, and 2D HUD SPIR-V pipelines (<=128B push constants)."
        },
        {
          "file": "engine/rhi/src/vulkan/vk_frame_record.cpp",
          "symbol": "VulkanDevice::record_frame_commands",
          "role": "Records dynamic vertex/lightmap uploads and TBDR-friendly render pass draw calls on Linux, Android, and Windows."
        },
        {
          "file": "engine/rhi/src/dx12/dx12_frame_record.cpp",
          "symbol": "Dx12Device::render_demo_frame",
          "role": "Executes DirectX 12 command lists with partitioned SRV/sampler heaps, flip-model tearing, and motion-vector targets."
        },
        {
          "file": "engine/rhi/src/metal/metal_frame_record.mm",
          "symbol": "MetalDevice::render_demo_frame",
          "role": "Encodes Apple Silicon Metal render passes with memoryless tile depth and CAMetalLayer triple buffering."
        }
      ]
    }
  ],
  "releases": [
    {
      "tag": "v0.11.7",
      "date": "2027-01-01",
      "title": "v0.11.7: Soldiers Who Think",
      "prev_tag": "v0.11.6",
      "summary": "93 files changed, 3785 insertions(+), 541 deletions(-)",
      "commits": [
        "d796d69 chore(release): v0.11.7, Soldiers Who Think (#208)",
        "7e9f019 fix(campaign): a loaded game is the game that was saved (#207)",
        "782c973 A new round of Counter-Strike starts clean, for everybody (#206)",
        "8596e67 feat(campaign): the characters think with the AI of the deathmatch bots (#205)",
        "2aa91a6 fix(campaign): water that rises and falls, belts that turn around, and snarks in their nests (#203)",
        "53429ba fix(bots): callouts arrive, rivals keep quiet, and hiding works (#204)",
        "5648469 feat(campaign): soldiers that think, move and work as a squad (#202)"
      ],
      "touched_files": [
        {
          "file": "AGENTS.md",
          "changes": "12 +--"
        },
        {
          "file": "CHANGELOG.md",
          "changes": "70 +++++++++++++"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "15 ++-"
        },
        {
          "file": "CONTRIBUTING.md",
          "changes": "8 +-"
        },
        {
          "file": "README.md",
          "changes": "26 ++---"
        },
        {
          "file": "SECURITY.md",
          "changes": "4 +-"
        },
        {
          "file": "docs/ARCHITECTURE.md",
          "changes": "4 +-"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "8 +-"
        },
        {
          "file": "docs/README.md",
          "changes": "4 +-"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "4 +-"
        },
        {
          "file": "docs/operations/PLAYTEST_CHECKLIST.md",
          "changes": "9 +-"
        },
        {
          "file": "docs/operations/RELEASE_PLAYBOOK.md",
          "changes": "6 +-"
        },
        {
          "file": "docs/specs/BOT_AI_DESIGN.md",
          "changes": "6 +-"
        },
        {
          "file": "docs/specs/MULTIPLAYER_AND_RELAY.md",
          "changes": "1 +"
        },
        {
          "file": "engine/ai/include/gsr/ai/human_motor.hpp",
          "changes": "5 +-"
        },
        {
          "file": "engine/ai/include/gsr/ai/perception.hpp",
          "changes": "2 +"
        },
        {
          "file": "engine/ai/include/gsr/ai/squad_blackboard.hpp",
          "changes": "5 +"
        },
        {
          "file": "engine/ai/include/gsr/ai/world_view.hpp",
          "changes": "3 +-"
        },
        {
          "file": "engine/ai/src/human_motor.cpp",
          "changes": "4 +"
        },
        {
          "file": "engine/ai/src/perception.cpp",
          "changes": "14 ++-"
        },
        {
          "file": "engine/ai/src/squad_blackboard.cpp",
          "changes": "18 +++-"
        },
        {
          "file": "engine/net/include/gsr/net/server.hpp",
          "changes": "4 +"
        },
        {
          "file": "engine/net/src/server_cs_rules.cpp",
          "changes": "18 ++++"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "38 +++++--"
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "changes": "24 ++++-"
        }
      ]
    },
    {
      "tag": "v0.11.6",
      "date": "2027-01-01",
      "title": "v0.11.6: Characters That Look Right",
      "prev_tag": "v0.11.5.2",
      "summary": "39 files changed, 1050 insertions(+), 466 deletions(-)",
      "commits": [
        "48119b1 chore(release): v0.11.6, Characters That Look Right (#201)",
        "226860f feat(world): characters play the right animations, sit on their chairs and walk at their own pace (#200)",
        "c795809 fix(world): the lift of On A Rail goes up and down, and only who walks into a crate pushes it (#199)"
      ],
      "touched_files": [
        {
          "file": "CHANGELOG.md",
          "changes": "55 ++++++++++++++++++"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "4 +-"
        },
        {
          "file": "README.md",
          "changes": "24 ++++----"
        },
        {
          "file": "SECURITY.md",
          "changes": "4 +-"
        },
        {
          "file": "docs/ARCHITECTURE.md",
          "changes": "4 +-"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "4 +-"
        },
        {
          "file": "docs/README.md",
          "changes": "2 +-"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "2 +-"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "9 ++-"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/npc_animation.hpp",
          "changes": "30 ++++++++++"
        },
        {
          "file": "engine/runtime/src/engine_ffi.cpp",
          "changes": "2 +-"
        },
        {
          "file": "engine/runtime/src/engine_frame.cpp",
          "changes": "6 ++"
        },
        {
          "file": "engine/runtime/src/engine_world_assets.cpp",
          "changes": "46 +++++----------"
        },
        {
          "file": "engine/runtime/src/engine_world_load.cpp",
          "changes": "3 +"
        },
        {
          "file": "engine/runtime/src/npc_animation.cpp",
          "changes": "210 ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++"
        },
        {
          "file": "engine/world/include/gsr/world/npc_types.hpp",
          "changes": "3 +"
        },
        {
          "file": "engine/world/include/gsr/world/world_events.hpp",
          "changes": "316 +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++"
        },
        {
          "file": "engine/world/include/gsr/world/world_simulation.hpp",
          "changes": "302 ++--------------------------------------------------------------------------------------------"
        },
        {
          "file": "engine/world/src/world_sim_internal.hpp",
          "changes": "4 ++"
        },
        {
          "file": "engine/world/src/world_sim_load.cpp",
          "changes": "21 ++++++-"
        },
        {
          "file": "engine/world/src/world_sim_load_brushes.cpp",
          "changes": "1 +"
        },
        {
          "file": "engine/world/src/world_sim_monsters.cpp",
          "changes": "10 ++--"
        },
        {
          "file": "engine/world/src/world_sim_npcs.cpp",
          "changes": "9 +++"
        },
        {
          "file": "engine/world/src/world_sim_pushables.cpp",
          "changes": "33 +++++------"
        },
        {
          "file": "engine/world/src/world_sim_scripts.cpp",
          "changes": "4 +-"
        }
      ]
    },
    {
      "tag": "v0.11.5.2",
      "date": "2027-01-01",
      "title": "v0.11.5.2: Playing Together Hotfix",
      "prev_tag": "v0.11.5.1",
      "summary": "68 files changed, 1452 insertions(+), 284 deletions(-)",
      "commits": [
        "85537d6 chore(release): v0.11.5.2, Playing Together Hotfix (#198)",
        "3abe955 fix(net): players see what the others do: shots, blood and where they look (#197)",
        "5c1dcbf fix(menu): start a server from the menu, open the console with ^, and no cheats for guests (#196)",
        "5db07ac fix(world): jump pads, teleports and the long jump work on servers (#195)"
      ],
      "touched_files": [
        {
          "file": "CHANGELOG.md",
          "changes": "50 ++++++++++++++++++++++++"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "9 ++++-"
        },
        {
          "file": "README.md",
          "changes": "20 +++++-----"
        },
        {
          "file": "SECURITY.md",
          "changes": "4 +-"
        },
        {
          "file": "docs/ARCHITECTURE.md",
          "changes": "4 +-"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "2 +-"
        },
        {
          "file": "docs/README.md",
          "changes": "2 +-"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "1 +"
        },
        {
          "file": "engine/core/include/gsr/core/cvar.hpp",
          "changes": "4 ++"
        },
        {
          "file": "engine/core/src/cvar.cpp",
          "changes": "14 +++++++"
        },
        {
          "file": "engine/formats/src/bsp30.cpp",
          "changes": "4 +-"
        },
        {
          "file": "engine/net/include/gsr/net/client.hpp",
          "changes": "8 +++-"
        },
        {
          "file": "engine/net/include/gsr/net/protocol.hpp",
          "changes": "3 ++"
        },
        {
          "file": "engine/net/include/gsr/net/server.hpp",
          "changes": "13 ++++++-"
        },
        {
          "file": "engine/net/src/client.cpp",
          "changes": "5 ++-"
        },
        {
          "file": "engine/net/src/server.cpp",
          "changes": "1 +"
        },
        {
          "file": "engine/net/src/server_gameplay.cpp",
          "changes": "18 ++++++++-"
        },
        {
          "file": "engine/net/src/server_internal.hpp",
          "changes": "13 +++----"
        },
        {
          "file": "engine/net/src/server_projectiles.cpp",
          "changes": "44 +++++++++++++--------"
        },
        {
          "file": "engine/physics/include/gsr/physics/player_move.hpp",
          "changes": "24 ++++++++++--"
        },
        {
          "file": "engine/physics/src/player_move.cpp",
          "changes": "24 ++++++++++--"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "36 +++++++++++++++--"
        },
        {
          "file": "engine/runtime/src/dialog_controller.cpp",
          "changes": "7 +++-"
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "changes": "13 +++++++"
        },
        {
          "file": "engine/runtime/src/engine_ballistics.cpp",
          "changes": "22 +++++++----"
        }
      ]
    },
    {
      "tag": "v0.11.5.1",
      "date": "2026-12-30",
      "title": "GoldSrc Reborn v0.11.5.1: Menu & Server List Hotfix",
      "prev_tag": "v0.11.5",
      "summary": "30 files changed, 258 insertions(+), 43 deletions(-)",
      "commits": [
        "777326d chore(release): v0.11.5.1, Menu & Server List Hotfix (#193)",
        "b3c2928 fix(ui,net): the main menu has all its buttons, and the server list says why it is empty (#192)"
      ],
      "touched_files": [
        {
          "file": "CHANGELOG.md",
          "changes": "41 +++++++++++++++++++++++++++++++++++++++++"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "2 +-"
        },
        {
          "file": "README.md",
          "changes": "21 ++++++++++-----------"
        },
        {
          "file": "SECURITY.md",
          "changes": "4 ++--"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "2 +-"
        },
        {
          "file": "docs/README.md",
          "changes": "2 +-"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "1 +"
        },
        {
          "file": "engine/formats/include/gsr/formats/vgui_resources.hpp",
          "changes": "2 ++"
        },
        {
          "file": "engine/formats/src/vgui_resources.cpp",
          "changes": "6 ++++++"
        },
        {
          "file": "engine/net/include/gsr/net/client.hpp",
          "changes": "2 ++"
        },
        {
          "file": "engine/net/include/gsr/net/server_list_store.hpp",
          "changes": "3 +++"
        },
        {
          "file": "engine/net/src/client.cpp",
          "changes": "8 ++++++--"
        },
        {
          "file": "engine/net/src/server_list_store.cpp",
          "changes": "4 ++++"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "8 +++++---"
        },
        {
          "file": "engine/runtime/src/dialog_controller.cpp",
          "changes": "43 +++++++++++++++++++++++++++++++++++++++----"
        },
        {
          "file": "engine/runtime/src/engine_ffi.cpp",
          "changes": "2 +-"
        },
        {
          "file": "engine/runtime/src/engine_frame.cpp",
          "changes": "2 +-"
        },
        {
          "file": "engine/runtime/src/engine_net_diag.cpp",
          "changes": "8 ++++++--"
        },
        {
          "file": "engine/ui/include/gsr/ui/multiplayer_dialogs.hpp",
          "changes": "1 +"
        },
        {
          "file": "engine/ui/src/multiplayer_dialogs.cpp",
          "changes": "6 +++---"
        },
        {
          "file": "platform/android/app/build.gradle.kts",
          "changes": "4 ++--"
        },
        {
          "file": "platform/desktop/desktop_common.hpp",
          "changes": "2 +-"
        },
        {
          "file": "platform/desktop/desktop_menu.cpp",
          "changes": "4 +---"
        },
        {
          "file": "platform/desktop/main.cpp",
          "changes": "2 +-"
        },
        {
          "file": "platform/desktop/main_macos.mm",
          "changes": "2 +-"
        }
      ]
    },
    {
      "tag": "v0.11.5",
      "date": "2026-12-30",
      "title": "GoldSrc Reborn v0.11.5: Monsters, Bosses & Helicopters",
      "prev_tag": "v0.11.4.5",
      "summary": "75 files changed, 6938 insertions(+), 726 deletions(-)",
      "commits": [
        "e2566bb chore(release): v0.11.5, Monsters, Bosses & Helicopters (#185)",
        "68c79ba fix: carts without a control area can be driven, sleeping turrets are no enemies, and models stand there once (#190)",
        "cc2c658 fix(world): zones have the shape that the map gives them (#191)",
        "53e8b8f fix(audio): the sounds of a map only repeat if their file says so (#189)",
        "2bc62ee fix(world): the scientists of the campaign are no hostages (#188)",
        "3a1da8c fix(world): the last station of the tram: the guard, the door and the direction (#187)",
        "64f6323 feat(world): bubbles, soda cans, portal particles and alien blood (#183)",
        "84b4152 feat(world): the Apache, the Osprey, the Ichthyosaur and the birds of Xen (#182)",
        "9f22ffe feat(world): NPCs find ways around corners and open doors (#181)",
        "ff15502 fix(world): the ending gets past its second scene, and the HEV suit stands (#184)",
        "2f0f8c2 feat(world): the Gonarch fights across its three maps (#180)",
        "5906ec8 feat(world): the monsters, bosses, scripts and companions of the campaign (#178)",
        "79a9492 docs(changelog): more detailed notes for v0.11.4.5 (#179)"
      ],
      "touched_files": [
        {
          "file": "AGENTS.md",
          "changes": "4 +-"
        },
        {
          "file": "CHANGELOG.md",
          "changes": "122 +++++++++++-"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "16 +-"
        },
        {
          "file": "README.md",
          "changes": "26 +--"
        },
        {
          "file": "SECURITY.md",
          "changes": "4 +-"
        },
        {
          "file": "docs/ARCHITECTURE.md",
          "changes": "2 +-"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "6 +-"
        },
        {
          "file": "docs/README.md",
          "changes": "4 +-"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "28 ++-"
        },
        {
          "file": "engine/audio/include/gsr/audio/audio_engine.hpp",
          "changes": "2 +"
        },
        {
          "file": "engine/audio/src/audio_engine.cpp",
          "changes": "6 +"
        },
        {
          "file": "engine/formats/include/gsr/formats/mdl10.hpp",
          "changes": "5 +"
        },
        {
          "file": "engine/formats/src/bsp30.cpp",
          "changes": "5 +-"
        },
        {
          "file": "engine/formats/src/mdl10.cpp",
          "changes": "19 ++"
        },
        {
          "file": "engine/physics/include/gsr/physics/bsp_collision.hpp",
          "changes": "2 +"
        },
        {
          "file": "engine/physics/src/bsp_collision.cpp",
          "changes": "6 +"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "20 +-"
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "changes": "48 ++++-"
        },
        {
          "file": "engine/runtime/src/engine_ballistics.cpp",
          "changes": "13 +-"
        },
        {
          "file": "engine/runtime/src/engine_combat.cpp",
          "changes": "49 +++++"
        },
        {
          "file": "engine/runtime/src/engine_combat_damage.cpp",
          "changes": "6 +-"
        },
        {
          "file": "engine/runtime/src/engine_ffi.cpp",
          "changes": "2 +-"
        },
        {
          "file": "engine/runtime/src/engine_frame.cpp",
          "changes": "35 +++-"
        },
        {
          "file": "engine/runtime/src/engine_render.cpp",
          "changes": "8 +-"
        },
        {
          "file": "engine/runtime/src/engine_rt_scene.cpp",
          "changes": "4 +-"
        }
      ]
    },
    {
      "tag": "v0.11.4.5",
      "date": "2026-12-27",
      "title": "v0.11.4.5: Lifts, Airlocks & Crates Hotfix",
      "prev_tag": "v0.11.4.4",
      "summary": "31 files changed, 273 insertions(+), 86 deletions(-)",
      "commits": [
        "449d98b chore(release): v0.11.4.5, Lifts, Airlocks & Crates Hotfix (#177)",
        "6af8774 fix(physics): a player who leans on the wall of a moving tram stays where they are (#176)",
        "4da1d8b fix(world): the use key pulls one crate (#175)",
        "e3115e3 fix(world): the airlocks of Blast Pit work on the way back (#174)",
        "bebd520 fix(world): lifts go the right way, face the right way, and turn back at the player (#173)"
      ],
      "touched_files": [
        {
          "file": "CHANGELOG.md",
          "changes": "9 +++++++++"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "2 +-"
        },
        {
          "file": "README.md",
          "changes": "22 +++++++++++-----------"
        },
        {
          "file": "SECURITY.md",
          "changes": "4 ++--"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "4 ++--"
        },
        {
          "file": "docs/README.md",
          "changes": "2 +-"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "1 +"
        },
        {
          "file": "engine/physics/src/player_move.cpp",
          "changes": "6 +++++-"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "6 +++---"
        },
        {
          "file": "engine/runtime/src/engine_ffi.cpp",
          "changes": "2 +-"
        },
        {
          "file": "engine/world/include/gsr/world/world_simulation.hpp",
          "changes": "7 +++++--"
        },
        {
          "file": "engine/world/src/world_sim_doors.cpp",
          "changes": "23 ++++++++++++-----------"
        },
        {
          "file": "engine/world/src/world_sim_load.cpp",
          "changes": "24 ++++++++++++++++++++++++"
        },
        {
          "file": "engine/world/src/world_sim_load_brushes.cpp",
          "changes": "9 ++++++---"
        },
        {
          "file": "engine/world/src/world_sim_pushables.cpp",
          "changes": "68 ++++++++++++++++++++++++++++++++++++++++----------------------------"
        },
        {
          "file": "engine/world/src/world_sim_triggers.cpp",
          "changes": "4 ++++"
        },
        {
          "file": "platform/android/app/build.gradle.kts",
          "changes": "4 ++--"
        },
        {
          "file": "platform/desktop/desktop_common.hpp",
          "changes": "2 +-"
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
          "file": "platform/windows/launcher/Cargo.lock",
          "changes": "2 +-"
        },
        {
          "file": "platform/windows/launcher/Cargo.toml",
          "changes": "2 +-"
        },
        {
          "file": "tests/test_blocked_doors.cpp",
          "changes": "23 +++++++++++++++++++++++"
        },
        {
          "file": "tests/test_campaign_movers.cpp",
          "changes": "42 ++++++++++++++++++++++++++++++++----------"
        },
        {
          "file": "tests/test_campaign_story.cpp",
          "changes": "43 +++++++++++++++++++++++++++++++++++++++++++"
        }
      ]
    },
    {
      "tag": "v0.11.4.4",
      "date": "2026-12-27",
      "title": "v0.11.4.4: Campaign Repairs & Scenery Hotfix",
      "prev_tag": "v0.11.4.3",
      "summary": "102 files changed, 5650 insertions(+), 2911 deletions(-)",
      "commits": [
        "ccb1af0 chore(release): v0.11.4.4, Campaign Repairs & Scenery Hotfix (#172)",
        "144c275 fix(render): the sides of the sky fit together (#171)",
        "648d89b feat(world): plants, cockroaches, rats, furniture and lone models (#170)",
        "89607ff feat(render): the decals of the maps (#169)",
        "a07eb24 fix(world): teleports put the player on the floor, not into it (#166)",
        "2c54a75 feat(world): titles, map music, autosaves and the end of the training (#168)",
        "9464698 fix(physics): tilting brushes keep their shape, and walls stop riders (#167)",
        "b99aedf fix(world): the HEV suit is there, elevators end, shooting targets work (#48, #49, #65) (#165)",
        "cc43d23 fix(qa): the jump check understands steering and walls (#160)",
        "e9f3a53 feat(qa): measure buttons, wheels, doors and lifts that do not do their job (#158)",
        "3d7f701 fix(world): scientists, guards and monsters walk again (#159)",
        "99872a0 fix(world): the bridge of the Hazard Course turns with its wheel (#157)",
        "080c78a chore(tools): stop new functions over 300 lines, check the architecture file list (#156)",
        "32d9cf3 fix(world): items from broken crates are visible, saved and safe (#155)",
        "a9274fd refactor(world): split step_bots() into named parts (#154)"
      ],
      "touched_files": [
        {
          "file": ".gitignore",
          "changes": "3 +"
        },
        {
          "file": "AGENTS.md",
          "changes": "3 +-"
        },
        {
          "file": "CHANGELOG.md",
          "changes": "14 +"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "35 ++-"
        },
        {
          "file": "CONTRIBUTING.md",
          "changes": "6 +-"
        },
        {
          "file": "README.md",
          "changes": "24 +-"
        },
        {
          "file": "SECURITY.md",
          "changes": "4 +-"
        },
        {
          "file": "docs/ARCHITECTURE.md",
          "changes": "8 +-"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "4 +-"
        },
        {
          "file": "docs/README.md",
          "changes": "2 +-"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "1 +"
        },
        {
          "file": "engine/formats/include/gsr/formats/bsp30.hpp",
          "changes": "10 +"
        },
        {
          "file": "engine/formats/include/gsr/formats/tga.hpp",
          "changes": "7 +"
        },
        {
          "file": "engine/formats/src/bsp30_decals.cpp",
          "changes": "171 ++++++++++"
        },
        {
          "file": "engine/formats/src/bsp30_parse.cpp",
          "changes": "12 +"
        },
        {
          "file": "engine/formats/src/rt_scene_extract.cpp",
          "changes": "2 +-"
        },
        {
          "file": "engine/formats/src/test_map_gen.cpp",
          "changes": "9 +"
        },
        {
          "file": "engine/formats/src/tga.cpp",
          "changes": "21 ++"
        },
        {
          "file": "engine/physics/include/gsr/physics/bsp_collision.hpp",
          "changes": "5 +-"
        },
        {
          "file": "engine/physics/include/gsr/physics/player_move.hpp",
          "changes": "1 +"
        },
        {
          "file": "engine/physics/src/bsp_collision.cpp",
          "changes": "112 +++----"
        },
        {
          "file": "engine/physics/src/player_move.cpp",
          "changes": "6 +-"
        },
        {
          "file": "engine/rhi/src/dx12/dx12_device_internal.hpp",
          "changes": "6 +-"
        },
        {
          "file": "engine/rhi/src/metal/metal_device_internal.hpp",
          "changes": "6 +-"
        },
        {
          "file": "engine/rhi/src/vulkan/vk_device_internal.hpp",
          "changes": "6 +-"
        }
      ]
    },
    {
      "tag": "v0.11.4.3",
      "date": "2026-12-26",
      "title": "v0.11.4.3: Campaign, Aiming & Joining Hotfix",
      "prev_tag": "v0.11.4.2",
      "summary": "105 files changed, 8805 insertions(+), 1378 deletions(-)",
      "commits": [
        "3d65d58 v0.11.4.3: Campaign, Aiming & Joining Hotfix (#150)",
        "a62c100 fix(world,ui): original weapon spread and working scopes (fixes #145) (#149)",
        "43beab5 fix(net,desktop): join a server from the main menu (fixes #146) (#148)",
        "010614f feat(desktop): record how a person plays, for goldsrc-gym (#147)",
        "5b3abea fix(physics): walk, climb and swim like the original game (#143)",
        "33b81b1 docs(readme): expand v0.11.4.2 latest update changelog (#144)",
        "1041931 fix(world): crates no longer trap the player in walls (#141)",
        "c1bf784 fix(world): the tram of the intro keeps its riders and its track (#140)",
        "9349c7c feat(qa): put the player at an exact place (#142)",
        "0648c12 feat(world): add func_breakable spawnobject, weaponbox, func_friction, and pushable mover/conveyor riding (#139)",
        "57e3f9f fix(world): add brush entity delay queue, fix shootable/stay-pushed buttons, trigger_multiple flags, and env_explosion/env_laser (#138)",
        "d9193e6 fix(world): fix func_tank spawnflags and yawrange=0, and implement func_tankcontrols (#137)",
        "48a9c15 fix(world): fix path_track disable flag, tram child rotation/offset, train Use/teleport, and trackchange rules (#136)",
        "3f4b219 fix(world): fix trigger_hurt DPS/flags, HEV suit persistence & func_rotating hurt (#135)",
        "4cad77e fix(world): fix START_OPEN door resting state and named func_plat / func_platrot (#134)"
      ],
      "touched_files": [
        {
          "file": "AGENTS.md",
          "changes": "2 +-"
        },
        {
          "file": "CHANGELOG.md",
          "changes": "22 +++-"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "21 +++-"
        },
        {
          "file": "CONTRIBUTING.md",
          "changes": "3 +-"
        },
        {
          "file": "README.md",
          "changes": "42 +++----"
        },
        {
          "file": "SECURITY.md",
          "changes": "4 +-"
        },
        {
          "file": "docs/ARCHITECTURE.md",
          "changes": "9 +-"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "36 +++---"
        },
        {
          "file": "docs/README.md",
          "changes": "2 +-"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "1 +"
        },
        {
          "file": "docs/operations/PLAYTEST_CHECKLIST.md",
          "changes": "2 +"
        },
        {
          "file": "docs/operations/RELEASE_PLAYBOOK.md",
          "changes": "2 +-"
        },
        {
          "file": "docs/specs/BOT_AI_DESIGN.md",
          "changes": "14 ++-"
        },
        {
          "file": "docs/specs/MULTIPLAYER_AND_RELAY.md",
          "changes": "6 +-"
        },
        {
          "file": "docs/specs/RAY_TRACING.md",
          "changes": "2 +-"
        },
        {
          "file": "engine/formats/include/gsr/formats/vgui_resources.hpp",
          "changes": "43 +++++++"
        },
        {
          "file": "engine/formats/src/bsp30.cpp",
          "changes": "4 +-"
        },
        {
          "file": "engine/net/include/gsr/net/client.hpp",
          "changes": "1 +"
        },
        {
          "file": "engine/net/src/client.cpp",
          "changes": "10 ++"
        },
        {
          "file": "engine/net/src/server_gameplay.cpp",
          "changes": "10 +-"
        },
        {
          "file": "engine/physics/include/gsr/physics/bsp_collision.hpp",
          "changes": "14 ++-"
        },
        {
          "file": "engine/physics/include/gsr/physics/player_move.hpp",
          "changes": "28 ++++-"
        },
        {
          "file": "engine/physics/src/bsp_collision.cpp",
          "changes": "29 ++++-"
        },
        {
          "file": "engine/physics/src/player_move.cpp",
          "changes": "258 +++++++++++++++++++++++++---------------"
        },
        {
          "file": "engine/rhi/include/gsr/rhi/rhi_types.hpp",
          "changes": "5 +"
        }
      ]
    },
    {
      "tag": "v0.11.4.2",
      "date": "2026-12-25",
      "title": "v0.11.4.2 \u2014 Gun Animation, Sound & Model Hotfix",
      "prev_tag": "v0.11.4.1",
      "summary": "56 files changed, 2925 insertions(+), 498 deletions(-)",
      "commits": [
        "6f1f31b v0.11.4.2: Gun Animation, Sound & Model Hotfix (#126)",
        "16df7c5 fix(render): give every gun its own third-person pose and tripmines their model (#125)",
        "4fcb4b9 fix(weapons): play the original viewmodel animations and sounds for every gun (#124)",
        "fdd71b4 feat: play goldsrc-gym recordings in the game window (#123)",
        "07bb9ed feat(tools): add gsr_qa_worker, a headless engine that goldsrc-gym can play (#122)",
        "d8b2cee ci: cache Windows builds, keep caches fresh and small & re-queue starved jobs (#121)"
      ],
      "touched_files": [
        {
          "file": ".github/workflows/ci-requeue.yml",
          "changes": "33 +++++++++"
        },
        {
          "file": ".github/workflows/ci.yml",
          "changes": "108 +++++++++++++++++++++++++-----"
        },
        {
          "file": "CHANGELOG.md",
          "changes": "10 +++"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "25 ++++++-"
        },
        {
          "file": "README.md",
          "changes": "23 ++++---"
        },
        {
          "file": "SECURITY.md",
          "changes": "4 +-"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "2 +-"
        },
        {
          "file": "docs/README.md",
          "changes": "2 +-"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "1 +"
        },
        {
          "file": "docs/operations/PLAYTEST_CHECKLIST.md",
          "changes": "1 +"
        },
        {
          "file": "engine/net/include/gsr/net/net_weapons.hpp",
          "changes": "2 +-"
        },
        {
          "file": "engine/net/src/server_cs_rules.cpp",
          "changes": "2 +-"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "20 +++++-"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/scripted_input.hpp",
          "changes": "91 +++++++++++++++++++++++++"
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "changes": "280 +---------------------------------------------------------------------------"
        },
        {
          "file": "engine/runtime/src/engine_audio_ui.cpp",
          "changes": "4 ++"
        },
        {
          "file": "engine/runtime/src/engine_ballistics.cpp",
          "changes": "23 +++++--"
        },
        {
          "file": "engine/runtime/src/engine_combat.cpp",
          "changes": "2 +-"
        },
        {
          "file": "engine/runtime/src/engine_ffi.cpp",
          "changes": "2 +-"
        },
        {
          "file": "engine/runtime/src/engine_net_diag.cpp",
          "changes": "14 ++--"
        },
        {
          "file": "engine/runtime/src/engine_remote_mdl_cache.cpp",
          "changes": "30 ++++++++-"
        },
        {
          "file": "engine/runtime/src/engine_remote_models.cpp",
          "changes": "7 +-"
        },
        {
          "file": "engine/runtime/src/engine_render.cpp",
          "changes": "2 +-"
        },
        {
          "file": "engine/runtime/src/engine_viewmodel.cpp",
          "changes": "290 +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++"
        },
        {
          "file": "engine/runtime/src/engine_world_load.cpp",
          "changes": "6 +-"
        }
      ]
    },
    {
      "tag": "v0.11.4.1",
      "date": "2026-12-24",
      "title": "v0.11.4.1: Sniper Scope, Dropped Guns, Relay & Map Download Hotfix",
      "prev_tag": "v0.11.4",
      "summary": "64 files changed, 1443 insertions(+), 1775 deletions(-)",
      "commits": [
        "86d6b4f chore(ci,release,docs): pause macOS until v1.0.0 (#120)",
        "d81d292 v0.11.4.1: Sniper Scope, Dropped Guns, Relay & Map Download Hotfix (fixes #109, #110, #111, #112) (#119)",
        "4290063 fix(net,runtime): download server maps in the background with a hard deadline (#118)",
        "3c26dc1 fix(net): make gsr_relay answer its own protocol & tighten relay and join checks (#117)",
        "8aa0679 refactor(desktop,ui): remove the legacy built-in launcher (#116)",
        "a5091aa test,tools: make suites independent of local game installs & close preflight gaps (#113)",
        "9788dfa fix(cs,bots): keep dropped guns in the world for the whole round (#115)",
        "7f07380 fix(rt,ui): stop crates glowing as CRT monitors & restore the CS 1.6 sniper scope (#114)"
      ],
      "touched_files": [
        {
          "file": ".github/workflows/ci.yml",
          "changes": "16 ---"
        },
        {
          "file": ".github/workflows/release.yml",
          "changes": "28 +-----"
        },
        {
          "file": "AGENTS.md",
          "changes": "7 +-"
        },
        {
          "file": "CHANGELOG.md",
          "changes": "11 +-"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "21 +++-"
        },
        {
          "file": "CONTRIBUTING.md",
          "changes": "2 +-"
        },
        {
          "file": "README.md",
          "changes": "33 +++---"
        },
        {
          "file": "SECURITY.md",
          "changes": "6 +-"
        },
        {
          "file": "docs/ARCHITECTURE.md",
          "changes": "6 +-"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "6 +-"
        },
        {
          "file": "docs/README.md",
          "changes": "4 +-"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "5 +-"
        },
        {
          "file": "docs/operations/PLAYTEST_CHECKLIST.md",
          "changes": "1 +"
        },
        {
          "file": "docs/operations/RELEASE_PLAYBOOK.md",
          "changes": "18 ++--"
        },
        {
          "file": "docs/specs/MULTIPLAYER_AND_RELAY.md",
          "changes": "8 +-"
        },
        {
          "file": "engine/formats/src/rt_scene_extract.cpp",
          "changes": "21 ++--"
        },
        {
          "file": "engine/net/include/gsr/net/client.hpp",
          "changes": "28 +++++-"
        },
        {
          "file": "engine/net/include/gsr/net/relay_server.hpp",
          "changes": "77 ++++++++++++++"
        },
        {
          "file": "engine/net/include/gsr/net/server.hpp",
          "changes": "9 +-"
        },
        {
          "file": "engine/net/src/client_transfer_relay.cpp",
          "changes": "92 +++++++++++++++--"
        },
        {
          "file": "engine/net/src/relay_server.cpp",
          "changes": "219 ++++++++++++++++++++++++++++++++++++++++"
        },
        {
          "file": "engine/net/src/server.cpp",
          "changes": "80 ++++++++-------"
        },
        {
          "file": "engine/net/src/server_gameplay.cpp",
          "changes": "2 +"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "21 ++--"
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "changes": "6 +-"
        }
      ]
    },
    {
      "tag": "v0.11.4",
      "date": "2026-12-23",
      "title": "v0.11.4 \u2014 CS 1.6 Combat & Hostage Fixes, All 14 HL1 Weapons, Authoritative Multiplayer, Stateless Room Codes & Native Desktop Voice",
      "prev_tag": "v0.11.3",
      "summary": "98 files changed, 8100 insertions(+), 4035 deletions(-)",
      "commits": [
        "d655a0a docs,release: author MULTIPLAYER_AND_RELAY.md, sync all 19 Markdown files & bump to v0.11.4 (#107)",
        "b897b29 feat(audio,net,runtime): desktop mic voice, human+bot spectator, RTV/nominate, sprays & QoL (#106)",
        "ff477c5 feat(net,runtime): authoritative CS 1.6 MP, lerped lag comp, RelayForward & FastDL (#105)",
        "ca910ed refactor(net,ui,docs): archive Friends social layer and ship stateless Room Codes (#104)",
        "f99d275 fix(combat,hostages,weapons): fix CS bot TTK (#99), hostage rescue (#100) & ship all 14 HL1 weapons (#103)",
        "2469906 Update AGENTS.md"
      ],
      "touched_files": [
        {
          "file": ".github/pull_request_template.md",
          "changes": "10 +-"
        },
        {
          "file": "AGENTS.md",
          "changes": "63 ++--"
        },
        {
          "file": "CHANGELOG.md",
          "changes": "20 +-"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "9 +-"
        },
        {
          "file": "CONTRIBUTING.md",
          "changes": "25 +-"
        },
        {
          "file": "README.md",
          "changes": "133 ++++----"
        },
        {
          "file": "SECURITY.md",
          "changes": "14 +-"
        },
        {
          "file": "docs/ARCHITECTURE.md",
          "changes": "60 ++--"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "40 +--"
        },
        {
          "file": "docs/README.md",
          "changes": "27 +-"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "23 +-"
        },
        {
          "file": "docs/archive/FRIENDS_AND_INVITES.md",
          "changes": "31 ++"
        },
        {
          "file": "docs/operations/PLAYTEST_CHECKLIST.md",
          "changes": "42 +--"
        },
        {
          "file": "docs/operations/RELEASE_PLAYBOOK.md",
          "changes": "20 +-"
        },
        {
          "file": "docs/specs/BOT_AI_DESIGN.md",
          "changes": "57 ++--"
        },
        {
          "file": "docs/specs/FRIENDS_AND_INVITES.md",
          "changes": "29 --"
        },
        {
          "file": "docs/specs/MULTIPLAYER_AND_RELAY.md",
          "changes": "97 ++++++"
        },
        {
          "file": "docs/specs/RAY_TRACING.md",
          "changes": "192 +++--------"
        },
        {
          "file": "docs/specs/SHADERS_AND_RHI.md",
          "changes": "27 +-"
        },
        {
          "file": "engine/audio/include/gsr/audio/audio_capture.hpp",
          "changes": "38 +++"
        },
        {
          "file": "engine/audio/src/audio_capture_desktop.cpp",
          "changes": "327 ++++++++++++++++++"
        },
        {
          "file": "engine/formats/include/gsr/formats/mdl10.hpp",
          "changes": "6 +-"
        },
        {
          "file": "engine/formats/src/mdl10_anim.cpp",
          "changes": "58 +++-"
        },
        {
          "file": "engine/net/include/gsr/net/client.hpp",
          "changes": "65 +++-"
        },
        {
          "file": "engine/net/include/gsr/net/friends.hpp",
          "changes": "379 --------------------"
        }
      ]
    },
    {
      "tag": "v0.11.3",
      "date": "2026-12-22",
      "title": "GoldSrc Reborn v0.11.3 \u2014 Android Mobile TBDR Vulkan Ray Tracing, Desktop Engine/VFS/MP3 Parity & Comfortable #11151B Touch UI",
      "prev_tag": "v0.11.2",
      "summary": "55 files changed, 5824 insertions(+), 1388 deletions(-)",
      "commits": [
        "7c30203 chore(release): GoldSrc Reborn v0.11.3 (Android versionCode 60) (#102)",
        "2b42024 feat(android,rhi): mobile TBDR Vulkan Ray Tracing, desktop VFS/MP3 parity, and comfortable VGUI2 touch UI (#101)"
      ],
      "touched_files": [
        {
          "file": ".github/workflows/release.yml",
          "changes": "4 +-"
        },
        {
          "file": "CHANGELOG.md",
          "changes": "14 +"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "16 +-"
        },
        {
          "file": "README.md",
          "changes": "35 +-"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "36 +-"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "16 +-"
        },
        {
          "file": "engine/audio/src/mp3_decode.cpp",
          "changes": "268 ++++++++++++"
        },
        {
          "file": "engine/rhi/src/rhi_factory.cpp",
          "changes": "35 +-"
        },
        {
          "file": "engine/rhi/src/vulkan/vk_device.cpp",
          "changes": "31 +-"
        },
        {
          "file": "engine/rhi/src/vulkan/vk_device_internal.hpp",
          "changes": "57 +++"
        },
        {
          "file": "engine/rhi/src/vulkan/vk_frame_record.cpp",
          "changes": "133 +++---"
        },
        {
          "file": "engine/rhi/src/vulkan/vk_resources.cpp",
          "changes": "1 +"
        },
        {
          "file": "engine/rhi/src/vulkan/vk_rt_accel.cpp",
          "changes": "31 +-"
        },
        {
          "file": "engine/rhi/src/vulkan/vk_rt_buffers.cpp",
          "changes": "34 +-"
        },
        {
          "file": "engine/rhi/src/vulkan/vk_rt_context.hpp",
          "changes": "6 +-"
        },
        {
          "file": "engine/rhi/src/vulkan/vk_rt_gbuffer.cpp",
          "changes": "11 +-"
        },
        {
          "file": "engine/rhi/src/vulkan/vk_rt_gbuffer_pass.cpp",
          "changes": "1307 ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++"
        },
        {
          "file": "engine/rhi/src/vulkan/vk_rt_pipelines.cpp",
          "changes": "83 ++--"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "6 +-"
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
          "file": "platform/android/app/build.gradle.kts",
          "changes": "4 +-"
        },
        {
          "file": "platform/android/app/src/main/cpp/android_bridge_helpers.hpp",
          "changes": "344 ++++++++++++++++"
        },
        {
          "file": "platform/android/app/src/main/cpp/android_main.cpp",
          "changes": "436 +++++++++++++-------"
        },
        {
          "file": "platform/android/app/src/main/java/com/goldsrcreborn/app/MainActivity.kt",
          "changes": "119 +++++-"
        }
      ]
    },
    {
      "tag": "v0.11.2",
      "date": "2026-12-21",
      "title": "v0.11.2 \u2014 CS 1.6 Blood/Shooting Feel, Round Respawn & Team Spawns, Bot Difficulty, Smart Hostage AI, Mouse VGUI2 Buy Menu & HL1 Tram/HEV Fixes",
      "prev_tag": "v0.11.1",
      "summary": "61 files changed, 4379 insertions(+), 2574 deletions(-)",
      "commits": [
        "a43a9e3 v0.11.2: CS 1.6 Blood/Hit Feel, Round Respawn/Spawns, Bot Difficulty, Smart Hostage AI, Mouse VGUI2 Buy Menu & HL1 Tram/HEV Fixes (#98)",
        "2e17f50 feat(v0.11.2): CS 1.6 Blood/Hit Feel, Round Respawn/Spawns, Bot Difficulty, Smart Hostage AI, Mouse VGUI2 Buy Menu & HL1 Tram/HEV Fixes (#97)"
      ],
      "touched_files": [
        {
          "file": ".github/workflows/release.yml",
          "changes": "4 +-"
        },
        {
          "file": "CHANGELOG.md",
          "changes": "21 +++"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "6 +-"
        },
        {
          "file": "README.md",
          "changes": "33 ++--"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "36 ++--"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "6 +-"
        },
        {
          "file": "engine/ai/src/personality.cpp",
          "changes": "104 ++++++------"
        },
        {
          "file": "engine/formats/include/gsr/formats/vgui_resources.hpp",
          "changes": "873 +-----------------------------------------------------------------------------------------------"
        },
        {
          "file": "engine/formats/src/vgui_resources.cpp",
          "changes": "883 ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++"
        },
        {
          "file": "engine/net/src/server.cpp",
          "changes": "3 +-"
        },
        {
          "file": "engine/rhi/src/rhi_factory.cpp",
          "changes": "62 +++++--"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "17 +-"
        },
        {
          "file": "engine/runtime/src/engine_audio_ui.cpp",
          "changes": "134 +++++++++++++++"
        },
        {
          "file": "engine/runtime/src/engine_ballistics.cpp",
          "changes": "17 +-"
        },
        {
          "file": "engine/runtime/src/engine_combat.cpp",
          "changes": "35 +++-"
        },
        {
          "file": "engine/runtime/src/engine_commands.cpp",
          "changes": "293 ++-------------------------------"
        },
        {
          "file": "engine/runtime/src/engine_cs_commands.cpp",
          "changes": "314 +++++++++++++++++++++++++++++++++++"
        },
        {
          "file": "engine/runtime/src/engine_ffi.cpp",
          "changes": "2 +-"
        },
        {
          "file": "engine/runtime/src/engine_frame.cpp",
          "changes": "6 +-"
        },
        {
          "file": "engine/runtime/src/engine_keybinds.cpp",
          "changes": "5 +"
        },
        {
          "file": "engine/runtime/src/engine_lighting_fx.cpp",
          "changes": "106 ++++++++++--"
        },
        {
          "file": "engine/runtime/src/engine_remote_mdl_cache.cpp",
          "changes": "485 ++++++++++++++++++++++++++++++++++++++++++++++++++++++"
        },
        {
          "file": "engine/runtime/src/engine_remote_models.cpp",
          "changes": "635 ++++++++++++++--------------------------------------------------------"
        },
        {
          "file": "engine/runtime/src/engine_render.cpp",
          "changes": "159 +++++++++++++-----"
        },
        {
          "file": "engine/runtime/src/engine_world_assets.cpp",
          "changes": "13 +-"
        }
      ]
    },
    {
      "tag": "v0.11.1",
      "date": "2026-12-21",
      "title": "v0.11.1 \u2014 Exact 1:1 Original HL1/CS 1.6 Player HUD & Modern Dark-Glass Menus / Settings Overhaul",
      "prev_tag": "v0.11.0.1",
      "summary": "44 files changed, 4346 insertions(+), 1931 deletions(-)",
      "commits": [
        "e03e06a chore(release): GoldSrc Reborn v0.11.1 (Android versionCode 58) (#91)",
        "532d278 feat(ui,hud): exact 1:1 original HL1/CS player HUD and modern dark-glass menus & Settings overhaul (#90)"
      ],
      "touched_files": [
        {
          "file": ".github/workflows/release.yml",
          "changes": "4 +-"
        },
        {
          "file": "CHANGELOG.md",
          "changes": "10 +"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "4 +-"
        },
        {
          "file": "README.md",
          "changes": "34 ++--"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "34 ++--"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "1 +"
        },
        {
          "file": "engine/rhi/include/gsr/rhi/rhi_types.hpp",
          "changes": "5 +"
        },
        {
          "file": "engine/rhi/src/dx12/dx12_frame_record.cpp",
          "changes": "31 ++-"
        },
        {
          "file": "engine/rhi/src/metal/metal_frame_record.mm",
          "changes": "18 ++"
        },
        {
          "file": "engine/rhi/src/vulkan/vk_frame_record.cpp",
          "changes": "63 +++++-"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "20 +-"
        },
        {
          "file": "engine/runtime/src/dialog_controller.cpp",
          "changes": "177 +++++++++++++++-"
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "changes": "2 +"
        },
        {
          "file": "engine/runtime/src/engine_audio_ui.cpp",
          "changes": "55 ++++-"
        },
        {
          "file": "engine/runtime/src/engine_combat.cpp",
          "changes": "1 +"
        },
        {
          "file": "engine/runtime/src/engine_commands.cpp",
          "changes": "2 +-"
        },
        {
          "file": "engine/runtime/src/engine_ffi.cpp",
          "changes": "2 +-"
        },
        {
          "file": "engine/runtime/src/engine_frame.cpp",
          "changes": "37 ++++"
        },
        {
          "file": "engine/runtime/src/engine_render.cpp",
          "changes": "26 ++-"
        },
        {
          "file": "engine/runtime/src/engine_vgui_menus.cpp",
          "changes": "157 ++++++++++++++-"
        },
        {
          "file": "engine/ui/include/gsr/ui/hud_renderer.hpp",
          "changes": "75 +++++--"
        },
        {
          "file": "engine/ui/include/gsr/ui/ui_font.hpp",
          "changes": "49 +++++"
        },
        {
          "file": "engine/ui/include/gsr/ui/ui_widgets.hpp",
          "changes": "177 ++++++++++++++++"
        },
        {
          "file": "engine/ui/include/gsr/ui/vgui_options_menus.hpp",
          "changes": "52 ++++-"
        },
        {
          "file": "engine/ui/src/hud_goldsrc.cpp",
          "changes": "1141 ++++++++++++++++++++++++++++++++++++++++++++++++-------------------------------------------------------"
        }
      ]
    },
    {
      "tag": "v0.11.0.1",
      "date": "2026-12-21",
      "title": "GoldSrc Reborn v0.11.0.1 \u2014 Bot PlayerMove Physics, In-Game RHI Switcher, Authentic HL1 Crosshairs & 640hud Weapon UI, Vanilla Shift Mode & Hazard Course Fixes",
      "prev_tag": "v0.11.0",
      "summary": "55 files changed, 1972 insertions(+), 226 deletions(-)",
      "commits": [
        "245d4cb chore(release): GoldSrc Reborn v0.11.0.1 (Android versionCode 57) (#88)",
        "29e74f5 feat(hl1,world): vanilla HL1 Shift switch & server setting, func_pushable +use pulling/sweep, and t0a0d elevator button fix (Fixes #82, #63, #64) (#87)",
        "33e5bb9 feat(hud,vgui): VGUI2 Graphics API switcher, original HL1 crosshairs & 640hud weapon UI, and HEV HUD gate (Fixes #79, #80, #81, #62) (#86)",
        "53068d5 fix(bots): rework bot movement & hull physics 1:1 onto PlayerMove (Fixes #77) (#85)"
      ],
      "touched_files": [
        {
          "file": ".github/workflows/release.yml",
          "changes": "4 +-"
        },
        {
          "file": "CHANGELOG.md",
          "changes": "15 +++++"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "5 +-"
        },
        {
          "file": "README.md",
          "changes": "36 +++++-----"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "34 +++++-----"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "1 +"
        },
        {
          "file": "engine/net/include/gsr/net/protocol.hpp",
          "changes": "1 +"
        },
        {
          "file": "engine/net/include/gsr/net/server.hpp",
          "changes": "3 +"
        },
        {
          "file": "engine/net/src/client.cpp",
          "changes": "11 +--"
        },
        {
          "file": "engine/net/src/server.cpp",
          "changes": "24 ++++++-"
        },
        {
          "file": "engine/physics/include/gsr/physics/player_move.hpp",
          "changes": "4 ++"
        },
        {
          "file": "engine/physics/src/player_move.cpp",
          "changes": "11 ++-"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "6 +-"
        },
        {
          "file": "engine/runtime/src/dialog_controller.cpp",
          "changes": "3 +"
        },
        {
          "file": "engine/runtime/src/engine_audio_ui.cpp",
          "changes": "23 ++++++-"
        },
        {
          "file": "engine/runtime/src/engine_commands.cpp",
          "changes": "4 +-"
        },
        {
          "file": "engine/runtime/src/engine_ffi.cpp",
          "changes": "2 +-"
        },
        {
          "file": "engine/runtime/src/engine_frame.cpp",
          "changes": "16 +++++"
        },
        {
          "file": "engine/runtime/src/engine_net_diag.cpp",
          "changes": "1 +"
        },
        {
          "file": "engine/runtime/src/engine_render.cpp",
          "changes": "15 ++++-"
        },
        {
          "file": "engine/runtime/src/engine_vgui_menus.cpp",
          "changes": "54 +++++++++++++--"
        },
        {
          "file": "engine/ui/include/gsr/ui/hud_hl1_weapons.hpp",
          "changes": "53 +++++++++++++++"
        },
        {
          "file": "engine/ui/include/gsr/ui/hud_renderer.hpp",
          "changes": "6 +-"
        },
        {
          "file": "engine/ui/include/gsr/ui/multiplayer_dialogs.hpp",
          "changes": "2 +"
        },
        {
          "file": "engine/ui/include/gsr/ui/vgui_options_menus.hpp",
          "changes": "4 ++"
        }
      ]
    },
    {
      "tag": "v0.11.0",
      "date": "2026-12-20",
      "title": "v0.11.0 \u2014 Hardware Ray Tracing (DX12 / Vulkan / Metal), AI Denoising & Upscalers (DLSS / FSR) & Native HD Texture Packs",
      "prev_tag": "v0.10.5",
      "summary": "104 files changed, 28975 insertions(+), 913 deletions(-)",
      "commits": [
        "a409296 chore(release): GoldSrc Reborn v0.11.0 (Android versionCode 56) (#84)",
        "73da105 feat(rhi,rt,vfs,launcher): Hardware Ray Tracing (DX12/Vulkan/Metal), DLSS-RR/SR/G & FSR 2.4 Adapters, and Native .zip HD Texture Packs (#83)",
        "f960f8c Update planned release version for Half-Life 1 Campaign",
        "a738ce8 Change planned release version for Half-Life 1 Campaign",
        "17890ed Revise roadmap for v0.11.0 and v0.12.0 releases"
      ],
      "touched_files": [
        {
          "file": ".github/workflows/ci.yml",
          "changes": "11 +-"
        },
        {
          "file": ".github/workflows/release.yml",
          "changes": "4 +-"
        },
        {
          "file": "CHANGELOG.md",
          "changes": "16 +"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "139 +++++++-"
        },
        {
          "file": "README.md",
          "changes": "37 +--"
        },
        {
          "file": "cmake/EmbedDxil.cmake",
          "changes": "36 +++"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "42 +--"
        },
        {
          "file": "docs/README.md",
          "changes": "1 +"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "9 +-"
        },
        {
          "file": "docs/specs/RAY_TRACING.md",
          "changes": "179 +++++++++++"
        },
        {
          "file": "docs/specs/SHADERS_AND_RHI.md",
          "changes": "2 +-"
        },
        {
          "file": "engine/core/include/gsr/core/vfs.hpp",
          "changes": "9 +-"
        },
        {
          "file": "engine/core/src/vfs.cpp",
          "changes": "114 ++++++-"
        },
        {
          "file": "engine/core/src/zip_archive.cpp",
          "changes": "597 +++++++++++++++++++++++++++++++++++"
        },
        {
          "file": "engine/core/src/zip_archive.hpp",
          "changes": "43 +++"
        },
        {
          "file": "engine/formats/include/gsr/formats/rt_scene_extract.hpp",
          "changes": "151 +++++++++"
        },
        {
          "file": "engine/formats/src/bsp30.cpp",
          "changes": "26 +-"
        },
        {
          "file": "engine/formats/src/rt_scene_extract.cpp",
          "changes": "1060 +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++"
        },
        {
          "file": "engine/rhi/include/gsr/rhi/rhi_device.hpp",
          "changes": "8 +"
        },
        {
          "file": "engine/rhi/include/gsr/rhi/rhi_types.hpp",
          "changes": "368 ++++++++++++++++++++++"
        },
        {
          "file": "engine/rhi/src/dx12/dx12_device.cpp",
          "changes": "162 +++++++++-"
        },
        {
          "file": "engine/rhi/src/dx12/dx12_device_internal.hpp",
          "changes": "21 ++"
        },
        {
          "file": "engine/rhi/src/dx12/dx12_frame_record.cpp",
          "changes": "486 ++++++++++++++++++++++++++--"
        },
        {
          "file": "engine/rhi/src/dx12/dx12_rt_accel.cpp",
          "changes": "1070 ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++"
        },
        {
          "file": "engine/rhi/src/dx12/dx12_rt_context.hpp",
          "changes": "590 ++++++++++++++++++++++++++++++++++"
        }
      ]
    },
    {
      "tag": "v0.10.5",
      "date": "2026-12-19",
      "title": "GoldSrc Reborn v0.10.5 \u2014 Smart Bot AI, Posed OBB Hitboxes, Live PiP Bot Camera, Puppeteer Debugger, Bot Physics & Net Bot Replication",
      "prev_tag": "v0.10.4",
      "summary": "67 files changed, 6895 insertions(+), 942 deletions(-)",
      "commits": [
        "bd3dad4 chore(release): GoldSrc Reborn v0.10.5 (Android versionCode 55) (#76)",
        "859094f feat(v0.10.5): Batch 4 \u2014 HL1 DM Projectiles & Beams, Wall Chargers, Crossfire Siren & Net Bot Replication (#75)",
        "d31ded0 feat(v0.10.5): Batch 3 \u2014 Bot Physics, Water/Hazards/Platforms & CS 1.6 Tactical Overhaul (#74)",
        "c1ee14e feat(v0.10.5): Batch 2 \u2014 Shot-Time Raycast Ballistics, Lightmap Stealth & Unified Utility/Motor Execution (#73)",
        "21c17ab feat(v0.10.5): Batch 1 \u2014 Live PiP Bot Camera, 1st-Person/Self-Model Visibility, Posed OBB Hitboxes & Bot Puppeteer (#72)"
      ],
      "touched_files": [
        {
          "file": ".github/workflows/release.yml",
          "changes": "4 +-"
        },
        {
          "file": "CHANGELOG.md",
          "changes": "17 +++"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "11 +-"
        },
        {
          "file": "README.md",
          "changes": "35 +++---"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "1 +"
        },
        {
          "file": "engine/ai/include/gsr/ai/world_view.hpp",
          "changes": "1 +"
        },
        {
          "file": "engine/ai/src/nav_graph_query.cpp",
          "changes": "2 +-"
        },
        {
          "file": "engine/ai/src/perception.cpp",
          "changes": "16 ++-"
        },
        {
          "file": "engine/net/include/gsr/net/client.hpp",
          "changes": "2 +"
        },
        {
          "file": "engine/net/include/gsr/net/protocol.hpp",
          "changes": "12 ++"
        },
        {
          "file": "engine/net/include/gsr/net/server.hpp",
          "changes": "12 ++"
        },
        {
          "file": "engine/net/src/client.cpp",
          "changes": "49 ++++++++"
        },
        {
          "file": "engine/net/src/server_gameplay.cpp",
          "changes": "64 ++++++++++"
        },
        {
          "file": "engine/rhi/include/gsr/rhi/rhi_types.hpp",
          "changes": "22 +++-"
        },
        {
          "file": "engine/rhi/src/dx12/dx12_frame_record.cpp",
          "changes": "156 +++++++++++++++--------"
        },
        {
          "file": "engine/rhi/src/dx12/dx12_pipelines.cpp",
          "changes": "3 +-"
        },
        {
          "file": "engine/rhi/src/metal/metal_frame_record.mm",
          "changes": "690 +++++++++++++++++++++++++++++++++++++++++++++++++++++++++-------------------------------------------"
        },
        {
          "file": "engine/rhi/src/null/null_device.cpp",
          "changes": "51 +++++++-"
        },
        {
          "file": "engine/rhi/src/rhi_factory.cpp",
          "changes": "6 +-"
        },
        {
          "file": "engine/rhi/src/vulkan/vk_device_internal.hpp",
          "changes": "8 +-"
        },
        {
          "file": "engine/rhi/src/vulkan/vk_frame_record.cpp",
          "changes": "167 ++++++++++++++++++------"
        },
        {
          "file": "engine/rhi/src/vulkan/vk_resources.cpp",
          "changes": "4 +-"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "18 ++-"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine_ffi.h",
          "changes": "10 +-"
        },
        {
          "file": "engine/runtime/src/engine.cpp",
          "changes": "1 +"
        }
      ]
    },
    {
      "tag": "v0.10.4",
      "date": "2026-12-18",
      "title": "GoldSrc Reborn v0.10.4 \u2014 GoldSrc Engine Parity Overhaul (Android versionCode 54)",
      "prev_tag": "v0.10.3",
      "summary": "138 files changed, 45287 insertions(+), 28370 deletions(-)",
      "commits": [
        "c9502f5 chore(release): GoldSrc Reborn v0.10.4 (Android versionCode 54) (#71)",
        "c97b707 feat(v0.10.4): Batch 5 \u2014 Audio Engine DSP/MP3/ADPCM, VGUI2 Menus & Console UX (#70)",
        "9fd6dd4 feat(renderer): Batch 4 dynamic lighting, render modes, fog, decals & visual parity (#69)",
        "e3003e4 feat(v0.10.4): Batch 3 \u2014 Physics Movetypes, Studio OBB Hitgroups, Authentic CS 1.6 Gunplay & Controllable Vehicles/Turrets (#68)",
        "f7872a1 refactor: decompose 23 massive monolith files into cohesive <1,350-line modules (#67)",
        "036756b feat(formats): v0.10.4 Batch 2 \u2014 Studio MDL v10 hitboxes/controllers, BSP v30 64-lightstyles/R_LightPoint & GoldSrc aux formats (#66)",
        "fdd5708 feat(core,runtime): GoldSrc CVar flags, Cbuf/wait, live keybinds, VFS search chain & POSIX asset parity (#61)"
      ],
      "touched_files": [
        {
          "file": ".github/workflows/release.yml",
          "changes": "4 +-"
        },
        {
          "file": "CHANGELOG.md",
          "changes": "22 +"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "70 +-"
        },
        {
          "file": "README.md",
          "changes": "37 +-"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "12 +-"
        },
        {
          "file": "engine/ai/src/nav_graph.cpp",
          "changes": "417 ----------"
        },
        {
          "file": "engine/ai/src/nav_graph_query.cpp",
          "changes": "460 +++++++++++"
        },
        {
          "file": "engine/audio/include/gsr/audio/audio_dsp.hpp",
          "changes": "121 +++"
        },
        {
          "file": "engine/audio/include/gsr/audio/audio_engine.hpp",
          "changes": "68 +-"
        },
        {
          "file": "engine/audio/src/audio_dsp.cpp",
          "changes": "248 ++++++"
        },
        {
          "file": "engine/audio/src/audio_engine.cpp",
          "changes": "460 ++++++++---"
        },
        {
          "file": "engine/audio/src/mp3_decode.cpp",
          "changes": "661 +++++++++++++++"
        },
        {
          "file": "engine/audio/src/wav.cpp",
          "changes": "244 +++++-"
        },
        {
          "file": "engine/core/include/gsr/core/cvar.hpp",
          "changes": "105 ++-"
        },
        {
          "file": "engine/core/include/gsr/core/math.hpp",
          "changes": "255 ++++++"
        },
        {
          "file": "engine/core/include/gsr/core/vfs.hpp",
          "changes": "32 +-"
        },
        {
          "file": "engine/core/src/cvar.cpp",
          "changes": "579 +++++++++++--"
        },
        {
          "file": "engine/core/src/vfs.cpp",
          "changes": "280 ++++++-"
        },
        {
          "file": "engine/formats/include/gsr/formats/bsp30.hpp",
          "changes": "100 ++-"
        },
        {
          "file": "engine/formats/include/gsr/formats/goldsrc_aux.hpp",
          "changes": "97 +++"
        },
        {
          "file": "engine/formats/include/gsr/formats/mdl10.hpp",
          "changes": "205 ++++-"
        },
        {
          "file": "engine/formats/include/gsr/formats/spr.hpp",
          "changes": "53 +-"
        },
        {
          "file": "engine/formats/include/gsr/formats/wad3.hpp",
          "changes": "43 +-"
        },
        {
          "file": "engine/formats/src/bsp30.cpp",
          "changes": "981 +++++-----------------"
        },
        {
          "file": "engine/formats/src/bsp30_internal.hpp",
          "changes": "180 ++++"
        }
      ]
    },
    {
      "tag": "v0.10.3",
      "date": "2026-12-17",
      "title": "GoldSrc Reborn v0.10.3",
      "prev_tag": "v0.10.2.3",
      "summary": "66 files changed, 7751 insertions(+), 763 deletions(-)",
      "commits": [
        "1bfc1be refactor(ai-studio): native Rust eframe/egui AI Debug Studio + C-ABI FFI & v0.10.3 refresh (#60)",
        "7bf952d refactor(ai): split Half-Life FFA vs Counter-Strike T/CT features & fix v0.10.3 bot oscillation (#59)",
        "dd49b72 fix(mdl10): two-layer gait/aim skeleton, multi-blend pitch, real-time gait & STUDIO_MERGE p_*.mdl weapons (#58)",
        "9aee982 fix(world): rework Hazard Course spinning bridge & v0.10.3 entity/HUD/RHI fixes (#57)",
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
          "changes": "19 ++"
        },
        {
          "file": "CMakeLists.txt",
          "changes": "2 +-"
        },
        {
          "file": "CONTRIBUTING.md",
          "changes": "7 +-"
        },
        {
          "file": "README.md",
          "changes": "36 +--"
        },
        {
          "file": "docs/COMPATIBILITY.md",
          "changes": "36 +--"
        },
        {
          "file": "docs/ROADMAP.md",
          "changes": "7 +-"
        },
        {
          "file": "docs/operations/RELEASE_PLAYBOOK.md",
          "changes": "29 ++-"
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
          "changes": "51 +++--"
        },
        {
          "file": "engine/ai/src/nav_graph.cpp",
          "changes": "94 +++++---"
        },
        {
          "file": "engine/formats/include/gsr/formats/bsp30.hpp",
          "changes": "10 +"
        },
        {
          "file": "engine/formats/include/gsr/formats/mdl10.hpp",
          "changes": "49 +++-"
        },
        {
          "file": "engine/formats/src/bsp30.cpp",
          "changes": "163 ++++++++++++--"
        },
        {
          "file": "engine/formats/src/mdl10.cpp",
          "changes": "624 ++++++++++++++++++++++++++++++++++++++++-----------"
        },
        {
          "file": "engine/net/include/gsr/net/udp_socket.hpp",
          "changes": "3 +"
        },
        {
          "file": "engine/net/src/udp_socket.cpp",
          "changes": "16 +-"
        },
        {
          "file": "engine/rhi/include/gsr/rhi/rhi_device.hpp",
          "changes": "1 +"
        },
        {
          "file": "engine/rhi/src/dx12/dx12_device.cpp",
          "changes": "12 +"
        },
        {
          "file": "engine/rhi/src/metal/metal_device.mm",
          "changes": "10 +"
        },
        {
          "file": "engine/rhi/src/null/null_device.cpp",
          "changes": "1 +"
        },
        {
          "file": "engine/rhi/src/vulkan/vk_device.cpp",
          "changes": "16 ++"
        },
        {
          "file": "engine/runtime/include/gsr/runtime/engine.hpp",
          "changes": "111 ++++++++-"
        }
      ]
    },
    {
      "tag": "v0.10.2.3",
      "date": "2026-12-16",
      "title": "v0.10.2.3: Engine architecture, RHI, Bot AI, netcode & platform stability hotfix (fixes #42)",
      "prev_tag": "",
      "summary": "1 file changed, 12 insertions(+), 12 deletions(-)",
      "commits": [
        "7514420 Use open-floor coordinates in v0.10.2.3 NavGraph and rear-FOV unit tests",
        "7f3d7c4 Fix v0.10.2.3 unit test call signatures (detail::infer_default_weapon_slot & load_bsp_memory)",
        "df6ad7c v0.10.2.3: Engine architecture, RHI, Bot AI, netcode & platform stability hotfix (fixes #42)",
        "0cf25fb docs,ci: overhaul documentation hub, issue forms, Cargo.lock & CI/release gates",
        "4d68b3f Declare read_saved_backend_from_cfg in desktop_common.hpp",
        "d192a48 Move shared normalize_sound_clip_path and cs_weapon_buy_category into engine_internal.hpp",
        "72a479f Fix missing kCellSize constant in engine/ui/src/hud_menus.cpp",
        "8852661 refactor: modularize runtime, world, UI, desktop host, and test suites; add ASan/UBSan CI",
        "b93329a v0.10.2.2: Fix launcher relaunch & HL1 direct launch, indoor/glass NavGraph & Tau/Gluon audio loops",
        "958d224 Fix Clang u8 ternary narrowing, mod-switch coalition gate, and SPR320 fallback test path",
        "e5bef04 v0.10.2.1: Fix Windows launcher FFI ABI, CS coalition leak, DX12 lightmaps, kill log & scoreboard",
        "172500f feat(ai,launcher): v0.10.2 better bot paths, detailed map learning, tactical AI & Windows launcher startup fix",
        "83e52f5 docs: update README, CHANGELOG, ROADMAP, compatibility, and templates for v0.10.1",
        "b385f2e fix(android): enable android.useAndroidX=true for Jetpack Compose",
        "704a6e6 feat(launchers): remake Android launcher in Compose and add Windows Rust Direct FFI launcher (v0.10.1)"
      ],
      "touched_files": [
        {
          "file": "tests/test_ai_bots.cpp",
          "changes": "24 ++++++++++++------------"
        }
      ]
    }
  ]
};
