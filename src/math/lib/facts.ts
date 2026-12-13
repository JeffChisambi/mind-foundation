import { digitsOf, fmt, numberMatches, sup, wordsMatch } from './major';

export type WordPart = { t: 'text'; v: string } | { t: 'word'; digits: string };

export interface Fact {
  id: string;
  label: string; // "47²"
  answerValue: number;
  answerText: string; // "2,209"
  answerDigits: string; // "2209"
  wordParts: WordPart[]; // how to show the question using peg words
  inverseLabel: string; // "√2,209 = ?"
  inverseAnswer: number;
  inverseWord: string; // "root" | "base" | "exponent" | "factor"
  group: string;
}

export interface Question {
  factId: string;
  mode: string;
  title: string;
  prompt?: string;
  parts?: WordPart[];
  imageDigits?: string; // show the picture strip for these digits
  inputKind: 'number' | 'words' | 'yesno' | 'list';
  placeholder?: string;
  check: (input: string) => boolean;
  answerText: string; // revealed after answering
  revealDigits?: string; // show picture strip of these digits on reveal
  revealNote?: string;
}

export const MODE_INFO: Record<string, { label: string; desc: string }> = {
  direct: { label: 'Number → Answer', desc: 'See the question, type the answer.' },
  wordToAnswer: { label: 'Word → Answer', desc: 'See the peg word(s) for the numbers, type the answer.' },
  answerToImage: { label: 'Answer → Words', desc: 'See the question, type the picture words that encode the answer.' },
  imageToAnswer: { label: 'Words → Answer', desc: 'See the picture words of an answer, type the number they encode.' },
  reverse: { label: 'Reverse', desc: 'See the answer, find the root / exponent / factor.' },
  imageToBase: { label: 'Words → Root', desc: 'See the picture words of an answer, type the root/exponent that produced it.' },
};

export function makeFactQuestion(f: Fact, mode: string): Question {
  const decimals = f.answerText.includes('.');
  switch (mode) {
    case 'wordToAnswer':
      return {
        factId: f.id, mode,
        title: 'Decode the peg words, then give the answer',
        parts: f.wordParts,
        inputKind: 'number',
        placeholder: 'Type the answer…',
        check: (i) => numberMatches(i, f.answerValue, f.answerDigits),
        answerText: `${f.label} = ${f.answerText}`,
        revealDigits: f.answerDigits,
      };
    case 'answerToImage':
      return {
        factId: f.id, mode,
        title: 'Type the picture words that encode the answer',
        prompt: `${f.label} = ?`,
        inputKind: 'words',
        placeholder: 'e.g. two or more words separated by spaces',
        check: (i) => wordsMatch(i, f.answerDigits),
        answerText: `${f.label} = ${f.answerText}`,
        revealDigits: f.answerDigits,
        revealNote: 'Any word with the right consonant sounds is accepted.',
      };
    case 'imageToAnswer':
      return {
        factId: f.id, mode,
        title: 'These pictures encode a number. What is it?',
        imageDigits: f.answerDigits,
        inputKind: 'number',
        placeholder: decimals ? 'Type the decimal number…' : 'Type the number…',
        check: (i) => numberMatches(i, f.answerValue, f.answerDigits),
        answerText: `${f.answerText}  (${f.label})`,
        revealDigits: f.answerDigits,
      };
    case 'reverse':
      return {
        factId: f.id, mode,
        title: `Find the ${f.inverseWord}`,
        prompt: f.inverseLabel,
        inputKind: 'number',
        placeholder: `Type the ${f.inverseWord}…`,
        check: (i) => numberMatches(i, f.inverseAnswer),
        answerText: `${f.inverseWord} = ${f.inverseAnswer}   (${f.label} = ${f.answerText})`,
        revealDigits: f.answerDigits,
      };
    case 'imageToBase':
      return {
        factId: f.id, mode,
        title: `These pictures encode the answer. What is the ${f.inverseWord}?`,
        imageDigits: f.answerDigits,
        inputKind: 'number',
        placeholder: `Type the ${f.inverseWord}…`,
        check: (i) => numberMatches(i, f.inverseAnswer),
        answerText: `${f.label} = ${f.answerText}  →  ${f.inverseWord} ${f.inverseAnswer}`,
        revealDigits: f.answerDigits,
      };
    case 'direct':
    default:
      return {
        factId: f.id, mode: 'direct',
        title: 'Type the answer',
        prompt: `${f.label} = ?`,
        inputKind: 'number',
        placeholder: 'Type the answer…',
        check: (i) => numberMatches(i, f.answerValue, f.answerDigits),
        answerText: `${f.label} = ${f.answerText}`,
        revealDigits: f.answerDigits,
      };
  }
}

// ---------- Fact builders ----------
const w = (digits: string | number): WordPart => ({ t: 'word', digits: digitsOf(digits) });
const t = (v: string): WordPart => ({ t: 'text', v });

export function rangeGroup(n: number): string {
  const lo = Math.floor((n - 1) / 10) * 10 + 1;
  return `${lo}–${lo + 9}`;
}

export const squareFacts: Fact[] = Array.from({ length: 100 }, (_, i) => {
  const n = i + 1;
  const v = n * n;
  return {
    id: `sq-${n}`,
    label: `${n}²`,
    answerValue: v,
    answerText: fmt(v),
    answerDigits: String(v),
    wordParts: [w(n), t(' squared')],
    inverseLabel: `√${fmt(v)} = ?`,
    inverseAnswer: n,
    inverseWord: 'root',
    group: rangeGroup(n),
  };
});

export const cubeFacts: Fact[] = Array.from({ length: 100 }, (_, i) => {
  const n = i + 1;
  const v = n ** 3;
  return {
    id: `cu-${n}`,
    label: `${n}³`,
    answerValue: v,
    answerText: fmt(v),
    answerDigits: String(v),
    wordParts: [w(n), t(' cubed')],
    inverseLabel: `∛${fmt(v)} = ?`,
    inverseAnswer: n,
    inverseWord: 'cube root',
    group: rangeGroup(n),
  };
});

export const cubeRootFacts: Fact[] = Array.from({ length: 100 }, (_, i) => {
  const n = i + 1;
  const v = Math.round(Math.cbrt(n) * 1000) / 1000;
  const text = v.toFixed(3);
  return {
    id: `cr-${n}`,
    label: `∛${n}`,
    answerValue: v,
    answerText: text,
    answerDigits: text.replace('.', ''),
    wordParts: [t('cube root of '), w(n)],
    inverseLabel: `Which whole number n has ∛n = ${text}?`,
    inverseAnswer: n,
    inverseWord: 'number',
    group: rangeGroup(n),
  };
});

export const POWER_BASES = [2, 3, 5];
export const powerFacts: Fact[] = POWER_BASES.flatMap((b) =>
  Array.from({ length: 20 }, (_, i) => {
    const e = i + 1;
    const v = b ** e;
    return {
      id: `pw-${b}-${e}`,
      label: `${b}${sup(e)}`,
      answerValue: v,
      answerText: fmt(v),
      answerDigits: String(v),
      wordParts: [t(`${b} to the power of `), w(e)],
      inverseLabel: `${b}^? = ${fmt(v)}`,
      inverseAnswer: e,
      inverseWord: 'exponent',
      group: `Powers of ${b}`,
    } as Fact;
  }),
);

// ---------- Times tables ----------
export function timesFact(a: number, b: number): Fact {
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const v = a * b;
  return {
    id: `t-${lo}x${hi}`,
    label: `${a} × ${b}`,
    answerValue: v,
    answerText: fmt(v),
    answerDigits: String(v),
    wordParts: [w(a), t(' × '), w(b)],
    inverseLabel: `${a} × ? = ${fmt(v)}`,
    inverseAnswer: b,
    inverseWord: 'missing factor',
    group: '',
  };
}
