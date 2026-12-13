import { useState, type ReactNode } from 'react';
import { pegsFor } from '../lib/major';
import type { WordPart } from '../lib/facts';
import { pegImageUrl } from '@/data/majorPegs';

export type AccentKey = 'indigo' | 'emerald' | 'amber' | 'rose' | 'cyan' | 'violet';

export interface Accent {
  text: string;
  soft: string;
  border: string;
  btn: string;
  grad: string;
  bar: string;
  ring: string;
  chipOn: string;
}

export const ACCENTS: Record<AccentKey, Accent> = {
  indigo: {
    text: 'text-indigo-300', soft: 'bg-indigo-500/15', border: 'border-indigo-400/50',
    btn: 'bg-indigo-500 hover:bg-indigo-400 text-white', grad: 'from-indigo-500 to-violet-500',
    bar: 'bg-indigo-400', ring: 'focus:border-indigo-400 focus:ring-indigo-400/30',
    chipOn: 'bg-indigo-500/20 border-indigo-400 text-indigo-100',
  },
  emerald: {
    text: 'text-emerald-300', soft: 'bg-emerald-500/15', border: 'border-emerald-400/50',
    btn: 'bg-emerald-500 hover:bg-emerald-400 text-emerald-950', grad: 'from-emerald-500 to-teal-500',
    bar: 'bg-emerald-400', ring: 'focus:border-emerald-400 focus:ring-emerald-400/30',
    chipOn: 'bg-emerald-500/20 border-emerald-400 text-emerald-100',
  },
  amber: {
    text: 'text-amber-300', soft: 'bg-amber-500/15', border: 'border-amber-400/50',
    btn: 'bg-amber-400 hover:bg-amber-300 text-amber-950', grad: 'from-amber-400 to-orange-500',
    bar: 'bg-amber-400', ring: 'focus:border-amber-400 focus:ring-amber-400/30',
    chipOn: 'bg-amber-500/20 border-amber-400 text-amber-100',
  },
  rose: {
    text: 'text-rose-300', soft: 'bg-rose-500/15', border: 'border-rose-400/50',
    btn: 'bg-rose-500 hover:bg-rose-400 text-white', grad: 'from-rose-500 to-pink-500',
    bar: 'bg-rose-400', ring: 'focus:border-rose-400 focus:ring-rose-400/30',
    chipOn: 'bg-rose-500/20 border-rose-400 text-rose-100',
  },
  cyan: {
    text: 'text-cyan-300', soft: 'bg-cyan-500/15', border: 'border-cyan-400/50',
    btn: 'bg-cyan-400 hover:bg-cyan-300 text-cyan-950', grad: 'from-cyan-400 to-sky-500',
    bar: 'bg-cyan-400', ring: 'focus:border-cyan-400 focus:ring-cyan-400/30',
    chipOn: 'bg-cyan-500/20 border-cyan-400 text-cyan-100',
  },
  violet: {
    text: 'text-violet-300', soft: 'bg-violet-500/15', border: 'border-violet-400/50',
    btn: 'bg-violet-500 hover:bg-violet-400 text-white', grad: 'from-violet-500 to-fuchsia-500',
    bar: 'bg-violet-400', ring: 'focus:border-violet-400 focus:ring-violet-400/30',
    chipOn: 'bg-violet-500/20 border-violet-400 text-violet-100',
  },
};

function PegChipImage({ code, word, emoji, em, imgSize }: { code: string; word: string; emoji: string; em: string; imgSize: string }) {
  const [missing, setMissing] = useState(false);
  const src = code.length === 2 ? pegImageUrl(code, word) : null;
  if (!src || missing) return <span className={`${em} leading-none`}>{emoji}</span>;
  return <img src={src} alt={word} loading="lazy" onError={() => setMissing(true)} className={`${imgSize} rounded-md object-cover`} />;
}

export function PegChip({ digits, showDigits = true, size = 'md' }: { digits: string; showDigits?: boolean; size?: 'sm' | 'md' | 'lg' }) {
  const p = pegsFor(digits)[0];
  const dim = size === 'lg' ? 'px-3 py-2 min-w-[4.5rem]' : size === 'sm' ? 'px-1.5 py-1 min-w-[3.1rem]' : 'px-2 py-1.5 min-w-[3.8rem]';
  const em = size === 'lg' ? 'text-4xl' : size === 'sm' ? 'text-lg' : 'text-2xl';
  const imgSize = size === 'lg' ? 'h-12 w-12' : size === 'sm' ? 'h-7 w-7' : 'h-9 w-9';
  const wd = size === 'lg' ? 'text-base' : 'text-xs';
  return (
    <span className={`inline-flex flex-col items-center rounded-xl bg-white/5 border border-white/10 ${dim}`}>
      <PegChipImage key={p.digits} code={p.digits} word={p.word} emoji={p.emoji} em={em} imgSize={imgSize} />
      <span className={`${wd} font-semibold text-slate-100 mt-1 leading-tight`}>{p.word}</span>
      {showDigits && <span className="text-[10px] font-mono text-slate-400 leading-tight">{digits}</span>}
    </span>
  );
}

export function PegStrip({ digits, size = 'md', showDigits = true }: { digits: string; size?: 'sm' | 'md' | 'lg'; showDigits?: boolean }) {
  const chunks = pegsFor(digits);
  return (
    <span className="inline-flex flex-wrap items-center gap-1.5">
      {chunks.map((c, i) => (
        <PegChip key={i} digits={c.digits} size={size} showDigits={showDigits} />
      ))}
    </span>
  );
}

export function PartsView({ parts, size = 'lg' }: { parts: WordPart[]; size?: 'sm' | 'md' | 'lg' }) {
  return (
    <span className="inline-flex flex-wrap items-center justify-center gap-2 text-slate-200 text-lg">
      {parts.map((p, i) =>
        p.t === 'text' ? (
          <span key={i} className="text-slate-300 text-xl font-medium">{p.v}</span>
        ) : (
          <PegStrip key={i} digits={p.digits} size={size} showDigits={false} />
        ),
      )}
    </span>
  );
}

export function Chip({ on, onClick, children, accent, small }: { on: boolean; onClick: () => void; children: ReactNode; accent: Accent; small?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border transition font-medium ${small ? 'px-2.5 py-1 text-xs' : 'px-3.5 py-1.5 text-sm'} ${
        on ? accent.chipOn : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
      }`}
    >
      {children}
    </button>
  );
}

export function ProgressBar({ value, max, accent }: { value: number; max: number; accent: Accent }) {
  const pct = max === 0 ? 0 : Math.min(100, (value / max) * 100);
  return (
    <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
      <div className={`h-full rounded-full ${accent.bar} transition-all`} style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-white/10 bg-slate-900/70 backdrop-blur p-5 ${className}`}>{children}</div>;
}

export function Tabs<T extends string>({ tabs, value, onChange, accent }: { tabs: { id: T; label: string }[]; value: T; onChange: (t: T) => void; accent: Accent }) {
  return (
    <div className="inline-flex rounded-xl bg-white/5 border border-white/10 p-1 gap-1 overflow-x-auto max-w-full">
      {tabs.map((tb) => (
        <button
          key={tb.id}
          onClick={() => onChange(tb.id)}
          className={`px-4 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap transition ${
            value === tb.id ? `bg-gradient-to-r ${accent.grad} text-white shadow` : 'text-slate-300 hover:bg-white/10'
          }`}
        >
          {tb.label}
        </button>
      ))}
    </div>
  );
}

export function PageHeader({ icon, title, subtitle, accent }: { icon: string; title: string; subtitle: string; accent: Accent }) {
  return (
    <div className="flex items-start gap-4 mb-6">
      <div className={`h-14 w-14 shrink-0 rounded-2xl bg-gradient-to-br ${accent.grad} grid place-items-center text-3xl shadow-lg`}>{icon}</div>
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">{title}</h1>
        <p className="text-slate-400 mt-1 max-w-2xl">{subtitle}</p>
      </div>
    </div>
  );
}
