export type ScreenState = 'title' | 'playing' | 'paused' | 'gameover' | 'victory';
export type ControlTarget = 'player' | 'shadow';
export type WorldTheme = 'tutorial' | 'forest' | 'castle' | 'underground' | 'shadow' | 'light';

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface PlatformDef {
  id: string;
  x: number;
  y: number;
  z: number;
  w: number;
  h: number;
  d: number;
  kind?: 'ground' | 'bridge' | 'wall' | 'shadowGate' | 'lockedDoor' | 'pillar' | 'hazard';
  /** Gate/door stays closed until all switchIds are active (or requiresKey). */
  switchIds?: string[];
  requiresKey?: boolean;
  requiresBossDefeat?: boolean;
  /** Color override for accents */
  color?: number;
}

export interface SwitchDef {
  id: string;
  x: number;
  y: number;
  z: number;
  kind: 'plate' | 'crystal' | 'timed' | 'bossSigil';
  /** Duration in seconds for timed switches */
  duration?: number;
  /** If true, stays pressed only while player or shadow stands on it */
  holdRequired?: boolean;
  /** If true, only the detached Shadow can activate this switch */
  shadowOnly?: boolean;
  label?: string;
}

export interface CollectibleDef {
  id: string;
  x: number;
  y: number;
  z: number;
  kind: 'coin' | 'key' | 'treasure' | 'runestone';
}

export interface CheckpointDef {
  id: string;
  x: number;
  y: number;
  z: number;
}

export interface EnemyDef {
  id: string;
  x: number;
  y: number;
  z: number;
  patrol: Vec3[];
  speed: number;
  hp: number;
  kind: 'specter' | 'stalker' | 'minion';
}

export interface BossDef {
  id: string;
  name: string;
  x: number;
  y: number;
  z: number;
  hp: number;
  arenaRadius: number;
  color: number;
  modelKey?: 'boss_sovereign' | 'boss_obsidian_warden';
  /** Shielded vulnerable-core boss encounter using arena bossSigil switches */
  hasShieldMechanic?: boolean;
  /** Number of sigils required to shatter the shield in [phase1, phase2] */
  sigilsPerPhase?: [number, number];
  /** Whether the boss periodically summons shadow minions */
  summonsMinions?: boolean;
}

export interface PropDef {
  kind: 'tree' | 'torch' | 'crystal' | 'arch' | 'pillar';
  x: number;
  y: number;
  z: number;
  scale?: number;
  rotY?: number;
}

export interface LevelDef {
  index: number;
  id: string;
  name: string;
  subtitle: string;
  theme: WorldTheme;
  description: string;
  spawn: Vec3;
  portal: Vec3;
  portalRequiresKey?: boolean;
  portalRequiresBoss?: boolean;
  skyTop: number;
  skyBottom: number;
  fogColor: number;
  fogNear: number;
  fogFar: number;
  hemiSky: number;
  hemiGround: number;
  hemiIntensity: number;
  dirColor: number;
  dirIntensity: number;
  groundTexture: 'forest' | 'castle' | 'shadow' | 'citadel';
  objective: string;
  tutorialHints?: string[];
  platforms: PlatformDef[];
  switches: SwitchDef[];
  collectibles: CollectibleDef[];
  checkpoints: CheckpointDef[];
  enemies: EnemyDef[];
  boss?: BossDef;
  props: PropDef[];
}

export interface SaveData {
  schemaVersion: number;
  unlockedWorld: number;
  completedWorlds: number[];
  coins: number;
  runestones: number;
  anchorUnlocked: boolean;
  highScore: number;
  settings: {
    musicVolume: number;
    sfxVolume: number;
    cameraSensitivity: number;
    muted: boolean;
  };
}

export interface HudSnapshot {
  screen: ScreenState;
  worldIndex: number;
  worldName: string;
  objective: string;
  health: number;
  maxHealth: number;
  coins: number;
  keys: number;
  runestones: number;
  score: number;
  controlling: ControlTarget;
  shadowDetached: boolean;
  shadowAnchored: boolean;
  anchorUnlocked: boolean;
  tetherDistance: number;
  maxTether: number;
  tetherTension: number;
  strikeCooldown: number;
  boss: {
    name: string;
    hp: number;
    maxHp: number;
    active: boolean;
    phase: number;
    shieldUp: boolean;
    sigilsLit: number;
    sigilsRequired: number;
    vulnerableTimer: number;
  } | null;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    worldIndex: number;
    worldName: string;
    health: number;
    coins: number;
    keys: number;
    runestones: number;
    controlling: ControlTarget;
    shadowDetached: boolean;
    tetherTension: number;
    maxTether: number;
    player: Vec3;
    shadow: Vec3;
    boss?: {
      name: string;
      hp: number;
      maxHp: number;
      alive: boolean;
      active: boolean;
      phase: number;
      shieldUp: boolean;
      sigilsLit: number;
      sigilsRequired: number;
      vulnerableTimer: number;
      minionsAlive: number;
    } | null;
    [key: string]: unknown;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startWorld(index: number): void;
  teleportToPortal(): void;
  teleportToBoss(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
    pillowfort?: {
      storage?: {
        get<T = unknown>(key: string, defaultValue?: T): Promise<T | null>;
        set<T>(key: string, value: T): Promise<T>;
        delete(key: string): Promise<void>;
        onAutoSave?(
          cb: (reason: string) => Record<string, unknown> | void,
          options?: { intervalMs?: number; key?: string }
        ): () => void;
      };
      gamepad?: {
        setControls(controls: Record<string, unknown> | null): void;
      };
    };
  }
}
