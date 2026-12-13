import { useState } from "react";
import BoardPreview from "../components/BoardPreview";
import PalaceView from "../components/PalaceView";
import Puzzle from "../components/Puzzle";
import { MCQRunner, mkMC, type MCQ } from "../components/Quiz";
import { Btn, Card, Field, H, Tag } from "../components/ui";
import { TACTICS, TACTIC_CATS } from "../data/tactics";
import { shuffle, slot } from "../data/core";
import { useLevels } from "../lib/levels";

export default function TacticsPage() {
  const { completeLevel } = useLevels();
  const [tab, setTab] = useState<"lib" | "palace" | "puzzle" | "quiz">("lib");
  const [cat, setCat] = useState(0);
  const pz = TACTICS.filter((t) => t.fen && t.sol).map((t) => ({
    title: t.name,
    fen: t.fen!,
    sol: t.sol!,
    hint: t.spot,
    explain: t.def,
  }));

  const build = (): MCQ[] => {
    const out: MCQ[] = [];
    TACTICS.forEach((t) => {
      const others = (f: (x: typeof t) => string) =>
        shuffle(TACTICS.filter((x) => x.id !== t.id))
          .slice(0, 3)
          .map(f);
      out.push(mkMC("tacName", <span>Which tactic? “{t.def}”</span>, t.name, others((x) => x.name), t.img));
      out.push(
        mkMC(
          "tacCreate",
          <span>
            How do you <b>create</b> the <b>{t.name}</b>?
          </span>,
          t.create,
          others((x) => x.create),
        ),
      );
      out.push(
        mkMC(
          "tacSpot",
          <span>
            How do you <b>spot</b> the <b>{t.name}</b>?
          </span>,
          t.spot,
          others((x) => x.spot),
        ),
      );
      out.push(
        mkMC(
          "tacEscape",
          <span>
            How do you <b>escape / avoid</b> the <b>{t.name}</b>?
          </span>,
          t.escape,
          others((x) => x.escape),
        ),
      );
      out.push(
        mkMC(
          "tacImg",
          <span>
            Which tactic is this image? <span className="text-xl">{t.img}</span>
          </span>,
          t.name,
          others((x) => x.name),
        ),
      );
    });
    return out;
  };

  return (
    <div>
      <H
        sub={`${TACTICS.length} tactics: what they are, how to create them, how to spot them and how to escape them – 10 palaces (one per family), puzzles and quizzes.`}
      >
        Tactics Memory Program
      </H>
      <div className="flex flex-wrap gap-2 mb-4">
        <Btn active={tab === "lib"} onClick={() => setTab("lib")}>
          📚 Library
        </Btn>
        <Btn active={tab === "palace"} onClick={() => setTab("palace")}>
          🏛 Palaces
        </Btn>
        <Btn active={tab === "puzzle"} onClick={() => setTab("puzzle")}>
          ♟ Board puzzles ({pz.length})
        </Btn>
        <Btn active={tab === "quiz"} onClick={() => setTab("quiz")}>
          🧪 Quiz all {TACTICS.length}
        </Btn>
      </div>
      {(tab === "lib" || tab === "palace") && (
        <div className="flex flex-wrap gap-2 mb-4">
          {TACTIC_CATS.map((c, i) => (
            <Btn key={c} active={cat === i} onClick={() => setCat(i)}>
              {c}
            </Btn>
          ))}
        </div>
      )}
      {tab === "lib" && (
        <div className="grid md:grid-cols-2 gap-3">
          {TACTICS.filter((t) => t.cat === cat).map((t) => (
            <Card key={t.id}>
              <div className="flex gap-2 items-center mb-1">
                <h3 className="text-lg font-bold text-amber-300">
                  {t.id + 1}. {t.name}
                </h3>
                {t.fen && <Tag color="green">board</Tag>}
              </div>
              <div className="text-slate-200 text-sm mb-3">{t.def}</div>
              {t.fen && <BoardPreview fen={t.fen} sol={t.sol} />}
              <div className="space-y-2">
                <Field label="🛠 Create it">{t.create}</Field>
                <Field label="👀 Spot it">{t.spot}</Field>
                <Field label="🛡 Escape it" color="text-emerald-300">
                  {t.escape}
                </Field>
                <Field label="🎬 Image" color="text-fuchsia-300">
                  {t.img}
                </Field>
              </div>
            </Card>
          ))}
        </div>
      )}
      {tab === "palace" && (
        <PalaceView
          sl={slot("misc", cat)}
          title={TACTIC_CATS[cat]}
          items={TACTICS.filter((t) => t.cat === cat).map((t) => ({
            label: `${t.name}`,
            text: `${t.img} ${t.def} CREATE: ${t.create} SPOT: ${t.spot} ESCAPE: ${t.escape}`,
          }))}
        />
      )}
      {tab === "puzzle" && <Puzzle items={pz} kind="tacticPuzzle" />}
      {tab === "quiz" && (
        <MCQRunner build={build} count={15} title="Tactics quiz" onPerfect={() => completeLevel("tactics")} />
      )}
    </div>
  );
}
