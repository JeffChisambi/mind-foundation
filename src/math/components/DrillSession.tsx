import { useEffect, useMemo, useRef, useState } from 'react';
import type { Question } from '../lib/facts';
import { record } from '../lib/progress';
import { PartsView, PegStrip, type Accent } from './ui';

interface Props {
  programKey: string;
  makeQuestion: (lastFactId?: string) => Question;
  length: number; // 0 = endless
  accent: Accent;
  onExit: () => void;
  recordIds?: boolean; // record progress (default true)
  onPerfect?: () => void;
}

type Status = 'asking' | 'right' | 'wrong';

export default function DrillSession({ programKey, makeQuestion, length, accent, onExit, onPerfect }: Props) {
  const [q, setQ] = useState<Question>(() => makeQuestion());
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<Status>('asking');
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const [missed, setMissed] = useState<{ prompt: string; answer: string }[]>([]);
  const [done, setDone] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const start = useRef(Date.now());
  const gradedAt = useRef(0);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);
  const perfectFiredRef = useRef(false);
  const answered = status !== 'asking';

  useEffect(() => {
    if (perfectFiredRef.current) return;
    if ((length > 0 && done && score === length) || (length === 0 && streak >= 10)) {
      perfectFiredRef.current = true;
      onPerfect?.();
    }
  }, [done, length, score, streak, onPerfect]);

  useEffect(() => {
    if (done) return;
    const id = setInterval(() => setElapsed(Math.floor((Date.now() - start.current) / 1000)), 500);
    return () => clearInterval(id);
  }, [done]);

  useEffect(() => {
    if (status === 'asking') inputRef.current?.focus();
  }, [q, status]);

  const grade = (ok: boolean) => {
    gradedAt.current = Date.now();
    record(programKey, q.factId, ok);
    setStatus(ok ? 'right' : 'wrong');
    if (ok) {
      setScore((s) => s + 1);
      setStreak((s) => {
        const n = s + 1;
        setBest((b) => Math.max(b, n));
        return n;
      });
    } else {
      setStreak(0);
      setMissed((m) => [...m, { prompt: q.prompt ?? q.title, answer: q.answerText }]);
    }
  };

  const next = () => {
    const nextIndex = index + 1;
    if (length > 0 && nextIndex >= length) {
      setDone(true);
      return;
    }
    setIndex(nextIndex);
    setInput('');
    setStatus('asking');
    setQ(makeQuestion(q.factId));
  };

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (answered) {
      if (Date.now() - gradedAt.current > 250) next();
      return;
    }
    if (!input.trim()) return;
    grade(q.check(input));
  };

  // global key handling so Enter advances even when input is disabled/blurred
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (answered && (e.key === 'Enter' || e.key === ' ') && Date.now() - gradedAt.current > 250) {
        e.preventDefault();
        next();
      }
      if (!answered && q.inputKind === 'yesno') {
        if (e.key.toLowerCase() === 'y') grade(q.check('yes'));
        if (e.key.toLowerCase() === 'n') grade(q.check('no'));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const accuracy = index + (answered ? 1 : 0) > 0 ? Math.round((score / (index + (answered ? 1 : 0))) * 100) : 0;
  const mmss = useMemo(() => `${Math.floor(elapsed / 60)}:${String(elapsed % 60).padStart(2, '0')}`, [elapsed]);

  if (done) {
    const total = length;
    return (
      <div className="max-w-2xl mx-auto rounded-3xl border border-white/10 bg-slate-900/80 p-8 text-center">
        <div className="text-6xl mb-2">{score / total >= 0.9 ? '🏆' : score / total >= 0.6 ? '🎉' : '💪'}</div>
        <h2 className="text-3xl font-extrabold text-white">Session complete</h2>
        <p className="text-slate-400 mt-1">
          {score} / {total} correct · {Math.round((score / total) * 100)}% · best streak {best} · {mmss}
        </p>
        {score === total && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-4 py-1.5 text-sm font-bold text-emerald-200">
            ✔ 100% Accuracy — Level Mastered!
          </div>
        )}
        {missed.length > 0 && (
          <div className="mt-6 text-left">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-2">To review</h3>
            <ul className="space-y-1.5 max-h-60 overflow-auto pr-1">
              {missed.map((m, i) => (
                <li key={i} className="rounded-lg bg-rose-500/10 border border-rose-400/20 px-3 py-2 text-sm text-slate-200">
                  <span className="text-slate-400">{m.prompt}</span> <span className="font-semibold text-rose-200">→ {m.answer}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="mt-8 flex justify-center gap-3">
          <button onClick={onExit} className={`rounded-xl px-6 py-3 font-bold ${accent.btn}`}>Back to setup</button>
        </div>
      </div>
    );
  }

  const inputClasses = `w-full rounded-xl bg-slate-950/80 border border-white/15 px-4 py-3.5 text-xl text-white placeholder:text-slate-600 outline-none focus:ring-4 ${accent.ring} disabled:opacity-60`;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between text-sm text-slate-400 mb-3">
        <button onClick={onExit} className="hover:text-white transition">← End session</button>
        <div className="flex gap-4">
          <span>🔥 {streak}</span>
          <span>✅ {score}</span>
          <span>🎯 {accuracy}%</span>
          <span>⏱ {mmss}</span>
        </div>
      </div>
      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden mb-5">
        <div
          className={`h-full ${accent.bar} transition-all`}
          style={{ width: length > 0 ? `${((index + (answered ? 1 : 0)) / length) * 100}%` : '100%', opacity: length > 0 ? 1 : 0.25 }}
        />
      </div>

      <div
        className={`rounded-3xl border p-6 sm:p-8 transition-colors ${
          status === 'right' ? 'border-emerald-400/60 bg-emerald-500/10' : status === 'wrong' ? 'border-rose-400/60 bg-rose-500/10' : 'border-white/10 bg-slate-900/80'
        }`}
      >
        <div className="flex items-center justify-between mb-4">
          <span className={`text-xs font-bold uppercase tracking-widest ${accent.text}`}>{q.title}</span>
          <span className="text-xs text-slate-500">{length > 0 ? `${index + 1} / ${length}` : `#${index + 1}`}</span>
        </div>

        <div className="min-h-[7rem] flex flex-col items-center justify-center gap-4 text-center py-2">
          {q.prompt && <div className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight break-words max-w-full">{q.prompt}</div>}
          {q.parts && <PartsView parts={q.parts} />}
          {q.imageDigits && <PegStrip digits={q.imageDigits} size="lg" showDigits={answered} />}
        </div>

        <form onSubmit={submit} className="mt-4">
          {q.inputKind === 'yesno' ? (
            <div className="grid grid-cols-2 gap-3">
              <button type="button" disabled={answered} onClick={() => grade(q.check('yes'))} className="rounded-xl bg-emerald-500/20 border border-emerald-400/50 py-4 text-xl font-bold text-emerald-100 hover:bg-emerald-500/30 disabled:opacity-50">
                Yes <kbd className="text-xs opacity-60 ml-1">Y</kbd>
              </button>
              <button type="button" disabled={answered} onClick={() => grade(q.check('no'))} className="rounded-xl bg-rose-500/20 border border-rose-400/50 py-4 text-xl font-bold text-rose-100 hover:bg-rose-500/30 disabled:opacity-50">
                No <kbd className="text-xs opacity-60 ml-1">N</kbd>
              </button>
            </div>
          ) : q.inputKind === 'list' ? (
            <textarea
              ref={inputRef as React.RefObject<HTMLTextAreaElement>}
              value={input}
              disabled={answered}
              rows={3}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  submit();
                }
              }}
              placeholder={q.placeholder}
              className={inputClasses}
            />
          ) : (
            <input
              ref={inputRef as React.RefObject<HTMLInputElement>}
              value={input}
              disabled={answered}
              onChange={(e) => setInput(e.target.value)}
              inputMode={q.inputKind === 'number' ? 'decimal' : 'text'}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              placeholder={q.placeholder}
              className={`${inputClasses} text-center`}
            />
          )}

          {!answered && q.inputKind !== 'yesno' && (
            <div className="mt-3 flex gap-3">
              <button type="submit" className={`flex-1 rounded-xl py-3 font-bold ${accent.btn}`}>Check ⏎</button>
              <button
                type="button"
                onClick={() => grade(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10"
              >
                I don’t know
              </button>
            </div>
          )}
        </form>

        {answered && (
          <div className="mt-5 text-center">
            <div className={`text-lg font-bold ${status === 'right' ? 'text-emerald-300' : 'text-rose-300'}`}>
              {status === 'right' ? '✓ Correct!' : '✗ Not quite'}
            </div>
            <div className="mt-1 text-xl font-semibold text-white">{q.answerText}</div>
            {q.revealDigits && (
              <div className="mt-3 flex flex-col items-center gap-1">
                <span className="text-xs uppercase tracking-wider text-slate-400">Picture for the answer</span>
                <PegStrip digits={q.revealDigits} />
              </div>
            )}
            {q.revealNote && status === 'right' && <p className="mt-2 text-xs text-slate-400">{q.revealNote}</p>}
            <button onClick={next} className={`mt-5 w-full rounded-xl py-3 font-bold ${accent.btn}`} >
              {length > 0 && index + 1 >= length ? 'Finish' : 'Next'} ⏎
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
