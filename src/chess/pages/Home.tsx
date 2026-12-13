import { Btn, Card, H, Tag } from "../components/ui";
import { LEVELS, useLevels } from "../lib/levels";
import { readStats } from "../lib/util";

const LABELS: Record<string, string> = {
  squares: "Square drills",
  pieceWhere: "Piece → square",
  pieceSetup: "Board set-ups",
  pieceWhat: "Square → piece",
  opening: "Opening recall",
  ifthen: "If-then doors",
  openNext: "Next-move drills",
  openName: "Name the opening",
  openPurpose: "Opening purposes",
  openEnd: "Endgame plans",
  gambitRetreat: "Gambit retreats",
  gambitGive: "Gambit give/get",
  gambitDanger: "Gambit dangers",
  rulesq: "Rule of Square",
  colour: "Square colour",
  wrongrook: "Wrong rook pawn",
  opposition: "Opposition",
  keysq: "Key squares",
  knightdist: "Knight distance",
  queencut: "Queen cut-off",
  formulaOther: "Bridge / Coop / Philidor",
  tacticPuzzle: "Tactic puzzles",
  tacName: "Tactic names",
  tacCreate: "Tactic creation",
  tacSpot: "Tactic spotting",
  tacEscape: "Tactic escapes",
  endPuzzle: "Endgame positions",
  endResult: "Endgame results",
  endKey: "Endgame ideas",
  rules: "Trading / tactic rules",
  game: "Game recall",
  cards: "Flashcards",
  formula: "Formula cards",
  atlas: "Major system cards",
};

export default function Home({ go }: { go: (p: string) => void }) {
  const stats = readStats();
  const entries = Object.entries(stats);
  const { isCompleted, isUnlocked, resetLevels } = useLevels();
  const completedCount = LEVELS.filter((l) => isCompleted(l.id)).length;

  return (
    <div className="space-y-6">
      <H sub="Master the chessboard in strict order. Complete each level with 100% accuracy to unlock the next.">
        Chess Major System Memory Lab
      </H>

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <div className="font-bold text-lg text-[var(--chess-accent)]">
              Campaign Progress: {completedCount} / {LEVELS.length} Levels Mastered
            </div>
            <div className="text-xs text-[var(--chess-ink-dim)]">
              Sandbox is always open for free experimentation.
            </div>
          </div>
          <div className="flex gap-2">
            <Btn kind="primary" onClick={() => go("sandbox")}>
              🧪 Open Sandbox
            </Btn>
            {completedCount > 0 && (
              <Btn onClick={resetLevels}>↺ Reset levels</Btn>
            )}
          </div>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-black/30">
          <div
            className="h-full rounded-full bg-[var(--chess-accent)] transition-all duration-300"
            style={{ width: `${(completedCount / LEVELS.length) * 100}%` }}
          />
        </div>
      </Card>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {LEVELS.map((lvl) => {
          const done = isCompleted(lvl.id);
          const open = isUnlocked(lvl.id);
          return (
            <button
              key={lvl.id}
              type="button"
              disabled={!open}
              onClick={() => open && go(lvl.id)}
              className={`text-left transition ${open ? "cursor-pointer" : "cursor-not-allowed opacity-60"}`}
            >
              <Card
                className={`h-full flex flex-col justify-between transition ${
                  open ? "hover:ring-2 hover:ring-[var(--chess-accent)]" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-xs font-bold uppercase text-[var(--chess-accent)]">
                      Level {lvl.num}
                    </span>
                    {done ? (
                      <Tag color="green">✔ 100% Mastered</Tag>
                    ) : open ? (
                      <Tag color="amber">▶ Unlocked</Tag>
                    ) : (
                      <Tag color="red">🔒 Locked</Tag>
                    )}
                  </div>
                  <div className="font-bold text-lg text-white">
                    {lvl.icon} {lvl.title}
                  </div>
                  <div className="text-sm text-slate-300 mt-1">{lvl.desc}</div>
                </div>
                <div className="mt-3 pt-2 border-t border-white/10 text-xs text-[var(--chess-ink-dim)]">
                  {open
                    ? `To pass: ${lvl.passRule}`
                    : `Complete Level ${lvl.num - 1} (${LEVELS[lvl.num - 2].title}) with 100% to unlock.`}
                </div>
              </Card>
            </button>
          );
        })}
      </div>

      <Card>
        <h3 className="font-bold text-amber-300 mb-2">Your drill stats</h3>
        {entries.length === 0 ? (
          <div className="text-sm text-slate-400">No drills yet – start with Level 1 (64 Square Images).</div>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2 text-sm">
            {entries.map(([k, v]) => (
              <div key={k} className="rounded-xl bg-black/25 p-2.5">
                <div className="text-slate-300">{LABELS[k] || k}</div>
                <div className="font-bold text-[var(--chess-accent)]">
                  {v.ok}/{v.total}{" "}
                  <span className="text-slate-400 font-normal">({Math.round((100 * v.ok) / v.total)}%)</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
