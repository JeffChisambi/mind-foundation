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

const KEY = "palace100.v1";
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
    () => state,
  );
}

export type Mastery = "new" | "weak" | "shaky" | "solid";

export function masteryOf(s?: Stat): Mastery {
  if (!s || s.r + s.w === 0) return "new";
  const rate = s.r / (s.r + s.w);
  if (s.r >= 3 && rate >= 0.8) return "solid";
  if (rate >= 0.55) return "shaky";
  return "weak";
}

export const MASTERY_STYLE: Record<Mastery, { bg: string; text: string; label: string }> = {
  new: { bg: "rgba(255,255,255,0.06)", text: "#94a3b8", label: "Unseen" },
  weak: { bg: "rgba(239,68,68,0.18)", text: "#fca5a5", label: "Shaky" },
  shaky: { bg: "rgba(245,158,11,0.18)", text: "#fcd34d", label: "Learning" },
  solid: { bg: "rgba(52,211,153,0.18)", text: "#6ee7b7", label: "Solid" },
};
