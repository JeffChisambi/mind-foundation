import { useEffect, useRef, useState } from "react";
import { DRILLS, buildQuestion, weightedPick, type DrillKind, type Pref, type Question } from "../lib/drills";
import { LAWS, lawByN, lawsInRoom } from "../data/laws";
import { ROOMS, roomOfLaw, posInRoom } from "../data/rooms";
import { bumpSession, flipWrongToRight, masteryOf, recordAnswer, useStore, type State } from "../lib/store";
import { matchLaw, matchNumber, matchTitle } from "../lib/fuzzy";

type Mode = DrillKind | "speed" | "order";
type Scope = "all" | "installed" | "weak" | `room-${number}`;

interface Config {
  kind: DrillKind;
  pool: number[];
  count: number;
  pref: Pref;
  timed: boolean;
}

interface Props {
  presetRoom?: number | null;
  onOpenLaw: (n: number) => void;
}

const CHOICE_ONLY: Mode[] = ["law2locus", "law2image", "law2room", "speed"];
const NO_INPUT_CHOICE: Mode[] = ["recall", "order"];

function poolFor(scope: Scope, store: State): number[] {
  if (scope === "all") return LAWS.map((l) => l.n);
  if (scope === "installed") return store.learned.length ? [...store.learned].sort((a, b) => a - b) : LAWS.map((l) => l.n);
  if (scope === "weak") {
    const weak = LAWS.filter((l) => ["weak", "shaky"].includes(masteryOf(store.stats[l.n]))).map((l) => l.n);
    if (weak.length >= 6) return weak;
    const fresh = LAWS.filter((l) => masteryOf(store.stats[l.n]) === "new").map((l) => l.n);
    return [...weak, ...fresh.slice(0, 6 - weak.length)];
  }
  const id = parseInt(scope.split("-")[1], 10);
  return lawsInRoom(id).map((l) => l.n);
}

function makeQueue(pool: number[], count: number, store: State): number[] {
  const out: number[] = [];
  while (out.length < count) {
    const batch = weightedPick(pool, Math.min(pool.length, count - out.length), store, out[out.length - 1]);
    // avoid the same law back-to-back across batches
    if (batch.length > 1 && batch[0] === out[out.length - 1]) batch.push(batch.shift()!);
    out.push(...batch);
  }
  return out;
}

/* ------------------------------------------------------------------ */
/*  Setup screen                                                       */
/* ------------------------------------------------------------------ */

export default function Drills({ presetRoom, onOpenLaw }: Props) {
  const store = useStore();
  const [mode, setMode] = useState<Mode>("num2title");
  const [scope, setScope] = useState<Scope>(presetRoom ? `room-${presetRoom}` : "all");
  const [count, setCount] = useState(10);
  const [pref, setPref] = useState<Pref>("choice");
  const [backward, setBackward] = useState(false);
  const [sid, setSid] = useState(0);
  const [session, setSession] = useState<
    | { type: "q"; cfg: Config }
    | { type: "order"; room: number; backward: boolean }
    | null
  >(null);

  useEffect(() => {
    if (presetRoom) setScope(`room-${presetRoom}`);
  }, [presetRoom]);

  const pool = poolFor(scope, store);
  const choiceOnly = CHOICE_ONLY.includes(mode);
  const hideInput = choiceOnly || NO_INPUT_CHOICE.includes(mode);

  const start = () => {
    if (mode === "order") {
      const room = scope.startsWith("room-") ? parseInt(scope.split("-")[1], 10) : 1 + Math.floor(Math.random() * 8);
      setSession({ type: "order", room, backward });
      return;
    }
    const timed = mode === "speed";
    setSid((s) => s + 1);
    setSession({
      type: "q",
      cfg: {
        kind: timed ? "mixed" : (mode as DrillKind),
        pool,
        count: Math.min(count, 200),
        pref: timed || choiceOnly ? "choice" : pref,
        timed,
      },
    });
  };

  if (session?.type === "q")
    return (
      <Session
        key={sid}
        cfg={session.cfg}
        onExit={() => setSession(null)}
        onOpenLaw={onOpenLaw}
        onRestart={(pool2) => {
          setSid((s) => s + 1);
          setSession({ type: "q", cfg: { ...session.cfg, pool: pool2, count: Math.min(session.cfg.count, Math.max(pool2.length, 5)) } });
        }}
      />
    );
  if (session?.type === "order")
    return <OrderDrill roomId={session.room} backward={session.backward} onExit={() => setSession(null)} onOpenLaw={onOpenLaw} />;

  const modes: { id: Mode; icon: string; name: string; desc: string }[] = [
    ...DRILLS.map((d) => ({ id: d.kind as Mode, icon: d.icon, name: d.name, desc: d.desc })),
    { id: "order", icon: "🧭", name: "Room Walk-Through", desc: "Fill all six loci of a room, forward or backward." },
    { id: "speed", icon: "⚡", name: "Speed Round", desc: "60 seconds. Mixed questions. How many can you retrieve?" },
  ];

  return (
    <div className="fade-up">
      <div className="text-center pt-2 pb-8">
        <p className="label tracking-[0.3em]">Active recall</p>
        <h1 className="font-display text-3xl sm:text-5xl font-black gold-text mt-2">Recall Drills</h1>
        <p className="font-serif italic text-xl text-[#cfc4aa] mt-3 max-w-2xl mx-auto">
          Retrieval is what builds memory. Drills lean harder on the laws you miss.
        </p>
      </div>

      <div className="label mb-2">1 · Choose a drill</div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {modes.map((m) => {
          const on = mode === m.id;
          return (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              className="text-left rounded-xl p-4 transition-all cursor-pointer"
              style={{
                background: on ? "rgba(224,179,65,0.14)" : "rgba(255,255,255,0.03)",
                border: `1px solid ${on ? "#e0b341" : "rgba(224,179,65,0.18)"}`,
                boxShadow: on ? "0 0 24px -8px #e0b341" : "none",
              }}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{m.icon}</span>
                <span className="font-display font-bold text-[#fbf1d6] text-[15px]">{m.name}</span>
              </div>
              <p className="text-[13px] text-[#b9af96] mt-1.5">{m.desc}</p>
            </button>
          );
        })}
      </div>

      <div className="panel mt-6 p-5 sm:p-6 space-y-5">
        <div>
          <div className="label mb-2">2 · Which laws?</div>
          <div className="flex flex-wrap gap-2">
            <button className="chip" data-on={scope === "all"} onClick={() => setScope("all")}>All 48</button>
            {ROOMS.map((r) => (
              <button key={r.id} className="chip" data-on={scope === `room-${r.id}`} onClick={() => setScope(`room-${r.id}`)}>
                {r.emoji} {r.id * 6 - 5}–{r.id * 6}
              </button>
            ))}
            <button className="chip" data-on={scope === "installed"} onClick={() => setScope("installed")}>
              ✅ Installed ({store.learned.length})
            </button>
            <button className="chip" data-on={scope === "weak"} onClick={() => setScope("weak")}>
              🎯 Weak spots
            </button>
          </div>
          <p className="text-xs text-[#8c8573] mt-2">
            {pool.length} laws in this set
            {scope === "installed" && store.learned.length === 0 ? " (nothing marked installed yet, using all 48)" : ""}
            {mode === "order" && !scope.startsWith("room-") ? " · Walk-through needs one room; a random room will be chosen." : ""}
          </p>
        </div>

        {mode !== "speed" && mode !== "order" && (
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <div className="label mb-2">3 · Questions</div>
              <div className="flex gap-2">
                {[6, 10, 20, 48].map((c) => (
                  <button key={c} className="chip" data-on={count === c} onClick={() => setCount(c)}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
            {!hideInput && (
              <div>
                <div className="label mb-2">4 · Answer style</div>
                <div className="flex gap-2">
                  <button className="chip" data-on={pref === "choice"} onClick={() => setPref("choice")}>🔘 Multiple choice</button>
                  <button className="chip" data-on={pref === "type"} onClick={() => setPref("type")}>⌨️ Type it (harder)</button>
                </div>
                <p className="text-xs text-[#8c8573] mt-2">
                  Typing accepts a number or the law's wording; small typos are forgiven.
                </p>
              </div>
            )}
            {hideInput && (
              <div className="text-sm text-[#a39a85] self-end">
                {mode === "recall" ? "This drill is self-graded: replay the scene in your mind, then check." : "This drill is always multiple choice."}
              </div>
            )}
          </div>
        )}

        {mode === "order" && (
          <div>
            <div className="label mb-2">Direction</div>
            <div className="flex gap-2">
              <button className="chip" data-on={!backward} onClick={() => setBackward(false)}>▶ Forward (1 → 6)</button>
              <button className="chip" data-on={backward} onClick={() => setBackward(true)}>◀ Backward (6 → 1)</button>
            </div>
          </div>
        )}

        <div className="pt-1 flex flex-wrap gap-3 items-center">
          <button className="btn btn-gold" onClick={start}>
            ▶ Start drill
          </button>
          <span className="text-xs text-[#8c8573]">
            Sessions: {store.sessions}
            {store.bestSpeed > 0 && ` · Best speed round: ${store.bestSpeed}`}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Memory recap (re-teaches after every answer)                       */
/* ------------------------------------------------------------------ */

function Recap({ n, compact = false }: { n: number; compact?: boolean }) {
  const law = lawByN(n);
  const room = roomOfLaw(n);
  return (
    <div className="rounded-xl p-4 text-left" style={{ background: `${room.color}18`, border: `1px solid ${room.color}55` }}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="font-display font-bold text-[#fff3cf]">
          {law.emoji} Law {law.n} — {law.title}
        </div>
        <div className="label" style={{ color: room.color }}>
          {room.emoji} {room.name} · stop {posInRoom(n)} · {law.locus}
        </div>
      </div>
      {!compact && (
        <div className="grid sm:grid-cols-3 gap-3 mt-3 text-[13px] text-[#e0d6bc]">
          <div><div className="label mb-0.5">Image</div>{law.image}</div>
          <div><div className="label mb-0.5">Action</div>{law.action}</div>
          <div><div className="label mb-0.5">Emotion</div>{law.emotion}</div>
        </div>
      )}
      <div className="text-xs mt-3 text-[#cbbf9f]">🔑 {law.cue}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Question session                                                   */
/* ------------------------------------------------------------------ */

interface SessionProps {
  cfg: Config;
  onExit: () => void;
  onOpenLaw: (n: number) => void;
  onRestart: (pool: number[]) => void;
}

const SPEED_SECONDS = 60;

function Session({ cfg, onExit, onOpenLaw, onRestart }: SessionProps) {
  const store = useStore();
  const [queue] = useState<number[]>(() => (cfg.timed ? [] : makeQueue(cfg.pool, cfg.count, store)));
  const total = cfg.timed ? Infinity : queue.length;
  const [idx, setIdx] = useState(0);
  const [q, setQ] = useState<Question>(() =>
    buildQuestion(cfg.kind, cfg.timed ? weightedPick(cfg.pool, 1, store)[0] : queue[0], cfg.pref)
  );
  const [input, setInput] = useState("");
  const [result, setResult] = useState<null | { ok: boolean; given: string; overridden?: boolean }>(null);
  const [revealed, setRevealed] = useState(false);
  const [answers, setAnswers] = useState<{ n: number; ok: boolean }[]>([]);
  const [done, setDone] = useState(false);
  const [timeLeft, setTimeLeft] = useState(SPEED_SECONDS);
  const [streak, setStreak] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const advance = useRef<number | undefined>(undefined);
  const answersRef = useRef(answers);
  answersRef.current = answers;

  const score = answers.filter((a) => a.ok).length;

  const finish = () => {
    if (done) return;
    setDone(true);
    bumpSession(cfg.timed ? answersRef.current.filter((a) => a.ok).length : undefined);
  };

  // timer
  useEffect(() => {
    if (!cfg.timed || done) return;
    const t = setInterval(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [cfg.timed, done]);
  useEffect(() => {
    if (cfg.timed && timeLeft <= 0) finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft]);

  useEffect(() => () => window.clearTimeout(advance.current), []);
  useEffect(() => {
    if (!result) inputRef.current?.focus();
  }, [q, result]);

  const submit = (ok: boolean, given: string) => {
    if (result) return;
    recordAnswer(q.n, ok);
    setResult({ ok, given });
    setAnswers((a) => [...a, { n: q.n, ok }]);
    setStreak((s) => (ok ? s + 1 : 0));
    if (cfg.timed) advance.current = window.setTimeout(next, ok ? 600 : 1500);
  };

  const next = () => {
    window.clearTimeout(advance.current);
    if (!cfg.timed && idx + 1 >= total) return finish();
    const nIdx = idx + 1;
    const nn = cfg.timed ? weightedPick(cfg.pool, 1, store, q.n)[0] : queue[nIdx];
    setIdx(nIdx);
    setQ(buildQuestion(cfg.kind, nn, cfg.pref));
    setInput("");
    setResult(null);
    setRevealed(false);
  };

  const law = lawByN(q.n);

  const submitTyped = () => {
    if (!input.trim()) return;
    const ok =
      q.response === "type-title" ? matchTitle(input, law) : q.response === "type-number" ? matchNumber(input, law) : matchLaw(input, law);
    submit(ok, input);
  };

  const override = () => {
    if (!result || result.ok) return;
    flipWrongToRight(q.n);
    setResult({ ...result, ok: true, overridden: true });
    setAnswers((a) => a.map((x, i) => (i === a.length - 1 ? { ...x, ok: true } : x)));
  };

  // keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (done) return;
      if (e.key === "Enter" && result && !cfg.timed) {
        e.preventDefault();
        next();
        return;
      }
      if (!result && q.response === "choice" && /^[1-4]$/.test(e.key)) {
        const o = q.options?.[parseInt(e.key, 10) - 1];
        if (o) submit(o.correct, o.key);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  /* ---------- summary ---------- */
  if (done) {
    const missed = [...new Set(answers.filter((a) => !a.ok).map((a) => a.n))];
    const pct = answers.length ? Math.round((score / answers.length) * 100) : 0;
    return (
      <div className="fade-up max-w-3xl mx-auto text-center">
        <div className="text-6xl mb-2">{pct >= 90 ? "🏆" : pct >= 70 ? "👑" : pct >= 40 ? "🛡️" : "🕯️"}</div>
        <h2 className="font-display text-3xl font-black gold-text">
          {cfg.timed ? `${score} correct in ${SPEED_SECONDS}s` : `${score} / ${answers.length}`}
        </h2>
        <p className="font-serif italic text-xl text-[#cfc4aa] mt-1">
          {pct}% accuracy
          {cfg.timed && store.bestSpeed > 0 ? ` · best speed score ${store.bestSpeed}` : ""}
        </p>

        {missed.length > 0 ? (
          <div className="panel p-5 mt-6 text-left">
            <div className="label mb-3">Laws to revisit ({missed.length}). Tap to open in the palace.</div>
            <div className="grid sm:grid-cols-2 gap-2">
              {missed.map((n) => {
                const l = lawByN(n);
                const r = roomOfLaw(n);
                return (
                  <button
                    key={n}
                    onClick={() => onOpenLaw(n)}
                    className="text-left rounded-lg p-3 bg-black/30 hover:bg-black/50 transition cursor-pointer"
                    style={{ border: `1px solid ${r.color}55` }}
                  >
                    <div className="text-sm font-semibold text-[#fbf1d6]">
                      {l.emoji} {l.n}. {l.title}
                    </div>
                    <div className="text-[11px] mt-0.5" style={{ color: r.color }}>
                      {r.name} · {l.locus}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <p className="mt-6 text-emerald-300">Flawless. Every law retrieved. 🔥</p>
        )}

        <div className="mt-6 flex flex-wrap gap-3 justify-center">
          <button className="btn btn-gold" onClick={() => onRestart(cfg.pool)}>↻ Go again</button>
          {missed.length > 0 && (
            <button className="btn btn-ghost" onClick={() => onRestart(missed)}>🎯 Drill only my misses</button>
          )}
          <button className="btn btn-ghost" onClick={onExit}>← Drill menu</button>
        </div>
      </div>
    );
  }

  /* ---------- question ---------- */
  const room = roomOfLaw(q.n);
  const isLong = q.prompt.length > 70;

  return (
    <div className="max-w-3xl mx-auto fade-up">
      <div className="flex items-center justify-between gap-3 mb-3 text-sm">
        <button className="chip" onClick={onExit}>✕ Quit</button>
        <div className="flex items-center gap-4 text-[#cfc4aa]">
          {cfg.timed ? (
            <span className="font-display text-lg" style={{ color: timeLeft <= 10 ? "#f87171" : "#f3d98b" }}>
              ⏱ {Math.max(timeLeft, 0)}s
            </span>
          ) : (
            <span>
              {idx + 1} / {total}
            </span>
          )}
          <span>✅ {score}</span>
          {streak >= 3 && <span className="text-amber-300">🔥 {streak}</span>}
        </div>
      </div>
      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden mb-5">
        <div
          className="h-full transition-all duration-500"
          style={{
            width: cfg.timed ? `${(Math.max(timeLeft, 0) / SPEED_SECONDS) * 100}%` : `${(idx / total) * 100}%`,
            background: `linear-gradient(90deg, ${room.color2}, ${room.color})`,
          }}
        />
      </div>

      <div key={idx} className="panel p-5 sm:p-8 fade-up">
        <div className="label">{q.heading}</div>
        <div
          className={`mt-3 text-[#fff3cf] ${isLong ? "font-serif text-[1.35rem] leading-relaxed" : "font-display text-3xl sm:text-4xl font-bold leading-snug"}`}
        >
          {q.prompt}
        </div>
        {q.sub && <div className="mt-2 text-sm text-[#bdb299]">{q.sub}</div>}
        {q.chain && (
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            {q.chain.map((c, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <span className="rounded-lg px-2.5 py-1 text-[13px] bg-white/5 border border-[#e0b34133] text-[#eadfc4]">{c}</span>
                {i < q.chain!.length - 1 && <span className="text-[#e0b341]">→</span>}
              </span>
            ))}
          </div>
        )}

        {/* Multiple choice */}
        {q.response === "choice" && q.options && (
          <div className="mt-6 grid gap-2.5">
            {q.options.map((o, i) => {
              const picked = result?.given === o.key;
              let bg = "rgba(255,255,255,0.04)";
              let border = "rgba(224,179,65,0.2)";
              if (result) {
                if (o.correct) {
                  bg = "rgba(52,211,153,0.18)";
                  border = "#34d399";
                } else if (picked) {
                  bg = "rgba(239,68,68,0.18)";
                  border = "#ef4444";
                }
              }
              return (
                <button
                  key={o.key}
                  disabled={!!result}
                  onClick={() => submit(o.correct, o.key)}
                  className={`text-left rounded-xl px-4 py-3 text-[15px] transition-all flex gap-3 items-start ${
                    result ? "" : "hover:bg-[#e0b34120] hover:border-[#e0b341] cursor-pointer"
                  } ${result && picked && !o.correct ? "shake" : ""}`}
                  style={{ background: bg, border: `1px solid ${border}`, color: "#efe6d2" }}
                >
                  <span className="shrink-0 w-6 h-6 rounded-md grid place-items-center text-xs font-bold bg-black/40 text-[#e0b341]">{i + 1}</span>
                  <span>{o.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Typed */}
        {(q.response === "type-title" || q.response === "type-law" || q.response === "type-number") && (
          <form
            className="mt-6"
            onSubmit={(e) => {
              e.preventDefault();
              if (!result) submitTyped();
            }}
          >
            <input
              ref={inputRef}
              type="text"
              inputMode={q.response === "type-number" ? "numeric" : "text"}
              value={input}
              disabled={!!result}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                q.response === "type-number"
                  ? "Law number (1–48)…"
                  : q.response === "type-law"
                  ? "Type the law's number or its wording…"
                  : "Type the law…"
              }
              autoComplete="off"
              className={result ? (result.ok ? "!border-emerald-400" : "!border-red-400") : ""}
            />
            {!result && (
              <div className="mt-3 flex gap-2">
                <button type="submit" className="btn btn-gold" disabled={!input.trim()}>Check</button>
                <button type="button" className="btn btn-ghost" onClick={() => submit(false, "")}>I don't know</button>
              </div>
            )}
          </form>
        )}

        {/* Self-graded recall */}
        {q.response === "self" && (
          <div className="mt-6">
            {!revealed ? (
              <button className="btn btn-gold" onClick={() => setRevealed(true)}>👁️ Reveal the scene</button>
            ) : (
              <div className="space-y-2">
                {q.recallSteps!.map((s) => (
                  <div key={s.label} className="rounded-lg bg-black/30 border border-[#e0b34122] p-3">
                    <div className="label" style={{ color: room.color }}>{s.label}</div>
                    <div className="text-[14px] text-[#eadfc4]">{s.text}</div>
                  </div>
                ))}
                {!result && (
                  <div className="flex gap-3 pt-2 flex-wrap">
                    <button className="btn btn-gold" onClick={() => submit(true, "self")}>✅ I replayed it fully</button>
                    <button className="btn btn-ghost" onClick={() => submit(false, "self")}>❌ I missed parts</button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Result */}
        {result && (
          <div className="mt-6 space-y-3 pop">
            {q.response !== "self" && (
              <div
                className="rounded-xl p-4"
                style={{
                  background: result.ok ? "rgba(52,211,153,0.12)" : "rgba(239,68,68,0.12)",
                  border: `1px solid ${result.ok ? "#34d39988" : "#ef444488"}`,
                }}
              >
                <div className="font-display font-bold" style={{ color: result.ok ? "#6ee7b7" : "#fca5a5" }}>
                  {result.ok ? (result.overridden ? "✔ Counted as correct" : "✔ Correct") : "✘ Not quite"}
                </div>
                {!result.ok && <div className="text-sm text-[#efe6d2] mt-1">Answer: {q.answer}</div>}
              </div>
            )}
            {(!result.ok || q.response === "self" || !cfg.timed) && <Recap n={q.n} compact={result.ok && q.response !== "self" && cfg.timed} />}
            {!cfg.timed && (
              <div className="flex flex-wrap gap-3 items-center">
                <button className="btn btn-gold" onClick={next}>
                  {idx + 1 >= total ? "Finish →" : "Next →"} <span className="opacity-60 text-xs">Enter</span>
                </button>
                {!result.ok && q.response.startsWith("type") && result.given && (
                  <button className="btn btn-ghost" onClick={override}>My answer was right</button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Room walk-through (fill all six loci in order)                     */
/* ------------------------------------------------------------------ */

function OrderDrill({
  roomId,
  backward,
  onExit,
  onOpenLaw,
}: {
  roomId: number;
  backward: boolean;
  onExit: () => void;
  onOpenLaw: (n: number) => void;
}) {
  const room = ROOMS[roomId - 1];
  const order = lawsInRoom(roomId);
  const seq = backward ? [...order].reverse() : order;
  const [options] = useState(() => [...order].sort(() => Math.random() - 0.5));
  const [step, setStep] = useState(0);
  const [mistakeHere, setMistakeHere] = useState(false);
  const [mistakes, setMistakes] = useState<number[]>([]);
  const [flash, setFlash] = useState(0);

  const placed = seq.slice(0, step).map((l) => l.n);
  const finished = step >= 6;

  const pick = (n: number) => {
    const expected = seq[step];
    if (n === expected.n) {
      if (!mistakeHere) recordAnswer(n, true);
      if (step === 5) bumpSession();
      setStep(step + 1);
      setMistakeHere(false);
    } else {
      if (!mistakeHere) {
        recordAnswer(expected.n, false);
        setMistakes((m) => [...m, expected.n]);
      }
      setMistakeHere(true);
      setFlash((f) => f + 1);
    }
  };

  return (
    <div className="max-w-3xl mx-auto fade-up">
      <div className="flex justify-between items-center mb-4">
        <button className="chip" onClick={onExit}>✕ Quit</button>
        <div className="label">{backward ? "Walking backward ◀" : "Walking forward ▶"}</div>
      </div>
      <div
        className="rounded-2xl p-5 mb-5"
        style={{ background: `linear-gradient(135deg, ${room.color}30, ${room.color2}80)`, border: `1px solid ${room.color}55` }}
      >
        <div className="font-display text-2xl font-black text-[#fff3cf]">
          {room.emoji} {room.name}
        </div>
        <p className="text-sm text-[#e3d8bd] mt-1">
          Stand at each stop in turn and choose the law that lives there.
        </p>
      </div>

      <div className="space-y-2">
        {seq.map((l, i) => {
          const done = i < step;
          const cur = i === step && !finished;
          return (
            <div
              key={`${l.n}-${cur ? flash : 0}`}
              className={`rounded-xl p-3 flex items-center gap-3 transition-all ${cur && flash ? "shake" : ""}`}
              style={{
                background: done ? "rgba(52,211,153,0.12)" : cur ? `${room.color}22` : "rgba(255,255,255,0.03)",
                border: `1px solid ${done ? "#34d39966" : cur ? room.color : "rgba(224,179,65,0.12)"}`,
                opacity: !done && !cur ? 0.55 : 1,
              }}
            >
              <div className="w-9 h-9 shrink-0 rounded-full grid place-items-center font-display font-bold bg-black/40" style={{ color: room.color }}>
                {backward ? 6 - i : i + 1}
              </div>
              <div className="min-w-0">
                <div className="text-[11px] label">{l.locus}</div>
                <div className="text-[15px] text-[#fbf1d6] leading-snug">
                  {done ? `${l.emoji} Law ${l.n} — ${l.title}` : cur ? "❓ Which law lives here?" : "…"}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {!finished ? (
        <div className="mt-6">
          <div className="label mb-2">Remaining laws</div>
          {mistakeHere && <p className="text-sm text-red-300 mb-2">Not that one. Revisit {seq[step].locus} in your mind and try again.</p>}
          <div className="grid gap-2">
            {options
              .filter((l) => !placed.includes(l.n))
              .map((l) => (
                <button
                  key={l.n}
                  onClick={() => pick(l.n)}
                  className="text-left rounded-xl px-4 py-3 text-[14.5px] cursor-pointer transition hover:bg-[#e0b34120] hover:border-[#e0b341]"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(224,179,65,0.2)" }}
                >
                  {l.title}
                </button>
              ))}
          </div>
        </div>
      ) : (
        <div className="mt-8 text-center">
          <div className="text-5xl">{mistakes.length === 0 ? "🏆" : "👑"}</div>
          <h3 className="font-display text-2xl font-black gold-text mt-2">
            {mistakes.length === 0 ? "Perfect walk!" : `Room walked with ${mistakes.length} slip${mistakes.length > 1 ? "s" : ""}`}
          </h3>
          {mistakes.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2 justify-center">
              {mistakes.map((n) => (
                <button key={n} className="chip" onClick={() => onOpenLaw(n)}>
                  Law {n} ↗
                </button>
              ))}
            </div>
          )}
          <div className="mt-5 flex gap-3 justify-center flex-wrap">
            <button className="btn btn-gold" onClick={() => onExit()}>← Drill menu</button>
          </div>
        </div>
      )}
    </div>
  );
}
