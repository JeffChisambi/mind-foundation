import { useMemo, useState, type ReactNode } from 'react';
import { MODE_INFO, makeFactQuestion, type Fact } from '../lib/facts';
import { MASTERED, getProgram, pickWeighted, resetProgram } from '../lib/progress';
import DrillSession from './DrillSession';
import { ACCENTS, Chip, Panel, PartsView, PegStrip, ProgressBar, Tabs, type AccentKey } from './ui';

export interface FilterDef {
  id: string;
  label: string;
}

interface Props {
  programKey: string;
  accent: AccentKey;
  facts: Fact[];
  filters: FilterDef[]; // matched against fact.group ('all' is added automatically)
  modes: string[];
  intro?: ReactNode;
  cardLabel?: string;
  onPerfect?: () => void;
}

export function FactCard({ fact, cover, strength }: { fact: Fact; cover: boolean; strength: number }) {
  const [shown, setShown] = useState(false);
  const hidden = cover && !shown;
  return (
    <div
      onClick={() => cover && setShown((s) => !s)}
      className={`relative rounded-2xl border border-white/10 bg-slate-900/70 p-4 ${cover ? 'cursor-pointer hover:border-white/30' : ''}`}
    >
      <div className="flex items-start justify-between">
        <div className="text-2xl font-extrabold text-white">{fact.label}</div>
        <span
          title={strength >= MASTERED ? 'Mastered' : strength > 0 ? 'Learning' : 'New'}
          className={`h-2.5 w-2.5 rounded-full mt-2 ${strength >= MASTERED ? 'bg-emerald-400' : strength > 0 ? 'bg-amber-400' : 'bg-slate-600'}`}
        />
      </div>
      <div className="mt-2 scale-90 origin-left">
        <PartsView parts={fact.wordParts} size="sm" />
      </div>
      <div className="mt-3 border-t border-white/10 pt-3">
        {hidden ? (
          <div className="py-4 text-center text-sm text-slate-500">Tap to reveal</div>
        ) : (
          <>
            <div className="text-3xl font-black text-white tabular-nums tracking-tight break-all">{fact.answerText}</div>
            <div className="mt-2">
              <PegStrip digits={fact.answerDigits} size="sm" />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function FactProgram({ programKey, accent: accentKey, facts, filters, modes, intro, onPerfect }: Props) {
  const accent = ACCENTS[accentKey];
  const [tab, setTab] = useState<'learn' | 'drill'>('learn');
  const [filter, setFilter] = useState(filters[0]?.id ?? 'all');
  const [cover, setCover] = useState(false);

  // drill setup
  const [selModes, setSelModes] = useState<string[]>(modes.slice(0, 2));
  const [drillFilter, setDrillFilter] = useState('all');
  const [length, setLength] = useState(20);
  const [running, setRunning] = useState(false);
  const [version, setVersion] = useState(0);

  const entries = useMemo(() => getProgram(programKey), [programKey, tab, running, version]);
  const mastered = facts.filter((f) => (entries[f.id]?.s ?? 0) >= MASTERED).length;

  const shown = filter === 'all' ? facts : facts.filter((f) => f.group === filter);
  const drillPool = drillFilter === 'all' ? facts : facts.filter((f) => f.group === drillFilter);

  const toggleMode = (m: string) =>
    setSelModes((cur) => (cur.includes(m) ? (cur.length > 1 ? cur.filter((x) => x !== m) : cur) : [...cur, m]));

  const makeQuestion = (lastId?: string) => {
    const cur = getProgram(programKey);
    const fact = pickWeighted(drillPool, cur, lastId);
    const mode = selModes[Math.floor(Math.random() * selModes.length)];
    return makeFactQuestion(fact, mode);
  };

  if (running) {
    return (
      <DrillSession
        programKey={programKey}
        makeQuestion={makeQuestion}
        length={length}
        accent={accent}
        onExit={() => setRunning(false)}
        onPerfect={onPerfect}
      />
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <Tabs
          tabs={[{ id: 'learn', label: '📖 Learn' }, { id: 'drill', label: '⚡ Drills' }]}
          value={tab}
          onChange={setTab}
          accent={accent}
        />
        <div className="w-56">
          <div className="flex justify-between text-xs text-slate-400 mb-1">
            <span>Mastered</span>
            <span>{mastered} / {facts.length}</span>
          </div>
          <ProgressBar value={mastered} max={facts.length} accent={accent} />
        </div>
      </div>

      {tab === 'learn' ? (
        <div>
          {intro && <Panel className="mb-5 text-slate-300 text-sm leading-relaxed">{intro}</Panel>}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {filters.length > 1 && (
              <>
                {filters.map((f) => (
                  <Chip key={f.id} on={filter === f.id} onClick={() => setFilter(f.id)} accent={accent} small>
                    {f.label}
                  </Chip>
                ))}
                <Chip on={filter === 'all'} onClick={() => setFilter('all')} accent={accent} small>All</Chip>
              </>
            )}
            <label className="ml-auto flex items-center gap-2 text-sm text-slate-300 cursor-pointer select-none">
              <input type="checkbox" checked={cover} onChange={(e) => setCover(e.target.checked)} className="h-4 w-4 accent-slate-400" />
              Cover answers (self-test)
            </label>
          </div>
          <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {shown.map((f) => (
              <FactCard key={f.id + String(cover)} fact={f} cover={cover} strength={entries[f.id]?.s ?? 0} />
            ))}
          </div>
        </div>
      ) : (
        <Panel className="max-w-3xl">
          <h2 className="text-xl font-bold text-white mb-1">Drill setup</h2>
          <p className="text-sm text-slate-400 mb-5">Weak facts come up more often. Pick one or more drill types — they are mixed randomly.</p>

          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Drill types</h3>
          <div className="grid gap-2 sm:grid-cols-2 mb-5">
            {modes.map((m) => (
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

          {filters.length > 1 && (
            <>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Range</h3>
              <div className="flex flex-wrap gap-2 mb-5">
                <Chip on={drillFilter === 'all'} onClick={() => setDrillFilter('all')} accent={accent} small>All</Chip>
                {filters.map((f) => (
                  <Chip key={f.id} on={drillFilter === f.id} onClick={() => setDrillFilter(f.id)} accent={accent} small>
                    {f.label}
                  </Chip>
                ))}
              </div>
            </>
          )}

          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Session length</h3>
          <div className="flex flex-wrap gap-2 mb-6">
            {[10, 25, 50, 0].map((n) => (
              <Chip key={n} on={length === n} onClick={() => setLength(n)} accent={accent}>
                {n === 0 ? 'Endless' : `${n} questions`}
              </Chip>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button onClick={() => setRunning(true)} className={`rounded-xl px-8 py-3 text-lg font-bold ${accent.btn}`}>
              Start drill ▶
            </button>
            <button
              onClick={() => {
                if (confirm('Reset your progress for this program?')) {
                  resetProgram(programKey);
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
