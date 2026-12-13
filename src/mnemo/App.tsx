import { useEffect, useState } from "react";
import { StoreProvider, isLearned, useStore } from "./lib/store";
import { MnemoLevelProvider, useMnemoLevels } from "./lib/levels";
import { NUMBERS } from "./data/numbers";
import { Learn } from "./views/Learn";
import { Codebook } from "./views/Codebook";
import { Drill } from "./views/Drill";
import { MemoryLab } from "./views/MemoryLab";
import { Progress } from "./views/Progress";
import { cn } from "@/utils/cn";

type Tab = "learn" | "codebook" | "drill" | "lab" | "progress";

const TABS: Array<{ id: Tab; label: string; short: string; icon: string }> = [
  { id: "learn", label: "Learn the system", short: "Learn", icon: "📖" },
  { id: "codebook", label: "Codebook 1–100", short: "Codebook", icon: "🗂️" },
  { id: "drill", label: "Drill & quiz", short: "Drill", icon: "🎯" },
  { id: "lab", label: "Memory lab", short: "Memory Lab", icon: "🧠" },
  { id: "progress", label: "Progress", short: "Progress", icon: "📈" },
];

function isTab(v: string): v is Tab {
  return TABS.some((t) => t.id === v);
}

function Shell({ onBack, onSwitchSide }: { onBack: () => void; onSwitchSide: () => void }) {
  const { stats, sound, setSound } = useStore();
  const { isTabUnlocked, justUnlocked, dismissUnlock } = useMnemoLevels();
  const [tab, setTab] = useState<Tab>(() => {
    const h = typeof window !== "undefined" ? window.location.hash.replace("#", "") : "";
    return isTab(h) && isTabUnlocked(h) ? h : "learn";
  });

  useEffect(() => {
    const onHash = () => {
      const h = window.location.hash.replace("#", "");
      if (isTab(h) && isTabUnlocked(h)) setTab(h);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [isTabUnlocked]);

  const learned = NUMBERS.filter((c) => isLearned(stats.numbers[String(c.n)])).length;

  return (
    <div className="theme-mnemo min-h-screen">
      {/* ------------------------------- header ------------------------------ */}
      <header className="sticky top-0 z-40 border-b border-white/8 bg-night-950/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onBack}
              title="Back to landing page"
              className="inline-flex h-9 items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-2.5 text-xs font-semibold text-slate-300 transition hover:border-white/25 hover:bg-white/10 hover:text-white"
            >
              <span aria-hidden="true">&larr;</span>
              <span className="hidden sm:inline">Modes</span>
            </button>
            <a href="#learn" className="group flex items-center gap-3" onClick={() => setTab("learn")}>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-amber-400 text-xl shadow-[0_10px_30px_-12px_rgba(217,70,239,0.9)] transition group-hover:scale-105">
                🧠
              </span>
              <span>
                <span className="block font-display text-lg leading-none font-extrabold tracking-tight text-white">
                  Mnemo <span className="text-gradient">100</span>
                </span>
                <span className="block text-[10px] font-semibold tracking-[0.18em] text-slate-500 uppercase">
                  number memory trainer
                </span>
              </span>
            </a>
          </div>

          <nav className="order-3 flex w-full gap-1 overflow-x-auto pb-0.5 lg:order-2 lg:w-auto lg:flex-1 lg:justify-center">
            {TABS.map((t) => {
              const unlocked = isTabUnlocked(t.id);
              return (
                <button
                  key={t.id}
                  disabled={!unlocked}
                  onClick={() => {
                    if (!unlocked) return;
                    setTab(t.id);
                    window.location.hash = t.id;
                  }}
                  title={unlocked ? t.label : "Complete the required level with 100% accuracy to unlock"}
                  className={cn(
                    "flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold transition-all duration-200 sm:text-sm",
                    tab === t.id
                      ? "bg-gradient-to-br from-violet-500/25 to-fuchsia-500/20 text-white ring-1 ring-violet-400/40"
                      : unlocked
                        ? "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                        : "text-slate-600 cursor-not-allowed opacity-60",
                  )}
                >
                  <span className="text-base">{t.icon}</span>
                  <span>{t.short}</span>
                  {!unlocked && <span className="text-xs">🔒</span>}
                </button>
              );
            })}
          </nav>

          <div className="order-2 ml-auto flex items-center gap-2 lg:order-3">
            <span className="hidden rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-slate-300 sm:inline-flex">
              🗝️ <span className="text-white">{learned}</span>/100 learned
            </span>
            <span className="hidden rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-slate-300 md:inline-flex">
              🏆 best <span className="text-white">{stats.bestDigits}</span> digits
            </span>
            <button
              type="button"
              onClick={onSwitchSide}
              title="Switch to Single-Digit Speed Cards"
              className="hidden h-9 items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-3 text-xs font-semibold text-slate-300 transition hover:border-white/25 hover:bg-white/10 hover:text-white sm:inline-flex"
            >
              Speed Cards &rarr;
            </button>
            <button
              onClick={() => setSound(!sound)}
              title={sound ? "Sound on" : "Sound off"}
              className={cn(
                "grid h-9 w-9 place-items-center rounded-xl border transition",
                sound ? "border-violet-400/40 bg-violet-500/15 text-violet-200" : "border-white/10 bg-white/5 text-slate-500",
              )}
            >
              {sound ? "🔊" : "🔇"}
            </button>
          </div>
        </div>
      </header>

      {/* -------------------------------- main ------------------------------- */}
      <main className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        {justUnlocked && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-400/40 bg-emerald-500/10 px-4 py-3">
            <div>
              <div className="font-display font-bold text-emerald-300">
                🎉 Level {justUnlocked.num} Unlocked: {justUnlocked.icon} {justUnlocked.title}!
              </div>
              <div className="text-xs text-slate-300">{justUnlocked.passRule}</div>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  const nextTab = justUnlocked.tab;
                  dismissUnlock();
                  setTab(nextTab);
                  window.location.hash = nextTab;
                }}
                className="rounded-xl bg-emerald-500 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-400"
              >
                Go to Level {justUnlocked.num} ▶
              </button>
              <button
                type="button"
                onClick={dismissUnlock}
                className="rounded-xl border border-white/15 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/10"
              >
                Stay here
              </button>
            </div>
          </div>
        )}
        {tab === "learn" && <Learn />}
        {tab === "codebook" && <Codebook />}
        {tab === "drill" && <Drill />}
        {tab === "lab" && <MemoryLab />}
        {tab === "progress" && <Progress />}
      </main>

      {/* ------------------------------- footer ------------------------------ */}
      <footer className="mt-10 border-t border-white/8 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-4 text-center sm:px-6">
          <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] text-slate-500">
            {["1 🎩 Hat", "25 🔩 Nail", "56 🐕‍🦺 Leash", "77 🦍 King Kong", "88 🏈 Michael Irvin", "100 💊 Doses"].map((s) => (
              <span key={s} className="rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-1">
                {s}
              </span>
            ))}
          </div>
          <p className="max-w-2xl text-xs leading-relaxed text-slate-600">
            Built on the Major System: ten consonant sounds, one hundred pictures, and a character for every pair of
            digits. Your progress never leaves this browser.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function MnemoApp({
  onBack,
  onSwitchSide,
}: {
  onBack: () => void;
  onSwitchSide: () => void;
}) {
  return (
    <StoreProvider>
      <MnemoLevelProvider>
        <Shell onBack={onBack} onSwitchSide={onSwitchSide} />
      </MnemoLevelProvider>
    </StoreProvider>
  );
}
