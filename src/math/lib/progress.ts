// Lightweight localStorage progress tracking with weakness-weighted picking.

const KEY = 'major-trainer-v1';

export interface Entry {
  s: number; // strength 0..5
  n: number; // attempts
  c: number; // correct
}
type Store = Record<string, Record<string, Entry>>;

function load(): Store {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}') as Store;
  } catch {
    return {};
  }
}
function save(s: Store) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* ignore */
  }
}

export const MASTERED = 3;

export function getProgram(program: string): Record<string, Entry> {
  return load()[program] ?? {};
}

export function record(program: string, id: string, correct: boolean) {
  const store = load();
  const p = (store[program] ??= {});
  const e = (p[id] ??= { s: 0, n: 0, c: 0 });
  e.n += 1;
  if (correct) {
    e.c += 1;
    e.s = Math.min(5, e.s + 1);
  } else {
    e.s = Math.max(0, e.s - 2);
  }
  save(store);
}

export function masteredCount(program: string, idPrefix = ''): number {
  const p = getProgram(program);
  return Object.entries(p).filter(([id, e]) => id.startsWith(idPrefix) && e.s >= MASTERED).length;
}

export function resetProgram(program: string) {
  const store = load();
  delete store[program];
  save(store);
}

export function weight(e?: Entry): number {
  const s = e?.s ?? 0;
  const base = (6 - s) ** 2;
  return e ? base : base + 6; // unseen items get a boost
}

export function pickWeighted<T extends { id: string }>(
  cands: T[],
  entries: Record<string, Entry>,
  lastId?: string,
): T {
  const pool = cands.length > 1 ? cands.filter((c) => c.id !== lastId) : cands;
  const ws = pool.map((c) => weight(entries[c.id]));
  const total = ws.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < pool.length; i++) {
    r -= ws[i];
    if (r <= 0) return pool[i];
  }
  return pool[pool.length - 1];
}
