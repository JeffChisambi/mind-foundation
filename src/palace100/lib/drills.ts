import { PEGS, pegByN } from "../data/pegs";
import { WINGS, wingOfPeg } from "../data/wings";
import type { PegStop } from "../data/types";
import { masteryOf, type State } from "./store";

export type DrillKind =
  | "num2peg"
  | "peg2num"
  | "locus2peg"
  | "num2locus"
  | "scene2num"
  | "num2wing"
  | "neighbor"
  | "recall"
  | "mixed";

export interface DrillInfo {
  kind: DrillKind;
  icon: string;
  name: string;
  desc: string;
}

export const DRILLS: DrillInfo[] = [
  { kind: "num2peg", icon: "🔢", name: "Number → Image", desc: "You see '47'. Recall the peg word and image." },
  { kind: "peg2num", icon: "🖼️", name: "Image → Number", desc: "You see '🪨 Rock'. Name its 2-digit number." },
  { kind: "locus2peg", icon: "📍", name: "Location → Peg", desc: "Stand at a stop in a wing. Which number & image live there?" },
  { kind: "num2locus", icon: "🚪", name: "Number → Location", desc: "Which wing and which stop holds this number?" },
  { kind: "scene2num", icon: "🎬", name: "Scene → Number", desc: "An action & emotion clue appears. Which number?" },
  { kind: "num2wing", icon: "🏛️", name: "Number → Wing", desc: "Which of the 10 wings houses this number?" },
  { kind: "neighbor", icon: "↔️", name: "Walk the Wing", desc: "What peg comes right before / after this stop?" },
  { kind: "recall", icon: "🧠", name: "Replay the Scene", desc: "Self-graded: picture the full scene, then check it." },
  { kind: "mixed", icon: "🎲", name: "Mixed Drill", desc: "A balanced blend of all recall angles." },
];

export type Response = "type-word" | "type-number" | "choice" | "self";

export interface Option {
  key: string;
  label: string;
  correct: boolean;
}

export interface Question {
  kind: DrillKind;
  n: number;
  heading: string;
  prompt: string;
  sub?: string;
  chain?: string[];
  response: Response;
  options?: Option[];
  answer: string;
  recallSteps?: { label: string; text: string }[];
}

export type Pref = "type" | "choice";

const shuffle = <T,>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const rand = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

function distractors(n: number, count = 3): PegStop[] {
  const wing = Math.floor(n / 10);
  const same = shuffle(PEGS.filter((p) => p.n !== n && Math.floor(p.n / 10) === wing));
  const other = shuffle(PEGS.filter((p) => p.n !== n && Math.floor(p.n / 10) !== wing));
  const out: PegStop[] = [];
  const sameCount = Math.min(2, count);
  out.push(...same.slice(0, sameCount));
  out.push(...other.slice(0, count - out.length));
  return shuffle(out);
}

function pegOptions(n: number, label: (p: PegStop) => string): Option[] {
  const correct = pegByN(n);
  return shuffle([
    { key: String(correct.n), label: label(correct), correct: true },
    ...distractors(n).map((p) => ({ key: String(p.n), label: label(p), correct: false })),
  ]);
}

const locusLabel = (p: PegStop) => `${wingOfPeg(p.n).emoji} ${wingOfPeg(p.n).name} — ${p.locus}`;

export function weightedPick(pool: number[], count: number, state: State, avoid?: number): number[] {
  const items = pool.map((n) => {
    const m = masteryOf(state.stats[n]);
    const w = m === "new" ? 2.5 : m === "weak" ? 4 : m === "shaky" ? 2 : 0.8;
    return { n, w: n === avoid ? 0.05 : w };
  });
  const out: number[] = [];
  while (out.length < count && items.length) {
    const total = items.reduce((s, i) => s + i.w, 0);
    let r = Math.random() * total;
    let idx = 0;
    for (let i = 0; i < items.length; i++) {
      r -= items[i].w;
      if (r <= 0) {
        idx = i;
        break;
      }
    }
    out.push(items[idx].n);
    items.splice(idx, 1);
  }
  return out;
}

export function makeQuestion(kind: DrillKind, n: number, pref: Pref): Question {
  const k = kind === "mixed" ? rand(DRILLS.filter((d) => d.kind !== "mixed" && d.kind !== "recall")).kind : kind;
  const p = pegByN(n);
  const w = wingOfPeg(n);

  switch (k) {
    case "num2peg":
      return {
        kind: k,
        n,
        heading: "Number → Peg Word & Image",
        prompt: p.code,
        sub: `${w.emoji} ${w.name} · ${w.consonant}`,
        response: pref === "type" ? "type-word" : "choice",
        options: pegOptions(n, (x) => `${x.emoji} ${x.word}`),
        answer: `${p.emoji} ${p.word} (${p.speak})`,
      };

    case "peg2num":
      return {
        kind: k,
        n,
        heading: "Peg Image → 2-Digit Number",
        prompt: `${p.emoji} ${p.word}`,
        sub: p.speak,
        response: pref === "type" ? "type-number" : "choice",
        options: pegOptions(n, (x) => `${x.code} · ${wingOfPeg(x.n).name}`),
        answer: `${p.code} · ${p.word} (${w.name} — ${p.locus})`,
      };

    case "locus2peg":
      return {
        kind: k,
        n,
        heading: "Walk to this locus — what lives here?",
        prompt: `${w.emoji} ${w.name} — ${p.locus}`,
        sub: `Stop ${(n % 10) + 1} of 10`,
        response: "choice",
        options: pegOptions(n, (x) => `${x.code} · ${x.emoji} ${x.word}`),
        answer: `${p.code} · ${p.emoji} ${p.word}`,
      };

    case "num2locus":
      return {
        kind: k,
        n,
        heading: "Where does this number live?",
        prompt: `${p.code} · ${p.emoji} ${p.word}`,
        response: "choice",
        options: pegOptions(n, locusLabel),
        answer: locusLabel(p),
      };

    case "scene2num":
      return {
        kind: k,
        n,
        heading: "Which number triggers this scene?",
        prompt: p.action,
        sub: `Emotion: ${p.emotion} · Locus: ${p.locus}`,
        response: pref === "type" ? "type-number" : "choice",
        options: pegOptions(n, (x) => `${x.code} · ${x.emoji} ${x.word}`),
        answer: `${p.code} · ${p.emoji} ${p.word}`,
      };

    case "num2wing": {
      const otherWings = shuffle(WINGS.filter((x) => x.id !== w.id)).slice(0, 3);
      return {
        kind: k,
        n,
        heading: "Which wing holds this number?",
        prompt: `${p.code} · ${p.emoji} ${p.word}`,
        response: "choice",
        options: shuffle([w, ...otherWings]).map((x) => ({
          key: String(x.id),
          label: `${x.emoji} ${x.name} (${x.consonant})`,
          correct: x.id === w.id,
        })),
        answer: `${w.emoji} ${w.name} (${w.consonant})`,
      };
    }

    case "neighbor": {
      const dir = n % 10 === 0 ? 1 : n % 10 === 9 ? -1 : Math.random() < 0.5 ? 1 : -1;
      const targetN = n + dir;
      const target = pegByN(targetN);
      return {
        kind: k,
        n: targetN,
        heading: dir === 1 ? "Step forward in the wing →" : "← Step backward in the wing",
        prompt: dir === 1 ? `Right after ${p.code} (${p.emoji} ${p.word})…` : `Right before ${p.code} (${p.emoji} ${p.word})…`,
        sub: `${w.emoji} ${w.name}`,
        response: "choice",
        options: pegOptions(targetN, (x) => `${x.code} · ${x.emoji} ${x.word} (${x.locus})`),
        answer: `${target.code} · ${target.emoji} ${target.word} — ${target.locus}`,
      };
    }

    case "recall":
    default:
      return {
        kind: "recall",
        n,
        heading: "Close your eyes and walk to this stop",
        prompt: `${p.code}`,
        sub: `${w.emoji} ${w.name} — ${p.locus}`,
        response: "self",
        answer: `${p.emoji} ${p.word}`,
        recallSteps: [
          { label: "Image & Word", text: `${p.emoji} ${p.word} (${p.speak})` },
          { label: "Action", text: p.action },
          { label: "Emotion", text: p.emotion },
          { label: "Full Scene", text: p.scene },
        ],
      };
  }
}

export function checkTypedAnswer(q: Question, raw: string): boolean {
  const clean = raw.trim().toLowerCase();
  if (!clean) return false;
  const p = pegByN(q.n);
  if (q.response === "type-number") {
    const digits = clean.replace(/\D/g, "");
    if (!digits) return false;
    return digits === p.code || Number(digits) === p.n;
  }
  const letters = clean.replace(/[^a-z]/g, "");
  return letters === p.word.toLowerCase().replace(/[^a-z]/g, "");
}
