import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useStore } from "../lib/store";
import { useMnemoLevels } from "../lib/levels";
import { beep, chunkSentence, chunkStory, formatTime, makeChunks, normalizeDigits } from "../lib/utils";
import { Button, Card, Pill, Ring, SectionTitle, Segmented } from "../components/ui";
import { cn } from "@/utils/cn";

type Phase = "setup" | "study" | "recall" | "result";
type ChunkSize = "2" | "4" | "6";

const CHUNK_LABEL: Record<ChunkSize, string> = {
  "2": "2 digits · pictures",
  "4": "4 digits · person + action",
  "6": "6 digits · person + action + object",
};

const ROLE_LABEL: Record<string, { name: string; tone: string }> = {
  picture: { name: "Picture", tone: "text-cyan-300" },
  person: { name: "Person", tone: "text-violet-300" },
  action: { name: "Action", tone: "text-fuchsia-300" },
  object: { name: "Object", tone: "text-amber-300" },
};

export function MemoryLab() {
  const { custom, finishRun, sound, stats } = useStore();
  const { completeLevel } = useMnemoLevels();
  const [phase, setPhase] = useState<Phase>("setup");
  const [chunkSize, setChunkSize] = useState<ChunkSize>("2");
  const [chunkCount, setChunkCount] = useState(12);
  const [minutes, setMinutes] = useState(3);
  const [showDigits, setShowDigits] = useState(true);
  const [showEmojis, setShowEmojis] = useState(true);

  const [chunks, setChunks] = useState<string[]>([]);
  const [answers, setAnswers] = useState<string[]>([]);
  const [remaining, setRemaining] = useState(minutes * 60);
  const [elapsed, setElapsed] = useState(0);
  const [graded, setGraded] = useState<Array<{ chunk: string; given: string; ok: boolean }>>([]);
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  const totalDigits = chunks.length * Number(chunkSize);
  const size = Number(chunkSize);

  const start = useCallback(
    (nextChunks?: string[], nextSize?: number, nextCount?: number, nextMinutes?: number) => {
      const s = nextSize ?? size;
      const c = nextCount ?? chunkCount;
      const m = nextMinutes ?? minutes;
      const seq = nextChunks && nextChunks.length ? nextChunks : makeChunks(s, c);
      setChunks(seq);
      setAnswers(Array(seq.length).fill(""));
      setRemaining(m * 60);
      setElapsed(0);
      setGraded([]);
      setPhase("study");
    },
    [size, chunkCount, minutes],
  );

  /* ------------------------------ timers ------------------------------ */
  useEffect(() => {
    if (phase !== "study") return;
    const id = window.setInterval(() => setRemaining((r) => Math.max(0, r - 1)), 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase === "study" && remaining === 0) setPhase("recall");
  }, [phase, remaining]);

  useEffect(() => {
    if (phase !== "recall") return;
    const id = window.setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  /* ----------------------------- grading ------------------------------ */
  const grade = () => {
    const g = chunks.map((chunk, i) => ({
      chunk,
      given: (answers[i] ?? "").padStart(size, " "),
      ok: (answers[i] ?? "").padStart(size, "0") === chunk,
    }));
    setGraded(g);
    setPhase("result");
    const allCorrect = g.length > 0 && g.every((x) => x.ok);
    if (allCorrect) completeLevel("lab");
    finishRun({ digits: totalDigits, chunks: chunks.length, correctDigits: g.filter((x) => x.ok).length * size });
    if (sound) beep(allCorrect ? "right" : "tick");
  };

  const setAnswer = (i: number, v: string) => {
    const clean = normalizeDigits(v).slice(0, size);
    setAnswers((prev) => {
      const next = [...prev];
      next[i] = clean;
      return next;
    });
    if (clean.length === size && i + 1 < chunks.length) {
      inputsRef.current[i + 1]?.focus();
    }
  };

  const stories = useMemo(() => chunks.map((c) => chunkStory(c, custom)), [chunks, custom]);

  /* ------------------------------ setup ------------------------------- */
  if (phase === "setup") {
    return (
      <div className="space-y-6 pb-10">
        <SectionTitle
          eyebrow="Memory lab"
          title="Memorise a long number, then write it from memory"
          desc="The app flashes you a sequence of pictures for a fixed time, hides them, and asks you to type the digits back. Start at 12 chunks and climb."
        />

        <Card className="p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
            <div className="space-y-7">
              <div>
                <div className="mb-2 text-[11px] font-bold tracking-widest text-slate-400 uppercase">Encoding system</div>
                <Segmented
                  options={(["2", "4", "6"] as ChunkSize[]).map((c) => ({ value: c, label: CHUNK_LABEL[c] }))}
                  value={chunkSize}
                  onChange={(v) => setChunkSize(v)}
                />
                <p className="mt-2 text-xs text-slate-500">
                  {size === 2 && "One picture word per two digits — the fastest way to start."}
                  {size === 4 && "Two pairs become one character performing one action."}
                  {size === 6 && "Character, action and object — a whole scene in a single image."}
                </p>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[11px] font-bold tracking-widest text-slate-400 uppercase">Chunks</span>
                  <span className="font-mono text-sm font-bold text-violet-300">
                    {chunkCount} chunks = {chunkCount * size} digits
                  </span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={35}
                  value={chunkCount}
                  onChange={(e) => setChunkCount(Number(e.target.value))}
                  className="w-full accent-violet-500"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-600">
                  <span>4</span>
                  <span>20</span>
                  <span>35</span>
                </div>
              </div>

              <div>
                <div className="mb-2 text-[11px] font-bold tracking-widest text-slate-400 uppercase">Study time</div>
                <Segmented
                  options={[
                    { value: "1", label: "1 min" },
                    { value: "2", label: "2 min" },
                    { value: "3", label: "3 min" },
                    { value: "5", label: "5 min" },
                  ]}
                  value={String(minutes) as "1" | "2" | "3" | "5"}
                  onChange={(v) => setMinutes(Number(v))}
                />
              </div>

              <div className="space-y-3">
                <label className="flex cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    checked={showDigits}
                    onChange={(e) => setShowDigits(e.target.checked)}
                    className="h-4 w-4 accent-violet-500"
                  />
                  <span className="text-sm text-slate-300">
                    Show the digits while studying <span className="text-slate-500">(switch off for the real challenge)</span>
                  </span>
                </label>
                <label className="flex cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    checked={!showEmojis}
                    onChange={(e) => setShowEmojis(!e.target.checked)}
                    className="h-4 w-4 accent-violet-500"
                  />
                  <span className="text-sm text-slate-300">
                    Hide emojis while studying <span className="text-slate-500">(words &amp; names only)</span>
                  </span>
                </label>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button size="lg" onClick={() => start()}>
                  ▶ Start memorising
                </Button>
                <Button
                  size="lg"
                  variant="gold"
                  onClick={() => {
                    setChunkSize("2");
                    setChunkCount(35);
                    setMinutes(5);
                    setShowDigits(false);
                    start(makeChunks(2, 35), 2, 35, 5);
                  }}
                >
                  🏆 The 70-digit challenge
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/12 to-fuchsia-500/8 p-5">
                <Pill tone="violet" className="mb-3">
                  How to run it
                </Pill>
                <ol className="space-y-3 text-sm text-slate-300">
                  {[
                    "Read the pictures out loud in your head — say the sounds, then see the image.",
                    "Link each new picture to the one before it: the leash is wrapped around the jet.",
                    "When the timer ends, type the digits back. Chunk by chunk, in order.",
                    "Anything you miss, drill it in the Drill tab — it will come back sooner.",
                  ].map((t, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-white/10 font-mono text-xs font-bold text-white">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{t}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { k: "Target", v: "70 digits" },
                  { k: "Record", v: "167 digits" },
                  { k: "Your best", v: stats.bestDigits + " digits" },
                ].map((s) => (
                  <div key={s.k} className="glass rounded-2xl p-3 text-center">
                    <div className="font-display text-lg font-bold text-white">{s.v}</div>
                    <div className="text-[10px] tracking-widest text-slate-400 uppercase">{s.k}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  /* ------------------------------ study ------------------------------- */
  if (phase === "study") {
    const pct = ((minutes * 60 - remaining) / (minutes * 60)) * 100;
    return (
      <div className="space-y-5 pb-10">
        <div className="glass sticky top-2 z-30 flex flex-wrap items-center gap-4 rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🧠</span>
            <div>
              <div className="font-display text-lg font-bold text-white">Memorise</div>
              <div className="text-[11px] text-slate-400">
                {chunks.length} chunks · {totalDigits} digits
              </div>
            </div>
          </div>

          <div className="flex-1">
            <div className="h-2 overflow-hidden rounded-full bg-white/8">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-amber-400 transition-[width] duration-1000 ease-linear"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          <div
            className={cn(
              "font-mono text-3xl font-bold tabular-nums",
              remaining <= 20 ? "animate-pulse text-rose-400" : "text-white",
            )}
          >
            {formatTime(remaining)}
          </div>

          <Button variant="gold" onClick={() => setPhase("recall")}>
            I’ve got it → write it
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {chunks.map((chunk, i) => (
            <div
              key={`${chunk}-${i}`}
              className="glass animate-rise rounded-2xl p-3"
              style={{ animationDelay: `${Math.min(i * 60, 900)}ms` }}
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="grid h-6 w-6 place-items-center rounded-lg bg-white/10 font-mono text-[11px] font-bold text-slate-300">
                  {i + 1}
                </span>
                {showDigits && <span className="font-mono text-[11px] font-bold text-amber-300/90">{chunk}</span>}
              </div>

              {size === 2 ? (
                <div className="text-center py-1">
                  {showEmojis && <div className="mb-2 text-5xl leading-none">{stories[i][0].emoji}</div>}
                  <div className="font-display text-base font-bold text-white">{stories[i][0].label}</div>
                </div>
              ) : (
                <div className="space-y-2">
                  {stories[i].map((p) => (
                    <div key={p.role} className="flex items-center gap-2 rounded-xl bg-white/5 px-2 py-1.5">
                      {showEmojis && <span className="text-2xl leading-none">{p.emoji}</span>}
                      <div className="min-w-0">
                        <div className={cn("text-[9px] font-bold tracking-widest uppercase", ROLE_LABEL[p.role].tone)}>
                          {ROLE_LABEL[p.role].name}
                        </div>
                        <div className="truncate text-xs font-semibold text-white">{p.label}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* ------------------------------ recall ------------------------------ */
  if (phase === "recall") {
    const filled = answers.filter((a) => a.length === size).length;
    return (
      <div className="space-y-6 pb-10">
        <SectionTitle
          eyebrow="Recall"
          title="Now write the number from memory"
          desc={`Type each ${size}-digit chunk in order. Press Enter when you are done.`}
          right={
            <div className="text-right">
              <div className="font-mono text-2xl font-bold text-white tabular-nums">{formatTime(elapsed)}</div>
              <div className="text-[11px] text-slate-400">recall time</div>
            </div>
          }
        />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {chunks.map((_, i) => (
            <div key={i} className="glass rounded-2xl p-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="grid h-6 w-6 place-items-center rounded-lg bg-white/10 font-mono text-[11px] font-bold text-slate-300">
                  {i + 1}
                </span>
                <span className="text-[10px] text-slate-600">{size} digits</span>
              </div>
              <input
                ref={(el) => {
                  inputsRef.current[i] = el;
                }}
                value={answers[i] ?? ""}
                onChange={(e) => setAnswer(i, e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && filled === chunks.length) grade();
                }}
                inputMode="numeric"
                placeholder={"·".repeat(size)}
                className="w-full rounded-xl border border-white/10 bg-night-900/70 py-3 text-center font-mono text-xl font-bold tracking-[0.25em] text-white outline-none transition placeholder:tracking-normal placeholder:text-slate-700 focus:border-violet-400/60 focus:ring-4 focus:ring-violet-500/15"
              />
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button size="lg" onClick={grade} disabled={filled === 0}>
            ✓ Check my memory
          </Button>
          <span className="text-sm text-slate-500">
            {filled} / {chunks.length} chunks filled
          </span>
          <Button variant="ghost" onClick={() => setPhase("study")}>
            ← Back to the pictures
          </Button>
        </div>
      </div>
    );
  }

  /* ------------------------------ result ------------------------------ */
  const correctChunks = graded.filter((g) => g.ok).length;
  const correctDigits = correctChunks * size;
  const pct = Math.round((correctChunks / Math.max(1, graded.length)) * 100);

  return (
    <div className="space-y-6 pb-10">
      <SectionTitle
        eyebrow="Result"
        title={pct === 100 ? "Perfect run. Flawless." : pct >= 70 ? "Strong run." : pct >= 40 ? "Getting there." : "Everyone starts here."}
        desc={`${correctDigits} of ${totalDigits} digits recalled correctly · ${correctChunks} of ${graded.length} chunks perfect`}
        right={
          <Ring value={pct} size={104} stroke={9} label={`${pct}%`} sublabel="chunks" />
        }
      />

      <div className="flex flex-wrap gap-3">
        <Button size="lg" onClick={() => start(chunks, size, chunks.length, minutes)}>
          ↻ Same sequence again
        </Button>
        <Button size="lg" variant="subtle" onClick={() => start(makeChunks(size, chunkCount), size, chunkCount, minutes)}>
          ✨ New sequence
        </Button>
        <Button
          size="lg"
          variant="gold"
          onClick={() => {
            const next = Math.min(35, chunkCount + 4);
            setChunkCount(next);
            start(makeChunks(size, next), size, next, minutes);
          }}
        >
          📈 Harder (+4 chunks)
        </Button>
        <Button variant="ghost" onClick={() => setPhase("setup")}>
          Change settings
        </Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {graded.map((g, i) => (
          <div
            key={i}
            className={cn(
              "glass rounded-2xl p-4",
              g.ok ? "border-emerald-400/30" : "border-rose-400/30",
            )}
          >
            <div className="flex items-center justify-between">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/10 font-mono text-xs font-bold text-slate-300">
                {i + 1}
              </span>
              <span className={cn("font-mono text-lg font-bold", g.ok ? "text-emerald-300" : "text-rose-300")}>
                {g.ok ? "✓" : "✗"}
              </span>
            </div>
            <div className="mt-3 flex items-center gap-3">
              {showEmojis && (
                <span className="text-3xl leading-none">{stories[i].map((s) => s.emoji).join(" ")}</span>
              )}
              <div className="min-w-0">
                <div className="font-display text-sm font-bold text-white">{chunkSentence(g.chunk, custom)}</div>
                <div className="mt-1 font-mono text-xs text-slate-400">
                  <span className="text-slate-500">you:</span> {g.given.trim() || "—"}{" "}
                  <span className="text-slate-500">· correct:</span> <span className="text-white">{g.chunk}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
