const KEY = 'soroban-lab-v1';
const LEVELS_KEY = 'sorobanLevelsCompleted_v1';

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
  if (p.lessonsDone[id]) return;
  p.lessonsDone[id] = true;
  save(p);
  syncLevels();
}

export function recordDrill(id: string, correct: number, total: number, timeSec: number) {
  const p = load();
  p.totalDrills += 1;
  p.totalCorrect += correct;
  const prev = p.drillBest[id];
  const better = !prev || correct / total > prev.correct / prev.total || (correct === prev.correct && total === prev.total && timeSec < prev.timeSec);
  if (better) p.drillBest[id] = { correct, total, timeSec };
  // completing a lesson drill marks the lesson as done (>=60% accuracy)
  if (total > 0 && (correct / total) >= 0.6) {
    p.lessonsDone[id] = true;
  }
  save(p);
  syncLevels();
}

export function resetSorobanProgress() {
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
  try { localStorage.removeItem(LEVELS_KEY); } catch { /* ignore */ }
}

import { LESSONS } from './lessons';

export type SorobanLevelId = 'basics' | 'addition' | 'subtraction' | 'multiplication' | 'division' | 'speed';

export function getSorobanLevels(): Record<SorobanLevelId, boolean> {
  const p = load();
  const sectionDone = (section: string) => {
    const items = LESSONS.filter((l) => l.section === section);
    return items.length > 0 && items.every((l) => p.lessonsDone[l.id]);
  };
  // speed is "done" when user has completed at least 5 drills total and all sections done
  const allSections = sectionDone('basics') && sectionDone('addition') && sectionDone('subtraction') && sectionDone('multiplication') && sectionDone('division');
  const speed = allSections && p.totalDrills >= 5;
  return {
    basics: sectionDone('basics'),
    addition: sectionDone('addition'),
    subtraction: sectionDone('subtraction'),
    multiplication: sectionDone('multiplication'),
    division: sectionDone('division'),
    speed,
  };
}

export function syncLevels() {
  try {
    localStorage.setItem(LEVELS_KEY, JSON.stringify(getSorobanLevels()));
  } catch { /* ignore */ }
}

export function isLessonUnlocked(lessonId: string): boolean {
  const idx = LESSONS.findIndex((l) => l.id === lessonId);
  if (idx <= 0) return true;
  const p = load();
  const prev = LESSONS[idx - 1];
  return !!p.lessonsDone[prev.id];
}

export function isSectionUnlocked(section: string): boolean {
  const order = ['basics', 'addition', 'subtraction', 'multiplication', 'division'];
  const idx = order.indexOf(section);
  if (idx <= 0) return true;
  const prev = order[idx - 1];
  const prevItems = LESSONS.filter((l) => l.section === prev);
  const p = load();
  return prevItems.length > 0 && prevItems.every((l) => p.lessonsDone[l.id]);
}
