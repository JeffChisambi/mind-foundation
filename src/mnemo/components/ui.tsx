import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";

/* ------------------------------- Button ------------------------------- */

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost" | "subtle" | "danger" | "gold";
  size?: "sm" | "md" | "lg";
};

export function Button({ variant = "primary", size = "md", className, ...rest }: ButtonProps) {
  const base =
    "relative inline-flex items-center justify-center gap-2 rounded-xl font-semibold tracking-tight transition-all duration-200 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40 select-none";
  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2.5 text-sm",
    lg: "px-6 py-3.5 text-base",
  }[size];
  const variants = {
    primary:
      "text-white bg-gradient-to-br from-violet-600 via-violet-600 to-fuchsia-600 shadow-[0_10px_30px_-12px_rgba(139,92,246,0.9)] hover:from-violet-500 hover:to-fuchsia-500 hover:shadow-[0_14px_40px_-12px_rgba(217,70,239,0.9)]",
    gold:
      "text-night-950 bg-gradient-to-br from-amber-300 via-amber-400 to-orange-400 shadow-[0_10px_30px_-12px_rgba(251,191,36,0.9)] hover:from-amber-200 hover:to-orange-300",
    subtle: "text-slate-200 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20",
    ghost: "text-slate-300 hover:text-white hover:bg-white/5",
    danger: "text-rose-100 bg-rose-500/15 border border-rose-400/30 hover:bg-rose-500/25",
  }[variant];

  return <button className={cn(base, sizes, variants, className)} {...rest} />;
}

/* -------------------------------- Card -------------------------------- */

export function Card({
  className,
  children,
  glow,
}: {
  className?: string;
  children: ReactNode;
  glow?: boolean;
}) {
  return (
    <div
      className={cn(
        "glass rounded-2xl shadow-card",
        glow && "animate-glow",
        className,
      )}
    >
      {children}
    </div>
  );
}

/* -------------------------------- Pill -------------------------------- */

export function Pill({
  children,
  className,
  tone = "default",
}: {
  children: ReactNode;
  className?: string;
  tone?: "default" | "violet" | "cyan" | "amber" | "emerald" | "rose";
}) {
  const tones = {
    default: "bg-white/8 text-slate-300 border-white/10",
    violet: "bg-violet-500/15 text-violet-200 border-violet-400/25",
    cyan: "bg-cyan-500/15 text-cyan-200 border-cyan-400/25",
    amber: "bg-amber-400/15 text-amber-200 border-amber-300/25",
    emerald: "bg-emerald-500/15 text-emerald-200 border-emerald-400/25",
    rose: "bg-rose-500/15 text-rose-200 border-rose-400/25",
  }[tone];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase",
        tones,
        className,
      )}
    >
      {children}
    </span>
  );
}

/* ----------------------------- Segmented ------------------------------ */

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  className,
}: {
  options: Array<{ value: T; label: string; hint?: string }>;
  value: T;
  onChange: (v: T) => void;
  className?: string;
}) {
  return (
    <div className={cn("inline-flex flex-wrap gap-1 rounded-xl border border-white/10 bg-white/5 p-1", className)}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            onClick={() => onChange(o.value)}
            title={o.hint}
            className={cn(
              "rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200",
              active
                ? "bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-[0_6px_20px_-8px_rgba(217,70,239,0.9)]"
                : "text-slate-400 hover:bg-white/5 hover:text-slate-200",
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/* -------------------------------- Ring -------------------------------- */

export function Ring({
  value,
  size = 92,
  stroke = 8,
  label,
  sublabel,
}: {
  value: number;
  size?: number;
  stroke?: number;
  label?: string;
  sublabel?: string;
}) {
  const pct = Math.max(0, Math.min(100, value));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#a78bfa" />
            <stop offset="55%" stopColor="#e879f9" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (pct / 100) * c}
          style={{ transition: "stroke-dashoffset 700ms cubic-bezier(0.16,1,0.3,1)" }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center leading-none">
        <div>
          <div className="font-display text-lg font-bold text-white">{label ?? `${Math.round(pct)}%`}</div>
          {sublabel && <div className="mt-1 text-[10px] font-semibold tracking-wide text-slate-400 uppercase">{sublabel}</div>}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------- Section ------------------------------ */

export function SectionTitle({
  eyebrow,
  title,
  desc,
  right,
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
  right?: ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <div className="mb-2 text-[11px] font-bold tracking-[0.22em] text-violet-300/80 uppercase">{eyebrow}</div>
        )}
        <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">{title}</h2>
        {desc && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">{desc}</p>}
      </div>
      {right}
    </div>
  );
}

/* -------------------------------- Modal ------------------------------- */

export function Modal({
  open,
  onClose,
  children,
  className,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  className?: string;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4">
      <div className="absolute inset-0 bg-night-950/80 backdrop-blur-sm" onClick={onClose} />
      <div className={cn("glass relative z-10 max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-3xl p-6 shadow-glow animate-pop", className)}>
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white"
        >
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}
