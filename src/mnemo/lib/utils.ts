import { BY_NUMBER, BY_WORD } from "../data/numbers";
import { BY_PAIR, type PairCard } from "../data/pao";

export const cn = (...inputs: unknown[]): string => {
  // tiny local class-merge so we do not need tailwind-merge at runtime everywhere
  const out: string[] = [];
  for (const i of inputs) {
    if (typeof i === "string" && i.trim()) out.push(i.trim());
    else if (Array.isArray(i)) {
      const nested = cn(...(i as unknown[]));
      if (nested) out.push(nested);
    }
  }
  return out.join(" ");
};

export const pad2 = (n: number): string => String(n).padStart(2, "0");

export const randint = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min + 1)) + min;

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function normalizeWord(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z]/g, "")
    .trim();
}

export function normalizeDigits(s: string): string {
  return s.replace(/\D/g, "");
}

export function formatTime(totalSeconds: number): string {
  const s = Math.max(0, Math.round(totalSeconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, "0")}`;
}

/** Build a random sequence of chunks. 2-digit chunks are 01–99 (the picture list). */
export function makeChunks(chunkSize: number, count: number): string[] {
  const out: string[] = [];
  while (out.length < count) {
    let chunk = "";
    if (chunkSize === 2) {
      chunk = pad2(randint(1, 99));
      if (out.length && out[out.length - 1] === chunk) continue;
    } else {
      for (let i = 0; i < chunkSize / 2; i++) chunk += pad2(randint(0, 99));
    }
    out.push(chunk);
  }
  return out;
}

export type StoryPart = {
  role: "picture" | "person" | "action" | "object";
  pair: string;
  label: string;
  emoji: string;
};

/** Turn a chunk of 2, 4 or 6 digits into the pictures you should be picturing. */
export function chunkStory(chunk: string, custom: Record<string, { person?: string; action?: string; object?: string }> = {}): StoryPart[] {
  const pairs: string[] = [];
  for (let i = 0; i < chunk.length; i += 2) pairs.push(chunk.slice(i, i + 2));

  const card = (p: string): PairCard => {
    const base = BY_PAIR.get(p)!;
    const over = custom[p];
    if (!over) return base;
    return {
      ...base,
      person: over.person ?? base.person,
      action: over.action ?? base.action,
      object: over.object ?? base.object,
    };
  };

  if (chunk.length === 2) {
    const n = Number(chunk);
    const c = BY_NUMBER.get(n);
    return [
      {
        role: "picture",
        pair: chunk,
        label: c ? c.word : `${n}`,
        emoji: c ? c.emoji : "❓",
      },
    ];
  }

  const first = card(pairs[0]);
  const parts: StoryPart[] = [
    { role: "person", pair: pairs[0], label: first.person, emoji: first.personEmoji },
  ];
  if (pairs[1]) {
    const second = card(pairs[1]);
    parts.push({ role: "action", pair: pairs[1], label: second.action, emoji: second.actionEmoji });
  }
  if (pairs[2]) {
    const third = card(pairs[2]);
    parts.push({ role: "object", pair: pairs[2], label: third.object, emoji: third.objectEmoji });
  }
  return parts;
}

/** Human sentence: "Chuck Norris karate-kicking with a wooden board" */
export function chunkSentence(chunk: string, custom: Record<string, { person?: string; action?: string; object?: string }> = {}): string {
  const parts = chunkStory(chunk, custom);
  if (parts.length === 1) return parts[0].label;
  const [person, action, object] = parts;
  let s = `${person.label} ${action.label}`;
  if (object) s += ` with a ${object.label}`;
  return s;
}

export function wordForNumber(n: number): string | undefined {
  return BY_NUMBER.get(n)?.word;
}

export function numberForWord(w: string): number | undefined {
  return BY_WORD.get(normalizeWord(w))?.n;
}

/* ---------- feedback ---------- */

let audioCtx: AudioContext | null = null;
export function beep(kind: "right" | "wrong" | "tick" = "right") {
  try {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    audioCtx = audioCtx ?? new Ctor();
    const ctx = audioCtx;
    const now = ctx.currentTime;
    const notes = kind === "right" ? [660, 880] : kind === "wrong" ? [220, 180] : [520];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = kind === "wrong" ? "sawtooth" : "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, now + i * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.06, now + i * 0.09 + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.09 + 0.16);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + i * 0.09);
      osc.stop(now + i * 0.09 + 0.2);
    });
  } catch {
    /* audio unavailable */
  }
}

export function speak(text: string) {
  try {
    const synth = window.speechSynthesis;
    if (!synth) return;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.85;
    synth.speak(u);
  } catch {
    /* speech unavailable */
  }
}
