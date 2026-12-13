import { useSyncExternalStore } from "react";

export interface Stat {
  r: number;
  w: number;
  last: number;
}
export interface State {
  stats: Record<number, Stat>;
  learned: number[];
  bestSpeed: number;
  sessions: number;
}

const KEY = "palace48.v1";
const empty: State = { stats: {}, learned: [], bestSpeed: 0, sessions: 0 };

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...empty, ...JSON.parse(raw) };
  } catch {
    /* ignore */
  }
  return { ...empty };
}

let state: State = load();
const listeners = new Set<() => void>();

function commit(next: State) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

export function recordAnswer(n: number, ok: boolean) {
  const prev = state.stats[n] ?? { r: 0, w: 0, last: 0 };
  commit({
    ...state,
    stats: { ...state.stats, [n]: { r: prev.r + (ok ? 1 : 0), w: prev.w + (ok ? 0 : 1), last: Date.now() } },
  });
}

/** Used when the user overrides a wrongly-marked typed answer */
export function flipWrongToRight(n: number) {
  const prev = state.stats[n];
  if (!prev || prev.w === 0) return;
  commit({ ...state, stats: { ...state.stats, [n]: { ...prev, r: prev.r + 1, w: prev.w - 1 } } });
}

export function toggleLearned(n: number) {
  const has = state.learned.includes(n);
  commit({ ...state, learned: has ? state.learned.filter((x) => x !== n) : [...state.learned, n] });
}

export function setLearned(ns: number[], on: boolean) {
  const set = new Set(state.learned);
  ns.forEach((n) => (on ? set.add(n) : set.delete(n)));
  commit({ ...state, learned: [...set] });
}

export function bumpSession(speedScore?: number) {
  commit({
    ...state,
    sessions: state.sessions + 1,
    bestSpeed: speedScore !== undefined ? Math.max(state.bestSpeed, speedScore) : state.bestSpeed,
  });
}

export function resetAll() {
  commit({ ...empty });
}

export function useStore(): State {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => state
  );
}

export type Mastery = "new" | "weak" | "shaky" | "solid";

export function masteryOf(s?: Stat): Mastery {
  if (!s || s.r + s.w === 0) return "new";
  const acc = s.r / (s.r + s.w);
  if (s.r + s.w < 2) return acc === 1 ? "shaky" : "weak";
  if (acc >= 0.85) return "solid";
  if (acc >= 0.6) return "shaky";
  return "weak";
}

export const MASTERY_STYLE: Record<Mastery, { label: string; bg: string; text: string }> = {
  new: { label: "Not drilled", bg: "rgba(255,255,255,0.06)", text: "#8c8573" },
  weak: { label: "Weak", bg: "rgba(239,68,68,0.28)", text: "#fca5a5" },
  shaky: { label: "Shaky", bg: "rgba(245,158,11,0.28)", text: "#fcd34d" },
  solid: { label: "Solid", bg: "rgba(52,211,153,0.28)", text: "#6ee7b7" },
};
