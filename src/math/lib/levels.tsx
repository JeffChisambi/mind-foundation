import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

export type MathLevelId = 'major' | 'squares' | 'times' | 'primes' | 'cubes' | 'powers';

export interface MathLevelMeta {
  id: MathLevelId;
  order: number;
  title: string;
  subtitle: string;
  passRule: string;
}

export const MATH_LEVELS: MathLevelMeta[] = [
  {
    id: 'major',
    order: 1,
    title: 'Major System',
    subtitle: 'Master the 0–9 consonant code and 00–99 pegs.',
    passRule: 'Score 100% on a finite Peg Drill round (or reach a 10-streak in endless mode)',
  },
  {
    id: 'squares',
    order: 2,
    title: 'Squares 1–100',
    subtitle: 'Recall squares 1²–100² using Major pegs and mental tricks.',
    passRule: 'Score 100% on a finite Squares Drill round (or 10-streak in endless mode)',
  },
  {
    id: 'times',
    order: 3,
    title: 'Times Tables',
    subtitle: 'Lock in multiplication tables up to 20×20.',
    passRule: 'Score 100% on a finite Times Tables Drill round (or 10-streak in endless mode)',
  },
  {
    id: 'primes',
    order: 4,
    title: 'Prime Numbers',
    subtitle: 'Identify, locate, and test primes up to 1,000.',
    passRule: 'Score 100% on a finite Primes Drill round (or 10-streak in endless mode)',
  },
  {
    id: 'cubes',
    order: 5,
    title: 'Cube Roots',
    subtitle: 'Extract 2-digit cube roots from 6-digit cubes.',
    passRule: 'Score 100% on a finite Cube Roots Drill round (or 10-streak in endless mode)',
  },
  {
    id: 'powers',
    order: 6,
    title: 'Powers of 2, 3, 5',
    subtitle: 'Memorize powers of 2, 3, and 5.',
    passRule: 'Score 100% on a finite Powers Drill round (or 10-streak in endless mode)',
  },
];

const STORAGE_KEY = 'mathLevelsCompleted_v1';

interface MathLevelContextValue {
  completed: MathLevelId[];
  isCompleted: (id: MathLevelId) => boolean;
  isUnlocked: (id: string) => boolean;
  completeLevel: (id: MathLevelId) => void;
  resetLevels: () => void;
  justUnlocked: MathLevelMeta | null;
  dismissUnlock: () => void;
}

const MathLevelContext = createContext<MathLevelContextValue | null>(null);

function loadCompleted(): MathLevelId[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const valid = new Set<MathLevelId>(MATH_LEVELS.map((l) => l.id));
    return parsed.filter((x): x is MathLevelId => typeof x === 'string' && valid.has(x as MathLevelId));
  } catch {
    return [];
  }
}

export function MathLevelProvider({ children }: { children: ReactNode }) {
  const [completed, setCompleted] = useState<MathLevelId[]>(() => loadCompleted());
  const [justUnlocked, setJustUnlocked] = useState<MathLevelMeta | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
    } catch {
      // ignore storage errors
    }
  }, [completed]);

  const isCompleted = useCallback(
    (id: MathLevelId) => completed.includes(id),
    [completed]
  );

  const isUnlocked = useCallback(
    (id: string) => {
      if (id === 'home') return true;
      const idx = MATH_LEVELS.findIndex((l) => l.id === id);
      if (idx <= 0) return idx === 0;
      const prev = MATH_LEVELS[idx - 1];
      return completed.includes(prev.id);
    },
    [completed]
  );

  const completeLevel = useCallback((id: MathLevelId) => {
    setCompleted((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      const idx = MATH_LEVELS.findIndex((l) => l.id === id);
      if (idx >= 0 && idx + 1 < MATH_LEVELS.length) {
        setJustUnlocked(MATH_LEVELS[idx + 1]);
      }
      return next;
    });
  }, []);

  const resetLevels = useCallback(() => {
    setCompleted([]);
    setJustUnlocked(null);
  }, []);

  const dismissUnlock = useCallback(() => setJustUnlocked(null), []);

  return (
    <MathLevelContext.Provider
      value={{
        completed,
        isCompleted,
        isUnlocked,
        completeLevel,
        resetLevels,
        justUnlocked,
        dismissUnlock,
      }}
    >
      {children}
    </MathLevelContext.Provider>
  );
}

export function useMathLevels(): MathLevelContextValue {
  const ctx = useContext(MathLevelContext);
  if (!ctx) {
    throw new Error('useMathLevels must be used within MathLevelProvider');
  }
  return ctx;
}
