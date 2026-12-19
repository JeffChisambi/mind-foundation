// Generates docs/linear-algebra-notebook.md from src/math/data/linearAlgebraPalace.ts.
// Run: npx -y -p tsx@4.19.2 tsx scripts/gen-linear-algebra-notebook.mts
import { writeFileSync } from 'node:fs';
import { FORMULA_STOPS, FORMULA_WINGS, stopsInWing } from '../src/math/data/linearAlgebraPalace';

const lines: string[] = [];
lines.push('# Linear Algebra Notebook — 100 Formulas');
lines.push('');
lines.push(
  '> A chapter-by-chapter notebook of the core linear algebra formulas, each paired with its' +
    ' picture from the [Formula Image System](formula-image-system.md).' +
    ' Generated from `src/math/data/linearAlgebraPalace.ts` — the same content that powers' +
    ' **The Linear Algebra Palace** in the app (Math → Linear Algebra Palace).'
);
lines.push('');
lines.push('| Chapter | Hall | Formulas |');
lines.push('|---|---|---|');
for (const w of FORMULA_WINGS) {
  lines.push(`| ${w.id + 1}. ${w.theme} | ${w.emoji} ${w.name} | ${w.rangeLabel} |`);
}
lines.push('');

for (const w of FORMULA_WINGS) {
  lines.push('---');
  lines.push('');
  lines.push(`## Chapter ${w.id + 1} — ${w.emoji} ${w.name}`);
  lines.push('');
  lines.push(`*${w.theme} · ${w.rangeLabel} · walk in: ${w.entrance}*`);
  lines.push('');
  lines.push(w.blurb);
  lines.push('');
  for (const s of stopsInWing(w.id)) {
    const fid = `F${String(s.n).padStart(2, '0')}`;
    lines.push(`### ${fid} · ${s.name}`);
    lines.push('');
    lines.push(`**Formula** — \`${s.formula}\``);
    lines.push('');
    lines.push(`**Meaning** — ${s.meaning}`);
    lines.push('');
    lines.push(`**Picture** — ${s.cast}: ${s.action} *(${s.emotion})*`);
    lines.push('');
    lines.push(`**Scene** (${s.locus}) — ${s.scene}`);
    lines.push('');
    lines.push(`**Hook** — ${s.hook}`);
    lines.push('');
  }
}

lines.push('---');
lines.push('');
lines.push('*End of notebook. To lock the formulas in, walk **The Linear Algebra Palace** in the app: Map → Walk → Drill.*');
lines.push('');

const out = 'docs/linear-algebra-notebook.md';
writeFileSync(out, lines.join('\n'), 'utf-8');
console.log(`wrote ${out}: ${FORMULA_STOPS.length} formulas, ${FORMULA_WINGS.length} chapters`);
