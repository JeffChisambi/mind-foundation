import { useMemo, useState } from "react";
import Board, { type Hl } from "../components/Board";
import { Btn, Card, H } from "../components/ui";
import { ALL_SQ, SQ, SQUARES, shuffle } from "../data/core";
import { bumpWeak, readWeak, record } from "../lib/util";
import { useLevels } from "../lib/levels";

type Mode = "img2click" | "code2click" | "sq2img" | "sq2code" | "img2code" | "code2img";
const MODES: { id: Mode; label: string }[] = [
  { id: "img2click", label: "🖼 Image → point on board" },
  { id: "code2click", label: "🔤 Code (d4) → point on board" },
  { id: "sq2img", label: "📍 Square → name the image" },
  { id: "sq2code", label: "📍 Square → name the code" },
  { id: "img2code", label: "🖼 Image → type the code" },
  { id: "code2img", label: "🔤 Code → name the image" },
];

function pickSquare(): string {
  const w = readWeak();
  const pool: string[] = [];
  ALL_SQ.forEach((s) => { const n = 1 + Math.min(6, w[s] || 0); for (let i = 0; i < n; i++) pool.push(s); });
  return pool[Math.floor(Math.random() * pool.length)];
}

export default function SquareDrills() {
  const { completeLevel } = useLevels();
  const [mode, setMode] = useState<Mode>("img2click");
  const [target, setTarget] = useState(pickSquare);
  const [hl, setHl] = useState<Record<string, Hl>>({});
  const [fb, setFb] = useState<{ ok: boolean; text: string } | null>(null);
  const [score, setScore] = useState({ ok: 0, total: 0, streak: 0, best: 0 });
  const [text, setText] = useState("");
  const [coords, setCoords] = useState(true);
  const [picked, setPicked] = useState<string | null>(null);

  const options = useMemo(() => {
    if (mode !== "sq2img" && mode !== "code2img") return [];
    const others = shuffle(SQUARES.filter((s) => s.sq !== target)).slice(0, 5).map((s) => s.sq);
    return shuffle([target, ...others]);
  }, [mode, target]);

  const answer = (ok: boolean, detail: string) => {
    record("squares", ok);
    bumpWeak(target, ok);
    setFb({ ok, text: ok ? `✔ Correct! ${detail}` : `✘ ${detail}` });
    setScore((s) => {
      const nextStreak = ok ? s.streak + 1 : 0;
      if (nextStreak >= 10) completeLevel("squares");
      return {
        ok: s.ok + (ok ? 1 : 0),
        total: s.total + 1,
        streak: nextStreak,
        best: Math.max(s.best, nextStreak),
      };
    });
  };
  const next = () => { setTarget(pickSquare()); setHl({}); setFb(null); setText(""); setPicked(null); };
  const info = SQ[target];
  const full = `${info.emoji} ${info.word} = ${info.sq}`;

  const onBoard = (sq: string) => {
    if (fb) return;
    if (mode !== "img2click" && mode !== "code2click") return;
    const ok = sq === target;
    setHl(ok ? { [sq]: "good" } : { [sq]: "bad", [target]: "hint" });
    answer(ok, ok ? full : `That was ${sq} (${SQ[sq].word}). The answer is ${full}.`);
  };
  const submitText = () => {
    if (fb || !text.trim()) return;
    const v = text.trim().toLowerCase();
    if (mode === "sq2code" || mode === "img2code") { const ok = v === target; answer(ok, ok ? full : `Answer: ${full}`); }
  };
  const pickOpt = (s: string) => { if (fb) return; setPicked(s); const ok = s === target; answer(ok, ok ? full : `Answer: ${full}`); };

  const showHl: Record<string, Hl> = { ...hl };
  if ((mode === "sq2img" || mode === "sq2code") && !fb) showHl[target] = "mark";
  if (fb && (mode === "sq2img" || mode === "sq2code" || mode === "img2code" || mode === "code2img")) showHl[target] = fb.ok ? "good" : "bad";

  return (
    <div>
      <H sub="Slow squares come back more often. Aim for instant recall (under 2 seconds).">Square Drills</H>
      <div className="flex flex-wrap gap-2 mb-3">
        {MODES.map((m) => <Btn key={m.id} active={mode === m.id} onClick={() => { setMode(m.id); next(); }}>{m.label}</Btn>)}
        <Btn onClick={() => setCoords(!coords)}>{coords ? "Hide coordinates" : "Show coordinates"}</Btn>
      </div>
      <div className="grid lg:grid-cols-[minmax(0,540px)_1fr] gap-4">
        <Board pieces={{}} labels={coords ? "coords" : "none"} onSquare={onBoard} highlights={showHl} maxWidth={540} />
        <div className="space-y-3">
          <Card>
            <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
              <span>Score {score.ok}/{score.total} · streak {score.streak} · best {score.best}</span>
              <span className="font-bold text-[var(--chess-accent)]">Goal: {Math.min(10, score.streak)}/10 streak</span>
            </div>
            <div className="mt-2 text-center">
              {mode === "img2click" && <div><div className="text-6xl">{info.emoji}</div><div className="text-3xl font-extrabold text-white">{info.word}</div><div className="text-slate-400 text-sm mt-1">Tap its square.</div></div>}
              {mode === "code2click" && <div><div className="text-6xl font-extrabold text-white">{info.sq}</div><div className="text-slate-400 text-sm mt-1">Tap the square (picture its image).</div></div>}
              {(mode === "sq2img" || mode === "sq2code") && <div><div className="text-xl text-white">The glowing square is…</div><div className="text-slate-400 text-sm">{mode === "sq2img" ? "Which image lives there?" : "Type its code (e.g. d4)."}</div></div>}
              {mode === "img2code" && <div><div className="text-6xl">{info.emoji}</div><div className="text-3xl font-extrabold text-white">{info.word}</div><div className="text-slate-400 text-sm mt-1">Type the code.</div></div>}
              {mode === "code2img" && <div><div className="text-6xl font-extrabold text-white">{info.sq}</div><div className="text-slate-400 text-sm mt-1">Which image lives there?</div></div>}
            </div>
            {(mode === "sq2code" || mode === "img2code") && (
              <div className="flex gap-2 mt-3">
                <input autoFocus value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (fb ? next() : submitText())} placeholder="e.g. d4" className="flex-1 rounded-xl bg-slate-900 border border-slate-600 px-3 py-2 text-white" />
                <Btn kind="primary" onClick={() => (fb ? next() : submitText())}>{fb ? "Next" : "Check"}</Btn>
              </div>
            )}
            {(mode === "sq2img" || mode === "code2img") && (
              <div className="grid grid-cols-3 gap-2 mt-3">
                {options.map((s) => (
                  <button key={s} onClick={() => pickOpt(s)} className={`rounded-xl p-2 text-center border ${fb ? (s === target ? "bg-emerald-600 border-emerald-300" : s === picked ? "bg-rose-600 border-rose-300" : "bg-slate-800 border-slate-700 opacity-60") : "bg-slate-800 border-slate-600 hover:bg-slate-700"}`}>
                    <div className="text-3xl">{SQ[s].emoji}</div><div className="text-sm font-bold">{SQ[s].word}</div>
                  </button>
                ))}
              </div>
            )}
            {fb && (
              <div className="mt-3">
                <div className={`font-semibold ${fb.ok ? "text-emerald-300" : "text-rose-300"}`}>{fb.text}</div>
                <div className="mt-2"><Btn kind="primary" onClick={next}>Next ▶</Btn></div>
              </div>
            )}
          </Card>
          <Card><div className="text-xs text-slate-400">Why “{info.word}” for {info.sq}? File {info.file} → {info.file.toUpperCase()}… sound at the start; rank {info.rank} ends with the Major-System consonant for {info.rank}.</div></Card>
        </div>
      </div>
    </div>
  );
}
