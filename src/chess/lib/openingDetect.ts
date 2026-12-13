import { OPENINGS_A, type Opening } from "../data/openingsA";
import { OPENINGS_B } from "../data/openingsB";
import { GAMBITS } from "../data/gambits";

export type OpeningMatch = {
  name: string;
  eco: string;
  side: "w" | "b";
  matchedPlies: number; // how many half-moves matched
  kind: "opening" | "gambit" | "family";
};

const ALL: Array<{ op: Opening; kind: "opening" | "gambit" }> = [
  ...OPENINGS_A.map((op) => ({ op, kind: "opening" as const })),
  ...OPENINGS_B.map((op) => ({ op, kind: "opening" as const })),
  ...GAMBITS.map((op) => ({ op, kind: "gambit" as const })),
];

// Common family prefixes (longest/most specific first is handled by max-length pick).
const FAMILIES: Array<{ name: string; eco: string; moves: string[] }> = [
  { name: "Ruy Lopez", eco: "C60", moves: ["e4", "e5", "Nf3", "Nc6", "Bb5"] },
  { name: "Italian Game", eco: "C50", moves: ["e4", "e5", "Nf3", "Nc6", "Bc4"] },
  { name: "Scotch Game", eco: "C45", moves: ["e4", "e5", "Nf3", "Nc6", "d4"] },
  { name: "Petrov's Defence", eco: "C42", moves: ["e4", "e5", "Nf3", "Nf6"] },
  { name: "Four Knights Game", eco: "C47", moves: ["e4", "e5", "Nf3", "Nc6", "Nc3", "Nf6"] },
  { name: "King's Gambit", eco: "C30", moves: ["e4", "e5", "f4"] },
  { name: "Vienna Game", eco: "C25", moves: ["e4", "e5", "Nc3"] },
  { name: "Sicilian Defence", eco: "B20", moves: ["e4", "c5"] },
  { name: "French Defence", eco: "C00", moves: ["e4", "e6"] },
  { name: "Caro-Kann Defence", eco: "B10", moves: ["e4", "c6"] },
  { name: "Scandinavian Defence", eco: "B01", moves: ["e4", "d5"] },
  { name: "Pirc Defence", eco: "B07", moves: ["e4", "d6"] },
  { name: "Modern Defence", eco: "B06", moves: ["e4", "g6"] },
  { name: "Alekhine's Defence", eco: "B02", moves: ["e4", "Nf6"] },
  { name: "Nimzowitsch Defence", eco: "B00", moves: ["e4", "Nc6"] },
  { name: "Open Game", eco: "C20", moves: ["e4", "e5"] },
  { name: "Queen's Gambit Declined", eco: "D30", moves: ["d4", "d5", "c4", "e6"] },
  { name: "Queen's Gambit Accepted", eco: "D20", moves: ["d4", "d5", "c4", "dxc4"] },
  { name: "Slav Defence", eco: "D10", moves: ["d4", "d5", "c4", "c6"] },
  { name: "Queen's Gambit", eco: "D06", moves: ["d4", "d5", "c4"] },
  { name: "King's Indian Defence", eco: "E60", moves: ["d4", "Nf6", "c4", "g6"] },
  { name: "Nimzo-Indian Defence", eco: "E20", moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4"] },
  { name: "Queen's Indian Defence", eco: "E12", moves: ["d4", "Nf6", "c4", "e6", "Nf3", "b6"] },
  { name: "Grünfeld Defence", eco: "D80", moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5"] },
  { name: "Benoni Defence", eco: "A60", moves: ["d4", "Nf6", "c4", "c5"] },
  { name: "Dutch Defence", eco: "A80", moves: ["d4", "f5"] },
  { name: "London System", eco: "D02", moves: ["d4", "d5", "Nf3", "Nf6", "Bf4"] },
  { name: "Indian Defence", eco: "A45", moves: ["d4", "Nf6"] },
  { name: "Closed Game", eco: "D00", moves: ["d4", "d5"] },
  { name: "English Opening", eco: "A10", moves: ["c4"] },
  { name: "Réti Opening", eco: "A04", moves: ["Nf3"] },
  { name: "Bird's Opening", eco: "A02", moves: ["f4"] },
  { name: "Larsen's Opening", eco: "A01", moves: ["b3"] },
  { name: "King's Fianchetto Opening", eco: "A00", moves: ["g3"] },
  { name: "King's Pawn Opening", eco: "B00", moves: ["e4"] },
  { name: "Queen's Pawn Opening", eco: "A40", moves: ["d4"] },
];

function normalizeSan(s: string): string {
  return s.trim().replace(/[+#!?]+$/g, "");
}

function matchPlies(moves: string[], ref: string[]): number {
  const limit = Math.min(moves.length, ref.length);
  let matched = 0;
  for (let i = 0; i < limit; i++) {
    if (normalizeSan(moves[i]) === normalizeSan(ref[i])) matched++;
    else break;
  }
  return matched;
}

/**
 * Given the SAN move list played so far (from the start position),
 * return the best (longest-prefix) opening name. Prefers a specific named
 * line from the app's data when it clearly fits; falls back to a family name.
 */
export function detectOpening(moves: string[]): OpeningMatch | null {
  if (moves.length === 0) return null;

  // 1) Best family match (longest).
  let family: OpeningMatch | null = null;
  for (const f of FAMILIES) {
    const m = matchPlies(moves, f.moves);
    if (m === 0 || m < f.moves.length) {
      // Require the family prefix to be fully matched (so we don't guess).
      // Exception: allow 1-ply family for the very first move.
      if (!(f.moves.length === 1 && m === 1)) continue;
    }
    if (!family || m > family.matchedPlies) {
      family = { name: f.name, eco: f.eco, side: "w", matchedPlies: m, kind: "family" };
    }
  }

  // 2) Best specific match from our data (require full-ish confidence).
  let specific: OpeningMatch | null = null;
  let specificTied = false;
  for (const { op, kind } of ALL) {
    const m = matchPlies(moves, op.moves);
    if (m === 0) continue;
    // Require at least 3 plies to name a specific line, unless the line itself is very short.
    const minPlies = op.moves.length <= 4 ? 2 : 3;
    if (m < minPlies) continue;
    // Also require the match to cover a decent chunk of the line (or be long).
    if (m < Math.min(4, op.moves.length) && m < moves.length) continue;

    if (!specific || m > specific.matchedPlies) {
      specific = { name: op.name, eco: op.eco, side: op.side, matchedPlies: m, kind };
      specificTied = false;
    } else if (m === specific.matchedPlies) {
      // Ambiguous if a different line shares the same matched prefix.
      if (op.name !== specific.name) specificTied = true;
      if (kind === "gambit" && specific.kind !== "gambit") {
        specific = { name: op.name, eco: op.eco, side: op.side, matchedPlies: m, kind };
        // still tied in terms of depth ambiguity
      }
    }
  }
  // If several specific lines tie at the same depth, only trust a deep match.
  if (specific && specificTied && specific.matchedPlies < 8) {
    specific = null;
  }

  // Prefer a specific line only when it is meaningfully deeper than the family.
  if (specific && family) {
    if (specific.matchedPlies >= 6 || specific.matchedPlies >= family.matchedPlies + 2) return specific;
    return family;
  }
  if (specific && specific.matchedPlies >= 4) return specific;
  if (family) return family;
  if (specific) return specific;

  // Fallback: name the first move.
  const fm = firstMoveName(moves[0]);
  if (fm) return { name: fm, eco: "", side: "w", matchedPlies: 1, kind: "family" };
  return null;
}

/** Friendly name for the first move when no specific opening matched. */
export function firstMoveName(san: string): string | null {
  const s = normalizeSan(san);
  const map: Record<string, string> = {
    e4: "King's Pawn Opening",
    d4: "Queen's Pawn Opening",
    c4: "English Opening",
    Nf3: "Réti Opening",
    f4: "Bird's Opening",
    b3: "Larsen's Opening",
    g3: "King's Fianchetto Opening",
    b4: "Polish Opening",
    e3: "Van't Kruijs Opening",
    d3: "Mieses Opening",
    c3: "Saragossa Opening",
    Nc3: "Van Geet Opening",
    a3: "Anderssen's Opening",
    h3: "Clemenz Opening",
  };
  return map[s] ?? null;
}
