import type { Move } from "chess.js";
import { sanToSpeech } from "./speech";
import type { OpeningMatch } from "./openingDetect";

export type MoveQuality = "best" | "great" | "good" | "inaccuracy" | "mistake" | "blunder" | "book";

export type CoachComment = {
  text: string;          // what to speak/show
  tone: "praise" | "warn" | "neutral" | "info";
  quality?: MoveQuality;
  opening?: OpeningMatch | null;
  moveSan?: string;
  by?: "user" | "coach";
};

function pieceName(piece: string): string {
  const map: Record<string, string> = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };
  return map[piece] ?? "piece";
}

function capFirst(s: string): string {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

function moveSummary(m: Move): string {
  // A short natural explanation of the move.
  if (m.san.startsWith("O-O-O")) return "castles queenside, tucking the king to safety and connecting the rooks";
  if (m.san.startsWith("O-O")) return "castles kingside, bringing the king to safety and activating the rook";

  const who = pieceName(m.piece);
  const dest = `${m.to[0]} ${m.to[1]}`;
  const capture = m.captured ? `captures the ${pieceName(m.captured)} on ${dest}` : `moves to ${dest}`;
  const promo = m.promotion ? ` and promotes to a ${pieceName(m.promotion)}` : "";
  const check = m.san.includes("#") ? ", delivering checkmate" : m.san.includes("+") ? ", giving check" : "";
  return `${who} ${capture}${promo}${check}`;
}

function qualityFromDelta(deltaCp: number | null, isBestMove: boolean): MoveQuality {
  if (isBestMove) return "best";
  if (deltaCp === null) return "good";
  // deltaCp is from the mover's perspective: negative = worse for mover.
  if (deltaCp >= 40) return "great";
  if (deltaCp >= -25) return "good";
  if (deltaCp >= -90) return "inaccuracy";
  if (deltaCp >= -220) return "mistake";
  return "blunder";
}

function qualityLine(q: MoveQuality): { prefix: string; tone: CoachComment["tone"] } {
  switch (q) {
    case "best":
      return { prefix: pick(["Great move.", "Excellent choice.", "That's the best move.", "Brilliant. You found the top move."]), tone: "praise" };
    case "great":
      return { prefix: pick(["Nice move.", "Good thinking.", "That's a strong move.", "Well played."]), tone: "praise" };
    case "good":
      return { prefix: pick(["Solid move.", "Good move.", "That's fine.", "Okay, that's reasonable."]), tone: "neutral" };
    case "inaccuracy":
      return { prefix: pick(["That's a small inaccuracy.", "Not the most accurate move.", "Hmm, that's a bit inaccurate."]), tone: "warn" };
    case "mistake":
      return { prefix: pick(["Careful, that's a mistake.", "That's a mistake. It hurts your position.", "Watch out, that move is a mistake."]), tone: "warn" };
    case "blunder":
      return { prefix: pick(["Warning, that's a blunder.", "Careful, that's a serious blunder.", "Oh no, that's a blunder. You may lose material or worse."]), tone: "warn" };
    case "book":
      return { prefix: pick(["Book move.", "A known opening move.", "That's a standard opening move."]), tone: "info" };
  }
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/** Comment on the opening situation at the start / when it changes. */
export function openingComment(opening: OpeningMatch | null, moves: string[]): string {
  if (moves.length === 0) {
    return "Welcome to Coach mode. Play your opening move, and I'll identify your opening and guide you through the game.";
  }
  if (!opening) {
    const san = moves[moves.length - 1];
    return `You played ${sanToSpeech(san)}. Let's see how this develops.`;
  }
  if (opening.matchedPlies <= 1) {
    return `That's the ${opening.name}. Let's develop your pieces and fight for the center.`;
  }
  return `This is the ${opening.name}. A good choice. Let's see your plan.`;
}

/** Build a coach comment for a move that was just played. */
export function coachCommentForMove(args: {
  move: Move;
  by: "user" | "coach";
  evalBeforeCp: number | null; // white-perspective
  evalAfterCp: number | null;  // white-perspective
  bestMoveUci?: string | null;
  opening: OpeningMatch | null;
  openingChanged: boolean;
  plyIndex: number; // 0-based
  isGameOver: boolean;
  isCheckmate: boolean;
  isDraw: boolean;
}): CoachComment {
  const { move, by, evalBeforeCp, evalAfterCp, bestMoveUci, opening, openingChanged, plyIndex, isCheckmate, isDraw } = args;

  const moverIsWhite = move.color === "w";
  const deltaForMover = (evalBeforeCp !== null && evalAfterCp !== null)
    ? (moverIsWhite ? (evalAfterCp - evalBeforeCp) : (evalBeforeCp - evalAfterCp))
    : null;

  const playedUci = `${move.from}${move.to}${move.promotion ?? ""}`;
  const isBest = !!bestMoveUci && bestMoveUci === playedUci;
  const quality = qualityFromDelta(deltaForMover, isBest);

  const sanSpoken = sanToSpeech(move.san);
  const summary = moveSummary(move);

  // Opening announcement takes priority at game start.
  if (openingChanged && opening && plyIndex <= 10) {
    const announce = `That's the ${opening.name}.`;
    if (by === "user") {
      const q = qualityLine(quality);
      const tip = moveTip(move, quality, deltaForMover);
      return {
        text: `${announce} ${capFirst(sanSpoken)}. ${q.prefix} Your ${summary}. ${tip}`.trim(),
        tone: q.tone,
        quality,
        opening,
      };
    } else {
      return {
        text: `${announce} I'll play ${sanSpoken}. My ${summary}. ${coachIdea(move)}`.trim(),
        tone: "info",
        quality,
        opening,
      };
    }
  }

  if (isCheckmate) {
    if (by === "coach") {
      return { text: `Checkmate. ${capFirst(sanSpoken)}. My ${summary}. Good game.`, tone: "info", quality };
    }
    return { text: `Checkmate. ${capFirst(sanSpoken)}. Your ${summary}. Beautiful finish.`, tone: "praise", quality: "best" };
  }

  if (isDraw) {
    const who = by === "user" ? "Your" : "My";
    return { text: `${capFirst(sanSpoken)}. ${who} ${summary}. The game is drawn.`, tone: "neutral", quality };
  }

  if (by === "user") {
    const q = qualityLine(quality);
    const tip = moveTip(move, quality, deltaForMover);
    const openingNote = (opening && plyIndex <= 6) ? `We're in the ${opening.name}. ` : "";
    return {
      text: `${openingNote}${capFirst(sanSpoken)}. ${q.prefix} Your ${summary}. ${tip}`.trim(),
      tone: q.tone,
      quality,
      opening,
    };
  }

  // Coach move
  const idea = coachIdea(move);
  const reply = pick([
    `I'll answer with ${sanSpoken}.`,
    `I'll play ${sanSpoken}.`,
    `My move is ${sanSpoken}.`,
    `I'll go with ${sanSpoken}.`,
  ]);
  return {
    text: `${reply} My ${summary}. ${idea}`.trim(),
    tone: "info",
    quality,
    opening,
  };
}

function moveTip(move: Move, quality: MoveQuality, _deltaCp: number | null): string {
  if (quality === "blunder" || quality === "mistake") {
    if (move.captured) return "Before capturing, always check if your piece will be safe on that square.";
    if (isHangingMoveHint(move)) return "Watch out for undefended pieces and loose squares around your king.";
    return "Try to look for your opponent's threats before committing to a move.";
  }
  if (quality === "inaccuracy") {
    return pick([
      "There was a more precise option, but the idea is understandable.",
      "Look for a move that improves your pieces a bit more.",
      "Small inaccuracies add up. Aim for active, safe squares.",
    ]);
  }
  if (quality === "best" || quality === "great") {
    if (move.san.includes("+")) return "You put pressure on the king at the right moment.";
    if (move.captured) return "Good timing on that capture.";
    if (move.san.startsWith("O-O")) return "Castling keeps your king safe. Good habit.";
    return pick([
      "That keeps your position healthy and active.",
      "You're following good principles.",
      "Nice control of the position.",
    ]);
  }
  // good / neutral
  if (move.san.startsWith("O-O")) return "Castling is a solid habit. King safety first.";
  if (move.captured) return "Make sure every capture is safe and purposeful.";
  if (move.piece === "p" && (move.to[1] === "4" || move.to[1] === "5")) return "Fighting for the center is a good plan.";
  if (["n", "b"].includes(move.piece) && (move.from[1] === "1" || move.from[1] === "8")) return "Developing your pieces early is a strong principle.";
  return pick([
    "Keep developing and watch your opponent's threats.",
    "Stay focused on development, center control, and king safety.",
    "A calm, solid move.",
  ]);
}

function coachIdea(move: Move): string {
  if (move.san.includes("#")) return "That's checkmate.";
  if (move.san.includes("+")) return "Check. I want to force your king to react.";
  if (move.san.startsWith("O-O")) return "I'm keeping my king safe.";
  if (move.captured) return `I'm taking material and challenging your position.`;
  if (move.piece === "p" && (move.to[1] === "4" || move.to[1] === "5")) return "I'm fighting for the center.";
  if (["n", "b"].includes(move.piece) && (move.from[1] === "1" || move.from[1] === "8")) return "I'm developing a piece to get active.";
  if (move.piece === "q") return "I'm placing my queen on an active square, but I'll be careful not to expose her too early.";
  if (move.piece === "r") return "I'm activating my rook.";
  return "I'm improving my position and preparing the next plan.";
}

function isHangingMoveHint(move: Move): boolean {
  // Rough heuristic: a quiet move to an exposed-looking square is not detected here;
  // the eval delta does the real work. This is just for flavor.
  return !move.captured && !move.san.startsWith("O-O");
}

/** A short warning line based on quality, for extra emphasis. */
export function warningLine(quality: MoveQuality): string | null {
  if (quality === "blunder") return "Blunder. Take a moment to check for hanging pieces and checks.";
  if (quality === "mistake") return "Mistake. Look for a safer or more active alternative.";
  if (quality === "inaccuracy") return "Small inaccuracy. There was a cleaner move.";
  return null;
}
