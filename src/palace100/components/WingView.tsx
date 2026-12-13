import { useEffect, useState, type ReactNode } from "react";
import { wingOfPeg } from "../data/wings";
import { pegByN, pegsInWing } from "../data/pegs";
import { masteryOf, MASTERY_STYLE, setLearned, toggleLearned, useStore } from "../lib/store";

function pegImagePath(code: string, word: string) {
  return `/major-pegs/${code}-${word.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
}

function PegImage({ code, word }: { code: string; word: string }) {
  const [missing, setMissing] = useState(false);
  const src = pegImagePath(code, word);
  useEffect(() => setMissing(false), [src]);
  if (missing) return null;
  return (
    <img
      src={src}
      alt={`${code} ${word}`}
      loading="lazy"
      onError={() => setMissing(true)}
      className="w-full max-w-[280px] aspect-square object-cover rounded-2xl border border-amber-400/25 shadow-lg bg-black/30"
    />
  );
}

interface Props {
  pegN: number;
  onSelect: (n: number) => void;
  onBack: () => void;
  onDrillWing: (wingId: number) => void;
}

function Hidable({ hide, children, className = "" }: { hide: boolean; children: ReactNode; className?: string }) {
  const [shown, setShown] = useState(false);
  useEffect(() => setShown(false), [hide]);
  const blurred = hide && !shown;
  return (
    <div
      className={`${className} ${blurred ? "blur-hide" : ""}`}
      onClick={() => blurred && setShown(true)}
      title={blurred ? "Click to reveal" : undefined}
    >
      {children}
    </div>
  );
}

export default function WingView({ pegN, onSelect, onBack, onDrillWing }: Props) {
  const store = useStore();
  const peg = pegByN(pegN);
  const wing = wingOfPeg(pegN);
  const wingPegs = pegsInWing(wing.id);
  const [recall, setRecall] = useState(false);
  const installed = store.learned.includes(pegN);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "INPUT") return;
      if (e.key === "ArrowRight" && pegN < 99) onSelect(pegN + 1);
      if (e.key === "ArrowLeft" && pegN > 0) onSelect(pegN - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pegN, onSelect]);

  const flow: { label: string; text: string; locked?: boolean }[] = [
    { label: "Peg Image", text: `${peg.emoji} ${peg.word} (${peg.speak})` },
    { label: "Action", text: peg.action },
    { label: "Emotion", text: peg.emotion },
    { label: "Location", text: `${wing.name} — ${peg.locus}`, locked: true },
  ];

  const wingInstalled = wingPegs.every((p) => store.learned.includes(p.n));

  return (
    <div className="fade-up">
      <button className="chip mb-4" onClick={onBack}>
        ← Palace blueprint
      </button>

      {/* Wing banner */}
      <div
        className="rounded-2xl p-6 sm:p-8 relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${wing.color}30, ${wing.color2}88 70%, #090d1a)`,
          border: `1px solid ${wing.color}55`,
        }}
      >
        <div className="absolute -right-4 -top-6 text-[9rem] opacity-[0.12] select-none">{wing.emoji}</div>
        <div className="flex flex-wrap items-center gap-3 justify-between relative">
          <div>
            <p className="label" style={{ color: wing.color }}>
              Wing {wing.id} of 9 · {wing.consonant} · Numbers {wing.id}0–{wing.id}9
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-white mt-1">
              {wing.emoji} {wing.name}
            </h2>
            <p className="text-base italic text-[#cbd5e1] mt-1">{wing.theme}</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button className="btn btn-ghost" onClick={() => setLearned(wingPegs.map((p) => p.n), !wingInstalled)}>
              {wingInstalled ? "↺ Unmark wing" : "🏛️ Mark wing installed"}
            </button>
            <button className="btn btn-amber" onClick={() => onDrillWing(wing.id)}>
              🧠 Drill this wing
            </button>
          </div>
        </div>
        <p className="text-sm text-[#cbd5e1] mt-4 max-w-3xl relative">{wing.blurb}</p>
      </div>

      {/* Locus path */}
      <div className="mt-6">
        <div className="label mb-2">Ten permanent loci · walk in order (← / → keys supported)</div>
        <ol className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {wingPegs.map((p, i) => {
            const active = p.n === pegN;
            const m = masteryOf(store.stats[p.n]);
            return (
              <li key={p.n}>
                <button
                  onClick={() => onSelect(p.n)}
                  className="w-full text-left rounded-xl p-3 transition-all cursor-pointer h-full"
                  style={{
                    background: active ? `${wing.color}28` : "rgba(255,255,255,0.03)",
                    border: `1px solid ${active ? wing.color : "rgba(251,191,36,0.14)"}`,
                    boxShadow: active ? `0 0 22px -6px ${wing.color}` : "none",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold tracking-widest" style={{ color: wing.color }}>
                      STOP {i + 1}
                    </span>
                    <span className="text-xs">{store.learned.includes(p.n) ? "✅" : ""}</span>
                  </div>
                  <div className="text-[12.5px] font-semibold text-white mt-1 leading-tight">{p.locus}</div>
                  <div className="flex items-center gap-1.5 mt-2 text-xs">
                    <span
                      className="rounded-md px-1.5 py-0.5 font-mono font-bold text-[11px]"
                      style={{ background: MASTERY_STYLE[m].bg, color: m === "new" ? "#e2e8f0" : MASTERY_STYLE[m].text }}
                    >
                      {p.code}
                    </span>
                    <span>{p.emoji}</span>
                    <span className="text-[#b8c4dc] truncate">{p.word}</span>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Peg detail card */}
      <article key={peg.n} className="panel mt-6 p-5 sm:p-8 fade-up">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="font-mono text-5xl sm:text-6xl font-black" style={{ color: wing.color }}>
              {peg.code}
            </span>
            <Hidable hide={recall}>
              <div className="flex items-center gap-3">
                <span className="text-5xl">{peg.emoji}</span>
                <div>
                  <h3 className="font-display text-3xl font-black text-white">{peg.word}</h3>
                  <p className="font-mono text-xs text-[#94a3b8] mt-0.5">
                    {peg.sounds} · "{peg.speak}"
                  </p>
                </div>
              </div>
            </Hidable>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              className="chip"
              data-on={recall}
              onClick={() => setRecall((r) => !r)}
              title="Blur image & scene so you can test yourself from the locus"
            >
              {recall ? "👁️ Recall mode ON" : "🙈 Hide & self-test"}
            </button>
            <button
              className={installed ? "btn btn-amber" : "btn btn-ghost"}
              onClick={() => toggleLearned(peg.n)}
            >
              {installed ? "✅ Installed" : "Mark installed"}
            </button>
          </div>
        </div>

        <div className="mt-5">
          <Hidable hide={recall}>
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <PegImage code={peg.code} word={peg.word} />
              <div className="text-sm text-[#cbd5e1] max-w-md">
                <div className="label mb-1">Real-world image (memory aid)</div>
                <p className="leading-relaxed">
                  Use this real image to lock in the peg: <span className="text-white font-semibold">{peg.code} = {peg.word}</span>.
                  The clearer and more vivid the picture feels, the faster the number-to-word recall becomes.
                </p>
              </div>
            </div>
          </Hidable>
        </div>

        <div className="mt-6 grid sm:grid-cols-2 gap-3">
          {flow.map((f) => (
            <div key={f.label} className="rounded-xl bg-black/30 border border-white/10 p-4">
              <div className="label mb-1">{f.label}</div>
              {f.locked ? (
                <div className="text-sm font-semibold text-white">{f.text}</div>
              ) : (
                <Hidable hide={recall}>
                  <div className="text-sm text-[#e2e8f0] leading-relaxed">{f.text}</div>
                </Hidable>
              )}
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-xl bg-black/35 border border-amber-400/20 p-4">
          <div className="label mb-1">Full Palace Scene</div>
          <Hidable hide={recall}>
            <p className="text-base text-[#f1f5f9] leading-relaxed">{peg.scene}</p>
          </Hidable>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <button className="btn btn-ghost" disabled={pegN === 0} onClick={() => onSelect(pegN - 1)}>
            ← Previous ({pegN > 0 ? String(pegN - 1).padStart(2, "0") : "—"})
          </button>
          <button className="btn btn-ghost" disabled={pegN === 99} onClick={() => onSelect(pegN + 1)}>
            Next ({pegN < 99 ? String(pegN + 1).padStart(2, "0") : "—"}) →
          </button>
        </div>
      </article>
    </div>
  );
}
