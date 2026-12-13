import { ONE_DIGIT_PEGS, TWO_DIGIT_PEGS } from "@/data/majorPegs";

/**
 * CORE DATA — the Major System code for 1–100.
 * Uses the unified canonical peg words shared with Major Math Memory.
 */

export type NumberCard = {
  /** the number itself, 1–100 */
  n: number;
  /** the picture word */
  word: string;
  /** the picture, expressed as an emoji */
  emoji: string;
  /** consonant sounds, e.g. ["T","N"] for Tin */
  sounds: string[];
  /** how to say the sounds, e.g. "Tuh + Nuh" */
  speak: string;
};

export const NUMBERS: NumberCard[] = Array.from({ length: 100 }, (_, idx) => {
  const n = idx + 1;
  if (n <= 9) {
    const p = ONE_DIGIT_PEGS[String(n)];
    return { n, word: p.word, emoji: p.emoji, sounds: p.sounds.split(""), speak: p.speak };
  }
  if (n <= 99) {
    const p = TWO_DIGIT_PEGS[String(n)];
    return { n, word: p.word, emoji: p.emoji, sounds: p.sounds.split(""), speak: p.speak };
  }
  return {
    n: 100,
    word: "Doses",
    emoji: "💊",
    sounds: ["D", "S", "S"],
    speak: "Duh + Sss + Sss",
  };
});

export const BY_NUMBER = new Map<number, NumberCard>(NUMBERS.map((c) => [c.n, c]));
export const BY_WORD = new Map<string, NumberCard>(
  NUMBERS.map((c) => [c.word.toLowerCase(), c]),
);

export function card(n: number): NumberCard {
  const c = BY_NUMBER.get(n);
  if (!c) throw new Error(`No picture for ${n}`);
  return c;
}

export function word(n: number): string {
  return card(n).word;
}
