import { useEffect, useMemo, useRef, useState } from "react";
import { Chess, type Move } from "chess.js";
import Board, { type Hl } from "./Board";
import { Btn, Card } from "./ui";
import { palaceFor, START_FEN, pieceImg, type PSlot } from "../data/core";
import { fenToMap, stationLine, record, moveEffect } from "../lib/util";
import { sanToSpeech, speakText, stopSpeaking, playAudioFile } from "../lib/speech";
import { playMoveSound, playWrongSound } from "../lib/sound";

interface Props {
  moves: string[];
  notes?: string[];
  sl: PSlot;
  perFull?: boolean; // one palace station per full move (games)
  startFen?: string;
  evals?: (number | null)[];
  kind?: string;
  initialMode?: "learn" | "recall";
  initialSide?: "w" | "b" | "both";
  opponentLabel?: string;
  onPerfect?: () => void;
  audioKey?: string; // e.g. "game-0" -> /audio/chess/voice/game-0-ply-0.mp3
}

export default function LineTrainer({
  moves,
  notes = [],
  sl,
  perFull,
  startFen = START_FEN,
  evals,
  kind = "line",
  initialMode = "learn",
  initialSide = "both",
  opponentLabel = "Stockfish",
  onPerfect,
  audioKey,
}: Props) {
  const verbose = useMemo<Move[]>(() => { const g = new Chess(startFen); return moves.map((s) => g.move(s)); }, [moves, startFen]);
  const nStations = perFull ? Math.ceil(moves.length / 2) : moves.length;
  const palace = useMemo(() => palaceFor(sl, nStations), [sl, nStations]);
  const [mode, setMode] = useState<"learn" | "recall">(initialMode);
  const [side, setSide] = useState<"w" | "b" | "both">(initialSide);
  const [ply, setPly] = useState(0);
  const [sel, setSel] = useState<string | null>(null);
  const [msg, setMsg] = useState("");
  const [mistakes, setMistakes] = useState(0);
  const [hint, setHint] = useState(0);
  const [flip, setFlip] = useState(initialSide === "b");
  const [autoListen, setAutoListen] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const autoListenRef = useRef(false);
  autoListenRef.current = autoListen;

  useEffect(() => {
    return () => {
      autoListenRef.current = false;
      stopSpeaking();
    };
  }, []);

  const fen = ply === 0 ? startFen : verbose[ply - 1].after;
  const game = useMemo(() => new Chess(fen), [fen]);
  const done = ply >= moves.length;
  const turn = game.turn();
  const userTurn = mode === "recall" && !done && (side === "both" || side === turn);

  const checkSquare = useMemo(() => {
    if (!game.inCheck()) return null;
    for (const row of game.board()) {
      for (const p of row) {
        if (p && p.type === "k" && p.color === turn) return p.square;
      }
    }
    return null;
  }, [game, turn]);
  const isMate = game.isCheckmate();
  const perfectFiredRef = useRef(false);

  useEffect(() => {
    if (mode === "recall" && done && mistakes === 0 && !perfectFiredRef.current) {
      perfectFiredRef.current = true;
      onPerfect?.();
    }
    if (!done) perfectFiredRef.current = false;
  }, [mode, done, mistakes, onPerfect]);

  useEffect(() => {
    if (mode === "recall" && !done && !userTurn) {
      const t = setTimeout(() => {
        playMoveSound(verbose[ply]);
        setPly((p) => p + 1);
        setMsg("");
      }, 800);
      return () => clearTimeout(t);
    }
  }, [mode, done, userTurn, ply, verbose]);

  const stopAudio = () => {
    autoListenRef.current = false;
    setAutoListen(false);
    setSpeaking(false);
    stopSpeaking();
  };

  const reset = (m: "learn" | "recall") => {
    stopAudio();
    setMode(m);
    setPly(0);
    setSel(null);
    setMsg("");
    setMistakes(0);
    setHint(0);
  };

  const speakMoveAt = (moveIdx: number, continueAfter: boolean) => {
    const m = verbose[moveIdx];
    if (!m) {
      setSpeaking(false);
      setAutoListen(false);
      return;
    }
    setSpeaking(true);
    playMoveSound(m);
    const moveNum = `${Math.floor(moveIdx / 2) + 1}${moveIdx % 2 === 0 ? "" : ", black"}`;
    const note = notes[moveIdx] ? `${notes[moveIdx]}. ` : "";
    const effect = moveEffect(m);
    const text = `Move ${moveNum}: ${sanToSpeech(m.san)}. ${note}${effect}`;
    const audioSrc = audioKey ? `/audio/chess/voice/${audioKey}-ply-${moveIdx}.mp3` : null;

    const advance = () => {
      if (continueAfter && autoListenRef.current) {
        if (moveIdx + 1 < moves.length) {
          const nextMoveIdx = moveIdx + 1;
          setPly(nextMoveIdx + 1);
          speakMoveAt(nextMoveIdx, true);
        } else {
          setAutoListen(false);
          setSpeaking(false);
        }
      } else {
        setSpeaking(false);
      }
    };
    const fail = () => {
      setAutoListen(false);
      setSpeaking(false);
    };

    if (audioSrc) {
      playAudioFile(audioSrc)
        .then(advance)
        .catch(() => {
          if (continueAfter && !autoListenRef.current) { fail(); return; }
          speakText(text, { onEnd: advance, onError: fail });
        });
      return;
    }
    speakText(text, { onEnd: advance, onError: fail });
  };

  const toggleAutoListen = () => {
    if (autoListen) {
      stopAudio();
      return;
    }
    const startIdx = ply < moves.length ? ply : 0;
    setAutoListen(true);
    autoListenRef.current = true;
    setPly(startIdx + 1);
    speakMoveAt(startIdx, true);
  };
  const hl: Record<string, Hl> = {};
  if (ply > 0) { hl[verbose[ply - 1].from] = "last"; hl[verbose[ply - 1].to] = "last"; }
  if (sel) { hl[sel] = "sel"; game.moves({ square: sel as never, verbose: true }).forEach((m) => { hl[m.to] = "move"; }); }
  if (userTurn && hint >= 1) hl[verbose[ply].from] = "hint";
  if (userTurn && hint >= 2) hl[verbose[ply].to] = "hint";

  const click = (sq: string) => {
    if (!userTurn) return;
    const exp = verbose[ply];
    if (sel && sel !== sq) {
      const legal = game.moves({ square: sel as never, verbose: true }).find((m) => m.to === sq);
      if (legal) {
        if (legal.from === exp.from && legal.to === exp.to && (legal.promotion ?? "") === (exp.promotion ?? "")) {
          playMoveSound(exp);
          record(kind, true);
          setPly(ply + 1);
          setSel(null);
          setHint(0);
          setMsg("✔ " + exp.san);
          return;
        }
        if (legal.from === exp.from && legal.to === exp.to) {
          playMoveSound(exp);
          record(kind, true);
          setPly(ply + 1);
          setSel(null);
          return;
        }
        playWrongSound();
        setMistakes(mistakes + 1);
        record(kind, false);
        setMsg(`✘ ${legal.san} is not the line. Re-walk your palace station and try again.`);
        setSel(null);
        return;
      }
    }
    const p = fenToMap(fen)[sq];
    setSel(p && p[0] === turn ? sq : null);
  };

  const showIdx = ply - 1;
  const last = showIdx >= 0 ? verbose[showIdx] : null;
  const stIdx = (i: number) => (perFull ? Math.floor(i / 2) : i);
  const nextStation = !done ? palace.stations[stIdx(ply)] : null;
  const moveNo = (i: number) => `${Math.floor(i / 2) + 1}${i % 2 === 0 ? "." : "..."}`;

  return (
    <div className="grid lg:grid-cols-[minmax(0,460px)_1fr] gap-4">
      <div>
        <Board
          pieces={fenToMap(fen)}
          onSquare={click}
          highlights={hl}
          checkSquare={checkSquare}
          isMate={isMate}
          flip={flip}
          maxWidth={460}
        />
        <div className="flex flex-wrap gap-2 mt-3">
          <Btn active={mode === "learn"} onClick={() => reset("learn")}>📖 Learn</Btn>
          <Btn active={mode === "recall"} onClick={() => reset("recall")}>🎯 Play vs {opponentLabel}</Btn>
          <Btn onClick={() => setFlip(!flip)}>🔄 Flip</Btn>
        </div>
        {mode === "recall" && (
          <div className="flex flex-wrap gap-1.5 mt-2">
            <Btn
              active={side === "w"}
              onClick={() => {
                setSide("w");
                setFlip(false);
                setPly(0);
                setMistakes(0);
                setHint(0);
                setMsg("");
              }}
            >
              Play White vs {opponentLabel}
            </Btn>
            <Btn
              active={side === "b"}
              onClick={() => {
                setSide("b");
                setFlip(true);
                setPly(0);
                setMistakes(0);
                setHint(0);
                setMsg("");
              }}
            >
              Play Black vs {opponentLabel}
            </Btn>
            <Btn
              active={side === "both"}
              onClick={() => {
                setSide("both");
                setPly(0);
                setMistakes(0);
                setHint(0);
                setMsg("");
              }}
            >
              Both sides
            </Btn>
          </div>
        )}
        {mode === "learn" && (
          <div className="flex flex-wrap gap-2 mt-2">
            <Btn onClick={() => { stopAudio(); setPly(Math.max(0, ply - 1)); }} disabled={ply === 0}>◀ Back</Btn>
            <Btn kind="primary" onClick={() => { stopAudio(); if (ply < moves.length) playMoveSound(verbose[ply]); setPly(Math.min(moves.length, ply + 1)); }} disabled={done}>Next move ▶</Btn>
            <Btn onClick={() => { stopAudio(); setPly(0); }}>⏮</Btn>
            <Btn
              onClick={() => {
                if (speaking && !autoListen) {
                  stopAudio();
                } else if (showIdx >= 0) {
                  setAutoListen(false);
                  autoListenRef.current = false;
                  speakMoveAt(showIdx, false);
                }
              }}
              disabled={showIdx < 0}
              active={speaking && !autoListen}
            >
              {speaking && !autoListen ? "⏹ Stop" : "🔊 Speak"}
            </Btn>
            <Btn kind={autoListen ? "bad" : "base"} onClick={toggleAutoListen}>
              {autoListen ? "⏸ Pause audio" : "▶ Auto-listen"}
            </Btn>
          </div>
        )}
        {mode === "recall" && userTurn && (
          <div className="flex gap-2 mt-2"><Btn onClick={() => setHint(Math.min(2, hint + 1))}>💡 Hint ({hint}/2)</Btn></div>
        )}
      </div>
      <div className="space-y-3">
        <Card>
          <div className="text-xs text-slate-400">Line so far</div>
          <div className="text-sm text-amber-100 leading-7">
            {verbose.slice(0, ply).map((m, i) => (<span key={i} className="mr-1">{i % 2 === 0 && <b className="text-slate-400">{Math.floor(i / 2) + 1}.</b>} <span className={i === ply - 1 ? "bg-amber-500/30 px-1 rounded" : ""}>{m.san}</span></span>))}
            {ply === 0 && <span className="text-slate-500">— start position —</span>}
          </div>
          {mode === "recall" && <div className="text-xs mt-1 text-slate-400">Mistakes: <b className={mistakes ? "text-rose-300" : "text-emerald-300"}>{mistakes}</b></div>}
        </Card>
        {mode === "recall" && !done && (
          <Card className="border-indigo-400/50">
            <div className="text-sm text-indigo-200">
              {userTurn
                ? `Your move (${turn === "w" ? "White" : "Black"}), move ${moveNo(ply)}`
                : `${opponentLabel} replies…`}
            </div>
            {userTurn && nextStation && <div className="text-slate-300 text-sm mt-1">🏛️ Walk to {nextStation.spot} of the {palace.building}. Look at the <b>{nextStation.object}</b> – what was happening there?</div>}
            {msg && <div className={`mt-2 text-sm font-semibold ${msg.startsWith("✔") ? "text-emerald-300" : "text-rose-300"}`}>{msg}</div>}
          </Card>
        )}
        {last && (mode === "learn" || ply > 0) && (
          <Card className="border-amber-400/40">
            <div className="font-bold text-amber-300 text-lg">{moveNo(showIdx)} {last.san} {evals && evals[showIdx] !== null && evals[showIdx] !== undefined && <span className="text-xs text-slate-400 ml-2">eval {(evals[showIdx]! / 100).toFixed(2)}</span>}</div>
            {notes[showIdx] && <div className="text-slate-100 text-sm mt-1">💡 {notes[showIdx]}</div>}
            <div className="text-sky-200 text-sm mt-1">🔍 {moveEffect(last)}</div>
            <div className="text-sm text-fuchsia-200 mt-2">🎬 {stationLine(palace.stations[stIdx(showIdx)].spot, palace.stations[stIdx(showIdx)].object, last)}</div>
            <div className="text-xs text-slate-400 mt-1">The piece here is always {pieceImg(last.color, last.piece).emoji} {pieceImg(last.color, last.piece).name}.</div>
          </Card>
        )}
        {mode === "learn" && !done && nextStation && ply === 0 && (
          <Card><div className="text-sm text-slate-300">Press <b>Next move</b>. Each move is stored at a station of the <b>{palace.building}</b>. First stop: {nextStation.spot}, where {`a ${nextStation.object}`} waits.</div></Card>
        )}
        {done && <Card className="border-emerald-400/50"><div className="text-emerald-300 font-bold">🏁 Line complete{mode === "recall" ? ` with ${mistakes} mistake${mistakes === 1 ? "" : "s"}` : ""}.</div><div className="mt-2"><Btn kind="primary" onClick={() => reset(mode)}>Restart</Btn></div></Card>}
      </div>
    </div>
  );
}
