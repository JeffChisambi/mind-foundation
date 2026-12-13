import { useMemo, useState } from "react";
import Board from "../components/Board";
import { Flashcards } from "../components/Quiz";
import { Btn, Card, H, Tag } from "../components/ui";
import { FILES, FILE_SOUND, RANK_SOUND, RANK_HOOK, SQ, SQUARES, shuffle } from "../data/core";
import { useLevels } from "../lib/levels";

export default function Atlas() {
  const { completeLevel } = useLevels();
  const [tab, setTab] = useState<"rules" | "table" | "board" | "cards">("rules");
  const [fileSel, setFileSel] = useState<string>("a");
  const deck = useMemo(() => {
    const cards = SQUARES.flatMap((s) => [
      { q: `Which image lives on ${s.sq}?`, a: `${s.emoji} ${s.word}`, kind: "atlas" },
      { q: `${s.emoji} ${s.word} – which square is it?`, a: s.sq, kind: "atlas" },
    ]);
    return shuffle(cards).slice(0, 12);
  }, []);
  return (
    <div>
      <H sub="Each square = FILE sound at the START of the word + RANK Major-System consonant at the END. Example: d4 → D … R → “Door”. g6 → G … SH → “Gush”.">The 64-Image Chess Major System</H>
      <div className="flex flex-wrap gap-2 mb-4">
        {(["rules", "table", "board", "cards"] as const).map((t) => (
          <Btn key={t} active={tab === t} onClick={() => setTab(t)}>{{ rules: "📜 Rules", table: "🗂 All 64 images", board: "♟ Board view", cards: "🎴 Flashcards" }[t]}</Btn>
        ))}
      </div>
      {tab === "rules" && (
        <div className="grid md:grid-cols-2 gap-4">
          <Card>
            <h3 className="font-bold text-amber-300 mb-2">Files → starting sound</h3>
            <ul className="space-y-1 text-sm">{Object.entries(FILE_SOUND).map(([f, s]) => <li key={f}><b className="text-white">{f}</b> → word starts with <b className="text-emerald-300">{s}</b></li>)}</ul>
            <p className="text-xs text-slate-400 mt-2">a and e are vowel files: the word begins with the vowel sound A… / E…, and its only consonant is the rank sound.</p>
          </Card>
          <Card>
            <h3 className="font-bold text-amber-300 mb-2">Ranks → ending Major-System consonant</h3>
            <ul className="space-y-1 text-sm">{Object.entries(RANK_SOUND).map(([r, s]) => <li key={r}><b className="text-white">{r}</b> → ends with <b className="text-emerald-300">{s}</b> <span className="text-slate-400">({RANK_HOOK[+r]})</span></li>)}</ul>
          </Card>
          <Card className="md:col-span-2">
            <h3 className="font-bold text-amber-300 mb-2">How to use it</h3>
            <ol className="list-decimal ml-5 space-y-1 text-sm text-slate-200">
              <li>Go to a square on the board, say <b>e4</b>. File e → starts with a vowel “E”. Rank 4 → R. Word: <b>Ear</b> 👂.</li>
              <li>To <i>say</i> a square from an image, peel the word: <b>Beach</b> → B + CH(6) → <b>b6</b>.</li>
              <li>Pieces never change: 🤴 King Midas, 👸 Queen Cleopatra, 🏰 Snow Fortress, 🧙‍♂️ Gandalf the White, 🦄 White Unicorn, ⛄ Snowman (white) and 🧛 Dracula, 🕷️ Spider Queen, 🌋 Black Volcano, 💀 Grim Reaper, 🐎 Black Stallion, 😈 Coal Imp (black).</li>
              <li>A move story = the piece image does something to the destination square's image. e.g. 🦄 leaps onto 🛁 Foam (f3).</li>
            </ol>
          </Card>
        </div>
      )}
      {tab === "table" && (
        <Card className="overflow-x-auto">
          <table className="w-full text-center text-sm min-w-[640px]">
            <thead><tr><th></th>{FILES.map((f) => <th key={f} className="p-1 text-amber-300">{f}</th>)}</tr></thead>
            <tbody>
              {[8, 7, 6, 5, 4, 3, 2, 1].map((r) => (
                <tr key={r}>
                  <th className="text-amber-300 pr-2">{r}</th>
                  {FILES.map((f) => { const s = SQ[f + r]; return (
                    <td key={f} className={`p-1 border border-slate-700 ${s.dark ? "bg-emerald-900/50" : "bg-amber-100/10"}`}>
                      <div className="text-2xl">{s.emoji}</div><div className="font-bold text-white">{s.word}</div><div className="text-xs text-slate-400">{s.sq}</div>
                    </td>); })}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-2 flex gap-2 items-center text-xs text-slate-400"><Tag color="green">dark</Tag> (file+rank even) <Tag>light</Tag> (odd)</div>
        </Card>
      )}
      {tab === "board" && (
        <div className="grid lg:grid-cols-[minmax(0,600px)_1fr] gap-4">
          <Board pieces={{}} labels="both" onSquare={(sq) => setFileSel(sq[0])} maxWidth={620} />
          <Card>
            <h3 className="font-bold text-amber-300 mb-2">Walk a file (tap a square)</h3>
            <p className="text-sm text-slate-300 mb-2">File <b className="text-white">{fileSel}</b>: story chain rank 1 → 8</p>
            <ol className="space-y-1 text-sm">{[1, 2, 3, 4, 5, 6, 7, 8].map((r) => <li key={r}>{r}. {SQ[fileSel + r].emoji} <b>{SQ[fileSel + r].word}</b> <span className="text-slate-400">({fileSel + r})</span></li>)}</ol>
            <p className="text-xs text-slate-400 mt-3">Tip: link the eight words of a file into one story, e.g. file d: Dad (d1) rides a Dune (d2) to a beaver Dam (d3) with a Door (d4)…</p>
          </Card>
        </div>
      )}
      {tab === "cards" && (
        <Flashcards
          cards={deck}
          title="Major System – 12 cards (100% unlocks Level 2)"
          onPerfect={() => completeLevel("atlas")}
        />
      )}
    </div>
  );
}
