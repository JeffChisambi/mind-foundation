import { useState } from "react";
import { WINGS } from "../data/wings";
import { PEGS, pegsInWing } from "../data/pegs";
import { masteryOf, MASTERY_STYLE, resetAll, setLearned, useStore } from "../lib/store";

interface Props {
  onOpenPeg: (n: number) => void;
  onDrill: () => void;
}

export default function Progress({ onOpenPeg, onDrill }: Props) {
  const store = useStore();
  const [confirm, setConfirm] = useState(false);

  const counts = { new: 0, weak: 0, shaky: 0, solid: 0 };
  PEGS.forEach((p) => counts[masteryOf(store.stats[p.n])]++);
  const attempts = Object.values(store.stats).reduce((s, x) => s + x.r + x.w, 0);
  const rights = Object.values(store.stats).reduce((s, x) => s + x.r, 0);
  const acc = attempts ? Math.round((rights / attempts) * 100) : 0;

  const weakest = PEGS.filter((p) => masteryOf(store.stats[p.n]) === "weak").slice(0, 10);

  return (
    <div className="fade-up">
      <div className="text-center pb-8">
        <p className="label tracking-[0.3em]">100-Peg Standing</p>
        <h1 className="font-display text-3xl sm:text-5xl font-black copper-text mt-2">Mastery Blueprint</h1>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          ["🏛️", `${store.learned.length}/100`, "Installed"],
          ["✅", `${counts.solid}`, "Solid pegs"],
          ["🎯", `${acc}%`, `Accuracy (${attempts} answers)`],
          ["⚡", `${store.bestSpeed}`, "Best 60s blitz"],
        ].map(([i, v, l]) => (
          <div key={l} className="panel p-4 text-center">
            <div className="text-2xl">{i}</div>
            <div className="font-display text-2xl font-bold text-[#fbbf24] mt-1">{v}</div>
            <div className="label mt-1">{l}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 items-center mt-5 text-xs text-[#b8c4dc]">
        {(Object.keys(MASTERY_STYLE) as (keyof typeof MASTERY_STYLE)[]).map((k) => (
          <span key={k} className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded" style={{ background: MASTERY_STYLE[k].bg, border: `1px solid ${MASTERY_STYLE[k].text}55` }} />
            {MASTERY_STYLE[k].label} ({counts[k]})
          </span>
        ))}
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded border border-amber-400" /> Installed
        </span>
      </div>

      <div className="mt-6 space-y-4">
        {WINGS.map((w) => {
          const pegs = pegsInWing(w.id);
          const inst = pegs.filter((p) => store.learned.includes(p.n)).length;
          return (
            <div key={w.id} className="panel p-4 sm:p-5" style={{ borderColor: `${w.color}44` }}>
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="font-display font-bold text-white">
                  {w.emoji} {w.name}
                  <span className="text-xs font-mono font-normal ml-2" style={{ color: w.color }}>
                    {inst}/10 installed
                  </span>
                </div>
                <button className="chip" onClick={() => setLearned(pegs.map((p) => p.n), inst < 10)}>
                  {inst < 10 ? "Mark wing installed" : "Unmark wing"}
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2 mt-3">
                {pegs.map((p) => {
                  const s = store.stats[p.n];
                  const m = masteryOf(s);
                  const installed = store.learned.includes(p.n);
                  return (
                    <button
                      key={p.n}
                      onClick={() => onOpenPeg(p.n)}
                      className="rounded-xl p-2 text-left cursor-pointer transition hover:brightness-125"
                      style={{
                        background: MASTERY_STYLE[m].bg,
                        border: `1px solid ${installed ? w.color : "rgba(255,255,255,0.08)"}`,
                      }}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-mono font-bold text-sm" style={{ color: m === "new" ? "#e2e8f0" : MASTERY_STYLE[m].text }}>
                          {p.code}
                        </span>
                        <span className="text-sm">{p.emoji}</span>
                      </div>
                      <div className="text-[11px] font-semibold text-white truncate mt-0.5">{p.word}</div>
                      <div className="text-[10px] text-[#94a3b8] mt-0.5">{s ? `${s.r}✓ ${s.w}✗` : "—"}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {weakest.length > 0 && (
        <div className="panel p-5 mt-6">
          <div className="label mb-2">Weakest pegs right now</div>
          <div className="flex flex-wrap gap-2">
            {weakest.map((p) => (
              <button key={p.n} className="chip" onClick={() => onOpenPeg(p.n)}>
                {p.code} {p.emoji} {p.word}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <button className="btn btn-amber" onClick={onDrill}>
          🧠 Drill weak pegs
        </button>
        {!confirm ? (
          <button className="chip" onClick={() => setConfirm(true)}>
            Reset palace progress
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs text-rose-300">Erase all stats &amp; installed pegs?</span>
            <button className="chip border-rose-400 text-rose-200" onClick={() => { resetAll(); setConfirm(false); }}>
              Confirm reset
            </button>
            <button className="chip" onClick={() => setConfirm(false)}>
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
