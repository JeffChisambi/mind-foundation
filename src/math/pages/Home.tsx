import { ACCENTS, PegStrip, ProgressBar, type AccentKey } from '../components/ui';
import { masteredCount } from '../lib/progress';

import { MATH_LEVELS, useMathLevels, type MathLevelId } from '../lib/levels';

export type PageId = 'home' | 'major' | 'squares' | 'squaresPalace' | 'cubes' | 'cubesPalace' | 'linearAlgebraPalace' | 'calculusPalace' | 'times' | 'primes' | 'powers';

interface Card {
  id: PageId;
  icon: string;
  title: string;
  desc: string;
  accent: AccentKey;
  count: () => [number, number];
}

const cards: Card[] = [
  { id: 'major', icon: '🧠', title: 'Major System', desc: 'Start here: the sound code, 110 peg words, converter and peg drills.', accent: 'violet', count: () => [masteredCount('pegs'), 110] },
  { id: 'squares', icon: '²', title: 'Squares 1–100', desc: 'n² as pictures. Six drill types, from number → answer to words → root.', accent: 'indigo', count: () => [masteredCount('squares'), 100] },
  { id: 'cubes', icon: '∛', title: 'Cube Roots', desc: 'Cubes n³ with whole-number roots, plus decimal ∛n for every n up to 100.', accent: 'emerald', count: () => [masteredCount('cubes') + masteredCount('cuberoots'), 200] },
  { id: 'times', icon: '✖️', title: 'Times Tables', desc: 'A level path from 1×1 to 100×100, built on peg-word products.', accent: 'amber', count: () => [masteredCount('times'), 5050] },
  { id: 'primes', icon: '🔢', title: 'Prime Numbers', desc: 'The 25 primes below 100: story chain, prime-or-not and recital drills.', accent: 'rose', count: () => [masteredCount('primes', 'pr-'), 25] },
  { id: 'powers', icon: '⚡', title: 'Powers of 2, 3, 5', desc: 'Every power up to the 20th, from 2 → 1,048,576 to 5²⁰.', accent: 'cyan', count: () => [masteredCount('powers'), 60] },
];

export default function Home({ go }: { go: (p: PageId) => void }) {
  const { completed, isCompleted, isUnlocked, resetLevels } = useMathLevels();
  const pct = Math.round((completed.length / MATH_LEVELS.length) * 100);
  return (
    <div>
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-600/30 via-slate-900 to-cyan-600/20 p-6 sm:p-10 mb-8">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wider text-violet-200 uppercase">Mental-math memory trainer</span>
          <h1 className="mt-4 text-4xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Memorise numbers with <span className="bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent">pictures</span>
          </h1>
          <p className="mt-4 text-slate-300 text-lg leading-relaxed">
            The Major System turns digits into consonant sounds, and sounds into words. Squares, cubes, primes, powers and giant times tables become
            vivid images you can’t forget — then drills lock them in.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={() => go('major')} className="rounded-xl bg-violet-500 hover:bg-violet-400 px-6 py-3 font-bold text-white">Learn the system</button>
            <button onClick={() => go('squaresPalace')} className="rounded-xl bg-indigo-500 hover:bg-indigo-400 px-6 py-3 font-bold text-white">🏛️ Squares Palace</button>
            <button onClick={() => go('cubesPalace')} className="rounded-xl bg-cyan-600 hover:bg-cyan-500 px-6 py-3 font-bold text-white">🧊 Cubes Palace</button>
            <button onClick={() => go('linearAlgebraPalace')} className="rounded-xl bg-violet-600 hover:bg-violet-500 px-6 py-3 font-bold text-white">📐 Linear Algebra Palace</button>
            <button onClick={() => go('calculusPalace')} className="rounded-xl bg-rose-600 hover:bg-rose-500 px-6 py-3 font-bold text-white">∫ Calculus Palace</button>
            {isUnlocked('squares') ? (
              <button onClick={() => go('squares')} className="rounded-xl bg-white/10 hover:bg-white/20 px-6 py-3 font-bold text-white">Jump to squares</button>
            ) : (
              <button
                type="button"
                disabled
                title="Complete Level 1 (Major System) with 100% accuracy to unlock Squares"
                className="rounded-xl bg-white/5 px-6 py-3 font-bold text-slate-500 cursor-not-allowed"
              >
                🔒 Squares locked
              </button>
            )}
          </div>
        </div>
        <div className="mt-8 rounded-2xl bg-slate-950/60 border border-white/10 p-4 sm:p-5 max-w-xl">
          <div className="text-xs uppercase tracking-wider text-slate-400 mb-3">Example: 12² = 144</div>
          <div className="flex flex-wrap items-center gap-3">
            <PegStrip digits="12" size="lg" />
            <span className="text-2xl text-slate-400">²  =</span>
            <PegStrip digits="144" size="lg" />
          </div>
          <p className="mt-3 text-sm text-slate-400">A <b className="text-slate-200">tin</b> flattened by a <b className="text-slate-200">tire</b> tangled in <b className="text-slate-200">hair</b>.</p>
        </div>
      </section>

      <div className="mb-6 rounded-2xl border border-white/10 bg-slate-900/70 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <h2 className="text-base font-extrabold text-white">
              Level Progression — {completed.length} / {MATH_LEVELS.length} Mastered
            </h2>
            <p className="text-xs text-slate-400">
              Complete each level’s drill with 100% accuracy (or a 10-streak in endless mode) to unlock the next program.
            </p>
          </div>
          {completed.length > 0 && (
            <button
              type="button"
              onClick={resetLevels}
              className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white transition"
            >
              Reset levels
            </button>
          )}
        </div>
        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-violet-500 to-emerald-400 transition-all" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Training programs</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => {
          const a = ACCENTS[c.accent];
          const [m, t] = c.count();
          const level = MATH_LEVELS.find((l) => l.id === c.id);
          const unlocked = isUnlocked(c.id);
          const done = isCompleted(c.id as MathLevelId);
          return (
            <button
              key={c.id}
              type="button"
              disabled={!unlocked}
              onClick={() => unlocked && go(c.id)}
              className={`group text-left rounded-2xl border p-5 transition ${
                !unlocked
                  ? 'border-white/5 bg-slate-900/40 opacity-55 cursor-not-allowed'
                  : 'border-white/10 bg-slate-900/70 hover:border-white/30 hover:-translate-y-0.5'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${a.grad} grid place-items-center text-2xl text-white shadow-lg`}>{c.icon}</div>
                <div className="flex flex-col items-end gap-1">
                  {level && (
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Level {level.order}
                    </span>
                  )}
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      done
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                        : unlocked
                        ? 'bg-violet-500/20 text-violet-200 border border-violet-400/30'
                        : 'bg-white/5 text-slate-400 border border-white/10'
                    }`}
                  >
                    {done ? '✔ Mastered' : unlocked ? '▶ Unlocked' : '🔒 Locked'}
                  </span>
                </div>
              </div>
              <h3 className="mt-4 text-xl font-bold text-white">{c.title}</h3>
              <p className="mt-1 text-sm text-slate-400 min-h-10">{c.desc}</p>
              <div className="mt-4 flex justify-between text-xs text-slate-400 mb-1">
                <span>Mastered</span>
                <span>{m.toLocaleString()} / {t.toLocaleString()}</span>
              </div>
              <ProgressBar value={m} max={t} accent={a} />
              {level && (
                <p className="mt-3 border-t border-white/5 pt-2.5 text-xs text-slate-500">
                  Pass: {level.passRule}
                </p>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-8 rounded-2xl border border-white/10 bg-slate-900/50 p-5 text-sm text-slate-400 leading-relaxed">
        <b className="text-slate-200">Suggested routine:</b> (1) learn the ten consonant sounds and drill the pegs until they’re instant, (2) study ten cards of one program,
        (3) cover the answers and self-test, (4) run a 20-question drill, (5) repeat daily — the trainer keeps showing the facts you miss most.
        Progress is saved in this browser.
      </div>
    </div>
  );
}
