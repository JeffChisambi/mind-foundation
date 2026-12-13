import { useState } from "react";
import { palaceFor, article, type PSlot } from "../data/core";
import { Card, Btn } from "./ui";

export interface PItem { label: string; text: string; door?: boolean; }
interface Props { sl: PSlot; items: PItem[]; title?: string; }

export default function PalaceView({ sl, items, title }: Props) {
  const p = palaceFor(sl, items.length);
  const [recall, setRecall] = useState(false);
  const [open, setOpen] = useState<Record<number, boolean>>({});
  return (
    <Card className="bg-gradient-to-br from-indigo-950/80 to-slate-900/80 border-indigo-500/40">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <div>
          <div className="text-xs uppercase tracking-widest text-indigo-300">🏛️ Memory palace {title ? `· ${title}` : ""}</div>
          <div className="text-xl font-extrabold text-white">Your building: the {p.building}</div>
          <div className="text-xs text-slate-400">Walk the route in order. Every station has its own unique object – nothing repeats anywhere in the app.</div>
        </div>
        <Btn active={recall} onClick={() => { setRecall(!recall); setOpen({}); }}>{recall ? "👁 Recall mode ON" : "🧠 Recall mode"}</Btn>
      </div>
      <ol className="space-y-2">
        {p.stations.map((s, i) => {
          const it = items[i];
          const shown = !recall || open[i];
          return (
            <li key={i} onClick={() => recall && setOpen({ ...open, [i]: !open[i] })} className={`rounded-xl p-3 border ${it.door ? "border-fuchsia-500/40 bg-fuchsia-950/30" : "border-indigo-500/30 bg-slate-900/60"} ${recall ? "cursor-pointer" : ""}`}>
              <div className="flex flex-wrap gap-x-2 items-baseline">
                <span className="font-black text-amber-300">{it.door ? "🚪" : `${i + 1}.`}</span>
                <span className="font-bold text-indigo-200">{it.label}</span>
                <span className="text-xs text-slate-400">at {s.spot}, beside {article(s.object)}</span>
              </div>
              {shown ? <div className="text-slate-200 text-sm mt-1">{it.text}</div> : <div className="text-slate-500 text-sm mt-1 italic">Tap to reveal – what happens here?</div>}
            </li>
          );
        })}
      </ol>
    </Card>
  );
}
