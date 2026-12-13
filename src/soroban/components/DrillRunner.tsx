import { useEffect, useRef, useState } from 'react';
import type { DrillConfig, DrillQuestion } from '../lib/types';
import { makeFlashSequence, makeQuestion, makeQuestionForLesson } from '../lib/drills';
import { recordDrill } from '../lib/progress';

interface Props {
  config: DrillConfig;
  lessonId?: string; // when provided, use lesson-targeted generator
  title: string;
  onExit: () => void;
}

type Phase = 'asking' | 'right' | 'wrong' | 'done';

export default function DrillRunner({ config, lessonId, title, onExit }: Props) {
  const [phase, setPhase] = useState<Phase>('asking');
  const [q, setQ] = useState<DrillQuestion>(() => (lessonId ? makeQuestionForLesson(lessonId, config) : makeQuestion(config.op, config)));
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [missed, setMissed] = useState<{ prompt: string; answer: string; given: string }[]>([]);
  const [elapsed, setElapsed] = useState(0);
  const [qStart, setQStart] = useState(Date.now());
  const [lastQTime, setLastQTime] = useState<number | null>(null);

  // flash mode state
  const [flashValues, setFlashValues] = useState<number[] | null>(null);
  const [flashPos, setFlashPos] = useState(0);
  const [flashAnswer, setFlashAnswer] = useState<number | null>(null);
  const [flashPrompt, setFlashPrompt] = useState('');
  const [flashShowing, setFlashShowing] = useState(false);

  const startedAt = useRef(Date.now());
  const inputRef = useRef<HTMLInputElement>(null);
  const gradedAt = useRef(0);
  const scoreRef = useRef(0);
  const indexRef = useRef(0);
  const phaseRef = useRef<Phase>('asking');

  useEffect(() => { scoreRef.current = score; }, [score]);
  useEffect(() => { indexRef.current = index; }, [index]);
  useEffect(() => { phaseRef.current = phase; }, [phase]);

  const timedOut = config.timeLimitSec > 0 && elapsed >= config.timeLimitSec;

  useEffect(() => {
    if (phase === 'done') return;
    const t = setInterval(() => setElapsed(Math.floor((Date.now() - startedAt.current) / 1000)), 200);
    return () => clearInterval(t);
  }, [phase]);

  useEffect(() => {
    if (timedOut && phaseRef.current !== 'done') {
      const answered = phaseRef.current === 'asking' ? 0 : 1;
      finish(scoreRef.current, indexRef.current + answered);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timedOut]);

  useEffect(() => {
    if (phase === 'asking' && !flashShowing) inputRef.current?.focus();
  }, [phase, q, flashShowing]);

  // Flash mode: run sequence
  useEffect(() => {
    if (config.mode !== 'flash' || phase !== 'asking') return;
    if (flashValues !== null) return; // already running/done
    const seq = makeFlashSequence(config);
    setFlashValues(seq.values);
    setFlashAnswer(seq.answer);
    setFlashPrompt(seq.prompt);
    setFlashPos(0);
    setFlashShowing(true);
  }, [config, phase, flashValues, index]);

  useEffect(() => {
    if (!flashShowing || !flashValues) return;
    if (flashPos >= flashValues.length) {
      setFlashShowing(false);
      return;
    }
    const t = setTimeout(() => setFlashPos((p) => p + 1), config.flashMs);
    return () => clearTimeout(t);
  }, [flashShowing, flashPos, flashValues, config.flashMs]);

  function finish(finalScore: number, totalAnswered: number) {
    if (phaseRef.current === 'done') return;
    phaseRef.current = 'done';
    setPhase('done');
    recordDrill(lessonId ?? config.op, finalScore, Math.max(totalAnswered, 1), Math.floor((Date.now() - startedAt.current) / 1000));
  }

  function nextQuestion() {
    if (phaseRef.current === 'done') return;
    gradedAt.current = Number.POSITIVE_INFINITY; // prevent double-advance
    const nextIndex = index + 1;
    if (config.questions > 0 && nextIndex >= config.questions) {
      finish(score, nextIndex);
      return;
    }
    setIndex(nextIndex);
    setInput('');
    setPhase('asking');
    phaseRef.current = 'asking';
    setQStart(Date.now());
    setLastQTime(null);
    setQ(lessonId ? makeQuestionForLesson(lessonId, config) : makeQuestion(config.op, config));
    setFlashValues(null);
    setFlashPos(0);
    setFlashAnswer(null);
    setFlashPrompt('');
    setFlashShowing(false);
  }

  function grade(given: string) {
    if (phase !== 'asking' || flashShowing) return;
    const normalized = given.trim().replace(/,/g, '').replace(/\s+/g, '');
    const expected = config.mode === 'flash' ? flashAnswer ?? 0 : q.answer;
    const ok = normalized !== '' && Number(normalized) === expected;
    gradedAt.current = Date.now();
    setLastQTime((Date.now() - qStart) / 1000);
    if (ok) {
      setScore((s) => s + 1);
      setStreak((s) => {
        const n = s + 1;
        setBestStreak((b) => Math.max(b, n));
        return n;
      });
      setPhase('right');
    } else {
      setStreak(0);
      const prompt = config.mode === 'flash' ? flashPrompt : q.prompt;
      const answerText = config.mode === 'flash' ? String(flashAnswer ?? '') : q.answerText;
      setMissed((m) => [...m, { prompt, answer: answerText, given: given.trim() || '∅' }]);
      setPhase('wrong');
    }
  }

  function submit(e?: React.FormEvent) {
    e?.preventDefault();
    if (phase === 'right' || phase === 'wrong') {
      if (Date.now() - gradedAt.current > 200) nextQuestion();
      return;
    }
    if (phase === 'asking') grade(input);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((phase === 'right' || phase === 'wrong') && e.key === 'Enter' && Date.now() - gradedAt.current > 200) {
        e.preventDefault();
        nextQuestion();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const remaining = config.timeLimitSec > 0 ? Math.max(0, config.timeLimitSec - elapsed) : null;
  const totalAnswered = index + (phase === 'right' || phase === 'wrong' ? 1 : 0);
  const accuracy = totalAnswered > 0 ? Math.round((score / totalAnswered) * 100) : 0;

  if (phase === 'done') {
    const total = totalAnswered || config.questions;
    const pct = total > 0 ? Math.round((score / total) * 100) : 0;
    return (
      <div className="max-w-2xl mx-auto rounded-3xl border border-white/10 bg-slate-900/80 p-8 text-center">
        <div className="text-6xl mb-2">{pct >= 90 ? '🏆' : pct >= 60 ? '🎉' : '💪'}</div>
        <h2 className="text-3xl font-extrabold text-white">Drill complete</h2>
        <p className="text-slate-400 mt-2">
          {score} / {total} correct · {pct}% · best streak {bestStreak} · time {mmss(elapsed)}
        </p>
        {config.questions > 0 && (
          <div className="mt-2 text-sm text-slate-400">
            Avg {total > 0 ? (elapsed / total).toFixed(1) : '0'}s per question
          </div>
        )}
        {missed.length > 0 && (
          <div className="mt-6 text-left">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-2">To review</h3>
            <ul className="space-y-1.5 max-h-64 overflow-auto pr-1">
              {missed.map((m, i) => (
                <li key={i} className="rounded-lg bg-rose-500/10 border border-rose-400/20 px-3 py-2 text-sm text-slate-200">
                  <span className="text-slate-400">{m.prompt}</span>{' '}
                  <span className="text-rose-200">you: {m.given}</span>{' '}
                  <span className="font-semibold text-emerald-200">→ {m.answer}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="mt-8 flex justify-center gap-3">
          <button onClick={onExit} className="rounded-xl px-6 py-3 font-bold bg-amber-400 text-slate-900 hover:bg-amber-300">Back to setup</button>
        </div>
      </div>
    );
  }

  const currentPrompt = config.mode === 'flash'
    ? (flashShowing ? 'Watch…' : (flashValues === null ? 'Get ready…' : 'Total?'))
    : q.prompt;
  const currentAnswerText = config.mode === 'flash' ? String(flashAnswer ?? '') : q.answerText;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between text-sm text-slate-400 mb-3">
        <button onClick={onExit} className="hover:text-white transition">← End drill</button>
        <div className="flex gap-4 flex-wrap justify-end">
          <span className="text-amber-300 font-semibold">{title}</span>
          <span>🔥 {streak}</span>
          <span>✅ {score}</span>
          <span>🎯 {accuracy}%</span>
          <span className={remaining !== null && remaining <= 10 ? 'text-rose-300 font-bold' : ''}>
            ⏱ {mmss(elapsed)}{remaining !== null ? ` / ${mmss(config.timeLimitSec)}` : ''}
          </span>
        </div>
      </div>

      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden mb-5">
        <div
          className="h-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all"
          style={{ width: config.questions > 0 ? `${(totalAnswered / config.questions) * 100}%` : (config.timeLimitSec > 0 ? `${(elapsed / config.timeLimitSec) * 100}%` : '100%'), opacity: (config.questions > 0 || config.timeLimitSec > 0) ? 1 : 0.25 }}
        />
      </div>

      <div className={`rounded-3xl border p-6 sm:p-8 transition-colors ${
        phase === 'right' ? 'border-emerald-400/60 bg-emerald-500/10' :
        phase === 'wrong' ? 'border-rose-400/60 bg-rose-500/10' :
        'border-white/10 bg-slate-900/80'
      }`}>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
            {config.mode === 'flash' ? 'Flash Anzan' : config.op.toUpperCase()}
          </span>
          <span className="text-xs text-slate-500">
            {config.questions > 0 ? `${index + 1} / ${config.questions}` : `#${index + 1}`}
            {lastQTime !== null && <span className="ml-2 text-slate-400">{lastQTime.toFixed(1)}s</span>}
          </span>
        </div>

        <div className="min-h-[8rem] flex flex-col items-center justify-center gap-4 text-center py-2">
          {config.mode === 'flash' && flashShowing && flashValues && flashPos < flashValues.length ? (
            <div className="space-y-2">
              <div className="text-xs uppercase tracking-wider text-slate-400">Number {flashPos + 1} of {flashValues.length}</div>
              <div className="text-6xl sm:text-7xl font-black text-white tabular-nums">
                {flashValues[flashPos] >= 0 ? '' : '−'}{fmtAbs(flashValues[flashPos])}
              </div>
            </div>
          ) : (
            <>
              <div className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight break-words max-w-full">
                {currentPrompt}
              </div>
              {config.mode === 'flash' && !flashShowing && (
                <div className="text-sm text-slate-400">Enter the total of the sequence you just saw.</div>
              )}
              {q.subprompt && config.mode !== 'flash' && <div className="text-sm text-slate-400">{q.subprompt}</div>}
            </>
          )}
        </div>

        {!(config.mode === 'flash' && (flashShowing || flashValues === null)) && (
          <form onSubmit={submit} className="mt-4">
            <input
              ref={inputRef}
              value={input}
              disabled={phase !== 'asking'}
              onChange={(e) => setInput(e.target.value)}
              inputMode="numeric"
              autoComplete="off"
              placeholder="Type the answer…"
              className="w-full rounded-xl bg-slate-950/80 border border-white/15 px-4 py-3.5 text-2xl text-center text-white placeholder:text-slate-600 outline-none focus:ring-4 focus:ring-amber-400/30 disabled:opacity-60"
            />
            {phase === 'asking' && (
              <div className="mt-3 flex gap-3">
                <button type="submit" className="flex-1 rounded-xl py-3 font-bold bg-amber-400 text-slate-900 hover:bg-amber-300">Check ⏎</button>
                <button
                  type="button"
                  onClick={() => grade('')}
                  className="rounded-xl px-4 py-3 text-sm font-semibold bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10"
                >
                  Skip
                </button>
              </div>
            )}
          </form>
        )}

        {(phase === 'right' || phase === 'wrong') && (
          <div className="mt-5 text-center">
            <div className={`text-lg font-bold ${phase === 'right' ? 'text-emerald-300' : 'text-rose-300'}`}>
              {phase === 'right' ? '✓ Correct!' : '✗ Not quite'}
            </div>
            <div className="mt-1 text-xl font-semibold text-white">{currentAnswerText}</div>
            {phase === 'wrong' && config.mode !== 'flash' && q.explanation.length > 0 && (
              <div className="mt-2 text-sm text-slate-400">{q.explanation[0]}</div>
            )}
            <button onClick={nextQuestion} className="mt-5 w-full rounded-xl py-3 font-bold bg-amber-400 text-slate-900 hover:bg-amber-300">
              {config.questions > 0 && index + 1 >= config.questions ? 'Finish' : 'Next'} ⏎
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function fmtAbs(n: number) {
  return Math.abs(n).toLocaleString('en-US');
}
