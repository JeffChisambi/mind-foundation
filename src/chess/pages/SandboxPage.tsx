import { useEffect, useMemo, useRef, useState } from "react";
import { Chess, type Color, type Move, type PieceSymbol, type Square } from "chess.js";
import Board, { type Hl, type MoveBadgeType } from "../components/Board";
import { Btn, Card, H, Tag } from "../components/ui";
import { PIECES, PIECE_KEYS, START_FEN } from "../data/core";
import { getPieceUrl } from "../data/pieceAssets";
import { useChessTheme } from "../lib/theme";
import { MonsterPiece } from "../components/SwampPieces";
import { fenToMap, mapToFen, moveEffect } from "../lib/util";
import { playMoveSound, playWrongSound } from "../lib/sound";
import { speakText, stopSpeaking, unlockSpeech, playAudioFile, sanToSpeech } from "../lib/speech";
import { StockfishEngine, parseUci, scoreToCp } from "../lib/stockfish";
import { detectOpening, type OpeningMatch } from "../lib/openingDetect";
import { coachCommentForMove, openingComment, type CoachComment } from "../lib/coach";

type Mode = "play" | "setup" | "coach";

type CoachLogEntry = {
  id: number;
  tone: CoachComment["tone"];
  text: string;
  who: "coach" | "system";
};

export default function SandboxPage() {
  const { pieceTheme } = useChessTheme();
  const [mode, setMode] = useState<Mode>("play");
  const [game, setGame] = useState(() => new Chess());
  const [fen, setFen] = useState(START_FEN);
  const [history, setHistory] = useState<Move[]>([]);
  const [sel, setSel] = useState<string | null>(null);
  const [flip, setFlip] = useState(false);
  const [labels, setLabels] = useState<"coords" | "both" | "word" | "none">("coords");
  const [promo, setPromo] = useState<{ from: Square; to: Square } | null>(null);

  // Free setup state
  const [setupMap, setSetupMap] = useState<Record<string, string>>(() => fenToMap(START_FEN));
  const [brush, setBrush] = useState<string>("wq");
  const [setupTurn, setSetupTurn] = useState<"w" | "b">("w");
  const [msg, setMsg] = useState("");

  // Coach state
  const [coachSide, setCoachSide] = useState<"w" | "b">("w"); // the human plays this side
  const [coachThinking, setCoachThinking] = useState(false);
  const [coachVoice, setCoachVoice] = useState(true);
  const [coachLog, setCoachLog] = useState<CoachLogEntry[]>([]);
  const [openingMatch, setOpeningMatch] = useState<OpeningMatch | null>(null);
  const [moveBadge, setMoveBadge] = useState<{ sq: string; type: MoveBadgeType; key: number } | null>(null);
  const badgeKeyRef = useRef(0);

  const engineRef = useRef<StockfishEngine | null>(null);
  const gameRef = useRef(game);
  gameRef.current = game;
  const coachSideRef = useRef(coachSide);
  coachSideRef.current = coachSide;
  const coachVoiceRef = useRef(coachVoice);
  coachVoiceRef.current = coachVoice;
  const historyRef = useRef(history);
  historyRef.current = history;
  const openingRef = useRef<OpeningMatch | null>(openingMatch);
  openingRef.current = openingMatch;
  const lastEvalRef = useRef<number | null>(0); // white-perspective cp at start
  const logIdRef = useRef(0);
  const busyRef = useRef(false);
  const speakSeqIdRef = useRef(0);

  const pieces = useMemo(() => (mode === "play" || mode === "coach" ? fenToMap(fen) : setupMap), [mode, fen, setupMap]);

  const ensureEngine = () => {
    if (!engineRef.current) engineRef.current = new StockfishEngine();
    return engineRef.current;
  };

  useEffect(() => {
    return () => {
      stopSpeaking();
      if (engineRef.current) {
        engineRef.current.destroy();
        engineRef.current = null;
      }
    };
  }, []);

  // Warm the engine when entering coach mode.
  useEffect(() => {
    if (mode === "coach") {
      const e = ensureEngine();
      e.init().catch(() => {
        /* will report on first move */
      });
    }
  }, [mode]);

  const pushCoachLog = (text: string, tone: CoachComment["tone"] = "info", who: "coach" | "system" = "coach") => {
    logIdRef.current += 1;
    const entry: CoachLogEntry = { id: logIdRef.current, tone, text, who };
    setCoachLog((prev) => [...prev.slice(-40), entry]);
  };

  const clipFor = (quality: CoachComment["quality"] | undefined, by: "user" | "coach", isMate: boolean, openingChanged: boolean) => {
    if (isMate) return "/audio/chess/coach/checkmate.mp3";
    if (openingChanged) return "/audio/chess/coach/opening.mp3";
    if (by === "coach") return "/audio/chess/coach/coach-move.mp3";
    switch (quality) {
      case "best": return "/audio/chess/coach/best.mp3";
      case "great": return "/audio/chess/coach/great.mp3";
      case "inaccuracy": return "/audio/chess/coach/inaccuracy.mp3";
      case "mistake": return "/audio/chess/coach/mistake.mp3";
      case "blunder": return "/audio/chess/coach/blunder.mp3";
      case "good":
      case "book":
      default: return "/audio/chess/coach/good.mp3";
    }
  };

  const speakCoachSeq = async (parts: Array<{ clip?: string | null; detail?: string }>) => {
    if (!coachVoiceRef.current) return;
    const myId = ++speakSeqIdRef.current;
    stopSpeaking();
    for (const part of parts) {
      if (!coachVoiceRef.current || speakSeqIdRef.current !== myId) return;
      let played = false;
      if (part.clip) {
        try {
          await playAudioFile(part.clip);
          played = true;
        } catch {
          played = false;
        }
      }
      if (!coachVoiceRef.current || speakSeqIdRef.current !== myId) return;
      const detail = (part.detail || "").trim();
      if (detail) {
        // If the custom clip played, follow with the short move-specific detail.
        // If no clip played, speak the detail as the fallback.
        await new Promise<void>((resolve) => {
          speakText(detail, { rate: 0.96, pitch: 1.02, onEnd: resolve, onError: () => resolve() });
        });
      } else if (!played) {
        // Nothing to play at all.
      }
    }
  };

  const hl: Record<string, Hl> = {};
  if (mode === "play" || mode === "coach") {
    if (history.length > 0) {
      const last = history[history.length - 1];
      hl[last.from] = "last";
      hl[last.to] = "last";
    }
    if (sel) {
      hl[sel] = "sel";
      for (const m of game.moves({ square: sel as Square, verbose: true })) {
        hl[m.to] = "move";
      }
    }
  }

  const checkSquare = useMemo(() => {
    if (mode !== "play" && mode !== "coach") return null;
    if (!game.inCheck()) return null;
    const turn = game.turn();
    for (const row of game.board()) {
      for (const p of row) {
        if (p && p.type === "k" && p.color === turn) return p.square;
      }
    }
    return null;
  }, [mode, game, fen]);

  const isMate = (mode === "play" || mode === "coach") && game.isCheckmate();

  const captured = useMemo(() => {
    const cap: Record<"w" | "b", PieceSymbol[]> = { w: [], b: [] };
    const order: PieceSymbol[] = ["q", "r", "b", "n", "p"];
    const vals: Record<PieceSymbol, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
    for (const m of history) {
      if (m.captured) cap[m.color === "w" ? "b" : "w"].push(m.captured);
    }
    cap.w.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    cap.b.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    const wScore = cap.b.reduce((s, p) => s + vals[p], 0);
    const bScore = cap.w.reduce((s, p) => s + vals[p], 0);
    return { cap, lead: wScore - bScore };
  }, [history]);

  const statusText = isMate
    ? `Checkmate — ${game.turn() === "w" ? "Black" : "White"} wins!`
    : game.isStalemate()
      ? "Draw by stalemate"
      : game.isDraw()
        ? "Draw"
        : `${game.turn() === "w" ? "White" : "Black"} to move${game.inCheck() ? " — Check!" : ""}`;

  const coachStatusText = coachThinking
    ? "Coach is thinking..."
    : isMate
      ? `Checkmate — ${game.turn() === "w" ? "Black" : "White"} wins!`
      : game.isStalemate()
        ? "Draw by stalemate"
        : game.isDraw()
          ? "Draw"
          : game.turn() === coachSide
            ? "Your move"
            : "Coach is preparing a move...";

  const resetPlayGame = () => {
    const fresh = new Chess();
    setGame(fresh);
    gameRef.current = fresh;
    setFen(fresh.fen());
    setHistory([]);
    historyRef.current = [];
    setSel(null);
    setPromo(null);
    setMsg("");
    setCoachLog([]);
    setOpeningMatch(null);
    openingRef.current = null;
    lastEvalRef.current = 0;
    busyRef.current = false;
    setMoveBadge(null);
    if (engineRef.current) { engineRef.current.clearQueue(); engineRef.current.stop(); }
    speakSeqIdRef.current++;
    stopSpeaking();
  };

  const startCoachGame = (userSide: "w" | "b") => {
    unlockSpeech();
    resetPlayGame();
    setCoachSide(userSide);
    coachSideRef.current = userSide;
    setFlip(userSide === "b");
    setMode("coach");
    busyRef.current = false;
    const greeting = openingComment(null, []);
    pushCoachLog(greeting, "info");

    if (userSide === "b") {
      // Coach plays white first: greeting then coach move.
      void (async () => {
        const reply = await coachMakeMove(new Chess(), [], 0);
        if (!coachVoiceRef.current) return;
        const parts: Array<{ clip?: string | null; detail?: string }> = [
          { clip: "/audio/chess/coach/greeting.mp3", detail: "" },
        ];
        if (reply) {
          const detail = reply.moveSan ? `I played ${sanToSpeech(reply.moveSan)}.` : reply.text;
          parts.push({ clip: clipFor(reply.quality, "coach", reply.text.toLowerCase().includes("checkmate"), false), detail });
        }
        void speakCoachSeq(parts);
      })();
    } else {
      if (coachVoiceRef.current) {
        void speakCoachSeq([{ clip: "/audio/chess/coach/greeting.mp3", detail: "" }]);
      }
    }
  };

  const pickFallbackMove = (g: Chess): string | null => {
    const moves = g.moves({ verbose: true });
    if (moves.length === 0) return null;
    const scored = moves.map((m) => {
      let s = Math.random() * 10;
      if (m.captured) s += 5;
      if (m.san.includes("+")) s += 3;
      if (m.san.includes("#")) s += 100;
      if (["d4", "e4", "d5", "e5", "Nf3", "Nc3", "Nf6", "Nc6", "c4", "c5"].includes(m.san)) s += 2;
      if (m.san.startsWith("O-O")) s += 2;
      return { m, s };
    });
    scored.sort((a, b) => b.s - a.s);
    const top = scored.slice(0, Math.min(5, scored.length));
    const pick = top[Math.floor(Math.random() * top.length)].m;
    return `${pick.from}${pick.to}${pick.promotion ?? ""}`;
  };

  const coachMakeMove = async (g: Chess, _hist: Move[], evalBeforeCp: number | null): Promise<CoachComment | null> => {
    if (busyRef.current) return null;
    busyRef.current = true;
    setCoachThinking(true);
    try {
      let uci: string | null = null;
      let evalAfterCp: number | null = evalBeforeCp;

      try {
        const engine = ensureEngine();
        const result = await engine.analyze(g.fen(), { movetime: 700 });
        uci = result.bestMove;
        evalAfterCp = scoreToCp(result.score, g.turn()) ?? evalBeforeCp;
      } catch (err) {
        console.warn("Engine unavailable, using fallback move", err);
        uci = pickFallbackMove(g);
        evalAfterCp = evalBeforeCp;
      }

      const parsed = parseUci(uci || "");
      if (!parsed) {
        busyRef.current = false;
        setCoachThinking(false);
        return null;
      }
      // Apply the move on the actual game ref (may have been reset? check).
      const current = gameRef.current;
      if (current.fen() !== g.fen()) {
        // stale
        busyRef.current = false;
        setCoachThinking(false);
        return null;
      }
      const mv = current.move({ from: parsed.from as Square, to: parsed.to as Square, promotion: parsed.promotion as PieceSymbol | undefined });
      if (!mv) {
        busyRef.current = false;
        setCoachThinking(false);
        return null;
      }
      playMoveSound(mv);
      const newFen = current.fen();
      const newHist = current.history({ verbose: true });
      gameRef.current = current;
      setGame(current);
      setFen(newFen);
      setHistory([...newHist]);
      historyRef.current = newHist;

      // Detect opening
      const sanMoves = newHist.map((m) => m.san);
      const prevOpening = openingRef.current;
      const newOpening = detectOpening(sanMoves);
      const openingChanged = !!newOpening && (!prevOpening || newOpening.name !== prevOpening.name);
      if (newOpening) {
        openingRef.current = newOpening;
        setOpeningMatch(newOpening);
      }

      const comment = coachCommentForMove({
        move: mv,
        by: "coach",
        evalBeforeCp,
        evalAfterCp,
        bestMoveUci: uci,
        opening: newOpening,
        openingChanged,
        plyIndex: newHist.length - 1,
        isGameOver: current.isGameOver(),
        isCheckmate: current.isCheckmate(),
        isDraw: current.isDraw() || current.isStalemate(),
      });
      comment.moveSan = mv.san;
      comment.by = "coach";

      const badgeType: MoveBadgeType | null =
        comment.quality === "best" ? "brilliant" :
        comment.quality === "great" ? "great" :
        comment.quality === "blunder" ? "blunder" :
        comment.quality === "mistake" ? "mistake" :
        comment.quality === "inaccuracy" ? "inaccuracy" : null;
      if (badgeType) {
        badgeKeyRef.current += 1;
        setMoveBadge({ sq: mv.to, type: badgeType, key: badgeKeyRef.current });
      }

      lastEvalRef.current = evalAfterCp;
      pushCoachLog(comment.text, comment.tone);
      return comment;
    } catch (e) {
      console.error("Coach move error", e);
      // Last-resort: try a random legal move so the coach still plays.
      try {
        const current = gameRef.current;
        if (current.fen() === g.fen()) {
          const fallback = pickFallbackMove(current);
          const parsed = parseUci(fallback || "");
          if (parsed) {
            const mv = current.move({ from: parsed.from as Square, to: parsed.to as Square, promotion: parsed.promotion as PieceSymbol | undefined });
            if (mv) {
              playMoveSound(mv);
              const newHist = current.history({ verbose: true });
              gameRef.current = current;
              setGame(current);
              setFen(current.fen());
              setHistory([...newHist]);
              historyRef.current = newHist;
              const text = `I'll play ${mv.san}. Let's keep going.`;
              pushCoachLog(text, "info");
              return { text, tone: "info" };
            }
          }
        }
      } catch { /* ignore */ }
      const msg = "I couldn't make a move just now. You can keep playing or reset the game.";
      pushCoachLog(msg, "warn");
      return { text: msg, tone: "warn" };
    } finally {
      busyRef.current = false;
      setCoachThinking(false);
    }
  };

  const handleUserMoveInCoach = async (mv: Move, fenBefore: string, histAfter: Move[]) => {
    // Evaluate the position after the user's move and comment.
    const engine = ensureEngine();
    const sanMoves = histAfter.map((m) => m.san);
    const prevOpening = openingRef.current;
    const newOpening = detectOpening(sanMoves);
    const openingChanged = !!newOpening && (!prevOpening || newOpening.name !== prevOpening.name);
    if (newOpening) {
      openingRef.current = newOpening;
      setOpeningMatch(newOpening);
    }

    let evalAfterCp: number | null = lastEvalRef.current;
    let bestMoveUci: string | null = null;

    try {
      // Ask engine for best move from the position BEFORE the user's move (to judge the user's move)
      // and also get eval of the resulting position.
      const beforeAnalysis = await engine.analyze(fenBefore, { movetime: 500 });
      bestMoveUci = beforeAnalysis.bestMove;
      const evalBeforeCp = scoreToCp(beforeAnalysis.score, mv.color === "w" ? "w" : "b");
      // evaluate after-move position from opponent's perspective
      const afterAnalysis = await engine.analyze(gameRef.current.fen(), { movetime: 500 });
      // afterAnalysis.score is from side-to-move (opponent of mover) perspective
      const afterTurn = gameRef.current.turn();
      evalAfterCp = scoreToCp(afterAnalysis.score, afterTurn);

      // If we didn't get a clean before eval, derive from after.
      const beforeCp = evalBeforeCp ?? lastEvalRef.current;

      const comment = coachCommentForMove({
        move: mv,
        by: "user",
        evalBeforeCp: beforeCp,
        evalAfterCp,
        bestMoveUci,
        opening: newOpening,
        openingChanged,
        plyIndex: histAfter.length - 1,
        isGameOver: gameRef.current.isGameOver(),
        isCheckmate: gameRef.current.isCheckmate(),
        isDraw: gameRef.current.isDraw() || gameRef.current.isStalemate(),
      });
      comment.moveSan = mv.san;
      comment.by = "user";

      const badgeType: MoveBadgeType | null =
        comment.quality === "best" ? "brilliant" :
        comment.quality === "great" ? "great" :
        comment.quality === "blunder" ? "blunder" :
        comment.quality === "mistake" ? "mistake" :
        comment.quality === "inaccuracy" ? "inaccuracy" : null;
      if (badgeType) {
        badgeKeyRef.current += 1;
        setMoveBadge({ sq: mv.to, type: badgeType, key: badgeKeyRef.current });
      }

      lastEvalRef.current = evalAfterCp;
      pushCoachLog(comment.text, comment.tone);

      // If game over after user's move, speak and stop.
      if (gameRef.current.isGameOver()) {
        if (coachVoiceRef.current) {
          const detail = comment.moveSan ? `You played ${sanToSpeech(comment.moveSan)}.` : "";
          void speakCoachSeq([{ clip: clipFor(comment.quality, "user", true, openingChanged), detail }]);
        }
        return;
      }

      // Coach replies.
      const coachReply = await coachMakeMove(gameRef.current, gameRef.current.history({ verbose: true }), evalAfterCp);
      if (coachVoiceRef.current) {
        const userDetail = comment.moveSan ? `You played ${sanToSpeech(comment.moveSan)}.` : "";
        const parts: Array<{ clip?: string | null; detail?: string }> = [
          { clip: clipFor(comment.quality, "user", false, openingChanged), detail: userDetail },
        ];
        if (coachReply) {
          const coachDetail = coachReply.moveSan ? `I played ${sanToSpeech(coachReply.moveSan)}.` : coachReply.text;
          parts.push({ clip: clipFor(coachReply.quality, "coach", coachReply.text.toLowerCase().includes("checkmate"), false), detail: coachDetail });
        }
        void speakCoachSeq(parts);
      }
    } catch (e) {
      console.error("Coach analysis error", e);
      // Still let the coach try to move.
      const comment = coachCommentForMove({
        move: mv,
        by: "user",
        evalBeforeCp: lastEvalRef.current,
        evalAfterCp: lastEvalRef.current,
        bestMoveUci: null,
        opening: newOpening,
        openingChanged,
        plyIndex: histAfter.length - 1,
        isGameOver: gameRef.current.isGameOver(),
        isCheckmate: gameRef.current.isCheckmate(),
        isDraw: gameRef.current.isDraw() || gameRef.current.isStalemate(),
      });
      comment.moveSan = mv.san;
      comment.by = "user";
      pushCoachLog(comment.text, comment.tone);
      if (!gameRef.current.isGameOver()) {
        const coachReply = await coachMakeMove(gameRef.current, gameRef.current.history({ verbose: true }), lastEvalRef.current);
        if (coachVoiceRef.current) {
          const userDetail = comment.moveSan ? `You played ${sanToSpeech(comment.moveSan)}.` : "";
          const parts: Array<{ clip?: string | null; detail?: string }> = [
            { clip: clipFor(comment.quality, "user", false, openingChanged), detail: userDetail },
          ];
          if (coachReply) {
            const coachDetail = coachReply.moveSan ? `I played ${sanToSpeech(coachReply.moveSan)}.` : coachReply.text;
            parts.push({ clip: clipFor(coachReply.quality, "coach", coachReply.text.toLowerCase().includes("checkmate"), false), detail: coachDetail });
          }
          void speakCoachSeq(parts);
        }
      } else {
        if (coachVoiceRef.current) {
          const detail = comment.moveSan ? `You played ${sanToSpeech(comment.moveSan)}.` : "";
          void speakCoachSeq([{ clip: clipFor(comment.quality, "user", true, openingChanged), detail }]);
        }
      }
    }
  };

  const commitPlayMove = (from: Square, to: Square, promotion?: PieceSymbol) => {
    const fenBefore = game.fen();
    try {
      const mv = game.move({ from, to, promotion });
      playMoveSound(mv);
      const newFen = game.fen();
      const newHist = game.history({ verbose: true });
      setFen(newFen);
      setHistory(newHist);
      historyRef.current = newHist;
      setSel(null);
      setPromo(null);
      setMsg("");

      if (mode === "coach" && mv.color === coachSideRef.current) {
        // User's move in coach mode -> analyze and reply.
        void handleUserMoveInCoach(mv, fenBefore, newHist);
      }
    } catch {
      playWrongSound();
      setSel(null);
    }
  };

  const handleSquareClick = (sq: string) => {
    if (mode === "coach") unlockSpeech();
    if (mode === "setup") {
      setSetupMap((prev) => {
        const next = { ...prev };
        if (next[sq] === brush) delete next[sq];
        else next[sq] = brush;
        return next;
      });
      return;
    }

    if (game.isGameOver()) return;

    // In coach mode, block input when it's not user's turn or engine is busy.
    if (mode === "coach") {
      if (busyRef.current || coachThinking) return;
      if (game.turn() !== coachSideRef.current) return;
    }

    if (sel && sel !== sq) {
      const legal = game.moves({ square: sel as Square, verbose: true }).filter((m) => m.to === sq);
      if (legal.length > 0) {
        if (legal.some((m) => m.promotion)) {
          setPromo({ from: sel as Square, to: sq as Square });
          return;
        }
        commitPlayMove(sel as Square, sq as Square);
        return;
      }
    }

    const p = pieces[sq];
    const turn = game.turn();
    if (p && p[0] === turn) {
      // In coach mode only allow selecting own pieces
      if (mode === "coach" && p[0] !== coachSideRef.current) {
        if (sel) playWrongSound();
        setSel(null);
        return;
      }
      setSel(sel === sq ? null : sq);
    } else {
      if (sel) playWrongSound();
      setSel(null);
    }
  };

  const undo = () => {
    if (mode === "coach") {
      // Undo both the coach's reply and the user's move (if possible).
      stopSpeaking();
      busyRef.current = false;
      setCoachThinking(false);
      const g = gameRef.current;
      const h = g.history({ verbose: true });
      if (h.length === 0) return;
      // If last move was by coach, undo it first.
      const last = h[h.length - 1];
      if (last.color !== coachSideRef.current) {
        g.undo();
      }
      // Undo user's move too.
      if (g.history().length > 0) {
        const last2 = g.history({ verbose: true }).slice(-1)[0];
        if (last2 && last2.color === coachSideRef.current) g.undo();
      }
      const newHist = g.history({ verbose: true });
      setGame(g);
      gameRef.current = g;
      setFen(g.fen());
      setHistory([...newHist]);
      historyRef.current = newHist;
      setSel(null);
      setPromo(null);
      // Re-detect opening
      const newOpening = detectOpening(newHist.map((m) => m.san));
      openingRef.current = newOpening;
      setOpeningMatch(newOpening);
      return;
    }

    const undone = game.undo();
    if (!undone) return;
    setFen(game.fen());
    setHistory(game.history({ verbose: true }));
    setSel(null);
    setPromo(null);
  };

  const resetGame = () => {
    if (mode === "coach") {
      startCoachGame(coachSideRef.current);
      return;
    }
    const fresh = new Chess();
    setGame(fresh);
    setFen(fresh.fen());
    setHistory([]);
    setSel(null);
    setPromo(null);
    setMsg("");
  };

  const playFromSetup = () => {
    const customFen = mapToFen(setupMap, setupTurn);
    try {
      const g = new Chess(customFen);
      setGame(g);
      gameRef.current = g;
      setFen(g.fen());
      setHistory([]);
      historyRef.current = [];
      setSel(null);
      setMode("play");
      setMsg("");
      setCoachLog([]);
      setOpeningMatch(null);
      openingRef.current = null;
    } catch {
      setMsg("Invalid position: make sure both sides have exactly one king.");
      playWrongSound();
    }
  };

  const lastMove = history.length > 0 ? history[history.length - 1] : null;

  const toneClass = (tone: CoachLogEntry["tone"]) => {
    switch (tone) {
      case "praise":
        return "border-emerald-500/30 bg-emerald-500/10 text-emerald-100";
      case "warn":
        return "border-amber-500/30 bg-amber-500/10 text-amber-100";
      case "info":
        return "border-sky-500/30 bg-sky-500/10 text-sky-100";
      default:
        return "border-white/10 bg-black/20 text-[var(--chess-ink)]";
    }
  };

  return (
    <div className="space-y-4">
      <H sub="Play freely, test openings and tactics, or play with a talking coach that names openings, warns you, and explains moves.">
        Sandbox Board
      </H>

      <div className="flex flex-wrap gap-2">
        <Btn
          active={mode === "play"}
          onClick={() => {
            stopSpeaking();
            busyRef.current = false;
            setCoachThinking(false);
            setMode("play");
            setMsg("");
          }}
        >
          ♟ Play &amp; Experiment
        </Btn>
        <Btn
          active={mode === "coach"}
          onClick={() => {
            if (mode !== "coach") startCoachGame("w");
          }}
        >
          🎓 Play with Coach
        </Btn>
        <Btn
          active={mode === "setup"}
          onClick={() => {
            stopSpeaking();
            busyRef.current = false;
            setCoachThinking(false);
            setSetupMap(fenToMap(fen));
            setMode("setup");
            setSel(null);
            setMsg("");
          }}
        >
          🧩 Free Board Setup
        </Btn>
        <Btn onClick={() => setFlip((f) => !f)}>🔄 Flip</Btn>
        <select
          aria-label="Board labels"
          value={labels}
          onChange={(e) => setLabels(e.target.value as typeof labels)}
          className="chess-btn rounded-xl px-3 py-2 text-sm font-semibold"
        >
          <option value="coords">Coordinates (a1–h8)</option>
          <option value="word">64-Square Words</option>
          <option value="both">Words + Codes</option>
          <option value="none">Clean Board</option>
        </select>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,520px)_1fr] gap-5 items-start">
        <div>
          <Board
            pieces={pieces}
            onSquare={handleSquareClick}
            highlights={hl}
            checkSquare={checkSquare}
            isMate={isMate}
            flip={flip}
            labels={labels}
            maxWidth={520}
            moveBadge={mode !== "setup" ? moveBadge : null}
          />
          {(mode === "play" || mode === "coach") && (captured.cap.w.length > 0 || captured.cap.b.length > 0) && (
            <div className="mt-2.5 flex items-center justify-between gap-3 rounded-xl bg-black/25 px-3 py-2 text-xs">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-bold text-[var(--chess-ink-dim)]">White took:</span>
                {captured.cap.b.map((pt, idx) => (
                  <span key={idx} className="text-base leading-none">
                    {PIECES[("b" + pt) as keyof typeof PIECES].glyph}
                  </span>
                ))}
                {captured.lead > 0 && <span className="font-mono font-bold text-[var(--chess-accent)]">+{captured.lead}</span>}
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-bold text-[var(--chess-ink-dim)]">Black took:</span>
                {captured.cap.w.map((pt, idx) => (
                  <span key={idx} className="text-base leading-none">
                    {PIECES[("w" + pt) as keyof typeof PIECES].glyph}
                  </span>
                ))}
                {captured.lead < 0 && <span className="font-mono font-bold text-[var(--chess-accent)]">+{-captured.lead}</span>}
              </div>
            </div>
          )}
          {promo && (
            <Card className="mt-3">
              <div className="text-sm font-bold mb-2">Choose promotion piece:</div>
              <div className="flex gap-2">
                {(["q", "r", "b", "n"] as PieceSymbol[]).map((pt) => (
                  <Btn key={pt} kind="primary" onClick={() => commitPlayMove(promo.from, promo.to, pt)}>
                    {pt.toUpperCase()}
                  </Btn>
                ))}
              </div>
            </Card>
          )}
        </div>

        <div className="space-y-4">
          {mode === "coach" ? (
            <>
              <Card>
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div>
                    <div className="font-bold text-lg text-[var(--chess-accent)]">🎓 Coach Mode</div>
                    <div className="text-sm text-[var(--chess-ink-dim)] mt-0.5">{coachStatusText}</div>
                  </div>
                  <div className="flex flex-wrap gap-2 items-center">
                    {openingMatch && <Tag color="blue">{openingMatch.name}</Tag>}
                    <Tag color={game.turn() === "w" ? "slate" : "green"}>Move {Math.floor(history.length / 2) + 1}</Tag>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  <Btn
                    active={coachSide === "w"}
                    onClick={() => startCoachGame("w")}
                    disabled={coachThinking}
                  >
                    Play as White
                  </Btn>
                  <Btn
                    active={coachSide === "b"}
                    onClick={() => startCoachGame("b")}
                    disabled={coachThinking}
                  >
                    Play as Black
                  </Btn>
                  <Btn onClick={undo} disabled={history.length === 0 || coachThinking}>
                    ↩ Undo
                  </Btn>
                  <Btn kind="primary" onClick={resetGame} disabled={coachThinking}>
                    ↺ New game
                  </Btn>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const next = !coachVoice;
                      setCoachVoice(next);
                      coachVoiceRef.current = next;
                      if (!next) { speakSeqIdRef.current++; stopSpeaking(); }
                    }}
                    className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                      coachVoice ? "chess-btn-primary" : "chess-btn"
                    }`}
                  >
                    {coachVoice ? "🔊 Coach voice: On" : "🔇 Coach voice: Off"}
                  </button>
                  <span className="text-xs text-[var(--chess-ink-dim)]">
                    The coach names openings, warns about mistakes, and explains moves.
                  </span>
                </div>
              </Card>

              <Card>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--chess-ink-dim)]">
                    Coach commentary
                  </div>
                  {coachThinking && <span className="text-xs text-amber-300 font-semibold">thinking…</span>}
                </div>
                <div className="max-h-72 overflow-y-auto space-y-2 pr-1">
                  {coachLog.length === 0 ? (
                    <p className="text-sm text-[var(--chess-ink-dim)]">
                      The coach will comment here as you play.
                    </p>
                  ) : (
                    coachLog.map((entry) => (
                      <div
                        key={entry.id}
                        className={`rounded-xl border px-3 py-2 text-sm leading-relaxed ${toneClass(entry.tone)}`}
                      >
                        {entry.text}
                      </div>
                    ))
                  )}
                </div>
              </Card>

              <Card>
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--chess-ink-dim)] mb-2">
                  Move list ({history.length} plies)
                </div>
                <div className="max-h-40 overflow-y-auto font-mono text-sm leading-7">
                  {history.length === 0 ? (
                    <span className="text-[var(--chess-ink-dim)]">Make a move to begin.</span>
                  ) : (
                    history.map((m, i) => (
                      <span key={i} className="mr-1.5 inline-block">
                        {i % 2 === 0 && <span className="text-[var(--chess-ink-dim)] mr-1">{i / 2 + 1}.</span>}
                        <span className={i === history.length - 1 ? "rounded bg-white/20 px-1 font-bold" : ""}>
                          {m.san}
                        </span>
                      </span>
                    ))
                  )}
                </div>
              </Card>
            </>
          ) : mode === "play" ? (
            <>
              <Card>
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="font-bold text-lg text-[var(--chess-accent)]">{statusText}</div>
                  <Tag color={game.turn() === "w" ? "slate" : "green"}>
                    Move {Math.floor(history.length / 2) + 1}
                  </Tag>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  <Btn onClick={undo} disabled={history.length === 0}>
                    ↩ Undo
                  </Btn>
                  <Btn kind="primary" onClick={resetGame}>
                    ↺ Reset board
                  </Btn>
                </div>
                {lastMove && (
                  <div className="mt-3 rounded-xl bg-black/20 p-3 text-sm">
                    <span className="font-bold text-[var(--chess-accent)]">{lastMove.san}:</span>{" "}
                    {moveEffect(lastMove)}
                  </div>
                )}
              </Card>

              <Card>
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--chess-ink-dim)] mb-2">
                  Move list ({history.length} plies)
                </div>
                <div className="max-h-56 overflow-y-auto font-mono text-sm leading-7">
                  {history.length === 0 ? (
                    <span className="text-[var(--chess-ink-dim)]">Tap any piece to start moving.</span>
                  ) : (
                    history.map((m, i) => (
                      <span key={i} className="mr-1.5 inline-block">
                        {i % 2 === 0 && (
                          <span className="text-[var(--chess-ink-dim)] mr-1">{i / 2 + 1}.</span>
                        )}
                        <span className={i === history.length - 1 ? "rounded bg-white/20 px-1 font-bold" : ""}>
                          {m.san}
                        </span>
                      </span>
                    ))
                  )}
                </div>
              </Card>
            </>
          ) : (
            <Card>
              <div className="font-bold text-lg text-[var(--chess-accent)] mb-1">Free Position Editor</div>
              <p className="text-sm text-[var(--chess-ink-dim)] mb-3">
                Select a piece below and tap squares to place or remove it freely.
              </p>
              <div className="grid grid-cols-6 gap-2">
                {PIECE_KEYS.map((k) => {
                  const url = getPieceUrl(pieceTheme, k);
                  const pc = PIECES[k];
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setBrush(k)}
                      title={pc.name}
                      className={`flex items-center justify-center rounded-xl p-1.5 transition ${
                        brush === k ? "chess-btn-primary ring-2 ring-white" : "chess-btn"
                      }`}
                    >
                      {pieceTheme === "swamp" ? (
                        <div className="h-8 w-8">
                          <MonsterPiece color={pc.color as Color} type={pc.type as PieceSymbol} />
                        </div>
                      ) : url ? (
                        <img src={url} alt={pc.name} className="h-8 w-8 object-contain" />
                      ) : (
                        <span className="text-2xl leading-none">{pc.glyph}</span>
                      )}
                    </button>
                  );
                })}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <select
                  value={setupTurn}
                  onChange={(e) => setSetupTurn(e.target.value as "w" | "b")}
                  className="chess-btn rounded-xl px-3 py-2 text-sm font-semibold"
                >
                  <option value="w">White to move</option>
                  <option value="b">Black to move</option>
                </select>
                <Btn onClick={() => setSetupMap(fenToMap(START_FEN))}>Starting setup</Btn>
                <Btn kind="bad" onClick={() => setSetupMap({})}>
                  Clear board
                </Btn>
              </div>
              <div className="mt-3">
                <Btn kind="primary" onClick={playFromSetup}>
                  ▶ Play from this position
                </Btn>
              </div>
              {msg && <div className="mt-2 text-sm font-semibold text-rose-300">{msg}</div>}
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
