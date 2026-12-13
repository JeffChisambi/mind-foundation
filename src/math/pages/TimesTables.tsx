import { useMemo, useState } from 'react';
import DrillSession from '../components/DrillSession';
import { ACCENTS, Chip, Panel, PageHeader, PegChip, PegStrip, ProgressBar, Tabs } from '../components/ui';
import { MODE_INFO, makeFactQuestion, timesFact } from '../lib/facts';
import { pegsFor } from '../lib/major';
import { MASTERED, getProgram, pickWeighted, resetProgram } from '../lib/progress';
import { useMathLevels } from '../lib/levels';

const accent = ACCENTS.amber;
const KEY = 'times';

interface Level {
  id: number;
  name: string;
  desc: string;
  a: [number, number];
  b: [number, number];
}

const LEVELS: Level[] = [
  { id: 1, name: 'Single digits', desc: '1–9 × 1–9', a: [1, 9], b: [1, 9] },
  { id: 2, name: 'Teens × single digit', desc: '10–19 × 2–9', a: [10, 19], b: [2, 9] },
  { id: 3, name: '2-digit × single digit', desc: '10–99 × 2–9', a: [10, 99], b: [2, 9] },
  { id: 4, name: 'Teens × teens', desc: '10–19 × 10–19', a: [10, 19], b: [10, 19] },
  { id: 5, name: 'Up to 29 × 29', desc: '10–29 × 10–29', a: [10, 29], b: [10, 29] },
  { id: 6, name: 'Up to 49 × 49', desc: '10–49 × 10–49', a: [10, 49], b: [10, 49] },
  { id: 7, name: '2-digit × 2-digit', desc: '10–99 × 10–99', a: [10, 99], b: [10, 99] },
  { id: 8, name: 'The full table', desc: '1–100 × 1–100', a: [1, 100], b: [1, 100] },
];

const MODES = ['direct', 'wordToAnswer', 'answerToImage', 'imageToAnswer', 'reverse'];

function levelStats(level: Level, entries: Record<string, { s: number }>) {
  const seen = new Set<string>();
  let mastered = 0;
  for (let a = level.a[0]; a <= level.a[1]; a++) {
    for (let b = level.b[0]; b <= level.b[1]; b++) {
      const lo = Math.min(a, b);
      const hi = Math.max(a, b);
      const id = `t-${lo}x${hi}`;
      if (seen.has(id)) continue;
      seen.add(id);
      if ((entries[id]?.s ?? 0) >= MASTERED) mastered++;
    }
  }
  return { total: seen.size, mastered };
}

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, Number.isFinite(n) ? n : lo));

type Tab = 'path' | 'table' | 'drill';

export default function TimesTablesPage() {
  const [tab, setTab] = useState<Tab>('path');
  const [version, setVersion] = useState(0);
  const [running, setRunning] = useState(false);

  // table explorer
  const [base, setBase] = useState(7);
  const [upTo, setUpTo] = useState(20);
  const [cover, setCover] = useState(false);
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  // drill setup
  const [levelId, setLevelId] = useState<number | 'custom'>(1);
  const [custom, setCustom] = useState({ a0: 10, a1: 40, b0: 10, b1: 40 });
  const [selModes, setSelModes] = useState<string[]>(['direct', 'wordToAnswer']);
  const [length, setLength] = useState(20);

  const entries = useMemo(() => getProgram(KEY), [tab, running, version]);
  const stats = useMemo(() => LEVELS.map((l) => levelStats(l, entries)), [entries]);

  const ranges = useMemo(() => {
    if (levelId === 'custom') {
      const a0 = clamp(Math.min(custom.a0, custom.a1), 1, 100);
      const a1 = clamp(Math.max(custom.a0, custom.a1), 1, 100);
      const b0 = clamp(Math.min(custom.b0, custom.b1), 1, 100);
      const b1 = clamp(Math.max(custom.b0, custom.b1), 1, 100);
      return { a: [a0, a1] as [number, number], b: [b0, b1] as [number, number] };
    }
    const l = LEVELS[levelId - 1];
    return { a: l.a, b: l.b };
  }, [levelId, custom]);

  const toggleMode = (m: string) =>
    setSelModes((cur) => (cur.includes(m) ? (cur.length > 1 ? cur.filter((x) => x !== m) : cur) : [...cur, m]));

  const rnd = (lo: number, hi: number) => lo + Math.floor(Math.random() * (hi - lo + 1));

  const makeQuestion = (lastId?: string) => {
    const cur = getProgram(KEY);
    const cands = Array.from({ length: 8 }, () => {
      const a = rnd(ranges.a[0], ranges.a[1]);
      const b = rnd(ranges.b[0], ranges.b[1]);
      return Math.random() < 0.5 ? timesFact(a, b) : timesFact(b, a);
    });
    const fact = pickWeighted(cands, cur, lastId);
    const mode = selModes[Math.floor(Math.random() * selModes.length)];
    return makeFactQuestion(fact, mode);
  };

  const { completeLevel } = useMathLevels();
  if (running) {
    return (
      <DrillSession
        programKey={KEY}
        makeQuestion={makeQuestion}
        length={length}
        accent={accent}
        onExit={() => setRunning(false)}
        onPerfect={() => completeLevel('times')}
      />
    );
  }

  const study = (l: Level) => {
    setBase(l.a[0] === 1 ? 2 : l.a[0]);
    setUpTo(Math.min(100, Math.max(l.b[1], 10)));
    setRevealed({});
    setTab('table');
  };

  const rows = Array.from({ length: upTo }, (_, i) => timesFact(base, i + 1));

  return (
    <div>
      <PageHeader
        icon="✖️"
        accent={accent}
        title="Expanded Times Tables"
        subtitle="Start with the single-digit table, then climb through teens and 2-digit × 2-digit all the way to 100 × 100. Every number has a peg word; every product becomes a picture."
      />

      <div className="mb-5">
        <Tabs
          tabs={[
            { id: 'path', label: '🗺️ Learning path' },
            { id: 'table', label: '📖 Table explorer' },
            { id: 'drill', label: '⚡ Drills' },
          ]}
          value={tab}
          onChange={setTab}
          accent={accent}
        />
      </div>

      {tab === 'path' && (
        <div className="grid gap-4 md:grid-cols-2">
          {LEVELS.map((l, i) => {
            const st = stats[i];
            const prev = i > 0 ? stats[i - 1] : null;
            const unlocked = !prev || prev.mastered / prev.total >= 0.5 || st.mastered > 0;
            return (
              <Panel key={l.id} className={unlocked ? '' : 'opacity-60'}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-amber-300">Level {l.id}</div>
                    <h3 className="text-xl font-bold text-white mt-0.5">{l.name}</h3>
                    <div className="font-mono text-sm text-slate-400">{l.desc}</div>
                  </div>
                  <div className="text-3xl">{st.mastered === st.total ? '🏅' : unlocked ? '🔓' : '🔒'}</div>
                </div>
                <div className="mt-4">
                  <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <span>Mastered</span>
                    <span>{st.mastered} / {st.total.toLocaleString()}</span>
                  </div>
                  <ProgressBar value={st.mastered} max={st.total} accent={accent} />
                </div>
                <div className="mt-4 flex gap-2">
                  <button onClick={() => study(l)} className="rounded-lg bg-white/10 hover:bg-white/15 px-4 py-2 text-sm font-semibold text-white">
                    Study
                  </button>
                  <button
                    onClick={() => {
                      setLevelId(l.id);
                      setTab('drill');
                    }}
                    className={`rounded-lg px-4 py-2 text-sm font-bold ${accent.btn}`}
                  >
                    Drill this level
                  </button>
                </div>
              </Panel>
            );
          })}
          <Panel className="md:col-span-2 text-sm text-slate-300 leading-relaxed">
            <b className="text-white">How it works.</b> A product like <b>47 × 83</b> = 3,901 is encoded as: <i>rock</i> (47) × <i>foam</i> (83) → <i>39 + 01</i> →
            <b> map</b> + <b>seed</b>. Picture a <b>rock</b> crushing <b>foam</b> and turning into a <b>map</b> with a <b>seed</b> on it. Products with 5 digits
            use three pictures (the last one is a single-digit peg). Facts are commutative, so 47 × 83 and 83 × 47 count as one.
          </Panel>
        </div>
      )}

      {tab === 'table' && (
        <div>
          <Panel className="mb-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <button onClick={() => setBase((b) => clamp(b - 1, 1, 100))} className="h-10 w-10 rounded-lg bg-white/10 hover:bg-white/20 text-xl text-white">‹</button>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={base}
                  onChange={(e) => setBase(clamp(parseInt(e.target.value, 10), 1, 100))}
                  className="w-20 rounded-lg bg-slate-950 border border-white/15 px-3 py-2 text-center text-2xl font-bold text-white outline-none focus:border-amber-400"
                />
                <button onClick={() => setBase((b) => clamp(b + 1, 1, 100))} className="h-10 w-10 rounded-lg bg-white/10 hover:bg-white/20 text-xl text-white">›</button>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <span className="text-sm">Table of</span>
                <PegChip digits={String(base)} size="md" />
              </div>
              <input
                type="range"
                min={1}
                max={100}
                value={base}
                onChange={(e) => setBase(Number(e.target.value))}
                className="flex-1 min-w-40 accent-amber-400"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs uppercase tracking-wider text-slate-400 mr-1">Multiply up to</span>
              {[10, 20, 50, 100].map((n) => (
                <Chip key={n} on={upTo === n} onClick={() => setUpTo(n)} accent={accent} small>× {n}</Chip>
              ))}
              <label className="ml-auto flex items-center gap-2 text-sm text-slate-300 cursor-pointer select-none">
                <input type="checkbox" checked={cover} onChange={(e) => { setCover(e.target.checked); setRevealed({}); }} className="h-4 w-4 accent-amber-400" />
                Cover answers
              </label>
            </div>
          </Panel>

          <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
            {rows.map((f, i) => {
              const b = i + 1;
              const hidden = cover && !revealed[b];
              const s = entries[f.id]?.s ?? 0;
              return (
                <div
                  key={b}
                  onClick={() => cover && setRevealed((r) => ({ ...r, [b]: !r[b] }))}
                  className={`flex items-center gap-3 rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 ${cover ? 'cursor-pointer hover:border-white/30' : ''}`}
                >
                  <span className={`h-2 w-2 rounded-full shrink-0 ${s >= MASTERED ? 'bg-emerald-400' : s > 0 ? 'bg-amber-400' : 'bg-slate-600'}`} />
                  <div className="w-28 shrink-0">
                    <div className="font-bold text-white whitespace-nowrap">{base} × {b}</div>
                    <div className="text-[11px] text-slate-500"><PegWords n={base} /> × <PegWords n={b} /></div>
                  </div>
                  {hidden ? (
                    <span className="text-sm text-slate-500">tap to reveal</span>
                  ) : (
                    <div className="min-w-0 flex-1">
                      <div className="text-xl font-black text-amber-200 tabular-nums">{f.answerText}</div>
                      <PegStrip digits={f.answerDigits} size="sm" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'drill' && (
        <Panel className="max-w-3xl">
          <h2 className="text-xl font-bold text-white mb-1">Drill setup</h2>
          <p className="text-sm text-slate-400 mb-5">Choose a level (or a custom range). Weak facts are asked more often.</p>

          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Level</h3>
          <div className="flex flex-wrap gap-2 mb-3">
            {LEVELS.map((l) => (
              <Chip key={l.id} on={levelId === l.id} onClick={() => setLevelId(l.id)} accent={accent} small>
                {l.id}. {l.desc}
              </Chip>
            ))}
            <Chip on={levelId === 'custom'} onClick={() => setLevelId('custom')} accent={accent} small>Custom range</Chip>
          </div>
          {levelId === 'custom' && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3">
              {(
                [
                  ['a0', 'First factor from'],
                  ['a1', 'First factor to'],
                  ['b0', 'Second factor from'],
                  ['b1', 'Second factor to'],
                ] as const
              ).map(([k, label]) => (
                <label key={k} className="text-xs text-slate-400">
                  {label}
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={custom[k]}
                    onChange={(e) => setCustom((c) => ({ ...c, [k]: clamp(parseInt(e.target.value, 10), 1, 100) }))}
                    className="mt-1 w-full rounded-lg bg-slate-950 border border-white/15 px-3 py-2 text-white text-base outline-none focus:border-amber-400"
                  />
                </label>
              ))}
            </div>
          )}
          <p className="text-sm text-amber-200/80 mb-5">
            Asking: {ranges.a[0]}–{ranges.a[1]} × {ranges.b[0]}–{ranges.b[1]}
          </p>

          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Drill types</h3>
          <div className="grid gap-2 sm:grid-cols-2 mb-5">
            {MODES.map((m) => (
              <button
                key={m}
                onClick={() => toggleMode(m)}
                className={`text-left rounded-xl border p-3 transition ${selModes.includes(m) ? accent.chipOn : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'}`}
              >
                <div className="font-semibold text-sm">{selModes.includes(m) ? '☑' : '☐'} {MODE_INFO[m].label}</div>
                <div className="text-xs opacity-70 mt-0.5">{MODE_INFO[m].desc}</div>
              </button>
            ))}
          </div>

          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Session length</h3>
          <div className="flex flex-wrap gap-2 mb-6">
            {[10, 25, 50, 0].map((n) => (
              <Chip key={n} on={length === n} onClick={() => setLength(n)} accent={accent}>{n === 0 ? 'Endless' : `${n} questions`}</Chip>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => setRunning(true)} className={`rounded-xl px-8 py-3 text-lg font-bold ${accent.btn}`}>Start drill ▶</button>
            <button
              onClick={() => {
                if (confirm('Reset your progress for the times tables?')) {
                  resetProgram(KEY);
                  setVersion((v) => v + 1);
                }
              }}
              className="text-sm text-slate-400 hover:text-rose-300 ml-auto"
            >
              Reset progress
            </button>
          </div>
        </Panel>
      )}
    </div>
  );
}

function PegWords({ n }: { n: number }) {
  return <>{pegsFor(String(n)).map((p) => p.word).join('·')}</>;
}
