export interface PegStop {
  /** 0–99 numeric index */
  n: number;
  /** Zero-padded 2-digit code ("00"–"99") */
  code: string;
  /** Canonical Major System peg word */
  word: string;
  /** Canonical emoji image */
  emoji: string;
  /** Consonant breakdown e.g. "RK" */
  sounds: string;
  /** Spoken phonetic cue e.g. "Ruh + Kuh" */
  speak: string;
  /** Permanent locus inside the wing */
  locus: string;
  /** ACTION — vivid motion happening at the locus */
  action: string;
  /** EMOTION — visceral feeling that locks it in */
  emotion: string;
  /** Full mini-story linking number, peg image, action, emotion, and locus */
  scene: string;
  /** Ordered beats of the memory chain */
  chain: string[];
}

export interface Wing {
  id: number; // 0..9
  name: string;
  emoji: string;
  consonant: string;
  theme: string;
  blurb: string;
  color: string;
  color2: string;
  /** 10 permanent loci in walk order (ending digits 0..9) */
  loci: string[];
}
