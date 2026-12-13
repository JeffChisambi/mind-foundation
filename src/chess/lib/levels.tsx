import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { sound } from "./sound";

export type LevelId =
  | "atlas"
  | "squares"
  | "pieces"
  | "formulas"
  | "tactics"
  | "openings"
  | "gambits"
  | "endgames"
  | "games"
  | "brilliant";

export interface LevelDef {
  num: number;
  id: LevelId;
  icon: string;
  title: string;
  navLabel: string;
  desc: string;
  passRule: string;
}

export const LEVELS: LevelDef[] = [
  {
    num: 1,
    id: "atlas",
    icon: "🗂",
    title: "64 Square Images",
    navLabel: "1. 🗂 64 Images",
    desc: "Learn the Chess Major System: file sound + rank consonant for every square.",
    passRule: "Score 100% (12/12) on the Flashcards tab.",
  },
  {
    num: 2,
    id: "squares",
    icon: "🎯",
    title: "Square Drills",
    navLabel: "2. 🎯 Square Drills",
    desc: "Point, name the image, or type the square code from memory.",
    passRule: "Reach a 10-in-a-row streak (100% accuracy).",
  },
  {
    num: 3,
    id: "pieces",
    icon: "♟",
    title: "Piece Start Squares",
    navLabel: "3. ♟ Piece Starts",
    desc: "Master the 32 starting square stories and build the board from memory.",
    passRule: "Build the starting board with 0 errors or score 100% on a quiz.",
  },
  {
    num: 4,
    id: "formulas",
    icon: "📐",
    title: "Winning Formulas",
    navLabel: "4. 📐 Formulas",
    desc: "12 geometric shortcuts: Rule of the Square, Opposition, Lucena, Philidor…",
    passRule: "Score 100% on any Formula quiz.",
  },
  {
    num: 5,
    id: "tactics",
    icon: "⚔",
    title: "50 Tactics",
    navLabel: "5. ⚔ Tactics",
    desc: "Spot, create, and escape all 50 tactical motifs on the board.",
    passRule: "Score 100% on the Tactics quiz.",
  },
  {
    num: 6,
    id: "openings",
    icon: "📖",
    title: "54 Openings",
    navLabel: "6. 📖 Openings",
    desc: "Memorise openings card by card and replay them against Stockfish.",
    passRule: "Finish an Opening vs Stockfish with 0 mistakes or score 100% on a drill.",
  },
  {
    num: 7,
    id: "gambits",
    icon: "🎁",
    title: "15 Gambits",
    navLabel: "7. 🎁 Gambits",
    desc: "Master sacrifices, compensation, dangers, and when to retreat.",
    passRule: "Finish a Gambit vs Stockfish with 0 mistakes or score 100% on a drill.",
  },
  {
    num: 8,
    id: "endgames",
    icon: "🏁",
    title: "Endgames & Trading",
    navLabel: "8. 🏁 Endgames",
    desc: "Convert winning endgames, hold draws, and master material tables.",
    passRule: "Score 100% on an Endgame or Material quiz.",
  },
  {
    num: 9,
    id: "games",
    icon: "🤖",
    title: "10 Engine Games",
    navLabel: "9. 🤖 Games",
    desc: "Replay complete Stockfish 19 games from memory.",
    passRule: "Complete any Engine Game in Play vs Stockfish with 0 mistakes.",
  },
  {
    num: 10,
    id: "brilliant",
    icon: "💎",
    title: "50 Brilliant Puzzles",
    navLabel: "10. 💎 Brilliant Puzzles",
    desc: "Solve 50 brilliant chess puzzles and memorize each one with its own memory palace.",
    passRule: "Score 100% on the Brilliant Puzzles quiz.",
  },
];

const STORAGE_KEY = "chessLevelsCompleted_v1";

function loadCompleted(): Record<string, boolean> {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") as Record<string, boolean>;
  } catch {
    return {};
  }
}

interface LevelCtx {
  completed: Record<string, boolean>;
  isCompleted: (id: LevelId) => boolean;
  isUnlocked: (id: string) => boolean;
  completeLevel: (id: LevelId) => void;
  resetLevels: () => void;
  justUnlocked: LevelDef | null;
  dismissUnlock: () => void;
}

const Ctx = createContext<LevelCtx>({
  completed: {},
  isCompleted: () => false,
  isUnlocked: () => true,
  completeLevel: () => {},
  resetLevels: () => {},
  justUnlocked: null,
  dismissUnlock: () => {},
});

export function LevelProvider({ children }: { children: ReactNode }) {
  const [completed, setCompleted] = useState<Record<string, boolean>>(loadCompleted);
  const [justUnlocked, setJustUnlocked] = useState<LevelDef | null>(null);

  const isCompleted = useCallback((id: LevelId) => Boolean(completed[id]), [completed]);

  const isUnlocked = useCallback(
    (id: string) => {
      const idx = LEVELS.findIndex((l) => l.id === id);
      if (idx === -1) return true; // home, sandbox
      if (idx === 0) return true; // Level 1 always open
      return Boolean(completed[LEVELS[idx - 1].id]);
    },
    [completed],
  );

  const completeLevel = useCallback((id: LevelId) => {
    setCompleted((prev) => {
      if (prev[id]) return prev;
      const next = { ...prev, [id]: true };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      const idx = LEVELS.findIndex((l) => l.id === id);
      if (idx >= 0 && idx + 1 < LEVELS.length) {
        setJustUnlocked(LEVELS[idx + 1]);
      }
      sound.play("promote");
      return next;
    });
  }, []);

  const resetLevels = useCallback(() => {
    setCompleted({});
    setJustUnlocked(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  return (
    <Ctx.Provider
      value={{
        completed,
        isCompleted,
        isUnlocked,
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

export function useLevels() {
  return useContext(Ctx);
}
