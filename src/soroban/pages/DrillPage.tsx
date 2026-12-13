import { useState } from 'react';
import type { DrillConfig, Op, DrillMode } from '../lib/types';
import { defaultConfigForOp } from '../lib/drills';
import DrillRunner from '../components/DrillRunner';

const OP_LABELS: { id: Op; label: string; icon: string; desc: string }[] = [
  { id: 'add', label: 'Addition', icon: '➕', desc: 'Add 2 or more numbers' },
  { id: 'sub', label: 'Subtraction', icon: '➖', desc: 'Subtract with borrows' },
  { id: 'mul', label: 'Multiplication', icon: '✖️', desc: 'Multiply large numbers' },
  { id: 'div', label: 'Division', icon: '➗', desc: 'Clean integer division' },
  { id: 'mix', label: 'Mixed', icon: '🎲', desc: 'Random operation each question' },
];

const PRESETS: { name: string; desc: string; config: DrillConfig }[] = [
  { name: 'Warm-up Add', desc: '2-digit + 2-digit, no timer', config: { op: 'add', digitsA: 2, digitsB: 2, terms: 2, questions: 15, timeLimitSec: 0, mode: 'standard', flashMs: 900 } },
  { name: 'Speed Add', desc: '2-digit, 3 numbers, 60s', config: { op: 'add', digitsA: 2, digitsB: 2, terms: 3, questions: 30, timeLimitSec: 60, mode: 'standard', flashMs: 900 } },
  { name: 'Big Add', desc: '3-digit + 3-digit', config: { op: 'add', digitsA: 3, digitsB: 3, terms: 2, questions: 15, timeLimitSec: 0, mode: 'standard', flashMs: 900 } },
  { name: 'Subtract', desc: '3-digit − 2/3-digit', config: { op: 'sub', digitsA: 3, digitsB: 2, terms: 2, questions: 15, timeLimitSec: 0, mode: 'standard', flashMs: 900 } },
  { name: 'Multiply 2×2', desc: '2-digit × 2-digit', config: { op: 'mul', digitsA: 2, digitsB: 2, terms: 2, questions: 12, timeLimitSec: 0, mode: 'standard', flashMs: 900 } },
  { name: 'Multiply 3×1', desc: '3-digit × 1-digit speed', config: { op: 'mul', digitsA: 3, digitsB: 1, terms: 2, questions: 15, timeLimitSec: 90, mode: 'standard', flashMs: 900 } },
  { name: 'Division', desc: '3-4 digit ÷ 1-digit', config: { op: 'div', digitsA: 3, digitsB: 1, terms: 2, questions: 15, timeLimitSec: 0, mode: 'standard', flashMs: 900 } },
  { name: 'Flash Anzan', desc: '5 numbers, 0.9s each', config: { op: 'add', digitsA: 2, digitsB: 2, terms: 5, questions: 10, timeLimitSec: 0, mode: 'flash', flashMs: 900 } },
  { name: 'Flash Anzan Fast', desc: '7 numbers, 0.6s each', config: { op: 'mix', digitsA: 2, digitsB: 2, terms: 7, questions: 10, timeLimitSec: 0, mode: 'flash', flashMs: 600 } },
];

export default function DrillPage() {
  const [config, setConfig] = useState<DrillConfig>(defaultConfigForOp('add'));
  const [running, setRunning] = useState(false);

  const setOp = (op: Op) => setConfig((c) => ({ ...defaultConfigForOp(op), timeLimitSec: c.timeLimitSec, questions: c.questions, mode: c.mode, flashMs: c.flashMs }));
  const update = <K extends keyof DrillConfig>(k: K, v: DrillConfig[K]) => setConfig((c) => ({ ...c, [k]: v }));

  if (running) {
    return (
      <DrillRunner
        config={config}
        title={OP_LABELS.find((o) => o.id === config.op)?.label ?? 'Drill'}
        onExit={() => setRunning(false)}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">Speed Drills</h1>
        <p className="mt-2 text-slate-300 max-w-2xl">
          Timed practice for mental soroban. Pick an operation, set the digit size, and race the clock. Use <b className="text-slate-100">Flash Anzan</b> mode to train pure mental visualization.
        </p>
      </div>

      <section className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-3">Quick presets</h2>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {PRESETS.map((p) => (
            <button
              key={p.name}
              onClick={() => { setConfig(p.config); setRunning(true); }}
              className="text-left rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 hover:bg-white/[0.06] hover:border-amber-400/30 transition"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-white">{p.name}</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">{p.config.mode === 'flash' ? 'flash' : p.config.op}</span>
              </div>
              <div className="text-xs text-slate-400 mt-0.5">{p.desc}</div>
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-white/10 bg-slate-900/70 p-5 space-y-5">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">Custom drill</h2>

        <div>
          <div className="text-xs text-slate-400 mb-2">Operation</div>
          <div className="flex flex-wrap gap-2">
            {OP_LABELS.map((o) => (
              <button
                key={o.id}
                onClick={() => setOp(o.id)}
                className={`px-3 py-2 rounded-xl text-sm font-semibold border transition ${
                  config.op === o.id ? 'bg-amber-400 text-slate-900 border-amber-400' : 'bg-white/5 text-slate-200 border-white/10 hover:bg-white/10'
                }`}
              >
                <span className="mr-1">{o.icon}</span>{o.label}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-slate-500">{OP_LABELS.find((o) => o.id === config.op)?.desc}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <NumberField label={config.op === 'div' ? 'Dividend digits' : 'First number digits'} value={config.digitsA} min={1} max={6} onChange={(v) => update('digitsA', v)} />
          <NumberField label={config.op === 'div' ? 'Divisor digits' : (config.op === 'mul' ? 'Second number digits' : 'Other number digits')} value={config.digitsB} min={1} max={5} onChange={(v) => update('digitsB', v)} />
          {(config.op === 'add' || config.op === 'sub' || config.op === 'mix') && (
            <NumberField label="Numbers per question" value={config.terms} min={2} max={10} onChange={(v) => update('terms', v)} />
          )}
          <NumberField label="Questions" value={config.questions} min={5} max={100} step={5} onChange={(v) => update('questions', v)} />
          <div>
            <label className="block text-xs text-slate-400 mb-2">Time limit</label>
            <select
              value={config.timeLimitSec}
              onChange={(e) => update('timeLimitSec', Number(e.target.value))}
              className="w-full rounded-xl bg-slate-950 border border-white/15 px-3 py-2.5 text-white outline-none focus:border-amber-400"
            >
              <option value={0}>No limit (stopwatch)</option>
              <option value={30}>30 seconds</option>
              <option value={60}>60 seconds</option>
              <option value={120}>2 minutes</option>
              <option value={180}>3 minutes</option>
              <option value={300}>5 minutes</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-2">Mode</label>
            <select
              value={config.mode}
              onChange={(e) => update('mode', e.target.value as DrillMode)}
              className="w-full rounded-xl bg-slate-950 border border-white/15 px-3 py-2.5 text-white outline-none focus:border-amber-400"
            >
              <option value="standard">Standard (see the problem)</option>
              <option value="flash">Flash Anzan (numbers flash)</option>
            </select>
          </div>
          {config.mode === 'flash' && (
            <div>
              <label className="block text-xs text-slate-400 mb-2">Flash speed</label>
              <select
                value={config.flashMs}
                onChange={(e) => update('flashMs', Number(e.target.value))}
                className="w-full rounded-xl bg-slate-950 border border-white/15 px-3 py-2.5 text-white outline-none focus:border-amber-400"
              >
                <option value={1500}>Slow (1.5s)</option>
                <option value={1200}>Relaxed (1.2s)</option>
                <option value={900}>Normal (0.9s)</option>
                <option value={600}>Fast (0.6s)</option>
                <option value={400}>Very fast (0.4s)</option>
                <option value={250}>Anzan pro (0.25s)</option>
              </select>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button onClick={() => setRunning(true)} className="rounded-xl bg-amber-400 hover:bg-amber-300 px-8 py-3 font-bold text-slate-900 text-lg">
            Start drill ⏱
          </button>
          <p className="text-sm text-slate-400">
            {config.mode === 'flash'
              ? `Flash ${config.terms} numbers at ${(config.flashMs / 1000).toFixed(2)}s each.`
              : `Answer ${config.questions} questions${config.timeLimitSec ? ` in ${config.timeLimitSec}s` : ' at your own pace'}.`}
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-white/10 bg-slate-900/50 p-5 text-sm text-slate-400 leading-relaxed">
        <b className="text-slate-200">Timer tips.</b> Accuracy first, then speed. Start with no time limit and aim for 90%+. Then add a 60-second limit and try to beat your own score. For Flash Anzan, start slow (1.5s) and only speed up when you can hold the mental soroban image clearly.
      </section>
    </div>
  );
}

function NumberField({ label, value, min, max, step = 1, onChange }: { label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void }) {
  return (
    <div>
      <label className="block text-xs text-slate-400 mb-2">{label}</label>
      <input
        type="number"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => {
          const n = Number(e.target.value);
          if (Number.isFinite(n)) onChange(Math.max(min, Math.min(max, n)));
        }}
        className="w-full rounded-xl bg-slate-950 border border-white/15 px-3 py-2.5 text-white outline-none focus:border-amber-400"
      />
    </div>
  );
}
