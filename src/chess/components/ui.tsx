import { useState, type ReactNode } from "react";

export const Card = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`chess-panel rounded-2xl p-4 ${className}`}>{children}</div>
);

export const Btn = ({
  children,
  onClick,
  active,
  kind = "base",
  disabled,
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  active?: boolean;
  kind?: "base" | "good" | "bad" | "primary";
  disabled?: boolean;
  className?: string;
}) => {
  const k = {
    base: "chess-btn",
    good: "bg-emerald-600 text-white hover:bg-emerald-500",
    bad: "bg-rose-600 text-white hover:bg-rose-500",
    primary: "chess-btn-primary font-bold",
  }[kind];
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={`px-3 py-2 rounded-xl text-sm font-semibold transition disabled:opacity-40 ${
        active ? "chess-btn-primary font-bold" : k
      } ${className}`}
    >
      {children}
    </button>
  );
};

export const H = ({ children, sub }: { children: ReactNode; sub?: ReactNode }) => (
  <div className="mb-4">
    <h2 className="chess-heading text-2xl md:text-3xl font-extrabold">{children}</h2>
    {sub && <p className="chess-dim mt-1 text-sm md:text-base">{sub}</p>}
  </div>
);

export const Tag = ({ children, color = "slate" }: { children: ReactNode; color?: string }) => {
  const c: Record<string, string> = {
    slate: "bg-white/15 text-[var(--chess-ink)]",
    amber: "bg-amber-400/25 text-amber-200",
    green: "bg-emerald-400/25 text-emerald-200",
    red: "bg-rose-500/25 text-rose-200",
    blue: "bg-sky-400/25 text-sky-200",
    purple: "bg-fuchsia-400/25 text-fuchsia-200",
  };
  return (
    <span className={`inline-block text-xs font-bold px-2 py-0.5 rounded-full ${c[color] || c.slate}`}>
      {children}
    </span>
  );
};

export function Fold({ title, children, open = false }: { title: ReactNode; children: ReactNode; open?: boolean }) {
  const [o, setO] = useState(open);
  return (
    <div className="rounded-xl border border-white/15 bg-black/20">
      <button
        onClick={() => setO(!o)}
        className="w-full text-left px-3 py-2 font-semibold text-[var(--chess-ink)] flex justify-between"
      >
        <span>{title}</span>
        <span>{o ? "▾" : "▸"}</span>
      </button>
      {o && <div className="px-3 pb-3 text-[var(--chess-ink-dim)] text-sm space-y-2">{children}</div>}
    </div>
  );
}

export const Field = ({
  label,
  children,
  color = "text-[var(--chess-accent)]",
}: {
  label: string;
  children: ReactNode;
  color?: string;
}) => (
  <div className="text-sm">
    <div className={`font-bold uppercase tracking-wide text-xs ${color}`}>{label}</div>
    <div className="text-[var(--chess-ink)]">{children}</div>
  </div>
);
