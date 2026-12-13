import { useEffect, useMemo, useRef, useState } from "react";
import { WINGS, wingOfPeg } from "../data/wings";
import { pegByN, pegsInWing } from "../data/pegs";
import {
  DRILLS,
  checkTypedAnswer,
  makeQuestion,
  weightedPick,
  type DrillKind,
  type Option,
  type Pref,
  type Question,
} from "../lib/drills";
import { bumpSession, recordAnswer, useStore } from "../lib/store";

interface Props {
  presetWing: number | null;
  onOpenPeg: (n: number) => void;
}

const SPEED_SECONDS = 60;

export default function Drills({ presetWing, onOpenPeg }: Props) {
  const store = useStore();
  const [kind, setKind] = useState<DrillKind>("mixed");
  const [wingFilter, setWingFilter] = useState<number | "all">(presetWing ?? "all");
  const [pref, setPref] = useState<Pref>("choice");
  const [count, setCount] = useState(10);
  const [speed, setSpeed] = useState(false);

  const [queue, setQueue] = useState<number[]>([]);
  const [idx, setIdx] = useState(0);
  const [q, setQ] = useState<Question | null>(null);
  const [typed, setTyped] = useState("");
  const [chosen, setChosen] = useState<Option | null>(null);
  const [result, setResult] = useState<"right" | "wrong" | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [done, setDone] = useState(false);
  const [missed, setMissed] = useState<{ n: number; answer: string }[]>([]);
  const [timeLeft, setTimeLeft] = useState(SPEED_SECONDS);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setWingFilter(presetWing ?? "all");
  }, [presetWing]);

  const pool = useMemo(
    () => (wingFilter === "all" ? Array.from({ length: 100 }, (_, i) => i) : pegsInWing(wingFilter).map((p) => p.n)),
    [wingFilter],
  );

  const start = (speedMode = false) => {
    const pickCount = speedMode ? 100 : Math.min(count, pool.length);
    const picked = weightedPick(pool, pickCount, store);
    setSpeed(speedMode);
    setQueue(picked);
    setIdx(0);
    setScore(0);
    setStreak(0);
    setMissed([]);
    setDone(false);
    setTimeLeft(SPEED_SECONDS);
    setChosen(null);
    setTyped("");
    setResult(null);
    setRevealed(false);
    setQ(makeQuestion(kind, picked[0], speedMode ? "choice" : pref));
  };

  useEffect(() => {
    if (!q || !speed || done) return;
    const id = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          window.clearInterval(id);
          setDone(true);
          bumpSession(score);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [q, speed, done, score]);

  useEffect(() => {
    if (q && (q.response === "type-word" || q.response === "type-number") && !result) {
      inputRef.current?.focus();
    }
  }, [q, result]);

  const submitAnswer = (ok: boolean) => {
    if (!q || result) return;
    recordAnswer(q.n, ok);
    setResult(ok ? "right" : "wrong");
    if (ok) {
      setScore((s) => s + 1);
      setStreak((s) => s + 1);
    } else {
      setStreak(0);
      setMissed((m) => [...m, { n: q.n, answer: q.answer }]);
    }
  };

  const next = () => {
    if (!q) return;
    const nextIdx = idx + 1;
    if (nextIdx >= queue.length) {
      setDone(true);
      bumpSession(speed ? score : undefined);
      return;
    }
    setIdx(nextIdx);
    setChosen(null);
    setTyped("");
    setResult(null);
    setRevealed(false);
    setQ(makeQuestion(kind, queue[nextIdx], speed ? "choice" : pref));
  };

  if (done) {
    const total = speed ? score + missed.length : queue.length;
    const pct = total ? Math.round((score / total) * 100) : 0;
    return (
      <div className="panel max-w-2xl mx-auto p-8 text-center fade-up">
        <div className="text-5xl mb-2">{pct >= 90 ? "🏆" : pct >= 65 ? "⚡" : "🧠"}</div>
        <h2 className="font-display text-3xl font-black text-white">{speed ? "Speed Round Complete" : "Drill Complete"}</h2>
        <p className="text-[#b8c4dc] mt-2">
          {score} / {total} correct ({pct}%)
        </p>

        {missed.length > 0 && (
          <div className="mt-6 text-left">
            <div className="label mb-2">Review missed pegs</div>
            <ul className="space-y-2 max-h-64 overflow-auto pr-1">
              {missed.map((m, i) => (
                <li key={i}>
                  <button
                    onClick={() => onOpenPeg(m.n)}
                    className="w-full text-left rounded-xl bg-rose-500/10 border border-rose-400/25 px-3 py-2 text-sm text-white hover:bg-rose-500/20 cursor-pointer"
                  >
                    <span className="font-mono font-bold text-rose-300">{String(m.n).padStart(2, "0")}</span> → {m.answer}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6 flex justify-center gap-3">
          <button className="btn btn-amber" onClick={() => start(speed)}>
            Run again
          </button>
          <button className="btn btn-ghost" onClick={() => { setQ(null); setDone(false); }}>
            Back to setup
          </button>
        </div>
      </div>
    );
  }

  if (q) {
    const wing = wingOfPeg(q.n);
    return (
      <div className="max-w-2xl mx-auto fade-up">
        <div className="flex items-center justify-between text-sm text-[#b8c4dc] mb-3">
          <button className="hover:text-white cursor-pointer" onClick={() => setQ(null)}>
            ← End drill
          </button>
          <div className="flex gap-4 font-mono">
            {speed && <span className="text-amber-300 font-bold">⏱ {timeLeft}s</span>}
            <span>🔥 {streak}</span>
            <span>✅ {score}</span>
            <span>{speed ? `#${idx + 1}` : `${idx + 1}/${queue.length}`}</span>
          </div>
        </div>

        <div className="panel p-6 sm:p-8">
          <div className="flex items-center justify-between mb-4">
            <span className="label" style={{ color: wing.color }}>
              {q.heading}
            </span>
          </div>

          <div className="py-4 text-center">
            <div className="font-display text-3xl sm:text-5xl font-black text-white">{q.prompt}</div>
            {q.sub && <p className="text-sm text-[#94a3b8] mt-2">{q.sub}</p>}
          </div>

          {q.response === "choice" && q.options && (
            <div className="mt-4 grid gap-2.5">
              {q.options.map((opt) => {
                const isChosen = chosen?.key === opt.key;
                const showRight = result && opt.correct;
                const showWrong = result && isChosen && !opt.correct;
                return (
                  <button
                    key={opt.key}
                    disabled={!!result}
                    onClick={() => {
                      setChosen(opt);
                      submitAnswer(opt.correct);
                    }}
                    className={`w-full text-left rounded-xl px-4 py-3 border text-sm font-semibold transition cursor-pointer ${
                      showRight
                        ? "bg-emerald-500/20 border-emerald-400 text-emerald-100"
                        : showWrong
                        ? "bg-rose-500/20 border-rose-400 text-rose-100 shake"
                        : "bg-white/[0.04] border-white/10 text-white hover:border-amber-400/50"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}

          {(q.response === "type-word" || q.response === "type-number") && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (result) return next();
                submitAnswer(checkTypedAnswer(q, typed));
              }}
              className="mt-4 space-y-3"
            >
              <input
                ref={inputRef}
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                disabled={!!result}
                placeholder={q.response === "type-number" ? "Type 2-digit number (e.g. 47)…" : "Type peg word (e.g. Rock)…"}
                className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-3 text-lg text-white outline-none focus:border-amber-400"
              />
              {!result && (
                <button type="submit" className="btn btn-amber w-full">
                  Check answer
                </button>
              )}
            </form>
          )}

          {q.response === "self" && q.recallSteps && (
            <div className="mt-4 space-y-3">
              {!revealed ? (
                <button className="btn btn-amber w-full" onClick={() => setRevealed(true)}>
                  Reveal scene & check myself
                </button>
              ) : (
                <>
                  <div className="space-y-2 text-left">
                    {q.recallSteps.map((s) => (
                      <div key={s.label} className="rounded-xl bg-black/30 border border-white/10 p-3">
                        <div className="label">{s.label}</div>
                        <div className="text-sm text-white mt-0.5">{s.text}</div>
                      </div>
                    ))}
                  </div>
                  {!result && (
                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <button className="btn btn-ghost border-rose-400/40 text-rose-200" onClick={() => submitAnswer(false)}>
                        ✗ Forgot it
                      </button>
                      <button className="btn btn-amber" onClick={() => submitAnswer(true)}>
                        ✓ Recalled cleanly
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {result && (
            <div className="mt-5 rounded-xl bg-black/35 border border-white/10 p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className={`text-xs font-bold uppercase ${result === "right" ? "text-emerald-300" : "text-rose-300"}`}>
                  {result === "right" ? "Correct!" : "Review"}
                </div>
                <div className="text-sm text-white mt-0.5">{q.answer}</div>
                <div className="text-xs text-[#94a3b8] mt-0.5">{pegByN(q.n).scene}</div>
              </div>
              <button className="btn btn-amber" onClick={next}>
                Next →
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto fade-up space-y-6">
      <div className="text-center">
        <p className="label tracking-[0.3em]">Spaced Palace Recall</p>
        <h1 className="font-display text-3xl sm:text-5xl font-black copper-text mt-2">Peg Drills</h1>
        <p className="text-sm text-[#b8c4dc] mt-2">Weak and unseen pegs surface more often automatically.</p>
      </div>

      <div className="panel p-6 space-y-5">
        <div>
          <div className="label mb-2">1. Drill Angle</div>
          <div className="grid sm:grid-cols-3 gap-2">
            {DRILLS.map((d) => (
              <button
                key={d.kind}
                onClick={() => setKind(d.kind)}
                className={`text-left rounded-xl p-3 border transition cursor-pointer ${
                  kind === d.kind
                    ? "bg-amber-400/15 border-amber-400 text-white"
                    : "bg-white/[0.03] border-white/10 text-[#cbd5e1] hover:border-amber-400/40"
                }`}
              >
                <div className="font-semibold text-sm">
                  {d.icon} {d.name}
                </div>
                <div className="text-xs text-[#94a3b8] mt-0.5">{d.desc}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <div className="label mb-2">2. Wing Scope</div>
            <div className="flex flex-wrap gap-1.5">
              <button className="chip" data-on={wingFilter === "all"} onClick={() => setWingFilter("all")}>
                All 100
              </button>
              {WINGS.map((w) => (
                <button key={w.id} className="chip" data-on={wingFilter === w.id} onClick={() => setWingFilter(w.id)}>
                  {w.id}0s
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="label mb-2">3. Answer Mode</div>
            <div className="flex gap-2">
              <button className="chip" data-on={pref === "choice"} onClick={() => setPref("choice")}>
                Multiple Choice
              </button>
              <button className="chip" data-on={pref === "type"} onClick={() => setPref("type")}>
                Type Answer
              </button>
            </div>
          </div>

          <div>
            <div className="label mb-2">4. Round Length</div>
            <div className="flex gap-2">
              {[10, 20, 40].map((n) => (
                <button key={n} className="chip" data-on={count === n} onClick={() => setCount(n)}>
                  {n}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap gap-3">
          <button className="btn btn-amber" onClick={() => start(false)}>
            Start {Math.min(count, pool.length)}-Peg Drill ▶
          </button>
          <button className="btn btn-ghost" onClick={() => start(true)}>
            ⚡ 60s Speed Blitz
          </button>
        </div>
      </div>
    </div>
  );
}
