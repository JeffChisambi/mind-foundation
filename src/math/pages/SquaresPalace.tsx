import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { ACCENTS, PageHeader, PegStrip, Tabs } from '../components/ui';
import { SQUARE_STOPS, SQUARE_WINGS, stopByN, stopsInWing } from '../data/squaresPalace';

const STORAGE_KEY = 'squaresPalace.v1';

function loadInstalled(): number[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is number => typeof x === 'number') : [];
  } catch {
    return [];
  }
}

function Hidable({ hide, children, className = '' }: { hide: boolean; children: ReactNode; className?: string }) {
  const [shown, setShown] = useState(false);
  useEffect(() => setShown(false), [hide]);
  const blurred = hide && !shown;
  return (
    <div
      className={`${className} ${blurred ? 'blur-sm select-none cursor-pointer' : ''} transition`}
      onClick={() => blurred && setShown(true)}
      title={blurred ? 'Click to reveal' : undefined}
    >
      {children}
    </div>
  );
}

export default function SquaresPalacePage() {
  const [tab, setTab] = useState<'blueprint' | 'walk' | 'drill'>('blueprint');
  const [activeN, setActiveN] = useState(1);
  const [installed, setInstalled] = useState<number[]>(loadInstalled);
  const [recall, setRecall] = useState(false);

  // Drill state
  const [drillWing, setDrillWing] = useState<number | 'all'>('all');
  const [drillMode, setDrillMode] = useState<'n2sq' | 'sq2n' | 'locus2sq'>('n2sq');
  const [drillRunning, setDrillRunning] = useState(false);
  const [drillQueue, setDrillQueue] = useState<number[]>([]);
  const [drillIdx, setDrillIdx] = useState(0);
  const [drillScore, setDrillScore] = useState(0);
  const [drillChoice, setDrillChoice] = useState<number | null>(null);
  const [drillDone, setDrillDone] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(installed));
    } catch {
      /* ignore */
    }
  }, [installed]);

  useEffect(() => {
    if (tab !== 'walk') return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return;
      if (e.key === 'ArrowRight' && activeN < 100) setActiveN((n) => n + 1);
      if (e.key === 'ArrowLeft' && activeN > 1) setActiveN((n) => n - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tab, activeN]);

  const toggleInstalled = (n: number) => {
    setInstalled((prev) => (prev.includes(n) ? prev.filter((x) => x !== n) : [...prev, n]));
  };

  const setWingInstalled = (wingId: number, on: boolean) => {
    const nums = stopsInWing(wingId).map((s) => s.n);
    setInstalled((prev) => {
      const s = new Set(prev);
      nums.forEach((n) => (on ? s.add(n) : s.delete(n)));
      return [...s];
    });
  };

  const stop = stopByN(activeN);
  const wing = SQUARE_WINGS[stop.wingId];
  const wingStops = stopsInWing(wing.id);
  const wingDone = wingStops.every((s) => installed.includes(s.n));

  const startDrill = () => {
    const pool = (drillWing === 'all' ? SQUARE_STOPS : stopsInWing(drillWing)).map((s) => s.n);
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(10, pool.length));
    setDrillQueue(shuffled);
    setDrillIdx(0);
    setDrillScore(0);
    setDrillChoice(null);
    setDrillDone(false);
    setDrillRunning(true);
  };

  const currentDrillN = drillQueue[drillIdx] ?? 1;
  const currentDrillStop = stopByN(currentDrillN);

  const drillOptions = useMemo(() => {
    if (!drillRunning) return [];
    const sameWing = stopsInWing(currentDrillStop.wingId).filter((s) => s.n !== currentDrillN);
    const distractors = [...sameWing].sort(() => Math.random() - 0.5).slice(0, 3);
    return [currentDrillStop, ...distractors].sort(() => Math.random() - 0.5);
  }, [drillRunning, currentDrillN, currentDrillStop]);

  return (
    <div>
      <PageHeader
        icon="🏛️"
        accent={ACCENTS.indigo}
        title="The Squares Palace (1²–100²)"
        subtitle="Ten decade wings with ten permanent loci each. Walk from stop to stop, link each number's peg image to its square's peg image, and lock in all 100 squares."
      />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Tabs
          tabs={[
            { id: 'blueprint', label: '🏛️ Blueprint' },
            { id: 'walk', label: '🚶 Walk Wing' },
            { id: 'drill', label: '🧠 Palace Drills' },
          ]}
          value={tab}
          onChange={setTab}
          accent={ACCENTS.indigo}
        />
        <div className="text-xs font-semibold text-slate-400">
          Installed: <span className="text-indigo-300 font-bold">{installed.length} / 100</span>
        </div>
      </div>

      {tab === 'blueprint' && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {SQUARE_WINGS.map((w) => {
            const stops = stopsInWing(w.id);
            const count = stops.filter((s) => installed.includes(s.n)).length;
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => {
                  setActiveN(w.id * 10 + 1);
                  setTab('walk');
                }}
                className="text-left rounded-2xl border border-white/10 bg-slate-900/75 overflow-hidden hover:border-indigo-400/50 hover:-translate-y-0.5 transition flex flex-col"
              >
                <div
                  className="p-4 text-center"
                  style={{
                    background: `linear-gradient(180deg, ${w.color}28, ${w.color2}66)`,
                    borderBottom: `1px solid ${w.color}40`,
                  }}
                >
                  <div className="text-3xl">{w.emoji}</div>
                  <div className="mt-1 font-bold text-white text-sm">{w.name}</div>
                  <div className="text-xs font-mono mt-0.5" style={{ color: w.color }}>
                    {w.rangeLabel} · {count}/10
                  </div>
                </div>
                <ul className="p-3 space-y-1 text-xs flex-1">
                  {stops.map((s) => {
                    const isDone = installed.includes(s.n);
                    return (
                      <li key={s.n} className="flex items-center justify-between gap-2">
                        <span className="font-mono text-slate-400">
                          {isDone ? '✅ ' : ''}
                          {s.n}²
                        </span>
                        <span className="font-semibold text-slate-200">{s.square.toLocaleString()}</span>
                      </li>
                    );
                  })}
                </ul>
              </button>
            );
          })}
        </div>
      )}

      {tab === 'walk' && (
        <div className="space-y-6">
          <div
            className="rounded-2xl p-6 relative overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${wing.color}26, ${wing.color2}70 70%, #0f172a)`,
              border: `1px solid ${wing.color}55`,
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider" style={{ color: wing.color }}>
                  Wing {wing.id + 1} of 10 · {wing.rangeLabel}
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                  {wing.emoji} {wing.name}
                </h2>
                <p className="text-sm text-slate-300 mt-1">{wing.theme}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setWingInstalled(wing.id, !wingDone)}
                  className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/10"
                >
                  {wingDone ? '↺ Unmark wing' : '🏛️ Mark wing installed'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrillWing(wing.id);
                    setTab('drill');
                  }}
                  className={`rounded-xl px-4 py-2 text-xs font-bold ${ACCENTS.indigo.btn}`}
                >
                  🧠 Drill this wing
                </button>
              </div>
            </div>
          </div>

          <ol className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {wingStops.map((s, i) => {
              const active = s.n === activeN;
              const isDone = installed.includes(s.n);
              return (
                <li key={s.n}>
                  <button
                    type="button"
                    onClick={() => setActiveN(s.n)}
                    className="w-full text-left rounded-xl p-3 border transition h-full"
                    style={{
                      background: active ? `${wing.color}28` : 'rgba(15,23,42,0.7)',
                      borderColor: active ? wing.color : 'rgba(255,255,255,0.1)',
                    }}
                  >
                    <div className="flex items-center justify-between text-[10px] font-bold uppercase">
                      <span style={{ color: wing.color }}>Stop {i + 1}</span>
                      <span>{isDone ? '✅' : ''}</span>
                    </div>
                    <div className="text-xs font-semibold text-white mt-1 truncate">{s.locus}</div>
                    <div className="text-xs font-mono text-slate-300 mt-1">
                      {s.n}² = {s.square.toLocaleString()}
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                  Stop {stop.posInWing + 1} of 10 · {stop.locus}
                </div>
                <div className="text-4xl font-extrabold text-white mt-1">
                  {stop.n}² ={' '}
                  <Hidable hide={recall} className="inline-block">
                    <span className="text-indigo-300">{stop.square.toLocaleString()}</span>
                  </Hidable>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setRecall((r) => !r)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                    recall
                      ? 'border-indigo-400 bg-indigo-500/20 text-indigo-100'
                      : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {recall ? '👁️ Recall mode ON' : '🙈 Hide & self-test'}
                </button>
                <button
                  type="button"
                  onClick={() => toggleInstalled(stop.n)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                    installed.includes(stop.n)
                      ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-200'
                      : 'border border-white/15 bg-white/5 text-white hover:bg-white/10'
                  }`}
                >
                  {installed.includes(stop.n) ? '✅ Installed' : 'Mark installed'}
                </button>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-5">
              <div className="rounded-xl bg-black/30 border border-white/10 p-4">
                <div className="text-xs uppercase tracking-wider text-slate-400 mb-2">Base Number ({stop.n})</div>
                <PegStrip digits={String(stop.n)} size="md" />
              </div>
              <div className="rounded-xl bg-black/30 border border-white/10 p-4">
                <div className="text-xs uppercase tracking-wider text-slate-400 mb-2">
                  Square ({stop.square.toLocaleString()})
                </div>
                <Hidable hide={recall}>
                  <PegStrip digits={String(stop.square)} size="md" />
                </Hidable>
              </div>
            </div>

            <div className="rounded-xl bg-black/35 border border-indigo-400/25 p-4">
              <div className="text-xs uppercase tracking-wider text-indigo-300 font-bold mb-1">
                Walking Journey &amp; Scene
              </div>
              <Hidable hide={recall}>
                <p className="text-base text-slate-100 leading-relaxed">{stop.scene}</p>
              </Hidable>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <button
                type="button"
                disabled={activeN <= 1}
                onClick={() => setActiveN((n) => n - 1)}
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"
              >
                ← Previous ({activeN > 1 ? `${activeN - 1}²` : '—'})
              </button>
              <button
                type="button"
                disabled={activeN >= 100}
                onClick={() => setActiveN((n) => n + 1)}
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"
              >
                Next ({activeN < 100 ? `${activeN + 1}²` : '—'}) →
              </button>
            </div>
          </div>
        </div>
      )}

      {tab === 'drill' && (
        <div className="max-w-2xl mx-auto rounded-2xl border border-white/10 bg-slate-900/80 p-6">
          {!drillRunning ? (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-bold text-white">Palace Recall Drill</h2>
                <p className="text-sm text-slate-400 mt-1">
                  Test your recall of numbers, squares, and wing loci.
                </p>
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Drill Mode</div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'n2sq', label: 'n → n²' },
                    { id: 'sq2n', label: 'n² → n' },
                    { id: 'locus2sq', label: 'Locus → n²' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setDrillMode(m.id as 'n2sq' | 'sq2n' | 'locus2sq')}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition ${
                        drillMode === m.id
                          ? 'bg-indigo-500/20 border-indigo-400 text-indigo-100'
                          : 'bg-white/5 border-white/10 text-slate-300'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Wing Scope</div>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setDrillWing('all')}
                    className={`rounded-full px-3 py-1 text-xs font-semibold border ${
                      drillWing === 'all'
                        ? 'bg-indigo-500/20 border-indigo-400 text-indigo-100'
                        : 'bg-white/5 border-white/10 text-slate-300'
                    }`}
                  >
                    All 100
                  </button>
                  {SQUARE_WINGS.map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setDrillWing(w.id)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold border ${
                        drillWing === w.id
                          ? 'bg-indigo-500/20 border-indigo-400 text-indigo-100'
                          : 'bg-white/5 border-white/10 text-slate-300'
                      }`}
                    >
                      {w.rangeLabel}
                    </button>
                  ))}
                </div>
              </div>
              <button type="button" onClick={startDrill} className={`rounded-xl px-6 py-3 font-bold ${ACCENTS.indigo.btn}`}>
                Start 10-Question Drill ▶
              </button>
            </div>
          ) : drillDone ? (
            <div className="text-center py-4">
              <div className="text-5xl mb-2">{drillScore === drillQueue.length ? '🏆' : '🎯'}</div>
              <h3 className="text-2xl font-extrabold text-white">Drill Complete</h3>
              <p className="text-slate-400 mt-1">
                {drillScore} / {drillQueue.length} correct ({Math.round((drillScore / drillQueue.length) * 100)}%)
              </p>
              <div className="mt-6 flex justify-center gap-3">
                <button type="button" onClick={startDrill} className={`rounded-xl px-5 py-2.5 font-bold ${ACCENTS.indigo.btn}`}>
                  Run again
                </button>
                <button
                  type="button"
                  onClick={() => setDrillRunning(false)}
                  className="rounded-xl border border-white/15 px-5 py-2.5 font-semibold text-slate-200"
                >
                  Back to setup
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between text-xs text-slate-400 mb-4">
                <button type="button" onClick={() => setDrillRunning(false)} className="hover:text-white">
                  ← End drill
                </button>
                <span>
                  {drillIdx + 1} / {drillQueue.length} · ✅ {drillScore}
                </span>
              </div>
              <div className="text-center py-4">
                <div className="text-xs uppercase tracking-wider text-indigo-300 font-bold mb-1">
                  {SQUARE_WINGS[currentDrillStop.wingId].name}
                </div>
                <div className="text-3xl font-extrabold text-white">
                  {drillMode === 'n2sq' && `${currentDrillStop.n}² = ?`}
                  {drillMode === 'sq2n' && `√${currentDrillStop.square.toLocaleString()} = ?`}
                  {drillMode === 'locus2sq' && `${currentDrillStop.locus}`}
                </div>
              </div>
              <div className="grid gap-2 mt-4">
                {drillOptions.map((opt) => {
                  const isChosen = drillChoice === opt.n;
                  const isCorrect = opt.n === currentDrillN;
                  const answered = drillChoice !== null;
                  return (
                    <button
                      key={opt.n}
                      type="button"
                      disabled={answered}
                      onClick={() => {
                        setDrillChoice(opt.n);
                        if (isCorrect) setDrillScore((s) => s + 1);
                      }}
                      className={`text-left rounded-xl px-4 py-3 border text-sm font-semibold transition ${
                        answered && isCorrect
                          ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                          : answered && isChosen && !isCorrect
                          ? 'bg-rose-500/20 border-rose-400 text-rose-100'
                          : 'bg-white/5 border-white/10 text-white hover:border-indigo-400/50'
                      }`}
                    >
                      {drillMode === 'sq2n'
                        ? `${opt.n} (${opt.basePegs.map((p) => `${p.emoji} ${p.word}`).join(' + ')})`
                        : `${opt.square.toLocaleString()} (${opt.squarePegs.map((p) => `${p.emoji} ${p.word}`).join(' + ')})`}
                    </button>
                  );
                })}
              </div>
              {drillChoice !== null && (
                <div className="mt-5 flex items-center justify-between gap-3 rounded-xl bg-black/35 border border-white/10 p-4">
                  <div className="text-xs text-slate-300">{currentDrillStop.scene}</div>
                  <button
                    type="button"
                    onClick={() => {
                      if (drillIdx + 1 >= drillQueue.length) {
                        setDrillDone(true);
                      } else {
                        setDrillIdx((i) => i + 1);
                        setDrillChoice(null);
                      }
                    }}
                    className={`shrink-0 rounded-xl px-4 py-2 text-xs font-bold ${ACCENTS.indigo.btn}`}
                  >
                    Next →
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
