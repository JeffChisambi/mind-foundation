export type ModuleId = 'cards' | 'mnemo' | 'math' | 'chess' | 'laws' | 'palace100' | 'soroban';

export const MODULE_ORDER: ModuleId[] = ['cards', 'mnemo', 'math', 'chess', 'laws', 'palace100', 'soroban'];

export const MODULE_LABELS: Record<ModuleId, string> = {
  cards: 'Number → Letter Trainer',
  mnemo: 'Mnemo 100',
  math: 'Major Math Memory',
  chess: 'Chess Memory Lab',
  laws: 'Palace of Power (48 Laws)',
  palace100: 'Peg Palace of 100',
  soroban: 'Mental Soroban Lab',
};

function hasKey(key: string): boolean {
  try {
    const v = localStorage.getItem(key);
    return v !== null && v !== '' && v !== 'null' && v !== 'undefined';
  } catch {
    return false;
  }
}

function readJson<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

const MNEMO_LEVEL_IDS = ['learn', 'drill-1-25', 'drill-26-50', 'drill-51-75', 'drill-76-100', 'drill-pao', 'lab'] as const;
const MATH_LEVEL_IDS = ['major', 'squares', 'times', 'primes', 'cubes', 'powers'] as const;
const CHESS_LEVEL_IDS = ['atlas', 'squares', 'pieces', 'formulas', 'tactics', 'openings', 'gambits', 'endgames', 'games', 'brilliant'] as const;
const LAWS_LEVEL_IDS = ['walk', 'drill', 'mastery'] as const;
const PALACE100_LEVEL_IDS = ['walk', 'drill', 'mastery'] as const;
const SOROBAN_LEVEL_IDS = ['basics', 'addition', 'subtraction', 'multiplication', 'division', 'speed'] as const;

const SOROBAN_SECTIONS: Record<string, string[]> = {
  basics: ['b1-soroban', 'b2-technique'],
  addition: ['a1-direct', 'a2-small-friends', 'a3-big-friends', 'a4-combination', 'a5-multi'],
  subtraction: ['s1-direct', 's2-small-friends', 's3-big-friends', 's4-combination', 's5-multi'],
  multiplication: ['m1-foundation', 'm2-one-by-multi', 'm3-two-by-two', 'm4-multi', 'm5-tricks'],
  division: ['d1-foundation', 'd2-one-digit', 'd3-two-digit', 'd4-decimals'],
};

export function isModuleCompleted(id: ModuleId): boolean {
  switch (id) {
    case 'cards':
      // completed when the user has finished a 10-in-a-row run (best time saved)
      return hasKey('memoryTrainerBest10TimeMs');
    case 'mnemo': {
      const data = readJson<Record<string, boolean>>('mnemoLevelsCompleted_v1');
      return !!data && MNEMO_LEVEL_IDS.every((k) => data[k] === true);
    }
    case 'math': {
      const data = readJson<unknown>('mathLevelsCompleted_v1');
      if (Array.isArray(data)) return MATH_LEVEL_IDS.every((k) => data.includes(k));
      if (data && typeof data === 'object') return MATH_LEVEL_IDS.every((k) => (data as Record<string, boolean>)[k] === true);
      return false;
    }
    case 'chess': {
      const data = readJson<Record<string, boolean>>('chessLevelsCompleted_v1');
      return !!data && CHESS_LEVEL_IDS.every((k) => data[k] === true);
    }
    case 'laws': {
      const data = readJson<Record<string, boolean>>('lawsLevelsCompleted_v1');
      if (data && LAWS_LEVEL_IDS.every((k) => data[k] === true)) return true;
      // fallback: infer from store
      const store = readJson<{ learned?: unknown[]; sessions?: number }>('palace48.v1');
      if (!store) return false;
      const learned = Array.isArray(store.learned) ? store.learned.length : 0;
      const sessions = typeof store.sessions === 'number' ? store.sessions : 0;
      return learned >= 48 && sessions >= 1;
    }
    case 'palace100': {
      const data = readJson<Record<string, boolean>>('palace100LevelsCompleted_v1');
      if (data && PALACE100_LEVEL_IDS.every((k) => data[k] === true)) return true;
      const store = readJson<{ learned?: unknown[]; sessions?: number }>('palace100.v1');
      if (!store) return false;
      const learned = Array.isArray(store.learned) ? store.learned.length : 0;
      const sessions = typeof store.sessions === 'number' ? store.sessions : 0;
      return learned >= 100 && sessions >= 1;
    }
    case 'soroban': {
      const data = readJson<Record<string, boolean>>('sorobanLevelsCompleted_v1');
      if (data && SOROBAN_LEVEL_IDS.every((k) => data[k] === true)) return true;
      // fallback: infer from progress
      const p = readJson<{ lessonsDone?: Record<string, boolean>; totalDrills?: number }>('soroban-lab-v1');
      if (!p || !p.lessonsDone) return false;
      const allDone = Object.values(SOROBAN_SECTIONS).every((ids) => ids.every((id) => p.lessonsDone![id] === true));
      return allDone && (p.totalDrills ?? 0) >= 5;
    }
    default:
      return false;
  }
}

export function isModuleUnlocked(id: ModuleId): boolean {
  if (id === 'palace100' || id === 'laws' || id === 'math') return true;
  const idx = MODULE_ORDER.indexOf(id);
  if (idx <= 0) return true;
  return isModuleCompleted(MODULE_ORDER[idx - 1]);
}

export function getModuleStatuses(): Record<ModuleId, { unlocked: boolean; completed: boolean }> {
  const out = {} as Record<ModuleId, { unlocked: boolean; completed: boolean }>;
  for (const id of MODULE_ORDER) {
    out[id] = { unlocked: isModuleUnlocked(id), completed: isModuleCompleted(id) };
  }
  return out;
}

export function moduleUnlockRequirement(id: ModuleId): string | null {
  const idx = MODULE_ORDER.indexOf(id);
  if (idx <= 0) return null;
  const prev = MODULE_ORDER[idx - 1];
  return `Complete "${MODULE_LABELS[prev]}" to unlock.`;
}
