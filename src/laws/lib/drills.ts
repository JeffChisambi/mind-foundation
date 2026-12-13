import { LAWS, lawByN, fullName } from "../data/laws";
import { ROOMS, roomOfLaw, posInRoom } from "../data/rooms";
import type { Law } from "../data/types";
import { masteryOf, type State } from "./store";

export type DrillKind =
  | "num2title"
  | "title2num"
  | "image2law"
  | "chain2law"
  | "meaning2law"
  | "locus2law"
  | "law2locus"
  | "law2image"
  | "law2room"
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
  { kind: "num2title", icon: "🔢", name: "Number → Law", desc: "You see 'Law 17'. Recall the law itself." },
  { kind: "title2num", icon: "📜", name: "Law → Number", desc: "You see the law. Name its number." },
  { kind: "locus2law", icon: "📍", name: "Location → Law", desc: "Stand at a spot in a room. What law lives there?" },
  { kind: "law2locus", icon: "🚪", name: "Law → Location", desc: "Which room and which spot holds this law?" },
  { kind: "image2law", icon: "🖼️", name: "Image → Law", desc: "A memory image appears. Which law does it encode?" },
  { kind: "law2image", icon: "👁️", name: "Law → Image", desc: "Which absurd image is attached to this law?" },
  { kind: "chain2law", icon: "🔗", name: "Chain → Law", desc: "The scene's beats are listed. Retrieve the law." },
  { kind: "meaning2law", icon: "💡", name: "Meaning → Law", desc: "Greene's idea in your own words. Which law?" },
  { kind: "law2room", icon: "🏛️", name: "Law → Room", desc: "Which of the 8 rooms is this law in?" },
  { kind: "neighbor", icon: "↔️", name: "Walk the Path", desc: "What comes right before / after a given law?" },
  { kind: "recall", icon: "🧠", name: "Replay the Scene", desc: "Self-graded: reconstruct the scene, then check it." },
  { kind: "mixed", icon: "🎲", name: "Mixed Drill", desc: "A random blend of everything above." },
];

export type Response = "type-law" | "type-title" | "type-number" | "choice" | "self";

export interface Option {
  key: string;
  label: string;
  correct: boolean;
}

export interface Question {
  kind: DrillKind;
  /** the law being tested (stats are credited to this) */
  n: number;
  heading: string;
  prompt: string;
  sub?: string;
  chain?: string[];
  response: Response;
  options?: Option[];
  /** displayed answer after submission */
  answer: string;
  /** for self-graded recall */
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

/** Distractor laws – half from the same room (the confusable ones), rest anywhere */
function distractors(n: number, count = 3): Law[] {
  const room = Math.floor((n - 1) / 6);
  const same = shuffle(LAWS.filter((l) => l.n !== n && Math.floor((l.n - 1) / 6) === room));
  const other = shuffle(LAWS.filter((l) => l.n !== n && Math.floor((l.n - 1) / 6) !== room));
  const out: Law[] = [];
  const sameCount = Math.min(2, count);
  out.push(...same.slice(0, sameCount));
  out.push(...other.slice(0, count - out.length));
  return shuffle(out);
}

function lawOptions(n: number, label: (l: Law) => string): Option[] {
  const correct = lawByN(n);
  const opts: Option[] = [
    { key: String(correct.n), label: label(correct), correct: true },
    ...distractors(n).map((l) => ({ key: String(l.n), label: label(l), correct: false })),
  ];
  return shuffle(opts);
}

const locusLabel = (l: Law) => `${roomOfLaw(l.n).emoji} ${roomOfLaw(l.n).name} — ${l.locus}`;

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

const CHOICE_ONLY: DrillKind[] = ["law2locus", "law2image", "law2room"];

export function buildQuestion(kind: DrillKind, n: number, pref: Pref): Question {
  if (kind === "mixed") {
    const kinds = DRILLS.filter((d) => d.kind !== "mixed" && d.kind !== "recall").map((d) => d.kind);
    return buildQuestion(rand(kinds), n, pref);
  }
  const law = lawByN(n);
  const room = roomOfLaw(n);
  const typed = pref === "type" && !CHOICE_ONLY.includes(kind);

  switch (kind) {
    case "num2title":
      return {
        kind,
        n,
        heading: "Name the law",
        prompt: `Law ${n}`,
        sub: `${room.emoji} ${room.name} · stop ${posInRoom(n)} of 6`,
        response: typed ? "type-title" : "choice",
        options: typed ? undefined : lawOptions(n, (l) => l.title),
        answer: law.title,
      };
    case "title2num":
      return {
        kind,
        n,
        heading: "Which law number is this?",
        prompt: law.title,
        response: typed ? "type-number" : "choice",
        options: typed
          ? undefined
          : lawOptions(n, (l) => `Law ${l.n}`),
        answer: `Law ${n}`,
      };
    case "locus2law":
      return {
        kind,
        n,
        heading: "Walk to this location. Which law lives here?",
        prompt: `${room.emoji} ${room.name}`,
        sub: `Stop ${posInRoom(n)} of 6 — ${law.locus}`,
        response: typed ? "type-law" : "choice",
        options: typed ? undefined : lawOptions(n, (l) => `${l.n}. ${l.title}`),
        answer: fullName(law),
      };
    case "law2locus":
      return {
        kind,
        n,
        heading: "Where in the palace does this law live?",
        prompt: `Law ${n} — ${law.title}`,
        response: "choice",
        options: lawOptions(n, locusLabel),
        answer: locusLabel(law),
      };
    case "image2law":
      return {
        kind,
        n,
        heading: "Which law does this image encode?",
        prompt: law.image,
        sub: `Action: ${law.action}`,
        response: typed ? "type-law" : "choice",
        options: typed ? undefined : lawOptions(n, (l) => `${l.n}. ${l.title}`),
        answer: fullName(law),
      };
    case "law2image":
      return {
        kind,
        n,
        heading: "Which image belongs to this law?",
        prompt: `Law ${n} — ${law.title}`,
        response: "choice",
        options: lawOptions(n, (l) => l.image),
        answer: law.image,
      };
    case "chain2law":
      return {
        kind,
        n,
        heading: "Retrieve the law from its memory chain",
        prompt: "Replay the chain…",
        chain: law.chain,
        sub: `Feeling: ${law.emotion}`,
        response: typed ? "type-law" : "choice",
        options: typed ? undefined : lawOptions(n, (l) => `${l.n}. ${l.title}`),
        answer: fullName(law),
      };
    case "meaning2law":
      return {
        kind,
        n,
        heading: "Which law is this the deeper meaning of?",
        prompt: law.meaning,
        response: typed ? "type-law" : "choice",
        options: typed ? undefined : lawOptions(n, (l) => `${l.n}. ${l.title}`),
        answer: fullName(law),
      };
    case "law2room": {
      const others = shuffle(ROOMS.filter((r) => r.id !== room.id)).slice(0, 3);
      const opts = shuffle([
        { key: String(room.id), label: `${room.emoji} ${room.name}`, correct: true },
        ...others.map((r) => ({ key: String(r.id), label: `${r.emoji} ${r.name}`, correct: false })),
      ]);
      return {
        kind,
        n,
        heading: "Which room holds this law?",
        prompt: `Law ${n} — ${law.title}`,
        response: "choice",
        options: opts,
        answer: `${room.emoji} ${room.name} (Laws ${room.id * 6 - 5}–${room.id * 6})`,
      };
    }
    case "neighbor": {
      const after = n > 1 && (n === 48 || Math.random() < 0.5);
      const base = after ? n - 1 : n + 1;
      const baseLaw = lawByN(base);
      return {
        kind,
        n,
        heading: after ? "Walking forward: what comes NEXT?" : "Walking backward: what comes BEFORE?",
        prompt: `Law ${base} — ${baseLaw.title}`,
        sub: `${roomOfLaw(base).emoji} ${roomOfLaw(base).name} · ${baseLaw.locus}`,
        response: typed ? "type-law" : "choice",
        options: typed ? undefined : lawOptions(n, (l) => `${l.n}. ${l.title}`),
        answer: fullName(law),
      };
    }
    case "recall": {
      const variantA = Math.random() < 0.5;
      return {
        kind,
        n,
        heading: variantA ? "Stand here. Replay the scene aloud." : "Say where it lives and replay the scene.",
        prompt: variantA ? `${room.emoji} ${room.name} — ${law.locus}` : `Law ${n} — ${law.title}`,
        sub: variantA ? `Stop ${posInRoom(n)} of 6. Name the law, then the image, action and emotion.` : "Room → location → image → action → emotion.",
        response: "self",
        answer: fullName(law),
        recallSteps: [
          ...(variantA ? [{ label: "LAW", text: law.title }] : [{ label: "LOCATION", text: `${room.name} — ${law.locus}` }]),
          { label: "IMAGE", text: law.image },
          { label: "ACTION", text: law.action },
          { label: "EMOTION", text: law.emotion },
          ...(variantA ? [] : []),
        ],
      };
    }
  }
  return buildQuestion("num2title", n, pref);
}
