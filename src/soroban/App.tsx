import { useEffect, useState } from 'react';
import Home from './pages/Home';
import Learn from './pages/Learn';
import DrillPage from './pages/DrillPage';
import { getSorobanLevels, isSectionUnlocked } from './lib/progress';

type PageId = 'home' | 'learn' | 'drill';

const NAV: { id: PageId; label: string; hash: string }[] = [
  { id: 'home', label: 'Home', hash: 'soroban' },
  { id: 'learn', label: 'Lessons', hash: 'soroban-learn' },
  { id: 'drill', label: 'Speed Drills', hash: 'soroban-drill' },
];

function fromHash(): PageId {
  const h = window.location.hash.replace('#', '').toLowerCase();
  if (h === 'soroban-learn' || h.startsWith('soroban-learn')) return 'learn';
  if (h === 'soroban-drill') return 'drill';
  return 'home';
}

export default function SorobanApp({ onBack }: { onBack: () => void }) {
  const [page, setPage] = useState<PageId>(fromHash);
  const [learnSection, setLearnSection] = useState<string | undefined>(undefined);
  const levels = getSorobanLevels();
  const drillUnlocked = levels.basics;

  useEffect(() => {
    const onHash = () => {
      const p = fromHash();
      if (p === 'drill' && !drillUnlocked) { setPage('home'); window.location.hash = 'soroban'; return; }
      setPage(p);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [drillUnlocked]);

  const go = (p: string) => {
    // support "learn:section" internal navigation
    if (p.startsWith('learn:')) {
      const sec = p.slice('learn:'.length);
      if (!isSectionUnlocked(sec)) return;
      setLearnSection(sec);
      window.location.hash = 'soroban-learn';
      setPage('learn');
      window.scrollTo({ top: 0 });
      return;
    }
    const target = NAV.find((n) => n.id === p);
    if (target) {
      if (target.id === 'drill' && !drillUnlocked) return;
      if (p === 'learn') setLearnSection(undefined);
      window.location.hash = target.hash;
      setPage(target.id);
      window.scrollTo({ top: 0 });
    }
  };

  return (
    <div className="theme-soroban min-h-screen bg-slate-950 text-slate-100 bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.12),transparent_55%)]">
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
          <button onClick={() => go('home')} className="flex items-center gap-2 font-extrabold text-white shrink-0">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 text-lg">
              🧮
            </span>
            <span className="hidden sm:inline">Mental Soroban</span>
          </button>
          <nav className="flex gap-1 overflow-x-auto">
            {NAV.map((n) => {
              const locked = n.id === 'drill' && !drillUnlocked;
              return (
                <button
                  key={n.id}
                  onClick={() => go(n.id)}
                  disabled={locked}
                  title={locked ? 'Complete the Basics lessons to unlock Speed Drills' : n.label}
                  className={`px-3 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap transition flex items-center gap-1.5 ${
                    page === n.id ? 'bg-white/15 text-white' : locked ? 'text-slate-600 cursor-not-allowed' : 'text-slate-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {locked && <span className="text-xs">🔒</span>}
                  {n.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        {page === 'home' && <Home go={go} />}
        {page === 'learn' && <Learn initialSection={learnSection} />}
        {page === 'drill' && <DrillPage />}
      </main>
    </div>
  );
}
