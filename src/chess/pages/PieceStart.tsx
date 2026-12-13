import { useState } from "react";
import type { Color, PieceSymbol } from "chess.js";
import Board, { type Hl } from "../components/Board";
import { MonsterPiece } from "../components/SwampPieces";
import PalaceView from "../components/PalaceView";
import { MCQRunner, mkMC } from "../components/Quiz";
import { Btn, Card, H } from "../components/ui";
import { ALL_SQ, FILES, PIECES, PIECE_KEYS, START, START_STORIES, shuffle, pick, slot, sqLabel } from "../data/core";
import { getPieceUrl } from "../data/pieceAssets";
import { useChessTheme } from "../lib/theme";
import { record } from "../lib/util";
import { useLevels } from "../lib/levels";

const GROUPS: { title: string; squares: string[] }[] = [
  { title: "White army – back rank", squares: FILES.map((f) => f + 1) },
  { title: "White army – pawns", squares: FILES.map((f) => f + 2) },
  { title: "Black army – pawns", squares: FILES.map((f) => f + 7) },
  { title: "Black army – back rank", squares: FILES.map((f) => f + 8) },
];

function WhereDrill() {
  const { pieceTheme } = useChessTheme();
  const [key, setKey] = useState(() => pick(PIECE_KEYS));
  const [hl, setHl] = useState<Record<string, Hl>>({});
  const [msg, setMsg] = useState("");
  const starts = ALL_SQ.filter((s) => START[s] === key);
  const next = () => { setKey(pick(PIECE_KEYS)); setHl({}); setMsg(""); };
  const click = (sq: string) => {
    if (msg) return;
    const ok = starts.includes(sq);
    record("pieceWhere", ok);
    const h: Record<string, Hl> = {}; starts.forEach((s) => (h[s] = "good")); if (!ok) h[sq] = "bad";
    setHl(h); setMsg(ok ? `✔ Yes! ${starts.map(sqLabel).join(" and ")}.` : `✘ ${PIECES[key].name} starts on ${starts.join(" or ")} (${starts.map(sqLabel).join(" / ")}).`);
  };
  const pieceUrl = getPieceUrl(pieceTheme, key);
  return (
    <div className="grid lg:grid-cols-[minmax(0,500px)_1fr] gap-4">
      <Board pieces={{}} onSquare={click} highlights={hl} maxWidth={500} />
      <Card>
        <div className="text-xs text-slate-400">Point to a starting square of…</div>
        {pieceTheme === "swamp" ? (
          <div className="mt-2 h-12 w-12">
            <MonsterPiece color={PIECES[key].color as Color} type={PIECES[key].type as PieceSymbol} />
          </div>
        ) : pieceUrl ? (
          <img src={pieceUrl} alt={PIECES[key].name} className="mt-2 h-12 w-12 object-contain" />
        ) : (
          <div className="text-5xl mt-2">{PIECES[key].glyph}</div>
        )}
        <div className="text-xl font-bold text-white">{PIECES[key].name}</div>
        <div className="text-sm text-slate-400 mt-1">{PIECES[key].hook}</div>
        {msg && <div className="mt-3 text-sm font-semibold">{msg}</div>}
        {msg && <div className="mt-2"><Btn kind="primary" onClick={next}>Next ▶</Btn></div>}
      </Card>
    </div>
  );
}

function SetupDrill({ onPerfect }: { onPerfect: () => void }) {
  const { pieceTheme } = useChessTheme();
  const [map, setMap] = useState<Record<string, string>>({});
  const [brush, setBrush] = useState<string>("wr");
  const [hl, setHl] = useState<Record<string, Hl>>({});
  const [msg, setMsg] = useState("");
  const click = (sq: string) => {
    const m = { ...map };
    if (m[sq] === brush) delete m[sq]; else m[sq] = brush;
    setMap(m); setHl({}); setMsg("");
  };
  const check = () => {
    const h: Record<string, Hl> = {}; let bad = 0;
    ALL_SQ.forEach((s) => { if ((map[s] || "") !== (START[s] || "")) { h[s] = "bad"; bad++; } });
    setHl(h); setMsg(bad === 0 ? "🎉 Perfect set-up! Level 3 cleared!" : `${bad} square(s) wrong or missing (red).`);
    record("pieceSetup", bad === 0);
    if (bad === 0) onPerfect();
  };
  return (
    <div className="grid lg:grid-cols-[minmax(0,500px)_1fr] gap-4">
      <Board pieces={map} onSquare={click} highlights={hl} maxWidth={500} />
      <Card>
        <div className="text-sm text-slate-300 mb-2">Choose a piece, then tap squares to place it (tap again to remove). Build the starting position from memory.</div>
        <div className="grid grid-cols-6 gap-2">
          {PIECE_KEYS.map((k) => {
            const url = getPieceUrl(pieceTheme, k);
            return (
              <button
                key={k}
                onClick={() => setBrush(k)}
                className={`flex items-center justify-center rounded-xl p-1.5 ${brush === k ? "bg-amber-400 text-slate-950" : "bg-slate-700 hover:bg-slate-600"}`}
                title={PIECES[k].name}
              >
                {pieceTheme === "swamp" ? (
                  <div className="h-8 w-8">
                    <MonsterPiece color={PIECES[k].color as Color} type={PIECES[k].type as PieceSymbol} />
                  </div>
                ) : url ? (
                  <img src={url} alt={PIECES[k].name} className="h-8 w-8 object-contain" />
                ) : (
                  <span className="text-2xl leading-none">{PIECES[k].glyph}</span>
                )}
              </button>
            );
          })}
        </div>
        <div className="text-xs text-slate-400 mt-2">Brush: {PIECES[brush].name}</div>
        <div className="flex gap-2 mt-3 flex-wrap">
          <Btn kind="primary" onClick={check}>Check</Btn>
          <Btn onClick={() => { setMap({ ...START }); setMsg("Here is the answer."); setHl({}); }}>Reveal</Btn>
          <Btn kind="bad" onClick={() => { setMap({}); setHl({}); setMsg(""); }}>Clear</Btn>
        </div>
        {msg && <div className="mt-2 font-semibold text-amber-200">{msg}</div>}
      </Card>
    </div>
  );
}

export default function PieceStart() {
  const { completeLevel } = useLevels();
  const [tab, setTab] = useState<"learn" | "where" | "what" | "setup">("learn");
  const build = () => {
    const sqs = shuffle(ALL_SQ.filter((s) => START[s]));
    return sqs.map((s) => {
      const p = START[s];
      return mkMC("pieceWhat", <span>Which piece starts on <b>{s}</b> ({sqLabel(s)})?</span>, `${PIECES[p].emoji} ${PIECES[p].name}`, shuffle(PIECE_KEYS.filter((k) => k !== p)).map((k) => `${PIECES[k].emoji} ${PIECES[k].name}`), START_STORIES[s]);
    });
  };
  return (
    <div>
      <H sub="Memorise the 32 start squares with stories. Each piece always keeps the same image; only the square image changes.">Where Every Piece Begins</H>
      <div className="flex flex-wrap gap-2 mb-4">
        <Btn active={tab === "learn"} onClick={() => setTab("learn")}>📖 Story palaces</Btn>
        <Btn active={tab === "where"} onClick={() => setTab("where")}>🎯 Piece → square</Btn>
        <Btn active={tab === "what"} onClick={() => setTab("what")}>❓ Square → piece</Btn>
        <Btn active={tab === "setup"} onClick={() => setTab("setup")}>🧩 Build the board</Btn>
      </div>
      {tab === "learn" && (
        <div className="space-y-4">
          <Card>
            <div className="grid md:grid-cols-2 gap-2 text-sm">
              {Object.values(PIECES).map((p) => <div key={p.key} className="flex gap-2"><span className="text-2xl">{p.emoji}</span><div><b className="text-white">{p.name}</b><div className="text-slate-400 text-xs">{p.hook}</div></div></div>)}
            </div>
            <div className="mt-3 text-sm text-amber-200">Rules to anchor: queens on their own colour (white queen d1 light, black queen d8 dark). Kings face each other on the e-file. Rooks in corners, then knights, then bishops, then Q & K. Bishops stand next to the royals.</div>
          </Card>
          {GROUPS.map((g, i) => (
            <PalaceView key={g.title} sl={slot("misc", 26 + i)} title={g.title} items={g.squares.map((s) => ({ label: `${s} · ${sqLabel(s)}`, text: START_STORIES[s] }))} />
          ))}
        </div>
      )}
      {tab === "where" && <WhereDrill />}
      {tab === "what" && (
        <MCQRunner build={build} count={12} title="Square → piece" onPerfect={() => completeLevel("pieces")} />
      )}
      {tab === "setup" && <SetupDrill onPerfect={() => completeLevel("pieces")} />}
    </div>
  );
}
