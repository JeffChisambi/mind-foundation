import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Board, { type Hl } from "./Board";
import { Btn, Card } from "./ui";
import { fenToMap, record } from "../lib/util";
import { shuffle } from "../data/core";

export interface MCQ { q: ReactNode; options: string[]; answer: number; explain?: string; fen?: string; hl?: Record<string, Hl>; kind: string; }
export function mkMC(kind: string, q: ReactNode, correct: string, wrong: string[], explain?: string, fen?: string, hl?: Record<string, Hl>): MCQ {
  const uniq = Array.from(new Set(wrong.filter((w) => w !== correct)));
  const opts = shuffle([correct, ...uniq.slice(0, 3)]);
  return { q, options: opts, answer: opts.indexOf(correct), explain, fen, hl, kind };
}

export function MCQRunner({
  build,
  count = 10,
  title,
  onPerfect,
}: {
  build: () => MCQ[];
  count?: number;
  title?: string;
  onPerfect?: () => void;
}) {
  const [round, setRound] = useState(0);
  const items = useMemo(() => shuffle(build()).slice(0, count), [round]); // eslint-disable-line
  const [i, setI] = useState(0);
  const [sel, setSel] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const firedRef = useRef(false);

  const finished = i >= items.length && items.length > 0;
  const perfect = finished && score === items.length;

  useEffect(() => {
    if (perfect && !firedRef.current) {
      firedRef.current = true;
      onPerfect?.();
    }
  }, [perfect, onPerfect]);

  const restart = () => {
    firedRef.current = false;
    setRound(round + 1);
    setI(0);
    setSel(null);
    setScore(0);
  };
  if (i >= items.length)
    return (
      <Card className="text-center">
        <div className="text-4xl">{perfect ? "🏆" : "🏁"}</div>
        <div className="text-xl font-bold mt-2">
          Score {score} / {items.length} ({items.length ? Math.round((score / items.length) * 100) : 0}%)
        </div>
        <div className="text-slate-300 mb-3">
          {perfect
            ? "100% accuracy achieved! Next level unlocked."
            : "100% accuracy is required to clear this level. Try a new round!"}
        </div>
        <Btn kind="primary" onClick={restart}>New round</Btn>
      </Card>
    );
  const it = items[i];
  const answer = (k: number) => {
    if (sel !== null) return;
    setSel(k);
    const ok = k === it.answer; if (ok) setScore(score + 1);
    record(it.kind, ok);
  };
  return (
    <Card>
      <div className="flex justify-between text-xs text-slate-400 mb-2"><span>{title}</span><span>Question {i + 1}/{items.length} · score {score}</span></div>
      {it.fen && <div className="mb-3"><Board pieces={fenToMap(it.fen)} highlights={it.hl} maxWidth={340} /></div>}
      <div className="font-semibold text-lg mb-3 text-white">{it.q}</div>
      <div className="grid gap-2">
        {it.options.map((o, k) => {
          const st = sel === null ? "bg-slate-700 hover:bg-slate-600" : k === it.answer ? "bg-emerald-600" : k === sel ? "bg-rose-600" : "bg-slate-700 opacity-60";
          return <button key={k} onClick={() => answer(k)} className={`text-left px-3 py-2 rounded-xl text-sm ${st}`}>{o}</button>;
        })}
      </div>
      {sel !== null && (
        <div className="mt-3 text-sm">
          <div className={sel === it.answer ? "text-emerald-300 font-bold" : "text-rose-300 font-bold"}>{sel === it.answer ? "✔ Correct!" : "✘ Not quite."}</div>
          {it.explain && <div className="text-slate-300 mt-1">{it.explain}</div>}
          <div className="mt-3"><Btn kind="primary" onClick={() => { setI(i + 1); setSel(null); }}>Next ▶</Btn></div>
        </div>
      )}
    </Card>
  );
}

export interface FlashCard { q: string; a: string; kind?: string; }
export function Flashcards({
  cards,
  title,
  onPerfect,
}: {
  cards: FlashCard[];
  title?: string;
  onPerfect?: () => void;
}) {
  const [round, setRound] = useState(0);
  const deck = useMemo(() => shuffle(cards), [round, cards]);
  const [i, setI] = useState(0);
  const [show, setShow] = useState(false);
  const [good, setGood] = useState(0);
  const [missed, setMissed] = useState<FlashCard[]>([]);
  const [pool, setPool] = useState<FlashCard[] | null>(null);
  const firedRef = useRef(false);
  const d = pool ?? deck;

  const finished = i >= d.length && d.length > 0;
  const perfect = finished && good === d.length && pool === null;

  useEffect(() => {
    if (perfect && !firedRef.current) {
      firedRef.current = true;
      onPerfect?.();
    }
  }, [perfect, onPerfect]);

  const reset = (p: FlashCard[] | null) => {
    if (!p) firedRef.current = false;
    setPool(p);
    setI(0);
    setShow(false);
    setGood(0);
    setMissed([]);
    if (!p) setRound(round + 1);
  };
  if (i >= d.length)
    return (
      <Card className="text-center">
        <div className="text-4xl">{perfect ? "🏆" : "🎴"}</div>
        <div className="text-xl font-bold mt-2">
          Knew {good} / {d.length}
        </div>
        {perfect && (
          <div className="text-sm text-[var(--chess-accent)] font-semibold mt-1">
            100% accuracy achieved! Next level unlocked.
          </div>
        )}
        <div className="flex gap-2 justify-center mt-3 flex-wrap">
          {missed.length > 0 && <Btn kind="bad" onClick={() => reset(shuffle(missed))}>Retry the {missed.length} missed</Btn>}
          <Btn kind="primary" onClick={() => reset(null)}>Reshuffle everything</Btn>
        </div>
      </Card>
    );
  const c = d[i];
  const grade = (ok: boolean) => { record(c.kind || "cards", ok); if (ok) setGood(good + 1); else setMissed([...missed, c]); setI(i + 1); setShow(false); };
  return (
    <Card>
      <div className="flex justify-between text-xs text-slate-400 mb-2"><span>{title}</span><span>Card {i + 1}/{d.length}</span></div>
      <div className="min-h-[90px] text-lg font-semibold text-white whitespace-pre-line">{c.q}</div>
      {show ? (
        <>
          <div className="mt-3 p-3 rounded-xl bg-emerald-900/40 border border-emerald-500/40 text-emerald-100 whitespace-pre-line">{c.a}</div>
          <div className="flex gap-2 mt-3"><Btn kind="good" onClick={() => grade(true)}>✔ I knew it</Btn><Btn kind="bad" onClick={() => grade(false)}>✘ Missed</Btn></div>
        </>
      ) : (
        <div className="mt-3"><Btn kind="primary" onClick={() => setShow(true)}>Reveal answer</Btn></div>
      )}
    </Card>
  );
}
