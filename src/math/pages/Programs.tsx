import { useState } from 'react';
import FactProgram from '../components/FactProgram';
import { ACCENTS, PageHeader, Tabs } from '../components/ui';
import { POWER_BASES, cubeFacts, cubeRootFacts, powerFacts, squareFacts } from '../lib/facts';
import { useMathLevels } from '../lib/levels';

const rangeFilters = Array.from({ length: 10 }, (_, i) => {
  const lo = i * 10 + 1;
  const id = `${lo}–${lo + 9}`;
  return { id, label: id };
});

export function SquaresPage() {
  const { completeLevel } = useMathLevels();
  return (
    <div>
      <PageHeader
        icon="²"
        accent={ACCENTS.indigo}
        title="Squares 1–100"
        subtitle="Turn each square into a picture. Number n gets its own peg word, and n² becomes one to three more pictures you can link together."
      />
      <FactProgram
        programKey="squares"
        accent="indigo"
        facts={squareFacts}
        filters={rangeFilters}
        modes={['direct', 'wordToAnswer', 'answerToImage', 'imageToAnswer', 'reverse', 'imageToBase']}
        onPerfect={() => completeLevel('squares')}
        intro={
          <>
            <b className="text-white">How to use a card:</b> the pictures under the question show the peg word for the number you are squaring
            (e.g. <i>12 → tin</i>). The pictures under the answer encode the square (e.g. <i>144 → 14 + 4 → tire + hair</i>).
            Make a vivid scene joining them — a <b>tin</b> being flattened by a <b>tire</b> tangled in <b>hair</b>. Then cover the answers and test yourself.
          </>
        }
      />
    </div>
  );
}

export function CubesPage() {
  const [track, setTrack] = useState<'cubes' | 'roots'>('cubes');
  const { completeLevel } = useMathLevels();
  return (
    <div>
      <PageHeader
        icon="∛"
        accent={ACCENTS.emerald}
        title="Cube Roots"
        subtitle="Two tracks: recognise perfect cubes n³ (and their whole-number cube roots), or learn the decimal value of ∛n for every n from 1 to 100."
      />
      <div className="mb-5">
        <Tabs
          tabs={[
            { id: 'cubes', label: 'Cubes n³ ⇄ roots ∛' },
            { id: 'roots', label: 'Decimal roots ∛n (1–100)' },
          ]}
          value={track}
          onChange={setTrack}
          accent={ACCENTS.emerald}
        />
      </div>
      {track === 'cubes' ? (
        <FactProgram
          key="cubes"
          programKey="cubes"
          accent="emerald"
          facts={cubeFacts}
          filters={rangeFilters}
          modes={['direct', 'reverse', 'wordToAnswer', 'answerToImage', 'imageToAnswer', 'imageToBase']}
          onPerfect={() => completeLevel('cubes')}
          intro={
            <>
              Memorise <b className="text-white">n³</b> for n = 1…100 (up to 1,000,000). The reverse drills ask for the <b className="text-white">cube root</b>:
              given a perfect cube such as 103,823 or its picture words, find 47. Tip: the last digit of a cube tells you the last digit of the root
              (… 3 ⇄ 7, 2 ⇄ 8, others stay the same).
            </>
          }
        />
      ) : (
        <FactProgram
          key="roots"
          programKey="cuberoots"
          accent="emerald"
          facts={cubeRootFacts}
          filters={rangeFilters}
          modes={['direct', 'wordToAnswer', 'answerToImage', 'imageToAnswer', 'reverse', 'imageToBase']}
          onPerfect={() => completeLevel('cubes')}
          intro={
            <>
              Learn <b className="text-white">∛n to 3 decimal places</b> for n = 1…100. The decimal point is dropped when encoding:
              ∛2 = 1.260 → <i>1260</i> → <i>12 + 60</i> → <b>tin</b> + <b>cheese</b>. When typing answers, “1.26” and “1.260” are both fine.
            </>
          }
        />
      )}
    </div>
  );
}

export function PowersPage() {
  const { completeLevel } = useMathLevels();
  return (
    <div>
      <PageHeader
        icon="⚡"
        accent={ACCENTS.cyan}
        title="Powers of 2, 3 and 5"
        subtitle="Every power up to the 20th. 2²⁰ is 1,048,576 — seven digits, four pictures. Link them into a mini story and it sticks."
      />
      <FactProgram
        programKey="powers"
        accent="cyan"
        facts={powerFacts}
        filters={POWER_BASES.map((b) => ({ id: `Powers of ${b}`, label: `Powers of ${b}` }))}
        modes={['direct', 'wordToAnswer', 'answerToImage', 'imageToAnswer', 'reverse', 'imageToBase']}
        onPerfect={() => completeLevel('powers')}
        intro={
          <>
            Each card shows the exponent’s peg word and the pictures of the result. Example: 2¹⁰ = 1,024 → <i>10 + 24</i> → <b>toes</b> + <b>Nero</b>.
            Learn each base in order (the picture of the previous power often helps you with the next), then jump around with drills.
          </>
        }
      />
    </div>
  );
}
