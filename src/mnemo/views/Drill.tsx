import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { NUMBERS, BY_NUMBER } from "../data/numbers";
import { PAIRS, BY_PAIR } from "../data/pao";
import { useStore } from "../lib/store";
import { useMnemoLevels } from "../lib/levels";
import { beep, normalizeDigits, normalizeWord, shuffle } from "../lib/utils";
import { Button, Card, Pill, SectionTitle, Segmented } from "../components/ui";
import { cn } from "@/utils/cn";

type Mode = "n2w" | "w2n" | "p2n" | "pao" | "mixed";
type InputStyle = "choice" | "type";
type RangeKey = "all" | "1-25" | "26-50" | "51-75" | "76-100";

type Question =
  | { kind: "n2w"; n: number; answer: string; options: string[]; pool: string[] }
  | { kind: "w2n"; word: string; emoji: string; speak: string; answer: string; options: string[]; pool: string[] }
  | { kind: "p2n"; pair: string; person: string; emoji: string; answer: string; options: string[]; pool: string[] }
  | { kind: "n2p"; pair: string; person: string; emoji: string; answer: string; options: string[]; pool: string[] }

  | { kind: "pao2d"; digits: string; person: string; personEmoji: string; action: string; actionEmoji: string; answer: string; options: string[] }
  | { kind: "d2pao"; digits: string; person: string; personEmoji: string; action: string; actionEmoji: string; answer: string; options: string[]; decoys: Array<{ person: string; emoji: string; action: string; actionEmoji: string }> };

const MODES: Array<{ value: Mode; label: string; hint: string }> = [
  { value: "n2w", label: "Number → Picture", hint: "25 becomes…" },
  { value: "w2n", label: "Picture → Number", hint: "Nail is…" },
  { value: "p2n", label: "Character ↔ Number", hint: "Chuck Norris is… / 24 is…" },
  { value: "pao", label: "4-digit stories", hint: "Person + Action ↔ digits" },
  { value: "mixed", label: "Mixed", hint: "Everything at once" },
];

const RANGES: Array<{ value: RangeKey; label: string }> = [
  { value: "all", label: "All" },
  { value: "1-25", label: "1–25" },
  { value: "26-50", label: "26–50" },
  { value: "51-75", label: "51–75" },
  { value: "76-100", label: "76–100" },
];

function inRange(n: number, r: RangeKey) {
  if (r === "all") return true;
  if (r === "1-25") return n <= 25;
  if (r === "26-50") return n > 25 && n <= 50;
  if (r === "51-75") return n > 50 && n <= 75;
  return n > 75;
}

const pairPool = PAIRS.map((p) => p.pair);

function pickWeighted<T>(items: T[], weight: (item: T) => number): T {
  const total = items.reduce((s, it) => s + Math.max(0.05, weight(it)), 0);
  let r = Math.random() * total;
  for (const it of items) {
    r -= Math.max(0.05, weight(it));
    if (r <= 0) return it;
  }
  return items[items.length - 1];
}

export function Drill() {
  const { stats, answerNumber, answerPair, sound } = useStore();
  const { isLevelUnlocked, completeLevel } = useMnemoLevels();

  const initialRange: RangeKey = isLevelUnlocked("drill-76-100")
    ? "76-100"
    : isLevelUnlocked("drill-51-75")
      ? "51-75"
      : isLevelUnlocked("drill-26-50")
        ? "26-50"
        : "1-25";

  const [mode, setMode] = useState<Mode>("n2w");
  const [inputStyle, setInputStyle] = useState<InputStyle>("choice");
  const [range, setRange] = useState<RangeKey>(initialRange);
  const [showHints, setShowHints] = useState(true);
  const [showEmojis, setShowEmojis] = useState(true);

  const [question, setQuestion] = useState<Question | null>(null);
  const [typed, setTyped] = useState("");
  const [picked, setPicked] = useState<string | null>(null);
  const [verdict, setVerdict] = useState<"right" | "wrong" | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [count, setCount] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [finished, setFinished] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const timer = useRef<number | null>(null);

  const numberPool = useMemo(
    () => NUMBERS.filter((c) => inRange(c.n, range)).map((c) => c.n),
    [range],
  );

  const weightNumber = useCallback(
    (n: number) => {
      const m = stats.numbers[String(n)];
      return 1 + (m?.wrong ?? 0) * 2.2 - (m?.right ?? 0) * 0.35;
    },
    [stats.numbers],
  );

  const weightPair = useCallback(
    (p: string) => {
      const m = stats.pairs[p];
      return 1 + (m?.wrong ?? 0) * 2.2 - (m?.right ?? 0) * 0.35;
    },
    [stats.pairs],
  );

  const makeQuestion = useCallback((): Question => {
    const realMode: Mode =
      mode === "mixed"
        ? (["n2w", "w2n", "p2n", "pao"] as const)[Math.floor(Math.random() * 4)]
        : mode;

    if (realMode === "n2w") {
      const n = pickWeighted(numberPool, weightNumber);
      const c = BY_NUMBER.get(n)!;
      const others = shuffle(NUMBERS.filter((x) => x.n !== n)).slice(0, 3);
      return {
        kind: "n2w",
        n,
        answer: c.word,
        pool: [c.word, ...others.map((o) => o.word)],
        options: shuffle([c.word, ...others.map((o) => o.word)]),
      };
    }

    if (realMode === "w2n") {
      const n = pickWeighted(numberPool, weightNumber);
      const c = BY_NUMBER.get(n)!;
      const others = shuffle(numberPool.filter((x) => x !== n)).slice(0, 3);
      return {
        kind: "w2n",
        word: c.word,
        emoji: c.emoji,
        speak: c.speak,
        answer: String(n),
        pool: [String(n), ...others.map(String)],
        options: shuffle([String(n), ...others.map(String)]),
      };
    }

    if (realMode === "p2n") {
      const p = pickWeighted(pairPool, weightPair);
      const card = BY_PAIR.get(p)!;
      const others = shuffle(pairPool.filter((x) => x !== p)).slice(0, 3);
      if (Math.random() < 0.5) {
        return {
          kind: "p2n",
          pair: p,
          person: card.person,
          emoji: card.personEmoji,
          answer: p,
          pool: [p, ...others],
          options: shuffle([p, ...others]),
        };
      }
      const people = shuffle(PAIRS.filter((x) => x.pair !== p))
        .slice(0, 3)
        .map((x) => x.person);
      return {
        kind: "n2p",
        pair: p,
        person: card.person,
        emoji: card.personEmoji,
        answer: card.person,
        pool: [card.person, ...people],
        options: shuffle([card.person, ...people]),
      };
    }

    // 4-digit story mode, both directions
    const dir = Math.random() < 0.5 ? "pao2d" : "d2pao";
    const a = pickWeighted(pairPool, weightPair);
    let b = pickWeighted(pairPool, weightPair);
    let guard = 0;
    while (b === a && guard++ < 10) b = pickWeighted(pairPool, weightPair);
    const ca = BY_PAIR.get(a)!;
    const cb = BY_PAIR.get(b)!;
    const digits = `${a}${b}`;

    if (dir === "pao2d") {
      const others: string[] = [];
      while (others.length < 3) {
        const d = `${shuffle(pairPool)[0]}${shuffle(pairPool)[0]}`;
        if (d !== digits && !others.includes(d)) others.push(d);
      }
      return {
        kind: "pao2d",
        digits,
        person: ca.person,
        personEmoji: ca.personEmoji,
        action: cb.action,
        actionEmoji: cb.actionEmoji,
        answer: digits,
        options: shuffle([digits, ...others]),
      };
    }

    const decoys: Array<{ person: string; emoji: string; action: string; actionEmoji: string }> = [];
    while (decoys.length < 3) {
      const x = shuffle(pairPool)[0];
      const y = shuffle(pairPool)[0];
      if (`${x}${y}` === digits) continue;
      const cx = BY_PAIR.get(x)!;
      const cy = BY_PAIR.get(y)!;
      if (decoys.some((d) => d.person === cx.person && d.action === cy.action)) continue;
      decoys.push({ person: cx.person, emoji: cx.personEmoji, action: cy.action, actionEmoji: cy.actionEmoji });
    }
    return {
      kind: "d2pao",
      digits,
      person: ca.person,
      personEmoji: ca.personEmoji,
      action: cb.action,
      actionEmoji: cb.actionEmoji,
      answer: `${ca.person} ${cb.action}`,
      options: shuffle([`${ca.person} ${cb.action}`, ...decoys.map((d) => `${d.person} ${d.action}`)]),
      decoys,
    };
  }, [mode, numberPool, weightNumber, weightPair]);

  const next = useCallback(() => {
    if (timer.current) window.clearTimeout(timer.current);
    setQuestion(makeQuestion());
    setTyped("");
    setPicked(null);
    setVerdict(null);
    setCount((c) => c + 1);
  }, [makeQuestion]);

  // first question
  useEffect(() => {
    setQuestion(makeQuestion());
    setCount(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // reset when settings change
  useEffect(() => {
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setCount(0);
    setAnswered(0);
    setFinished(false);
    setVerdict(null);
    setTyped("");
    setPicked(null);
    setQuestion(makeQuestion());
    setCount(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, inputStyle, range]);

  useEffect(() => {
    if (inputStyle === "type" && !verdict) inputRef.current?.focus();
  }, [inputStyle, verdict, question]);

  const submit = useCallback(
    (raw: string) => {
      if (!question || verdict) return;
      let ok = false;

      if (question.kind === "n2w") {
        ok = normalizeWord(raw) === normalizeWord(question.answer);
      } else if (question.kind === "w2n" || question.kind === "p2n") {
        ok = normalizeDigits(raw) === normalizeDigits(question.answer);
      } else if (question.kind === "pao2d") {
        ok = normalizeDigits(raw) === normalizeDigits(question.answer);
      } else {
        // n2p, d2pao
        ok = normalizeWord(raw) === normalizeWord(question.answer);
      }

      setVerdict(ok ? "right" : "wrong");
      setAnswered((a) => a + 1);
      if (sound) beep(ok ? "right" : "wrong");
      setScore((s) => s + (ok ? 1 : 0));
      setStreak((s) => {
        const ns = ok ? s + 1 : 0;
        setBestStreak((b) => Math.max(b, ns));
        if (ns >= 10) {
          if (mode === "p2n" || mode === "pao" || mode === "mixed") {
            completeLevel("drill-pao");
          } else if (range === "1-25") {
            completeLevel("drill-1-25");
          } else if (range === "26-50") {
            completeLevel("drill-26-50");
          } else if (range === "51-75") {
            completeLevel("drill-51-75");
          } else if (range === "76-100") {
            completeLevel("drill-76-100");
          }
        }
        return ns;
      });

      // Record mastery — use the right identifier for each question kind
      if (question.kind === "n2w") {
        answerNumber(question.n, ok);
      } else if (question.kind === "w2n") {
        const n = Number(question.answer);
        if (Number.isFinite(n)) answerNumber(n, ok);
      } else if (question.kind === "p2n") {
        answerPair(question.answer, ok);
      } else if (question.kind === "n2p") {
        answerPair(question.pair, ok);
      } else {
        // pao2d / d2pao — record both pairs
        answerPair(question.digits.slice(0, 2), ok);
        answerPair(question.digits.slice(2, 4), ok);
      }

      // Auto-advance on correct choice; wrong answers always pause to show the answer
      if (ok && inputStyle === "choice") {
        timer.current = window.setTimeout(() => next(), 900);
      }
    },
    [question, verdict, sound, inputStyle, next, answerNumber, answerPair],
  );

  // keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (finished) return;
      if (e.key === "Enter") {
        if (verdict) next();
        else if (typed.trim()) submit(typed);
        return;
      }
      if (inputStyle === "choice" && !verdict && question?.options && /^[1-4]$/.test(e.key)) {
        const opt = question.options[Number(e.key) - 1];
        if (opt) {
          setPicked(opt);
          submit(opt);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [finished, verdict, typed, submit, next, inputStyle, question]);

  useEffect(() => () => void (timer.current && window.clearTimeout(timer.current)), []);

  const accuracy = answered > 0 ? Math.round((score / answered) * 100) : 0;

  if (finished) {
    const weakNumbers = Object.entries(stats.numbers)
      .filter(([, m]) => m.wrong > 0)
      .sort((a, b) => b[1].wrong - a[1].wrong)
      .slice(0, 8);
    return (
      <div className="mx-auto max-w-2xl py-10">
        <Card className="p-8 text-center">
          <Pill tone="amber" className="mb-4">
            Session complete
          </Pill>
          <h2 className="font-display text-4xl font-extrabold text-white">
            {score} <span className="text-slate-500">/</span> {answered}
          </h2>
          <p className="mt-2 text-slate-400">
            {accuracy}% accuracy · best streak {bestStreak}
          </p>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {[
              { k: "Answered", v: answered },
              { k: "Correct", v: score },
              { k: "Best streak", v: bestStreak },
            ].map((s) => (
              <div key={s.k} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="font-display text-2xl font-bold text-white">{s.v}</div>
                <div className="text-[11px] tracking-wide text-slate-400 uppercase">{s.k}</div>
              </div>
            ))}
          </div>
          {weakNumbers.length > 0 && (
            <div className="mt-8 text-left">
              <div className="mb-2 text-[11px] font-bold tracking-widest text-slate-400 uppercase">Weak spots</div>
              <div className="flex flex-wrap gap-2">
                {weakNumbers.map(([n, m]) => (
                  <span key={n} className="rounded-lg border border-rose-400/25 bg-rose-500/10 px-2.5 py-1 text-xs text-rose-200">
                    {n} · {BY_NUMBER.get(Number(n))?.word} <span className="text-rose-300/60">({m.wrong}✗)</span>
                  </span>
                ))}
              </div>
            </div>
          )}
          <div className="mt-8 flex justify-center gap-3">
            <Button onClick={() => { setFinished(false); setScore(0); setStreak(0); setCount(1); setAnswered(0); setVerdict(null); setTyped(""); setPicked(null); setQuestion(makeQuestion()); }}>
              New session
            </Button>
            <Button variant="subtle" onClick={() => { setFinished(false); next(); }}>
              Keep drilling
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10">
      <SectionTitle
        eyebrow="Drill"
        title="Quiz yourself both ways"
        desc="Answer with the mouse or the keyboard — keys 1–4 pick an option, Enter submits or advances. Wrong answers come back sooner."
      />

      {/* controls */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          {MODES.map((m) => {
            const locked = (m.value === "p2n" || m.value === "pao" || m.value === "mixed") && !isLevelUnlocked("drill-pao");
            return (
              <button
                key={m.value}
                type="button"
                disabled={locked}
                onClick={() => setMode(m.value)}
                title={locked ? "Reach a 10-streak on 76–100 to unlock" : m.hint}
                className={cn(
                  "rounded-xl px-3 py-1.5 text-xs font-bold transition",
                  mode === m.value
                    ? "bg-violet-500/30 text-white ring-1 ring-violet-400/50"
                    : locked
                      ? "bg-white/[0.02] text-slate-600 cursor-not-allowed"
                      : "bg-white/5 text-slate-300 hover:bg-white/10",
                )}
              >
                {m.label} {locked ? "🔒" : ""}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Segmented
            options={[
              { value: "choice", label: "Multiple choice" },
              { value: "type", label: "Type the answer" },
            ]}
            value={inputStyle}
            onChange={setInputStyle}
          />
          {mode !== "p2n" && mode !== "pao" && (
            <div className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-white/5 p-1">
              {RANGES.map((r) => {
                const locked =
                  (r.value === "26-50" && !isLevelUnlocked("drill-26-50")) ||
                  (r.value === "51-75" && !isLevelUnlocked("drill-51-75")) ||
                  (r.value === "76-100" && !isLevelUnlocked("drill-76-100")) ||
                  (r.value === "all" && !isLevelUnlocked("drill-pao"));
                return (
                  <button
                    key={r.value}
                    type="button"
                    disabled={locked}
                    onClick={() => setRange(r.value)}
                    title={locked ? "Clear the previous range with a 10-streak (100%) to unlock" : r.label}
                    className={cn(
                      "rounded-lg px-2.5 py-1 text-xs font-semibold transition",
                      range === r.value
                        ? "bg-violet-500 text-white"
                        : locked
                          ? "text-slate-600 cursor-not-allowed"
                          : "text-slate-300 hover:bg-white/10",
                    )}
                  >
                    {r.label} {locked ? "🔒" : ""}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300">
          <label className="flex cursor-pointer items-center gap-2.5 select-none">
            <input
              type="checkbox"
              checked={!showHints}
              onChange={(e) => setShowHints(!e.target.checked)}
              className="h-4 w-4 accent-violet-500"
            />
            <span>Hide letter hints</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2.5 select-none">
            <input
              type="checkbox"
              checked={!showEmojis}
              onChange={(e) => setShowEmojis(!e.target.checked)}
              className="h-4 w-4 accent-violet-500"
            />
            <span>Hide emojis</span>
          </label>
        </div>
      </div>

      {/* scoreboard */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { k: "Score", v: score },
          { k: "Streak", v: `🔥 ${streak}` },
          { k: "Accuracy", v: `${accuracy}%` },
          { k: "Question", v: `${count}` },
        ].map((s) => (
          <div key={s.k} className="glass rounded-2xl px-4 py-3">
            <div className="font-display text-xl font-bold text-white">{s.v}</div>
            <div className="text-[10px] font-semibold tracking-widest text-slate-400 uppercase">{s.k}</div>
          </div>
        ))}
      </div>

      {/* question */}
      {question && (
        <Card
          className={cn(
            "relative overflow-hidden p-6 transition-colors sm:p-10",
            verdict === "right" && "border-emerald-400/40",
            verdict === "wrong" && "border-rose-400/40",
          )}
          glow={verdict === "right"}
        >
          <div className="mb-6 flex items-center justify-between">
            <Pill tone="violet">
              {question.kind === "n2w" && "Number → Picture"}
              {question.kind === "w2n" && "Picture → Number"}
              {question.kind === "p2n" && "Character → Number"}
              {question.kind === "n2p" && "Number → Character"}

              {question.kind === "pao2d" && "Person + Action → 4 digits"}
              {question.kind === "d2pao" && "4 digits → Person + Action"}
            </Pill>
            <button onClick={() => setFinished(true)} className="text-xs text-slate-500 transition hover:text-slate-300">
              End session
            </button>
          </div>

          <div className={cn("text-center", verdict === "wrong" && "animate-shake")}>
            {question.kind === "n2w" && (
              <>
                <div className="font-mono text-7xl font-extrabold tracking-tight text-white sm:text-8xl">{question.n}</div>
                {showHints && (
                  <div className="mt-3 text-sm text-slate-400">
                    {BY_NUMBER.get(question.n)?.sounds.join(" + ")} · {BY_NUMBER.get(question.n)?.speak}
                  </div>
                )}
              </>
            )}

            {question.kind === "w2n" && (
              <>
                {showEmojis && <div className="text-8xl leading-none">{question.emoji}</div>}
                <div className={cn("font-display text-4xl font-extrabold text-white", showEmojis && "mt-4")}>
                  {question.word}
                </div>
                {showHints && <div className="mt-2 font-mono text-xs text-amber-300/80">{question.speak}</div>}
              </>
            )}

            {question.kind === "p2n" && (
              <>
                {showEmojis && <div className="text-8xl leading-none">{question.emoji}</div>}
                <div className={cn("font-display text-4xl font-extrabold text-white", showEmojis && "mt-4")}>
                  {question.person}
                </div>
                <div className="mt-2 text-sm text-slate-400">Which two digits does this character stand for?</div>
              </>
            )}

            {question.kind === "n2p" && (
              <>
                <div className="font-mono text-7xl font-extrabold tracking-tight text-white sm:text-8xl">{question.pair}</div>
                <div className="mt-3 text-sm text-slate-400">Who is your character for this pair of digits?</div>
              </>
            )}

            {(question.kind === "pao2d" || question.kind === "d2pao") && (
              <div className="mx-auto max-w-lg">
                {question.kind === "d2pao" ? (
                  <>
                    <div className="font-mono text-6xl font-extrabold tracking-[0.18em] text-white sm:text-7xl">
                      {question.digits}
                    </div>
                    <div className="mt-3 text-sm text-slate-400">Pick the character and action for this number</div>
                  </>
                ) : (
                  <div className="flex items-center justify-center gap-4">
                    <div className="glass rounded-2xl p-5">
                      {showEmojis && <div className="mb-2 text-6xl leading-none">{question.personEmoji}</div>}
                      <div className="text-[10px] font-bold tracking-widest text-violet-300 uppercase">Person</div>
                      <div className="font-display text-lg font-bold text-white">{question.person}</div>
                    </div>
                    <span className="font-display text-3xl text-slate-500">+</span>
                    <div className="glass rounded-2xl p-5">
                      {showEmojis && <div className="mb-2 text-6xl leading-none">{question.actionEmoji}</div>}
                      <div className="text-[10px] font-bold tracking-widest text-fuchsia-300 uppercase">Action</div>
                      <div className="font-display text-lg font-bold text-white">{question.action}</div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* answers */}
          <div className="mt-8">
            {inputStyle === "choice" ? (
              <div className="grid grid-cols-2 gap-3">
                {question.options.map((opt, i) => {
                  const isAnswer = opt === question.answer;
                  const isPicked = picked === opt;
                  const emojiFor =
                    question.kind === "n2w"
                      ? NUMBERS.find((c) => c.word === opt)?.emoji
                      : question.kind === "n2p"
                        ? PAIRS.find((p) => p.person === opt)?.personEmoji
                        : undefined;
                  return (
                    <button
                      key={opt}
                      onClick={() => {
                        if (verdict) return;
                        setPicked(opt);
                        submit(opt);
                      }}
                      className={cn(
                        "rounded-2xl border px-4 py-4 text-left transition-all duration-200",
                        !verdict && "border-white/10 bg-white/5 hover:-translate-y-0.5 hover:border-violet-400/50 hover:bg-violet-500/10",
                        verdict && isAnswer && "border-emerald-400/60 bg-emerald-500/15",
                        verdict && !isAnswer && isPicked && "border-rose-400/60 bg-rose-500/15",
                        verdict && !isAnswer && !isPicked && "border-white/5 bg-white/[0.02] opacity-50",
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white/10 font-mono text-xs font-bold text-slate-300">
                          {i + 1}
                        </span>
                        <span className="font-display text-base font-bold text-white">
                          {showEmojis && emojiFor && <span className="mr-2 text-2xl align-middle">{emojiFor}</span>}
                          {opt}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (verdict) {
                    next();
                  } else if (typed.trim()) {
                    submit(typed);
                  }
                }}
                className="mx-auto flex max-w-sm flex-col gap-3"
              >
                <div className="flex gap-2">
                  <input
                    ref={inputRef}
                    value={typed}
                    readOnly={!!verdict}
                    onChange={(e) =>
                      setTyped(
                        question.kind === "w2n" || question.kind === "p2n" || question.kind === "pao2d"
                          ? normalizeDigits(e.target.value)
                          : e.target.value,
                      )
                    }
                    placeholder={
                      question.kind === "n2w"
                        ? "the picture word…"
                        : question.kind === "d2pao"
                          ? "person + action…"
                          : question.kind === "n2p"
                            ? "the character…"
                            : "digits…"
                    }
                    className={cn(
                      "flex-1 rounded-xl border bg-night-900/70 px-4 py-3 text-center font-mono text-lg font-bold tracking-widest text-white outline-none placeholder:font-sans placeholder:tracking-normal placeholder:text-sm placeholder:font-medium placeholder:text-slate-500 focus:ring-4",
                      !verdict && "border-white/10 focus:border-violet-400/60 focus:ring-violet-500/15",
                      verdict === "right" && "border-emerald-400/50 bg-emerald-900/20",
                      verdict === "wrong" && "border-rose-400/50 bg-rose-900/20 line-through opacity-60",
                    )}
                  />
                  <Button type="submit">{verdict ? "Next →" : "Check"}</Button>
                </div>
                {verdict === "wrong" && (
                  <div className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200 animate-pop">
                    <span className="font-bold">✗ Not quite.</span> The answer is{" "}
                    <span className="font-bold text-white">{question.answer}</span>
                    {question.kind === "n2w" && ` (${BY_NUMBER.get(question.n)?.speak})`}
                    {question.kind === "w2n" && ` (${question.speak})`}
                  </div>
                )}
                {verdict === "right" && (
                  <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-sm font-bold text-emerald-200 animate-pop">
                    ✓ Correct!
                  </div>
                )}
              </form>
            )}
          </div>

          {/* feedback — shown below choice buttons; type-mode shows feedback inline above */}
          {verdict && inputStyle === "choice" && (
            <div
              className={cn(
                "mt-6 rounded-2xl border p-4 text-sm animate-pop",
                verdict === "right" ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-200" : "border-rose-400/30 bg-rose-500/10 text-rose-200",
              )}
            >
              {verdict === "right" ? (
                <span className="font-bold">✓ Correct</span>
              ) : (
                <span>
                  <span className="font-bold">✗ Not quite.</span> The answer is{" "}
                  <span className="font-bold text-white">{question.answer}</span>
                  {question.kind === "n2w" && ` (${BY_NUMBER.get(question.n)?.speak})`}
                  {question.kind === "w2n" && ` (${question.speak})`}
                </span>
              )}
              <button onClick={next} className="ml-3 font-bold underline opacity-80 hover:opacity-100">
                Next →
              </button>
            </div>
          )}
        </Card>
      )}
    </div>
  );
}
