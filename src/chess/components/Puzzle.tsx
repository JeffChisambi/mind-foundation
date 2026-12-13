import { useMemo, useState } from "react";
import { Chess } from "chess.js";
import Board, { type Hl } from "./Board";
import { Btn, Card } from "./ui";
import { fenToMap, record } from "../lib/util";
import { playMoveSound, playWrongSound } from "../lib/sound";

export interface PuzzleItem {
  title: string;
  fen: string;
  sol: string;
  hint?: string;
  explain?: string;
}

export default function Puzzle({ items, kind }: { items: PuzzleItem[]; kind: string }) {
  const [i, setI] = useState(0);
  const it = items[i];
  const [sel, setSel] = useState<string | null>(null);
  const [res, setRes] = useState<"" | "ok" | "bad">("");
  const [hint, setHint] = useState(false);

  const game = useMemo(() => new Chess(it.fen), [it.fen]);
  const solMove = useMemo(() => new Chess(it.fen).move(it.sol), [it.fen, it.sol]);

  const activeFen = res === "ok" ? solMove.after : it.fen;
  const activeGame = useMemo(() => new Chess(activeFen), [activeFen]);
  const checkSquare = useMemo(() => {
    if (!activeGame.inCheck()) return null;
    const t = activeGame.turn();
    for (const row of activeGame.board()) {
      for (const p of row) if (p && p.type === "k" && p.color === t) return p.square;
    }
    return null;
  }, [activeGame]);
  const isMate = activeGame.isCheckmate();

  const hl: Record<string, Hl> = {};
  if (sel && res !== "ok") {
    hl[sel] = "sel";
    game.moves({ square: sel as never, verbose: true }).forEach((m) => (hl[m.to] = "move"));
  }
  if (res === "ok") {
    hl[solMove.from] = "last";
    hl[solMove.to] = "good";
  }
  if (hint && res !== "ok") hl[solMove.from] = "hint";

  const click = (sq: string) => {
    if (res === "ok") return;
    if (sel && sel !== sq) {
      const m = game.moves({ square: sel as never, verbose: true }).find((x) => x.to === sq);
      if (m) {
        const ok = m.from === solMove.from && m.to === solMove.to;
        if (ok) playMoveSound(solMove);
        else playWrongSound();
        record(kind, ok);
        setRes(ok ? "ok" : "bad");
        setSel(null);
        return;
      }
    }
    const p = fenToMap(it.fen)[sq];
    setSel(p && p[0] === game.turn() ? sq : null);
    setRes("");
  };

  const showAnswer = () => {
    if (res !== "ok") playMoveSound(solMove);
    setRes("ok");
    setSel(null);
  };

  const next = () => {
    setI((i + 1) % items.length);
    setSel(null);
    setRes("");
    setHint(false);
  };

  return (
    <div className="grid md:grid-cols-[minmax(0,420px)_1fr] gap-4">
      <Board
        pieces={fenToMap(activeFen)}
        onSquare={click}
        highlights={hl}
        checkSquare={checkSquare}
        isMate={isMate}
        maxWidth={420}
      />
      <Card>
        <div className="text-xs text-slate-400">
          Puzzle {i + 1}/{items.length} · {game.turn() === "w" ? "White" : "Black"} to move
        </div>
        <div className="text-lg font-bold text-amber-300 mt-1">
          {hint || res ? it.title : "Find the best move"}
        </div>
        {it.hint && hint && <div className="text-sm text-slate-300 mt-1">💡 {it.hint}</div>}
        {res === "bad" && (
          <div className="mt-2 text-rose-300 font-semibold">
            ✘ Not the best move – look again for the pattern.
          </div>
        )}
        {res === "ok" && (
          <div className="mt-2 text-emerald-300 font-semibold">
            ✔ {solMove.san} – correct!
            {it.explain && <div className="text-slate-200 font-normal mt-1">{it.explain}</div>}
          </div>
        )}
        <div className="flex gap-2 mt-3 flex-wrap">
          <Btn onClick={() => setHint(true)}>💡 Hint</Btn>
          <Btn onClick={showAnswer}>👁 Show answer</Btn>
          <Btn kind="primary" onClick={next}>
            Next ▶
          </Btn>
        </div>
      </Card>
    </div>
  );
}
