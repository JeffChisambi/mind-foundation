import { useEffect, useState } from "react";
import PalaceMap from "./components/PalaceMap";
import WingView from "./components/WingView";
import Drills from "./components/Drills";
import Progress from "./components/Progress";
import { useStore } from "./lib/store";

type View = "palace" | "wing" | "drills" | "progress";

const TABS: { id: View; label: string; icon: string }[] = [
  { id: "palace", label: "Blueprint", icon: "🏛️" },
  { id: "wing", label: "Walk", icon: "🚶" },
  { id: "drills", label: "Drills", icon: "🧠" },
  { id: "progress", label: "Progress", icon: "📊" },
];

const LEVELS_KEY = "palace100LevelsCompleted_v1";

export default function Palace100App({ onBack }: { onBack: () => void }) {
  const store = useStore();
  const [view, setView] = useState<View>("palace");
  const [pegN, setPegN] = useState(0);
  const [presetWing, setPresetWing] = useState<number | null>(null);

  const unlocked: Record<View, boolean> = {
    palace: true,
    wing: true,
    drills: store.learned.length >= 10,
    progress: store.sessions >= 1,
  };

  useEffect(() => {
    const levels = {
      walk: store.learned.length >= 10,
      drill: store.sessions >= 1,
      mastery: store.learned.length >= 100,
    };
    try { localStorage.setItem(LEVELS_KEY, JSON.stringify(levels)); } catch { /* ignore */ }
  }, [store.learned.length, store.sessions]);

  const go = (v: View) => {
    if (!unlocked[v]) return;
    window.scrollTo({ top: 0 });
    setView(v);
  };
  const openPeg = (n: number) => {
    setPegN(n);
    go("wing");
  };

  return (
    <div className="theme-palace100 palace100-bg text-[#e2e8f0]">
      <header className="sticky top-0 z-30 backdrop-blur-md bg-[#070b16]/85 border-b border-amber-400/20">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              title="Back to landing page"
              className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-amber-400/25 bg-amber-400/10 px-2.5 text-xs font-semibold text-amber-200 transition hover:border-amber-400/50 hover:bg-amber-400/20 cursor-pointer"
            >
              <span aria-hidden="true">&larr;</span>
              <span className="hidden sm:inline">Modes</span>
            </button>
            <button className="flex items-center gap-2 cursor-pointer" onClick={() => go("palace")}>
              <span className="text-xl">🏛️</span>
              <span className="font-display font-black tracking-wider copper-text text-sm sm:text-base">
                PEG PALACE 100
              </span>
            </button>
          </div>
          <nav className="flex gap-1">
            {TABS.map((t) => {
              const locked = !unlocked[t.id];
              const req = t.id === 'drills' ? 'Install 10 pegs in Walk to unlock' : t.id === 'progress' ? 'Complete 1 drill session to unlock' : '';
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    if (locked) return;
                    if (t.id === "drills") setPresetWing(null);
                    go(t.id);
                  }}
                  disabled={locked}
                  title={locked ? req : t.label}
                  className="px-3 py-1.5 rounded-lg text-sm font-semibold transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-45"
                  style={{
                    background: view === t.id ? "rgba(245,158,11,0.18)" : "transparent",
                    color: view === t.id ? "#fbbf24" : "#94a3b8",
                  }}
                >
                  <span className="sm:mr-1.5">{locked ? "🔒" : t.icon}</span>
                  <span className="hidden sm:inline">{t.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 pb-20">
        {view === "palace" && (
          <PalaceMap
            onOpenWing={(id) => openPeg(id * 10)}
            onDrill={() => {
              setPresetWing(null);
              go("drills");
            }}
          />
        )}
        {view === "wing" && (
          <WingView
            pegN={pegN}
            onSelect={(n) => {
              setPegN(n);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onBack={() => go("palace")}
            onDrillWing={(id) => {
              setPresetWing(id);
              go("drills");
            }}
          />
        )}
        {view === "drills" && <Drills presetWing={presetWing} onOpenPeg={openPeg} />}
        {view === "progress" && (
          <Progress
            onOpenPeg={openPeg}
            onDrill={() => {
              setPresetWing(null);
              go("drills");
            }}
          />
        )}
      </main>

      <footer className="text-center text-xs text-[#64748b] pb-8 px-4">
        The Peg Palace of 100 · NUMBER → PEG IMAGE → ACTION → EMOTION → LOCUS
      </footer>
    </div>
  );
}
