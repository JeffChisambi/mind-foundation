import { useEffect, useState } from "react";
import Home, { type PageId } from "./pages/Home";
import MajorGuidePage from "./pages/MajorGuide";
import { CubesPage, PowersPage, SquaresPage } from "./pages/Programs";
import SquaresPalacePage from "./pages/SquaresPalace";
import CubesPalacePage from "./pages/CubesPalace";
import LinearAlgebraPalacePage from "./pages/LinearAlgebraPalace";
import CalculusPalacePage from "./pages/CalculusPalace";
import TimesTablesPage from "./pages/TimesTables";
import PrimesPage from "./pages/Primes";
import { MathLevelProvider, useMathLevels, type MathLevelId } from "./lib/levels";

const NAV: { id: PageId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "major", label: "Major System" },
  { id: "squares", label: "Squares" },
  { id: "squaresPalace", label: "Squares Palace" },
  { id: "cubes", label: "Cube Roots" },
  { id: "cubesPalace", label: "Cubes Palace" },
  { id: "linearAlgebraPalace", label: "Linear Algebra Palace" },
  { id: "calculusPalace", label: "Calculus Palace" },
  { id: "times", label: "Times Tables" },
  { id: "primes", label: "Primes" },
  { id: "powers", label: "Powers" },
];

const fromHash = (): PageId => {
  const h = window.location.hash.replace("#", "").toLowerCase();
  if (h === "math") return "home";
  const match = NAV.find((n) => n.id.toLowerCase() === h);
  return match ? match.id : "home";
};

export default function MathApp({ onBack }: { onBack: () => void }) {
  return (
    <MathLevelProvider>
      <MathAppShell onBack={onBack} />
    </MathLevelProvider>
  );
}

function MathAppShell({ onBack }: { onBack: () => void }) {
  const { isUnlocked, isCompleted, justUnlocked, dismissUnlock } = useMathLevels();
  const [page, setPage] = useState<PageId>(() => {
    const h = fromHash();
    return isUnlocked(h) ? h : "home";
  });

  useEffect(() => {
    const onHash = () => {
      const h = fromHash();
      setPage(isUnlocked(h) ? h : "home");
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [isUnlocked]);

  useEffect(() => {
    if (!isUnlocked(page)) {
      setPage("home");
    }
  }, [page, isUnlocked]);

  const go = (p: PageId) => {
    if (!isUnlocked(p)) return;
    window.location.hash = p === "home" ? "math" : p;
    setPage(p);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="theme-math min-h-screen bg-slate-950 text-slate-100 bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.15),transparent_55%)]">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/85 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 flex items-center gap-3 h-14">
          <button
            type="button"
            onClick={onBack}
            title="Back to landing page"
            className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 text-xs font-semibold text-slate-300 transition hover:border-white/25 hover:bg-white/10 hover:text-white"
          >
            <span aria-hidden="true">&larr;</span>
            <span className="hidden sm:inline">Modes</span>
          </button>
          <button onClick={() => go("home")} className="flex items-center gap-2 font-extrabold text-white shrink-0">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 text-lg">
              🧠
            </span>
            <span className="hidden sm:inline">Major Math Memory</span>
          </button>
          <nav className="flex gap-1 overflow-x-auto">
            {NAV.map((n) => {
              const unlocked = isUnlocked(n.id);
              const done = n.id !== "home" && isCompleted(n.id as MathLevelId);
              return (
                <button
                  key={n.id}
                  disabled={!unlocked}
                  onClick={() => go(n.id)}
                  title={unlocked ? n.label : `${n.label} — Complete the previous level with 100% accuracy to unlock`}
                  className={`px-3 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap transition flex items-center gap-1.5 ${
                    !unlocked
                      ? "opacity-45 cursor-not-allowed text-slate-500"
                      : page === n.id
                      ? "bg-white/15 text-white"
                      : "text-slate-400 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {!unlocked && <span aria-hidden="true">🔒</span>}
                  {done && <span className="text-emerald-400" aria-hidden="true">✔</span>}
                  <span>{n.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        {justUnlocked && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-400/40 bg-emerald-500/15 px-5 py-4 text-emerald-100">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                100% Accuracy — Level {justUnlocked.order} Unlocked!
              </div>
              <div className="text-base font-bold text-white mt-0.5">
                {justUnlocked.title}: {justUnlocked.subtitle}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const target = justUnlocked.id;
                  dismissUnlock();
                  go(target);
                }}
                className="rounded-lg bg-emerald-500 px-3.5 py-1.5 text-sm font-bold text-slate-950 hover:bg-emerald-400 transition"
              >
                Start {justUnlocked.title} →
              </button>
              <button
                type="button"
                onClick={dismissUnlock}
                className="rounded-lg border border-white/15 px-3 py-1.5 text-sm font-semibold text-slate-200 hover:bg-white/10 transition"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}
        {page === "home" && <Home go={go} />}
        {page === "major" && <MajorGuidePage />}
        {page === "squares" && <SquaresPage />}
        {page === "squaresPalace" && <SquaresPalacePage />}
        {page === "cubes" && <CubesPage />}
        {page === "cubesPalace" && <CubesPalacePage />}
        {page === "linearAlgebraPalace" && <LinearAlgebraPalacePage />}
        {page === "calculusPalace" && <CalculusPalacePage />}
        {page === "times" && <TimesTablesPage />}
        {page === "primes" && <PrimesPage />}
        {page === "powers" && <PowersPage />}
      </main>
    </div>
  );
}
