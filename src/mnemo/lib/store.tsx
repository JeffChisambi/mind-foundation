import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Mastery = { right: number; wrong: number };
export type CustomPair = { person?: string; action?: string; object?: string };

export type Stats = {
  numbers: Record<string, Mastery>;
  pairs: Record<string, Mastery>;
  bestDigits: number;
  bestChunks: number;
  runs: number;
  answers: number;
  correct: number;
  bestStreak: number;
  updatedAt: string | null;
};

const EMPTY: Stats = {
  numbers: {},
  pairs: {},
  bestDigits: 0,
  bestChunks: 0,
  runs: 0,
  answers: 0,
  correct: 0,
  bestStreak: 0,
  updatedAt: null,
};

const KEY = "mnemo100.v1";

type Store = {
  stats: Stats;
  answerNumber: (n: number, ok: boolean) => void;
  answerPair: (p: string, ok: boolean) => void;
  finishRun: (r: { digits: number; chunks: number; correctDigits: number }) => void;
  reset: () => void;
  custom: Record<string, CustomPair>;
  setCustom: (p: string, patch: CustomPair) => void;
  resetCustom: () => void;
  sound: boolean;
  setSound: (v: boolean) => void;
};

const Ctx = createContext<Store | null>(null);

function load(): Stats {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<Stats> & { custom?: Record<string, CustomPair>; sound?: boolean };
    return {
      ...EMPTY,
      ...parsed,
      numbers: parsed.numbers ?? {},
      pairs: parsed.pairs ?? {},
    };
  } catch {
    return EMPTY;
  }
}

function loadCustom(): Record<string, CustomPair> {
  try {
    const raw = localStorage.getItem(KEY + ".custom");
    return raw ? (JSON.parse(raw) as Record<string, CustomPair>) : {};
  } catch {
    return {};
  }
}

function bump(map: Record<string, Mastery>, key: string, ok: boolean): Record<string, Mastery> {
  const prev = map[key] ?? { right: 0, wrong: 0 };
  return { ...map, [key]: ok ? { right: prev.right + 1, wrong: prev.wrong } : { right: prev.right, wrong: prev.wrong + 1 } };
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [stats, setStats] = useState<Stats>(() => (typeof localStorage === "undefined" ? EMPTY : load()));
  const [custom, setCustomState] = useState<Record<string, CustomPair>>(() =>
    typeof localStorage === "undefined" ? {} : loadCustom(),
  );
  const [sound, setSound] = useState<boolean>(() => {
    try {
      return localStorage.getItem(KEY + ".sound") !== "off";
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(stats));
    } catch {
      /* ignore */
    }
  }, [stats]);

  useEffect(() => {
    try {
      localStorage.setItem(KEY + ".custom", JSON.stringify(custom));
    } catch {
      /* ignore */
    }
  }, [custom]);

  useEffect(() => {
    try {
      localStorage.setItem(KEY + ".sound", sound ? "on" : "off");
    } catch {
      /* ignore */
    }
  }, [sound]);

  const answerNumber = useCallback((n: number, ok: boolean) => {
    setStats((s) => ({
      ...s,
      numbers: bump(s.numbers, String(n), ok),
      answers: s.answers + 1,
      correct: s.correct + (ok ? 1 : 0),
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const answerPair = useCallback((p: string, ok: boolean) => {
    setStats((s) => ({
      ...s,
      pairs: bump(s.pairs, p, ok),
      answers: s.answers + 1,
      correct: s.correct + (ok ? 1 : 0),
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const finishRun = useCallback((r: { digits: number; chunks: number; correctDigits: number }) => {
    setStats((s) => ({
      ...s,
      runs: s.runs + 1,
      bestDigits: Math.max(s.bestDigits, r.digits),
      bestChunks: Math.max(s.bestChunks, r.chunks),
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const reset = useCallback(() => setStats(EMPTY), []);
  const resetCustom = useCallback(() => setCustomState({}), []);
  const setCustom = useCallback((p: string, patch: CustomPair) => {
    setCustomState((c) => ({ ...c, [p]: { ...c[p], ...patch } }));
  }, []);

  const value = useMemo<Store>(
    () => ({ stats, answerNumber, answerPair, finishRun, reset, custom, setCustom, resetCustom, sound, setSound }),
    [stats, answerNumber, answerPair, finishRun, reset, custom, setCustom, resetCustom, sound],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}

/** A picture counts as "learned" once it has been recalled correctly more than once. */
export function isLearned(m?: Mastery): boolean {
  return !!m && m.right >= 2 && m.right > m.wrong;
}

export function accuracy(m?: Mastery): number {
  if (!m || m.right + m.wrong === 0) return 0;
  return m.right / (m.right + m.wrong);
}
