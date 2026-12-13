import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import KeyChart from "./KeyChart";
import {
  BEST_TIME_STORAGE_KEY,
  MAPPINGS,
  NUMBER_TO_LETTER,
  formatTime,
  loadBestTime,
  pickRandomNumber,
} from "./sounds";
import { cn } from "@/utils/cn";

type Phase = "asking" | "correct" | "wrong";

const RUN_TARGET = 10;

function saveBestTime(ms: number | null) {
  try {
    if (ms === null) {
      window.localStorage.removeItem(BEST_TIME_STORAGE_KEY);
    } else {
      window.localStorage.setItem(BEST_TIME_STORAGE_KEY, String(ms));
    }
  } catch {
    // Ignore storage errors (e.g., private browsing restrictions).
  }
}

export default function CardsTrainer({
  onBack,
  onSwitchSide,
}: {
  onBack: () => void;
  onSwitchSide: () => void;
}) {
  const [currentNumber, setCurrentNumber] = useState<number>(() => pickRandomNumber(null));
  const [cardNo, setCardNo] = useState(1);
  const [phase, setPhase] = useState<Phase>("asking");
  const [value, setValue] = useState("");
  const [submittedValue, setSubmittedValue] = useState("");
  const [nudge, setNudge] = useState(false);
  const [shake, setShake] = useState(false);

  const [correctCount, setCorrectCount] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [streak, setStreak] = useState(0);
  const [solved, setSolved] = useState<number[]>([]);

  const [runStreak, setRunStreak] = useState(0);
  const [runCompleted, setRunCompleted] = useState(false);
  const [lastRunTimeMs, setLastRunTimeMs] = useState<number | null>(null);
  const [isNewBestRun, setIsNewBestRun] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [bestTimeMs, setBestTimeMs] = useState<number | null>(loadBestTime);

  const [instantCheck, setInstantCheck] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const timerStartRef = useRef<number | null>(null);
  const timerIntervalRef = useRef<number | null>(null);
  const autoAdvanceRef = useRef<number | null>(null);

  const asking = phase === "asking";
  const expectedLetter = NUMBER_TO_LETTER[currentNumber];

  const clearAutoAdvance = useCallback(() => {
    if (autoAdvanceRef.current !== null) {
      window.clearTimeout(autoAdvanceRef.current);
      autoAdvanceRef.current = null;
    }
  }, []);

  const stopTimerInterval = useCallback(() => {
    if (timerIntervalRef.current !== null) {
      window.clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
  }, []);

  const startRunTimer = useCallback(() => {
    if (timerStartRef.current !== null) return;
    timerStartRef.current = performance.now();
    timerIntervalRef.current = window.setInterval(() => {
      if (timerStartRef.current !== null) {
        setElapsedMs(performance.now() - timerStartRef.current);
      }
    }, 50);
  }, []);

  const stopRunTimer = useCallback((): number => {
    stopTimerInterval();
    if (timerStartRef.current === null) return 0;
    const elapsed = performance.now() - timerStartRef.current;
    timerStartRef.current = null;
    setElapsedMs(elapsed);
    return elapsed;
  }, [stopTimerInterval]);

  const resetRunTimer = useCallback(() => {
    stopTimerInterval();
    timerStartRef.current = null;
    setElapsedMs(0);
  }, [stopTimerInterval]);

  const nextQuestion = useCallback(() => {
    clearAutoAdvance();
    setRunCompleted((wasCompleted) => {
      if (wasCompleted) {
        setRunStreak(0);
        resetRunTimer();
      }
      return false;
    });
    setLastRunTimeMs(null);
    setIsNewBestRun(false);
    setCurrentNumber((prev) => pickRandomNumber(prev));
    setCardNo((n) => n + 1);
    setValue("");
    setSubmittedValue("");
    setNudge(false);
    setPhase("asking");
    inputRef.current?.focus();
  }, [clearAutoAdvance, resetRunTimer]);

  const evaluateAnswer = useCallback(
    (candidate: string) => {
      const raw = candidate.trim().toUpperCase();
      if (!/^[A-Z]$/.test(raw)) {
        setNudge(true);
        inputRef.current?.focus();
        return;
      }

      startRunTimer();
      setNudge(false);
      setSubmittedValue(raw);
      setTotalAttempts((n) => n + 1);

      if (raw === expectedLetter) {
        const nextRunStreak = runStreak + 1;
        setCorrectCount((n) => n + 1);
        setStreak((n) => n + 1);
        setRunStreak(nextRunStreak);
        setSolved((list) => (list.includes(currentNumber) ? list : [...list, currentNumber]));
        setPhase("correct");

        if (nextRunStreak === RUN_TARGET) {
          const elapsed = stopRunTimer();
          setRunCompleted(true);
          setLastRunTimeMs(elapsed);
          const newBest = bestTimeMs === null || elapsed < bestTimeMs;
          setIsNewBestRun(newBest);
          if (newBest) {
            setBestTimeMs(elapsed);
            saveBestTime(elapsed);
          }
        } else {
          clearAutoAdvance();
          autoAdvanceRef.current = window.setTimeout(() => {
            nextQuestion();
          }, 450);
        }
      } else {
        setStreak(0);
        setRunStreak(0);
        setRunCompleted(false);
        setLastRunTimeMs(null);
        setIsNewBestRun(false);
        resetRunTimer();
        setShake(true);
        setPhase("wrong");
      }

      inputRef.current?.focus();
    },
    [
      bestTimeMs,
      clearAutoAdvance,
      currentNumber,
      expectedLetter,
      nextQuestion,
      resetRunTimer,
      runStreak,
      startRunTimer,
      stopRunTimer,
    ],
  );

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!asking) {
      nextQuestion();
      return;
    }
    evaluateAnswer(value);
  }

  function handleResetScore() {
    clearAutoAdvance();
    resetRunTimer();
    setCorrectCount(0);
    setTotalAttempts(0);
    setStreak(0);
    setSolved([]);
    setRunStreak(0);
    setRunCompleted(false);
    setLastRunTimeMs(null);
    setIsNewBestRun(false);
    setCurrentNumber((prev) => pickRandomNumber(prev));
    setCardNo(1);
    setValue("");
    setSubmittedValue("");
    setNudge(false);
    setPhase("asking");
    inputRef.current?.focus();
  }

  function handleClearBest() {
    setBestTimeMs(null);
    saveBestTime(null);
    inputRef.current?.focus();
  }

  // Focus the input on initial load and clean up timers on unmount.
  useEffect(() => {
    inputRef.current?.focus();
    return () => {
      clearAutoAdvance();
      stopTimerInterval();
    };
  }, [clearAutoAdvance, stopTimerInterval]);

  // Allow Enter anywhere on the page to advance when waiting for the next card.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (asking || event.key !== "Enter") return;
      const active = document.activeElement;
      if (active === inputRef.current || active?.tagName === "BUTTON") return;
      event.preventDefault();
      nextQuestion();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [asking, nextQuestion]);

  const accuracyText =
    totalAttempts === 0 ? "\u2014" : `${Math.round((correctCount / totalAttempts) * 100)}%`;

  return (
    <main className="theme-cards min-h-screen overflow-x-clip">
      <div className="mx-auto w-full max-w-xl px-5 pt-6 pb-16 sm:pt-10">
        <div className="mb-6 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-chalk/25 px-4 text-sm font-semibold text-chalk transition-colors hover:border-chalk/60 hover:bg-chalk/10"
          >
            <span aria-hidden="true">&larr;</span> All modes
          </button>
          <button
            type="button"
            onClick={onSwitchSide}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-chalk/20 px-4 text-sm font-medium text-chalk-dim transition-colors hover:border-chalk/50 hover:bg-chalk/10 hover:text-chalk"
          >
            Switch to Mnemo 100 <span aria-hidden="true">&rarr;</span>
          </button>
        </div>

        <header>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-chalk sm:text-4xl">
            Number &rarr; Letter Trainer
          </h1>
          <p className="mt-2 max-w-md text-base leading-relaxed text-chalk-dim">
            Enter the letter that represents the number on the card. Get 10 in a row to record your best time.
          </p>
        </header>

        <form onSubmit={handleSubmit} noValidate className="mt-8 sm:mt-10">
          <div className="relative mx-auto max-w-md">
            {/* The rest of the deck, peeking out from underneath */}
            <div aria-hidden="true" className="absolute inset-0 rotate-[-2.2deg] rounded-md bg-[#e2dac6] shadow-md" />
            <div aria-hidden="true" className="absolute inset-0 rotate-[1.4deg] rounded-md bg-[#eee7d5] shadow-md" />

            <div className="card-shadow relative overflow-hidden rounded-md bg-card text-ink">
              <div className="flex h-12 items-center justify-between gap-3 border-b-2 border-rule-red px-5 text-sm font-medium text-ink/75">
                <label htmlFor="answer">
                  What letter represents<span className="sr-only"> the number {currentNumber}</span>?
                </label>
                <span className="tabular-nums">
                  Card {cardNo} &middot; {runStreak}/{RUN_TARGET}
                </span>
              </div>

              <div className="ruled px-5 pb-8">
                <div className="flex h-32 items-center justify-center sm:h-40">
                  <p
                    key={cardNo}
                    className="animate-deal font-display text-[6.5rem] leading-none font-semibold text-ink tabular-nums sm:text-[8.5rem]"
                  >
                    {currentNumber}
                  </p>
                </div>

                <div
                  className={cn("mx-auto max-w-64", shake && "animate-shake")}
                  onAnimationEnd={() => setShake(false)}
                >
                  <input
                    ref={inputRef}
                    id="answer"
                    name="answer"
                    type="text"
                    inputMode="text"
                    value={value}
                    readOnly={!asking}
                    onChange={(e) => {
                      if (!asking) return;
                      const cleaned = e.target.value
                        .replace(/[^a-zA-Z]/g, "")
                        .slice(0, 1)
                        .toUpperCase();
                      setValue(cleaned);
                      if (nudge) setNudge(false);

                      if (cleaned.length === 1) {
                        startRunTimer();
                        if (instantCheck) {
                          evaluateAnswer(cleaned);
                        }
                      }
                    }}
                    placeholder="?"
                    maxLength={1}
                    autoComplete="off"
                    autoCapitalize="characters"
                    autoCorrect="off"
                    spellCheck={false}
                    enterKeyHint={asking ? "done" : "next"}
                    aria-describedby="feedback"
                    className={cn(
                      "block h-16 w-full rounded-t-sm border-0 border-b-2 border-ink/60 bg-transparent px-2 text-center font-hand text-[2.75rem] leading-none font-bold uppercase text-ink caret-rule-red outline-none transition-colors",
                      "placeholder:text-[2rem] placeholder:font-medium placeholder:text-ink/55",
                      "focus:border-ink focus:bg-[#ffe9a3]/55",
                      phase === "wrong" && value && "text-ink/60 line-through decoration-pen-red decoration-[3px]",
                    )}
                  />
                </div>

                {/* The answer, jotted on the card. Read aloud via the feedback text below instead. */}
                <p aria-hidden="true" className="h-8 text-center font-hand text-[1.6rem] leading-8 font-bold">
                  {!asking && (
                    <span
                      className={cn(
                        "inline-block animate-jot",
                        phase === "correct" ? "text-pen-green" : "text-pen-red",
                      )}
                    >
                      {phase === "correct" ? "\u2713 " : ""}
                      {currentNumber} = {expectedLetter}
                      {runCompleted && lastRunTimeMs !== null ? ` (${formatTime(lastRunTimeMs)})` : ""}
                    </span>
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-8 flex max-w-md flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center rounded-full bg-chalk px-8 text-base font-semibold text-ink transition-[background-color,transform] hover:bg-white active:scale-[0.97]"
            >
              {asking ? "Check" : runCompleted ? "New Run" : "Next"}
            </button>

            <label className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2.5 rounded-full px-3 text-sm font-medium text-chalk-dim select-none transition-colors hover:text-chalk">
              <input
                type="checkbox"
                checked={instantCheck}
                onChange={(e) => {
                  setInstantCheck(e.target.checked);
                  inputRef.current?.focus();
                }}
                className="h-4 w-4 cursor-pointer accent-focus"
              />
              <span>Instant check on keypress</span>
            </label>
          </div>
        </form>

        <div id="feedback" aria-live="polite" className="mx-auto mt-5 min-h-[3.5rem] max-w-md text-base leading-relaxed">
          {phase === "correct" && runCompleted && lastRunTimeMs !== null && (
            <p className="animate-jot text-chalk">
              <Verdict tone="good">10 in a row!</Verdict>{" "}
              {isNewBestRun
                ? `Finished in ${formatTime(lastRunTimeMs)} \u2014 New Best Time!`
                : `Finished in ${formatTime(lastRunTimeMs)}. (Best: ${bestTimeMs !== null ? formatTime(bestTimeMs) : "\u2014"})`}
            </p>
          )}
          {phase === "correct" && !runCompleted && (
            <p className="animate-jot text-chalk">
              <Verdict tone="good">Correct!</Verdict> {currentNumber} = {expectedLetter}
            </p>
          )}
          {phase === "wrong" && (
            <p className="animate-jot text-chalk">
              <Verdict tone="bad">Incorrect.</Verdict> {currentNumber} = {expectedLetter} (you entered{" "}
              {submittedValue})
            </p>
          )}
          {asking && nudge && (
            <p className="text-chalk">Please enter a single letter (A&ndash;Z).</p>
          )}
          {asking && !nudge && (
            <p className="text-chalk-dim">
              Press Enter to check. Your 10-run clock starts on your first letter.
            </p>
          )}
        </div>

        <section aria-labelledby="progress-heading" className="mt-8 border-t border-chalk/15 pt-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="progress-heading" className="font-display text-xl font-semibold text-chalk">
              This session
            </h2>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleResetScore}
                className="inline-flex min-h-11 items-center rounded-full px-3.5 text-sm font-semibold text-chalk underline underline-offset-4 transition-colors hover:bg-chalk/10"
              >
                Reset score
              </button>
              <button
                type="button"
                onClick={handleClearBest}
                disabled={bestTimeMs === null}
                className="inline-flex min-h-11 items-center rounded-full px-3.5 text-sm font-semibold text-chalk-dim underline underline-offset-4 transition-colors hover:bg-chalk/10 hover:text-chalk disabled:pointer-events-none disabled:opacity-40"
              >
                Clear best
              </button>
            </div>
          </div>

          <dl className="mt-4 grid grid-cols-3 gap-3">
            <Stat label="10-Run Clock">{formatTime(elapsedMs)}</Stat>
            <Stat label="Run Progress">
              {runStreak}
              <span aria-hidden="true" className="mx-0.5 text-chalk-dim">/</span>
              <span className="sr-only"> of </span>
              {RUN_TARGET}
            </Stat>
            <Stat label="Best (10x)" accent>
              {bestTimeMs === null ? "\u2014" : formatTime(bestTimeMs)}
            </Stat>
          </dl>

          <dl className="mt-3 grid grid-cols-3 gap-3">
            <Stat label="Score">
              {correctCount}
              <span aria-hidden="true" className="mx-0.5 text-chalk-dim">/</span>
              <span className="sr-only"> of </span>
              {totalAttempts}
            </Stat>
            <Stat label="Accuracy">{accuracyText}</Stat>
            <Stat label="Streak">{streak}</Stat>
          </dl>

          <p id="digits-label" className="mt-6 text-sm text-chalk-dim">
            Digits you&rsquo;ve got right: {solved.length} of 10
          </p>
          <ul aria-labelledby="digits-label" className="mt-2.5 grid grid-cols-10 gap-1.5 sm:gap-2">
            {MAPPINGS.map((m) => {
              const done = solved.includes(m.digit);
              return (
                <li
                  key={m.digit}
                  className={cn(
                    "flex aspect-square items-center justify-center rounded-md border font-display text-base font-semibold tabular-nums transition-colors duration-300 sm:text-lg",
                    done ? "border-chalk bg-chalk text-ink" : "border-chalk/30 text-chalk-dim",
                  )}
                >
                  {m.digit}
                  <span className="sr-only">{done ? ", got it" : ", not yet"}</span>
                </li>
              );
            })}
          </ul>
        </section>

        <div className="mt-10 border-t border-chalk/15 pt-8">
          <KeyChart onToggle={() => inputRef.current?.focus()} />
        </div>
      </div>
    </main>
  );
}

function Verdict({ tone, children }: { tone: "good" | "bad"; children: string }) {
  return (
    <strong className={cn("font-semibold", tone === "good" ? "text-good" : "text-bad")}>
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="mr-1.5 inline-block h-4 w-4 -translate-y-px"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.25}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {tone === "good" ? <path d="M3 8.5l3.2 3.2L13 4.8" /> : <path d="M4 4l8 8M12 4l-8 8" />}
      </svg>
      {children}
    </strong>
  );
}

function Stat({
  label,
  accent = false,
  children,
}: {
  label: string;
  accent?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-chalk/10 bg-desk-raised px-3 py-3 sm:px-4">
      <dt className="text-xs text-chalk-dim sm:text-sm">{label}</dt>
      <dd
        className={cn(
          "mt-0.5 font-display text-xl font-semibold tabular-nums sm:text-2xl",
          accent ? "text-good" : "text-chalk",
        )}
      >
        {children}
      </dd>
    </div>
  );
}
