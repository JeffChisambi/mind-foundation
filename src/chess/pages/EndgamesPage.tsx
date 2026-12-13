import { useState } from "react";
import BoardPreview from "../components/BoardPreview";
import PalaceView from "../components/PalaceView";
import Puzzle from "../components/Puzzle";
import { MCQRunner, mkMC, type MCQ } from "../components/Quiz";
import { Btn, Card, Field, H, Tag } from "../components/ui";
import { ENDINGS, ENDING_CATS, TRADING, CREATE, MATERIAL, type Rule } from "../data/knowledge";
import { shuffle, slot } from "../data/core";
import { useLevels } from "../lib/levels";

function RuleSection({ rules, slotIdx, title }: { rules: Rule[]; slotIdx: number; title: string }) {
  const [tab, setTab] = useState<"read" | "palace" | "drill">("read");
  const all = rules.flatMap((r) => r.ifs.map(([c, a]) => ({ r, c, a })));
  const build = (): MCQ[] => all.map(({ r, c, a }) => mkMC("rules", <span><b>{r.title}</b> – IF {c} → what do you do?</span>, a, shuffle(all.filter((x) => x.a !== a)).slice(0, 3).map((x) => x.a), r.rule));
  return (
    <div className="space-y-3">
      <div className="flex gap-2"><Btn active={tab === "read"} onClick={() => setTab("read")}>📚 Rules</Btn><Btn active={tab === "palace"} onClick={() => setTab("palace")}>🏛 Palace</Btn><Btn active={tab === "drill"} onClick={() => setTab("drill")}>🧪 Drill the doors</Btn></div>
      {tab === "read" && <div className="grid md:grid-cols-2 gap-3">{rules.map((r, i) => (
        <Card key={i}><h3 className="font-bold text-amber-300">{i + 1}. {r.title}</h3><p className="text-sm text-slate-200">{r.rule}</p><p className="text-sm text-fuchsia-200 mt-1">{r.img}</p>
          <ul className="mt-2 text-sm space-y-1">{r.ifs.map(([c, a], k) => <li key={k}>🚪 <b>IF</b> {c} → {a}</li>)}</ul></Card>))}</div>}
      {tab === "palace" && <PalaceView sl={slot("misc", slotIdx)} title={title} items={rules.map((r) => ({ label: r.title, text: `${r.img} ${r.rule} ${r.ifs.map(([c, a]) => `[IF ${c} → ${a}]`).join(" ")}` }))} />}
      {tab === "drill" && <MCQRunner build={build} count={10} title={title} />}
    </div>
  );
}

export default function EndgamesPage() {
  const { completeLevel } = useLevels();
  const [part, setPart] = useState<"end" | "trade" | "create">("end");
  const [tab, setTab] = useState<"lib" | "palace" | "puzzle" | "quiz" | "mat">("lib");
  const [cat, setCat] = useState(0);
  const pz = ENDINGS.filter((e) => e.fen && e.sol).map((e) => ({ title: e.name, fen: e.fen!, sol: e.sol!, hint: e.key, explain: e.method }));
  const build = (): MCQ[] => ENDINGS.flatMap((e) => {
    const o = (f: (x: typeof e) => string) => shuffle(ENDINGS.filter((x) => x.id !== e.id)).slice(0, 3).map(f);
    return [
      mkMC("endResult", <span><b>{e.name}</b> ({e.pieces}) – usual result?</span>, e.result, o((x) => x.result)),
      mkMC("endKey", <span>What is the key idea of <b>{e.name}</b>?</span>, e.key, o((x) => x.key), e.method),
      mkMC("endMethod", <span>How do you play <b>{e.name}</b>?</span>, e.method, o((x) => x.method)),
      mkMC("endMistake", <span><b>{e.name}</b> – the typical mistake?</span>, e.mistakes, o((x) => x.mistakes)),
    ];
  });
  return (
    <div>
      <H sub="Endgames with every material combination, brilliant studies, trading rules and a tactic factory – each with its own palace.">Endgames, Trading & Tactic Creation</H>
      <div className="flex flex-wrap gap-2 mb-4">
        <Btn active={part === "end"} onClick={() => setPart("end")}>🏁 Endgames</Btn>
        <Btn active={part === "trade"} onClick={() => setPart("trade")}>🔁 Trading program</Btn>
        <Btn active={part === "create"} onClick={() => setPart("create")}>🏭 Creating tactics</Btn>
      </div>
      {part === "trade" && <RuleSection rules={TRADING} slotIdx={16} title="Trading" />}
      {part === "create" && <RuleSection rules={CREATE} slotIdx={17} title="Tactic factory" />}
      {part === "end" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Btn active={tab === "lib"} onClick={() => setTab("lib")}>📚 Library</Btn><Btn active={tab === "palace"} onClick={() => setTab("palace")}>🏛 Palaces</Btn>
            <Btn active={tab === "puzzle"} onClick={() => setTab("puzzle")}>♟ Positions ({pz.length})</Btn><Btn active={tab === "quiz"} onClick={() => setTab("quiz")}>🧪 Quiz</Btn><Btn active={tab === "mat"} onClick={() => setTab("mat")}>⚖ Material table</Btn>
          </div>
          {(tab === "lib" || tab === "palace") && <div className="flex flex-wrap gap-2">{ENDING_CATS.map((c, i) => <Btn key={c} active={cat === i} onClick={() => setCat(i)}>{c}</Btn>)}</div>}
          {tab === "lib" && <div className="grid md:grid-cols-2 gap-3">{ENDINGS.filter((e) => e.cat === cat).map((e) => (
            <Card key={e.id}><div className="flex gap-2 items-center flex-wrap"><h3 className="font-bold text-amber-300 text-lg">{e.name}</h3><Tag color="blue">{e.pieces}</Tag><Tag color="green">{e.result}</Tag></div>
              {e.fen && <div className="mt-2"><BoardPreview fen={e.fen} sol={e.sol} /></div>}
              <div className="space-y-2 mt-2"><Field label="🔑 Key idea">{e.key}</Field><Field label="🛠 How to win/hold it">{e.method}</Field><Field label="⚠ Typical mistake" color="text-rose-300">{e.mistakes}</Field><Field label="🎬 Image" color="text-fuchsia-300">{e.img}</Field></div></Card>))}</div>}
          {tab === "palace" && <PalaceView sl={slot("misc", 10 + cat)} title={ENDING_CATS[cat]} items={ENDINGS.filter((e) => e.cat === cat).map((e) => ({ label: `${e.name} (${e.pieces} – ${e.result})`, text: `${e.img} KEY: ${e.key} METHOD: ${e.method} AVOID: ${e.mistakes}` }))} />}
          {tab === "puzzle" && <Puzzle items={pz} kind="endPuzzle" />}
          {tab === "quiz" && <MCQRunner build={build} count={12} title="Endgame quiz" onPerfect={() => completeLevel("endgames")} />}
          {tab === "mat" && (
            <div className="space-y-3">
              <Card className="overflow-x-auto"><table className="w-full text-sm min-w-[520px]"><thead><tr className="text-amber-300 text-left"><th className="p-1">Material</th><th>Result</th><th>Idea</th></tr></thead><tbody>{MATERIAL.map(([m, r, w]) => <tr key={m} className="border-t border-slate-700"><td className="p-1 font-semibold text-white">{m}</td><td className="text-emerald-300">{r}</td><td className="text-slate-300">{w}</td></tr>)}</tbody></table></Card>
              <MCQRunner build={() => MATERIAL.map(([m, r, w]) => mkMC("material", <span>Material: <b>{m}</b> – what is the usual result?</span>, r, shuffle(MATERIAL.filter((x) => x[1] !== r)).map((x) => x[1]), w))} count={12} title="Material → result" onPerfect={() => completeLevel("endgames")} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
