import { useMemo, useState } from "react";
import { Chess } from "chess.js";
import LineTrainer from "../components/LineTrainer";
import PalaceView from "../components/PalaceView";
import { Btn, Card, H, Tag } from "../components/ui";
import games from "../data/games.json";
import { slot } from "../data/core";
import { autoNote, moveStory } from "../lib/util";
import { useLevels } from "../lib/levels";

interface G { name: string; seed: string; moves: string[]; evals: (number | null)[]; result: string; }
const GAMES = games as G[];

function GameView({ g, idx, onPass }: { g: G; idx: number; onPass: () => void }) {
  const [tab, setTab] = useState<"learn" | "practice" | "palace">("learn");
  const sl = slot("gm", idx);
  const { notes, verbose } = useMemo(() => {
    const c = new Chess(); const notes: string[] = []; const verbose = g.moves.map((s, i) => { const m = c.move(s); notes.push(autoNote(m, i > 0 ? g.evals[i - 1] : null, g.evals[i])); return m; });
    return { notes, verbose };
  }, [g]);
  const swings = useMemo(() => g.moves.map((m, i) => ({ i, m, d: i > 0 && g.evals[i] !== null && g.evals[i - 1] !== null ? Math.abs((g.evals[i]! - g.evals[i - 1]!) / 100) : 0 })).sort((a, b) => b.d - a.d).slice(0, 4), [g]);
  const full = Math.ceil(g.moves.length / 2);
  const items = Array.from({ length: full }, (_, k) => {
    const a = verbose[2 * k], b = verbose[2 * k + 1];
    return { label: `Move ${k + 1}: ${a.san}${b ? "  " + b.san : ""}`, text: `${moveStory(a)}${b ? " Then " + moveStory(b) : ""}` };
  });
  const lastEval = g.evals.filter((e) => e !== null).slice(-1)[0] as number;
  return (
    <div className="space-y-4">
      <Card>
        <div className="flex flex-wrap gap-2 items-center"><h3 className="text-2xl font-extrabold text-amber-300">Game {idx + 1}: {g.name}</h3><Tag color="blue">{full} moves</Tag><Tag color="green">{g.result === "*" ? "engine eval " + (lastEval / 100).toFixed(2) : g.result}</Tag></div>
        <p className="text-sm text-slate-300 mt-1">Both sides played <b>Stockfish 19</b> moves (0.25s per move, run for this app). Book opening: <span className="font-mono">{g.seed}</span> – then engine moves only. The palace has one station per full move.</p>
        <div className="text-sm mt-2 text-slate-200">Biggest turning points: {swings.map((s) => <span key={s.i} className="mr-3">move {Math.floor(s.i / 2) + 1}{s.i % 2 ? "…" : "."} <b>{s.m}</b> ({s.d.toFixed(1)})</span>)}</div>
        <div className="text-xs text-slate-400 mt-2 font-mono leading-6 max-h-28 overflow-y-auto">{g.moves.map((m, i) => (i % 2 === 0 ? `${i / 2 + 1}. ` : "") + m).join(" ")}</div>
      </Card>
      <div className="flex flex-wrap gap-2">
        <Btn active={tab === "learn"} onClick={() => setTab("learn")}>📖 Learn move-by-move</Btn>
        <Btn active={tab === "practice"} onClick={() => setTab("practice")}>🎯 Play vs Stockfish</Btn>
        <Btn active={tab === "palace"} onClick={() => setTab("palace")}>🏛 Palace</Btn>
      </div>
      {tab === "learn" && (
        <LineTrainer
          key={"gl" + idx}
          moves={g.moves}
          notes={notes}
          evals={g.evals}
          sl={sl}
          perFull
          kind="game"
          initialMode="learn"
          opponentLabel="Stockfish 19"
          audioKey={`game-${idx}`}
        />
      )}
      {tab === "practice" && (
        <LineTrainer
          key={"gp" + idx}
          moves={g.moves}
          notes={notes}
          evals={g.evals}
          sl={sl}
          perFull
          kind="game"
          initialMode="recall"
          initialSide="w"
          opponentLabel="Stockfish 19"
          audioKey={`game-${idx}`}
          onPerfect={onPass}
        />
      )}
      {tab === "palace" && <PalaceView sl={sl} items={items} title={g.name} />}
    </div>
  );
}

export default function GamesPage() {
  const { completeLevel } = useLevels();
  const [sel, setSel] = useState(0);
  return (
    <div>
      <H sub="Ten full engine-vs-engine games across different openings. Learn them step by step, walk each palace, then replay from memory.">Top-Engine Games to Memorise</H>
      <div className="flex flex-wrap gap-2 mb-4">{GAMES.map((g, i) => <Btn key={i} active={sel === i} onClick={() => setSel(i)}>{i + 1}. {g.name}</Btn>)}</div>
      <GameView key={sel} g={GAMES[sel]} idx={sel} onPass={() => completeLevel("games")} />
    </div>
  );
}
