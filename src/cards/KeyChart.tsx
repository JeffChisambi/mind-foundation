import { useState } from "react";
import { MAPPINGS } from "./sounds";
import { cn } from "../utils/cn";

/** The full number-to-letter key, tucked away so it doesn't spoil the quiz. */
export default function KeyChart({ onToggle }: { onToggle?: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <section aria-labelledby="key-heading">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div>
          <h2 id="key-heading" className="font-display text-xl font-semibold text-chalk">
            Reference key
          </h2>
          <p className="mt-0.5 text-sm text-chalk-dim">
            All ten digit-to-letter pairs for quick review.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setOpen((v) => !v);
            onToggle?.();
          }}
          aria-expanded={open}
          aria-controls="key-list"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-chalk/35 px-5 text-sm font-semibold text-chalk transition-colors hover:border-chalk/70 hover:bg-chalk/10 active:bg-chalk/15"
        >
          {open ? "Hide the key" : "Peek at the key"}
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className={cn("h-4 w-4 transition-transform duration-200", open && "rotate-180")}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3.5 6l4.5 4.5L12.5 6" />
          </svg>
        </button>
      </div>

      <ul
        id="key-list"
        hidden={!open}
        className={cn("mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-5", open && "animate-jot")}
      >
        {MAPPINGS.map((m) => (
          <li
            key={m.digit}
            className="flex items-center justify-between rounded-lg border border-chalk/10 bg-desk-raised px-4 py-3"
          >
            <span className="font-display text-2xl leading-none font-semibold text-chalk-dim tabular-nums">
              {m.digit}
            </span>
            <span className="font-hand text-3xl leading-none font-bold text-chalk">
              {m.letter}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
