import type { DrillConfig, DrillQuestion, Op } from './types';

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function digitsToRange(d: number): [number, number] {
  if (d <= 1) return [1, 9];
  const min = Math.pow(10, d - 1);
  const max = Math.pow(10, d) - 1;
  return [min, max];
}

function pick(range: [number, number]) {
  return randInt(range[0], range[1]);
}

function fmt(n: number): string {
  return n.toLocaleString('en-US');
}

function uid() {
  return Math.random().toString(36).slice(2, 9);
}

export function makeQuestion(op: Op, cfg: DrillConfig): DrillQuestion {
  const actual: Op = op === 'mix' ? (['add', 'sub', 'mul', 'div'] as Op[])[randInt(0, 3)] : op;
  const [aMin, aMax] = digitsToRange(cfg.digitsA);
  const [bMin, bMax] = digitsToRange(cfg.digitsB);

  if (actual === 'add') {
    const terms: number[] = [];
    const count = Math.max(2, cfg.terms);
    for (let i = 0; i < count; i++) {
      const range = i === 0 ? [aMin, aMax] as [number, number] : [bMin, bMax] as [number, number];
      terms.push(pick(range));
    }
    const answer = terms.reduce((s, n) => s + n, 0);
    const prompt = terms.map((n) => fmt(n)).join(' + ');
    return {
      id: uid(),
      prompt,
      answer,
      answerText: fmt(answer),
      explanation: [`${terms.join(' + ')} = ${answer}`],
    };
  }

  if (actual === 'sub') {
    // Ensure non-negative. For multiple terms, subtract sequentially but keep >=0.
    const count = Math.max(2, cfg.terms);
    let a = pick([aMin, aMax]);
    const subs: number[] = [];
    for (let i = 0; i < count - 1; i++) {
      const maxSub = Math.max(1, Math.min(bMax, a));
      const minSub = Math.min(bMin, maxSub);
      const s = randInt(minSub, maxSub);
      subs.push(s);
      a = a - s;
    }
    // a is the answer, reconstruct start
    const start = subs.reduce((s, n) => s + n, a);
    const prompt = [fmt(start), ...subs.map((n) => fmt(n))].join(' − ');
    return {
      id: uid(),
      prompt,
      answer: a,
      answerText: fmt(a),
      explanation: [`${start} − ${subs.join(' − ')} = ${a}`],
    };
  }

  if (actual === 'mul') {
    const a = pick([aMin, aMax]);
    const b = pick([bMin, bMax]);
    const answer = a * b;
    return {
      id: uid(),
      prompt: `${fmt(a)} × ${fmt(b)}`,
      answer,
      answerText: fmt(answer),
      explanation: [
        `${a} × ${b} = ${answer}`,
        `Break-up: ${a} × ${b} = ${a} × ${Math.floor(b / 10) * 10} + ${a} × ${b % 10} (when applicable)`,
      ],
    };
  }

  // div: generate clean division
  const divisor = pick([bMin, bMax]);
  const quotient = pick([aMin, aMax]);
  const dividend = divisor * quotient;
  return {
    id: uid(),
    prompt: `${fmt(dividend)} ÷ ${fmt(divisor)}`,
    answer: quotient,
    answerText: fmt(quotient),
    explanation: [`${dividend} ÷ ${divisor} = ${quotient}`, `Check: ${quotient} × ${divisor} = ${dividend}`],
  };
}

export function makeFlashSequence(cfg: DrillConfig): { values: number[]; answer: number; prompt: string } {
  const [aMin, aMax] = digitsToRange(cfg.digitsA);
  const count = Math.max(2, cfg.terms);
  const values: number[] = [];
  let total = 0;
  for (let i = 0; i < count; i++) {
    let v = pick([aMin, aMax]);
    // for mix/sub allow negative steps but keep running total non-negative
    if (cfg.op === 'sub' || (cfg.op === 'mix' && i > 0 && Math.random() < 0.35)) {
      v = -Math.min(v, total);
      if (v === 0) v = pick([aMin, aMax]); // fallback to add
    }
    // avoid making total negative
    if (total + v < 0) v = Math.abs(v);
    values.push(v);
    total += v;
  }
  const prompt = values.map((v, i) => (i === 0 ? fmt(v) : (v >= 0 ? `+ ${fmt(v)}` : `− ${fmt(Math.abs(v))}`))).join(' ');
  return { values, answer: total, prompt };
}

export function defaultConfigForOp(op: Op): DrillConfig {
  switch (op) {
    case 'add':
      return { op: 'add', digitsA: 2, digitsB: 2, terms: 2, questions: 15, timeLimitSec: 0, mode: 'standard', flashMs: 900 };
    case 'sub':
      return { op: 'sub', digitsA: 2, digitsB: 2, terms: 2, questions: 15, timeLimitSec: 0, mode: 'standard', flashMs: 900 };
    case 'mul':
      return { op: 'mul', digitsA: 2, digitsB: 2, terms: 2, questions: 12, timeLimitSec: 0, mode: 'standard', flashMs: 900 };
    case 'div':
      return { op: 'div', digitsA: 2, digitsB: 1, terms: 2, questions: 12, timeLimitSec: 0, mode: 'standard', flashMs: 900 };
    case 'mix':
    default:
      return { op: 'mix', digitsA: 2, digitsB: 2, terms: 3, questions: 15, timeLimitSec: 0, mode: 'standard', flashMs: 900 };
  }
}

// ---------- Lesson-targeted generators ----------

function makeAddDirect(): DrillQuestion {
  // pick pairs where each column adds without complement (no carry, no 5-friend)
  const a1 = randInt(1, 4); // 1-4
  const b1 = randInt(1, 4 - a1); // keeps ones <=4
  const a10 = randInt(1, 4);
  const b10 = randInt(0, 4 - a10);
  const a = a10 * 10 + a1;
  const b = b10 * 10 + b1;
  const answer = a + b;
  return { id: uid(), prompt: `${a} + ${b}`, answer, answerText: String(answer), explanation: [`${a} + ${b} = ${answer} (direct, no complements needed)`] };
}

function makeAddSmallFriend(): DrillQuestion {
  // force a ones-column small-friend case: sum in ones needs +5-n (a1 in 1-4, b1 in 1-4, a1+b1 >=5)
  const pairs: [number, number][] = [[4,1],[4,2],[4,3],[3,2],[3,3],[2,3],[1,4],[2,4],[3,4]];
  const [a1,b1] = pairs[randInt(0, pairs.length-1)];
  const a10 = randInt(0, 8);
  const b10 = randInt(0, 9 - a10);
  const a = (a10 === 0 ? 0 : a10 * 10) + a1;
  const b = (b10 === 0 ? 0 : b10 * 10) + b1;
  const answer = a + b;
  const friend = 5 - b1;
  return { id: uid(), prompt: `${a} + ${b}`, answer, answerText: String(answer), explanation: [`Ones: ${a1}+${b1} uses small friend: +${b1} = +5 - ${friend}.`, `${a} + ${b} = ${answer}`] };
}

function makeAddBigFriend(): DrillQuestion {
  // ones sum >= 10, and the 10-complement subtraction is direct (no combination needed)
  for (let tries = 0; tries < 80; tries++) {
    const a1 = randInt(1, 9);
    const b1 = randInt(1, 9);
    if (a1 + b1 < 10 || a1 + b1 > 18) continue;
    const comp = 10 - b1; // amount to subtract
    const earthAvail = a1 <= 4 ? a1 : a1 - 5; // earth beads available on the bar
    const heavenAvail = a1 >= 5;
    // direct subtraction of comp from a1 is possible without 5-complement when:
    // comp <= earthAvail (for comp 1-4) OR comp == 5 and heavenAvail
    const directSub = (comp === 0) ? true :
      (comp <= 4 ? earthAvail >= comp : (comp === 5 ? heavenAvail : (heavenAvail && earthAvail >= (comp - 5))));
    if (!directSub) continue;
    const a10 = randInt(1, 8);
    const b10 = randInt(0, 8);
    const a = a10 * 10 + a1;
    const b = b10 * 10 + b1;
    const answer = a + b;
    return { id: uid(), prompt: `${a} + ${b}`, answer, answerText: String(answer), explanation: [`Ones: ${a1}+${b1} uses big friend: +${b1} = -${comp} + 10.`, `${a} + ${b} = ${answer}`] };
  }
  const a2 = 49, b2 = 18;
  return { id: uid(), prompt: `${a2} + ${b2}`, answer: a2+b2, answerText: String(a2+b2), explanation: [`${a2}+${b2}=${a2+b2}`] };
}

function makeAddCombination(): DrillQuestion {
  // force combination: a1+b1 >= 10 (big-friend needed) AND 10-complement subtraction is blocked (needs 5-friend)
  // comp = 10-b1 (1-4). earthAvail = a1-5 (0-4 for a1 5-9). Combination when earthAvail < comp.
  const cases: [number, number][] = [
    [5,6],[5,7],[5,8],[5,9],
    [6,6],[6,7],[6,8],
    [7,6],[7,7],
    [8,6],
  ];
  const [a1,b1] = cases[randInt(0, cases.length-1)];
  const a10 = randInt(1, 7);
  const b10 = randInt(1, 7);
  const a = a10 * 10 + a1;
  const b = b10 * 10 + b1;
  const answer = a + b;
  const comp = 10 - b1;
  const small = 5 - comp; // since comp is 1-4
  return { id: uid(), prompt: `${a} + ${b}`, answer, answerText: String(answer), explanation: [`Ones: ${a1}+${b1}. Big friend: +${b1} = +10 - ${comp}. Then -${comp} needs small friend: -${comp} = +${small} - 5.`, `Full move: +10 + ${small} - 5. Result ones = ${ (a1+b1)%10 }, carry 1.`, `${a} + ${b} = ${answer}`] };
}

function makeSubDirect(): DrillQuestion {
  // Direct: beads to remove are present. For each column, b <= a and subtraction is direct.
  // Direct when: earth beads removed <= earth beads up, and heaven removed only if heaven is up.
  for (let tries = 0; tries < 80; tries++) {
    const a1 = randInt(1, 9);
    const b1 = randInt(0, a1);
    const aEarth = a1 % 5, bEarth = b1 % 5;
    const aHeaven = a1 >= 5, bHeaven = b1 >= 5;
    const onesOk = bEarth <= aEarth && (bHeaven ? aHeaven : true);
    if (!onesOk) continue;
    const a10 = randInt(1, 9);
    const b10 = randInt(0, a10);
    const tEarthA = a10 % 5, tEarthB = b10 % 5;
    const tHeavenA = a10 >= 5, tHeavenB = b10 >= 5;
    const tensOk = tEarthB <= tEarthA && (tHeavenB ? tHeavenA : true);
    if (!tensOk) continue;
    const a = a10 * 10 + a1;
    const b = b10 * 10 + b1;
    if (b === 0) continue;
    const answer = a - b;
    return { id: uid(), prompt: `${a} − ${b}`, answer, answerText: String(answer), explanation: [`${a} − ${b} = ${answer} (direct subtraction, no complements needed)`] };
  }
  const a = 87, b = 32;
  return { id: uid(), prompt: `${a} − ${b}`, answer: a-b, answerText: String(a-b), explanation: [`${a} − ${b} = ${a-b} (direct)`] };
}

function makeSubSmallFriend(): DrillQuestion {
  // a1 is 5-8 (heaven bead on), b1 is 1-4 but > earth beads available
  const cases: [number, number][] = [[5,1],[5,2],[5,3],[5,4],[6,2],[6,3],[6,4],[7,3],[7,4],[8,4]];
  const [a1,b1] = cases[randInt(0, cases.length-1)];
  const a10 = randInt(3, 9);
  const b10 = randInt(1, a10 - 1);
  const a = a10 * 10 + a1;
  const b = b10 * 10 + b1;
  const answer = a - b;
  const friend = 5 - b1;
  return { id: uid(), prompt: `${a} − ${b}`, answer, answerText: String(answer), explanation: [`Ones: ${a1}−${b1} uses small friend: −${b1} = +${friend} - 5.`, `${a} − ${b} = ${answer}`] };
}

function makeSubBigFriend(): DrillQuestion {
  // Need borrow (a1 < b1). 10-complement add (+comp, comp=10-b1) must be direct (no small-friend needed).
  for (let tries = 0; tries < 80; tries++) {
    const a1 = randInt(0, 9);
    const b1 = randInt(1, 9);
    if (a1 >= b1) continue; // no borrow needed
    const comp = 10 - b1; // amount to add
    // adding comp to a1: direct?
    let directAdd = false;
    if (a1 <= 4) {
      const earthFree = 4 - a1;
      directAdd = comp <= 4 && comp <= earthFree; // can add earth beads directly
      // or comp==5 but heaven not active would mean small friend; not direct
    } else {
      const earthFree = 9 - a1; // a1 is 5-9, earth beads up = a1-5, free = 4-(a1-5)
      directAdd = comp <= 4 ? comp <= earthFree : (comp === 5 ? false : comp <= earthFree + 0); // comp>5 can't happen since b1>=1
    }
    if (!directAdd) continue;
    const a10 = randInt(5, 9);
    const b10 = randInt(1, a10 - 1);
    const a = a10 * 10 + a1;
    const b = b10 * 10 + b1;
    const answer = a - b;
    return { id: uid(), prompt: `${a} − ${b}`, answer, answerText: String(answer), explanation: [`Ones: ${a1}−${b1} uses big friend: −${b1} = +${comp} - 10 (borrow).`, `${a} − ${b} = ${answer}`] };
  }
  const a = 93, b = 27;
  return { id: uid(), prompt: `${a} − ${b}`, answer: a-b, answerText: String(a-b), explanation: [`${a}-${b}=${a-b}`] };
}

function makeSubCombination(): DrillQuestion {
  // Borrow needed, comp=10-b1 in 1-4, and adding comp to a1 (a1 in 1-4) is blocked (needs small friend)
  const cases: [number, number][] = [
    [1,6],[2,6],[2,7],[3,6],[3,7],[3,8],[4,6],[4,7],[4,8],[4,9],
  ];
  const [a1,b1] = cases[randInt(0, cases.length-1)];
  const a10 = randInt(5, 9);
  const b10 = randInt(1, a10 - 1);
  const a = a10 * 10 + a1;
  const b = b10 * 10 + b1;
  const answer = a - b;
  const comp = 10 - b1;
  return { id: uid(), prompt: `${a} − ${b}`, answer, answerText: String(answer), explanation: [`Ones: ${a1}−${b1}. Big friend: −${b1} = +${comp} - 10. Adding ${comp} to ${a1} needs small friend: +${comp} = +5 - ${5-comp}.`, `Full move: -10 + 5 - ${5-comp}.`, `${a} − ${b} = ${answer}`] };
}

export function makeQuestionForLesson(lessonId: string, cfg: DrillConfig): DrillQuestion {
  switch (lessonId) {
    case 'b1-soroban':
    case 'b2-technique': {
      // simple "what is a+b" single digit
      const a = randInt(1, 4);
      const b = randInt(1, 5);
      return { id: uid(), prompt: `${a} + ${b}`, answer: a+b, answerText: String(a+b), explanation: [`${a} + ${b} = ${a+b}`] };
    }
    case 'a1-direct': return makeAddDirect();
    case 'a2-small-friends': return makeAddSmallFriend();
    case 'a3-big-friends': return makeAddBigFriend();
    case 'a4-combination': return makeAddCombination();
    case 'a5-multi': return makeQuestion('add', { ...cfg, op: 'add', digitsA: Math.max(2,cfg.digitsA), digitsB: Math.max(2,cfg.digitsB) });
    case 's1-direct': return makeSubDirect();
    case 's2-small-friends': return makeSubSmallFriend();
    case 's3-big-friends': return makeSubBigFriend();
    case 's4-combination': return makeSubCombination();
    case 's5-multi': return makeQuestion('sub', { ...cfg, op: 'sub', digitsA: Math.max(2,cfg.digitsA), digitsB: Math.max(2,cfg.digitsB) });
    case 'm1-foundation': return makeQuestion('mul', { ...cfg, op: 'mul', digitsA: 1, digitsB: 2 });
    case 'm2-one-by-multi': return makeQuestion('mul', { ...cfg, op: 'mul', digitsA: 1, digitsB: 3 });
    case 'm3-two-by-two': return makeQuestion('mul', { ...cfg, op: 'mul', digitsA: 2, digitsB: 2 });
    case 'm4-multi': return makeQuestion('mul', { ...cfg, op: 'mul', digitsA: 3, digitsB: 2 });
    case 'm5-tricks': return makeQuestion('mul', { ...cfg, op: 'mul', digitsA: 2, digitsB: 2 });
    case 'd1-foundation': return makeQuestion('div', { ...cfg, op: 'div', digitsA: 2, digitsB: 1 });
    case 'd2-one-digit': return makeQuestion('div', { ...cfg, op: 'div', digitsA: 3, digitsB: 1 });
    case 'd3-two-digit': return makeQuestion('div', { ...cfg, op: 'div', digitsA: 2, digitsB: 2 });
    case 'd4-decimals': return makeQuestion('div', { ...cfg, op: 'div', digitsA: 3, digitsB: 2 });
    default: return makeQuestion(cfg.op, cfg);
  }
}
