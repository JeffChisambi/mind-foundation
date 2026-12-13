export type Op = 'add' | 'sub' | 'mul' | 'div' | 'mix';

export interface LessonExample {
  title: string;
  problem: string;
  steps: string[];
  answer: string;
  tip?: string;
}

export interface Lesson {
  id: string;
  section: 'basics' | 'addition' | 'subtraction' | 'multiplication' | 'division';
  title: string;
  short: string;
  objective: string;
  /** Key rules shown as prominent chips/rows */
  rules: { label: string; formula: string; note?: string }[];
  body: string[]; // paragraphs
  examples: LessonExample[];
  mentalCue?: string;
  drill: DrillPreset;
}

export interface DrillPreset {
  id: string;
  label: string;
  op: Op;
  /** number of digits for the base number(s) */
  digitsA: [number, number];
  digitsB?: [number, number];
  /** for addition/subtraction sequences */
  terms?: [number, number];
  /** include negatives in intermediate steps? */
  allowNegative?: boolean;
  /** timed: seconds per question target (for display) */
  targetSec?: number;
  questions: number;
}

export interface DrillQuestion {
  id: string;
  prompt: string;          // big display
  subprompt?: string;      // smaller hint
  answer: number;
  answerText: string;
  /** step-by-step explanation for review */
  explanation: string[];
}

export type DrillMode = 'standard' | 'flash';

export interface DrillConfig {
  op: Op;
  digitsA: number;
  digitsB: number;
  terms: number;
  questions: number;
  timeLimitSec: number; // 0 = no limit
  mode: DrillMode;
  flashMs: number; // for flash mode, ms per number
}

export interface DrillResult {
  correct: number;
  total: number;
  timeSec: number;
  bestStreak: number;
  missed: { prompt: string; answer: string; given: string }[];
}
