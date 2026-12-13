import { WINGS } from "../data/wings";
import { pegsInWing } from "../data/pegs";
import { masteryOf, MASTERY_STYLE, useStore } from "../lib/store";

interface Props {
  onOpenWing: (wingId: number) => void;
  onDrill: () => void;
}

export default function PalaceMap({ onOpenWing, onDrill }: Props) {
  const store = useStore();
  const installed = store.learned.length;
  const solid = Object.keys(store.stats).filter((k) => masteryOf(store.stats[+k]) === "solid").length;

  return (
    <div className="fade-up">
      <section className="text-center pt-6 pb-10">
        <p className="label tracking-[0.35em]">Major System · Architectural Memory</p>
        <h1 className="font-display text-4xl sm:text-6xl font-black copper-text mt-3 leading-tight">
          The Peg Palace of 100
        </h1>
        <p className="text-lg sm:text-xl text-[#b8c4dc] max-w-2xl mx-auto mt-4 leading-relaxed">
          Ten themed wings. Ten permanent loci each. Every number 00–99 stored as{" "}
          <span className="text-[#fbbf24] font-semibold">Number → Peg Image → Action → Emotion → Locus</span>.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button className="btn btn-amber" onClick={() => onOpenWing(0)}>
            🚪 Enter Wing 0 (00–09)
          </button>
          <button className="btn btn-ghost" onClick={onDrill}>
            🧠 Start recall drills
          </button>
        </div>

        <div className="mt-8 flex justify-center gap-6 sm:gap-10 text-sm">
          {[
            ["100", "pegs (00–99)"],
            ["10", "wings"],
            [String(installed), "installed"],
            [String(solid), "solid in drills"],
          ].map(([v, l]) => (
            <div key={l}>
              <div className="font-display text-2xl font-bold text-[#fbbf24]">{v}</div>
              <div className="label">{l}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="flex items-center gap-3 mb-5">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#f59e0b55]" />
        <span className="label">Blueprint · Wing 0 → Wing 9</span>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#f59e0b55]" />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {WINGS.map((wing) => {
          const pegs = pegsInWing(wing.id);
          const wingInstalled = pegs.filter((p) => store.learned.includes(p.n)).length;
          return (
            <button
              key={wing.id}
              onClick={() => onOpenWing(wing.id)}
              className="group text-left relative overflow-hidden panel p-0 transition-all hover:-translate-y-1 hover:shadow-2xl cursor-pointer flex flex-col"
            >
              <div
                className="relative px-4 pt-8 pb-4 text-center"
                style={{
                  background: `linear-gradient(180deg, ${wing.color}30, ${wing.color2}66)`,
                  borderBottom: `1px solid ${wing.color}44`,
                }}
              >
                <div
                  className="absolute top-2.5 left-1/2 -translate-x-1/2 font-mono text-[10px] font-bold tracking-[0.22em] uppercase"
                  style={{ color: wing.color }}
                >
                  {wing.consonant}
                </div>
                <div className="text-4xl mt-1">{wing.emoji}</div>
                <h3 className="font-display font-bold text-base mt-2 text-white leading-snug">{wing.name}</h3>
                <p className="text-[11px] mt-1 font-mono font-bold tracking-widest" style={{ color: wing.color }}>
                  {wing.id}0–{wing.id}9 · {wingInstalled}/10
                </p>
              </div>
              <ul className="p-3 space-y-1 flex-1">
                {pegs.map((p) => {
                  const m = masteryOf(store.stats[p.n]);
                  const inst = store.learned.includes(p.n);
                  return (
                    <li key={p.n} className="flex items-center gap-1.5 text-xs leading-snug">
                      <span
                        className="shrink-0 w-6 h-5 rounded-md grid place-items-center font-mono text-[10px] font-bold"
                        style={{
                          background: MASTERY_STYLE[m].bg,
                          color: m === "new" ? wing.color : MASTERY_STYLE[m].text,
                          border: inst ? `1px solid ${wing.color}` : "1px solid transparent",
                        }}
                      >
                        {p.code}
                      </span>
                      <span className="shrink-0">{p.emoji}</span>
                      <span className="text-[#dce4f5] font-medium truncate">{p.word}</span>
                    </li>
                  );
                })}
              </ul>
            </button>
          );
        })}
      </div>

      <div className="mt-10 panel p-6">
        <h2 className="font-display text-lg font-bold text-[#fbbf24] mb-3">How the Peg Palace works</h2>
        <div className="grid sm:grid-cols-5 gap-3 text-sm">
          {[
            ["NUMBER", "The 2-digit pair (00–99) whose first digit picks the Wing."],
            ["PEG IMAGE", "The canonical Mnemo 100 picture & consonant sound."],
            ["ACTION", "A vivid, impossible motion happening right at that stop."],
            ["EMOTION", "A jolt of shock, awe, or humor that glues the memory."],
            ["LOCUS", "One of 10 permanent architectural stops in the Wing."],
          ].map(([t, d], i) => (
            <div key={t} className="rounded-xl bg-black/30 border border-amber-400/15 p-3">
              <div className="font-mono text-[#fbbf24] text-xs font-bold tracking-wider">
                {i + 1}. {t}
              </div>
              <p className="text-[#b8c4dc] mt-1">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
