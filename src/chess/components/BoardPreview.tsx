import { useMemo, useState } from "react";
import { Chess } from "chess.js";
import Board, { type Hl } from "./Board";
import { Btn } from "./ui";
import { fenToMap } from "../lib/util";
import { playMoveSound } from "../lib/sound";

export default function BoardPreview({
  fen,
  sol,
  highlights = {},
  maxWidth = 280,
}: {
  fen: string;
  sol?: string;
  highlights?: Record<string, Hl>;
  maxWidth?: number;
}) {
  const [played, setPlayed] = useState(false);

  const { currentFen, currentHl, san } = useMemo(() => {
    const g = new Chess(fen);
    if (!played || !sol) {
      return { currentFen: g.fen(), currentHl: highlights, san: sol ?? "" };
    }
    const m = g.move(sol);
    return {
      currentFen: g.fen(),
      currentHl: { ...highlights, [m.from]: "last", [m.to]: "good" } as Record<string, Hl>,
      san: m.san,
    };
  }, [fen, sol, played, highlights]);

  const toggleMove = () => {
    if (!played && sol) {
      const g = new Chess(fen);
      const m = g.move(sol);
      playMoveSound(m);
    }
    setPlayed((v) => !v);
  };

  return (
    <div className="mb-3 rounded-xl border border-slate-700/80 bg-slate-900/60 p-3">
      <Board pieces={fenToMap(currentFen)} highlights={currentHl} maxWidth={maxWidth} />
      {sol && (
        <div className="mt-2.5 flex items-center justify-between gap-2">
          <span className="font-mono text-xs text-slate-300">
            {played ? `Played: ${san}` : `${new Chess(fen).turn() === "w" ? "White" : "Black"} to move`}
          </span>
          <Btn kind={played ? "base" : "primary"} onClick={toggleMove}>
            {played ? "↺ Reset" : `▶ Play ${san}`}
          </Btn>
        </div>
      )}
    </div>
  );
}
