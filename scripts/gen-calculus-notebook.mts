// Generates docs/calculus-notebook.md from src/math/data/calculusPalace.ts.
// Run: npx -y -p tsx@4.19.2 tsx scripts/gen-calculus-notebook.mts
import { writeFileSync } from 'node:fs';
import { CALCULUS_STOPS, CALCULUS_WINGS, stopsInWing } from '../src/math/data/calculusPalace';

const lines: string[] = [];
lines.push('# Calculus Notebook — 100 Formulas');
lines.push('');
lines.push(
  '> A chapter-by-chapter notebook of the core calculus formulas (limits through Taylor series),' +
    ' each paired with its picture from the [Formula Image System](formula-image-system.md).' +
    ' Generated from `src/math/data/calculusPalace.ts` — the same content that powers' +
    ' **The Calculus Palace** in the app (Math → Calculus Palace).'
);
lines.push('');
lines.push('| Chapter | Hall | Formulas |');
lines.push('|---|---|---|');
for (const w of CALCULUS_WINGS) {
  lines.push(`| ${w.id + 1}. ${w.theme} | ${w.emoji} ${w.name} | ${w.rangeLabel} |`);
}
lines.push('');

for (const w of CALCULUS_WINGS) {
  lines.push('---');
  lines.push('');
  lines.push(`## Chapter ${w.id + 1} — ${w.emoji} ${w.name}`);
  lines.push('');
  lines.push(`*${w.theme} · ${w.rangeLabel} · walk in: ${w.entrance}*`);
  lines.push('');
  lines.push(w.blurb);
  lines.push('');
  for (const s of stopsInWing(w.id)) {
    const fid = `C${String(s.n).padStart(2, '0')}`;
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
lines.push('*End of notebook. To lock the formulas in, walk **The Calculus Palace** in the app: Map → Walk → Drill.*');
lines.push('');

const out = 'docs/calculus-notebook.md';
writeFileSync(out, lines.join('\n'), 'utf-8');
console.log(`wrote ${out}: ${CALCULUS_STOPS.length} formulas, ${CALCULUS_WINGS.length} chapters`);
