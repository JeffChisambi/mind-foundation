import type { Law } from "../data/types";

const STOP = new Set([
  "the", "a", "an", "to", "of", "and", "your", "you", "for", "in", "on", "it", "is", "be", "with", "as", "at", "by",
  "from", "their", "others", "people", "peoples", "s", "but", "never", "always",
]);
// "never"/"always" are kept as soft words below (they matter) – re-add if user typed them.

function tokens(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/(\w)-(\w)/g, "$1$2")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function lev(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const d: number[][] = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 0; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}

function keyTokens(s: string): string[] {
  const all = tokens(s);
  const keyed = all.filter((t) => !STOP.has(t));
  return keyed.length ? keyed : all;
}

function score(input: string, answer: string): number {
  const need = keyTokens(answer);
  if (!need.length) return 0;
  const have = tokens(input);
  const joined = have.join("");
  let hit = 0;
  for (const t of need) {
    const ok =
      have.some((h) => h === t || (t.length >= 5 && h.length >= 4 && lev(h, t) <= (t.length >= 8 ? 2 : 1))) ||
      (t.length >= 6 && joined.includes(t));
    if (ok) hit++;
  }
  return hit / need.length;
}

/** The main clause of a title (before ':' ';' ',' or ' – '), if meaningful */
function mainClause(title: string): string | null {
  const m = title.split(/\s[–-]\s|:|;|,/)[0].trim();
  if (m && m !== title && keyTokens(m).length >= 2) return m;
  return null;
}

export function matchTitle(input: string, law: Law): boolean {
  const need = keyTokens(law.title).length;
  const thr = need >= 8 ? 0.6 : 0.75;
  if (score(input, law.title) >= thr) return true;
  const clause = mainClause(law.title);
  if (clause && score(input, clause) >= 0.99) return true;
  return false;
}

/** Accepts either the law number ("17") or the title (fuzzy) */
export function matchLaw(input: string, law: Law): boolean {
  const t = input.trim();
  if (!t) return false;
  const num = t.match(/^(?:law\s*)?#?(\d{1,2})$/i);
  if (num) return parseInt(num[1], 10) === law.n;
  return matchTitle(t, law);
}

export function matchNumber(input: string, law: Law): boolean {
  const num = input.trim().match(/(\d{1,2})/);
  return !!num && parseInt(num[1], 10) === law.n;
}
