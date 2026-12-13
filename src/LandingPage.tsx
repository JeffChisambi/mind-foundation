import { formatTime, loadBestTime, MAPPINGS } from "./cards/sounds";
import { NUMBERS } from "./mnemo/data/numbers";
import { isLearned, type Stats } from "./mnemo/lib/store";
import { masteredCount } from "./math/lib/progress";
import { readStats as readChessStats } from "./chess/lib/util";
import { MonsterPiece } from "./chess/components/SwampPieces";
import { getModuleStatuses, moduleUnlockRequirement, type ModuleId } from "./lib/moduleProgress";

function readMnemoSummary(): { learned: number; bestDigits: number } {
  try {
    const raw = window.localStorage.getItem("mnemo100.v1");
    if (!raw) return { learned: 0, bestDigits: 0 };
    const parsed = JSON.parse(raw) as Partial<Stats>;
    const numbers = parsed.numbers ?? {};
    const learned = NUMBERS.filter((c) => isLearned(numbers[String(c.n)])).length;
    const bestDigits = typeof parsed.bestDigits === "number" ? parsed.bestDigits : 0;
    return { learned, bestDigits };
  } catch {
    return { learned: 0, bestDigits: 0 };
  }
}

function readMathSummary(): { totalMastered: number } {
  const totalMastered =
    masteredCount("pegs") +
    masteredCount("squares") +
    masteredCount("cubes") +
    masteredCount("cuberoots") +
    masteredCount("times") +
    masteredCount("primes", "pr-") +
    masteredCount("powers");
  return { totalMastered };
}

function readChessSummary(): { correct: number; total: number } {
  const stats = readChessStats();
  let correct = 0;
  let total = 0;
  for (const v of Object.values(stats)) {
    correct += v.ok;
    total += v.total;
  }
  return { correct, total };
}

function readLawsSummary(): { learned: number; sessions: number } {
  try {
    const raw = window.localStorage.getItem("palace48.v1");
    if (!raw) return { learned: 0, sessions: 0 };
    const parsed = JSON.parse(raw) as { learned?: unknown[]; sessions?: number };
    const learned = Array.isArray(parsed.learned) ? parsed.learned.length : 0;
    const sessions = typeof parsed.sessions === "number" ? parsed.sessions : 0;
    return { learned, sessions };
  } catch {
    return { learned: 0, sessions: 0 };
  }
}

function readPalace100Summary(): { learned: number; sessions: number } {
  try {
    const raw = window.localStorage.getItem("palace100.v1");
    if (!raw) return { learned: 0, sessions: 0 };
    const parsed = JSON.parse(raw) as { learned?: unknown[]; sessions?: number };
    const learned = Array.isArray(parsed.learned) ? parsed.learned.length : 0;
    const sessions = typeof parsed.sessions === "number" ? parsed.sessions : 0;
    return { learned, sessions };
  } catch {
    return { learned: 0, sessions: 0 };
  }
}

function readSorobanSummary(): { lessons: number; drills: number } {
  try {
    const raw = window.localStorage.getItem("soroban-lab-v1");
    if (!raw) return { lessons: 0, drills: 0 };
    const parsed = JSON.parse(raw) as { lessonsDone?: Record<string, boolean>; totalDrills?: number };
    const lessons = parsed.lessonsDone ? Object.values(parsed.lessonsDone).filter(Boolean).length : 0;
    const drills = typeof parsed.totalDrills === "number" ? parsed.totalDrills : 0;
    return { lessons, drills };
  } catch {
    return { lessons: 0, drills: 0 };
  }
}

export default function LandingPage({
  onSelectCards,
  onSelectMnemo,
  onSelectMath,
  onSelectChess,
  onSelectLaws,
  onSelectPalace100,
  onSelectSoroban,
}: {
  onSelectCards: () => void;
  onSelectMnemo: () => void;
  onSelectMath: () => void;
  onSelectChess: () => void;
  onSelectLaws: () => void;
  onSelectPalace100: () => void;
  onSelectSoroban: () => void;
}) {
  const best10Time = loadBestTime();
  const mnemo = readMnemoSummary();
  const math = readMathSummary();
  const chess = readChessSummary();
  const laws = readLawsSummary();
  const palace100 = readPalace100Summary();
  const soroban = readSorobanSummary();
  const moduleStatus = getModuleStatuses();
  const mod = (id: ModuleId) => moduleStatus[id];

  return (
    <main className="theme-hub min-h-screen px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <header className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3.5 py-1 text-xs font-semibold tracking-wider text-slate-300 uppercase">
            Number Memory Studio
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Choose which side you want to play
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-slate-400">
            Drill single-digit speed cards, master the 1&ndash;100 Major System codebook, train math facts, or memorise
            chess squares, openings, tactics, and endgames.
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-amber-200/80">
            Modules unlock in order. Complete the current module to unlock the next one.
          </p>
        </header>

        <section
          aria-label="Choose a training side"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {/* Side 1: Speed Cards */}
          <article className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#3a6b5e]/50 bg-desk p-6 shadow-2xl transition-transform duration-200 hover:-translate-y-1 sm:p-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-focus/10 blur-3xl transition-opacity group-hover:opacity-100"
            />

            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-chalk/25 bg-desk-raised px-3 py-1 text-xs font-semibold text-chalk">
                  Side 1 &middot; Speed Drill
                </span>
                {best10Time !== null && (
                  <span className="rounded-full border border-good/30 bg-good/10 px-2.5 py-1 font-mono text-xs font-semibold text-good">
                    Best 10x: {formatTime(best10Time)}
                  </span>
                )}
              </div>

              <div className="mt-5 rounded-md bg-card p-4 text-ink shadow-lg">
                <div className="flex items-center justify-between border-b-2 border-rule-red pb-2 text-xs font-medium text-ink/70">
                  <span>What letter represents?</span>
                  <span className="tabular-nums">10-Run Clock</span>
                </div>
                <div className="ruled mt-2 flex items-center justify-around py-3">
                  <span
                    className="text-5xl leading-none font-semibold text-ink"
                    style={{ fontFamily: '"Fraunces", Georgia, serif' }}
                  >
                    1
                  </span>
                  <span className="text-xl text-ink/40">&rarr;</span>
                  <span
                    className="text-5xl leading-none font-bold text-pen-green"
                    style={{ fontFamily: '"Caveat", cursive' }}
                  >
                    T
                  </span>
                </div>
              </div>

              <h2
                className="mt-5 text-2xl font-semibold tracking-tight text-chalk"
                style={{ fontFamily: '"Fraunces", Georgia, serif' }}
              >
                Number &rarr; Letter Trainer
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-chalk-dim">
                Fast single-digit flashcards built around your 0&ndash;9 key. Race the clock for 10 correct inputs in a
                row.
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {MAPPINGS.map((m) => (
                  <span
                    key={m.digit}
                    className="rounded-md border border-chalk/15 bg-desk-raised px-2 py-0.5 font-mono text-[11px] text-chalk"
                  >
                    {m.digit}={m.letter}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={onSelectCards}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-chalk px-6 text-sm font-semibold text-ink transition hover:bg-white active:scale-[0.98]"
              >
                Play Speed Cards <span aria-hidden="true">&rarr;</span>
              </button>
            </div>
          </article>

          {/* Side 2: Mnemo 100 */}
          <article className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-violet-400/25 bg-night-900 p-6 shadow-glow transition-transform duration-200 ${mod("mnemo").unlocked ? "hover:-translate-y-1" : "opacity-55 saturate-50"} sm:p-7`}>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-60 w-60 rounded-full bg-violet-500/20 blur-3xl"
            />

            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-violet-400/30 bg-violet-500/15 px-3 py-1 text-xs font-semibold text-violet-200">
                  Side 2 &middot; Codebook &amp; Lab
                </span>
                {(mnemo.learned > 0 || mnemo.bestDigits > 0) && (
                  <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-xs font-semibold text-slate-200">
                    {mnemo.learned}/100 &middot; {mnemo.bestDigits}d
                  </span>
                )}
              </div>

              <div className="glass mt-5 rounded-2xl p-4">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
                  <span>1&ndash;100 Codebook &amp; PAO</span>
                  <span className="text-violet-300">5 Modules</span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] px-2 py-2.5">
                    <div className="font-mono text-xs text-slate-400">25</div>
                    <div className="mt-0.5 text-lg">🔩</div>
                    <div className="text-xs font-semibold text-white">Nail</div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] px-2 py-2.5">
                    <div className="font-mono text-xs text-slate-400">56</div>
                    <div className="mt-0.5 text-lg">🐕‍🦺</div>
                    <div className="text-xs font-semibold text-white">Leash</div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] px-2 py-2.5">
                    <div className="font-mono text-xs text-slate-400">77</div>
                    <div className="mt-0.5 text-lg">🎂</div>
                    <div className="text-xs font-semibold text-white">Cake</div>
                  </div>
                </div>
              </div>

              <h2 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-white">
                Mnemo <span className="text-gradient">100</span>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Learn the Major System, master all 100 picture pegs and PAO characters, drill both ways, and memorise
                long sequences in the Memory Lab.
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {["📖 Learn", "🗂️ Codebook", "🎯 Drill", "🧠 Memory Lab", "📈 Progress"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[11px] font-medium text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7">
              {mod("mnemo").unlocked ? (
                <button
                  type="button"
                  onClick={onSelectMnemo}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-violet-500 to-fuchsia-600 px-6 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(139,92,246,0.85)] transition hover:from-violet-500 hover:to-fuchsia-500 active:scale-[0.98]"
                >
                  {mod("mnemo").completed ? "Open Mnemo 100 (Completed) " : "Open Mnemo 100 "}
                  <span aria-hidden="true">&rarr;</span>
                </button>
              ) : (
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center">
                  <div className="text-sm font-semibold text-slate-300">🔒 Locked</div>
                  <div className="mt-1 text-xs text-slate-500">{moduleUnlockRequirement("mnemo")}</div>
                </div>
              )}
            </div>
          </article>

          {/* Side 3: Major Math Memory */}
          <article className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-cyan-400/25 bg-slate-900 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_18px_50px_-20px_rgba(6,182,212,0.45)] transition-transform duration-200 ${mod("math").unlocked ? "hover:-translate-y-1" : "opacity-55 saturate-50"} sm:p-7`}>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-60 w-60 rounded-full bg-cyan-500/20 blur-3xl"
            />

            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-cyan-400/30 bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-200">
                  Side 3 &middot; Math &amp; Facts
                </span>
                {math.totalMastered > 0 && (
                  <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-xs font-semibold text-slate-200">
                    {math.totalMastered.toLocaleString()} mastered
                  </span>
                )}
              </div>

              <div className="mt-5 rounded-2xl border border-white/10 bg-slate-950/75 p-4">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
                  <span>12² = 144</span>
                  <span className="text-cyan-300">6 Programs</span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] px-2 py-2.5">
                    <div className="font-mono text-xs text-slate-400">12</div>
                    <div className="mt-0.5 text-lg">🥫</div>
                    <div className="text-xs font-semibold text-white">Tin</div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] px-2 py-2.5">
                    <div className="font-mono text-xs text-slate-400">14</div>
                    <div className="mt-0.5 text-lg">🛞</div>
                    <div className="text-xs font-semibold text-white">Tire</div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] px-2 py-2.5">
                    <div className="font-mono text-xs text-slate-400">4</div>
                    <div className="mt-0.5 text-lg">💇</div>
                    <div className="text-xs font-semibold text-white">Hair</div>
                  </div>
                </div>
              </div>

              <h2 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-white">
                Major <span className="bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent">Math Memory</span>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Memorise squares 1&ndash;100, cube roots, prime numbers, powers of 2/3/5, and times tables up to
                100&times;100 using the same peg words.
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {["² Squares", "∛ Cubes", "✖️ Times", "🔢 Primes", "⚡ Powers"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[11px] font-medium text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7">
              {mod("math").unlocked ? (
                <button
                  type="button"
                  onClick={onSelectMath}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 px-6 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(6,182,212,0.75)] transition hover:from-cyan-400 hover:to-violet-400 active:scale-[0.98]"
                >
                  {mod("math").completed ? "Open Math Memory (Completed) " : "Open Math Memory "}
                  <span aria-hidden="true">&rarr;</span>
                </button>
              ) : (
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center">
                  <div className="text-sm font-semibold text-slate-300">🔒 Locked</div>
                  <div className="mt-1 text-xs text-slate-500">{moduleUnlockRequirement("math")}</div>
                </div>
              )}
            </div>
          </article>

          {/* Side 4: Chess Major System Memory Lab */}
          <article className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#a6f05a]/30 bg-gradient-to-br from-[#2f5a2a] via-[#1b3a1a] to-[#0f2410] p-6 text-[#e8ffd9] shadow-2xl transition-transform duration-200 ${mod("chess").unlocked ? "hover:-translate-y-1" : "opacity-55 saturate-50"} sm:p-7`}>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-60 w-60 rounded-full bg-[#a6f05a]/15 blur-3xl"
            />

            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-[#a6f05a]/35 bg-black/25 px-3 py-1 text-xs font-semibold text-[#e8ffd9]">
                  Side 4 &middot; Chess Memory
                </span>
                {chess.total > 0 && (
                  <span className="rounded-full border border-[#a6f05a]/30 bg-black/25 px-2.5 py-1 font-mono text-xs font-semibold text-[#a6f05a]">
                    {chess.correct}/{chess.total} solved
                  </span>
                )}
              </div>

              <div className="mt-5 rounded-2xl border border-white/15 bg-black/25 p-4">
                <div className="flex items-center justify-between text-xs font-semibold text-[#e8ffd9]/75">
                  <span>64-Square Palace &amp; Lines</span>
                  <span className="text-[#a6f05a]">Swamp &amp; Wood</span>
                </div>
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {[
                    { sq: "e1", color: "w" as const, type: "k" as const, dark: false },
                    { sq: "d1", color: "w" as const, type: "q" as const, dark: true },
                    { sq: "g8", color: "b" as const, type: "n" as const, dark: true },
                    { sq: "c8", color: "b" as const, type: "b" as const, dark: false },
                  ].map((cell) => (
                    <div
                      key={cell.sq}
                      className={`relative flex aspect-square items-center justify-center rounded-lg ${
                        cell.dark ? "bg-[#7cc243]" : "bg-[#a3e45c]"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 left-1 font-mono text-[10px] font-bold ${
                          cell.dark ? "text-[#e8ffd9]" : "text-[#254a22]"
                        }`}
                      >
                        {cell.sq}
                      </span>
                      <div className="h-8 w-8 drop-shadow">
                        <MonsterPiece color={cell.color} type={cell.type} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <h2 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-[#e8ffd9]">
                Chess <span className="text-[#a6f05a]">Memory Lab</span>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#e8ffd9]/75">
                Memorise all 64 squares with Major System images, master piece starts, openings, gambits, tactics,
                endgames, and full engine games.
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {["🗂 64 Images", "🎯 Square Drills", "📖 Openings", "⚔ Tactics", "🏁 Endgames"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/15 bg-black/25 px-2 py-1 text-[11px] font-medium text-[#e8ffd9]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7">
              {mod("chess").unlocked ? (
                <button
                  type="button"
                  onClick={onSelectChess}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#a6f05a] px-6 text-sm font-bold text-[#10300f] shadow-[0_10px_25px_-10px_rgba(166,240,90,0.6)] transition hover:bg-[#c0f986] active:scale-[0.98]"
                >
                  {mod("chess").completed ? "Open Chess Lab (Completed) " : "Open Chess Lab "}
                  <span aria-hidden="true">&rarr;</span>
                </button>
              ) : (
                <div className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-center">
                  <div className="text-sm font-semibold text-[#e8ffd9]">🔒 Locked</div>
                  <div className="mt-1 text-xs text-[#e8ffd9]/60">{moduleUnlockRequirement("chess")}</div>
                </div>
              )}
            </div>
          </article>

          {/* Side 5: 48 Laws of Power Memory Palace */}
          <article className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#e0b341]/30 bg-[#0c0a08] p-6 shadow-2xl transition-transform duration-200 ${mod("laws").unlocked ? "hover:-translate-y-1" : "opacity-55 saturate-50"} sm:p-7 md:col-span-2`}>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#e0b341]/15 blur-3xl transition-opacity group-hover:opacity-100"
            />

            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-[#e0b341]/35 bg-[#e0b341]/10 px-3 py-1 text-xs font-semibold text-[#f3d98b]">
                  Side 5 &middot; Memory Palace
                </span>
                {(laws.learned > 0 || laws.sessions > 0) && (
                  <span className="rounded-full border border-[#e0b341]/30 bg-[#e0b341]/10 px-2.5 py-1 font-mono text-xs font-semibold text-[#f3d98b]">
                    {laws.learned}/48 learned
                  </span>
                )}
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 sm:items-center">
                <div className="rounded-2xl border border-[#e0b341]/25 bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#a39a85]">
                    <span>LAW &rarr; IMAGE &rarr; ACTION &rarr; LOCATION</span>
                    <span className="text-[#e0b341]">8 Rooms</span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                    {[
                      { n: "01", label: "Never Outshine the Master", room: "Throne Hall" },
                      { n: "15", label: "Crush Your Enemy Totally", room: "Armory" },
                      { n: "28", label: "Enter Action with Boldness", room: "War Room" },
                      { n: "48", label: "Assume Formlessness", room: "Observatory" },
                    ].map((item) => (
                      <div
                        key={item.n}
                        className="rounded-lg border border-[#e0b341]/20 bg-black/35 px-2.5 py-2"
                      >
                        <div className="font-mono text-[10px] font-bold text-[#e0b341]">Law {item.n}</div>
                        <div className="truncate font-semibold text-[#efe6d2]">{item.label}</div>
                        <div className="text-[10px] text-[#a39a85]">{item.room}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2
                    className="text-2xl font-bold tracking-tight text-[#f3d98b]"
                    style={{ fontFamily: '"Cinzel", Georgia, serif' }}
                  >
                    The Palace of Power
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#a39a85]">
                    Walk an 8-room architectural memory palace to lock in all 48 Laws of Power by number, title, vivid
                    scene, and emotion — then test yourself with recall drills.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {["🏛️ 8 Palace Rooms", "🚶 Guided Walk", "🧠 Recall Drills", "📊 Mastery Tracker"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#e0b341]/20 bg-white/[0.04] px-2 py-1 text-[11px] font-medium text-[#efe6d2]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7">
              {mod("laws").unlocked ? (
                <button
                  type="button"
                  onClick={onSelectLaws}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#f3d98b] to-[#d09a2a] px-6 text-sm font-bold text-[#261a04] shadow-[0_10px_25px_-10px_rgba(224,179,65,0.55)] transition hover:brightness-110 active:scale-[0.98]"
                >
                  {mod("laws").completed ? "Enter Palace of Power (Completed) " : "Enter Palace of Power "}
                  <span aria-hidden="true">&rarr;</span>
                </button>
              ) : (
                <div className="rounded-2xl border border-[#e0b341]/20 bg-white/[0.03] px-4 py-3 text-center">
                  <div className="text-sm font-semibold text-[#f3d98b]">🔒 Locked</div>
                  <div className="mt-1 text-xs text-[#a39a85]">{moduleUnlockRequirement("laws")}</div>
                </div>
              )}
            </div>
          </article>

          {/* Side 6: The Peg Palace of 100 */}
          <article className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-amber-400/30 bg-[#070b16] p-6 shadow-2xl transition-transform duration-200 ${mod("palace100").unlocked ? "hover:-translate-y-1" : "opacity-55 saturate-50"} sm:p-7 md:col-span-2`}>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-sky-400/15 blur-3xl transition-opacity group-hover:opacity-100"
            />

            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-200">
                  Side 6 &middot; 100-Peg Palace
                </span>
                {(palace100.learned > 0 || palace100.sessions > 0) && (
                  <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 font-mono text-xs font-semibold text-amber-200">
                    {palace100.learned}/100 installed
                  </span>
                )}
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 sm:items-center">
                <div className="rounded-2xl border border-amber-400/20 bg-slate-900/60 p-4">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
                    <span>NUMBER &rarr; IMAGE &rarr; ACTION &rarr; LOCUS</span>
                    <span className="text-amber-300">10 Wings</span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                    {[
                      { code: "00", label: "🍝 Sauce", wing: "Seaward Rotunda" },
                      { code: "14", label: "🛞 Tire", wing: "Titan Armory" },
                      { code: "47", label: "🪨 Rock", wing: "Crimson Greenhouse" },
                      { code: "99", label: "🚰 Pipe", wing: "Brass Station" },
                    ].map((item) => (
                      <div
                        key={item.code}
                        className="rounded-lg border border-amber-400/20 bg-black/35 px-2.5 py-2"
                      >
                        <div className="font-mono text-[10px] font-bold text-amber-300">{item.code}</div>
                        <div className="truncate font-semibold text-white">{item.label}</div>
                        <div className="truncate text-[10px] text-slate-400">{item.wing}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="font-display text-2xl font-extrabold tracking-tight text-amber-300">
                    The Peg Palace of 100
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Ten consonant-themed wings with ten permanent stops each. Anchor all 100 Major System images (00&ndash;99)
                    in vivid palace scenes, then drill by number, image, or location.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {["🏛️ 10 Wings (0–9)", "📍 100 Loci", "🎬 Vivid Scenes", "⚡ 60s Speed Blitz"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-amber-400/20 bg-white/[0.04] px-2 py-1 text-[11px] font-medium text-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7">
              {mod("palace100").unlocked ? (
                <button
                  type="button"
                  onClick={onSelectPalace100}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-amber-300 to-amber-600 px-6 text-sm font-bold text-slate-950 shadow-[0_10px_25px_-10px_rgba(245,158,11,0.55)] transition hover:brightness-110 active:scale-[0.98]"
                >
                  {mod("palace100").completed ? "Enter Peg Palace 100 (Completed) " : "Enter Peg Palace 100 "}
                  <span aria-hidden="true">&rarr;</span>
                </button>
              ) : (
                <div className="rounded-2xl border border-amber-400/20 bg-white/[0.03] px-4 py-3 text-center">
                  <div className="text-sm font-semibold text-amber-200">🔒 Locked</div>
                  <div className="mt-1 text-xs text-slate-400">{moduleUnlockRequirement("palace100")}</div>
                </div>
              )}
            </div>
          </article>

          {/* Side 7: Mental Soroban */}
          <article className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-amber-400/30 bg-[#120d08] p-6 shadow-2xl transition-transform duration-200 ${mod("soroban").unlocked ? "hover:-translate-y-1" : "opacity-55 saturate-50"} sm:p-7 md:col-span-2`}>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-amber-500/15 blur-3xl"
            />

            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-200">
                  Side 7 &middot; Mental Soroban
                </span>
                {(soroban.lessons > 0 || soroban.drills > 0) && (
                  <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 font-mono text-xs font-semibold text-amber-200">
                    {soroban.lessons} lessons &middot; {soroban.drills} drills
                  </span>
                )}
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 sm:items-center">
                <div className="rounded-2xl border border-amber-400/20 bg-black/30 p-4">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
                    <span>VISUALIZE &rarr; CALCULATE &rarr; BEAT THE CLOCK</span>
                    <span className="text-amber-300">Anzan</span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                    {[
                      { n: "+", label: "Friends of 5 & 10", note: "fast addition" },
                      { n: "−", label: "Borrow with complements", note: "clean subtraction" },
                      { n: "×", label: "Cross & partial products", note: "big multiplication" },
                      { n: "÷", label: "Estimate & adjust", note: "mental division" },
                    ].map((item) => (
                      <div key={item.n} className="rounded-lg border border-amber-400/20 bg-black/35 px-2.5 py-2">
                        <div className="font-mono text-[10px] font-bold text-amber-300">{item.n}</div>
                        <div className="truncate font-semibold text-[#f5ead8]">{item.label}</div>
                        <div className="text-[10px] text-slate-400">{item.note}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="font-display text-2xl font-extrabold tracking-tight text-amber-200">
                    Mental Soroban <span className="text-orange-300">Lab</span>
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Train the abacus-in-your-mind method used by rapid mental calculators. Clear lessons for addition,
                    subtraction, multiplication, and division of large numbers — plus timed drills and flash anzan.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {["🧮 Soroban Basics", "➕➖ Complements", "✖️➗ Big Numbers", "⏱ Timed Drills", "⚡ Flash Anzan"].map((tag) => (
                      <span key={tag} className="rounded-md border border-amber-400/20 bg-white/[0.04] px-2 py-1 text-[11px] font-medium text-slate-200">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7">
              {mod("soroban").unlocked ? (
                <button
                  type="button"
                  onClick={onSelectSoroban}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-amber-300 to-orange-500 px-6 text-sm font-bold text-slate-950 shadow-[0_10px_25px_-10px_rgba(245,158,11,0.55)] transition hover:brightness-110 active:scale-[0.98]"
                >
                  {mod("soroban").completed ? "Open Mental Soroban (Completed) " : "Open Mental Soroban "}
                  <span aria-hidden="true">&rarr;</span>
                </button>
              ) : (
                <div className="rounded-2xl border border-amber-400/20 bg-white/[0.03] px-4 py-3 text-center">
                  <div className="text-sm font-semibold text-amber-200">🔒 Locked</div>
                  <div className="mt-1 text-xs text-slate-400">{moduleUnlockRequirement("soroban")}</div>
                </div>
              )}
            </div>
          </article>
        </section>
      </div>
    </main>
  );
}
