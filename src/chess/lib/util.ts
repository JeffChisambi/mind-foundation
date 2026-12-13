import { Chess, type Move, type Square } from "chess.js";
import { PIECES, sqLabel, sqWord, article, ALL_SQ } from "../data/core";

export function fenToMap(fen: string): Record<string, string> {
  const map: Record<string, string> = {};
  const rows = fen.split(" ")[0].split("/");
  rows.forEach((row, ri) => {
    let fi = 0;
    for (const ch of row) {
      if (/\d/.test(ch)) fi += +ch;
      else {
        map["abcdefgh"[fi] + (8 - ri)] = (ch === ch.toUpperCase() ? "w" : "b") + ch.toLowerCase();
        fi++;
      }
    }
  });
  return map;
}

export const shortName = (key: string) => PIECES[key].name.split(" (")[0];
export const pieceTag = (key: string) => `${PIECES[key].emoji} ${shortName(key)}`;

export function moveStory(m: Move): string {
  const pc = m.color + m.piece;
  if (m.flags.includes("k") || m.flags.includes("q")) {
    const rk = m.color + "r";
    const kingside = m.flags.includes("k");
    return `${pieceTag(pc)} and ${pieceTag(rk)} do a magic swap (${kingside ? "short" : "long"} castling): the king hops two squares to ${sqLabel(m.to)} and the rook jumps right over him to land beside him.`;
  }
  let s = `${pieceTag(pc)} ${PIECES[pc].verb} from ${sqLabel(m.from)} to ${sqLabel(m.to)}`;
  if (m.captured) s += `, crashing into ${pieceTag(m.color === "w" ? "b" + m.captured : "w" + m.captured)} and wiping it off the board`;
  if (m.promotion) s += `, then transforms into ${pieceTag(m.color + m.promotion)} in a puff of glitter`;
  if (m.san.includes("#")) s += " – 🚨🚨 CHECKMATE: every siren in town screams!";
  else if (m.san.includes("+")) s += " – 🚨 a siren blares: CHECK!";
  return s + ".";
}

export function stationLine(spot: string, object: string, m: Move): string {
  return `Walk to ${spot}: there stands ${article(object)}. ${moveStory(m)} Glue it: the ${object} is dripping with ${sqWord(m.to)} (${m.to}).`;
}

// automatic explanation of a move for engine games / extra notes
export function autoNote(m: Move, evBefore: number | null, evAfter: number | null): string {
  const parts: string[] = [];
  const names: Record<string, string> = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };
  if (m.flags.includes("k")) parts.push("Castles short: king to safety, rook activated.");
  else if (m.flags.includes("q")) parts.push("Castles long: king tucked away, rook joins the centre quickly.");
  else {
    const centre = ["d4", "e4", "d5", "e5"];
    if (m.piece === "p" && centre.includes(m.to)) parts.push("Pawn grabs/holds the centre.");
    else if (m.piece === "p" && m.captured) parts.push("Pawn capture changes the pawn structure and opens a file.");
    else if (m.piece === "p") parts.push("Pawn advance: gains space or prepares a break.");
    if (m.piece === "n") parts.push(`Knight jumps to ${m.to}${centre.includes(m.to) ? " in the centre where it controls more squares" : ""}.`);
    if (m.piece === "b") parts.push(`Bishop slides to ${m.to} to control a long diagonal.`);
    if (m.piece === "r") parts.push(`Rook relocates to ${m.to}${["d", "e", "c"].includes(m.to[0]) ? " to fight for an important file" : ""}.`);
    if (m.piece === "q") parts.push(`Queen heads to ${m.to}, pressuring targets.`);
    if (m.piece === "k") parts.push("King step – improves safety or activity.");
  }
  if (m.captured) parts.push(`Captures a ${names[m.captured]} on ${m.to}.`);
  if (m.promotion) parts.push("Promotes!");
  if (m.san.includes("#")) parts.push("Checkmate.");
  else if (m.san.includes("+")) parts.push("Check – forces a reply.");
  if (evBefore !== null && evAfter !== null) {
    const d = (evAfter - evBefore) / 100;
    if (Math.abs(d) < 0.15) parts.push("Engine: keeps the balance.");
    else parts.push(`Engine: ${d > 0 ? "good for White" : "good for Black"} (shift ${d > 0 ? "+" : ""}${d.toFixed(1)}).`);
  }
  return parts.join(" ");
}

// ── tiny progress store ──
const KEY = "chessMajorStats_v1";
type Stats = Record<string, { ok: number; total: number }>;
export function readStats(): Stats { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; } }
export function record(kind: string, ok: boolean) {
  const s = readStats(); const e = s[kind] || { ok: 0, total: 0 };
  e.total++; if (ok) e.ok++; s[kind] = e;
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* ignore */ }
}
const WKEY = "chessMajorWeak_v1";
export function readWeak(): Record<string, number> { try { return JSON.parse(localStorage.getItem(WKEY) || "{}"); } catch { return {}; } }
export function bumpWeak(sq: string, ok: boolean) {
  const w = readWeak(); w[sq] = Math.max(0, (w[sq] || 0) + (ok ? -1 : 2));
  try { localStorage.setItem(WKEY, JSON.stringify(w)); } catch { /* ignore */ }
}

export function mapToFen(map: Record<string, string>, turn: "w" | "b" = "w"): string {
  const rows: string[] = [];
  for (let r = 8; r >= 1; r--) {
    let row = ""; let empty = 0;
    for (const f of "abcdefgh") {
      const p = map[f + r];
      if (!p) empty++;
      else { if (empty) { row += empty; empty = 0; } row += p[0] === "w" ? p[1].toUpperCase() : p[1]; }
    }
    if (empty) row += empty;
    rows.push(row);
  }
  return rows.join("/") + ` ${turn} - - 0 1`;
}

const TN: Record<string, string> = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };
// Describes what the moved piece does from its new square (targets, defended pieces, centre control).
export function moveEffect(m: Move): string {
  const g = new Chess(m.after);
  const opp = m.color === "w" ? "b" : "w";
  const atk: string[] = [], def: string[] = [], centre: string[] = [];
  for (const sq of ALL_SQ) {
    if (!g.attackers(sq as Square, m.color).includes(m.to as Square)) continue;
    const p = g.get(sq as Square);
    if (p && p.color === opp) atk.push(`${TN[p.type]} ${sq}`);
    else if (p && p.color === m.color && p.type !== "k") def.push(`${TN[p.type]} ${sq}`);
    if (["d4", "e4", "d5", "e5"].includes(sq)) centre.push(sq);
  }
  const bits: string[] = [];
  if (m.flags.includes("k") || m.flags.includes("q")) return "King is safe and the rook leaves the corner – two jobs in one move.";
  if (atk.length) bits.push(`now attacks ${atk.slice(0, 4).join(", ")}`);
  if (def.length) bits.push(`guards ${def.slice(0, 3).join(", ")}`);
  if (centre.length && m.piece !== "k") bits.push(`controls the centre (${centre.join(", ")})`);
  if (!bits.length) bits.push(m.piece === "p" ? "gains space and changes the pawn structure" : "improves piece placement");
  return `From ${m.to} the ${TN[m.piece]} ${bits.join("; ")}.`;
}
