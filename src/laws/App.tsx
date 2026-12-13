import { useEffect, useState } from "react";
import PalaceMap from "./components/PalaceMap";
import RoomView from "./components/RoomView";
import Drills from "./components/Drills";
import Progress from "./components/Progress";
import { useStore } from "./lib/store";

type View = "palace" | "room" | "drills" | "progress";

const TABS: { id: View; label: string; icon: string }[] = [
  { id: "palace", label: "Palace", icon: "🏛️" },
  { id: "room", label: "Walk", icon: "🚶" },
  { id: "drills", label: "Drills", icon: "🧠" },
  { id: "progress", label: "Progress", icon: "📊" },
];

const LEVELS_KEY = "lawsLevelsCompleted_v1";

export default function LawsApp({ onBack }: { onBack: () => void }) {
  const store = useStore();
  const [view, setView] = useState<View>("palace");
  const [lawN, setLawN] = useState(1);
  const [presetRoom, setPresetRoom] = useState<number | null>(null);

  const unlocked: Record<View, boolean> = {
    palace: true,
    room: true,
    drills: store.learned.length >= 6,
    progress: store.sessions >= 1,
  };

  useEffect(() => {
    const levels = {
      walk: store.learned.length >= 6,
      drill: store.sessions >= 1,
      mastery: store.learned.length >= 48,
    };
    try { localStorage.setItem(LEVELS_KEY, JSON.stringify(levels)); } catch { /* ignore */ }
  }, [store.learned.length, store.sessions]);

  const go = (v: View) => {
    if (!unlocked[v]) return;
    window.scrollTo({ top: 0 });
    setView(v);
  };
  const openLaw = (n: number) => {
    setLawN(n);
    go("room");
  };

  return (
    <div className="theme-laws palace-bg text-[#efe6d2]">
      <header className="sticky top-0 z-30 backdrop-blur-md bg-[#0c0a08]/80 border-b border-[#e0b34122]">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              title="Back to landing page"
              className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-[#e0b34133] bg-[#e0b34112] px-2.5 text-xs font-semibold text-[#f3d98b] transition hover:border-[#e0b34166] hover:bg-[#e0b34122] cursor-pointer"
            >
              <span aria-hidden="true">&larr;</span>
              <span className="hidden sm:inline">Modes</span>
            </button>
            <button className="flex items-center gap-2 cursor-pointer" onClick={() => go("palace")}>
              <span className="text-xl">🏛️</span>
              <span className="font-display font-black tracking-wider gold-text text-sm sm:text-base">PALACE OF POWER</span>
            </button>
          </div>
          <nav className="flex gap-1">
            {TABS.map((t) => {
              const locked = !unlocked[t.id];
              const req = t.id === 'drills' ? 'Install 6 laws in Walk to unlock' : t.id === 'progress' ? 'Complete 1 drill session to unlock' : '';
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    if (locked) return;
                    if (t.id === "drills") setPresetRoom(null);
                    go(t.id);
                  }}
                  disabled={locked}
                  title={locked ? req : t.label}
                  className="px-3 py-1.5 rounded-lg text-sm font-semibold transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-45"
                  style={{
                    background: view === t.id ? "rgba(224,179,65,0.18)" : "transparent",
                    color: view === t.id ? "#f3d98b" : "#a39a85",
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
            onOpenRoom={(id) => openLaw(id * 6 - 5)}
            onDrill={() => {
              setPresetRoom(null);
              go("drills");
            }}
          />
        )}
        {view === "room" && (
          <RoomView
            lawN={lawN}
            onSelect={(n) => {
              setLawN(n);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onBack={() => go("palace")}
            onDrillRoom={(id) => {
              setPresetRoom(id);
              go("drills");
            }}
          />
        )}
        {view === "drills" && <Drills presetRoom={presetRoom} onOpenLaw={openLaw} />}
        {view === "progress" && (
          <Progress
            onOpenLaw={openLaw}
            onDrill={() => {
              setPresetRoom(null);
              go("drills");
            }}
          />
        )}
      </main>

      <footer className="text-center text-xs text-[#6f6858] pb-8 px-4">
        A memory palace for Robert Greene's <i>The 48 Laws of Power</i> · LAW → IMAGE → ACTION → EMOTION → LOCATION
      </footer>
    </div>
  );
}
