import { useMemo, useState } from 'react';
import DrillSession from '../components/DrillSession';
import { useMathLevels } from '../lib/levels';
import { ACCENTS, Chip, PageHeader, Panel, PegStrip, Tabs } from '../components/ui';
import type { Question } from '../lib/facts';
import { CONSONANTS, PEG1, PEG2, encodeWord, pegsFor, wordsMatch } from '../lib/major';
import { getProgram, pickWeighted } from '../lib/progress';
import { pegImageUrl } from '@/data/majorPegs';

function PegThumb({ code, word, emoji }: { code: string; word: string; emoji: string }) {
  const [missing, setMissing] = useState(false);
  const src = code.length === 2 ? pegImageUrl(code, word) : null;
  if (!src || missing) return <span className="text-2xl leading-none mt-0.5">{emoji}</span>;
  return <img src={src} alt={word} loading="lazy" onError={() => setMissing(true)} className="h-10 w-10 rounded-lg object-cover mt-0.5" />;
}

const accent = ACCENTS.violet;
const KEY = 'pegs';

const SINGLES = Object.keys(PEG1);
const DOUBLES = Object.keys(PEG2);

export default function MajorGuidePage() {
  const [tab, setTab] = useState<'guide' | 'pegs' | 'drill'>('guide');
  const [numIn, setNumIn] = useState('3901');
  const [wordIn, setWordIn] = useState('map seed');
  const [cover, setCover] = useState(false);
  const [rev, setRev] = useState<Record<string, boolean>>({});
  const [running, setRunning] = useState(false);
  const [modes, setModes] = useState<string[]>(['numToWord', 'wordToNum']);
  const [decade, setDecade] = useState<string>('all');
  const [length, setLength] = useState(20);

  const pool = useMemo(() => {
    if (decade === 'all') return [...DOUBLES, ...SINGLES];
    if (decade === 'single') return SINGLES;
    return DOUBLES.filter((d) => d[0] === decade);
  }, [decade]);

  const makeQuestion = (last?: string): Question => {
    const entries = getProgram(KEY);
    const item = pickWeighted(pool.map((d) => ({ id: `pg-${d}` , d })), entries, last).d;
    const mode = modes[Math.floor(Math.random() * modes.length)];
    const peg = item.length === 2 ? PEG2[item] : PEG1[item];
    if (mode === 'wordToNum') {
      return {
        factId: `pg-${item}`, mode, title: `Which ${item.length}-digit number does this word encode? (include leading zeros)`,
        imageDigits: item, inputKind: 'number', placeholder: 'Type the digits…',
        check: (s) => s.trim() === item, answerText: `${peg.word} = ${item}`, revealDigits: item,
      };
    }
    return {
      factId: `pg-${item}`, mode: 'numToWord', title: 'Type the peg word for this number',
      prompt: item, inputKind: 'words', placeholder: 'Type a word…',
      check: (s) => wordsMatch(s, item), answerText: `${item} = ${peg.word}`, revealDigits: item,
      revealNote: 'Any word with the right consonant sounds is accepted.',
    };
  };

  const { completeLevel } = useMathLevels();
  if (running) {
    return <DrillSession programKey={KEY} makeQuestion={makeQuestion} length={length} accent={accent} onExit={() => setRunning(false)} onPerfect={() => completeLevel('major')} />;
  }

  const numDigits = numIn.replace(/\D/g, '');
  const wordTokens = wordIn.split(/[\s,]+/).filter(Boolean);

  return (
    <div>
      <PageHeader
        icon="🧠"
        accent={accent}
        title="The Major System"
        subtitle="The phonetic number code behind every program here: digits become consonant sounds, and consonant sounds become words you can picture."
      />
      <div className="mb-5">
        <Tabs
          tabs={[
            { id: 'guide', label: '📘 How it works' },
            { id: 'pegs', label: '🖼️ 100 peg words' },
            { id: 'drill', label: '⚡ Peg drills' },
          ]}
          value={tab}
          onChange={setTab}
          accent={accent}
        />
      </div>

      {tab === 'guide' && (
        <div className="space-y-6">
          <Panel>
            <h2 className="text-lg font-bold text-white mb-3">1. Learn the ten sounds</h2>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {CONSONANTS.map((c) => (
                <div key={c.digit} className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-violet-300">{c.digit}</span>
                    <span className="font-mono text-sm text-white">{c.sounds}</span>
                  </div>
                  <div className="text-xs text-slate-400 mt-1">{c.hint}</div>
                </div>
              ))}
            </div>
            <p className="text-sm text-slate-400 mt-4 leading-relaxed">
              Vowels and <b className="text-slate-200">w, h, y</b> are ignored — they’re free filler. Only <i>sounds</i> count, not spelling:
              “<b>kn</b>ife” = n-f = 28, “ro<b>ck</b>” = r-k = 47, and double letters (“mu<b>mm</b>y”) count once per sound.
            </p>
          </Panel>

          <Panel>
            <h2 className="text-lg font-bold text-white mb-3">2. Turn numbers into pictures</h2>
            <ul className="text-sm text-slate-300 space-y-2 list-disc pl-5 leading-relaxed">
              <li>Every two-digit number 00–99 has a fixed <b className="text-white">peg word</b> (e.g. 12 = <i>tin</i>, 47 = <i>rock</i>, 83 = <i>foam</i>). Single digits 0–9 have their own pegs too.</li>
              <li>Longer numbers are cut into pairs from the left: <b className="text-white">2209 → 22 | 09 → nun + soap</b>. If one digit is left over it gets a single-digit peg: <b className="text-white">144 → 14 | 4 → tire + hair</b>.</li>
              <li>Link the pictures with one vivid, silly scene — that scene <i>is</i> the memory. The pictures for the question and the answer go in the same scene.</li>
              <li>In drills you may type <b className="text-white">any</b> word with the right sounds — it doesn’t have to be my peg word.</li>
            </ul>
          </Panel>

          <Panel>
            <h2 className="text-lg font-bold text-white mb-3">3. Try the converter</h2>
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className="text-xs uppercase tracking-wider text-slate-400">Number → pictures</label>
                <input
                  value={numIn}
                  onChange={(e) => setNumIn(e.target.value)}
                  inputMode="numeric"
                  className="mt-1 w-full rounded-xl bg-slate-950 border border-white/15 px-4 py-3 text-xl text-white outline-none focus:border-violet-400"
                  placeholder="e.g. 3901"
                />
                <div className="mt-3 min-h-16">{numDigits ? <PegStrip digits={numDigits.slice(0, 24)} size="lg" /> : <span className="text-slate-500 text-sm">Type some digits…</span>}</div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-slate-400">Words → number</label>
                <input
                  value={wordIn}
                  onChange={(e) => setWordIn(e.target.value)}
                  className="mt-1 w-full rounded-xl bg-slate-950 border border-white/15 px-4 py-3 text-xl text-white outline-none focus:border-violet-400"
                  placeholder="e.g. map seed"
                />
                <div className="mt-3 flex flex-wrap gap-2 min-h-16 items-start">
                  {wordTokens.map((w, i) => (
                    <span key={i} className="rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-center">
                      <div className="font-semibold text-white">{w}</div>
                      <div className="font-mono text-violet-300">{encodeWord(w) || '–'}</div>
                    </span>
                  ))}
                  {wordTokens.length > 0 && (
                    <span className="rounded-xl bg-violet-500/20 border border-violet-400/50 px-3 py-2 text-center">
                      <div className="text-xs text-slate-300">Total</div>
                      <div className="font-mono font-bold text-white">{wordTokens.map(encodeWord).join('')}</div>
                    </span>
                  )}
                </div>
              </div>
            </div>
          </Panel>
        </div>
      )}

      {tab === 'pegs' && (
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <p className="text-sm text-slate-400">Single digits first, then 00–99. Cover the words to test yourself.</p>
            <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer select-none">
              <input type="checkbox" checked={cover} onChange={(e) => { setCover(e.target.checked); setRev({}); }} className="h-4 w-4 accent-violet-400" />
              Cover words (tap to reveal)
            </label>
          </div>
          <Panel className="mb-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Single digits</h3>
            <div className="flex flex-wrap gap-2">
              {SINGLES.map((d) => (
                <PegBox key={d} d={d} cover={cover} rev={rev} setRev={setRev} />
              ))}
            </div>
          </Panel>
          {Array.from({ length: 10 }, (_, t) => (
            <Panel key={t} className="mb-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">{t}0 – {t}9</h3>
              <div className="flex flex-wrap gap-2">
                {DOUBLES.filter((d) => d[0] === String(t)).map((d) => (
                  <PegBox key={d} d={d} cover={cover} rev={rev} setRev={setRev} />
                ))}
              </div>
            </Panel>
          ))}
        </div>
      )}

      {tab === 'drill' && (
        <Panel className="max-w-3xl">
          <h2 className="text-xl font-bold text-white mb-1">Peg drills</h2>
          <p className="text-sm text-slate-400 mb-5">Master the 110 pegs first — everything else is built from them.</p>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Drill types</h3>
          <div className="flex flex-wrap gap-2 mb-5">
            {[
              { id: 'numToWord', label: 'Number → Word' },
              { id: 'wordToNum', label: 'Word → Number' },
            ].map((m) => (
              <Chip
                key={m.id}
                on={modes.includes(m.id)}
                accent={accent}
                onClick={() => setModes((cur) => (cur.includes(m.id) ? (cur.length > 1 ? cur.filter((x) => x !== m.id) : cur) : [...cur, m.id]))}
              >
                {m.label}
              </Chip>
            ))}
          </div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Range</h3>
          <div className="flex flex-wrap gap-2 mb-5">
            <Chip on={decade === 'all'} onClick={() => setDecade('all')} accent={accent} small>All 110</Chip>
            <Chip on={decade === 'single'} onClick={() => setDecade('single')} accent={accent} small>0–9</Chip>
            {Array.from({ length: 10 }, (_, t) => (
              <Chip key={t} on={decade === String(t)} onClick={() => setDecade(String(t))} accent={accent} small>{t}0s</Chip>
            ))}
          </div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Session length</h3>
          <div className="flex flex-wrap gap-2 mb-6">
            {[10, 25, 50, 0].map((n) => (
              <Chip key={n} on={length === n} onClick={() => setLength(n)} accent={accent}>{n === 0 ? 'Endless' : `${n} questions`}</Chip>
            ))}
          </div>
          <button onClick={() => setRunning(true)} className={`rounded-xl px-8 py-3 text-lg font-bold ${accent.btn}`}>Start drill ▶</button>
        </Panel>
      )}
    </div>
  );
}

function PegBox({ d, cover, rev, setRev }: { d: string; cover: boolean; rev: Record<string, boolean>; setRev: (f: (r: Record<string, boolean>) => Record<string, boolean>) => void }) {
  const hidden = cover && !rev[d];
  const p = pegsFor(d)[0];
  return (
    <button
      onClick={() => cover && setRev((r) => ({ ...r, [d]: !r[d] }))}
      className={`inline-flex flex-col items-center rounded-xl bg-white/5 border border-white/10 px-2 py-1.5 min-w-[4.2rem] ${cover ? 'hover:border-violet-400/60' : 'cursor-default'}`}
    >
      <span className="text-[11px] font-mono text-violet-300">{d}</span>
      {hidden ? (
        <>
          <span className="text-2xl leading-none my-1 opacity-30">❔</span>
          <span className="text-xs text-transparent select-none">word</span>
        </>
      ) : (
        <>
          <PegThumb key={d} code={d} word={p.word} emoji={p.emoji} />
          <span className="text-xs font-semibold text-white mt-1">{p.word}</span>
        </>
      )}
    </button>
  );
}
