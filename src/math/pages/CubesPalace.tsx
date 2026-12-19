import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { ACCENTS, PageHeader, PegStrip, ProgressBar, Tabs } from '../components/ui';
import {
  CUBE_STOPS,
  CUBE_WINGS,
  cubeGap,
  stopByN,
  stopsInWing,
  type CubeStop,
} from '../data/cubesPalace';

const STORAGE_KEY = 'cubesPalace.v1';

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

/** The literal cube: n layers of an n × n plane, stacked with depth. */
function CubeStack({ n, color }: { n: number; color: string }) {
  const px = 140;
  const plane = (d: number, opacity: number, z: number) => (
    <div
      key={z}
      aria-hidden
      style={{
        position: 'absolute',
        left: d,
        top: d,
        width: px,
        height: px,
        opacity,
        color,
        backgroundImage: 'radial-gradient(currentColor 32%, transparent 36%)',
        backgroundSize: `${100 / n}% ${100 / n}%`,
        backgroundColor: 'rgba(255,255,255,0.04)',
        border: `1px solid ${color}55`,
        borderRadius: 10,
        zIndex: z,
      }}
    />
  );
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        role="img"
        aria-label={`${n} by ${n} by ${n} cube stack`}
        className="relative"
        style={{ width: px + 20, height: px + 20 }}
      >
        {plane(20, 0.3, 1)}
        {plane(10, 0.55, 2)}
        {plane(0, 1, 3)}
      </div>
      <div className="font-mono text-[11px] font-bold" style={{ color }}>
        {n} × {n} × {n} = {(n * n * n).toLocaleString('en-US')} blocks
      </div>
    </div>
  );
}

/** Prev locus ← current locus → next locus, with door notes at wing boundaries. */
function PathRibbon({ n, hide, onGo }: { n: number; hide: boolean; onGo: (n: number) => void }) {
  const stop = stopByN(n);
  const wing = CUBE_WINGS[stop.wingId];
  const prev = n > 1 ? stopByN(n - 1) : null;
  const next = n < 100 ? stopByN(n + 1) : null;
  const gap = cubeGap(n);

  const cell = (s: CubeStop, role: 'prev' | 'you' | 'next') => {
    const w = CUBE_WINGS[s.wingId];
    const you = role === 'you';
    const cls = `rounded-xl px-2.5 py-2 border text-left transition min-w-0 ${
      you ? 'cursor-default' : 'hover:border-cyan-400/60 hover:bg-white/5'
    }`;
    const style = {
      background: you ? `${wing.color}26` : 'rgba(15,23,42,0.72)',
      borderColor: you ? wing.color : 'rgba(255,255,255,0.12)',
      boxShadow: you ? `0 0 18px -6px ${wing.color}` : 'none',
    };
    const inner = (
      <>
        <div className="flex items-center justify-between gap-1 text-[10px] font-bold uppercase tracking-wider">
          <span style={{ color: you ? wing.color : '#64748b' }}>
            {role === 'prev' ? '← prev' : role === 'next' ? 'next →' : 'you are here'}
          </span>
          <span>{w.emoji}</span>
        </div>
        <div className="mt-0.5 truncate text-[13px] font-semibold text-white">{s.locus}</div>
        <Hidable hide={you && hide} className="font-mono text-[11px] text-slate-300">
          {s.n}³ = {s.cube.toLocaleString('en-US')}
        </Hidable>
      </>
    );
    if (you) {
      return (
        <div key={role} className={cls} style={style}>
          {inner}
        </div>
      );
    }
    return (
      <button key={role} type="button" onClick={() => onGo(s.n)} className={cls} style={style}>
        {inner}
      </button>
    );
  };

  const boundaryDoors: string[] = [];
  if (prev && stop.posInWing === 0) {
    boundaryDoors.push(`🚪 ${CUBE_WINGS[prev.wingId].name} — ${prev.locus}  →  ${wing.name} — ${stop.locus}`);
  }
  if (next && next.posInWing === 0) {
    boundaryDoors.push(`🚪 ${wing.name} — ${stop.locus}  →  ${CUBE_WINGS[next.wingId].name} — ${next.locus}`);
  }

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-3 gap-2">
        {prev ? (
          cell(prev, 'prev')
        ) : (
          <div className="rounded-xl border border-dashed border-white/15 bg-black/20 px-2.5 py-2">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">← start</div>
            <div className="mt-0.5 text-[13px] font-semibold text-slate-300">Block Gate</div>
            <div className="font-mono text-[11px] text-slate-500">the descent begins</div>
          </div>
        )}
        {cell(stop, 'you')}
        {next ? (
          cell(next, 'next')
        ) : (
          <div className="rounded-xl border border-dashed border-white/15 bg-black/20 px-2.5 py-2">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">end →</div>
            <div className="mt-0.5 text-[13px] font-semibold text-slate-300">Heart of Earth</div>
            <div className="font-mono text-[11px] text-slate-500">100³ = 1,000,000</div>
          </div>
        )}
      </div>
      {boundaryDoors.length > 0 && (
        <div className="space-y-1">
          {boundaryDoors.map((d) => (
            <div key={d} className="rounded-lg bg-black/30 border border-white/10 px-3 py-1.5 text-[12px] text-slate-400">
              {d}
            </div>
          ))}
        </div>
      )}
      {prev && (
        <Hidable
          hide={hide}
          className="rounded-lg border border-cyan-400/20 bg-cyan-500/10 px-3 py-1.5 text-[12.5px] text-cyan-200"
        >
          <span className="font-bold">Step bridge:</span> {prev.cube.toLocaleString('en-US')} + {gap} ={' '}
          <span className="font-mono font-bold">{stop.cube.toLocaleString('en-US')}</span>
          <span className="text-cyan-300/70"> — every stop adds 3n² − 3n + 1 ({gap}).</span>
        </Hidable>
      )}
      {!prev && (
        <div className="rounded-lg border border-cyan-400/20 bg-cyan-500/10 px-3 py-1.5 text-[12.5px] text-cyan-200">
          <span className="font-bold">Step bridge:</span> the very first cube — 1 × 1 × 1 = 1. From here, each stop adds
          3n² − 3n + 1: 7, 19, 37, 61, 91 …
        </div>
      )}
    </div>
  );
}

export default function CubesPalacePage() {
  const [tab, setTab] = useState<'map' | 'walk' | 'drill'>('map');
  const [activeN, setActiveN] = useState(1);
  const [installed, setInstalled] = useState<number[]>(loadInstalled);
  const [recall, setRecall] = useState(false);

  // Drill state
  const [drillWing, setDrillWing] = useState<number | 'all'>('all');
  const [drillMode, setDrillMode] = useState<'n2cube' | 'cube2n' | 'locus2cube'>('n2cube');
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

  const goToStop = (n: number, nextTab: 'walk' | 'drill' = 'walk') => {
    setActiveN(n);
    setRecall(false);
    setTab(nextTab);
  };

  const stop = stopByN(activeN);
  const wing = CUBE_WINGS[stop.wingId];
  const wingStops = stopsInWing(wing.id);
  const wingDone = wingStops.every((s) => installed.includes(s.n));
  const wingCount = wingStops.filter((s) => installed.includes(s.n)).length;
  const wingsComplete = CUBE_WINGS.filter((w) => stopsInWing(w.id).every((s) => installed.includes(s.n))).length;
  const nextUninstalled = CUBE_STOPS.find((s) => !installed.includes(s.n))?.n ?? 1;
  const prevStop = activeN > 1 ? stopByN(activeN - 1) : null;
  const nextStop = activeN < 100 ? stopByN(activeN + 1) : null;

  const startDrill = () => {
    const pool = (drillWing === 'all' ? CUBE_STOPS : stopsInWing(drillWing)).map((s) => s.n);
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drillRunning, currentDrillN, currentDrillStop]);

  const drillWings: (number | 'all')[] = ['all', ...CUBE_WINGS.map((w) => w.id)];

  return (
    <div>
      <PageHeader
        icon="🧊"
        accent={ACCENTS.cyan}
        title="The Cubes Palace (1³–100³)"
        subtitle="One unbroken descent from the Block Gate to the Heart of Earth — ten wings, ten permanent loci each, every cube stored as Base number → peg image → scene → cube pegs → n³."
      />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Tabs
          tabs={[
            { id: 'map', label: '🗺️ Palace Route' },
            { id: 'walk', label: '🚶 Walk Wing' },
            { id: 'drill', label: '🧠 Palace Drills' },
          ]}
          value={tab}
          onChange={setTab}
          accent={ACCENTS.cyan}
        />
        <div className="text-xs font-semibold text-slate-400">
          Installed: <span className="text-cyan-300 font-bold">{installed.length} / 100</span>
          <span className="mx-2 text-slate-600">·</span>
          Wings complete: <span className="text-cyan-300 font-bold">{wingsComplete} / 10</span>
        </div>
      </div>

      {tab === 'map' && (
        <div className="space-y-6">
          {/* Hero stats + actions */}
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-600/25 via-slate-900 to-slate-800 p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-4 justify-between">
              <div className="flex flex-wrap gap-6 text-center">
                {[
                  ['100', 'cubes'],
                  ['10', 'wings'],
                  [String(installed.length), 'installed'],
                  [String(wingsComplete), 'wings done'],
                ].map(([v, l]) => (
                  <div key={l}>
                    <div className="font-mono text-2xl font-black text-cyan-300">{v}</div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{l}</div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => goToStop(nextUninstalled)}
                  className={`rounded-xl px-5 py-3 font-bold ${ACCENTS.cyan.btn}`}
                >
                  {installed.length === 0 ? '🚪 Begin the descent (1³)' : `▶ Continue at ${nextUninstalled}³`}
                </button>
                <button
                  type="button"
                  onClick={() => setTab('drill')}
                  className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white hover:bg-white/10"
                >
                  🧠 Recall drills
                </button>
              </div>
            </div>
          </div>

          {/* Route */}
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-cyan-400/40" />
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-slate-400">
              The descent · Block Gate → Heart of Earth
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-cyan-400/40" />
          </div>

          <div>
            {CUBE_WINGS.map((w) => {
              const stops = stopsInWing(w.id);
              const count = stops.filter((s) => installed.includes(s.n)).length;
              const done = count === 10;
              return (
                <div key={w.id}>
                  <div
                    className="rounded-2xl border overflow-hidden mb-1"
                    style={{ borderColor: `${w.color}55`, background: 'rgba(15,23,42,0.72)' }}
                  >
                    <button
                      type="button"
                      onClick={() => goToStop(w.id * 10 + 1)}
                      className="w-full flex flex-wrap items-center gap-3 px-4 py-3 text-left transition hover:bg-white/5"
                      style={{ background: `linear-gradient(90deg, ${w.color}22, transparent 60%)` }}
                    >
                      <span className="text-2xl">{w.emoji}</span>
                      <span className="min-w-0">
                        <span className="block font-bold text-white leading-tight">{w.name}</span>
                        <span className="block text-[11px] font-mono font-bold" style={{ color: w.color }}>
                          {w.rangeLabel} · {w.theme}
                        </span>
                      </span>
                      <span className="ml-auto flex items-center gap-2">
                        <span className="text-[11px] font-bold font-mono" style={{ color: w.color }}>
                          {count}/10
                        </span>
                        {done && <span>✅</span>}
                        <span className="text-xs text-slate-500">descend →</span>
                      </span>
                    </button>
                    <ol className="flex flex-wrap items-center gap-1.5 px-4 pb-3">
                      {stops.map((s, i) => {
                        const isDone = installed.includes(s.n);
                        const active = s.n === activeN;
                        return (
                          <li key={s.n} className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => goToStop(s.n)}
                              title={`${s.locus} — ${s.n}³ = ${s.cube.toLocaleString('en-US')}`}
                              className="rounded-lg px-2 py-1.5 border text-left transition hover:-translate-y-0.5"
                              style={{
                                background: active ? `${w.color}33` : isDone ? `${w.color}18` : 'rgba(0,0,0,0.3)',
                                borderColor: active ? w.color : isDone ? `${w.color}66` : 'rgba(255,255,255,0.1)',
                              }}
                            >
                              <div className="font-mono text-[10px] font-bold" style={{ color: w.color }}>
                                {s.n}³
                              </div>
                              <div className="text-[13px] font-bold text-white leading-none">
                                {s.cube.toLocaleString('en-US')}
                                {isDone && <span className="ml-1 text-[10px]">✅</span>}
                              </div>
                            </button>
                            {i < 9 && <span className="text-[11px] text-slate-600">→</span>}
                          </li>
                        );
                      })}
                    </ol>
                    <div className="px-4 pb-3">
                      <ProgressBar value={count} max={10} accent={ACCENTS.cyan} />
                    </div>
                  </div>
                  {w.id < 9 && (
                    <div className="flex items-center gap-2 py-1.5 pl-5 text-[12.5px] text-slate-400">
                      <span className="text-base">🚪</span>
                      <span>{CUBE_WINGS[w.id + 1].entrance}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* How it works */}
          <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
            <h2 className="text-lg font-bold text-white mb-3">How the Cubes Palace works</h2>
            <div className="grid sm:grid-cols-5 gap-3 text-sm">
              {[
                ['NUMBER', 'The base n (1–100) whose cube you are locking in.'],
                ['BASE PEG', 'The Major System picture for n — tin, moon, cash…'],
                ['SCENE', 'A vivid event at the locus, walked into from the stop before.'],
                ['CUBE PEGS', 'The peg pictures for n³, colliding with the base image.'],
                ['ANSWER', 'The cube itself — revealed last, hidden until you recall.'],
              ].map(([t, d], i) => (
                <div key={t} className="rounded-xl bg-black/30 border border-cyan-400/15 p-3">
                  <div className="font-mono text-cyan-300 text-xs font-bold tracking-wider">
                    {i + 1}. {t}
                  </div>
                  <p className="text-slate-400 mt-1 text-[13px]">{d}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[13px] text-slate-400">
              <span className="text-cyan-300 font-bold">Remember the chain:</span> each cube is the previous cube plus
              3n² − 3n + 1 — the differences 7, 19, 37, 61, 91, 127 … — and every cube is n square layers stacked n deep.
              So walking the descent also walks you through the growing gaps: 125 → +61 → 216 → +91 → 343.
            </p>
          </div>
        </div>
      )}

      {tab === 'walk' && (
        <div className="space-y-6">
          {/* Wing banner */}
          <div
            className="rounded-2xl p-5 sm:p-6 relative overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${wing.color}26, ${wing.color2}70 70%, #0f172a)`,
              border: `1px solid ${wing.color}55`,
            }}
          >
            <div className="absolute -right-4 -top-8 text-[8rem] opacity-[0.10] select-none">{wing.emoji}</div>
            <div className="flex flex-wrap items-start justify-between gap-3 relative">
              <div className="min-w-0">
                <div className="text-xs font-bold uppercase tracking-wider" style={{ color: wing.color }}>
                  Wing {wing.id + 1} of 10 · {wing.rangeLabel} · stop {stop.posInWing + 1} of 10
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                  {wing.emoji} {wing.name}
                </h2>
                <p className="text-sm text-slate-300 mt-1 max-w-3xl">{wing.blurb}</p>
                <p className="text-xs text-slate-400 mt-2">
                  <span className="font-bold" style={{ color: wing.color }}>Door in:</span> {wing.entrance}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setWingInstalled(wing.id, !wingDone)}
                  className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/10"
                >
                  {wingDone ? '↺ Unmark wing' : '🧊 Mark wing installed'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrillWing(wing.id);
                    setTab('drill');
                  }}
                  className={`rounded-xl px-4 py-2 text-xs font-bold ${ACCENTS.cyan.btn}`}
                >
                  🧠 Drill this wing
                </button>
              </div>
            </div>
            <div className="mt-4 relative max-w-md">
              <ProgressBar value={wingCount} max={10} accent={ACCENTS.cyan} />
            </div>
          </div>

          {/* Stop chips */}
          <ol className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {wingStops.map((s, i) => {
              const active = s.n === activeN;
              const isDone = installed.includes(s.n);
              return (
                <li key={s.n}>
                  <button
                    type="button"
                    onClick={() => goToStop(s.n)}
                    className="w-full text-left rounded-xl p-3 border transition h-full"
                    style={{
                      background: active ? `${wing.color}28` : 'rgba(15,23,42,0.7)',
                      borderColor: active ? wing.color : 'rgba(255,255,255,0.1)',
                      boxShadow: active ? `0 0 20px -6px ${wing.color}` : 'none',
                    }}
                  >
                    <div className="flex items-center justify-between text-[10px] font-bold uppercase">
                      <span style={{ color: wing.color }}>Stop {i + 1}</span>
                      <span>{isDone ? '✅' : ''}</span>
                    </div>
                    <div className="text-xs font-semibold text-white mt-1 truncate">{s.locus}</div>
                    <div className="text-xs font-mono text-slate-300 mt-1">
                      {s.n}³ = {s.cube.toLocaleString('en-US')}
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Path ribbon */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              Your path · ← previous · you → next
            </div>
            <PathRibbon n={activeN} hide={recall} onGo={(n) => goToStop(n)} />
          </div>

          {/* Stop card */}
          <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider" style={{ color: wing.color }}>
                  {wing.emoji} {wing.name} · {stop.locus}
                </div>
                <div className="text-4xl font-extrabold text-white mt-1">
                  {stop.n}³ ={' '}
                  <Hidable hide={recall} className="inline-block">
                    <span className="text-cyan-300">{stop.cube.toLocaleString('en-US')}</span>
                  </Hidable>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setRecall((r) => !r)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                    recall
                      ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100'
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

            <div className="grid lg:grid-cols-2 gap-4 mb-4">
              {/* Story */}
              <div className="rounded-xl bg-black/35 border border-cyan-400/25 p-4">
                <div className="text-xs font-bold uppercase tracking-wider text-cyan-300 mb-2">
                  🚶 The descent &amp; the scene
                </div>
                <Hidable hide={recall}>
                  <p className="text-[15px] text-slate-100 leading-relaxed">{stop.scene}</p>
                </Hidable>
                <div className="mt-3 space-y-2">
                  <div className="rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-[13px] text-slate-200">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mr-2">🔥 Action</span>
                    {stop.action}
                  </div>
                  <div className="rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-[13px] text-slate-200">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mr-2">💭 Emotion</span>
                    {stop.emotion}
                  </div>
                </div>
              </div>

              {/* Right column: cube stack + pegs */}
              <div className="space-y-4">
                <div className="rounded-xl bg-black/30 border border-white/10 p-4 flex flex-wrap items-center gap-5">
                  <CubeStack n={stop.n} color={wing.color} />
                  <div className="flex-1 min-w-[180px] space-y-3">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                        Base number ({stop.n})
                      </div>
                      <PegStrip digits={String(stop.n)} size="md" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                        Cube ({stop.cube.toLocaleString('en-US')})
                      </div>
                      <Hidable hide={recall}>
                        <PegStrip digits={String(stop.cube)} size="md" />
                      </Hidable>
                    </div>
                  </div>
                </div>
                <div className="rounded-xl bg-black/35 border border-amber-400/20 p-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300 mb-1">
                    💡 Math hook
                  </div>
                  <Hidable hide={recall}>
                    <p className="text-[13.5px] text-slate-200 leading-relaxed">{stop.hook}</p>
                  </Hidable>
                </div>
              </div>
            </div>

            {/* Memory chain */}
            <div className="rounded-xl bg-black/30 border border-white/10 p-4">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                🔗 Memory chain — say it in order to recall
              </div>
              <Hidable hide={recall}>
                <ol className="flex flex-wrap gap-2">
                  {stop.chain.map((beat, i) => (
                    <li
                      key={i}
                      className="rounded-lg border border-cyan-400/25 bg-cyan-500/10 px-3 py-1.5 text-[13px] text-cyan-100"
                    >
                      <span className="font-mono text-[11px] font-bold text-cyan-300 mr-1.5">{i + 1}</span>
                      {beat}
                    </li>
                  ))}
                </ol>
              </Hidable>
            </div>

            {/* Prev / next */}
            <div className="mt-5 flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={activeN <= 1}
                onClick={() => goToStop(activeN - 1)}
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-40 hover:bg-white/10 text-left"
              >
                ←{' '}
                {prevStop ? (
                  <>
                    <span className="block text-[11px] text-slate-400 font-normal">{prevStop.locus}</span>
                    {prevStop.n}³ = {prevStop.cube.toLocaleString('en-US')}
                  </>
                ) : (
                  'Palace entrance'
                )}
              </button>
              <div className="text-[11px] font-mono text-slate-500 hidden sm:block">← → keys walk the wing</div>
              <button
                type="button"
                disabled={activeN >= 100}
                onClick={() => goToStop(activeN + 1)}
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-40 hover:bg-white/10 text-right"
              >
                {nextStop ? (
                  <>
                    <span className="block text-[11px] text-slate-400 font-normal">{nextStop.locus}</span>
                    {nextStop.n}³ = {nextStop.cube.toLocaleString('en-US')} →
                  </>
                ) : (
                  'Heart of Earth — finish!'
                )}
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
                  Descend in your head: locus → scene → cube. Ten questions per run.
                </p>
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Drill Mode</div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'n2cube', label: 'n → n³' },
                    { id: 'cube2n', label: 'n³ → n' },
                    { id: 'locus2cube', label: 'Locus → n³' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setDrillMode(m.id as 'n2cube' | 'cube2n' | 'locus2cube')}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition ${
                        drillMode === m.id
                          ? 'bg-cyan-500/20 border-cyan-400 text-cyan-100'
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
                  {drillWings.map((scope) => (
                    <button
                      key={String(scope)}
                      type="button"
                      onClick={() => setDrillWing(scope)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold border ${
                        drillWing === scope
                          ? 'bg-cyan-500/20 border-cyan-400 text-cyan-100'
                          : 'bg-white/5 border-white/10 text-slate-300'
                      }`}
                    >
                      {scope === 'all' ? 'All 100' : `${CUBE_WINGS[scope].emoji} ${CUBE_WINGS[scope].rangeLabel}`}
                    </button>
                  ))}
                </div>
              </div>
              <button type="button" onClick={startDrill} className={`rounded-xl px-6 py-3 font-bold ${ACCENTS.cyan.btn}`}>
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
                <button type="button" onClick={startDrill} className={`rounded-xl px-5 py-2.5 font-bold ${ACCENTS.cyan.btn}`}>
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
                <div className="text-xs uppercase tracking-wider text-cyan-300 font-bold mb-1">
                  {CUBE_WINGS[currentDrillStop.wingId].emoji} {CUBE_WINGS[currentDrillStop.wingId].name} ·{' '}
                  {currentDrillStop.locus}
                </div>
                <div className="text-3xl font-extrabold text-white">
                  {drillMode === 'n2cube' && `${currentDrillStop.n}³ = ?`}
                  {drillMode === 'cube2n' && `∛${currentDrillStop.cube.toLocaleString('en-US')} = ?`}
                  {drillMode === 'locus2cube' && `${currentDrillStop.locus}`}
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
                          : 'bg-white/5 border-white/10 text-white hover:border-cyan-400/50'
                      }`}
                    >
                      {drillMode === 'cube2n'
                        ? `${opt.n} (${opt.basePegs.map((p) => `${p.emoji} ${p.word}`).join(' + ')})`
                        : `${opt.cube.toLocaleString('en-US')} (${opt.cubePegs
                            .map((p) => `${p.emoji} ${p.word}`)
                            .join(' + ')})`}
                    </button>
                  );
                })}
              </div>
              {drillChoice !== null && (
                <div className="mt-5 rounded-xl bg-black/35 border border-white/10 p-4 space-y-3">
                  <div className="text-[13px] text-slate-300 leading-relaxed">{currentDrillStop.scene}</div>
                  <ol className="flex flex-wrap gap-1.5">
                    {currentDrillStop.chain.map((beat, i) => (
                      <li
                        key={i}
                        className="rounded-md border border-cyan-400/25 bg-cyan-500/10 px-2 py-1 text-[12px] text-cyan-100"
                      >
                        <span className="font-mono text-[10px] font-bold text-cyan-300 mr-1">{i + 1}</span>
                        {beat}
                      </li>
                    ))}
                  </ol>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[12.5px] text-amber-200/90">💡 {currentDrillStop.hook}</span>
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
                      className={`shrink-0 rounded-xl px-4 py-2 text-xs font-bold ${ACCENTS.cyan.btn}`}
                    >
                      Next →
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
