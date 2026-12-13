import { useEffect, useState } from "react";
import { BY_NUMBER } from "../data/numbers";
import { BY_PAIR } from "../data/pao";
import { useStore } from "../lib/store";
import { normalizeDigits } from "../lib/utils";
import { Pill } from "./ui";

const EXAMPLES = ["25", "56", "7724", "2488", "127", "167"];

/**
 * Live decoder: type any number and watch it turn into pictures.
 * Used on the Learn page and in the Memory Lab review.
 */
export function NumberDecoder({ initial = "7724", compact = false }: { initial?: string; compact?: boolean }) {
  const { custom } = useStore();
  const [digits, setDigits] = useState(initial);

  useEffect(() => setDigits(initial), [initial]);

  const clean = normalizeDigits(digits).slice(0, 12);
  const pairs: string[] = [];
  for (let i = 0; i < clean.length; i += 2) pairs.push(clean.slice(i, i + 2));

  const pairCard = (p: string) => {
    const base = BY_PAIR.get(p);
    if (!base) return null;
    const over = custom[p];
    return {
      ...base,
      person: over?.person ?? base.person,
      action: over?.action ?? base.action,
      object: over?.object ?? base.object,
    };
  };

  const p1 = pairs[0] ? pairCard(pairs[0]) : null;
  const p2 = pairs[1] ? pairCard(pairs[1]) : null;
  const p3 = pairs[2] ? pairCard(pairs[2]) : null;

  let story = "";
  if (p1 && p2) story = `${p1.person} ${p2.action}`;
  else if (p1) story = p1.person;
  if (p3 && p1 && p2) story += ` with a ${p3.object}`;

  return (
    <div className={cn2("space-y-4", compact && "space-y-3")}>
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[180px]">
          <input
            value={digits}
            onChange={(e) => setDigits(normalizeDigits(e.target.value).slice(0, 12))}
            inputMode="numeric"
            placeholder="Type a number…"
            aria-label="Number to decode"
            className="w-full rounded-xl border border-white/10 bg-night-900/70 px-4 py-3 font-mono text-2xl font-bold tracking-[0.3em] text-white outline-none transition placeholder:tracking-normal placeholder:font-sans placeholder:text-sm placeholder:font-medium placeholder:text-slate-500 focus:border-violet-400/60 focus:ring-4 focus:ring-violet-500/20"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {EXAMPLES.map((ex) => (
            <button
              key={ex}
              onClick={() => setDigits(ex)}
              className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-xs font-bold text-slate-300 transition hover:border-violet-400/40 hover:bg-violet-500/15 hover:text-white"
            >
              {ex}
            </button>
          ))}
        </div>
      </div>

      {pairs.length > 0 && (
        <div className="flex flex-wrap gap-3">
          {pairs.map((p, i) => {
            const c = pairCard(p);
            const word = BY_NUMBER.get(Number(p));
            return (
              <div
                key={`${p}-${i}`}
                className="glass flex-1 min-w-[150px] rounded-2xl p-4 animate-rise"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-bold text-white">{p}</span>
                  <span className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">
                    {word ? word.word : "pair"}
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <span className="text-4xl leading-none">{word ? word.emoji : c?.personEmoji}</span>
                  <div className="min-w-0">
                    <div className="truncate font-display text-base font-bold text-white">{word ? word.word : c?.person}</div>
                    <div className="text-[11px] text-slate-400">{word ? word.speak : "character"}</div>
                  </div>
                </div>
                {c && (
                  <div className="mt-3 grid grid-cols-3 gap-2 border-t border-white/10 pt-3 text-center">
                    {[
                      { k: "Person", v: c.person, e: c.personEmoji },
                      { k: "Action", v: c.action, e: c.actionEmoji },
                      { k: "Object", v: c.object, e: c.objectEmoji },
                    ].map((row) => (
                      <div key={row.k} className="min-w-0">
                        <div className="text-lg leading-none">{row.e}</div>
                        <div className="mt-1 text-[9px] font-bold tracking-widest text-slate-500 uppercase">{row.k}</div>
                        <div className="truncate text-[11px] text-slate-300" title={row.v}>
                          {row.v}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {story && (
        <div className="rounded-2xl border border-violet-400/20 bg-gradient-to-r from-violet-500/15 via-fuchsia-500/10 to-transparent p-4">
          <Pill tone="violet" className="mb-2">
            Your mental movie
          </Pill>
          <p className="font-display text-lg leading-snug font-bold text-white sm:text-xl">
            <span className="text-gradient">{story}</span>
          </p>
          {p1 && p2 && (
            <p className="mt-2 text-xs text-slate-400">
              <span className="font-mono text-slate-300">{p1.pair}</span> = the person ·{" "}
              <span className="font-mono text-slate-300">{p2.pair}</span> = the action
              {p3 ? (
                <>
                  {" "}
                  · <span className="font-mono text-slate-300">{p3.pair}</span> = the object
                </>
              ) : null}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function cn2(...parts: unknown[]) {
  return parts.filter((p) => typeof p === "string").join(" ");
}
