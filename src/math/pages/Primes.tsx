import { Fragment, useMemo, useState } from 'react';
import DrillSession from '../components/DrillSession';
import { ACCENTS, Chip, PageHeader, Panel, PegChip, PegStrip, ProgressBar, Tabs } from '../components/ui';
import type { Question } from '../lib/facts';
import { wordsMatch } from '../lib/major';
import { MASTERED, getProgram, pickWeighted, resetProgram } from '../lib/progress';
import { useMathLevels } from '../lib/levels';

const accent = ACCENTS.rose;
const KEY = 'primes';

const isPrime = (n: number) => {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
};
const PRIMES = Array.from({ length: 100 }, (_, i) => i + 1).filter(isPrime);

const ordinal = (n: number) => {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};

function factorize(n: number): string {
  const f: number[] = [];
  let m = n;
  for (let d = 2; d * d <= m; d++) while (m % d === 0) { f.push(d); m /= d; }
  if (m > 1) f.push(m);
  return f.join(' × ');
}

const MODES: { id: string; label: string; desc: string }[] = [
  { id: 'isPrime', label: 'Prime or not?', desc: 'Yes / No on numbers from 2 to 100.' },
  { id: 'nth', label: 'Nth prime', desc: '“What is the 7th prime?” → 17' },
  { id: 'index', label: 'Position', desc: '“17 is which prime in the list?” → 7' },
  { id: 'next', label: 'Next prime', desc: '“What prime comes after 23?” → 29' },
  { id: 'primeToWord', label: 'Prime → Words', desc: 'Type the picture word(s) for a prime.' },
  { id: 'wordToPrime', label: 'Words → Prime', desc: 'Decode the pictures into a prime number.' },
  { id: 'decade', label: 'List a decade', desc: '“List the primes between 40 and 49.”' },
  { id: 'all', label: 'Recite all 25', desc: 'Type every prime below 100.' },
];

const parseList = (s: string) => (s.match(/\d+/g) ?? []).map(Number);
const sameSet = (a: number[], b: number[]) => {
  const sa = new Set(a);
  return sa.size === b.length && b.every((x) => sa.has(x));
};

function makeQuestion(modes: string[], lastId?: string): Question {
  const entries = getProgram(KEY);
  const mode = modes[Math.floor(Math.random() * modes.length)];
  const pick = () => pickWeighted(PRIMES.map((p) => ({ id: `pr-${p}`, p })), entries, lastId).p;

  switch (mode) {
    case 'nth': {
      const p = pick();
      const i = PRIMES.indexOf(p) + 1;
      return {
        factId: `pr-${p}`, mode, title: 'Recall the list', prompt: `The ${ordinal(i)} prime = ?`, inputKind: 'number',
        placeholder: 'Type the prime…', check: (s) => Number(s.trim()) === p, answerText: `The ${ordinal(i)} prime is ${p}`, revealDigits: String(p),
      };
    }
    case 'index': {
      const p = pick();
      const i = PRIMES.indexOf(p) + 1;
      return {
        factId: `pr-${p}`, mode, title: 'Which position? (2 is the 1st prime)', prompt: `${p} is prime number…?`, inputKind: 'number',
        placeholder: 'Type the position…', check: (s) => Number(s.trim()) === i, answerText: `${p} is the ${ordinal(i)} prime`, revealDigits: String(p),
      };
    }
    case 'next': {
      const idx = Math.floor(Math.random() * (PRIMES.length - 1));
      const p = PRIMES[idx];
      const nx = PRIMES[idx + 1];
      return {
        factId: `pr-${nx}`, mode, title: 'What comes next?', prompt: `Next prime after ${p}`, inputKind: 'number',
        placeholder: 'Type the next prime…', check: (s) => Number(s.trim()) === nx, answerText: `After ${p} comes ${nx}`, revealDigits: String(nx),
      };
    }
    case 'primeToWord': {
      const p = pick();
      return {
        factId: `pr-${p}`, mode, title: 'Type the picture word(s) for this prime', prompt: String(p), inputKind: 'words',
        placeholder: 'Type the peg word…', check: (s) => wordsMatch(s, String(p)), answerText: `${p}`, revealDigits: String(p),
        revealNote: 'Any word with the right consonant sounds is accepted.',
      };
    }
    case 'wordToPrime': {
      const p = pick();
      return {
        factId: `pr-${p}`, mode, title: 'These pictures encode a prime. Which one?', imageDigits: String(p), inputKind: 'number',
        placeholder: 'Type the prime…', check: (s) => Number(s.trim()) === p, answerText: `${p}`, revealDigits: String(p),
      };
    }
    case 'decade': {
      const d = Math.floor(Math.random() * 10);
      const lo = d * 10 + 1;
      const hi = d * 10 + 10;
      const list = PRIMES.filter((p) => p >= lo && p <= hi);
      return {
        factId: `pd-${d}`, mode, title: 'List them all (separate with spaces or commas)', prompt: `Primes from ${lo} to ${hi}`, inputKind: 'list',
        placeholder: 'e.g. 11 13 17 19', check: (s) => sameSet(parseList(s), list), answerText: list.join(', '),
      };
    }
    case 'all':
      return {
        factId: 'pall', mode, title: 'Recite the whole list', prompt: 'All 25 primes below 100', inputKind: 'list',
        placeholder: '2 3 5 7 11 …', check: (s) => sameSet(parseList(s), PRIMES), answerText: PRIMES.join(', '),
      };
    case 'isPrime':
    default: {
      // 50/50 prime vs composite, composites biased towards "tricky" ones
      const wantPrime = Math.random() < 0.45;
      let n: number;
      if (wantPrime) n = pick();
      else {
        const tricky = [51, 57, 87, 91, 93, 77, 49, 69, 39, 119].filter((x) => x <= 100);
        const comps = Array.from({ length: 99 }, (_, i) => i + 2).filter((x) => !isPrime(x));
        n = Math.random() < 0.4 ? tricky[Math.floor(Math.random() * tricky.length)] : comps[Math.floor(Math.random() * comps.length)];
      }
      const prime = isPrime(n);
      return {
        factId: prime ? `pr-${n}` : `pc-${n}`, mode: 'isPrime', title: 'Prime or composite?', prompt: `Is ${n} prime?`, inputKind: 'yesno',
        check: (s) => (s === 'yes') === prime,
        answerText: prime ? `Yes — ${n} is prime` : `No — ${n} = ${factorize(n)}`,
        revealDigits: prime ? String(n) : undefined,
      };
    }
  }
}

export default function PrimesPage() {
  const [tab, setTab] = useState<'learn' | 'drill'>('learn');
  const [running, setRunning] = useState(false);
  const [version, setVersion] = useState(0);
  const [selModes, setSelModes] = useState<string[]>(['isPrime', 'nth', 'primeToWord']);
  const [length, setLength] = useState(20);
  const [selfTest, setSelfTest] = useState(false);
  const [guessed, setGuessed] = useState<Record<number, boolean>>({});

  const entries = useMemo(() => getProgram(KEY), [tab, running, version]);
  const mastered = PRIMES.filter((p) => (entries[`pr-${p}`]?.s ?? 0) >= MASTERED).length;

  const toggleMode = (m: string) =>
    setSelModes((cur) => (cur.includes(m) ? (cur.length > 1 ? cur.filter((x) => x !== m) : cur) : [...cur, m]));

  const { completeLevel } = useMathLevels();
  if (running) {
    return (
      <DrillSession
        programKey={KEY}
        makeQuestion={(last) => makeQuestion(selModes, last)}
        length={length}
        accent={accent}
        onExit={() => setRunning(false)}
        onPerfect={() => completeLevel('primes')}
      />
    );
  }

  const decades = Array.from({ length: 10 }, (_, d) => PRIMES.filter((p) => p > d * 10 && p <= d * 10 + 10));

  return (
    <div>
      <PageHeader
        icon="🔢"
        accent={accent}
        title="The 25 Primes below 100"
        subtitle="Learn them as a chain of pictures, recognise them at a glance, and be able to recite the whole list."
      />
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <Tabs tabs={[{ id: 'learn', label: '📖 Learn' }, { id: 'drill', label: '⚡ Drills' }]} value={tab} onChange={setTab} accent={accent} />
        <div className="w-56">
          <div className="flex justify-between text-xs text-slate-400 mb-1"><span>Mastered</span><span>{mastered} / {PRIMES.length}</span></div>
          <ProgressBar value={mastered} max={PRIMES.length} accent={accent} />
        </div>
      </div>

      {tab === 'learn' ? (
        <div className="space-y-6">
          <Panel>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 className="text-lg font-bold text-white">The grid</h2>
              <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer select-none">
                <input type="checkbox" checked={selfTest} onChange={(e) => { setSelfTest(e.target.checked); setGuessed({}); }} className="h-4 w-4 accent-rose-400" />
                Self-test: tap a number to reveal if it’s prime
              </label>
            </div>
            <div className="grid grid-cols-10 gap-1 sm:gap-1.5 max-w-xl">
              {Array.from({ length: 100 }, (_, i) => i + 1).map((n) => {
                const prime = isPrime(n);
                const show = !selfTest || guessed[n];
                return (
                  <button
                    key={n}
                    onClick={() => selfTest && setGuessed((g) => ({ ...g, [n]: true }))}
                    className={`aspect-square rounded-md sm:rounded-lg text-[11px] sm:text-sm font-bold grid place-items-center transition ${
                      show ? (prime ? 'bg-rose-500 text-white shadow shadow-rose-500/30' : 'bg-white/5 text-slate-600') : 'bg-white/10 text-slate-300 hover:bg-white/20'
                    }`}
                  >
                    {n}
                  </button>
                );
              })}
            </div>
            <p className="text-sm text-slate-400 mt-4">
              Count of primes in each block of ten: <b className="text-white">4 4 2 2 3 2 2 3 2 1</b>. Treat it as the number 4422322321 →
              <b className="text-white"> 44 22 32 23 21</b> → <span className="inline-flex gap-1 align-middle"><PegChip digits="44" size="sm" /><PegChip digits="22" size="sm" /><PegChip digits="32" size="sm" /><PegChip digits="23" size="sm" /><PegChip digits="21" size="sm" /></span>
              {' '}— a quick check that you haven’t forgotten a block.
            </p>
          </Panel>

          <Panel>
            <h2 className="text-lg font-bold text-white mb-1">The story chain</h2>
            <p className="text-sm text-slate-400 mb-4">
              Each prime is one peg picture. Walk through the list as one long story: picture 1 interacts with picture 2, then 2 with 3, and so on.
            </p>
            <div className="space-y-3">
              {decades.map((ps, d) => (
                <div key={d} className="flex flex-wrap items-center gap-2">
                  <span className="w-16 text-xs font-bold text-rose-300 uppercase tracking-wider">{d * 10 + 1}–{d * 10 + 10}</span>
                  {ps.map((p, i) => (
                    <Fragment key={p}>
                      {i > 0 && <span className="text-slate-600">→</span>}
                      <span className="inline-flex flex-col items-center">
                        <PegStrip digits={String(p)} size="md" />
                        <span className="text-[10px] text-slate-500 mt-0.5">#{PRIMES.indexOf(p) + 1}</span>
                      </span>
                    </Fragment>
                  ))}
                </div>
              ))}
            </div>
          </Panel>

          <Panel>
            <h2 className="text-lg font-bold text-white mb-3">Quick tests for primality up to 100</h2>
            <ul className="text-sm text-slate-300 space-y-1.5 list-disc pl-5">
              <li>Any number below 100 is prime if it is not divisible by <b className="text-white">2, 3, 5 or 7</b> (since 11² = 121 &gt; 100).</li>
              <li>Even → not prime (except 2). Ends in 5 → not prime (except 5). Digit sum divisible by 3 → not prime.</li>
              <li>Watch out for the 7s: 49, 77, 91 (=7×13). And the sneaky ones: 51 = 3×17, 57 = 3×19, 87 = 3×29, 93 = 3×31.</li>
            </ul>
          </Panel>
        </div>
      ) : (
        <Panel className="max-w-3xl">
          <h2 className="text-xl font-bold text-white mb-1">Drill setup</h2>
          <p className="text-sm text-slate-400 mb-5">Mix and match any drill types.</p>
          <div className="grid gap-2 sm:grid-cols-2 mb-5">
            {MODES.map((m) => (
              <button
                key={m.id}
                onClick={() => toggleMode(m.id)}
                className={`text-left rounded-xl border p-3 transition ${selModes.includes(m.id) ? accent.chipOn : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'}`}
              >
                <div className="font-semibold text-sm">{selModes.includes(m.id) ? '☑' : '☐'} {m.label}</div>
                <div className="text-xs opacity-70 mt-0.5">{m.desc}</div>
              </button>
            ))}
          </div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Session length</h3>
          <div className="flex flex-wrap gap-2 mb-6">
            {[10, 25, 50, 0].map((n) => (
              <Chip key={n} on={length === n} onClick={() => setLength(n)} accent={accent}>{n === 0 ? 'Endless' : `${n} questions`}</Chip>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setRunning(true)} className={`rounded-xl px-8 py-3 text-lg font-bold ${accent.btn}`}>Start drill ▶</button>
            <button
              onClick={() => {
                if (confirm('Reset your prime progress?')) {
                  resetProgram(KEY);
                  setVersion((v) => v + 1);
                }
              }}
              className="text-sm text-slate-400 hover:text-rose-300 ml-auto"
            >
              Reset progress
            </button>
          </div>
        </Panel>
      )}
    </div>
  );
}
