import { LevelDef } from './types';

export const LEVELS: LevelDef[] = [
  // =========================================================================
  // 0. TUTORIAL — AWAKENING GLADE
  // =========================================================================
  {
    index: 0,
    id: 'tutorial',
    name: 'Awakening Glade',
    subtitle: 'Tutorial',
    theme: 'tutorial',
    description: 'Learn to move, jump, detach your shadow through iron gates, and awaken the first portal.',
    spawn: { x: 0, y: 0.1, z: 12 },
    portal: { x: 0, y: 0, z: -28 },
    skyTop: 0x162838,
    skyBottom: 0x3b6a6c,
    fogColor: 0x26484e,
    fogNear: 26,
    fogFar: 95,
    hemiSky: 0x9de6df,
    hemiGround: 0x243b2c,
    hemiIntensity: 1.55,
    dirColor: 0xffe9ba,
    dirIntensity: 2.6,
    groundTexture: 'forest',
    objective: 'Detach your Shadow (F), slip through the iron gate, and step on the rune switch',
    tutorialHints: [
      'Move with WASD or Arrow Keys. Press Space to Jump over the stone terrace.',
      'Collect the glowing Runestone to permanently expand your Shadow Tether!',
      'Press F (or Tab) to detach your Shadow. Shadows can pass straight through Iron Shadow-Gates!',
    ],
    platforms: [
      // Starting glade
      { id: 'tut_start', x: 0, y: -1, z: 10, w: 16, h: 2, d: 14, kind: 'ground' },
      // Jumpable mossy step
      { id: 'tut_step', x: 0, y: -0.4, z: -1, w: 12, h: 2.2, d: 8, kind: 'ground' },
      // Courtyard before gate
      { id: 'tut_mid', x: 0, y: -1, z: -11, w: 18, h: 2, d: 12, kind: 'ground' },
      // Side chamber behind Iron Shadow-Gate (Shadow slips through!)
      { id: 'tut_side', x: 11, y: -1, z: -11, w: 8, h: 2, d: 10, kind: 'ground' },
      // Iron Shadow-Gate blocking Wanderer on east side (Shadow passes through!)
      { id: 'tut_sgate', x: 7.2, y: 1.5, z: -11, w: 0.5, h: 3.2, d: 8, kind: 'shadowGate' },
      // Side walls framing shadow chamber
      { id: 'tut_w1', x: 11, y: 1.5, z: -16, w: 8, h: 3.2, d: 0.7, kind: 'wall' },
      { id: 'tut_w2', x: 11, y: 1.5, z: -6, w: 8, h: 3.2, d: 0.7, kind: 'wall' },
      { id: 'tut_w3', x: 15, y: 1.5, z: -11, w: 0.7, h: 3.2, d: 10, kind: 'wall' },
      // Main sealed gate (opens when switch tut_sw1 is activated)
      { id: 'tut_main_gate', x: 0, y: 1.8, z: -17.2, w: 7, h: 3.6, d: 0.8, kind: 'lockedDoor', switchIds: ['tut_sw1'] },
      // Bridge & portal terrace
      { id: 'tut_bridge', x: 0, y: -1, z: -22, w: 6, h: 2, d: 10, kind: 'bridge' },
      { id: 'tut_end', x: 0, y: -1, z: -29, w: 14, h: 2, d: 10, kind: 'ground' },
    ],
    switches: [
      { id: 'tut_sw1', x: 11.5, y: 0, z: -11, kind: 'plate', label: 'Gate Switch' },
    ],
    collectibles: [
      { id: 'tut_c1', x: 0, y: 1.5, z: 5, kind: 'coin' },
      { id: 'tut_c2', x: 0, y: 1.9, z: -1, kind: 'coin' },
      { id: 'tut_c3', x: -3.5, y: 1.1, z: -11, kind: 'coin' },
      { id: 'tut_rune1', x: -5.5, y: 0, z: -11, kind: 'runestone' },
      { id: 'tut_c4', x: 0, y: 1.1, z: -22, kind: 'coin' },
    ],
    checkpoints: [
      { id: 'tut_cp1', x: -5, y: 0, z: -7 },
    ],
    enemies: [],
    props: [
      { kind: 'tree', x: -7, y: 0, z: 13, scale: 1.1 },
      { kind: 'tree', x: 7, y: 0, z: 12, scale: 1.0 },
      { kind: 'tree', x: -8, y: 0, z: -14, scale: 1.2 },
      { kind: 'tree', x: -6, y: 0, z: -31, scale: 1.15 },
      { kind: 'tree', x: 6, y: 0, z: -31, scale: 1.05 },
      { kind: 'torch', x: -4.2, y: 0, z: -17 },
      { kind: 'torch', x: 4.2, y: 0, z: -17 },
    ],
  },

  // =========================================================================
  // 1. WORLD 1 — FORGOTTEN FOREST
  // =========================================================================
  {
    index: 1,
    id: 'forgotten_forest',
    name: 'Forgotten Forest',
    subtitle: 'World I',
    theme: 'forest',
    description: 'Ancient glowing groves, mossy ruins, patrolling forest specters, and dual shadow switches.',
    spawn: { x: 0, y: 0.1, z: 18 },
    portal: { x: 0, y: 0, z: -42 },
    portalRequiresKey: true,
    skyTop: 0x10242c,
    skyBottom: 0x2d5e52,
    fogColor: 0x1e403a,
    fogNear: 24,
    fogFar: 98,
    hemiSky: 0x8ef2c8,
    hemiGround: 0x1f3624,
    hemiIntensity: 1.5,
    dirColor: 0xffe4a8,
    dirIntensity: 2.5,
    groundTexture: 'forest',
    objective: 'Activate both forest ruin switches, claim the Golden Key, and unlock the portal',
    platforms: [
      { id: 'f_start', x: 0, y: -1, z: 16, w: 16, h: 2, d: 14, kind: 'ground' },
      { id: 'f_path1', x: 0, y: -1, z: 3, w: 12, h: 2, d: 14, kind: 'ground' },
      // West ruin alcove (behind Shadow Gate)
      { id: 'f_west', x: -12, y: -1, z: 1, w: 10, h: 2, d: 10, kind: 'ground' },
      { id: 'f_sgate_w', x: -6.5, y: 1.6, z: 1, w: 0.5, h: 3.2, d: 8, kind: 'shadowGate' },
      // East raised ruin with Runestone
      { id: 'f_east_step', x: 8, y: -0.3, z: 3, w: 4, h: 2.2, d: 4, kind: 'ground' },
      { id: 'f_east_top', x: 13, y: 0.3, z: 1, w: 7, h: 2.4, d: 8, kind: 'ground' },
      // Central sanctuary
      { id: 'f_mid', x: 0, y: -1, z: -14, w: 20, h: 2, d: 20, kind: 'ground' },
      // Ruin gate requiring both switches
      { id: 'f_gate', x: 0, y: 2.0, z: -24.5, w: 8, h: 4.0, d: 0.9, kind: 'lockedDoor', switchIds: ['f_sw1', 'f_sw2'] },
      // Final grove bridge & portal platform
      { id: 'f_bridge', x: 0, y: -1, z: -31, w: 8, h: 2, d: 14, kind: 'bridge' },
      { id: 'f_end', x: 0, y: -1, z: -42, w: 16, h: 2, d: 12, kind: 'ground' },
    ],
    switches: [
      { id: 'f_sw1', x: -12.5, y: 0, z: 1, kind: 'plate', label: 'Moss Switch' },
      { id: 'f_sw2', x: 6.5, y: 0, z: -14, kind: 'crystal', label: 'Sun Crystal' },
    ],
    collectibles: [
      { id: 'f_c1', x: 0, y: 1.1, z: 9, kind: 'coin' },
      { id: 'f_c2', x: -11, y: 1.1, z: -1, kind: 'coin' },
      { id: 'f_rune', x: 13.5, y: 1.5, z: 1, kind: 'runestone' },
      { id: 'f_key', x: -6.5, y: 1.2, z: -18, kind: 'key' },
      { id: 'f_tres', x: 8, y: 1.0, z: -21, kind: 'treasure' },
      { id: 'f_c3', x: 0, y: 1.1, z: -31, kind: 'coin' },
    ],
    checkpoints: [
      { id: 'f_cp1', x: 0, y: 0, z: -7 },
    ],
    enemies: [
      {
        id: 'f_spec1',
        x: -3,
        y: 0,
        z: -14,
        patrol: [{ x: -6, y: 0, z: -14 }, { x: 4, y: 0, z: -14 }],
        speed: 3.4,
        hp: 40,
        kind: 'specter',
      },
      {
        id: 'f_spec2',
        x: 2,
        y: 0,
        z: -33,
        patrol: [{ x: -3, y: 0, z: -33 }, { x: 3, y: 0, z: -33 }],
        speed: 3.8,
        hp: 45,
        kind: 'specter',
      },
    ],
    props: [
      { kind: 'tree', x: -7.5, y: 0, z: 17, scale: 1.2 },
      { kind: 'tree', x: 7.5, y: 0, z: 15, scale: 1.1 },
      { kind: 'tree', x: -8.5, y: 0, z: -10, scale: 1.25 },
      { kind: 'tree', x: 8.5, y: 0, z: -10, scale: 1.15 },
      { kind: 'tree', x: -7, y: 0, z: -45, scale: 1.2 },
      { kind: 'tree', x: 7, y: 0, z: -45, scale: 1.1 },
      { kind: 'torch', x: -4.8, y: 0, z: -24 },
      { kind: 'torch', x: 4.8, y: 0, z: -24 },
    ],
  },

  // =========================================================================
  // 2. WORLD 2 — DARK CASTLE (Boss: Obsidian Warden)
  // =========================================================================
  {
    index: 2,
    id: 'dark_castle',
    name: 'Dark Castle',
    subtitle: 'World II',
    theme: 'castle',
    description: 'Torchlit battlements, iron portcullises, and the Obsidian Warden guarding the inner sanctum.',
    spawn: { x: 0, y: 0.1, z: 20 },
    portal: { x: 0, y: 0, z: -46.5 },
    portalRequiresBoss: true,
    skyTop: 0x111226,
    skyBottom: 0x2f2547,
    fogColor: 0x201a33,
    fogNear: 24,
    fogFar: 98,
    hemiSky: 0x99a6e8,
    hemiGround: 0x302235,
    hemiIntensity: 1.48,
    dirColor: 0xffc688,
    dirIntensity: 2.35,
    groundTexture: 'castle',
    objective: 'Breach the portcullis with your Shadow and shatter the Obsidian Warden\'s barrier',
    platforms: [
      { id: 'c_start', x: 0, y: -1, z: 18, w: 14, h: 2, d: 14, kind: 'ground' },
      { id: 'c_hall', x: 0, y: -1, z: 3, w: 16, h: 2, d: 16, kind: 'ground' },
      // East guardroom behind iron portcullis
      { id: 'c_guard', x: 12, y: -1, z: 3, w: 8, h: 2, d: 10, kind: 'ground' },
      { id: 'c_sgate', x: 7.6, y: 1.8, z: 3, w: 0.5, h: 3.6, d: 8, kind: 'shadowGate' },
      // Main castle gate
      { id: 'c_door', x: 0, y: 2.0, z: -5.5, w: 8, h: 4.0, d: 0.9, kind: 'lockedDoor', switchIds: ['c_sw1'] },
      // Bridge to Boss Arena
      { id: 'c_bridge', x: 0, y: -1, z: -12, w: 8, h: 2, d: 12, kind: 'bridge' },
      // Grand Boss Courtyard (x: -13..13, z: -43..-17)
      { id: 'c_arena', x: 0, y: -1, z: -30, w: 26, h: 2, d: 26, kind: 'ground' },
      // West Shadow-Gate Sigil Alcove
      { id: 'c_alcove_w', x: -16.5, y: -1, z: -30, w: 7, h: 2, d: 9, kind: 'ground' },
      { id: 'c_boss_sg_w', x: -12.9, y: 1.8, z: -30, w: 0.5, h: 3.6, d: 7.6, kind: 'shadowGate' },
      { id: 'c_wall_ln', x: -13, y: 1.5, z: -38.5, w: 1.2, h: 3.0, d: 9, kind: 'wall' },
      { id: 'c_wall_ls', x: -13, y: 1.5, z: -21.5, w: 1.2, h: 3.0, d: 9, kind: 'wall' },
      { id: 'c_alcove_w_back', x: -20, y: 1.5, z: -30, w: 0.9, h: 3.0, d: 9.6, kind: 'wall' },
      { id: 'c_alcove_w_n', x: -16.5, y: 1.5, z: -34.5, w: 7.4, h: 3.0, d: 0.8, kind: 'wall' },
      { id: 'c_alcove_w_s', x: -16.5, y: 1.5, z: -25.5, w: 7.4, h: 3.0, d: 0.8, kind: 'wall' },
      // East Shadow-Gate Sigil Alcove
      { id: 'c_alcove_e', x: 16.5, y: -1, z: -30, w: 7, h: 2, d: 9, kind: 'ground' },
      { id: 'c_boss_sg_e', x: 12.9, y: 1.8, z: -30, w: 0.5, h: 3.6, d: 7.6, kind: 'shadowGate' },
      { id: 'c_wall_rn', x: 13, y: 1.5, z: -38.5, w: 1.2, h: 3.0, d: 9, kind: 'wall' },
      { id: 'c_wall_rs', x: 13, y: 1.5, z: -21.5, w: 1.2, h: 3.0, d: 9, kind: 'wall' },
      { id: 'c_alcove_e_back', x: 20, y: 1.5, z: -30, w: 0.9, h: 3.0, d: 9.6, kind: 'wall' },
      { id: 'c_alcove_e_n', x: 16.5, y: 1.5, z: -34.5, w: 7.4, h: 3.0, d: 0.8, kind: 'wall' },
      { id: 'c_alcove_e_s', x: 16.5, y: 1.5, z: -25.5, w: 7.4, h: 3.0, d: 0.8, kind: 'wall' },
      // Portal terrace behind arena
      { id: 'c_end', x: 0, y: -1, z: -47, w: 12, h: 2, d: 9, kind: 'ground' },
    ],
    switches: [
      { id: 'c_sw1', x: 12.5, y: 0, z: 3, kind: 'plate', label: 'Portcullis Lever' },
      // Boss Arena Shadow-Reactive Sigil Pedestals
      { id: 'c_sigil_w', x: -16.2, y: 0, z: -30, kind: 'bossSigil', shadowOnly: true, label: 'West Shadow Sigil' },
      { id: 'c_sigil_e', x: 16.2, y: 0, z: -30, kind: 'bossSigil', shadowOnly: true, label: 'East Shadow Sigil' },
      { id: 'c_sigil_n', x: 0, y: 0, z: -40.5, kind: 'bossSigil', label: 'North Sanctum Sigil' },
    ],
    collectibles: [
      { id: 'c_c1', x: 0, y: 1.1, z: 10, kind: 'coin' },
      { id: 'c_rune', x: -6, y: 0, z: 3, kind: 'runestone' },
      { id: 'c_c2', x: 12, y: 1.1, z: 0, kind: 'coin' },
      { id: 'c_tres', x: -10, y: 1.0, z: -22, kind: 'treasure' },
      { id: 'c_c3', x: 10, y: 1.1, z: -22, kind: 'coin' },
    ],
    checkpoints: [
      { id: 'c_cp1', x: -3, y: 0, z: -12 },
    ],
    enemies: [
      {
        id: 'c_spec1',
        x: 0,
        y: 0,
        z: 3,
        patrol: [{ x: -5, y: 0, z: 5 }, { x: 4, y: 0, z: 1 }],
        speed: 3.8,
        hp: 50,
        kind: 'specter',
      },
    ],
    boss: {
      id: 'obsidian_warden',
      name: 'Obsidian Warden',
      x: 0,
      y: 0,
      z: -31,
      hp: 180,
      arenaRadius: 12.2,
      color: 0xa855ff,
      modelKey: 'boss_obsidian_warden',
      hasShieldMechanic: true,
      sigilsPerPhase: [2, 3],
      summonsMinions: true,
    },
    props: [
      { kind: 'torch', x: -5.5, y: 0, z: 12 },
      { kind: 'torch', x: 5.5, y: 0, z: 12 },
      { kind: 'torch', x: -5, y: 0, z: -5 },
      { kind: 'torch', x: 5, y: 0, z: -5 },
      { kind: 'torch', x: -10, y: 0, z: -20 },
      { kind: 'torch', x: 10, y: 0, z: -20 },
      { kind: 'torch', x: -10, y: 0, z: -40 },
      { kind: 'torch', x: 10, y: 0, z: -40 },
      { kind: 'pillar', x: -8, y: 0, z: -24 },
      { kind: 'pillar', x: 8, y: 0, z: -24 },
      { kind: 'pillar', x: -8, y: 0, z: -36 },
      { kind: 'pillar', x: 8, y: 0, z: -36 },
    ],
  },

  // =========================================================================
  // 3. WORLD 3 — UNDERGROUND CITY
  // =========================================================================
  {
    index: 3,
    id: 'underground_city',
    name: 'Underground City',
    subtitle: 'World III',
    theme: 'underground',
    description: 'Bioluminescent crystal aqueducts, triple resonance-crystal puzzles, and lurking shadow stalkers.',
    spawn: { x: 0, y: 0.1, z: 18 },
    portal: { x: 0, y: 0, z: -42 },
    skyTop: 0x0a1c2e,
    skyBottom: 0x16445e,
    fogColor: 0x0f2d42,
    fogNear: 22,
    fogFar: 94,
    hemiSky: 0x6ce8ff,
    hemiGround: 0x1a1e3c,
    hemiIntensity: 1.5,
    dirColor: 0x99f0ff,
    dirIntensity: 2.2,
    groundTexture: 'shadow',
    objective: 'Activate all 3 Resonance Crystals across the subterranean aqueducts',
    platforms: [
      { id: 'u_start', x: 0, y: -1, z: 16, w: 14, h: 2, d: 12, kind: 'ground' },
      { id: 'u_plaza', x: 0, y: -1, z: 0, w: 20, h: 2, d: 20, kind: 'ground' },
      // West crystal island (reachable by shadow or jump)
      { id: 'u_west', x: -15, y: -0.6, z: 0, w: 8, h: 2.2, d: 10, kind: 'ground' },
      { id: 'u_bridge_w', x: -10.5, y: -0.8, z: 0, w: 3, h: 1.8, d: 3.5, kind: 'bridge' },
      // East crystal vault behind Shadow-Gate
      { id: 'u_east', x: 14.5, y: -1, z: 0, w: 9, h: 2, d: 10, kind: 'ground' },
      { id: 'u_sgate_e', x: 9.8, y: 1.8, z: 0, w: 0.5, h: 3.6, d: 8, kind: 'shadowGate' },
      // Northern aqueduct
      { id: 'u_north', x: 0, y: -1, z: -19, w: 16, h: 2, d: 16, kind: 'ground' },
      // Sealed energy gate requiring all 3 crystals
      { id: 'u_gate', x: 0, y: 2.0, z: -27.5, w: 8, h: 4.0, d: 0.9, kind: 'lockedDoor', switchIds: ['u_cry1', 'u_cry2', 'u_cry3'] },
      { id: 'u_bridge_n', x: 0, y: -1, z: -33, w: 7, h: 2, d: 10, kind: 'bridge' },
      { id: 'u_end', x: 0, y: -1, z: -42, w: 14, h: 2, d: 10, kind: 'ground' },
    ],
    switches: [
      { id: 'u_cry1', x: -15.5, y: 0.5, z: 0, kind: 'crystal', label: 'West Crystal' },
      { id: 'u_cry2', x: 15, y: 0, z: 0, kind: 'crystal', label: 'East Crystal' },
      { id: 'u_cry3', x: 0, y: 0, z: -21, kind: 'crystal', label: 'North Crystal' },
    ],
    collectibles: [
      { id: 'u_c1', x: 0, y: 1.1, z: 8, kind: 'coin' },
      { id: 'u_rune', x: -15, y: 0.5, z: -3.5, kind: 'runestone' },
      { id: 'u_c2', x: 14, y: 1.1, z: 3, kind: 'coin' },
      { id: 'u_tres', x: 6, y: 1.0, z: -22, kind: 'treasure' },
      { id: 'u_c3', x: 0, y: 1.1, z: -34, kind: 'coin' },
    ],
    checkpoints: [
      { id: 'u_cp1', x: -5, y: 0, z: -13 },
    ],
    enemies: [
      {
        id: 'u_st1',
        x: 0,
        y: 0,
        z: 0,
        patrol: [{ x: -6, y: 0, z: -4 }, { x: 6, y: 0, z: 4 }],
        speed: 4.2,
        hp: 55,
        kind: 'stalker',
      },
      {
        id: 'u_st2',
        x: 3,
        y: 0,
        z: -19,
        patrol: [{ x: -5, y: 0, z: -19 }, { x: 5, y: 0, z: -19 }],
        speed: 4.4,
        hp: 60,
        kind: 'stalker',
      },
    ],
    props: [
      { kind: 'crystal', x: -6, y: 0, z: 14, scale: 1.4 },
      { kind: 'crystal', x: 6, y: 0, z: 14, scale: 1.2 },
      { kind: 'crystal', x: -8, y: 0, z: -8, scale: 1.5 },
      { kind: 'crystal', x: 8, y: 0, z: -8, scale: 1.3 },
      { kind: 'crystal', x: -6, y: 0, z: -44, scale: 1.5 },
      { kind: 'crystal', x: 6, y: 0, z: -44, scale: 1.5 },
    ],
  },

  // =========================================================================
  // 4. WORLD 4 — SHADOW DIMENSION
  // =========================================================================
  {
    index: 4,
    id: 'shadow_dimension',
    name: 'Shadow Dimension',
    subtitle: 'World IV',
    theme: 'shadow',
    description: 'Floating obsidian islands over the abyss. Stretch your tether carefully while Void Specters hunt.',
    spawn: { x: 0, y: 0.1, z: 20 },
    portal: { x: 0, y: 0, z: -46 },
    skyTop: 0x160b2e,
    skyBottom: 0x3b1866,
    fogColor: 0x261046,
    fogNear: 24,
    fogFar: 105,
    hemiSky: 0xc296ff,
    hemiGround: 0x281340,
    hemiIntensity: 1.48,
    dirColor: 0xd9b3ff,
    dirIntensity: 2.3,
    groundTexture: 'shadow',
    objective: 'Collect Runestones to stretch across the void islands and open the Rift Gate',
    platforms: [
      { id: 's_start', x: 0, y: -1, z: 18, w: 14, h: 2, d: 12, kind: 'ground' },
      // Floating stepping stones
      { id: 's_step1', x: 0, y: -0.7, z: 8, w: 6, h: 2, d: 5, kind: 'bridge' },
      { id: 's_mid', x: 0, y: -1, z: -4, w: 18, h: 2, d: 14, kind: 'ground' },
      // Floating left void island (Switch 1 - stretch shadow across gap!)
      { id: 's_isl_l', x: -15, y: -0.8, z: -4, w: 8, h: 2, d: 8, kind: 'ground' },
      // Floating right void island (Switch 2 behind shadow gate)
      { id: 's_isl_r', x: 15, y: -0.8, z: -4, w: 8, h: 2, d: 8, kind: 'ground' },
      { id: 's_sgate_r', x: 10.6, y: 1.6, z: -4, w: 0.5, h: 3.4, d: 7, kind: 'shadowGate' },
      { id: 's_br_r', x: 10, y: -1, z: -4, w: 4, h: 1.6, d: 4, kind: 'bridge' },
      // Second floating walkway
      { id: 's_step2', x: 0, y: -0.8, z: -17, w: 7, h: 2, d: 8, kind: 'bridge' },
      { id: 's_sanctum', x: 0, y: -1, z: -30, w: 16, h: 2, d: 14, kind: 'ground' },
      // Rift Gate
      { id: 's_gate', x: 0, y: 2.0, z: -37.5, w: 8, h: 4.0, d: 0.9, kind: 'lockedDoor', switchIds: ['s_sw1', 's_sw2'] },
      { id: 's_end', x: 0, y: -1, z: -46, w: 14, h: 2, d: 12, kind: 'ground' },
    ],
    switches: [
      { id: 's_sw1', x: -15, y: 0.2, z: -4, kind: 'plate', label: 'Abyssal Plate' },
      { id: 's_sw2', x: 15.5, y: 0.2, z: -4, kind: 'crystal', label: 'Void Crystal' },
    ],
    collectibles: [
      { id: 's_rune1', x: -5, y: 0, z: 16, kind: 'runestone' },
      { id: 's_c1', x: 0, y: 1.2, z: 8, kind: 'coin' },
      { id: 's_rune2', x: 5.5, y: 0, z: -8, kind: 'runestone' },
      { id: 's_tres', x: -15, y: 1.2, z: -6, kind: 'treasure' },
      { id: 's_c2', x: 0, y: 1.2, z: -17, kind: 'coin' },
    ],
    checkpoints: [
      { id: 's_cp1', x: 0, y: 0, z: -26 },
    ],
    enemies: [
      {
        id: 's_spec1',
        x: -4,
        y: 0,
        z: -4,
        patrol: [{ x: -7, y: 0, z: -1 }, { x: 6, y: 0, z: -7 }],
        speed: 4.6,
        hp: 65,
        kind: 'specter',
      },
      {
        id: 's_spec2',
        x: 2,
        y: 0,
        z: -31,
        patrol: [{ x: -6, y: 0, z: -31 }, { x: 6, y: 0, z: -31 }],
        speed: 4.8,
        hp: 70,
        kind: 'stalker',
      },
    ],
    props: [
      { kind: 'crystal', x: -6, y: 0, z: 21, scale: 1.5 },
      { kind: 'crystal', x: 6, y: 0, z: 21, scale: 1.5 },
      { kind: 'pillar', x: -7, y: 0, z: -35 },
      { kind: 'pillar', x: 7, y: 0, z: -35 },
      { kind: 'crystal', x: -5.5, y: 0, z: -48, scale: 1.6 },
      { kind: 'crystal', x: 5.5, y: 0, z: -48, scale: 1.6 },
    ],
  },

  // =========================================================================
  // 5. WORLD 5 — THE FINAL LIGHT (Final Boss: Eclipse Sovereign)
  // =========================================================================
  {
    index: 5,
    id: 'final_light',
    name: 'The Final Light',
    subtitle: 'World V',
    theme: 'light',
    description: 'The radiant celestial citadel. Solve the eclipse sanctum and vanquish the Eclipse Sovereign.',
    spawn: { x: 0, y: 0.1, z: 22 },
    portal: { x: 0, y: 0, z: -48 },
    portalRequiresBoss: true,
    skyTop: 0x2a2450,
    skyBottom: 0xd69d5e,
    fogColor: 0x705868,
    fogNear: 30,
    fogFar: 120,
    hemiSky: 0xfff0c8,
    hemiGround: 0x524260,
    hemiIntensity: 1.75,
    dirColor: 0xfff2cc,
    dirIntensity: 3.0,
    groundTexture: 'citadel',
    objective: 'Unlock the Eclipse Sanctum and defeat the Eclipse Sovereign to save the realm',
    platforms: [
      { id: 'l_start', x: 0, y: -1, z: 20, w: 16, h: 2, d: 14, kind: 'ground' },
      { id: 'l_foyer', x: 0, y: -1, z: 4, w: 20, h: 2, d: 16, kind: 'ground' },
      // Twin shadow-gate chambers
      { id: 'l_west', x: -14, y: -1, z: 4, w: 8, h: 2, d: 10, kind: 'ground' },
      { id: 'l_sg_w', x: -9.6, y: 1.8, z: 4, w: 0.5, h: 3.6, d: 8, kind: 'shadowGate' },
      { id: 'l_east', x: 14, y: -1, z: 4, w: 8, h: 2, d: 10, kind: 'ground' },
      { id: 'l_sg_e', x: 9.6, y: 1.8, z: 4, w: 0.5, h: 3.6, d: 8, kind: 'shadowGate' },
      // Grand Sanctum Door
      { id: 'l_door', x: 0, y: 2.2, z: -4.5, w: 9, h: 4.4, d: 0.9, kind: 'lockedDoor', switchIds: ['l_sw1', 'l_sw2'] },
      { id: 'l_bridge', x: 0, y: -1, z: -12, w: 9, h: 2, d: 14, kind: 'bridge' },
      // Radiant Boss Citadel Arena
      { id: 'l_arena', x: 0, y: -1, z: -32, w: 28, h: 2, d: 28, kind: 'ground' },
      { id: 'l_end', x: 0, y: -1, z: -49, w: 14, h: 2, d: 8, kind: 'ground' },
    ],
    switches: [
      { id: 'l_sw1', x: -14.5, y: 0, z: 4, kind: 'crystal', label: 'Dawn Crystal' },
      { id: 'l_sw2', x: 14.5, y: 0, z: 4, kind: 'crystal', label: 'Dusk Crystal' },
    ],
    collectibles: [
      { id: 'l_rune', x: 0, y: 0, z: 12, kind: 'runestone' },
      { id: 'l_c1', x: -14, y: 1.1, z: 1, kind: 'coin' },
      { id: 'l_c2', x: 14, y: 1.1, z: 1, kind: 'coin' },
      { id: 'l_tres', x: -10, y: 1.0, z: -22, kind: 'treasure' },
      { id: 'l_c3', x: 10, y: 1.1, z: -22, kind: 'coin' },
    ],
    checkpoints: [
      { id: 'l_cp1', x: 0, y: 0, z: -13 },
    ],
    enemies: [
      {
        id: 'l_spec1',
        x: 0,
        y: 0,
        z: 4,
        patrol: [{ x: -6, y: 0, z: 2 }, { x: 6, y: 0, z: 6 }],
        speed: 4.8,
        hp: 70,
        kind: 'specter',
      },
    ],
    boss: {
      id: 'eclipse_sovereign',
      name: 'The Eclipse Sovereign',
      x: 0,
      y: 0,
      z: -34,
      hp: 240,
      arenaRadius: 13.5,
      color: 0xffb833,
    },
    props: [
      { kind: 'pillar', x: -7, y: 0, z: 16 },
      { kind: 'pillar', x: 7, y: 0, z: 16 },
      { kind: 'torch', x: -5.5, y: 0, z: -4 },
      { kind: 'torch', x: 5.5, y: 0, z: -4 },
      { kind: 'pillar', x: -11, y: 0, z: -23 },
      { kind: 'pillar', x: 11, y: 0, z: -23 },
      { kind: 'pillar', x: -11, y: 0, z: -41 },
      { kind: 'pillar', x: 11, y: 0, z: -41 },
      { kind: 'torch', x: -5, y: 0, z: -48 },
      { kind: 'torch', x: 5, y: 0, z: -48 },
    ],
  },
];
