/**
 * The Calculus Palace (100 formulas, C01–C100).
 *
 * One unbroken walk through ten themed halls:
 *   Gate of Approaches → Differentiation Engine → Transcendental Gardens →
 *   Slope Observatory → Antiderivative Workshop → Area Balcony →
 *   Techniques Forge → Measurement Halls → Infinite Corridor → Taylor Tower.
 *
 * Built strictly with the Formula Image System (docs/formula-image-system.md):
 * LOCATION → CAST (symbol pictures) → ACTION (the verb) → SCENE (walk-in from the
 * previous locus, ending with the formula verbatim) → recall CHAIN → HOOK.
 */

export interface CalculusWing {
  id: number; // 0..9
  name: string;
  emoji: string;
  rangeLabel: string;
  theme: string;
  blurb: string;
  entrance: string;
  color: string;
  color2: string;
  /** 10 permanent loci in walk order. */
  loci: string[];
}

export interface CalculusStop {
  n: number; // 1..100 (C01..C100)
  id: string;
  formula: string;
  name: string;
  meaning: string;
  wingId: number;
  posInWing: number; // 0..9
  locus: string;
  cast: string;
  action: string;
  emotion: string;
  scene: string;
  chain: string[];
  hook: string;
}

interface StopContent {
  id: string;
  formula: string;
  name: string;
  meaning: string;
  cast: string;
  action: string;
  emotion: string;
  scene: string;
  hook: string;
}

export const CALCULUS_WINGS: CalculusWing[] = [
  {
    id: 0,
    name: 'The Gate of Approaches',
    emoji: '🚪',
    rangeLabel: 'C01 – C10',
    theme: 'Limits & continuity',
    blurb:
      'At the palace gates functions walk toward values they never quite touch: horizons, twin doors, sandwich gates and one vault where closeness itself is measured. Learn the approach here and every later hall becomes possible.',
    entrance: 'The palace doors open onto the Horizon Path, where x walks toward a limit that never quite arrives.',
    color: '#f472b6',
    color2: '#db2777',
    loci: [
      'Horizon Path', 'Law Tablets', 'Sandwich Gate', 'Twin Doors', 'Equality Desk',
      'Substitution Window', 'Bolzano Bench', 'Asymptote Cliff', 'Endless Balcony', 'Epsilon Vault',
    ],
  },
  {
    id: 1,
    name: 'The Differentiation Engine',
    emoji: '⚙️',
    rangeLabel: 'C11 – C20',
    theme: 'Derivative rules',
    blurb:
      'The engine floor of the palace: a difference well where slopes are born, a spinner for products, a chute for quotients, and the great chain conveyor that runs the whole machine from a single spark.',
    entrance: 'A catwalk from the Epsilon Vault drops into the Difference Well of the engine.',
    color: '#60a5fa',
    color2: '#2563eb',
    loci: [
      'Difference Well', 'Power Bench', 'Linearity Rails', 'Product Spinner', 'Quotient Chute',
      'Chain Conveyor', 'Power Nook', 'Proof Wall', 'Implicit Ink Room', 'Log Ledger',
    ],
  },
  {
    id: 2,
    name: 'The Transcendental Gardens',
    emoji: '🌊',
    rangeLabel: 'C21 – C30',
    theme: 'Transcendental derivatives',
    blurb:
      'A glasshouse of the functions that outgrow polynomials: the evergreen sprout that is its own derivative, sine bowers, tangent trellises, and the strange x^x greenhouse where everything is possible.',
    entrance: 'A vent from the Log Ledger opens onto the evergreen rows of the Transcendental Gardens.',
    color: '#34d399',
    color2: '#059669',
    loci: [
      'Evergreen Sprout', 'Exponential Grove', 'Log Bath', 'Sine Bower', 'Cosine Willow',
      'Tangent Trellis', 'Arctan Overlook', 'Arcsin Grotto', 'Secant Ivy Walk', 'x^x Greenhouse',
    ],
  },
  {
    id: 3,
    name: 'The Slope Observatory',
    emoji: '📈',
    rangeLabel: 'C31 – C40',
    theme: 'Applications of derivatives',
    blurb:
      'A hilltop station of telescopes and gauges: secants sharpen into tangents, Rolle’s plateau proves every returning climb has a flat moment, and the summit ledger balances maxima against minima.',
    entrance: 'A stair from the x^x Greenhouse climbs to the Secant Terrace of the Slope Observatory.',
    color: '#fbbf24',
    color2: '#d97706',
    loci: [
      'Secant Terrace', 'Rolle Plateau', 'Climb Rule', 'Smile Test', 'Concavity Deck',
      'Rates Crossing', 'Tangent Table', 'Differential Ruler', "L'Hôpital Window", 'Summit Ledger',
    ],
  },
  {
    id: 4,
    name: 'The Antiderivative Workshop',
    emoji: '🧺',
    rangeLabel: 'C41 – C50',
    theme: 'Antiderivatives & indefinite integrals',
    blurb:
      'The undo-floor of the palace: baskets that catch falling derivatives, spools of constant thread, and the chain-undo table where substitution re-threads the ribbon backwards.',
    entrance: 'A service lift from the Summit Ledger descends to the Undo Basket of the workshop.',
    color: '#a78bfa',
    color2: '#7c3aed',
    loci: [
      'Undo Basket', 'Power Loom', 'Reciprocal Shelf', 'Sum Line', 'Constant Spool',
      'Evergreen Return', 'Sine Undo', 'Cosine Undo', 'Secant Return', 'Chain-Undo Table',
    ],
  },
  {
    id: 5,
    name: 'The Area Balcony',
    emoji: '⚖️',
    rangeLabel: 'C51 – C60',
    theme: 'Definite integrals & the Fundamental Theorem',
    blurb:
      'A long balcony of rails and lifts where infinite sums stand still long enough to be measured — and where the two fundamental lifts prove that area and slope are the same machine run in opposite directions.',
    entrance: 'From the Chain-Undo Table the ribbon unrolls onto the Summation Rail of the balcony.',
    color: '#fb7185',
    color2: '#e11d48',
    loci: [
      'Summation Rail', 'First Fundamental Lift', 'Second Fundamental Lift', 'Additivity Walk',
      'Linearity Bench', 'Averaging Pole', 'Mean Height Post', 'Comparison Rail', 'Bounds Exchange',
      'Even-Odd Mirror',
    ],
  },
  {
    id: 6,
    name: 'The Techniques Forge',
    emoji: '🛠️',
    rangeLabel: 'C61 – C70',
    theme: 'Integration techniques',
    blurb:
      'The hardest floor in the palace: an anvil for parts, drawers full of fractions, crucibles for arctan and arcsin, and a chimney where improper integrals are burned all the way to their limits.',
    entrance: 'A trapdoor from the Even-Odd Mirror drops onto the Parts Anvil of the forge.',
    color: '#f59e0b',
    color2: '#ea580c',
    loci: [
      'Parts Anvil', 'Log Niche', 'Tangent Nook', 'Secant Bench', 'Base-Changer',
      'Fraction Drawers', 'Arctan Crucible', 'Arcsin Crucible', 'Trig-Sub Lathe', 'Improper Chimney',
    ],
  },
  {
    id: 7,
    name: 'The Measurement Halls',
    emoji: '🌍',
    rangeLabel: 'C71 – C80',
    theme: 'Applications of integration',
    blurb:
      'Museums of the measurable: galleries of area between curves, a cathedral of slices, disk and washer wheels, a shell kiln — and the Growth Chamber where calculus solves its own differential equation.',
    entrance: 'The Improper Chimney’s smoke clears into the Between-Curve Gallery.',
    color: '#2dd4bf',
    color2: '#0d9488',
    loci: [
      'Between-Curve Gallery', 'Slice Cathedral', 'Disk Wheelhouse', 'Washer Shop', 'Shell Kiln',
      'Ribbon Path', 'Spinning Surface', 'Spring Bench', 'Chance Vault', 'Growth Chamber',
    ],
  },
  {
    id: 8,
    name: 'The Infinite Corridor',
    emoji: '🌀',
    rangeLabel: 'C81 – C90',
    theme: 'Sequences & series',
    blurb:
      'A corridor that never ends: sequence ledges march toward horizons, a fountain pours geometric beads, and turnstiles decide which series are allowed through the gate of convergence.',
    entrance: 'From the Growth Chamber the door opens onto the Sequence Ledge of the Infinite Corridor.',
    color: '#818cf8',
    color2: '#4f46e5',
    loci: [
      'Sequence Ledge', 'Geometric Fountain', 'Telescoping Bridge', 'Divergence Turnstile',
      'Integral Gate', 'Comparison Shelf', 'Ratio Turntable', 'Root Dial', 'Alternating Fan',
      'Absolute Safe',
    ],
  },
  {
    id: 9,
    name: 'The Taylor Tower',
    emoji: '🗼',
    rangeLabel: 'C91 – C100',
    theme: 'Taylor series & approximation',
    blurb:
      'The tower where smooth functions are rebuilt from their derivatives alone: walls of factorial coefficients, scrap-bins of remainder — and at the very top, Euler’s Peak, where the exponential marries the circle.',
    entrance: 'An express stair from the Absolute Safe spirals up into the Derivative Wall of the tower.',
    color: '#facc15',
    color2: '#eab308',
    loci: [
      'Derivative Wall', 'Zero-Centre Desk', 'Remainder Nook', 'Evergreen Series', 'Sine Spiral',
      'Cosine Spiral', 'Log Series', 'Geometric Mirror', 'Error Bar', "Euler's Peak",
    ],
  },
];

/** The calculus cast: symbol token → picture (longest token matched first). */
export const SYMBOL_IMAGES: { token: string; emoji: string; image: string }[] = [
  { token: 'd/dx', emoji: '💎', image: 'differentiator prism' },
  { token: 'arcsin', emoji: '🧗', image: 'edge-racer' },
  { token: 'arctan', emoji: '🎯', image: 'angle target' },
  { token: 'sec²', emoji: '📈', image: 'always-positive slope' },
  { token: 'lim', emoji: '🚪', image: 'approaching doorway' },
  { token: 'sin', emoji: '🌊', image: 'sine wave' },
  { token: 'cos', emoji: '🌙', image: 'quarter-turn echo' },
  { token: 'tan', emoji: '🌿', image: 'trellis climber' },
  { token: 'sec', emoji: '🪢', image: 'ivy rope' },
  { token: 'ln', emoji: '📜', image: 'log mirror' },
  { token: 'log', emoji: '📜', image: 'log mirror' },
  { token: '∫', emoji: '🎗️', image: 'ribbon road' },
  { token: 'Σ', emoji: '🧺', image: 'gathering basket' },
  { token: '∞', emoji: '♾️', image: 'ouroboros' },
  { token: 'dx', emoji: '👣', image: 'tiny tread' },
  { token: 'dy', emoji: '👣', image: 'tiny tread' },
  { token: "f''", emoji: '😊', image: 'smile-meter' },
  { token: "f'", emoji: '✨', image: 'slope spark' },
  { token: 'e', emoji: '🌱', image: 'evergreen sprout' },
  { token: 'π', emoji: '🥧', image: 'pie' },
  { token: '→', emoji: '➡️', image: 'throw-portal' },
  { token: '⇒', emoji: '➡️', image: 'throw-portal' },
  { token: '∀', emoji: '🌀', image: 'for every' },
  { token: '∃', emoji: '📍', image: 'there-is pin' },
  { token: '≤', emoji: '🚧', image: 'half-gate' },
  { token: '≥', emoji: '🚧', image: 'half-gate' },
  { token: '|', emoji: '↔️', image: 'both-banks gate' },
  { token: '√', emoji: '🕳️', image: 'root cave' },
  { token: '−', emoji: '🔪', image: 'chisel slice' },
  { token: '+', emoji: '🥞', image: 'pancake stack' },
  { token: '=', emoji: '⚖️', image: 'equals-gate' },
  { token: '·', emoji: '⚡', image: 'spot-weld flash' },
  { token: 'C', emoji: '👻', image: 'constant ghost' },
  { token: 'F', emoji: '🌳', image: 'parent tree' },
  { token: 'R', emoji: '🧵', image: 'leftover scrap' },
  { token: 'x', emoji: '🧭', image: 'the Explorer' },
  { token: 't', emoji: '⏱️', image: 'the Clock' },
  { token: 'a', emoji: '📍', image: 'the marker' },
  { token: '0', emoji: '🕳️', image: 'hole' },
  { token: '1', emoji: '🧍', image: 'lone walker' },
];

/** Match the cast pictures that appear in a formula (longest token first, left to right). */
export function formulaSymbolStrip(formula: string): { token: string; emoji: string; image: string }[] {
  const out: { token: string; emoji: string; image: string }[] = [];
  const seen = new Set<string>();
  let i = 0;
  const tokens = [...SYMBOL_IMAGES].sort((a, b) => b.token.length - a.token.length);
  while (i < formula.length) {
    const match = tokens.find((t) => formula.startsWith(t.token, i));
    if (match) {
      if (!seen.has(match.token)) {
        seen.add(match.token);
        out.push(match);
      }
      i += match.token.length;
    } else {
      i += 1;
    }
  }
  return out;
}

const CONTENT: Record<number, StopContent> = {
  1: {
    id: 'limit-approach',
    formula: 'lim_{x→a} f(x) = L',
    name: 'Limit (the approach)',
    meaning: 'As x walks toward a, f(x) walks toward L — the value at a itself is irrelevant to the walk.',
    cast: '🚶 x + 🚪 approaching doorway',
    action: 'x keeps stepping toward a doorway it never touches while f(x) settles nearer L.',
    emotion: 'Near-miss anticipation',
    scene:
      'You enter at the Horizon Path where the Explorer x keeps walking toward a doorway it never touches and the value L glows just beyond: lim_{x→a} f(x) = L',
    hook: 'The doorway is about the approach — f(a) may not even exist.',
  },
  2: {
    id: 'limit-laws',
    formula: 'lim(f + g) = lim f + lim g',
    name: 'Limit laws',
    meaning: 'Limits pass through sums, products and quotients: compute the pieces, then reassemble.',
    cast: '⚖️ law tablets + 🧩 pieces',
    action: 'The tablets declare that approaches may be added, multiplied and divided piecewise.',
    emotion: 'Piecewise confidence',
    scene:
      'You walk from the Horizon Path to the Law Tablets where the approach is split into pieces and reassembled: lim(f + g) = lim f + lim g',
    hook: 'Break it into pieces, take each limit, put it back together.',
  },
  3: {
    id: 'squeeze',
    formula: 'f ≤ g ≤ h, lim f = lim h = L ⇒ lim g = L',
    name: 'Squeeze theorem',
    meaning: 'Pinch g between two functions that agree on the limit and g has nowhere to go but L.',
    cast: '🥪 sandwich gate + 🔒 pinch',
    action: 'Two walls slide together and g is squeezed to the single value both walls share.',
    emotion: 'Pinch-release relief',
    scene:
      'You leave the Law Tablets through the Sandwich Gate where two closing walls leave g only one value to take: f ≤ g ≤ h, lim f = lim h = L ⇒ lim g = L',
    hook: 'When in doubt, sandwich it.',
  },
  4: {
    id: 'one-sided',
    formula: "lim_{x→a⁻} f = lim_{x→a⁺} f ⇒ lim_{x→a} f exists",
    name: 'One-sided limits',
    meaning: 'Both doors must agree before the two-sided limit is allowed to exist.',
    cast: '🚪 twin doors + 🚶 left & right',
    action: 'Two approaches walk through separate doors and must arrive at the same glow.',
    emotion: 'Door-agreement check',
    scene:
      "You step from the Sandwich Gate to the Twin Doors where the left and right approaches compare notes: lim_{x→a⁻} f = lim_{x→a⁺} f ⇒ lim_{x→a} f exists",
    hook: 'Disagreeing doors mean no limit — the classic cliff edge.',
  },
  5: {
    id: 'continuity',
    formula: 'lim_{x→a} f(x) = f(a)',
    name: 'Continuity',
    meaning: 'The function is present at a and the approach lands exactly on it — no hole, no jump, no gap.',
    cast: '🪢 unbroken cord + ⚖️ equality',
    action: 'The cord runs into the desk without a break: approach equals presence.',
    emotion: 'Unbroken-cord calm',
    scene:
      'You pass from the Twin Doors to the Equality Desk where the cord of the function lands exactly where it stands: lim_{x→a} f(x) = f(a)',
    hook: 'Present, reachable, landed — all three at once.',
  },
  6: {
    id: 'continuity-substitution',
    formula: 'lim_{x→a} f(g(x)) = f(lim_{x→a} g(x))',
    name: 'Continuity substitution',
    meaning: 'A continuous outer function can swallow a limit whole — take the limit inside first.',
    cast: '🕳️ swallowing outer f + 🎁 gift g',
    action: 'The outer function swallows the approached value whole instead of the approaching mess.',
    emotion: 'Swallow-whole relief',
    scene:
      'You leave the Equality Desk at the Substitution Window where the outer function swallows the limit before touching the mess: lim_{x→a} f(g(x)) = f(lim_{x→a} g(x))',
    hook: 'Continuous outsides eat limits — unwrap from the inside.',
  },
  7: {
    id: 'ivt',
    formula: 'f continuous on [a,b], f(a) < 0 < f(b) ⇒ ∃ c: f(c) = 0',
    name: 'Intermediate Value Theorem',
    meaning: 'A continuous climb that passes below zero and above zero must cross zero somewhere.',
    cast: '🏔️ continuous rope + ⚖️ zero line',
    action: 'The rope cannot step over the zero line — it must thread through it.',
    emotion: 'Guaranteed-crossing faith',
    scene:
      'You step from the Substitution Window onto the Bolzano Bench where a continuous rope spanning negative and positive must thread the zero line: f continuous on [a,b], f(a) < 0 < f(b) ⇒ ∃ c: f(c) = 0',
    hook: 'No teleporting for continuous ropes — roots exist between signs.',
  },
  8: {
    id: 'vertical-asymptote',
    formula: 'lim_{x→a} f(x) = ∞',
    name: 'Vertical asymptote',
    meaning: 'The function climbs without bound near a — the wall it approaches but never lands on.',
    cast: '🧗 climbing f + 🧱 wall a + ♾️ ouroboros',
    action: 'The graph climbs the wall forever, taller with every step.',
    emotion: 'Unbounded-rush vertigo',
    scene:
      'You leave the Bolzano Bench at the Asymptote Cliff where the function climbs the wall a forever: lim_{x→a} f(x) = ∞',
    hook: 'Infinite near a — the wall is the destination that never comes.',
  },
  9: {
    id: 'horizontal-asymptote',
    formula: 'lim_{x→∞} f(x) = L',
    name: 'Horizontal asymptote',
    meaning: 'Far to the right the function settles onto the level line L — this is end behaviour.',
    cast: '🌅 endless balcony + 📏 level L',
    action: 'The explorer walks the endless balcony while the graph flattens onto the level line.',
    emotion: 'Far-horizon settle',
    scene:
      'You climb from the Asymptote Cliff to the Endless Balcony where the far right of the graph settles onto its level line: lim_{x→∞} f(x) = L',
    hook: 'End behaviour: watch where x runs, not where it starts.',
  },
  10: {
    id: 'epsilon-delta',
    formula: '∀ε>0 ∃δ>0: 0<|x−a|<δ ⇒ |f(x)−L|<ε',
    name: 'Epsilon–delta definition',
    meaning: 'Every tolerance ε around L can be met by some tolerance δ around a — closeness is guaranteed, not hoped.',
    cast: '🛡️ ε blanket + 📏 δ leash + 🔒 vault',
    action: 'Each ε blanket is matched by a δ leash; no wandering value can escape.',
    emotion: 'Vault-lock precision',
    scene:
      'You walk from the Endless Balcony into the Epsilon Vault where every ε blanket is matched by a δ leash: ∀ε>0 ∃δ>0: 0<|x−a|<δ ⇒ |f(x)−L|<ε',
    hook: 'The ε blanket always fits — that is what "limit" means, formally.',
  },
  11: {
    id: 'derivative-definition',
    formula: "f'(x) = lim_{h→0} (f(x+h) − f(x)) / h",
    name: 'Derivative definition',
    meaning: 'Shrink the step h to nothing and the secant slope becomes the tangent slope — the spark of differentiation.',
    cast: '✨ spark h→0 + 📈 secant rope',
    action: 'The secant shrinks until its base collapses to a point and the slope becomes the tangent.',
    emotion: 'Spark-catch focus',
    scene:
      "A catwalk from the Epsilon Vault drops into the Difference Well where the secant shrinks to a single spark: f'(x) = lim_{h→0} (f(x+h) − f(x)) / h",
    hook: 'A secant squeezed until it snaps into a spark — that is the derivative.',
  },
  12: {
    id: 'power-rule',
    formula: 'd/dx xⁿ = n · xⁿ⁻¹',
    name: 'Power rule',
    meaning: 'Bring the exponent down as a multiplier and subtract one — every monomial obeys.',
    cast: '🔢 exponent n + 💎 prism',
    action: 'The exponent slides down in front of the prism and the power loses one floor.',
    emotion: 'Slide-down ease',
    scene:
      'You step from the Difference Well to the Power Bench where the exponent slides down in front and the power loses a floor: d/dx xⁿ = n · xⁿ⁻¹',
    hook: 'Down it comes, minus one — the whole polynomial floor runs on this.',
  },
  13: {
    id: 'linearity',
    formula: "(cf + g)' = c·f' + g'",
    name: 'Linearity of d/dx',
    meaning: 'Differentiation respects scaling and adding: constants ride along, sums split apart.',
    cast: '🛗 linearity rails + ⚖️ split',
    action: 'The rails split the track: constant multiples ride together, sums travel apart.',
    emotion: 'Split-track order',
    scene:
      "You leave the Power Bench and join the Linearity Rails where sums split and constants ride along: (cf + g)' = c·f' + g'",
    hook: 'Constants ride free; sums travel in separate cars.',
  },
  14: {
    id: 'product-rule',
    formula: "(fg)' = f'·g + f·g'",
    name: 'Product rule',
    meaning: 'Two moving parts take turns: each is differentiated while the other is held still.',
    cast: '🌀 product spinner + 🔀 turn-taking',
    action: 'The spinner alternates — differentiate the first while the second holds, then swap.',
    emotion: 'Turn-taking rhythm',
    scene:
      "You leave the Linearity Rails and board the Product Spinner where two moving parts take turns: (fg)' = f'·g + f·g'",
    hook: 'One pair at a time — never differentiate both at once.',
  },
  15: {
    id: 'quotient-rule',
    formula: "(f/g)' = (f'·g − f·g') / g²",
    name: 'Quotient rule',
    meaning: 'Like the product rule but with a sign flip and the denominator squared underneath.',
    cast: '🛝 chute + 🔀 cross-difference + 🧱 g² floor',
    action: 'The numerator’s cross-difference lands on the squared floor.',
    emotion: 'Cross-and-flip focus',
    scene:
      "You slide from the Product Spinner to the Quotient Chute where the cross-difference lands on the squared floor: (f/g)' = (f'·g − f·g') / g²",
    hook: 'Cross, subtract, divide by the bottom squared.',
  },
  16: {
    id: 'chain-rule',
    formula: "(f(g(x)))' = f'(g(x)) · g'(x)",
    name: 'Chain rule',
    meaning: 'Outer derivative at the inner value, times the inner derivative — layers of one machine.',
    cast: '⛓️ chain conveyor + 🧅 layers',
    action: 'The conveyor peels one layer, differentiates it, and hands the spark to the next.',
    emotion: 'Layer-peel flow',
    scene:
      "You step from the Quotient Chute onto the Chain Conveyor where each layer sparks the next: (f(g(x)))' = f'(g(x)) · g'(x)",
    hook: 'Outside-in: differentiate the wrapper, then the candy inside.',
  },
  17: {
    id: 'generalised-power',
    formula: "d/dx [g(x)]ⁿ = n·[g(x)]ⁿ⁻¹ · g'(x)",
    name: 'Generalised power rule',
    meaning: 'Power rule outside, chain rule inside: the exponent still slides down, but g′ comes along.',
    cast: '🔢 power + ⛓️ inner spark',
    action: 'The exponent slides down while the inner machine hands over its spark.',
    emotion: 'Double-dare completion',
    scene:
      "You step from the Chain Conveyor and climb to the Power Nook where the exponent slides down and the inner spark tags along: d/dx [g(x)]ⁿ = n·[g(x)]ⁿ⁻¹ · g'(x)",
    hook: 'Slide the exponent down, then multiply by what is inside’s slope.',
  },
  18: {
    id: 'differentiable-continuous',
    formula: "f' exists ⇒ f continuous",
    name: 'Differentiable ⇒ continuous',
    meaning: 'If the tangent exists, the cord has no jumps — but a smooth cord need not have a tangent.',
    cast: '🪢 cord + ✨ tangent spark',
    action: 'A drawable tangent forces the cord unbroken; the reverse implication is refused entry.',
    emotion: 'One-way-gate logic',
    scene:
      "You step from the Power Nook to the Proof Wall where a drawable tangent forces an unbroken cord: f' exists ⇒ f continuous",
    hook: 'Smooth forces unbroken; unbroken does not force smooth.',
  },
  19: {
    id: 'implicit-differentiation',
    formula: "d/dx both sides ⇒ solve for y'",
    name: 'Implicit differentiation',
    meaning: 'Treat y as a function of x, differentiate both sides, and fish y′ out of the wreckage.',
    cast: '🖋️ implicit ink + 🎣 y-prime hook',
    action: 'Both sides are inked at once and y′ is fished out afterwards.',
    emotion: 'Ink-and-fish craft',
    scene:
      "You leave the Proof Wall into the Implicit Ink Room where both sides are differentiated at once and y′ is fished out: d/dx both sides ⇒ solve for y'",
    hook: 'Differentiate everything, remember the hidden y′ chain, then solve.',
  },
  20: {
    id: 'logarithmic-differentiation',
    formula: "ln y = ln f ⇒ y'/y = (ln f)'",
    name: 'Logarithmic differentiation',
    meaning: 'Take logs to unfold products into sums and powers into multiples, then differentiate.',
    cast: '📜 log mirror + 🧩 unfold',
    action: 'Products unfold into sums under the log mirror and powers become multiples.',
    emotion: 'Unfold-relief',
    scene:
      "You pass from the Implicit Ink Room to the Log Ledger where products unfold into sums under the log mirror: ln y = ln f ⇒ y'/y = (ln f)'",
    hook: 'Log it, differentiate, multiply by y — the three-step ritual.',
  },
  21: {
    id: 'e-derivative',
    formula: 'd/dx eˣ = eˣ',
    name: 'The evergreen derivative',
    meaning: 'The exponential is its own derivative — growth equal to itself at every single point.',
    cast: '🌱 evergreen sprout + 🪞 own-shadow',
    action: 'The sprout casts a shadow exactly its own size, everywhere on the path.',
    emotion: 'Self-match wonder',
    scene:
      "You step from the Log Ledger through the garden vent to the Evergreen Sprout, whose shadow is exactly its own size: d/dx eˣ = eˣ",
    hook: 'The only plant that is its own shadow — that is why e exists.',
  },
  22: {
    id: 'a-power-derivative',
    formula: 'd/dx aˣ = aˣ · ln a',
    name: 'Exponential base a',
    meaning: 'Any exponential grows at its own size times the constant ln a — for e that constant is 1.',
    cast: '🌳 base-a tree + 📏 ln a ruler',
    action: 'Every tree casts a shadow scaled by its base constant ln a.',
    emotion: 'Scaled-shadow clarity',
    scene:
      'You leave the Evergreen Sprout for the Exponential Grove where every base-a tree casts a shadow scaled by its constant: d/dx aˣ = aˣ · ln a',
    hook: 'Base e keeps the full shadow; other bases pay the tax ln a.',
  },
  23: {
    id: 'ln-derivative',
    formula: 'd/dx ln|x| = 1/x',
    name: 'Log derivative',
    meaning: 'The logarithm differentiates to the reciprocal — the absolute value lets both banks of the line in.',
    cast: '📜 log bath + ↔️ both banks',
    action: 'The bath opens both banks of the number line and returns the reciprocal slope.',
    emotion: 'Both-banks welcome',
    scene:
      'You step from the Exponential Grove to the Log Bath where both banks of the line are welcome: d/dx ln|x| = 1/x',
    hook: 'The slope of ln is the simplest curve there is: 1/x.',
  },
  24: {
    id: 'sin-derivative',
    formula: 'd/dx sin x = cos x',
    name: 'Sine derivative',
    meaning: "The slope of the sine wave is the cosine wave — one quarter-turn ahead of it.",
    cast: '🌊 sine bower + 🌙 cosine echo',
    action: "Wherever the sine hill tilts, the cosine echo reads its slope aloud.",
    emotion: 'Quarter-turn chase',
    scene:
      'You climb from the Log Bath into the Sine Bower where every tilt is read by the cosine echo: d/dx sin x = cos x',
    hook: 'The wave chases its own slope in a endless quarter-turn loop.',
  },
  25: {
    id: 'cos-derivative',
    formula: 'd/dx cos x = −sin x',
    name: 'Cosine derivative',
    meaning: 'Cosine slopes downhill into negative sine — the wave turns through its falling quarter.',
    cast: '🌙 cosine + ⬇️ negative sine stamp',
    action: 'The cosine willow slopes downhill and the negative sine stamps the fall.',
    emotion: 'Downhill honesty',
    scene:
      'You step from the Sine Bower to the Cosine Willow where every downhill is stamped negative: d/dx cos x = −sin x',
    hook: 'Sine climbs by cosine; cosine falls by sine — the loop continues.',
  },
  26: {
    id: 'tan-derivative',
    formula: 'd/dx tan x = sec²x',
    name: 'Tangent derivative',
    meaning: "The tangent's slope is its own square — always positive, steepening toward each wall.",
    cast: '🌿 tangent trellis + 📈 always-positive square',
    action: 'The trellis steepens and its slope squares into secants, never going negative.',
    emotion: 'Steep-climb glee',
    scene:
      'You pass from the Cosine Willow onto the Tangent Trellis where the slope squares itself into secants: d/dx tan x = sec²x',
    hook: 'Always positive — the tangent only ever climbs between its walls.',
  },
  27: {
    id: 'arctan-derivative',
    formula: 'd/dx arctan x = 1 / (1 + x²)',
    name: 'Arctan derivative',
    meaning: 'The inverse tangent slopes as a friendly bump: tallest at the origin, forever positive, never touching zero.',
    cast: '🎯 arctan overlook + 🛝 soft bump',
    action: 'The slope bell-bumps across the line, tallest at the centre, always above it.',
    emotion: 'Soft-bell calm',
    scene:
      'You climb from the Tangent Trellis to the Arctan Overlook where the slope bumps softly across the line: d/dx arctan x = 1 / (1 + x²)',
    hook: 'The bump that never touches the floor — arctan grows forever, slowly.',
  },
  28: {
    id: 'arcsin-derivative',
    formula: 'd/dx arcsin x = 1 / √(1 − x²)',
    name: 'Arcsin derivative',
    meaning: "The inverse sine stays gentle in the middle and races to infinity as x nears ±1.",
    cast: '🧗 edge-racer + 🕳️ root cave',
    action: 'The slope stays gentle mid-gorge and races up the walls at both edges.',
    emotion: 'Edge tension',
    scene:
      'You leave the Arctan Overlook and descend into the Arcsin Grotto where the slope races up the walls at both edges: d/dx arcsin x = 1 / √(1 − x²)',
    hook: 'Finite in the middle, infinite at the walls — watch the domain.',
  },
  29: {
    id: 'sec-derivative',
    formula: 'd/dx sec x = sec x · tan x',
    name: 'Secant derivative',
    meaning: "The secant's slope is itself times its tangent partner — fastest where cosine is small.",
    cast: '🪢 secant ivy + 🌿 tan partner',
    action: 'The ivy climbs hand-in-hand with tangent, multiplying at every node.',
    emotion: 'Partner climb',
    scene:
      'You step from the Arcsin Grotto along the Secant Ivy Walk where secant climbs hand-in-hand with tangent: d/dx sec x = sec x · tan x',
    hook: 'Secant never climbs alone — it always brings tangent along.',
  },
  30: {
    id: 'x-to-x-derivative',
    formula: 'd/dx xˣ = xˣ(1 + ln x)',
    name: 'x to the x',
    meaning: 'A moving base and a moving exponent: take logs and both halves fold together into one rule.',
    cast: '🌵 x^x greenhouse + 📜 log fold',
    action: 'The plant with a moving base and exponent takes logs and folds both halves together.',
    emotion: 'Impossible-plant delight',
    scene:
      'You leave the Secant Ivy Walk and enter the x^x Greenhouse where logs fold the moving base and exponent together: d/dx xˣ = xˣ(1 + ln x)',
    hook: 'Base and exponent both moving? Logarithmic differentiation, every time.',
  },
  31: {
    id: 'mvt',
    formula: "f'(c) = (f(b) − f(a)) / (b − a)",
    name: 'Mean Value Theorem',
    meaning: 'Somewhere inside the interval, the instantaneous slope equals the average slope across it.',
    cast: '🔭 slope telescope + 📈 average line',
    action: 'The telescope sweeps until a tangent matches the secant tilt exactly.',
    emotion: 'Sweep-to-match awe',
    scene:
      "A stair from the x^x Greenhouse climbs to the Secant Terrace where the telescope finds a tangent matching the secant tilt: f'(c) = (f(b) − f(a)) / (b − a)",
    hook: 'The curve must match its own average somewhere — that is the whole theorem.',
  },
  32: {
    id: 'rolle',
    formula: "f(a) = f(b) ⇒ ∃ c: f'(c) = 0",
    name: "Rolle's theorem",
    meaning: 'Returning to the same height on a smooth path forces a flat moment somewhere in between.',
    cast: '🏔️ smooth hill + ⚖️ equal ends',
    action: 'The climber returns to the same height and must flatten somewhere on the way.',
    emotion: 'Flat-spot certainty',
    scene:
      "You step from the Secant Terrace onto Rolle Plateau where equal ends force a flat moment: f(a) = f(b) ⇒ ∃ c: f'(c) = 0",
    hook: 'Come back to the same height, find a rest on the way.',
  },
  33: {
    id: 'monotonic',
    formula: "f'(x) > 0 ⇒ f increasing",
    name: 'Climb rule',
    meaning: 'A positive derivative everywhere on an interval means the function never stops climbing there.',
    cast: '📈 climb rule + ✨ uphill sparks',
    action: 'Every spark along the cord points uphill, so the climb never reverses.',
    emotion: 'Never-backslide drive',
    scene:
      "You leave Rolle Plateau at the Climb Rule where every spark points uphill: f'(x) > 0 ⇒ f increasing",
    hook: 'Positive slope means up — read the sign, read the story.',
  },
  34: {
    id: 'second-derivative-test',
    formula: "f'(c) = 0, f''(c) > 0 ⇒ local minimum",
    name: 'Second-derivative test',
    meaning: 'A flat point sitting inside a smiling bowl is the floor of a valley.',
    cast: '😊 smile-meter + 📍 flat point',
    action: 'The flat point is weighed by the smile-meter: smile up means valley floor.',
    emotion: 'Valley-floor discovery',
    scene:
      "You pass from the Climb Rule to the Smile Test where the flat point is weighed by the smile-meter: f'(c) = 0, f''(c) > 0 ⇒ local minimum",
    hook: 'Flat point + smile up = bottom; flat point + frown down = top.',
  },
  35: {
    id: 'concavity',
    formula: "f''(x) > 0 ⇒ concave up (smile)",
    name: 'Concavity',
    meaning: 'A positive second derivative bends the graph into a cup that can hold water.',
    cast: '😊 smile-meter + 🍵 cup',
    action: 'The graph bends into a cup and holds every drop poured in.',
    emotion: 'Cup-hold steadiness',
    scene:
      "You step from the Smile Test to the Concavity Deck where the graph bends into a cup: f''(x) > 0 ⇒ concave up (smile)",
    hook: 'Smile up, frown down — the second derivative only knows two faces.',
  },
  36: {
    id: 'related-rates',
    formula: 'd/dt both sides ⇒ link dy/dt and dx/dt',
    name: 'Related rates',
    meaning: 'Differentiate the shared equation with respect to time and the rates emerge linked by the same chain.',
    cast: '⏱️ the Clock + ⛓️ shared chain',
    action: 'The clock cranks both sides at once and the rates surface linked together.',
    emotion: 'Crank-turn urgency',
    scene:
      "You climb from the Concavity Deck to Rates Crossing where the clock cranks both sides at once: d/dt both sides ⇒ link dy/dt and dx/dt",
    hook: 'One clock ticks every variable — the chain rule does the rest.',
  },
  37: {
    id: 'linearization',
    formula: "L(x) = f(a) + f'(a)(x − a)",
    name: 'Linearization',
    meaning: 'The tangent line becomes a local stand-in for the curve — the simplest possible model near a.',
    cast: '📏 tangent stand-in + 🎭 costume swap',
    action: "The curve hands its costume to the tangent line for values near a.",
    emotion: 'Costume-swap trust',
    scene:
      "You leave Rates Crossing at the Tangent Table where the curve's costume is borrowed by its tangent: L(x) = f(a) + f'(a)(x − a)",
    hook: 'Near a, the straight line is honest enough — that is all of applied calculus.',
  },
  38: {
    id: 'differentials',
    formula: "dy = f'(x) · dx",
    name: 'Differentials',
    meaning: 'A tiny input tread dx becomes a tiny output step dy, scaled by the derivative.',
    cast: '👣 tiny tread dx + 📏 slope scale',
    action: 'The tiny tread is multiplied by the slope and lands as dy.',
    emotion: 'Tiny-step precision',
    scene:
      "You step from the Tangent Table to the Differential Ruler where the tiny tread is scaled by the slope: dy = f'(x) · dx",
    hook: 'dx is yours to choose; dy is the slope’s reply.',
  },
  39: {
    id: 'lhopital',
    formula: "lim f/g = lim f'/g'  (0/0 or ∞/∞)",
    name: "L'Hôpital's rule",
    meaning: 'For a stuck 0/0 or ∞/∞ ratio, differentiate top and bottom separately and try again.',
    cast: '🚧 stuck ratio + 🔄 retry crank',
    action: 'The stuck ratio is re-cranked with fresh derivatives on top and bottom.',
    emotion: 'Unstick relief',
    scene:
      "You climb from the Differential Ruler to L'Hôpital Window where the stuck ratio is re-cranked with fresh derivatives: lim f/g = lim f'/g'  (0/0 or ∞/∞)",
    hook: 'Only for 0/0 or ∞/∞ — check the form before you crank.',
  },
  40: {
    id: 'optimization',
    formula: 'f\'(c) = 0, sign flip ⇒ extremum',
    name: 'Optimization',
    meaning: 'List the flat points, check how the derivative’s sign flips, and the maxima and minima fall out.',
    cast: '🏔️ summit ledger + 🔍 sign glass',
    action: 'Critical points are listed on the ledger and every sign flip is inspected through the glass.',
    emotion: 'Summit-decision pride',
    scene:
      "You leave L'Hôpital Window at the Summit Ledger where flat points are listed and sign flips inspected: f'(c) = 0, sign flip ⇒ extremum",
    hook: 'Candidates on the ledger, verdicts from the sign.',
  },
  41: {
    id: 'antiderivative',
    formula: "F' = f ⇒ ∫ f(x) dx = F(x) + C",
    name: 'Antiderivative',
    meaning: 'Any parent whose shadow is f counts — and all such parents differ only by the constant ghost.',
    cast: '🌳 parent tree F + 👻 constant ghost',
    action: 'The parent is matched to its falling shadow while the ghost drifts freely alongside.',
    emotion: 'Shadow reunion',
    scene:
      "A service lift from the Summit Ledger descends to the Undo Basket where the parent tree is matched to its falling shadow and the ghost drifts beside it: F' = f ⇒ ∫ f(x) dx = F(x) + C",
    hook: 'Every antiderivative comes with a +C — one condition pins it down.',
  },
  42: {
    id: 'integral-power',
    formula: '∫ xⁿ dx = xⁿ⁺¹/(n+1) + C  (n ≠ −1)',
    name: 'Integral power rule',
    meaning: 'Raise the power by one, divide by the new power — the exact reverse of the derivative rule.',
    cast: '🎗️ ribbon + 🔼 raise one + 📏 divide',
    action: 'The ribbon lifts the exponent one floor and divides by the new floor count.',
    emotion: 'Reverse-slide ease',
    scene:
      'You step from the Undo Basket to the Power Loom where the exponent is raised one floor and divided by it: ∫ xⁿ dx = xⁿ⁺¹/(n+1) + C  (n ≠ −1)',
    hook: 'Up one, divide by it — and never try it at n = −1.',
  },
  43: {
    id: 'reciprocal-integral',
    formula: '∫ (1/x) dx = ln|x| + C',
    name: 'The reciprocal integral',
    meaning: 'The one power the rule refuses lands in the natural logarithm, with both banks of the line admitted.',
    cast: '📜 log bath + ↔️ both banks',
    action: 'The refused power slides sideways into the bath that accepts both signs.',
    emotion: 'Refused-rule escape',
    scene:
      'You leave the Power Loom at the Reciprocal Shelf where the refused power slides into the log bath: ∫ (1/x) dx = ln|x| + C',
    hook: 'n = −1 is the exception that built the logarithm.',
  },
  44: {
    id: 'sum-integral',
    formula: '∫ (f + g) dx = ∫ f dx + ∫ g dx',
    name: 'Sum rule for integrals',
    meaning: 'Integrals split across sums — one basket per term, then recombine.',
    cast: '🧺 one basket per term + ➕ recombine',
    action: 'The sum is dealt into separate baskets, ribboned alone, then recombined.',
    emotion: 'Deal-and-recombine',
    scene:
      'You walk from the Reciprocal Shelf to the Sum Line where sums are dealt into one basket per term: ∫ (f + g) dx = ∫ f dx + ∫ g dx',
    hook: 'Split the sum, ribbon each term, add the results back.',
  },
  45: {
    id: 'constant-integral',
    formula: '∫ c·f dx = c · ∫ f dx',
    name: 'Constant multiple',
    meaning: 'Constants ride outside the integral — only the shape inside gets ribboned.',
    cast: '👻 ghost rides outside + 🎗️ ribbon inside',
    action: 'The constant ghost steps outside the ribbon while the shape rolls through.',
    emotion: 'Ride-outside ease',
    scene:
      'You step from the Sum Line to the Constant Spool where the ghost rides outside while the shape rolls through: ∫ c·f dx = c · ∫ f dx',
    hook: 'Constants wait outside the gate — they never enter the ribbon.',
  },
  46: {
    id: 'e-integral',
    formula: '∫ eˣ dx = eˣ + C',
    name: 'Evergreen return',
    meaning: 'The evergreen integrates back into itself — the only fixed point of the undo-machine.',
    cast: '🌱 sprout + ↩️ self-return',
    action: 'The basket catches the shadow and the sprout stands unchanged.',
    emotion: 'Self-match calm',
    scene:
      'You pass from the Constant Spool into the Evergreen Return where the sprout integrates back into itself: ∫ eˣ dx = eˣ + C',
    hook: 'Derivative or integral — the evergreen never changes its face.',
  },
  47: {
    id: 'sin-integral',
    formula: '∫ sin x dx = −cos x + C',
    name: 'Sine undo',
    meaning: 'The wave integrates backward into negative cosine — the quarter-turn reversed and stamped.',
    cast: '🌊 sine + ↩️ negative cosine',
    action: 'The wave rolls backwards one quarter-turn and lands stamped negative.',
    emotion: 'Reverse-quarter glide',
    scene:
      'You leave the Evergreen Return at the Sine Undo where the wave rolls back a quarter-turn: ∫ sin x dx = −cos x + C',
    hook: 'Undoing sine costs a minus sign — the sign you forgot in every exam.',
  },
  48: {
    id: 'cos-integral',
    formula: '∫ cos x dx = sin x + C',
    name: 'Cosine undo',
    meaning: 'Cosine integrates forward into sine — the quarter-turn the other way, no sign needed.',
    cast: '🌙 cosine + ↩️ positive sine',
    action: 'The cosine slope rolls forward and lands as the rising wave.',
    emotion: 'Forward-quarter lift',
    scene:
      'You step from the Sine Undo to the Cosine Undo where the slope rolls forward into the rising wave: ∫ cos x dx = sin x + C',
    hook: 'Cosine undoes clean; sine needs the minus — remember the pair.',
  },
  49: {
    id: 'sec2-integral',
    formula: '∫ sec²x dx = tan x + C',
    name: 'Secant-square return',
    meaning: "The trellis's own slope reels straight back into the trellis it came from.",
    cast: '🌿 trellis + 📈 sec² slope',
    action: 'The steep slope is reeled back down into the tangent it came from.',
    emotion: 'Reel-back ease',
    scene:
      'You step from the Cosine Undo to the Secant Return where the steep slope is reeled back into its trellis: ∫ sec²x dx = tan x + C',
    hook: 'Slope of tan is sec² — so integral of sec² is tan, straight back.',
  },
  50: {
    id: 'u-substitution',
    formula: "∫ f(g(x))·g'(x) dx = F(g(x)) + C",
    name: 'u-substitution',
    meaning: 'Spot the inner function with its derivative riding along: re-thread the ribbon in u and pull once.',
    cast: '🧵 re-thread + 🎯 inner function g',
    action: 'The ribbon is re-threaded around the inner function and pulled through in one motion.',
    emotion: 'Thread-snap satisfaction',
    scene:
      "You leave the Secant Return at the Chain-Undo Table where the ribbon is re-threaded around the inner function: ∫ f(g(x))·g'(x) dx = F(g(x)) + C",
    hook: 'The chain rule run backwards — if you can spot g and g′, you are done.',
  },
  51: {
    id: 'riemann-sum',
    formula: '∫_a^b f(x) dx = lim_{Δx→0} Σ f(xᵢ*) Δxᵢ',
    name: 'Riemann sum',
    meaning: 'Slice, sample, multiply, add — then let the slices vanish and the sum stands still as the integral.',
    cast: '🧺 basket of slices + 📏 vanishing Δx',
    action: 'Endless thin slices pile into the basket until their widths collapse to nothing.',
    emotion: 'Sum standing still',
    scene:
      'From the Chain-Undo Table the ribbon unrolls onto the Summation Rail where slices pile up until their widths vanish: ∫_a^b f(x) dx = lim_{Δx→0} Σ f(xᵢ*) Δxᵢ',
    hook: 'Infinite adding, zero width — the sum becomes a measurement.',
  },
  52: {
    id: 'ftc1',
    formula: 'd/dx ∫_a^x f(t) dt = f(x)',
    name: 'Fundamental Theorem (part 1)',
    meaning: 'The area-machine and the squeeze-machine are inverses: differentiating an accumulated area returns the height.',
    cast: '💎 squeeze prism + 🎗️ area ribbon + 🔄 inverse pair',
    action: 'The prism squeezes the growing area and out pops exactly the height f(x).',
    emotion: 'Machine-inverse revelation',
    scene:
      'You step from the Summation Rail into the First Fundamental Lift where squeezing the growing area pops out the height: d/dx ∫_a^x f(t) dt = f(x)',
    hook: 'Area undoes to height — the two machines are reverses of each other.',
  },
  53: {
    id: 'ftc2',
    formula: '∫_a^b f(x) dx = F(b) − F(a)',
    name: 'Fundamental Theorem (part 2)',
    meaning: 'To measure the whole ribbon, evaluate the parent at the two ends and subtract.',
    cast: '🌳 parent F at ends + ➖ subtract',
    action: 'The parent function is stamped at both ribbon ends and the difference is taken.',
    emotion: 'End-stamp subtraction',
    scene:
      'You ride from the First Fundamental Lift to the Second Fundamental Lift where the ends are stamped and subtracted: ∫_a^b f(x) dx = F(b) − F(a)',
    hook: 'No sums needed: evaluate, evaluate, subtract.',
  },
  54: {
    id: 'interval-additivity',
    formula: '∫_a^b f = ∫_a^c f + ∫_c^b f',
    name: 'Interval additivity',
    meaning: 'Split the walk anywhere: the two ribbon pieces always add back to the whole.',
    cast: '🎗️ two ribbon pieces + 📍 split pin',
    action: 'A pin drops at c and the ribbon breaks into two pieces that sum exactly.',
    emotion: 'Pin-split neatness',
    scene:
      'You leave the Second Fundamental Lift at the Additivity Walk where a pin at c splits the ribbon into two pieces that sum: ∫_a^b f = ∫_a^c f + ∫_c^b f',
    hook: 'Cut anywhere — the pieces always add up.',
  },
  55: {
    id: 'integral-linearity',
    formula: '∫ (αf + βg) = α∫ f + β∫ g',
    name: 'Linearity of the integral',
    meaning: 'Sums split and constants ride outside — the same rails as the derivative, running the other way.',
    cast: '⚖️ split sums + 👻 constants ride out',
    action: 'Sums split into separate baskets and constants step outside the ribbon.',
    emotion: 'Rail-family resemblance',
    scene:
      'You leave the Additivity Walk at the Linearity Bench where sums split and constants ride out: ∫ (αf + βg) = α∫ f + β∫ g',
    hook: 'Both machines live on the same linearity rails.',
  },
  56: {
    id: 'average-value',
    formula: 'f_avg = (1/(b−a)) · ∫_a^b f(x) dx',
    name: 'Average value',
    meaning: 'Divide the total ribbon by the interval width: the constant height carrying the same area.',
    cast: '📏 interval width + 🎗️ total area + ⚖️ melt flat',
    action: 'The ribbon melts flat into a rectangle of equal area across the interval.',
    emotion: 'Melt-flat logic',
    scene:
      'You step from the Linearity Bench to the Averaging Pole where the ribbon melts flat into a rectangle of equal area: f_avg = (1/(b−a)) · ∫_a^b f(x) dx',
    hook: 'Area divided by width — the height the curve averages to.',
  },
  57: {
    id: 'mvt-integrals',
    formula: '∃ c ∈ [a,b]: f(c) = (1/(b−a)) ∫_a^b f',
    name: 'Mean Value Theorem for integrals',
    meaning: 'Somewhere the curve actually touches its own average height — the flattening was real at a point.',
    cast: '📍 touch-point c + 📏 average line',
    action: 'The average line drops until the curve touches it at a real point.',
    emotion: 'Touch-down proof',
    scene:
      'You climb from the Averaging Pole to the Mean Height Post where the average line touches the curve at a real point: ∃ c ∈ [a,b]: f(c) = (1/(b−a)) ∫_a^b f',
    hook: 'Every continuous curve meets its own average somewhere inside.',
  },
  58: {
    id: 'comparison-integral',
    formula: 'f ≤ g on [a,b] ⇒ ∫_a^b f ≤ ∫_a^b g',
    name: 'Comparison property',
    meaning: 'The taller ribbon always measures at least as much — order survives integration.',
    cast: '📏 taller g + 🧺 bigger basket',
    action: 'The taller ribbon pours more into its basket and the order never inverts.',
    emotion: 'Order-preserved trust',
    scene:
      'You leave the Mean Height Post at the Comparison Rail where the taller ribbon pours the bigger basket: f ≤ g on [a,b] ⇒ ∫_a^b f ≤ ∫_a^b g',
    hook: 'Bigger everywhere means bigger integral — and equality only when equal everywhere.',
  },
  59: {
    id: 'bounds-reverse',
    formula: '∫_a^b f dx = −∫_b^a f dx',
    name: 'Reversing bounds',
    meaning: 'Walking the ribbon backwards flips the sign — direction is recorded in the sign.',
    cast: '↔️ direction flip + ➖ sign flag',
    action: 'The walker turns around and the measurement stamp flips negative.',
    emotion: 'Turn-around honesty',
    scene:
      'You step from the Comparison Rail to the Bounds Exchange where turning around flips the stamp: ∫_a^b f dx = −∫_b^a f dx',
    hook: 'Swap the ends, flip the sign — the sign remembers who came first.',
  },
  60: {
    id: 'even-odd-integral',
    formula: '∫_{-a}^{a} f dx = 2∫_0^a f dx (even), 0 (odd)',
    name: 'Even–odd shortcut',
    meaning: 'On a symmetric interval the odd half cancels to nothing and the even half doubles.',
    cast: '🪞 even-odd mirror + ✖️ cancel / ✖2 double',
    action: 'The mirror cancels the odd half to zero and doubles the even half.',
    emotion: 'Mirror-cancel delight',
    scene:
      'You leave the Bounds Exchange at the Even-Odd Mirror where the odd half vanishes and the even half doubles: ∫_{-a}^{a} f dx = 2∫_0^a f dx (even), 0 (odd)',
    hook: 'Symmetric interval? Check even/odd before you integrate anything.',
  },
  61: {
    id: 'integration-by-parts',
    formula: '∫ u dv = uv − ∫ v du',
    name: 'Integration by parts',
    meaning: 'Differentiate the awkward factor, integrate the easy one, and hope the second integral is simpler.',
    cast: '🔨 parts anvil + 🔀 role swap',
    action: 'The two factors swap roles on the anvil with a minus sign stamped between.',
    emotion: 'Role-swap gamble',
    scene:
      'A trapdoor from the Even-Odd Mirror drops onto the Parts Anvil where the two factors swap roles: ∫ u dv = uv − ∫ v du',
    hook: 'LIATE order picks u: Logs, Inverse trig, Algebraic, Trig, Exponential.',
  },
  62: {
    id: 'ln-integral',
    formula: '∫ ln x dx = x·ln x − x + C',
    name: 'Log integral',
    meaning: 'The classic parts trophy: the log integrates into itself multiplied by x, minus x.',
    cast: '📜 log trophy + 🔨 one parts strike',
    action: 'The log takes parts once and comes back wearing itself minus x.',
    emotion: 'Trophy polish',
    scene:
      'You step from the Parts Anvil into the Log Niche where the log returns wearing itself minus x: ∫ ln x dx = x·ln x − x + C',
    hook: 'The log cannot be integrated directly — parts gives it a handle.',
  },
  63: {
    id: 'tan-integral',
    formula: '∫ tan x dx = ln|sec x| + C',
    name: 'Tangent integral',
    meaning: 'Write tan as sine over cosine, spot the derivative riding underneath, and land in the log.',
    cast: '🌿 tangent split + 📜 log catch',
    action: 'The tangent splits into sine over cosine and the ratio falls into the log bath.',
    emotion: 'Split-catch satisfaction',
    scene:
      'You leave the Log Niche at the Tangent Nook where the tangent splits and its ratio falls into the log: ∫ tan x dx = ln|sec x| + C',
    hook: 'Sin over cos with cos′ on top — the log is waiting underneath.',
  },
  64: {
    id: 'sec-integral',
    formula: '∫ sec x dx = ln|sec x + tan x| + C',
    name: 'Secant integral',
    meaning: 'Give the secant its sec·tan disguise and the pair drops into the log together.',
    cast: '🪢 secant disguise + 📜 log with partner',
    action: "The secant dons its disguise and lands in the log beside its partner.",
    emotion: 'Disguise-trick glee',
    scene:
      'You step from the Tangent Nook to the Secant Bench where the secant dons its disguise and lands with its partner: ∫ sec x dx = ln|sec x + tan x| + C',
    hook: 'The strangest standard integral — memorise the disguise.',
  },
  65: {
    id: 'a-power-integral',
    formula: '∫ aˣ dx = aˣ/ln a + C',
    name: 'Base-a exponential integral',
    meaning: 'The evergreen rule generalizes: return the exponential and divide by its growth constant.',
    cast: '🌳 base-a + 📏 ln a divider',
    action: 'The exponential returns and is divided by its own growth constant.',
    emotion: 'Divide-by-growth ease',
    scene:
      'You climb from the Secant Bench to the Base-Changer where the exponential returns and is divided by its growth constant: ∫ aˣ dx = aˣ/ln a + C',
    hook: 'Multiply by ln a going out, divide by ln a coming back.',
  },
  66: {
    id: 'partial-fractions',
    formula: 'P(x)/Q(x) = Σ simpler fractions (Q factors)',
    name: 'Partial fractions',
    meaning: 'Factor the denominator and shatter the ratio into a drawer of simple fractions that each integrate alone.',
    cast: '🗄️ fraction drawers + 🧩 shatter',
    action: 'The ratio shatters into labelled drawers, one simple fraction each.',
    emotion: 'Shatter-and-sort craft',
    scene:
      'You leave the Base-Changer at the Fraction Drawers where the ratio shatters into one simple fraction per drawer: P(x)/Q(x) = Σ simpler fractions (Q factors)',
    hook: 'Factor first, shatter second, integrate each drawer on its own.',
  },
  67: {
    id: 'arctan-integral',
    formula: '∫ 1/(x² + a²) dx = (1/a)·arctan(x/a) + C',
    name: 'Arctan integral',
    meaning: 'The bump pattern: a sum of squares in the denominator integrates to arctan.',
    cast: '🔥 arctan crucible + 🎯 bump seal',
    action: 'The ratio is poured into the crucible and stamped with the arctan seal.',
    emotion: 'Stamp reveal',
    scene:
      'You step from the Fraction Drawers to the Arctan Crucible where the ratio is stamped with the arctan seal: ∫ 1/(x² + a²) dx = (1/a)·arctan(x/a) + C',
    hook: 'Plus under the fraction means arctan — minus under the root means arcsin.',
  },
  68: {
    id: 'arcsin-integral',
    formula: '∫ 1/√(a² − x²) dx = arcsin(x/a) + C',
    name: 'Arcsin integral',
    meaning: 'The root that hides a circle: a minus under the square root lands in arcsin.',
    cast: '🕳️ root cave + 🧗 arcsin seal',
    action: 'The cave is entered and the result is stamped with the arcsin seal.',
    emotion: 'Cave-seal reveal',
    scene:
      'You pass from the Arctan Crucible into the Arcsin Crucible where the root cave is stamped with the arcsin seal: ∫ 1/√(a² − x²) dx = arcsin(x/a) + C',
    hook: 'Minus under the root: arcsin. Plus over nothing: arctan.',
  },
  69: {
    id: 'trig-substitution',
    formula: 'x = a·sinθ ⇒ dx = a·cosθ dθ',
    name: 'Trigonometric substitution',
    meaning: 'When a²−x² appears, wear the sine costume and the stubborn root collapses into plain cosine.',
    cast: '🎭 sine costume + 💥 root collapse',
    action: 'The variable puts on the sine costume and the stubborn root collapses flat.',
    emotion: 'Costume-collapse relief',
    scene:
      'You step from the Arcsin Crucible to the Trig-Sub Lathe where the sine costume collapses the stubborn root: x = a·sinθ ⇒ dx = a·cosθ dθ',
    hook: 'a²−x² wears sine, a²+x² wears tan, x²−a² wears sec.',
  },
  70: {
    id: 'improper-integral',
    formula: '∫_a^∞ f(x) dx = lim_{t→∞} ∫_a^t f(x) dx',
    name: 'Improper integral',
    meaning: 'Chop the infinite ribbon at t, integrate the finite piece, then let t run forever.',
    cast: '♾️ ouroboros + ✂️ chop at t + 🔥 chimney',
    action: 'The infinite ribbon is chopped at t, measured, and the limit is burned in the chimney.',
    emotion: 'Burn-to-limit resolve',
    scene:
      'You leave the Trig-Sub Lathe at the Improper Chimney where the infinite ribbon is chopped at t and measured to the limit: ∫_a^∞ f(x) dx = lim_{t→∞} ∫_a^t f(x) dx',
    hook: 'Never integrate to infinity directly — chop first, then run the limit.',
  },
  71: {
    id: 'area-between',
    formula: 'A = ∫_a^b [f(x) − g(x)] dx',
    name: 'Area between curves',
    meaning: 'Subtract the lower curve from the upper one, then ribbon the gap from a to b.',
    cast: '🖼️ two curves + 🎗️ gap ribbon',
    action: 'The gap between the two curves is ribboned end to end.',
    emotion: 'Gap-measure satisfaction',
    scene:
      "The Improper Chimney's smoke clears into the Between-Curve Gallery where the gap between two curves is ribboned end to end: A = ∫_a^b [f(x) − g(x)] dx",
    hook: 'Upper minus lower — the gap is the shape you are measuring.',
  },
  72: {
    id: 'slicing-volume',
    formula: 'V = ∫_a^b A(x) dx',
    name: 'Slicing (Cavalieri)',
    meaning: 'Stack cross-sections of known area A(x) along the axis — the whole volume is their sum.',
    cast: '🪙 cross-section coins + 🧱 stack',
    action: 'Cross-sections are stacked like coins until the solid stands complete.',
    emotion: 'Coin-stack build',
    scene:
      'You step from the Between-Curve Gallery into the Slice Cathedral where cross-sections stack like coins into a solid: V = ∫_a^b A(x) dx',
    hook: 'Any solid is a stack — you only need the area of one slice.',
  },
  73: {
    id: 'disk-method',
    formula: 'V = π ∫_a^b [R(x)]² dx',
    name: 'Disk method',
    meaning: 'Rotate a curve around the axis: every sweep stamps a disk of radius R, area πR².',
    cast: '💿 disk wheel + 🔁 rotation',
    action: 'The curve spins around the axis and each sweep stamps a solid disk.',
    emotion: 'Spin-stamp rhythm',
    scene:
      'You leave the Slice Cathedral at the Disk Wheelhouse where the curve spins and each sweep stamps a disk: V = π ∫_a^b [R(x)]² dx',
    hook: 'Spin it, slice it, πR² it — the disk recipe.',
  },
  74: {
    id: 'washer-method',
    formula: 'V = π ∫_a^b ([R(x)]² − [r(x)]²) dx',
    name: 'Washer method',
    meaning: 'A hole runs through the middle: outer disk minus inner disk — a washer at every slice.',
    cast: '🍩 washer + ✖️ inner hole',
    action: 'Every slice is punched with an inner hole before it is measured.',
    emotion: 'Punch-hole precision',
    scene:
      'You climb from the Disk Wheelhouse to the Washer Shop where every slice is punched with an inner hole: V = π ∫_a^b ([R(x)]² − [r(x)]²) dx',
    hook: 'Outer radius squared minus inner radius squared — always π on the outside.',
  },
  75: {
    id: 'shell-method',
    formula: 'V = 2π ∫_a^b x·f(x) dx',
    name: 'Shell method',
    meaning: 'Wrap the solid in cylindrical shells: radius x, height f(x), summed outward from the axis.',
    cast: '🛢️ shells + 🧻 wrap outward',
    action: 'Nested shells wrap outward from the axis, each adding its thin wall.',
    emotion: 'Wrap-outward flow',
    scene:
      'You leave the Washer Shop at the Shell Kiln where nested shells wrap outward from the axis: V = 2π ∫_a^b x·f(x) dx',
    hook: 'Circumference times height times thickness — shells wrap, disks stack.',
  },
  76: {
    id: 'arc-length',
    formula: 'L = ∫_a^b √(1 + [f\'(x)]²) dx',
    name: 'Arc length',
    meaning: 'Unroll the curve: every tiny tread dx and tiny rise dy combine under the root.',
    cast: '🎗️ unrolled curve + 👣 treads + 🕳️ root cave',
    action: 'The curve unrolls into a straight ribbon of treads measured under the root.',
    emotion: 'Unroll-to-measure calm',
    scene:
      "You step from the Shell Kiln onto the Ribbon Path where the curve unrolls into treads under the root: L = ∫_a^b √(1 + [f'(x)]²) dx",
    hook: 'Pythagoras in miniature: every tread adds dx² + dy² under the root.',
  },
  77: {
    id: 'surface-area',
    formula: 'S = 2π ∫_a^b f(x)·√(1 + [f\'(x)]²) dx',
    name: 'Surface area of revolution',
    meaning: 'Each unrolled tread sweeps a ring of circumference 2πx — sum the rings for the skin.',
    cast: '💍 rings + 🎗️ treads',
    action: "Every unrolled tread sweeps a ring and the rings fuse into the solid's skin.",
    emotion: 'Ring-fusion shimmer',
    scene:
      "You leave the Ribbon Path and climb to the Spinning Surface where every tread sweeps a ring into the skin: S = 2π ∫_a^b f(x)·√(1 + [f'(x)]²) dx",
    hook: 'Arc length times circumference — the skin recipe.',
  },
  78: {
    id: 'work',
    formula: 'W = ∫_a^b F(x) dx',
    name: 'Work',
    meaning: 'When force varies along the path, slice it and sum the tiny pushes F·dx.',
    cast: '💪 varying force + 👣 path slices',
    action: 'The varying push is sliced into tiny shoves and summed along the path.',
    emotion: 'Shove-by-shove grit',
    scene:
      'You leave the Spinning Surface at the Spring Bench where varying pushes are sliced and summed: W = ∫_a^b F(x) dx',
    hook: 'Hooke says stretching a spring by x costs kx²/2 — the integral of kx.',
  },
  79: {
    id: 'probability',
    formula: 'P(a ≤ X ≤ b) = ∫_a^b p(x) dx',
    name: 'Probability as area',
    meaning: 'Chance is area under the density curve between two outcomes — and the total area must be 1.',
    cast: '🎲 density curve + 🧺 chance basket',
    action: 'The chance between two outcomes is scooped as area under the curve.',
    emotion: 'Scoop-of-chance clarity',
    scene:
      'You step from the Spring Bench into the Chance Vault where chance is scooped as area under the curve: P(a ≤ X ≤ b) = ∫_a^b p(x) dx',
    hook: 'Total area 1, partial area probability — calculus runs the dice.',
  },
  80: {
    id: 'growth-ode',
    formula: 'dy/dt = k·y ⇒ y = y₀·e^{kt}',
    name: 'Exponential growth (the ODE)',
    meaning: 'Growth proportional to size is solved by the evergreen — calculus meeting its own differential equation.',
    cast: '🌱 evergreen + ⏱️ clock + 🔁 self-feeding loop',
    action: 'The rate feeds on the size itself and the evergreen answers the challenge.',
    emotion: 'Self-feeding rush',
    scene:
      'You leave the Chance Vault in the Growth Chamber where rate feeds on size and the evergreen answers: dy/dt = k·y ⇒ y = y₀·e^{kt}',
    hook: 'Anything that grows by what it already has lives on the evergreen.',
  },
  81: {
    id: 'sequence-limit',
    formula: 'aₙ → L as n → ∞',
    name: 'Sequence limit',
    meaning: 'The beads march toward L: past some bead, every one of them lives inside any ε-band.',
    cast: '📿 beads + 🚪 horizon door',
    action: 'The bead string marches toward the horizon and never leaves the band again.',
    emotion: 'March-to-horizon calm',
    scene:
      'From the Growth Chamber the door opens onto the Sequence Ledge where beads march toward the horizon: aₙ → L as n → ∞',
    hook: 'Eventually always inside — the ε-band catches the whole tail.',
  },
  82: {
    id: 'geometric-series',
    formula: 'Σ_{n=0}^∞ arⁿ = a/(1−r),  |r| < 1',
    name: 'Geometric series',
    meaning: 'Each bead is r times the last: if r shrinks, the infinite pile totals exactly a/(1−r).',
    cast: '⛲ shrinking fountain + 🧺 finite pile',
    action: 'The fountain pours beads each r times smaller and they pile to a finite total.',
    emotion: 'Infinite-finite wonder',
    scene:
      'You step from the Sequence Ledge to the Geometric Fountain where each bead shrinks by r and the pile stays finite: Σ_{n=0}^∞ arⁿ = a/(1−r),  |r| < 1',
    hook: 'Infinite beads, finite pile — only when the ratio hides below 1.',
  },
  83: {
    id: 'telescoping',
    formula: 'Σ (bₙ − bₙ₊₁) = b₁ − lim bₙ₊₁',
    name: 'Telescoping series',
    meaning: 'Middle terms cancel in pairs — the series collapses like a spyglass into its two ends.',
    cast: '🔭 spyglass + ✖️ cancelling pairs',
    action: 'Every middle term cancels its neighbour and the series collapses to its ends.',
    emotion: 'Collapse-to-ends delight',
    scene:
      'You leave the Geometric Fountain at the Telescoping Bridge where middle terms cancel in pairs: Σ (bₙ − bₙ₊₁) = b₁ − lim bₙ₊₁',
    hook: 'Write two terms, watch the middle vanish — only the ends survive.',
  },
  84: {
    id: 'divergence-test',
    formula: 'aₙ ↛ 0 ⇒ Σ aₙ diverges',
    name: 'Divergence test',
    meaning: 'If the beads do not march to zero, the pile can never be finite — the turnstile rejects it outright.',
    cast: '🚧 turnstile + 📿 stubborn beads',
    action: 'Beads that refuse to shrink are turned away at the divergence turnstile.',
    emotion: 'Turnstile bluntness',
    scene:
      'You leave the Telescoping Bridge at the Divergence Turnstile where beads that refuse to shrink are turned away: aₙ ↛ 0 ⇒ Σ aₙ diverges',
    hook: 'Terms not going to zero? Diverged — stop work immediately.',
  },
  85: {
    id: 'integral-test',
    formula: 'Σ aₙ converges ⟺ ∫ f(x) dx converges  (aₙ = f(n), f ↓)',
    name: 'Integral test',
    meaning: 'A decreasing sequence can be tested by the area under its curve — same verdict, both or neither.',
    cast: '📿 bead string + 🎗️ curve ribbon + 🚪 twin gates',
    action: 'The beads are laid against the curve and both gates open or close together.',
    emotion: 'Twin-gate agreement',
    scene:
      'You step from the Divergence Turnstile to the Integral Gate where beads and curve are tested together: Σ aₙ converges ⟺ ∫ f(x) dx converges  (aₙ = f(n), f ↓)',
    hook: 'A decreasing string is an integral wearing beads — test the area instead.',
  },
  86: {
    id: 'comparison-test',
    formula: '0 ≤ aₙ ≤ bₙ, Σ bₙ converges ⇒ Σ aₙ converges',
    name: 'Comparison test',
    meaning: 'A smaller non-negative pile under a convergent pile must also converge — borrow the bound.',
    cast: '🧺 two piles + 📏 borrowed bound',
    action: 'The small pile is laid under the bounded pile and inherits its verdict.',
    emotion: 'Borrowed-verdict ease',
    scene:
      "You leave the Integral Gate at the Comparison Shelf where the small pile inherits the bound's verdict: 0 ≤ aₙ ≤ bₙ, Σ bₙ converges ⇒ Σ aₙ converges",
    hook: 'Smaller under a winner wins; bigger over a loser loses.',
  },
  87: {
    id: 'ratio-test',
    formula: 'lim |aₙ₊₁/aₙ| = L < 1 ⇒ Σ aₙ converges',
    name: 'Ratio test',
    meaning: 'Weigh each bead against the next: a constant shrink ratio below 1 seals convergence.',
    cast: '⚖️ bead ratio + 📉 shrink gauge',
    action: 'Consecutive beads are weighed against each other and a ratio under one seals the gate.',
    emotion: 'Ratio-seal certainty',
    scene:
      'You climb from the Comparison Shelf to the Ratio Turntable where consecutive beads are weighed against each other: lim |aₙ₊₁/aₙ| = L < 1 ⇒ Σ aₙ converges',
    hook: 'Factorials and powers? Reach for the ratio test first.',
  },
  88: {
    id: 'root-test',
    formula: 'lim |aₙ|^(1/n) = L < 1 ⇒ Σ aₙ converges',
    name: 'Root test',
    meaning: 'Take the n-th root of each bead: the per-bead shrink rate below 1 converges the pile.',
    cast: '🎛️ root dial + 📿 n-th roots',
    action: "The dial takes the n-th root of each bead and reads the per-bead shrink rate.",
    emotion: 'Dial-turn focus',
    scene:
      'You leave the Ratio Turntable at the Root Dial where the n-th root of each bead is read: lim |aₙ|^(1/n) = L < 1 ⇒ Σ aₙ converges',
    hook: 'Pure n-th powers? The dial reads them best.',
  },
  89: {
    id: 'alternating-test',
    formula: 'bₙ ↓ 0 ⇒ Σ (−1)ⁿ bₙ converges',
    name: 'Alternating series test',
    meaning: 'Shrinking beads that switch signs cancel into convergence — even when the unsigned pile does not.',
    cast: '🌀 alternating fan + 📉 shrinking weights',
    action: 'The fan flips signs while the beads shrink and the wobble settles to a value.',
    emotion: 'Wobble-settle calm',
    scene:
      'You step from the Root Dial to the Alternating Fan where shrinking beads flip signs and settle: bₙ ↓ 0 ⇒ Σ (−1)ⁿ bₙ converges',
    hook: 'Shrinking and alternating is enough — absolute size can misbehave.',
  },
  90: {
    id: 'absolute-convergence',
    formula: 'Σ |aₙ| converges ⇒ Σ aₙ converges',
    name: 'Absolute convergence',
    meaning: 'If the pile of magnitudes converges, the signed pile follows — order can no longer betray you.',
    cast: '🔒 absolute safe + 📿 stripped magnitudes',
    action: 'All signs are stripped into the safe; once magnitudes settle, the signed series follows.',
    emotion: 'Sign-strip safety',
    scene:
      'You leave the Alternating Fan into the Absolute Safe where stripped magnitudes settle first: Σ |aₙ| converges ⇒ Σ aₙ converges',
    hook: 'Strip the signs — if that pile stands, the original stands too.',
  },
  91: {
    id: 'taylor-series',
    formula: 'f(x) = Σ f⁽ⁿ⁾(c)/n! · (x−c)ⁿ',
    name: 'Taylor series',
    meaning: 'Rebuild the function from its derivatives at one centre c — factorial weights, infinite beads.',
    cast: '🗼 derivative wall + 🧺 factorial basket',
    action: 'Derivatives are gathered, divided by factorials, and poured into the infinite basket.',
    emotion: 'Rebuild-from-derivatives awe',
    scene:
      'An express stair from the Absolute Safe spirals up into the Derivative Wall where derivatives are gathered and divided by factorials: f(x) = Σ f⁽ⁿ⁾(c)/n! · (x−c)ⁿ',
    hook: 'Derivatives at one point know the whole function — if it is smooth enough.',
  },
  92: {
    id: 'maclaurin-series',
    formula: 'c = 0:  f(x) = Σ f⁽ⁿ⁾(0)/n! · xⁿ',
    name: 'Maclaurin series',
    meaning: 'The Taylor centre parked at zero — the everyday version you use in expansions.',
    cast: '📍 zero-centre pin + 🧺 origin basket',
    action: 'The centre pin drops to zero and the basket fills with derivatives at the origin.',
    emotion: 'Centre-park ease',
    scene:
      'You step from the Derivative Wall to the Zero-Centre Desk where the pin parks at zero: c = 0:  f(x) = Σ f⁽ⁿ⁾(0)/n! · xⁿ',
    hook: 'Maclaurin is just Taylor at zero — no new machinery.',
  },
  93: {
    id: 'lagrange-remainder',
    formula: 'Rₙ(x) = f⁽ⁿ⁺¹⁾(z)/(n+1)! · (x−c)ⁿ⁺¹',
    name: 'Lagrange remainder',
    meaning: 'What the n-th polynomial missed: one more derivative at some hidden point z, weighted by the next power.',
    cast: '🧵 leftover scrap + 📍 hidden point z',
    action: 'The scrap left after n cuts is measured by the next derivative at a hidden point.',
    emotion: 'Scrap-measure honesty',
    scene:
      'You step from the Zero-Centre Desk to the Remainder Nook where the scrap after n cuts is measured at a hidden point: Rₙ(x) = f⁽ⁿ⁺¹⁾(z)/(n+1)! · (x−c)ⁿ⁺¹',
    hook: 'The error is a Taylor series of its own, with one more derivative.',
  },
  94: {
    id: 'e-series',
    formula: 'eˣ = Σ_{n=0}^∞ xⁿ/n!',
    name: 'Evergreen series',
    meaning: 'The evergreen rebuilt from its own derivatives: at zero every derivative is 1, so every coefficient is 1/n!.',
    cast: '🌱 evergreen + 🧺 all-ones basket',
    action: 'Every derivative at zero is 1 and the basket pours them over the factorials.',
    emotion: 'All-ones abundance',
    scene:
      'You leave the Remainder Nook at the Evergreen Series where every derivative at zero is 1: eˣ = Σ_{n=0}^∞ xⁿ/n!',
    hook: 'The function that is its own derivative gets the simplest tower of all.',
  },
  95: {
    id: 'sin-series',
    formula: 'sin x = Σ_{n=0}^∞ (−1)ⁿ x²ⁿ⁺¹/(2n+1)!',
    name: 'Sine spiral series',
    meaning: 'Only odd powers survive, alternating in sign — the wave rebuilt from its quarter-turns.',
    cast: '🌊 odd powers + 🔄 alternating signs',
    action: 'Even derivatives vanish at zero and the odd ones alternate down the spiral.',
    emotion: 'Odd-survivor elegance',
    scene:
      'You step from the Evergreen Series to the Sine Spiral where only odd powers survive: sin x = Σ_{n=0}^∞ (−1)ⁿ x²ⁿ⁺¹/(2n+1)!',
    hook: 'Odd function, odd powers — and every even derivative dies at zero.',
  },
  96: {
    id: 'cos-series',
    formula: 'cos x = Σ_{n=0}^∞ (−1)ⁿ x²ⁿ/(2n)!',
    name: 'Cosine spiral series',
    meaning: 'The mirror sibling: only even powers, alternating — the quarter-turn standing behind sine.',
    cast: '🌙 even powers + 🔄 alternation',
    action: 'Odd derivatives vanish and the even ones stack down the parallel spiral.',
    emotion: 'Sibling-spiral symmetry',
    scene:
      'You step from the Sine Spiral into the Cosine Spiral where the even powers stack in alternation: cos x = Σ_{n=0}^∞ (−1)ⁿ x²ⁿ/(2n)!',
    hook: 'Cosine is sine shifted a quarter-turn — the towers differ by one power.',
  },
  97: {
    id: 'ln-series',
    formula: 'ln(1+x) = Σ_{n=1}^∞ (−1)ⁿ⁺¹ xⁿ/n,  |x| ≤ 1',
    name: 'Log series',
    meaning: 'The logarithm rebuilt as an alternating harmonic tower — convergent up to and including x = 1.',
    cast: '📜 log tower + ↔️ radius-one wall',
    action: 'The tower of alternating fractions rises and stops exactly at the radius-one wall.',
    emotion: 'Radius-edge poise',
    scene:
      'You leave the Cosine Spiral at the Log Series where the alternating tower stops at the radius-one wall: ln(1+x) = Σ_{n=1}^∞ (−1)ⁿ⁺¹ xⁿ/n,  |x| ≤ 1',
    hook: 'At x = 1 it becomes the alternating harmonic series: ln 2.',
  },
  98: {
    id: 'geometric-taylor',
    formula: '1/(1−x) = Σ_{n=0}^∞ xⁿ,  |x| < 1',
    name: 'Geometric mirror',
    meaning: 'The corridor fountain reborn as a Taylor series at zero — the two towers were always one.',
    cast: '⛲ fountain reborn + 🪞 corridor mirror',
    action: 'The fountain from the corridor is reflected into the tower and both match exactly.',
    emotion: 'Corridor-tower recognition',
    scene:
      'You step from the Log Series to the Geometric Mirror where the corridor fountain matches the tower exactly: 1/(1−x) = Σ_{n=0}^∞ xⁿ,  |x| < 1',
    hook: 'The first series you ever met was already a Taylor series.',
  },
  99: {
    id: 'error-bound',
    formula: '|Rₙ(x)| ≤ M|x−c|ⁿ⁺¹/(n+1)!',
    name: 'Error bound',
    meaning: 'If the derivatives never exceed M, the approximation error is fenced below by one clean fraction.',
    cast: '🚧 error fence + 📏 M ceiling',
    action: 'The leftover scrap is fenced under a ceiling M divided by the next factorial.',
    emotion: 'Fence-of-certainty',
    scene:
      'You climb from the Geometric Mirror to the Error Bar where the scrap is fenced under the M ceiling: |Rₙ(x)| ≤ M|x−c|ⁿ⁺¹/(n+1)!',
    hook: 'Bigger factorial wins the race — the error dies faster than the terms.',
  },
  100: {
    id: 'euler-formula',
    formula: 'e^{ix} = cos x + i·sin x',
    name: "Euler's formula",
    meaning: "The tower's crown: send the evergreen into the imaginary direction and it lands exactly on the circle.",
    cast: '🌱 imaginary march + 🥧 unit circle + ✨ crown',
    action: 'The evergreen marches into the imaginary direction and lands precisely on the circle.',
    emotion: 'Crown-jewel awe',
    scene:
      "You leave the Error Bar and arrive at Euler's Peak where the evergreen marches into the imaginary direction and lands on the circle: e^{ix} = cos x + i·sin x",
    hook: 'At x = π: e^{iπ} + 1 = 0 — the crown of the whole palace.',
  },
};

export const CALCULUS_STOPS: CalculusStop[] = Array.from({ length: 100 }, (_, idx) => {
  const n = idx + 1;
  const wingId = Math.floor(idx / 10);
  const posInWing = idx % 10;
  const wing = CALCULUS_WINGS[wingId];
  const locus = wing.loci[posInWing];
  const entry = CONTENT[n];

  return {
    n,
    id: entry.id,
    formula: entry.formula,
    name: entry.name,
    meaning: entry.meaning,
    wingId,
    posInWing,
    locus,
    cast: entry.cast,
    action: entry.action,
    emotion: entry.emotion,
    scene: entry.scene,
    chain: [`${wing.name} — ${locus}`, entry.cast, entry.action, entry.formula],
    hook: entry.hook,
  };
});

export const stopsInWing = (wingId: number) => CALCULUS_STOPS.slice(wingId * 10, wingId * 10 + 10);
export const stopByN = (n: number) => CALCULUS_STOPS[n - 1];
