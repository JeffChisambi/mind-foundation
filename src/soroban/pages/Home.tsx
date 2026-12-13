import { LESSONS } from '../lib/lessons';
import { getProgress, getSorobanLevels, isSectionUnlocked } from '../lib/progress';
import SorobanBoard from '../components/SorobanBoard';

const SECTIONS: { id: string; title: string; icon: string; color: string; desc: string }[] = [
  { id: 'basics', title: 'Soroban Basics', icon: '🧮', color: 'from-amber-500 to-orange-500', desc: 'Learn the board, bead values, and how to build a mental soroban.' },
  { id: 'addition', title: 'Addition', icon: '➕', color: 'from-emerald-500 to-teal-500', desc: 'Direct add, friends of 5, friends of 10, and combination carries.' },
  { id: 'subtraction', title: 'Subtraction', icon: '➖', color: 'from-sky-500 to-blue-500', desc: 'Direct subtract, borrows, and the mirror complement rules.' },
  { id: 'multiplication', title: 'Multiplication', icon: '✖️', color: 'from-violet-500 to-fuchsia-500', desc: '1-digit to multi-digit products and speed patterns.' },
  { id: 'division', title: 'Division', icon: '➗', color: 'from-rose-500 to-orange-500', desc: 'Short division, 2-digit divisors, decimals, and verification.' },
];

export default function Home({ go }: { go: (p: string) => void }) {
  const prog = getProgress();
  const levels = getSorobanLevels();
  const doneCount = LESSONS.filter((l) => prog.lessonsDone[l.id]).length;

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl border border-amber-400/20 bg-gradient-to-br from-amber-600/20 via-slate-900 to-orange-600/10 p-6 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-block rounded-full bg-amber-400/15 border border-amber-400/25 px-3 py-1 text-xs font-semibold tracking-wider text-amber-200 uppercase">
              Mental Soroban · Anzan
            </span>
            <h1 className="mt-4 text-4xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              Lightning math with a{' '}
              <span className="bg-gradient-to-r from-amber-300 to-orange-300 bg-clip-text text-transparent">mental abacus</span>
            </h1>
            <p className="mt-4 text-slate-300 text-lg leading-relaxed max-w-xl">
              Learn the soroban rules used by rapid mental calculators — then train with timed drills. Add, subtract, multiply,
              and divide large numbers by seeing the beads move in your mind.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={() => go('learn')} className="rounded-xl bg-amber-400 hover:bg-amber-300 px-6 py-3 font-bold text-slate-900">
                Start lessons
              </button>
              <button
                onClick={() => levels.basics && go('drill')}
                disabled={!levels.basics}
                title={levels.basics ? 'Open speed drills' : 'Complete the Basics lessons to unlock Speed Drills'}
                className={`rounded-xl px-6 py-3 font-bold transition ${levels.basics ? 'bg-white/10 hover:bg-white/15 text-white' : 'bg-white/5 text-slate-500 cursor-not-allowed'}`}
              >
                {levels.basics ? 'Open speed drills' : '🔒 Speed drills (complete Basics)'}
              </button>
            </div>
            <div className="mt-5 flex flex-wrap gap-4 text-sm text-slate-400">
              <span><b className="text-white">{doneCount}</b> / {LESSONS.length} lessons completed</span>
              <span><b className="text-white">{prog.totalDrills}</b> drills run</span>
              {prog.totalDrills > 0 && <span><b className="text-white">{Math.round((prog.totalCorrect / Math.max(1, prog.totalDrills)) * 100)}%</b> drill accuracy (avg)</span>}
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
            <div className="text-xs uppercase tracking-wider text-slate-400 mb-3">The mental board — showing 1,234,567</div>
            <SorobanBoard value={1234567} columns={7} />
            <p className="mt-3 text-sm text-slate-400">
              Each column is one digit. Top bead = 5, bottom beads = 1 each. Mental calculators visualize this board and move the beads in their mind.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Curriculum</h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {SECTIONS.map((s) => {
            const lessons = LESSONS.filter((l) => l.section === s.id);
            const done = lessons.filter((l) => prog.lessonsDone[l.id]).length;
            const unlocked = isSectionUnlocked(s.id);
            return (
              <button
                key={s.id}
                onClick={() => unlocked && go(`learn:${s.id}`)}
                disabled={!unlocked}
                className={`group text-left rounded-2xl border border-white/10 bg-slate-900/70 p-5 transition ${
                  unlocked ? 'hover:border-white/25 hover:-translate-y-0.5' : 'opacity-55 cursor-not-allowed'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${s.color} grid place-items-center text-2xl shadow-lg`}>{unlocked ? s.icon : '🔒'}</div>
                  <span className="text-xs font-semibold text-slate-400">{done}/{lessons.length} done</span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-white">{s.title}</h3>
                <p className="mt-1 text-sm text-slate-400 min-h-[40px]">{unlocked ? s.desc : 'Complete the previous section to unlock this one.'}</p>
                <div className="mt-4 h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className={`h-full bg-gradient-to-r ${s.color}`} style={{ width: `${lessons.length ? (done / lessons.length) * 100 : 0}%` }} />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-white/10 bg-slate-900/50 p-5">
        <h2 className="text-base font-bold text-white">How to practice (the fast path)</h2>
        <ol className="mt-3 grid gap-3 sm:grid-cols-2 text-sm text-slate-300 list-decimal list-inside">
          <li><b className="text-slate-100">Learn the bead rules.</b> Master friends of 5 and friends of 10 until you don't think — you just see the move.</li>
          <li><b className="text-slate-100">Drill one rule at a time.</b> Use the lesson drill until it feels automatic.</li>
          <li><b className="text-slate-100">Go left to right.</b> Build the answer in the order you say it. This is the mental-soroban advantage.</li>
          <li><b className="text-slate-100">Race the timer.</b> Speed comes after accuracy. Use timed drills and flash anzan to push pace.</li>
        </ol>
      </section>
    </div>
  );
}
