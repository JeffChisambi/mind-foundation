// Major System core: peg words (with pictures), encoder, chunking and answer checking.
import { ONE_DIGIT_PEGS, TWO_DIGIT_PEGS } from "@/data/majorPegs";

export interface Peg {
  word: string;
  emoji: string;
}

export const PEG2: Record<string, Peg> = Object.fromEntries(
  Object.entries(TWO_DIGIT_PEGS).map(([k, p]) => [k, { word: p.word.toLowerCase(), emoji: p.emoji }]),
);
export const PEG1: Record<string, Peg> = Object.fromEntries(
  Object.entries(ONE_DIGIT_PEGS).map(([k, p]) => [k, { word: p.word.toLowerCase(), emoji: p.emoji }]),
);

export interface PegItem extends Peg {
  digits: string;
}

/** Split a digit string into 2-digit chunks (left to right), last chunk may be 1 digit. */
export function chunkDigits(digits: string): string[] {
  const out: string[] = [];
  for (let i = 0; i < digits.length; i += 2) out.push(digits.slice(i, i + 2));
  return out;
}

/** The picture/word sequence for a string of digits. */
export function pegsFor(digits: string): PegItem[] {
  return chunkDigits(digits.replace(/\D/g, "")).map((c) => {
    const p = c.length === 2 ? PEG2[c] : PEG1[c];
    return { ...p, digits: c };
  });
}

/** Digits representing a number (no separators, no decimal point). */
export function digitsOf(n: number | string): string {
  return String(n).replace(/\D/g, "");
}

// ---------- Encoder: word -> digits (approximate, phonetic rules for English) ----------
export function encodeWord(input: string): string {
  let w = input.toLowerCase().replace(/[^a-z]/g, "");
  if (!w) return "";
  w = w
    .replace(/^(kn|gn|pn)/, "n")
    .replace(/^wr/, "r")
    .replace(/^ps/, "s")
    .replace(/^wh/, "w")
    .replace(/mb$/, "m")
    .replace(/tch/g, "ch")
    .replace(/dge/g, "je")
    .replace(/([aeiouy])gh/g, "$1")
    .replace(/(.)\1+/g, "$1");
  let out = "";
  for (let i = 0; i < w.length; i++) {
    const c = w[i];
    const n = w[i + 1] ?? "";
    const two = c + n;
    if (two === "ch" || two === "sh") { out += "6"; i++; continue; }
    if (two === "th") { out += "1"; i++; continue; }
    if (two === "ph") { out += "8"; i++; continue; }
    if (two === "ck") { out += "7"; i++; continue; }
    if (two === "ng" && i + 2 === w.length) { out += "2"; i++; continue; }
    switch (c) {
      case "s": case "z": out += "0"; break;
      case "t": case "d": out += "1"; break;
      case "n": out += "2"; break;
      case "m": out += "3"; break;
      case "r": out += "4"; break;
      case "l": out += "5"; break;
      case "j": out += "6"; break;
      case "k": case "q": out += "7"; break;
      case "f": case "v": out += "8"; break;
      case "p": case "b": out += "9"; break;
      case "c": out += n !== "" && "eiy".includes(n) ? "0" : "7"; break;
      case "g": out += n !== "" && "eiy".includes(n) ? "6" : "7"; break;
      case "x": out += "70"; break;
      default: break; // vowels, h, w, y
    }
  }
  return out;
}

function normWord(s: string) {
  return s.toLowerCase().replace(/[^a-z]/g, "");
}

/** Does the typed text (one or more words) encode the target digits? Exact peg words always accepted. */
export function wordsMatch(input: string, targetDigits: string): boolean {
  const tokens = input.split(/[\s,;+/→>]+/).filter(Boolean);
  if (tokens.length === 0) return false;
  const typed = tokens.map(normWord).join("");
  const expected = pegsFor(targetDigits).map((p) => normWord(p.word)).join("");
  if (typed === expected) return true;
  return tokens.map(encodeWord).join("") === targetDigits;
}

/** Compare typed numeric text with a target number. */
export function numberMatches(input: string, value: number, digits?: string): boolean {
  const cleaned = input.trim().replace(/[,\s_]/g, "");
  if (!/^\d*\.?\d+$/.test(cleaned) && !/^\d+\.$/.test(cleaned)) return false;
  const x = Number(cleaned);
  if (Number.isFinite(x) && Math.abs(x - value) < 1e-9) return true;
  if (digits && cleaned.replace(/\./g, "") === digits) return true;
  return false;
}

export function fmt(n: number): string {
  return n.toLocaleString("en-US");
}

const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
export function sup(n: number | string): string {
  return String(n).replace(/\d/g, (d) => SUP[Number(d)]);
}

export const CONSONANTS: { digit: string; sounds: string; letters: string; hint: string }[] = [
  { digit: "0", sounds: "s, z, soft c", letters: "S Z", hint: 'Z is the first letter of "zero"' },
  { digit: "1", sounds: "t, d, th", letters: "T D", hint: "t has 1 downstroke" },
  { digit: "2", sounds: "n", letters: "N", hint: "n has 2 downstrokes" },
  { digit: "3", sounds: "m", letters: "M", hint: "m has 3 downstrokes" },
  { digit: "4", sounds: "r", letters: "R", hint: 'the last letter of "four"' },
  { digit: "5", sounds: "l", letters: "L", hint: "L = Roman 50; five fingers make an L" },
  { digit: "6", sounds: "j, sh, ch, soft g", letters: "J Sh Ch", hint: "a flipped J looks like a 6" },
  { digit: "7", sounds: "k, hard c, hard g, q", letters: "K Q", hint: "K is built from two 7s" },
  { digit: "8", sounds: "f, v, ph", letters: "F V", hint: "a script f looks like an 8" },
  { digit: "9", sounds: "p, b", letters: "P B", hint: "p is a mirrored 9; b is upside-down" },
];
