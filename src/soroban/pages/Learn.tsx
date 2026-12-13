import { useEffect, useMemo, useState } from 'react';
import { LESSONS } from '../lib/lessons';
import type { Lesson } from '../lib/types';
import { getProgress, isLessonUnlocked } from '../lib/progress';
import SorobanBoard from '../components/SorobanBoard';
import DrillRunner from '../components/DrillRunner';

const SECTION_LABELS: Record<string, string> = {
  basics: 'Basics',
  addition: 'Addition',
  subtraction: 'Subtraction',
  multiplication: 'Multiplication',
  division: 'Division',
};

const SECTION_COLORS: Record<string, string> = {
  basics: 'text-amber-300 border-amber-400/30 bg-amber-400/10',
  addition: 'text-emerald-300 border-emerald-400/30 bg-emerald-400/10',
  subtraction: 'text-sky-300 border-sky-400/30 bg-sky-400/10',
  multiplication: 'text-violet-300 border-violet-400/30 bg-violet-400/10',
  division: 'text-rose-300 border-rose-400/30 bg-rose-400/10',
};

export default function Learn({ initialSection }: { initialSection?: string }) {
  const [section, setSection] = useState<string>(initialSection && SECTION_LABELS[initialSection] ? initialSection : 'all');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [drilling, setDrilling] = useState<Lesson | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (initialSection && SECTION_LABELS[initialSection]) setSection(initialSection);
  }, [initialSection]);

  const prog = useMemo(() => getProgress(), [tick, drilling, activeId]);
  const filtered = LESSONS.filter((l) => section === 'all' || l.section === section);
  const active = LESSONS.find((l) => l.id === activeId) ?? null;

  const openLesson = (l: Lesson) => {
    if (!isLessonUnlocked(l.id)) return;
    setActiveId(l.id);
    setTick((t) => t + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (drilling) {
    return (
      <DrillRunner
        config={{
          op: drilling.drill.op,
          digitsA: drilling.drill.digitsA[1],
          digitsB: (drilling.drill.digitsB ?? drilling.drill.digitsA)[1],
          terms: drilling.drill.terms?.[1] ?? 2,
          questions: drilling.drill.questions,
          timeLimitSec: 0,
          mode: 'standard',
          flashMs: 900,
        }}
        lessonId={drilling.id}
        title={drilling.drill.label}
        onExit={() => { setDrilling(null); setTick((t) => t + 1); }}
      />
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
      <aside className="space-y-4">
        <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
          <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-3">Lessons</h2>
          <div className="flex flex-wrap gap-2 mb-4">
            {['all', 'basics', 'addition', 'subtraction', 'multiplication', 'division'].map((s) => (
              <button
                key={s}
                onClick={() => setSection(s)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                  section === s ? 'bg-amber-400 text-slate-900 border-amber-400' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                }`}
              >
                {s === 'all' ? 'All' : SECTION_LABELS[s]}
              </button>
            ))}
          </div>
          <div className="space-y-1 max-h-[60vh] overflow-auto pr-1">
            {filtered.map((l, i) => {
              const done = !!prog.lessonsDone[l.id];
              const unlocked = isLessonUnlocked(l.id);
              const activeRow = l.id === activeId;
              return (
                <button
                  key={l.id}
                  onClick={() => openLesson(l)}
                  disabled={!unlocked}
                  className={`w-full text-left rounded-xl px-3 py-2.5 border transition ${
                    activeRow ? 'border-amber-400/50 bg-amber-400/10' : unlocked ? 'border-transparent hover:bg-white/5' : 'border-transparent opacity-50 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <span className={`mt-0.5 text-xs font-mono ${done ? 'text-emerald-400' : unlocked ? 'text-slate-500' : 'text-slate-600'}`}>{done ? '✔' : !unlocked ? '🔒' : `${i + 1}.`}</span>
                    <div className="min-w-0">
                      <div className={`text-sm font-semibold ${activeRow ? 'text-white' : unlocked ? 'text-slate-200' : 'text-slate-500'}`}>{l.title}</div>
                      <div className="text-[11px] text-slate-400 truncate">{!unlocked ? 'Complete the previous lesson to unlock' : l.short}</div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      <div className="min-w-0">
        {!active ? (
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 text-center">
            <div className="text-5xl mb-3">🧮</div>
            <h2 className="text-2xl font-bold text-white">Pick a lesson</h2>
            <p className="mt-2 text-slate-400 max-w-md mx-auto">
              Start with <b className="text-slate-200">Soroban Basics</b>, then learn the complement rules in order. Each lesson unlocks the next. Complete a lesson by finishing its timed drill.
            </p>
            <button onClick={() => openLesson(LESSONS.find((l) => isLessonUnlocked(l.id) && !prog.lessonsDone[l.id]) ?? LESSONS[0])} className="mt-5 rounded-xl bg-amber-400 hover:bg-amber-300 px-5 py-3 font-bold text-slate-900">
              Continue learning
            </button>
          </div>
        ) : (
          <LessonDetail
            lesson={active}
            onDrill={() => setDrilling(active)}
            onNext={() => {
              const idx = LESSONS.findIndex((l) => l.id === active.id);
              if (idx >= 0 && idx + 1 < LESSONS.length) openLesson(LESSONS[idx + 1]);
            }}
            hasNext={(() => { const idx = LESSONS.findIndex((l) => l.id === active.id); return idx >= 0 && idx + 1 < LESSONS.length && isLessonUnlocked(LESSONS[idx + 1].id); })()}
          />
        )}
      </div>
    </div>
  );
}

function LessonDetail({ lesson, onDrill, onNext, hasNext }: { lesson: Lesson; onDrill: () => void; onNext: () => void; hasNext: boolean }) {
  const sectionColor = SECTION_COLORS[lesson.section] ?? SECTION_COLORS.basics;
  return (
    <article className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 sm:p-8 space-y-6">
      <header>
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${sectionColor}`}>
            {SECTION_LABELS[lesson.section]}
          </span>
          <span className="text-xs text-slate-500 font-mono">{lesson.id}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">{lesson.title}</h1>
        <p className="mt-2 text-lg text-slate-300">{lesson.objective}</p>
      </header>

      {lesson.section === 'basics' && (
        <div className="rounded-2xl border border-amber-400/20 bg-amber-400/5 p-4">
          <div className="text-xs uppercase tracking-wider text-amber-200 mb-2">See it on the soroban</div>
          <div className="max-w-xl">
            <SorobanBoard value={lesson.id === 'b1-soroban' ? 7 : 1234} columns={lesson.id === 'b1-soroban' ? 3 : 4} />
          </div>
          <p className="mt-2 text-sm text-slate-400">
            {lesson.id === 'b1-soroban'
              ? 'Example: this shows the number 007 — look at the last column to see 7 (one heaven bead + two earth beads).'
              : 'Example: 1,234 set across four columns. Read left to right, just like a normal number.'}
          </p>
        </div>
      )}

      <div className="space-y-3">
        {lesson.body.map((p, i) => (
          <p key={i} className="text-slate-300 leading-relaxed">{p}</p>
        ))}
      </div>

      {lesson.rules.length > 0 && (
        <section>
          <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-3">Rules / formulas</h2>
          <div className="grid gap-2 sm:grid-cols-2">
            {lesson.rules.map((r, i) => (
              <div key={i} className="rounded-xl border border-white/10 bg-slate-950/50 px-4 py-3">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-sm font-semibold text-slate-200">{r.label}</span>
                  <span className="font-mono text-base font-bold text-amber-200">{r.formula}</span>
                </div>
                {r.note && <p className="mt-1 text-xs text-slate-400">{r.note}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-3">Worked examples</h2>
        <div className="space-y-4">
          {lesson.examples.map((ex, i) => (
            <div key={i} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-bold text-white">{ex.title}</h3>
                <span className="font-mono text-amber-200">{ex.problem}</span>
              </div>
              <ol className="mt-3 space-y-1.5 list-decimal list-inside text-sm text-slate-300">
                {ex.steps.map((s, j) => <li key={j}>{s}</li>)}
              </ol>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                <span className="text-slate-400">Answer: <b className="text-emerald-300 font-mono text-base">{ex.answer}</b></span>
                {ex.tip && <span className="text-slate-400">💡 {ex.tip}</span>}
              </div>
            </div>
          ))}
        </div>
      </section>

      {lesson.mentalCue && (
        <div className="rounded-2xl border border-violet-400/25 bg-violet-500/10 px-4 py-4">
          <div className="text-xs font-bold uppercase tracking-widest text-violet-300 mb-1">Mental soroban cue</div>
          <p className="text-slate-200">{lesson.mentalCue}</p>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/10">
        <button onClick={onDrill} className="rounded-xl bg-amber-400 hover:bg-amber-300 px-6 py-3 font-bold text-slate-900">
          Practice this lesson (timed drill)
        </button>
        {hasNext && (
          <button onClick={onNext} className="rounded-xl bg-white/10 hover:bg-white/15 px-5 py-3 font-semibold text-white">
            Next lesson →
          </button>
        )}
        <span className="text-xs text-slate-500 ml-auto">Drill: {lesson.drill.label} · {lesson.drill.questions} questions · pass ≥60% to unlock next</span>
      </div>
    </article>
  );
}
