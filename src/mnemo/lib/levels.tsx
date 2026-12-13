import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { beep } from "./utils";

export type MnemoLevelId =
  | "learn"
  | "drill-1-25"
  | "drill-26-50"
  | "drill-51-75"
  | "drill-76-100"
  | "drill-pao"
  | "lab";

export interface MnemoLevelDef {
  num: number;
  id: MnemoLevelId;
  icon: string;
  title: string;
  tab: "learn" | "drill" | "lab";
  desc: string;
  passRule: string;
}

export const MNEMO_LEVELS: MnemoLevelDef[] = [
  {
    num: 1,
    id: "learn",
    icon: "📖",
    title: "Phonetic Key 0–9",
    tab: "learn",
    desc: "Learn the 10 consonant sounds and prove instant recall on all 10 digits.",
    passRule: "Score 10/10 (100%) on the Phonetic Sound Check at the bottom of Learn.",
  },
  {
    num: 2,
    id: "drill-1-25",
    icon: "🎯",
    title: "Codebook 1–25",
    tab: "drill",
    desc: "Master the first 25 number pictures both ways.",
    passRule: "Reach a 10-in-a-row streak (100% accuracy) in Drill on range 1–25.",
  },
  {
    num: 3,
    id: "drill-26-50",
    icon: "🎯",
    title: "Codebook 26–50",
    tab: "drill",
    desc: "Master numbers 26–50 in both directions.",
    passRule: "Reach a 10-in-a-row streak (100% accuracy) in Drill on range 26–50.",
  },
  {
    num: 4,
    id: "drill-51-75",
    icon: "🎯",
    title: "Codebook 51–75",
    tab: "drill",
    desc: "Master numbers 51–75 in both directions.",
    passRule: "Reach a 10-in-a-row streak (100% accuracy) in Drill on range 51–75.",
  },
  {
    num: 5,
    id: "drill-76-100",
    icon: "🎯",
    title: "Codebook 76–100",
    tab: "drill",
    desc: "Complete all 100 picture pegs up to 100.",
    passRule: "Reach a 10-in-a-row streak (100% accuracy) in Drill on range 76–100.",
  },
  {
    num: 6,
    id: "drill-pao",
    icon: "🎭",
    title: "PAO & Mixed Mastery",
    tab: "drill",
    desc: "Combine characters, actions, and all 100 numbers.",
    passRule: "Reach a 10-in-a-row streak (100% accuracy) on Character, 4-digit stories, or Mixed.",
  },
  {
    num: 7,
    id: "lab",
    icon: "🧠",
    title: "Memory Lab",
    tab: "lab",
    desc: "Memorise multi-digit sequences under time pressure and recall 100%.",
    passRule: "Complete any Memory Lab run with 100% accuracy.",
  },
];

const KEY = "mnemoLevelsCompleted_v1";

function load(): Record<string, boolean> {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}") as Record<string, boolean>;
  } catch {
    return {};
  }
}

interface CtxValue {
  completed: Record<string, boolean>;
  isCompleted: (id: MnemoLevelId) => boolean;
  isLevelUnlocked: (id: MnemoLevelId) => boolean;
  isTabUnlocked: (tab: "learn" | "codebook" | "drill" | "lab" | "progress") => boolean;
  completeLevel: (id: MnemoLevelId) => void;
  resetLevels: () => void;
  justUnlocked: MnemoLevelDef | null;
  dismissUnlock: () => void;
}

const Ctx = createContext<CtxValue>({
  completed: {},
  isCompleted: () => false,
  isLevelUnlocked: () => true,
  isTabUnlocked: () => true,
  completeLevel: () => {},
  resetLevels: () => {},
  justUnlocked: null,
  dismissUnlock: () => {},
});

export function MnemoLevelProvider({ children }: { children: ReactNode }) {
  const [completed, setCompleted] = useState<Record<string, boolean>>(load);
  const [justUnlocked, setJustUnlocked] = useState<MnemoLevelDef | null>(null);

  const isCompleted = useCallback((id: MnemoLevelId) => Boolean(completed[id]), [completed]);

  const isLevelUnlocked = useCallback(
    (id: MnemoLevelId) => {
      const idx = MNEMO_LEVELS.findIndex((l) => l.id === id);
      if (idx <= 0) return true;
      return Boolean(completed[MNEMO_LEVELS[idx - 1].id]);
    },
    [completed],
  );

  const isTabUnlocked = useCallback(
    (tab: "learn" | "codebook" | "drill" | "lab" | "progress") => {
      if (tab === "learn" || tab === "progress") return true;
      if (tab === "codebook" || tab === "drill") return Boolean(completed["learn"]);
      if (tab === "lab") return Boolean(completed["drill-pao"]);
      return true;
    },
    [completed],
  );

  const completeLevel = useCallback((id: MnemoLevelId) => {
    setCompleted((prev) => {
      if (prev[id]) return prev;
      const next = { ...prev, [id]: true };
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      const idx = MNEMO_LEVELS.findIndex((l) => l.id === id);
      if (idx >= 0 && idx + 1 < MNEMO_LEVELS.length) {
        setJustUnlocked(MNEMO_LEVELS[idx + 1]);
      }
      beep("right");
      return next;
    });
  }, []);

  const resetLevels = useCallback(() => {
    setCompleted({});
    setJustUnlocked(null);
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
  }, []);

  return (
    <Ctx.Provider
      value={{
        completed,
        isCompleted,
        isLevelUnlocked,
        isTabUnlocked,
        completeLevel,
        resetLevels,
        justUnlocked,
        dismissUnlock: () => setJustUnlocked(null),
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useMnemoLevels() {
  return useContext(Ctx);
}
