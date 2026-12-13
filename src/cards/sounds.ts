export type NumberMapping = {
  digit: number;
  letter: string;
};

export const NUMBER_TO_LETTER: Record<number, string> = {
  1: "T",
  2: "N",
  3: "M",
  4: "R",
  5: "L",
  6: "J",
  7: "C",
  8: "F",
  9: "B",
  0: "S",
};

export const DISPLAY_ORDER: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

export const MAPPINGS: NumberMapping[] = DISPLAY_ORDER.map((digit) => ({
  digit,
  letter: NUMBER_TO_LETTER[digit],
}));

export const BEST_TIME_STORAGE_KEY = "memoryTrainerBest10TimeMs";

export function loadBestTime(): number | null {
  try {
    const raw = window.localStorage.getItem(BEST_TIME_STORAGE_KEY);
    if (!raw) return null;
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
  } catch {
    return null;
  }
}

export function formatTime(ms: number): string {
  const totalSeconds = ms / 1000;
  if (totalSeconds < 60) {
    return `${totalSeconds.toFixed(2)}s`;
  }
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = (totalSeconds % 60).toFixed(2).padStart(5, "0");
  return `${minutes}:${seconds}`;
}

export function pickRandomNumber(excludeDigit: number | null): number {
  let next: number;
  do {
    next = DISPLAY_ORDER[Math.floor(Math.random() * DISPLAY_ORDER.length)];
  } while (next === excludeDigit && DISPLAY_ORDER.length > 1);
  return next;
}
