export interface Law {
  n: number;
  title: string;
  emoji: string;
  /** Permanent locus (location) inside the room */
  locus: string;
  /** IMAGE – the absurd anchor you see */
  image: string;
  /** ACTION – what you DO / what happens */
  action: string;
  /** EMOTION – what you feel */
  emotion: string;
  /** The scene told as a story */
  scene: string;
  /** Ordered beats of the memory chain */
  chain: string[];
  /** What the law actually means (Greene's intent) */
  meaning: string;
  /** One-line retrieval phrase */
  cue: string;
  /** How to tell this law apart from its neighbours */
  vs: string;
}

export interface Room {
  id: number;
  name: string;
  emoji: string;
  theme: string;
  blurb: string;
  /** hex accent colour */
  color: string;
  /** second hex for gradients */
  color2: string;
  /** order of the six loci (names only – each law also carries its locus) */
  path: string[];
}
