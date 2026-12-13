const KEY = 'soroban-lab-v1';

export interface SorobanProgress {
  lessonsDone: Record<string, boolean>;
  drillBest: Record<string, { correct: number; total: number; timeSec: number }>; // by drill/lesson id
  totalDrills: number;
  totalCorrect: number;
}

function load(): SorobanProgress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { lessonsDone: {}, drillBest: {}, totalDrills: 0, totalCorrect: 0 };
    const p = JSON.parse(raw) as Partial<SorobanProgress>;
    return {
      lessonsDone: p.lessonsDone ?? {},
      drillBest: p.drillBest ?? {},
      totalDrills: p.totalDrills ?? 0,
      totalCorrect: p.totalCorrect ?? 0,
    };
  } catch {
    return { lessonsDone: {}, drillBest: {}, totalDrills: 0, totalCorrect: 0 };
  }
}

function save(p: SorobanProgress) {
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* ignore */ }
}

export function getProgress(): SorobanProgress {
  return load();
}

export function markLessonDone(id: string) {
  const p = load();
  p.lessonsDone[id] = true;
  save(p);
}

export function recordDrill(id: string, correct: number, total: number, timeSec: number) {
  const p = load();
  p.totalDrills += 1;
  p.totalCorrect += correct;
  const prev = p.drillBest[id];
  const better = !prev || correct / total > prev.correct / prev.total || (correct === prev.correct && total === prev.total && timeSec < prev.timeSec);
  if (better) p.drillBest[id] = { correct, total, timeSec };
  save(p);
}

export function resetSorobanProgress() {
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
}
