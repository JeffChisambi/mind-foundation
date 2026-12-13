import type { Law } from "./types";
import { LAWS_1_12 } from "./laws1";
import { LAWS_13_24 } from "./laws2";
import { LAWS_25_36 } from "./laws3";
import { LAWS_37_48 } from "./laws4";

export const LAWS: Law[] = [...LAWS_1_12, ...LAWS_13_24, ...LAWS_25_36, ...LAWS_37_48].sort((a, b) => a.n - b.n);

export const lawByN = (n: number) => LAWS[n - 1];
export const lawsInRoom = (roomId: number) => LAWS.filter((l) => Math.floor((l.n - 1) / 6) + 1 === roomId);
export const fullName = (l: Law) => `Law ${l.n} — ${l.title}`;
