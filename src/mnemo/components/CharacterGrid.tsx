import { PAIRS } from "../data/pao";
import { BY_NUMBER } from "../data/numbers";
import { useStore } from "../lib/store";

/** Grid of every two-digit pair with its person, action and object. */
export function CharacterGrid({ onPick }: { onPick: (pair: string) => void }) {
  const { custom } = useStore();
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {PAIRS.map((p) => {
        const overP = custom[p.pair] ?? {};
        const n = p.pair === "00" ? 100 : Number(p.pair);
        const word = BY_NUMBER.get(n);
        const person = overP.person ?? p.person;
        const action = (overP.action ?? p.action).replace(/-/g, " ");
        const object = overP.object ?? p.object;
        return (
          <button
            key={p.pair}
            onClick={() => onPick(p.pair)}
            className="group glass rounded-2xl p-3 text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-fuchsia-400/50 hover:shadow-[0_20px_50px_-24px_rgba(232,121,249,0.8)]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-sm font-bold text-fuchsia-300">{p.pair}</span>
              <span className="text-[10px] text-slate-500">{word?.word}</span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-4xl leading-none transition-transform duration-300 group-hover:scale-110">
                {overP.person ? "⭐" : p.personEmoji}
              </span>
              <div className="min-w-0">
                <div className="truncate font-display text-sm font-bold text-white">{person}</div>
                <div className="truncate text-[11px] text-slate-400">{action}</div>
              </div>
            </div>
            <div className="mt-2 flex items-center gap-2 border-t border-white/10 pt-2 text-[11px] text-slate-400">
              <span className="text-base leading-none">{p.objectEmoji}</span>
              <span className="truncate">{object}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
