import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { type BoardThemeId, type LabThemeId, type PieceThemeId } from "../data/pieceAssets";
import { sound } from "./sound";

const PIECE_KEY = "chessPieceTheme_v2";
const BOARD_KEY = "chessBoardTheme_v2";
const LAB_KEY = "chessLabTheme_v2";

interface ChessThemeCtx {
  labTheme: LabThemeId;
  setLabTheme: (t: LabThemeId) => void;
  pieceTheme: PieceThemeId;
  setPieceTheme: (t: PieceThemeId) => void;
  boardTheme: BoardThemeId;
  setBoardTheme: (t: BoardThemeId) => void;
}

const Ctx = createContext<ChessThemeCtx>({
  labTheme: "swamp",
  setLabTheme: () => {},
  pieceTheme: "swamp",
  setPieceTheme: () => {},
  boardTheme: "swamp",
  setBoardTheme: () => {},
});

function readLabTheme(): LabThemeId {
  try {
    const v = localStorage.getItem(LAB_KEY);
    if (v === "wood" || v === "swamp") return v;
  } catch {
    /* ignore */
  }
  return "swamp";
}

function readPieceTheme(): PieceThemeId {
  try {
    const v = localStorage.getItem(PIECE_KEY);
    if (
      v === "swamp" ||
      v === "wood" ||
      v === "staunton" ||
      v === "modern" ||
      v === "royal" ||
      v === "ocean" ||
      v === "neon" ||
      v === "glyph"
    ) {
      return v;
    }
  } catch {
    /* ignore */
  }
  return "swamp";
}

function readBoardTheme(): BoardThemeId {
  try {
    const v = localStorage.getItem(BOARD_KEY);
    if (
      v === "swamp" ||
      v === "wood" ||
      v === "emerald" ||
      v === "walnut" ||
      v === "slate" ||
      v === "indigo"
    ) {
      return v;
    }
  } catch {
    /* ignore */
  }
  return "swamp";
}

export function ChessThemeProvider({ children }: { children: ReactNode }) {
  const [labTheme, setLabState] = useState<LabThemeId>(readLabTheme);
  const [pieceTheme, setPieceState] = useState<PieceThemeId>(readPieceTheme);
  const [boardTheme, setBoardState] = useState<BoardThemeId>(readBoardTheme);

  useEffect(() => {
    sound.configure({ profile: labTheme });
  }, [labTheme]);

  const setLabTheme = (t: LabThemeId) => {
    setLabState(t);
    // Sync board & piece theme cleanly when switching between the two signature lab themes
    setBoardState(t);
    setPieceState(t);
    try {
      localStorage.setItem(LAB_KEY, t);
      localStorage.setItem(BOARD_KEY, t);
      localStorage.setItem(PIECE_KEY, t);
    } catch {
      /* ignore */
    }
  };

  const setPieceTheme = (t: PieceThemeId) => {
    setPieceState(t);
    try {
      localStorage.setItem(PIECE_KEY, t);
    } catch {
      /* ignore */
    }
  };

  const setBoardTheme = (t: BoardThemeId) => {
    setBoardState(t);
    try {
      localStorage.setItem(BOARD_KEY, t);
    } catch {
      /* ignore */
    }
  };

  return (
    <Ctx.Provider value={{ labTheme, setLabTheme, pieceTheme, setPieceTheme, boardTheme, setBoardTheme }}>
      {children}
    </Ctx.Provider>
  );
}

export function useChessTheme() {
  return useContext(Ctx);
}
