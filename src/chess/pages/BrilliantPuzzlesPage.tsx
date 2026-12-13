import { useMemo, useState } from "react";
import BoardPreview from "../components/BoardPreview";
import PalaceView from "../components/PalaceView";
import Puzzle from "../components/Puzzle";
import { MCQRunner, mkMC, type MCQ } from "../components/Quiz";
import { Btn, Card, Field, H, Tag } from "../components/ui";
import { BRILLIANT_PUZZLES } from "../data/brilliantPuzzles";
import { slot, shuffle } from "../data/core";
import { useLevels } from "../lib/levels";

type Tab = "solve" | "story" | "palace" | "quiz";

export default function BrilliantPuzzlesPage() {
  const { completeLevel } = useLevels();
  const [tab, setTab] = useState<Tab>("solve");
  const [sel, setSel] = useState(0);
  const [filter, setFilter] = useState("");

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return BRILLIANT_PUZZLES.map((p, i) => ({ p, i }));
    return BRILLIANT_PUZZLES.map((p, i) => ({ p, i })).filter(
      ({ p }) =>
        p.name.toLowerCase().includes(q) ||
        p.player.toLowerCase().includes(q) ||
        p.theme.toLowerCase().includes(q) ||
        p.year.includes(q),
    );
  }, [filter]);

  const p = BRILLIANT_PUZZLES[sel];
  const sl = slot("bp", p.id);

  const palaceItems = useMemo(
    () =>
      p.palace.map((s) => ({
        label: s.label,
        text: s.text,
      })),
    [p],
  );


  const buildQuiz = (): MCQ[] => {
    const out: MCQ[] = [];
    BRILLIANT_PUZZLES.forEach((x) => {
      const others = (f: (t: typeof x) => string) =>
        shuffle(BRILLIANT_PUZZLES.filter((y) => y.id !== x.id))
          .slice(0, 3)
          .map(f);
      out.push(
        mkMC(
          "brilliantName",
          <span>
            Which brilliant puzzle is this? <b>{x.theme}</b> — {x.player} ({x.year})
          </span>,
          x.name,
          others((y) => y.name),
          x.img,
        ),
      );
      out.push(
        mkMC(
          "brilliantMove",
          <span>
            What is the brilliant move in <b>{x.name}</b>?
          </span>,
          x.sol,
          others((y) => y.sol),
          `${x.hint} ${x.img}`,
        ),
      );
      out.push(
        mkMC(
          "brilliantTheme",
          <span>
            What is the theme of <b>{x.name}</b>?
          </span>,
          x.theme,
          others((y) => y.theme),
          x.explain,
        ),
      );
      out.push(
        mkMC(
          "brilliantImage",
          <span>
            Which puzzle matches this memory image? <span className="text-base">{x.img}</span>
          </span>,
          x.name,
          others((y) => y.name),
          x.theme,
        ),
      );
    });
    return out;
  };

  const selectPuzzle = (i: number) => {
    setSel(i);
    setTab((t) => (t === "quiz" ? "solve" : t));
  };

  return (
    <div className="space-y-4">
      <H
        sub="50 brilliant chess puzzles — famous game brilliancies, classic traps, and timeless tactics. Each puzzle has its own memory palace to help you memorize the idea, the move, and the story."
      >
        Brilliant Puzzles (50)
      </H>

      <div className="flex flex-wrap gap-2">
        <Btn active={tab === "solve"} onClick={() => setTab("solve")}>♟ Solve</Btn>
        <Btn active={tab === "story"} onClick={() => setTab("story")}>📖 Story & Mnemonic</Btn>
        <Btn active={tab === "palace"} onClick={() => setTab("palace")}>🏛 Memory Palace</Btn>
        <Btn active={tab === "quiz"} onClick={() => setTab("quiz")}>🧪 Quiz</Btn>
      </div>

      {tab !== "quiz" && (
        <div className="grid lg:grid-cols-[320px_minmax(0,1fr)] gap-4">
          <Card className="max-h-[72vh] overflow-y-auto">
            <div className="sticky top-0 bg-slate-900/95 pb-2 z-10">
              <div className="text-xs uppercase tracking-widest text-slate-400 mb-2">Puzzle library</div>
              <input
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                placeholder="Filter by name, player, theme..."
                className="w-full rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-amber-400"
              />
              <div className="mt-2 text-xs text-slate-400">{filtered.length} / {BRILLIANT_PUZZLES.length} shown</div>
            </div>
            <div className="space-y-1.5 mt-2">
              {filtered.map(({ p: x, i }) => (
                <button
                  key={x.id}
                  type="button"
                  onClick={() => selectPuzzle(i)}
                  className={`w-full text-left rounded-xl border px-3 py-2 transition ${
                    sel === i
                      ? "border-amber-400/60 bg-amber-400/10"
                      : "border-slate-700 bg-slate-900/60 hover:border-slate-500"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-slate-100">
                      <span className="text-amber-300 mr-1">{x.id + 1}.</span>
                      {x.name}
                    </span>
                    <span className="text-[10px] text-slate-400">{x.year}</span>
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{x.player}</div>
                  <div className="text-[11px] text-fuchsia-300 mt-0.5">{x.theme}</div>
                </button>
              ))}
              {filtered.length === 0 && (
                <div className="text-sm text-slate-400 py-4 text-center">No puzzles match that filter.</div>
              )}
            </div>
          </Card>

          <div className="space-y-4 min-w-0">
            <Card>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-2xl font-extrabold text-amber-300">
                  {p.id + 1}. {p.name}
                </h3>
                <Tag color="blue">{p.year}</Tag>
                <Tag color="purple">{p.theme}</Tag>
              </div>
              <div className="text-sm text-slate-300 mt-1">{p.player}</div>
              <div className="text-xs text-slate-400 mt-0.5">{p.place}</div>
              <div className="mt-3 flex flex-wrap gap-2">
                <Btn onClick={() => setSel((sel - 1 + BRILLIANT_PUZZLES.length) % BRILLIANT_PUZZLES.length)}>◀ Prev</Btn>
                <Btn kind="primary" onClick={() => setSel((sel + 1) % BRILLIANT_PUZZLES.length)}>Next ▶</Btn>
                <span className="text-xs text-slate-400 self-center ml-1">Puzzle {sel + 1} / {BRILLIANT_PUZZLES.length}</span>
              </div>
            </Card>

            {tab === "solve" && (
              <Card>
                <div className="text-sm font-semibold text-slate-200 mb-2">Solve this puzzle</div>
                <p className="text-xs text-slate-400 mb-3">
                  Find the brilliant move. The board below shows the real position — play the key move.
                </p>
                <Puzzle
                  key={p.id}
                  items={[
                    {
                      title: `${p.name} — ${p.player}`,
                      fen: p.fen,
                      sol: p.sol,
                      hint: p.hint,
                      explain: p.explain,
                    },
                  ]}
                  kind="brilliantPuzzle"
                />
                <div className="mt-4 grid md:grid-cols-2 gap-3">
                  <Field label="💡 Hint">{p.hint}</Field>
                  <Field label="✅ Solution">{p.sol}</Field>
                </div>
              </Card>
            )}

            {tab === "story" && (
              <div className="space-y-3">
                <Card>
                  <div className="text-sm font-semibold text-amber-300 mb-2">📖 The story</div>
                  <div className="space-y-2">
                    <Field label="🎭 The moment">{p.explain}</Field>
                    <Field label="🎯 Theme">{p.theme}</Field>
                    <Field label="🧠 Memory image" color="text-fuchsia-300">{p.img}</Field>
                    <Field label="🔑 Brilliant move">{p.sol}</Field>
                  </div>
                </Card>
                <Card>
                  <div className="text-sm font-semibold text-slate-200 mb-2">Position</div>
                  <div className="max-w-[420px]">
                    <BoardPreview fen={p.fen} />
                  </div>
                  <div className="text-xs text-slate-400 mt-2">FEN: <span className="font-mono text-slate-300">{p.fen}</span></div>
                </Card>
              </div>
            )}

            {tab === "palace" && (
              <div className="space-y-3">
                <Card className="bg-indigo-950/30 border-indigo-400/30">
                  <div className="text-sm text-indigo-200">
                    <span className="font-semibold">How to use this palace:</span> walk through the stations in order.
                    At each station, picture the <i>weird object</i> and the <i>chess story</i> together. The stranger the
                    mental movie, the better it sticks. This palace is designed to help you remember <b>{p.name}</b> —
                    the player, the idea, the move, and the lesson.
                  </div>
                </Card>
                <PalaceView sl={sl} title={`${p.name} — Memory Palace`} items={palaceItems} />
                <Card>
                  <div className="text-sm font-semibold text-slate-200 mb-2">Quick recall cue</div>
                  <p className="text-slate-200 text-sm">{p.img}</p>
                  <p className="text-xs text-slate-400 mt-2">Brilliant move: <span className="font-mono text-emerald-300">{p.sol}</span></p>
                </Card>
              </div>
            )}
          </div>
        </div>
      )}

      {tab === "quiz" && (
        <div className="space-y-4">
          <Card className="bg-emerald-950/20 border-emerald-500/30">
            <div className="text-sm text-emerald-200">
              Quiz yourself on all 50 brilliant puzzles. A perfect score (100%) completes the Brilliant Puzzles level.
            </div>
          </Card>
          <MCQRunner
            build={buildQuiz}
            count={15}
            title="Brilliant Puzzles quiz"
            onPerfect={() => completeLevel("brilliant")}
          />
        </div>
      )}
    </div>
  );
}
