import { useMemo, useState } from "react";
import { Chess } from "chess.js";
import PalaceView from "../components/PalaceView";
import { Flashcards, MCQRunner, mkMC, type MCQ } from "../components/Quiz";
import Board, { type BoardOverlay, type Hl } from "../components/Board";
import { Btn, Card, H } from "../components/ui";
import { FORMULAS } from "../data/knowledge";
import { FILES, SQ, isDark, pick, shuffle, slot } from "../data/core";
import { fenToMap, mapToFen } from "../lib/util";
import { playMoveSound } from "../lib/sound";
import { useLevels } from "../lib/levels";

const ri = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
const sqn = (f: number, r: number) => FILES[f - 1] + r;
const fileIdx = (sq: string) => sq.charCodeAt(0) - 96; // 1..8
const rankIdx = (sq: string) => Number(sq[1]); // 1..8

function knightPath(a: string, b: string): string[] {
  const fi = (s: string) => s.charCodeAt(0) - 97;
  const rk = (s: string) => +s[1] - 1;
  const prev: Record<string, string | null> = { [a]: null };
  const q = [a];
  while (q.length) {
    const c = q.shift()!;
    if (c === b) {
      const path: string[] = [];
      let cur: string | null = b;
      while (cur) {
        path.unshift(cur);
        cur = prev[cur] ?? null;
      }
      return path;
    }
    for (const [df, dr] of [
      [1, 2],
      [2, 1],
      [-1, 2],
      [-2, 1],
      [1, -2],
      [2, -1],
      [-1, -2],
      [-2, -1],
    ]) {
      const f = fi(c) + df;
      const r = rk(c) + dr;
      if (f < 0 || f > 7 || r < 0 || r > 7) continue;
      const n = FILES[f] + (r + 1);
      if (prev[n] === undefined) {
        prev[n] = c;
        q.push(n);
      }
    }
  }
  return [a];
}

function knightDist(a: string, b: string): number {
  return Math.max(0, knightPath(a, b).length - 1);
}

const buildSquare = (): MCQ[] =>
  Array.from({ length: 14 }, () => {
    const pf = ri(1, 8),
      pr = ri(2, 6),
      kf = ri(1, 8),
      kr = ri(pr + 1 > 8 ? 8 : Math.min(8, pr + 1), 8);
    const pawn = sqn(pf, pr),
      king = sqn(kf, kr);
    if (pawn === king) return null;
    const eff = Math.max(pr, 3),
      d = 8 - eff,
      kd = Math.max(Math.abs(kf - pf), 8 - kr);
    const blackMoves = Math.random() < 0.5;
    const catches = blackMoves ? kd <= d + 1 : kd <= d;
    const hl: Record<string, Hl> = {};
    const dir = kf >= pf ? 1 : -1;
    for (let k = 0; k <= d; k++) {
      const f = pf + dir * k;
      if (f >= 1 && f <= 8) {
        hl[sqn(f, 8)] = "hint";
        hl[sqn(f, 8 - d)] = "hint";
      }
    }
    const fen = mapToFen({ [pawn]: "wp", [king]: "bk", [pf >= 5 ? "a1" : "h1"]: "wk" }, blackMoves ? "b" : "w");
    return mkMC(
      "rulesq",
      `White pawn on ${pawn}${pr === 2 ? " (treat as 3rd rank)" : ""}, Black king on ${king}. ${blackMoves ? "Black" : "White"} to move. Pawn needs ${d} moves; king needs ${kd} moves to the queening square. Result?`,
      catches ? "The king catches the pawn (it is in / can step into the square)" : "The pawn promotes (the king cannot step into the square)",
      [catches ? "The pawn promotes (the king cannot step into the square)" : "The king catches the pawn (it is in / can step into the square)"],
      `Square side = ${d}. King distance to the queening square = ${kd}. ${
        blackMoves ? "Black to move: the king catches if kd ≤ d+1 (he can step into the square)." : "White to move: the king catches only if kd ≤ d."
      }`,
      fen,
      hl,
    );
  }).filter(Boolean) as MCQ[];

const buildColour = (): MCQ[] =>
  Array.from({ length: 14 }, () => {
    const f = ri(1, 8),
      r = ri(1, 8),
      s = sqn(f, r),
      dark = isDark(s);
    const kind = ri(0, 2);
    const ex = `${s}: file ${f} + rank ${r} = ${f + r} → ${(f + r) % 2 === 0 ? "even → dark" : "odd → light"}.`;
    if (kind === 0) return mkMC("colour", `Is ${s} (${SQ[s].emoji} ${SQ[s].word}) light or dark?`, dark ? "Dark" : "Light", [dark ? "Light" : "Dark"], ex);
    if (kind === 1)
      return mkMC(
        "colour",
        `A knight stands on ${s}. After one move, which colour square does it stand on?`,
        dark ? "Light" : "Dark",
        [dark ? "Dark" : "Light"],
        `Knights always change colour. ${ex}`,
      );
    return mkMC(
      "colour",
      `Can a light-squared bishop ever attack a piece on ${s}?`,
      dark ? "No – it is a dark square" : "Yes – it is a light square",
      [dark ? "Yes – it is a light square" : "No – it is a dark square"],
      ex,
    );
  });

const buildWrong = (): MCQ[] =>
  Array.from({ length: 12 }, () => {
    const file = pick(["a", "h"]);
    const promo = file === "a" ? "a8" : "h8";
    const bs = sqn(ri(1, 8), ri(1, 8));
    const right = isDark(bs) === isDark(promo);
    return mkMC(
      "wrongrook",
      `You have a ${file}-pawn and a bishop on ${bs} (${isDark(bs) ? "dark" : "light"}-squared). The promotion corner ${promo} is ${
        isDark(promo) ? "dark" : "light"
      }. If the enemy king reaches the corner, what happens?`,
      right ? "You still win – the bishop controls the corner" : "Draw – it is the wrong bishop",
      [right ? "Draw – it is the wrong bishop" : "You still win – the bishop controls the corner"],
      `${promo}: ${promo === "a8" ? "1+8 = 9 light" : "8+8 = 16 dark"}. The bishop must share the corner's colour.`,
    );
  });

const buildOpp = (): MCQ[] =>
  Array.from({ length: 12 }, () => {
    const f = ri(1, 8);
    const gap = ri(1, 5);
    const r1 = ri(1, 8 - gap - 1);
    const r2 = r1 + gap + 1;
    const wLow = Math.random() < 0.5;
    const w = sqn(f, wLow ? r1 : r2),
      b = sqn(f, wLow ? r2 : r1);
    const mover = Math.random() < 0.5 ? "w" : "b";
    let correct: string;
    if (gap % 2 === 0) correct = "Nobody – the side to move can take it";
    else correct = mover === "w" ? "Black has the opposition" : "White has the opposition";
    return mkMC(
      "opposition",
      `White king ${w}, Black king ${b} (${gap} square${gap > 1 ? "s" : ""} between). ${mover === "w" ? "White" : "Black"} to move. Who holds the opposition?`,
      correct,
      ["White has the opposition", "Black has the opposition", "Nobody – the side to move can take it"],
      `${gap} square(s) between: ${
        gap % 2
          ? "odd → the player NOT to move holds the opposition (direct if 1, distant if 3 or 5)."
          : "even → no opposition yet; the mover steps to make the gap odd."
      }`,
      mapToFen({ [w]: "wk", [b]: "bk" }, mover),
    );
  });

const buildKey = (): MCQ[] =>
  Array.from({ length: 12 }, () => {
    const f = ri(2, 7),
      r = ri(2, 5);
    const eff = Math.max(r, 3);
    const kr = eff <= 4 ? eff + 2 : eff + 1;
    const set = (rank: number) => [f - 1, f, f + 1].map((x) => sqn(x, rank)).join(", ");
    return mkMC(
      "keysq",
      `White pawn on ${sqn(f, r)}${r === 2 ? " (treat as 3rd rank)" : ""}. Which are its key squares?`,
      set(kr),
      [set(kr - 1), set(kr + 1), set(Math.min(8, kr + 2))],
      `Pawn on the ${eff}${eff <= 4 ? " (2nd–4th rank): two ranks ahead" : "th rank: one rank ahead"} → rank ${kr}, on its own and the two adjacent files. A king there wins by force.`,
      mapToFen({ [sqn(f, r)]: "wp" }),
      { ...Object.fromEntries(set(kr).split(", ").map((s) => [s, "hint" as Hl])) },
    );
  });

const buildKnight = (): MCQ[] =>
  Array.from({ length: 12 }, () => {
    const a = sqn(ri(3, 6), ri(3, 6));
    const b = sqn(ri(1, 8), ri(1, 8));
    const d = knightDist(a, b);
    if (d < 1) return null;
    return mkMC(
      "knightdist",
      `Minimum knight moves from ${a} to ${b}?`,
      String(d),
      ["1", "2", "3", "4", "5"].filter((x) => x !== String(d)),
      "Reminder: 1 square diagonal = 2 moves; 2 squares orthogonal = 2 moves; 2 squares diagonal = 4 moves.",
      mapToFen({ [a]: "wn", [b]: "bk" }),
      { [b]: "mark" },
    );
  }).filter(Boolean) as MCQ[];

const buildQueen = (): MCQ[] =>
  Array.from({ length: 10 }, () => {
    const kf = ri(2, 7),
      kr = ri(2, 7);
    const k = sqn(kf, kr);
    const kn = [
      [1, 2],
      [2, 1],
      [-1, 2],
      [-2, 1],
      [1, -2],
      [2, -1],
      [-1, -2],
      [-2, -1],
    ]
      .map(([a, b]) => [kf + a, kr + b])
      .filter(([f, r]) => f >= 1 && f <= 8 && r >= 1 && r <= 8)
      .map(([f, r]) => sqn(f, r));
    const good = pick(kn);
    const bad = shuffle(
      ["a1", "a8", "h1", "h8", "d4", "e5", "b2", "g7", "c6", "f3"].filter(
        (s) => s !== k && !kn.includes(s) && Math.abs(s.charCodeAt(0) - 96 - kf) + Math.abs(+s[1] - kr) > 1,
      ),
    ).slice(0, 3);
    return mkMC(
      "queencut",
      `Black king on ${k}. Where should the white queen go for the L-shaped (knight-move) cut-off?`,
      good,
      bad,
      "A knight's move away from the king confines it to a smaller box without giving stalemate.",
      mapToFen({ [k]: "bk", e1: "wk" }),
      { [k]: "mark" },
    );
  });

const buildOther = (): MCQ[] =>
  shuffle(FORMULAS.slice(8)).flatMap((f) =>
    f.cards.map(([q, a]) => mkMC("formulaOther", `${f.title}: ${q}`, a, shuffle(FORMULAS.flatMap((x) => x.cards.map((c) => c[1])).filter((x) => x !== a)).slice(0, 3))),
  );

/* ---------------- Interactive Formula Sandbox ---------------- */
const ANIMATED_SEQUENCES: Record<
  number,
  { fen: string; moves: string[]; notes: string[] }
> = {
  4: {
    fen: "3k4/8/8/2P5/3K4/8/8/8 w - - 0 1",
    moves: ["Kc4", "Kd7", "Kd3", "Kc7", "Kd4"],
    notes: [
      "Step 1: Instead of moving straight, step to c4.",
      "Black defends along the 7th rank.",
      "Step 2: Step back to d3 (second corner of the triangle).",
      "Black steps to c7.",
      "Step 3: Return to d4 — same square, but now it is Black's turn (zugzwang)!",
    ],
  },
  8: {
    fen: "8/6pp/3k4/8/3K4/8/8/8 w - - 0 1",
    moves: ["Ke4", "Ke6", "Kf4", "Kf6", "Kg4", "Kg6"],
    notes: [
      "Step 1: Instead of pushing straight, step diagonally to e4.",
      "Black tries to keep pace on e6.",
      "Step 2: Outflank further to f4 — heading around toward the kingside pawns.",
      "Black shifts to f6.",
      "Step 3: King reaches g4, ready to invade the coop behind the pawns!",
      "White's king outflanks into the pawn chain.",
    ],
  },
  10: {
    fen: "1K6/1P1k4/8/8/8/8/r7/2R5 w - - 0 1",
    moves: ["Rc5", "Ra1", "Rd5+", "Ke6", "Kc7"],
    notes: [
      "Wait! First check with Rc5+ / Rd1? In this position Rc5 or Rd1+: let's lift Rc5!",
      "Black waits with Ra1.",
      "Check! Rd5+ pushes the Black king away.",
      "Black steps to e6.",
      "Now White's king steps out cleanly to c7, shielded from checks by the 5th/4th-rank rook!",
    ],
  },
  11: {
    fen: "3k4/8/3KP3/8/8/8/3r4/4R3 b - - 0 1",
    moves: ["Rd1", "Rxd1+", "Ke8", "e7"],
    notes: [
      "Pawn just reached the 6th rank (e6)! Drop the rook to the 1st rank (Rd1).",
      "If White trades or moves, Black checks endlessly from behind.",
      "Black keeps the king in front on e8.",
      "White cannot escape checks without losing the pawn.",
    ],
  },
};

function InteractiveFormulaBoard({ formulaId }: { formulaId: number }) {
  // Interactive states for formula exploration
  const [sqPawn, setSqPawn] = useState("e5");
  const [sqKing, setSqKing] = useState("b6");
  const [sqTool, setSqTool] = useState<"pawn" | "king">("pawn");
  const [sqTurn, setSqTurn] = useState<"w" | "b">("w");

  const [paritySq, setParitySq] = useState("e4");
  const [wrongFile, setWrongFile] = useState<"a" | "h">("a");
  const [wrongBishopSq, setWrongBishopSq] = useState("c4");

  const [oppW, setOppW] = useState("e4");
  const [oppB, setOppB] = useState("e6");
  const [oppTool, setOppTool] = useState<"w" | "b">("w");

  const [keyPawnSq, setKeyPawnSq] = useState("e4");
  const [knightTarget, setKnightTarget] = useState("e5");
  const [queenSq, setQueenSq] = useState("e4");
  const [queenKingSq, setQueenKingSq] = useState("f6");
  const [queenTool, setQueenTool] = useState<"q" | "k">("q");

  const [distGap, setDistGap] = useState<3 | 5>(3);
  const [seqStep, setSeqStep] = useState(0);

  // Reset sequence step when switching formulas
  const seq = ANIMATED_SEQUENCES[formulaId];

  const view = useMemo((): {
    pieces: Record<string, string>;
    hl: Record<string, Hl>;
    overlays: BoardOverlay[];
    caption: string;
    onSquare?: (sq: string) => void;
    controls?: React.ReactNode;
  } => {
    // 0: Rule of the Square
    if (formulaId === 0) {
      const pf = fileIdx(sqPawn),
        pr = rankIdx(sqPawn);
      const kf = fileIdx(sqKing),
        kr = rankIdx(sqKing);
      const eff = Math.max(pr, 3);
      const d = 8 - eff;
      const kd = Math.max(Math.abs(kf - pf), 8 - kr);
      const catches = sqTurn === "b" ? kd <= d + 1 : kd <= d;
      const dir = kf >= pf ? 1 : -1;
      const edgeF = Math.max(1, Math.min(8, pf + dir * d));
      const corner1 = sqn(pf, 8);
      const corner2 = sqn(edgeF, 8 - d);
      const hl: Record<string, Hl> = {
        [sqPawn]: "good",
        [corner1]: "hint",
        [sqn(edgeF, 8)]: "hint",
        [corner2]: "hint",
      };
      const overlays: BoardOverlay[] = [
        { type: "rect", from: corner1, to: corner2, color: "#fde047" },
        { type: "arrow", from: sqPawn, to: corner1, color: "#4ade80" },
        { type: "arrow", from: sqPawn, to: corner2, color: "#fde047", dashed: true },
        { type: "arrow", from: sqKing, to: sqn(pf, 8), color: catches ? "#4ade80" : "#f87171", dashed: true },
      ];
      return {
        pieces: { [sqPawn]: "wp", [sqKing]: "bk", a1: "wk" },
        hl,
        overlays,
        caption: `Tap any square to move ${sqTool === "pawn" ? "Pawn" : "King"}. Side = ${d}, King dist = ${kd} → ${
          catches ? "King CATCHES the pawn!" : "Pawn PROMOTES alone!"
        }`,
        onSquare: (sq) => {
          const r = rankIdx(sq);
          if (sqTool === "pawn" && r >= 2 && r <= 7 && sq !== sqKing) {
            setSqPawn(sq);
            playMoveSound();
          } else if (sqTool === "king" && sq !== sqPawn) {
            setSqKing(sq);
            playMoveSound();
          }
        },
        controls: (
          <div className="flex flex-wrap gap-1.5 justify-center">
            <Btn active={sqTool === "pawn"} onClick={() => setSqTool("pawn")}>
              Move Pawn
            </Btn>
            <Btn active={sqTool === "king"} onClick={() => setSqTool("king")}>
              Move King
            </Btn>
            <Btn active={sqTurn === "w"} onClick={() => setSqTurn("w")}>
              White to move
            </Btn>
            <Btn active={sqTurn === "b"} onClick={() => setSqTurn("b")}>
              Black to move
            </Btn>
          </div>
        ),
      };
    }

    // 1: Square Colour Parity
    if (formulaId === 1) {
      const f = fileIdx(paritySq),
        r = rankIdx(paritySq);
      const sum = f + r;
      const dark = sum % 2 === 0;
      const jumps = [
        [1, 2],
        [2, 1],
        [-1, 2],
        [-2, 1],
        [1, -2],
        [2, -1],
        [-1, -2],
        [-2, -1],
      ]
        .map(([df, dr]) => [f + df, r + dr])
        .filter(([nf, nr]) => nf >= 1 && nf <= 8 && nr >= 1 && nr <= 8)
        .map(([nf, nr]) => sqn(nf, nr));
      const hl: Record<string, Hl> = { [paritySq]: "sel" };
      jumps.forEach((j) => (hl[j] = "move"));
      const overlays: BoardOverlay[] = jumps.map((j) => ({
        type: "line",
        from: paritySq,
        to: j,
        color: "#38bdf8",
      }));
      return {
        pieces: { [paritySq]: "wn" },
        hl,
        overlays,
        caption: `Tap any square! ${paritySq} = ${f} + ${r} = ${sum} (${dark ? "even → DARK" : "odd → LIGHT"}). All ${jumps.length} knight jumps land on ${
          dark ? "LIGHT" : "DARK"
        } squares.`,
        onSquare: (sq) => {
          setParitySq(sq);
          playMoveSound();
        },
      };
    }

    // 2: Wrong Rook Pawn
    if (formulaId === 2) {
      const pawnSq = wrongFile === "a" ? "a7" : "h7";
      const kingSq = wrongFile === "a" ? "b6" : "g6";
      const corner = wrongFile === "a" ? "a8" : "h8";
      const bishopDark = isDark(wrongBishopSq);
      const cornerDark = isDark(corner);
      const wins = bishopDark === cornerDark;
      const bf = fileIdx(wrongBishopSq),
        br = rankIdx(wrongBishopSq);
      const rays: BoardOverlay[] = [{ type: "arrow", from: pawnSq, to: corner, color: "#4ade80" }];
      for (const [df, dr] of [
        [1, 1],
        [1, -1],
        [-1, 1],
        [-1, -1],
      ]) {
        let cf = bf,
          cr = br;
        while (cf + df >= 1 && cf + df <= 8 && cr + dr >= 1 && cr + dr <= 8) {
          cf += df;
          cr += dr;
        }
        if (cf !== bf || cr !== br) {
          rays.push({
            type: "line",
            from: wrongBishopSq,
            to: sqn(cf, cr),
            color: wins ? "#4ade80" : "#f87171",
            dashed: !wins,
          });
        }
      }
      return {
        pieces: { [pawnSq]: "wp", [kingSq]: "wk", [corner]: "bk", [wrongBishopSq]: "wb" },
        hl: { [corner]: wins ? "good" : "bad", [wrongBishopSq]: "sel" },
        overlays: rays,
        caption: `Tap any square to move the Bishop! ${corner} is ${cornerDark ? "DARK" : "LIGHT"}; your bishop is ${
          bishopDark ? "DARK" : "LIGHT"
        }-squared → ${wins ? "WIN (controls the corner!)" : "DRAW (wrong bishop!)"}.`,
        onSquare: (sq) => {
          if (sq !== pawnSq && sq !== kingSq && sq !== corner) {
            setWrongBishopSq(sq);
            playMoveSound();
          }
        },
        controls: (
          <div className="flex gap-2 justify-center">
            <Btn active={wrongFile === "a"} onClick={() => setWrongFile("a")}>
              a-pawn (a8 light)
            </Btn>
            <Btn active={wrongFile === "h"} onClick={() => setWrongFile("h")}>
              h-pawn (h8 dark)
            </Btn>
          </div>
        ),
      };
    }

    // 3: Opposition
    if (formulaId === 3) {
      const wf = fileIdx(oppW),
        wr = rankIdx(oppW);
      const bf = fileIdx(oppB),
        br = rankIdx(oppB);
      const sameFile = wf === bf;
      const sameRank = wr === br;
      const gap = sameFile ? Math.abs(wr - br) - 1 : sameRank ? Math.abs(wf - bf) - 1 : -1;
      const oddGap = gap > 0 && gap % 2 === 1;
      return {
        pieces: { [oppW]: "wk", [oppB]: "bk" },
        hl: { [oppW]: "sel", [oppB]: oddGap ? "good" : "hint" },
        overlays: [{ type: "line", from: oppW, to: oppB, color: oddGap ? "#4ade80" : "#fde047" }],
        caption:
          gap >= 0
            ? `Tap to move ${oppTool === "w" ? "White" : "Black"} King. Gap = ${gap} square(s) → ${
                oddGap ? "ODD gap! Player NOT to move holds opposition." : "EVEN gap — mover can step to take opposition."
              }`
            : `Tap to move ${oppTool === "w" ? "White" : "Black"} King onto the same file or rank to test opposition.`,
        onSquare: (sq) => {
          if (oppTool === "w" && sq !== oppB) {
            setOppW(sq);
            playMoveSound();
          } else if (oppTool === "b" && sq !== oppW) {
            setOppB(sq);
            playMoveSound();
          }
        },
        controls: (
          <div className="flex gap-2 justify-center">
            <Btn active={oppTool === "w"} onClick={() => setOppTool("w")}>
              Move White King
            </Btn>
            <Btn active={oppTool === "b"} onClick={() => setOppTool("b")}>
              Move Black King
            </Btn>
          </div>
        ),
      };
    }

    // 5: Key Squares for Pawns
    if (formulaId === 5) {
      const f = Math.max(2, Math.min(7, fileIdx(keyPawnSq)));
      const r = Math.max(2, Math.min(6, rankIdx(keyPawnSq)));
      const eff = Math.max(r, 3);
      const kr = Math.min(8, eff <= 4 ? eff + 2 : eff + 1);
      const ks = [f - 1, f, f + 1].map((x) => sqn(x, kr));
      const hl: Record<string, Hl> = { [sqn(f, r)]: "sel" };
      ks.forEach((s) => (hl[s] = "good"));
      return {
        pieces: { [sqn(f, r)]: "wp", a1: "wk", h8: "bk" },
        hl,
        overlays: [
          { type: "rect", from: ks[0], to: ks[2], color: "#4ade80" },
          { type: "arrow", from: sqn(f, r), to: ks[1], color: "#fde047", dashed: true },
        ],
        caption: `Tap ranks 2–6 (files b–g) to move the Pawn! On ${sqn(f, r)} → Key squares are ${ks.join(", ")}.`,
        onSquare: (sq) => {
          const nf = fileIdx(sq),
            nr = rankIdx(sq);
          if (nf >= 2 && nf <= 7 && nr >= 2 && nr <= 6) {
            setKeyPawnSq(sq);
            playMoveSound();
          }
        },
      };
    }

    // 6: Knight Distance & Blind Spots
    if (formulaId === 6) {
      const path = knightPath("c3", knightTarget);
      const overlays: BoardOverlay[] = [];
      for (let i = 0; i + 1 < path.length; i++) {
        overlays.push({
          type: "arrow",
          from: path[i],
          to: path[i + 1],
          color: i === path.length - 2 ? "#4ade80" : "#38bdf8",
        });
      }
      return {
        pieces: { c3: "wn", [knightTarget]: "bk" },
        hl: { c3: "sel", [knightTarget]: "mark" },
        overlays,
        caption: `Tap ANY square! Shortest knight path c3 → ${knightTarget} takes ${path.length - 1} move(s): ${path.join(" → ")}.`,
        onSquare: (sq) => {
          if (sq !== "c3") {
            setKnightTarget(sq);
            playMoveSound();
          }
        },
      };
    }

    // 7: L-Shaped Queen Cutoff
    if (formulaId === 7) {
      const qf = fileIdx(queenSq),
        qr = rankIdx(queenSq);
      const kf = fileIdx(queenKingSq),
        kr = rankIdx(queenKingSq);
      const df = Math.abs(qf - kf),
        dr = Math.abs(qr - kr);
      const isKnightAway = (df === 1 && dr === 2) || (df === 2 && dr === 1);
      const overlays: BoardOverlay[] = [
        { type: "line", from: queenSq, to: sqn(qf, 8), color: "#38bdf8" },
        { type: "line", from: queenSq, to: sqn(qf, 1), color: "#38bdf8" },
        { type: "line", from: queenSq, to: sqn(1, qr), color: "#38bdf8" },
        { type: "line", from: queenSq, to: sqn(8, qr), color: "#38bdf8" },
        { type: "line", from: queenKingSq, to: queenSq, color: isKnightAway ? "#4ade80" : "#fde047", dashed: true },
      ];
      return {
        pieces: { [queenKingSq]: "bk", [queenSq]: "wq", a1: "wk" },
        hl: { [queenSq]: isKnightAway ? "good" : "sel", [queenKingSq]: "mark" },
        overlays,
        caption: `Tap to move ${queenTool === "q" ? "Queen" : "King"}. ${
          isKnightAway ? "Perfect L-shaped knight cutoff!" : "Move the Queen a knight's jump from the Black King."
        }`,
        onSquare: (sq) => {
          if (queenTool === "q" && sq !== queenKingSq && sq !== "a1") {
            setQueenSq(sq);
            playMoveSound();
          } else if (queenTool === "k" && sq !== queenSq && sq !== "a1") {
            setQueenKingSq(sq);
            playMoveSound();
          }
        },
        controls: (
          <div className="flex gap-2 justify-center">
            <Btn active={queenTool === "q"} onClick={() => setQueenTool("q")}>
              Move Queen
            </Btn>
            <Btn active={queenTool === "k"} onClick={() => setQueenTool("k")}>
              Move King
            </Btn>
          </div>
        ),
      };
    }

    // 9: Distant Opposition
    if (formulaId === 9) {
      const wSq = distGap === 3 ? "e2" : "e1";
      const bSq = distGap === 3 ? "e6" : "e7";
      return {
        pieces: { [wSq]: "wk", [bSq]: "bk" },
        hl: { [wSq]: "good", [bSq]: "mark" },
        overlays: [{ type: "line", from: wSq, to: bSq, color: "#4ade80", dashed: true }],
        caption: `${distGap} empty squares between ${wSq} and ${bSq} — whoever just moved holds distant opposition!`,
        controls: (
          <div className="flex gap-2 justify-center">
            <Btn active={distGap === 3} onClick={() => setDistGap(3)}>
              3-square gap (e2–e6)
            </Btn>
            <Btn active={distGap === 5} onClick={() => setDistGap(5)}>
              5-square gap (e1–e7)
            </Btn>
          </div>
        ),
      };
    }

    // Animated step-by-step sequences (4: Triangulation, 8: Fox/Outflanking, 10: Lucena, 11: Philidor)
    if (seq) {
      const g = new Chess(seq.fen);
      const hl: Record<string, Hl> = {};
      const overlays: BoardOverlay[] = [];
      let lastSan = "";
      for (let k = 0; k < Math.min(seqStep, seq.moves.length); k++) {
        const m = g.move(seq.moves[k]);
        if (k === seqStep - 1) {
          hl[m.from] = "last";
          hl[m.to] = "good";
          lastSan = m.san;
          overlays.push({ type: "arrow", from: m.from, to: m.to, color: "#4ade80" });
        }
      }
      if (formulaId === 4 && seqStep === 0) {
        overlays.push(
          { type: "arrow", from: "d4", to: "c4", color: "#38bdf8" },
          { type: "arrow", from: "c4", to: "d3", color: "#38bdf8" },
          { type: "arrow", from: "d3", to: "d4", color: "#4ade80" },
        );
      }
      if (formulaId === 10) {
        overlays.push({ type: "rect", from: "a5", to: "h5", color: "#fde047", dashed: true });
      }
      if (formulaId === 11) {
        overlays.push({ type: "rect", from: "a6", to: "h6", color: "#38bdf8", dashed: true });
      }
      return {
        pieces: fenToMap(g.fen()),
        hl,
        overlays,
        caption:
          seqStep === 0
            ? "Press ▶ Step to watch the technique unfold move by move on the board."
            : `Step ${seqStep} (${lastSan}): ${seq.notes[seqStep - 1] ?? ""}`,
        controls: (
          <div className="flex gap-2 justify-center">
            <Btn onClick={() => setSeqStep(0)} disabled={seqStep === 0}>
              ↺ Reset
            </Btn>
            <Btn
              kind="primary"
              onClick={() => {
                if (seqStep < seq.moves.length) {
                  const tmp = new Chess(seq.fen);
                  for (let k = 0; k <= seqStep; k++) {
                    const mv = tmp.move(seq.moves[k]);
                    if (k === seqStep) playMoveSound(mv);
                  }
                  setSeqStep((s) => s + 1);
                }
              }}
              disabled={seqStep >= seq.moves.length}
            >
              ▶ Next step ({seqStep}/{seq.moves.length})
            </Btn>
          </div>
        ),
      };
    }

    return { pieces: {}, hl: {}, overlays: [], caption: "" };
  }, [
    formulaId,
    sqPawn,
    sqKing,
    sqTool,
    sqTurn,
    paritySq,
    wrongFile,
    wrongBishopSq,
    oppW,
    oppB,
    oppTool,
    keyPawnSq,
    knightTarget,
    queenSq,
    queenKingSq,
    queenTool,
    distGap,
    seq,
    seqStep,
  ]);

  return (
    <div className="space-y-3">
      <Board
        pieces={view.pieces}
        highlights={view.hl}
        overlays={view.overlays}
        onSquare={view.onSquare}
        maxWidth={420}
      />
      {view.controls}
      <div className="rounded-xl bg-black/20 px-3 py-2 text-xs text-center text-[var(--chess-ink)]">
        {view.caption}
      </div>
    </div>
  );
}

export default function Formulas() {
  const { completeLevel } = useLevels();
  const [tab, setTab] = useState<string>("learn");
  const [formulaIdx, setFormulaIdx] = useState(0);
  const passFormula = () => completeLevel("formulas");

  const tabs: [string, string][] = [
    ["learn", "📖 Interactive Formulas (12)"],
    ["rulesq", "⬜ Rule of Square"],
    ["colour", "🎨 Square colour"],
    ["wrong", "🕳 Wrong rook pawn"],
    ["opp", "👑 Opposition"],
    ["key", "🔑 Key squares"],
    ["knight", "♞ Knight distance"],
    ["queen", "👸 Queen cut-off"],
    ["other", "🌉 Bridge / Coop / Philidor"],
    ["cards", "🎴 Flashcards"],
  ];

  const allCards = FORMULAS.flatMap((f) => f.cards.map(([q, a]) => ({ q: `${f.title}\n${q}`, a, kind: "formula" })));
  const activeFormula = FORMULAS[formulaIdx];

  return (
    <div>
      <H sub="Twelve geometric & endgame formulas. Tap squares or step through each board interactively, then drill with random positions.">
        Winning Formulas
      </H>
      <div className="flex flex-wrap gap-2 mb-4">
        {tabs.map(([k, l]) => (
          <Btn key={k} active={tab === k} onClick={() => setTab(k)}>
            {l}
          </Btn>
        ))}
      </div>

      {tab === "learn" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {FORMULAS.map((f, idx) => (
              <Btn
                key={f.id}
                active={formulaIdx === idx}
                onClick={() => setFormulaIdx(idx)}
              >
                {f.img} {idx + 1}. {f.title.split(" (")[0]}
              </Btn>
            ))}
          </div>

          <Card>
            <div className="grid lg:grid-cols-[minmax(0,420px)_1fr] gap-5 items-start">
              <InteractiveFormulaBoard key={activeFormula.id} formulaId={activeFormula.id} />

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--chess-accent)]">
                    Formula {formulaIdx + 1} of {FORMULAS.length}
                  </span>
                  <div className="flex gap-2">
                    <Btn onClick={() => setFormulaIdx((i) => Math.max(0, i - 1))} disabled={formulaIdx === 0}>
                      ◀ Prev
                    </Btn>
                    <Btn
                      kind="primary"
                      onClick={() => setFormulaIdx((i) => Math.min(FORMULAS.length - 1, i + 1))}
                      disabled={formulaIdx >= FORMULAS.length - 1}
                    >
                      Next ▶
                    </Btn>
                  </div>
                </div>
                <h3 className="text-2xl font-extrabold text-[var(--chess-accent)]">
                  {activeFormula.img} {activeFormula.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[var(--chess-ink)]">
                  {activeFormula.text}
                </p>
                <ul className="space-y-1.5 text-sm pt-1">
                  {activeFormula.steps.map((s, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="font-mono font-bold text-[var(--chess-accent)]">{i + 1}.</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>

          <PalaceView
            sl={slot("misc", 18 + activeFormula.id)}
            title={activeFormula.title}
            items={activeFormula.steps.map((s, i) => ({ label: `Step ${i + 1}`, text: s }))}
          />
        </div>
      )}

      {tab === "rulesq" && <MCQRunner build={buildSquare} count={8} title="Rule of the Square" onPerfect={passFormula} />}
      {tab === "colour" && <MCQRunner build={buildColour} count={10} title="Square colour parity" onPerfect={passFormula} />}
      {tab === "wrong" && <MCQRunner build={buildWrong} count={8} title="Wrong rook pawn" onPerfect={passFormula} />}
      {tab === "opp" && <MCQRunner build={buildOpp} count={8} title="Opposition" onPerfect={passFormula} />}
      {tab === "key" && <MCQRunner build={buildKey} count={8} title="Key squares" onPerfect={passFormula} />}
      {tab === "knight" && <MCQRunner build={buildKnight} count={8} title="Knight distance" onPerfect={passFormula} />}
      {tab === "queen" && <MCQRunner build={buildQueen} count={8} title="L-shaped queen cut-off" onPerfect={passFormula} />}
      {tab === "other" && <MCQRunner build={buildOther} count={8} title="Bridge, Outflanking & Philidor" onPerfect={passFormula} />}
      {tab === "cards" && <Flashcards cards={allCards} title="Formula cards" onPerfect={passFormula} />}
    </div>
  );
}
