import { useState } from "react";
import { ROOMS } from "../data/rooms";
import { LAWS, lawsInRoom } from "../data/laws";
import { masteryOf, MASTERY_STYLE, resetAll, setLearned, useStore } from "../lib/store";

interface Props {
  onOpenLaw: (n: number) => void;
  onDrill: () => void;
}

export default function Progress({ onOpenLaw, onDrill }: Props) {
  const store = useStore();
  const [confirm, setConfirm] = useState(false);

  const counts = { new: 0, weak: 0, shaky: 0, solid: 0 };
  LAWS.forEach((l) => counts[masteryOf(store.stats[l.n])]++);
  const attempts = Object.values(store.stats).reduce((s, x) => s + x.r + x.w, 0);
  const rights = Object.values(store.stats).reduce((s, x) => s + x.r, 0);
  const acc = attempts ? Math.round((rights / attempts) * 100) : 0;

  const weakest = LAWS.filter((l) => masteryOf(store.stats[l.n]) === "weak").slice(0, 8);

  return (
    <div className="fade-up">
      <div className="text-center pb-8">
        <p className="label tracking-[0.3em]">Your standing</p>
        <h1 className="font-display text-3xl sm:text-5xl font-black gold-text mt-2">Mastery Map</h1>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          ["🏛️", `${store.learned.length}/48`, "Installed"],
          ["✅", `${counts.solid}`, "Solid laws"],
          ["🎯", `${acc}%`, `Accuracy (${attempts} answers)`],
          ["⚡", `${store.bestSpeed}`, "Best speed round"],
        ].map(([i, v, l]) => (
          <div key={l} className="panel p-4 text-center">
            <div className="text-2xl">{i}</div>
            <div className="font-display text-2xl text-[#f3d98b] mt-1">{v}</div>
            <div className="label mt-1">{l}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 items-center mt-5 text-xs text-[#bdb299]">
        {(Object.keys(MASTERY_STYLE) as (keyof typeof MASTERY_STYLE)[]).map((k) => (
          <span key={k} className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded" style={{ background: MASTERY_STYLE[k].bg, border: `1px solid ${MASTERY_STYLE[k].text}55` }} />
            {MASTERY_STYLE[k].label} ({counts[k]})
          </span>
        ))}
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded border border-[#e0b341]" /> Installed
        </span>
      </div>

      <div className="mt-6 space-y-4">
        {ROOMS.map((r) => {
          const laws = lawsInRoom(r.id);
          const inst = laws.filter((l) => store.learned.includes(l.n)).length;
          return (
            <div key={r.id} className="panel p-4 sm:p-5" style={{ borderColor: `${r.color}44` }}>
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="font-display font-bold text-[#fbf1d6]">
                  {r.emoji} {r.name}
                  <span className="text-xs font-normal ml-2" style={{ color: r.color }}>
                    {inst}/6 installed
                  </span>
                </div>
                <button className="chip" onClick={() => setLearned(laws.map((l) => l.n), inst < 6)}>
                  {inst < 6 ? "Mark all installed" : "Unmark all"}
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mt-3">
                {laws.map((l) => {
                  const s = store.stats[l.n];
                  const m = masteryOf(s);
                  const installed = store.learned.includes(l.n);
                  return (
                    <button
                      key={l.n}
                      onClick={() => onOpenLaw(l.n)}
                      className="rounded-xl p-2.5 text-left cursor-pointer transition hover:brightness-125"
                      style={{
                        background: MASTERY_STYLE[m].bg,
                        border: `1px solid ${installed ? r.color : "rgba(255,255,255,0.08)"}`,
                      }}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-display font-bold text-lg" style={{ color: m === "new" ? "#d8cfb8" : MASTERY_STYLE[m].text }}>
                          {l.n}
                        </span>
                        <span className="text-xs">{l.emoji}</span>
                      </div>
                      <div className="text-[11px] text-[#d8cfb8] leading-tight line-clamp-2 mt-0.5">{l.locus}</div>
                      <div className="text-[10px] mt-1 text-[#a39a85]">
                        {s ? `${s.r}✓ ${s.w}✗` : "—"}
                      </div>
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
          <div className="label mb-2">Weakest laws right now</div>
          <div className="flex flex-wrap gap-2">
            {weakest.map((l) => (
              <button key={l.n} className="chip" onClick={() => onOpenLaw(l.n)}>
                {l.n}. {l.title.split(/[:;,–]/)[0]}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-wrap gap-3 justify-center">
        <button className="btn btn-gold" onClick={onDrill}>🧠 Drill now</button>
        {!confirm ? (
          <button className="btn btn-ghost" onClick={() => setConfirm(true)}>Reset progress</button>
        ) : (
          <button
            className="btn btn-ghost !border-red-400 !text-red-300"
            onClick={() => {
              resetAll();
              setConfirm(false);
            }}
          >
            Really erase everything?
          </button>
        )}
      </div>
    </div>
  );
}
