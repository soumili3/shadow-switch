import { SaveData } from './types';

const SAVE_KEY = 'shadow_switch_save_v1';
const memStore = new Map<string, string>();

export const DEFAULT_SAVE: SaveData = {
  schemaVersion: 1,
  unlockedWorld: 0,
  completedWorlds: [],
  coins: 0,
  runestones: 0,
  anchorUnlocked: false,
  highScore: 0,
  settings: {
    musicVolume: 0.55,
    sfxVolume: 0.8,
    cameraSensitivity: 1.0,
    muted: false,
  },
};

function sanitizeSave(raw: unknown): SaveData {
  if (!raw || typeof raw !== 'object') return structuredClone(DEFAULT_SAVE);
  const r = raw as Partial<SaveData>;
  const s = (r.settings && typeof r.settings === 'object' ? r.settings : {}) as Partial<SaveData['settings']>;
  return {
    schemaVersion: 1,
    unlockedWorld: Number.isFinite(r.unlockedWorld) ? Math.max(0, Math.min(5, Math.floor(r.unlockedWorld!))) : 0,
    completedWorlds: Array.isArray(r.completedWorlds)
      ? r.completedWorlds.filter((n): n is number => Number.isFinite(n))
      : [],
    coins: Number.isFinite(r.coins) ? Math.max(0, Math.floor(r.coins!)) : 0,
    runestones: Number.isFinite(r.runestones) ? Math.max(0, Math.floor(r.runestones!)) : 0,
    anchorUnlocked: Boolean(r.anchorUnlocked),
    highScore: Number.isFinite(r.highScore) ? Math.max(0, Math.floor(r.highScore!)) : 0,
    settings: {
      musicVolume: Number.isFinite(s.musicVolume) ? Math.max(0, Math.min(1, s.musicVolume!)) : DEFAULT_SAVE.settings.musicVolume,
      sfxVolume: Number.isFinite(s.sfxVolume) ? Math.max(0, Math.min(1, s.sfxVolume!)) : DEFAULT_SAVE.settings.sfxVolume,
      cameraSensitivity: Number.isFinite(s.cameraSensitivity) ? Math.max(0.3, Math.min(2.0, s.cameraSensitivity!)) : DEFAULT_SAVE.settings.cameraSensitivity,
      muted: Boolean(s.muted),
    },
  };
}

export async function loadSave(): Promise<SaveData> {
  const pfStorage = window.pillowfort?.storage;
  if (pfStorage) {
    try {
      const result = await Promise.race([
        pfStorage.get<SaveData>(SAVE_KEY, undefined),
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 600)),
      ]);
      if (result) return sanitizeSave(result);
    } catch {
      // fall through
    }
  }
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (raw) return sanitizeSave(JSON.parse(raw));
  } catch {
    const mem = memStore.get(SAVE_KEY);
    if (mem) return sanitizeSave(JSON.parse(mem));
  }
  return structuredClone(DEFAULT_SAVE);
}

export function persistSave(data: SaveData): void {
  const clean = sanitizeSave(data);
  const pfStorage = window.pillowfort?.storage;
  if (pfStorage) {
    pfStorage.set(SAVE_KEY, clean).catch(() => {});
  }
  try {
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(clean));
  } catch {
    memStore.set(SAVE_KEY, JSON.stringify(clean));
  }
}

export function registerAutoSave(getSave: () => SaveData): void {
  const pfStorage = window.pillowfort?.storage;
  if (pfStorage?.onAutoSave) {
    pfStorage.onAutoSave(() => ({ [SAVE_KEY]: sanitizeSave(getSave()) }), { intervalMs: 10000 });
  }
}

export function setTouchGamepad(active: boolean, onLook?: (dx: number, dy: number) => void): void {
  if (!active) {
    window.pillowfort?.gamepad?.setControls(null);
    return;
  }
  window.pillowfort?.gamepad?.setControls({
    dpad: 'wasd',
    a: { label: 'Jump', key: 'Space' },
    b: { label: 'Shadow', key: 'F' },
    x: { label: 'Strike', key: 'J' },
    y: { label: 'Recall', key: 'R' },
    look: onLook,
  });
}
