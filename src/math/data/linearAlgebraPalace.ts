/**
 * The Linear Algebra Palace (100 formulas, F01–F100).
 *
 * One unbroken walk through ten themed wings, ten permanent loci each:
 *   Hall of Equations → Matrix Forge → Mirror Twins' Vault → Determinant Loom →
 *   Span Canopy → Eigen Library → Right-Angle Cloister → Shadow Workshop →
 *   Symmetry Rotunda → SVD Observatory.
 *
 * Every formula is stored the way the Formula Image System (docs/formula-image-system.md)
 * prescribes: LOCATION → CAST (symbol pictures) → ACTION (the verb) → SCENE (walk-in
 * from the previous locus, ending with the formula verbatim) → recall CHAIN → HOOK.
 */

export interface FormulaWing {
  id: number; // 0..9
  name: string;
  emoji: string;
  rangeLabel: string;
  theme: string;
  /** Two-sentence portrait of the hall. */
  blurb: string;
  /** How you step into this wing from the previous wing's final locus. */
  entrance: string;
  color: string;
  color2: string;
  /** 10 permanent loci in walk order. */
  loci: string[];
}

export interface FormulaStop {
  n: number; // 1..100 (F01..F100)
  id: string;
  formula: string;
  name: string;
  meaning: string;
  wingId: number;
  posInWing: number; // 0..9
  locus: string;
  /** The symbol pictures on stage (Formula Image System cast call). */
  cast: string;
  /** What the actors do — the verb of the scene. */
  action: string;
  /** Visceral feeling that glues the scene. */
  emotion: string;
  /** Mini-story: walk-in from the previous locus + event + the formula verbatim. */
  scene: string;
  /** Ordered beats of the recall chain: locus → cast → action → formula. */
  chain: string[];
  /** Short memory aid / gotcha. */
  hook: string;
}

/** Content payload keyed by stop number (1..100). */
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

export const FORMULA_WINGS: FormulaWing[] = [
  {
    id: 0,
    name: 'The Hall of Equations',
    emoji: '🧮',
    rangeLabel: 'F01 – F10',
    theme: 'Systems, elimination & rank',
    blurb:
      "The palace foyer: equation boards as tall as walls, row-ladders leaning on every rafter, and one scale that weighs both sides of every equals-gate. Ten stops from your first linear combination down to the Trivial Well.",
    entrance: 'The palace doors swing open onto the Grand Entrance — chalk dust hanging in the light.',
    color: '#a78bfa',
    color2: '#7c3aed',
    loci: [
      'Grand Entrance', 'Column Parade', 'Solvability Gate', 'Consistency Desk', 'Row-Op Bridge',
      'RREF Mirror', 'Parametric Canal', 'Pivot Tribune', 'Scale of Nullity', 'Trivial Well',
    ],
  },
  {
    id: 1,
    name: 'The Matrix Forge',
    emoji: '🔲',
    rangeLabel: 'F11 – F20',
    theme: 'Products, transposes & trace',
    blurb:
      'A roaring floor of furnaces where grids are stamped cell by cell, shuttles weave rows against columns, and a turntable flips whole products through a mirror. The hammering never stops on this floor.',
    entrance: 'A service corridor from the Trivial Well opens into the hammering Matrix Forge.',
    color: '#60a5fa',
    color2: '#2563eb',
    loci: [
      'Entry Foundry', 'Row-Column Loom', 'Composition Belt', 'Law Tablet', 'Swap Anvil',
      'Mirror Turntable', 'Diagonal Mirror', 'Rank-One Spray', 'Power Elevator', 'Trace Loop',
    ],
  },
  {
    id: 2,
    name: "The Mirror Twins' Vault",
    emoji: '🪞',
    rangeLabel: 'F21 – F30',
    theme: 'Inverses, uniqueness & LU',
    blurb:
      'The vault of doubles: every matrix has a twin here, handshakes dissolve machines into the blank monolith, and a ladder bay packs entire eliminations into two labelled parts.',
    entrance: "A polished door from the Trace Loop slides back into the Mirror Twins' Vault.",
    color: '#f472b6',
    color2: '#db2777',
    loci: [
      'Twin Gate', 'Undo Chamber', 'Reversed Handshake', 'Swung Mirror', 'Repeated Undo',
      'Corner Niche', 'Absorption Alcove', 'Silent Cellar', 'Full Rampart', 'Ladder Bay',
    ],
  },
  {
    id: 3,
    name: 'The Determinant Loom',
    emoji: '🧶',
    rangeLabel: 'F31 – F40',
    theme: "Determinants & the stretch cage",
    blurb:
      'A great loom where cages of rubber thread are woven, stretched, mirrored and flattened. In this hall the only number that matters is the stretch factor — how much the cage grows areas and volumes.',
    entrance: "The Ladder Bay's last rung steps straight onto the loom floor of the Determinant Loom.",
    color: '#34d399',
    color2: '#059669',
    loci: [
      'Permutation Warp', 'Cofactor Shuttle', 'Rampart Product', 'Swap Spindle', 'Scaling Beams',
      'Twin-Cage Gate', 'Turned Loom', 'Inverted Stretch', 'Flattened Sheet', 'Adjugate Tab',
    ],
  },
  {
    id: 4,
    name: 'The Span Canopy',
    emoji: '🌿',
    rangeLabel: 'F41 – F50',
    theme: 'Subspaces, bases & dimension',
    blurb:
      'A glasshouse of tent poles and taut ropes: canopies of every possible combination billow overhead while the cistern below measures how deep the null space runs. Three green doors guard every room.',
    entrance: 'A green door from the Adjugate Tab opens into the Three-Door Test of the Span Canopy.',
    color: '#fbbf24',
    color2: '#d97706',
    loci: [
      'Three-Door Test', 'Tent Poles', 'Tether Test', 'Cornerstones', 'Height Rule',
      'Weight Ledger', 'Portal Frame', 'Twin-Gate Theorem', 'Cistern Depth', 'Equal Heights',
    ],
  },
  {
    id: 5,
    name: 'The Eigen Library',
    emoji: '🧬',
    rangeLabel: 'F51 – F60',
    theme: 'Eigenvalues & diagonalization',
    blurb:
      'Quiet stacks of charter plaques and favourite arrows: matrices come here to discover the directions they love most, to read their dials, and — at the Charter Plaque — to drink their own horoscopes.',
    entrance: 'From Equal Heights a reading-room door swings into the Favourite Arrow hall.',
    color: '#2dd4bf',
    color2: '#0d9488',
    loci: [
      'Favourite Arrow', 'Polynomial Door', 'Eigenspace Well', 'Diagonal Rampart', 'Volume Ledger',
      'Trace Ledger', 'Dial Corridor', 'Power Chute', 'Reciprocal Twin', 'Charter Plaque',
    ],
  },
  {
    id: 6,
    name: 'The Right-Angle Cloister',
    emoji: '📐',
    rangeLabel: 'F61 – F70',
    theme: 'Inner products & orthogonality',
    blurb:
      'A cloister of square corners, fountains that measure, and lamps casting shadows on the walls. Every walkway here meets at exactly ninety degrees, and the ceiling only allows so much slant.',
    entrance: 'The Charter Plaque corridor bends at a perfect right angle into the Dot Fountain.',
    color: '#fb7185',
    color2: '#e11d48',
    loci: [
      'Dot Fountain', 'Row-Column Handshake', 'Caliper Post', 'Slant Ceiling', 'Angle Arch',
      'Right-Angle Corner', 'L-Tile Floor', 'Lamp Post', 'Shadow Line', 'Echo Chamber',
    ],
  },
  {
    id: 7,
    name: 'The Shadow Workshop',
    emoji: '🌞',
    rangeLabel: 'F71 – F80',
    theme: 'Orthonormal bases, Gram–Schmidt & least squares',
    blurb:
      'A sunlit workshop of guards, chisels and balance tables: raw arrows are straightened into a guard of honour, and impossible loads are fitted with the best possible answer.',
    entrance: 'From the Echo Chamber a trapdoor lifts into the Guard of Honor.',
    color: '#f59e0b',
    color2: '#ea580c',
    loci: [
      'Guard of Honor', 'Turnstile Gate', 'Shadow Curtain', 'Chisel Line', 'Ramp Factory',
      'Balance Table', 'Best-Fit Desk', 'Sinkhole Test', 'Double Press', "Cramer's Slips",
    ],
  },
  {
    id: 8,
    name: 'The Symmetry Rotunda',
    emoji: '⚖️',
    rangeLabel: 'F81 – F90',
    theme: 'Symmetric matrices & quadratic forms',
    blurb:
      'A balanced rotunda where symmetric titans unfold into guards and dials, marbles roll in terrain bowls, and two pans always hang level. The calmest hall in the palace — and the most exact.',
    entrance: "The Cramer's Slips desk opens onto the polished floor of the Symmetry Dome.",
    color: '#e879f9',
    color2: '#c026d3',
    loci: [
      'Symmetry Dome', 'Real Bells', 'Twin Spires', 'Marble Bowl', 'Upward Well',
      'Cornerstone Steps', 'Pendulum Range', 'Prism Bands', 'Balance Weights', 'Water Bowl',
    ],
  },
  {
    id: 9,
    name: 'The SVD Observatory',
    emoji: '🛰️',
    rangeLabel: 'F91 – F100',
    theme: 'SVD, linear maps & the four subspaces',
    blurb:
      "The palace's high observatory: every matrix is refracted through the three-prism gate into rotation, stretch and rotation again — and from the Four-Axis Finale you can see all four halls braced square against each other.",
    entrance: 'An express lift from the Water Bowl climbs to the Three-Prism Gate.',
    color: '#38bdf8',
    color2: '#0284c7',
    loci: [
      'Three-Prism Gate', 'Stretch Gauges', 'Light Count', 'Mirror Machine', 'Phantom Key',
      'Best-Rank Stage', 'Two Rooms', 'Translator Booth', 'Twin Gallery', 'Four-Axis Finale',
    ],
  },
];

/**
 * The Formula Image System cast table: symbol token → picture.
 * Longest tokens are matched first (see formulaSymbolStrip).
 */
export const SYMBOL_IMAGES: { token: string; emoji: string; image: string }[] = [
  { token: 'det(', emoji: '🗜️', image: 'stretch cage' },
  { token: 'det', emoji: '🗜️', image: 'stretch cage' },
  { token: 'adj', emoji: '📎', image: 'companion tab' },
  { token: 'RREF', emoji: '✨', image: 'polished mirror' },
  { token: 'rank', emoji: '🗼', image: 'lighthouse' },
  { token: 'nullity', emoji: '🛢️', image: 'cistern depth' },
  { token: 'Null', emoji: '🛢️', image: 'sinkhole' },
  { token: 'Col', emoji: '🚩', image: 'parade ground' },
  { token: 'proj', emoji: '💡', image: 'lamp shadow' },
  { token: 'span', emoji: '⛺', image: 'tent canopy' },
  { token: 'dim', emoji: '📊', image: 'height ruler' },
  { token: 'tr(', emoji: '🔁', image: 'trace loop' },
  { token: 'signature', emoji: '⚖️', image: 'balance pans' },
  { token: 'invertible', emoji: '🪞', image: 'mirror twin' },
  { token: 'positive definite', emoji: '🥣', image: 'water-holding bowl' },
  { token: '⟺', emoji: '🚪', image: 'double door' },
  { token: '⇒', emoji: '➡️', image: 'throw-portal' },
  { token: '⟹', emoji: '➡️', image: 'throw-portal' },
  { token: '≠', emoji: '🚧', image: 'barred gate' },
  { token: '∈', emoji: '🚶', image: 'stepping in' },
  { token: '⊥', emoji: '📐', image: 'right-angle corner' },
  { token: '∀', emoji: '🌀', image: 'for every' },
  { token: '⁻¹', emoji: '🪞', image: 'mirror twin' },
  { token: 'ᵀ', emoji: '🪟', image: 'diagonal mirror' },
  { token: 'Σ', emoji: '🧺', image: 'gathering basket' },
  { token: 'Σᵢ', emoji: '🧺', image: 'gathering basket' },
  { token: '√', emoji: '🕳️', image: 'root cave' },
  { token: '‖', emoji: '📏', image: 'calipers' },
  { token: '≤', emoji: '🚧', image: 'half-gate' },
  { token: '≥', emoji: '🚧', image: 'half-gate' },
  { token: 'λ', emoji: '🦎', image: 'tuning-fork lizard' },
  { token: 'σ', emoji: '📈', image: 'stretch gauge' },
  { token: 'θ', emoji: '🎯', image: 'angle target' },
  { token: 'λ₁λ₂', emoji: '🦎', image: 'lizard parade' },
  { token: '+', emoji: '🥞', image: 'pancake stack' },
  { token: '−', emoji: '🔪', image: 'chisel slice' },
  { token: '=', emoji: '⚖️', image: 'equals-gate' },
  { token: '·', emoji: '⚡', image: 'spot-weld flash' },
  { token: '×', emoji: '🌀', image: 'spinning shuttle' },
  { token: 'I', emoji: '🗿', image: 'blank monolith' },
  { token: 'A', emoji: '🅰️', image: 'Letter-Titan A' },
  { token: 'B', emoji: '🅱️', image: 'Letter-Titan B' },
  { token: 'P', emoji: '🚪', image: 'portal frame' },
  { token: 'Q', emoji: '👑', image: 'guard of honour' },
  { token: 'U', emoji: '⬆️', image: 'upright frame' },
  { token: 'V', emoji: '⬇️', image: 'velvet turntable' },
  { token: 'x', emoji: '🧭', image: 'the Explorer' },
  { token: 'v', emoji: '🏹', image: 'arrow-creature' },
  { token: 'u', emoji: '🏹', image: 'arrow-creature' },
  { token: 'w', emoji: '🏹', image: 'arrow-creature' },
  { token: 'b', emoji: '🛒', image: 'the Bearer' },
  { token: 'T', emoji: '⚙️', image: 'gear-machine' },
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
    id: 'linear-combination',
    formula: 'c₁v₁ + c₂v₂ + … + cₖvₖ',
    name: 'Linear combination',
    meaning: 'Any weighted sum of vectors is a new vector: scale each arrow by its weight, then chain them head-to-tail.',
    cast: '⚖️ ballast bags + 🏹 arrows',
    action: 'Ballast bags weigh the arrows down; the arrows chain head-to-tail into one new path.',
    emotion: 'Weighted confidence',
    scene:
      'You enter at the Grand Entrance where ballast bags (c₁…cₖ) sit on a row of arrows (v₁…vₖ): each bag scales its arrow, the arrows chain head-to-tail, and the path they trace is one new vector — c₁v₁ + c₂v₂ + … + cₖvₖ',
    hook: 'Weights first, arrows second — the bags decide how far each arrow marches.',
  },
  2: {
    id: 'ax-column-combination',
    formula: 'Ax = x₁a₁ + … + xₙaₙ',
    name: 'Ax mixes the columns',
    meaning: 'Multiplying A by x is just a weighted mix of A\'s columns, with x\'s entries as the weights.',
    cast: '🅰️ columns + 🧭 Explorer x',
    action: "The Explorer's coordinates tip into A's marching columns as ballast.",
    emotion: 'Marching order',
    scene:
      "You cross from the Grand Entrance to the Column Parade where the Explorer x tips its coordinates into the Letter-Titan A's marching columns: each column takes its weight and the parade steps off as one load — Ax = x₁a₁ + … + xₙaₙ",
    hook: 'Columns march; x only chooses the weights.',
  },
  3: {
    id: 'solvability',
    formula: 'Ax = b ⟺ b ∈ Col(A)',
    name: 'Solvability test',
    meaning: 'A system has a solution exactly when the load b stands on the parade ground built from A\'s columns.',
    cast: '🛒 Bearer b + 🚩 parade ground',
    action: 'The Bearer marches to the gate and may only step onto ground its own mix can reach.',
    emotion: 'Gate-held breath',
    scene:
      'You step from the Column Parade to the Solvability Gate where the Bearer b tries to enter the parade ground: it is admitted only if some mix of columns reaches it — Ax = b ⟺ b ∈ Col(A)',
    hook: 'No parade, no solution — b must belong to the columns.',
  },
  4: {
    id: 'consistency',
    formula: 'rank(A) = rank([A|b])',
    name: 'Consistency test',
    meaning: 'Augmenting with b adds no new pivot exactly when b was reachable — the lighthouse stays the same height.',
    cast: '🗼 rank lighthouse + 🛒 [A|b] board',
    action: 'The augmented board is lit floor by floor; a new pivot in b\'s column would break the tie.',
    emotion: 'Held-tie relief',
    scene:
      "You leave the Solvability Gate for the Consistency Desk where the augmented board [A|b] is lit: if b's column earns no extra pivot, both lighthouses stand equal — rank(A) = rank([A|b])",
    hook: 'A new pivot in the b column is a contradiction — the system has no solution.',
  },
  5: {
    id: 'row-equivalence',
    formula: 'A ↝ B ⟺ B = EA',
    name: 'Row ops are matrices',
    meaning: 'Every row operation is exactly left-multiplication by an elementary matrix E — your hand is a matrix.',
    cast: '⚙️ lever-pull E + 🅰️ board',
    action: 'Each lever-pull stamps itself into a small matrix that walks in from the left.',
    emotion: 'Mechanical certainty',
    scene:
      'You step from the Consistency Desk onto the Row-Op Bridge where every lever-pull E stamps itself into a matrix and marches in on the left: whatever your hands do, E does — A ↝ B ⟺ B = EA',
    hook: 'Row operations live on the left side — that is where E shakes hands with A.',
  },
  6: {
    id: 'rref-unique',
    formula: 'RREF(A) is unique',
    name: 'RREF is unique',
    meaning: 'Every matrix has exactly one reduced row-echelon form, no matter which path of row ops you take.',
    cast: '✨ RREF mirror + 🛤️ many paths',
    action: 'Two different reduction paths polish the same board and meet at one identical reflection.',
    emotion: 'Path-independent calm',
    scene:
      'You leave the Row-Op Bridge into the RREF Mirror where two different reduction routes polish the same board and arrive at one identical reflection: RREF(A) is unique',
    hook: 'Many paths, one mirror image — the destination never depends on your route.',
  },
  7: {
    id: 'solution-set',
    formula: 'x = p + c₁v₁ + … + cₖvₖ',
    name: 'Solution set',
    meaning: 'Every solution is one particular solution plus any drift through the free null-space directions.',
    cast: '⛵ particular boat p + 🌊 free currents',
    action: 'The particular boat pushes off while free currents carry it anywhere on the water.',
    emotion: 'Drifting freedom',
    scene:
      'You turn from the RREF Mirror into the Parametric Canal where a particular boat p pushes off and free currents v₁…vₖ carry it anywhere on the water: every solution rides the same way — x = p + c₁v₁ + … + cₖvₖ',
    hook: 'p finds the water; the free weights choose the drift.',
  },
  8: {
    id: 'rank',
    formula: 'rank(A) = #pivots = dim Col(A)',
    name: 'Rank counts pivots',
    meaning: "The lighthouse's lit floors equal the pivot count, and that number is the depth of the column parade ground.",
    cast: '🗼 lighthouse + 📊 dim ruler',
    action: 'Each pivot lights one floor; the ruler measures the parade ground beneath.',
    emotion: 'Lit-floor pride',
    scene:
      'You leave the Parametric Canal and climb to the Pivot Tribune to count the lit floors of the rank-lighthouse: every pivot is one floor, and the ruler below reads the same number — rank(A) = #pivots = dim Col(A)',
    hook: 'Count the pivots — that number is the dimension you get for free.',
  },
  9: {
    id: 'rank-nullity',
    formula: 'rank(A) + nullity(A) = n',
    name: 'Rank–nullity',
    meaning: 'Lit floors plus sinkhole depth always fill the whole building — pivots and free variables split the n columns.',
    cast: '🗼 lit floors + 🛢️ cistern depth + 🏢 n-storey block',
    action: 'The scale weighs lighthouse and cistern together — they always balance the whole block.',
    emotion: 'Perfectly divided',
    scene:
      'You step from the Pivot Tribune to the Scale of Nullity where the lit floors and the cistern depth are weighed together: they always fill every storey of the block — rank(A) + nullity(A) = n',
    hook: 'Pivots plus holes equals columns — the scale never leaves a gap.',
  },
  10: {
    id: 'trivial-solution',
    formula: 'Ax = 0 ⇒ x = 0 always solves it',
    name: 'The trivial solution',
    meaning: 'The homogeneous system always has at least the zero solution — the Trivial Well never runs dry.',
    cast: '🕳️ zero bucket + ⚖️ equals-gate',
    action: 'The zero bucket drops into the well and always comes back up, full of nothing.',
    emotion: 'Safe-bottom certainty',
    scene:
      'You descend from the Scale of Nullity to the Trivial Well and drop the zero bucket: it always comes back up — Ax = 0 ⇒ x = 0 always solves it',
    hook: 'The boring solution is guaranteed; the real question is whether others exist.',
  },
  11: {
    id: 'entrywise-ops',
    formula: '(cA + dB)ᵢⱼ = caᵢⱼ + dbᵢⱼ',
    name: 'Add & scale entrywise',
    meaning: 'Matrices add and scale exactly like grids of numbers — cell by cell, pocket by pocket.',
    cast: '🔲 grid-plates + 🥞 doses of c and d',
    action: 'Two grid-plates are stamped pocket by pocket, each receiving its own dose.',
    emotion: 'Pocket-sized order',
    scene:
      'From the Trivial Well a service corridor leads into the Entry Foundry where two grid-plates are stamped cell by cell: every pocket takes its own dose of c and d — (cA + dB)ᵢⱼ = caᵢⱼ + dbᵢⱼ',
    hook: 'A grid of numbers obeys number rules — in every pocket at once.',
  },
  12: {
    id: 'matrix-product',
    formula: '(AB)ᵢⱼ = Σₖ aᵢₖbₖⱼ',
    name: 'Matrix multiplication',
    meaning: "Entry (i,j) of AB weaves A's i-th row against B's j-th column: multiply matching pairs, then stack them.",
    cast: '🌀 row shuttle + 🌀 column shuttle',
    action: "A's row slides across B's column like a shuttle, counting matching pairs into one stack.",
    emotion: 'Loom rhythm',
    scene:
      "Through the Entry Foundry's smoke into the Row-Column Loom where A's row and B's column slide across each other like shuttles, multiplying matching pairs into one stack — (AB)ᵢⱼ = Σₖ aᵢₖbₖⱼ",
    hook: 'Row across, column down — multiply the pairs, then stack the total.',
  },
  13: {
    id: 'assoc-vector',
    formula: 'A(Bx) = (AB)x',
    name: 'Belts associate',
    meaning: 'Running B then A is the same machine as the combined product AB — grouping is free, order is not.',
    cast: '🛗 B belt + 🔥 A belt',
    action: 'The Explorer rides belt B straight into belt A, and the two belts weld into one.',
    emotion: 'Welded certainty',
    scene:
      'You step from the Row-Column Loom onto the Composition Belt where the Explorer x rides B\'s belt straight into A\'s belt and the two belts weld into one — A(Bx) = (AB)x',
    hook: 'Belts may regroup; they never reverse.',
  },
  14: {
    id: 'product-laws',
    formula: '(AB)C = A(BC), A(B+C) = AB + AC',
    name: 'Product laws',
    meaning: 'Matrix multiplication associates freely and distributes over sums — the tablet records both laws.',
    cast: '🏛️ law tablet + ⚒️ chisels',
    action: 'Forge-chisels carve the two laws into stone that never cracks.',
    emotion: 'Carved-in-stone trust',
    scene:
      "You pass from the Composition Belt to the Law Tablet where the forge-chisels carve the laws that never bend: (AB)C = A(BC), A(B+C) = AB + AC",
    hook: 'Regroup freely and distribute over sums — but only over sums.',
  },
  15: {
    id: 'noncommutative',
    formula: 'AB ≠ BA',
    name: 'Order matters',
    meaning: 'Two machines in different orders usually build different things — matrices do not commute.',
    cast: '🅰️ titan A + 🅱️ titan B + ⚒️ swap anvil',
    action: 'The titans trade places on the anvil and the stamp changes under the hammer.',
    emotion: 'Smug asymmetry',
    scene:
      "You pass from the Law Tablet to the Swap Anvil where two titans trade places and the anvil's stamp changes: hammering A then B leaves a different mark than B then A — AB ≠ BA",
    hook: 'Never swap the titans casually — the stamp changes.',
  },
  16: {
    id: 'transpose-product',
    formula: '(AB)ᵀ = BᵀAᵀ',
    name: 'Transpose reverses products',
    meaning: 'Turn a product inside out through the mirror and the factors march back in opposite order.',
    cast: '🪟 diagonal mirror + 🔤 AB',
    action: 'The product rides the turntable through the mirror and comes out partners re-ordered, tail first.',
    emotion: 'Gloves-off reversal',
    scene:
      'Crossing from the Swap Anvil to the Mirror Turntable, the product AB rides through the diagonal mirror and comes out with its partners re-ordered, tail first — (AB)ᵀ = BᵀAᵀ',
    hook: 'The mirror flips order too — put your gloves on in reverse.',
  },
  17: {
    id: 'transpose',
    formula: '(Aᵀ)ᵢⱼ = aⱼᵢ',
    name: 'Transpose',
    meaning: 'The transpose reflects every entry across the diagonal — rows become columns, columns become rows.',
    cast: '🪟 diagonal mirror + 🔢 walkers',
    action: 'Every walker crosses to its mirror slot, row i swapping with column j.',
    emotion: 'Reflective calm',
    scene:
      'You leave the Mirror Turntable before the great Diagonal Mirror where every entry walks to its mirror slot across the line — (Aᵀ)ᵢⱼ = aⱼᵢ',
    hook: 'Row i, column j swap places; the diagonal is the mirror line itself.',
  },
  18: {
    id: 'outer-product',
    formula: '(uvᵀ)ᵢⱼ = uᵢvⱼ',
    name: 'Outer product',
    meaning: 'Two arrows spread into a full grid of every u-entry against every v-entry — a rank-one wall.',
    cast: '🏹 arrow u + 🏹 arrow v + 🧱 spray wall',
    action: 'The two arrows spray their entries across each other until one repeating texture covers the wall.',
    emotion: 'Thin-sheet triumph',
    scene:
      'You step from the Diagonal Mirror into the Rank-One Spray where arrow u and arrow v spray their entries across each other until the whole wall is one repeating texture — (uvᵀ)ᵢⱼ = uᵢvⱼ',
    hook: 'Two arrows make a wall, but the wall is only one layer thick (rank 1).',
  },
  19: {
    id: 'matrix-powers',
    formula: 'AᵐAⁿ = Aᵐ⁺ⁿ',
    name: 'Matrix powers',
    meaning: 'Stacking the same machine multiplies its exponents exactly like ordinary numbers.',
    cast: '🛗 power elevator + 🔢 floor counter',
    action: 'Floors of the same machine stack and the counter adds them up.',
    emotion: 'Rising-counter satisfaction',
    scene:
      'You climb from the Rank-One Spray to the Power Elevator where floors of the same machine stack and the floor counter adds them — AᵐAⁿ = Aᵐ⁺ⁿ',
    hook: 'Same machine only — mixing AᵐBᵐ is a different story entirely.',
  },
  20: {
    id: 'trace-cyclic',
    formula: 'tr(AB) = tr(BA)',
    name: 'Trace is cyclic',
    meaning: 'The diagonal sum survives a spin around the product loop — cycle the factors, keep the trace.',
    cast: '🔁 trace loop + 🔤 AB / BA',
    action: 'The diagonal sum runs the loop with AB and comes back unchanged with BA.',
    emotion: 'Closed-circuit calm',
    scene:
      'Riding down from the Power Elevator to the Trace Loop, the diagonal sum runs the circuit with AB and returns the same with BA — tr(AB) = tr(BA)',
    hook: 'The loop only cares about the cycle, not where you start running it.',
  },
  21: {
    id: 'inverse',
    formula: 'A⁻¹A = AA⁻¹ = I',
    name: 'Inverse definition',
    meaning: 'The Mirror Twin undoes A from either side, and both handshakes collapse into the blank monolith I.',
    cast: '🪞 Mirror Twin + 🅰️ titan + 🗿 monolith',
    action: 'The twin clasps A from both sides; both handshakes dissolve into the plain monolith.',
    emotion: 'Twin-handshake relief',
    scene:
      'You leave the Trace Loop and enter the Twin Gate where the Mirror Twin A⁻¹ clasps its original A from both sides — both handshakes collapse into the blank monolith: A⁻¹A = AA⁻¹ = I',
    hook: 'Both sides must shake — one-sided undoing is not an inverse.',
  },
  22: {
    id: 'solve-inverse',
    formula: 'Ax = b ⇒ x = A⁻¹b',
    name: 'Solve with the twin',
    meaning: 'If A can be undone, the unknown is just the Bearer pushed back through the mirror.',
    cast: '🪞 twin + 🛒 load b',
    action: 'The stuck cart is un-stuck by running its load backwards through the mirror.',
    emotion: 'Un-sticking relief',
    scene:
      "You step through the Twin Gate into the Undo Chamber where the stuck cart Ax = b is freed by pushing the load backwards through the mirror — Ax = b ⇒ x = A⁻¹b",
    hook: 'Un-stuck means: push b through A\'s twin.',
  },
  23: {
    id: 'inverse-product',
    formula: '(AB)⁻¹ = B⁻¹A⁻¹',
    name: 'Product inverse reverses',
    meaning: 'To undo a chain of machines, undo them in reverse order — last machine out first.',
    cast: '🪞 twins A⁻¹, B⁻¹ + 🔗 chain AB',
    action: "The twins shake hands back-to-front, peeling the chain from its tail.",
    emotion: 'Gloves-off rhythm',
    scene:
      "You step from the Undo Chamber to the Reversed Handshake where the twins of a chained machine shake hands back-to-front — (AB)⁻¹ = B⁻¹A⁻¹",
    hook: 'Reverse order, always — like taking off a pair of gloves.',
  },
  24: {
    id: 'inverse-transpose',
    formula: '(Aᵀ)⁻¹ = (A⁻¹)ᵀ',
    name: 'Transpose and inverse commute',
    meaning: 'Flipping and undoing are independent errands: the twin of the mirror-image is the mirror-image of the twin.',
    cast: '🪞 twin + 🪟 swing mirror',
    action: 'The twin steps through the swing-door twice — flipped then undone, undone then flipped — and both paths meet.',
    emotion: 'Two-paths-one-landing',
    scene:
      'You pass from the Reversed Handshake to the Swung Mirror where the twin A⁻¹ steps through the swing-door twice — flipped then undone, undone then flipped — and both paths land together: (Aᵀ)⁻¹ = (A⁻¹)ᵀ',
    hook: 'Two doors, same landing — the errands never interfere.',
  },
  25: {
    id: 'inverse-power',
    formula: '(Aᵏ)⁻¹ = (A⁻¹)ᵏ',
    name: 'Power inverse',
    meaning: 'The undo of a repeated machine is the twin repeated the same number of times.',
    cast: '🧱 k stacked copies + 🪞 twins',
    action: 'Each copy is undone by its own twin, copy for copy, all k of them.',
    emotion: 'Tidy repetition',
    scene:
      'You leave the Swung Mirror for the Repeated Undo racks where k stacked copies are undone one twin at a time, copy for copy — (Aᵏ)⁻¹ = (A⁻¹)ᵏ',
    hook: 'Same count, all twins — no extra tricks needed.',
  },
  26: {
    id: 'inverse-2x2',
    formula: 'A⁻¹ = 1/(ad−bc) · [[d, −b], [−c, a]]',
    name: 'The 2×2 twin',
    meaning: 'For a 2×2: swap the diagonal, negate the off-diagonal, divide by the determinant.',
    cast: '🪞 twin plate + ⚖️ ad−bc divider',
    action: 'The diagonal entries swap, the off-diagonals are chiselled negative, and the plate is divided.',
    emotion: 'Ritual precision',
    scene:
      'You step from the Repeated Undo racks into the Corner Niche where the 2×2 twin is stamped: diagonal entries swap places, off-diagonals are chiselled negative, and the whole plate is divided by ad−bc — A⁻¹ = 1/(ad−bc) · [[d, −b], [−c, a]]',
    hook: 'Swap, negate, divide — the whole 2×2 ritual in that order.',
  },
  27: {
    id: 'inverse-unique',
    formula: 'AA⁻¹ = I and AC = I ⇒ C = A⁻¹',
    name: 'The twin is unique',
    meaning: 'Anything that undoes A on one side must already be the inverse — there is only one twin.',
    cast: '🪞 twin + 🤷 stranger C',
    action: "A stranger C shakes A's hand once and dissolves — there was never a second twin.",
    emotion: 'Possessive certainty',
    scene:
      "You step from the Corner Niche into the Absorption Alcove where a stranger C shakes A's hand once and dissolves: there was never a second twin — AA⁻¹ = I and AC = I ⇒ C = A⁻¹",
    hook: 'One handshake proves the twin is unique.',
  },
  28: {
    id: 'invertible-trivial-kernel',
    formula: 'A invertible ⟺ Ax = 0 has only x = 0',
    name: 'Invertible ⟺ silent sinkhole',
    meaning: 'A has a twin exactly when nothing but the zero bucket ever falls into its sinkhole.',
    cast: '🪞 twin + 🛢️ empty sinkhole',
    action: 'The sinkhole is inspected: only the zero bucket rests at its bottom.',
    emotion: 'Empty-cellar quiet',
    scene:
      "You leave the Absorption Alcove and descend into the Silent Cellar where the sinkhole holds nothing but the zero bucket: nothing else ever falls — A invertible ⟺ Ax = 0 has only x = 0",
    hook: 'A crowded sinkhole means the mirror is cracked.',
  },
  29: {
    id: 'invertible-full-rank',
    formula: 'A invertible ⟺ rank(A) = n',
    name: 'Invertible ⟺ full rank',
    meaning: 'Undoable means every floor of the lighthouse is lit — n pivots, no dark gaps.',
    cast: '🪞 twin + 🗼 n lit floors',
    action: 'Every torch on the rampart is counted: n lit, none dark.',
    emotion: 'Full-height pride',
    scene:
      'You climb from the Silent Cellar to the Full Rampart and count every torch on the wall — n lit floors, no dark gaps: A invertible ⟺ rank(A) = n',
    hook: 'Full lighthouse height means the machine is fully undoable.',
  },
  30: {
    id: 'lu',
    formula: 'PA = LU',
    name: 'LU decomposition',
    meaning: 'Every matrix is an optional row-swap P, a down-ladder L, and an up-ramp U — elimination packaged.',
    cast: '🚪 swap door P + 🪜 ladder L + 📈 ramp U',
    action: 'An entire elimination run is packed into ladder and ramp, with the swap-matrix holding the door.',
    emotion: 'Packed-toolkit pride',
    scene:
      "Passing from the Full Rampart into the Ladder Bay, the forge packs a whole elimination run into two labelled parts — ladder L and ramp U — with the swap-matrix P holding the door: PA = LU",
    hook: 'Swap once, then down the ladder, then up the ramp.',
  },
  31: {
    id: 'leibniz',
    formula: 'det A = Σ sign(σ) ∏ aᵢ,σ(i)',
    name: 'Leibniz determinant',
    meaning: 'A grand tour over all permutations: pick one entry per row and column, multiply each route, add with signs.',
    cast: '🧺 permutation basket + ➕/− signs',
    action: 'Every row picks exactly one column in a dizzy tour, each route tagged + or −.',
    emotion: 'Dizzy-grandeur',
    scene:
      'You leave the Ladder Bay and push through the Permutation Warp where every row picks exactly one column in a dizzy grand tour, each route tagged plus or minus — det A = Σ sign(σ) ∏ aᵢ,σ(i)',
    hook: 'One entry per row and column — the sign counts the route\'s crossings.',
  },
  32: {
    id: 'cofactor',
    formula: 'det A = Σⱼ (−1)ⁱ⁺ʲ aᵢⱼ det(Mᵢⱼ)',
    name: 'Cofactor expansion',
    meaning: 'Peel the cage along one row: each entry drags its smaller cage (the minor) under a checkerboard sign.',
    cast: '✂️ peeling row + 🗜️ minor cages',
    action: 'The cage is peeled along one row; each entry carries its little cage and a checkerboard flag.',
    emotion: 'Peeling focus',
    scene:
      'You slide from the Permutation Warp onto the Cofactor Shuttle, peeling the cage along one row — every entry carries its minor cage Mᵢⱼ and a checkerboard flag: det A = Σⱼ (−1)ⁱ⁺ʲ aᵢⱼ det(Mᵢⱼ)',
    hook: 'Checkerboard flags alternate + − + − as you march along the row.',
  },
  33: {
    id: 'triangle-det',
    formula: 'det(triangular) = product of diagonal entries',
    name: 'Triangular determinant',
    meaning: 'Triangular cages stretch by nothing but their diagonal — multiply the diagonal and you are done.',
    cast: '📐 triangular ramp + 🔢 diagonal',
    action: 'The ramp-cage collapses onto its diagonal and the stretch reads straight off the wall.',
    emotion: 'Shortcut glee',
    scene:
      'You step from the Cofactor Shuttle to the Rampart Product where a triangular cage collapses onto its diagonal and the stretch reads straight off — det(triangular) = product of diagonal entries',
    hook: 'For triangular cages, only the diagonal matters.',
  },
  34: {
    id: 'det-row-swap',
    formula: 'swap rows ⇒ det → −det',
    name: 'Swaps flip the sign',
    meaning: 'Swapping two rows mirrors the cage: orientation flips, magnitude unchanged.',
    cast: '🌀 swap spindle + ➖ sign flag',
    action: 'Two rows leapfrog and the cage groans as its stretch flips sign.',
    emotion: 'Mirror-groan',
    scene:
      'You leave the Rampart Product at the Swap Spindle where two rows leapfrog each other and the cage\'s stretch flips sign — swap rows ⇒ det → −det',
    hook: 'Every swap is a sign flip; two swaps put you back where you started.',
  },
  35: {
    id: 'det-scale',
    formula: 'det(kA) = kⁿ · det(A)',
    name: 'Scaling by k',
    meaning: 'Stretching every entry by k stretches the whole cage by k once per dimension.',
    cast: '🔨 k-beams + 🗜️ n-dimensional cage',
    action: "K-times beams push every entry outward and the cage's stretch multiplies by k once per row.",
    emotion: 'Dimensional exasperation',
    scene:
      "Passing from the Swap Spindle into the Scaling Beams, k-times beams push every entry outward — and the cage's stretch multiplies by k once for each of the n rows: det(kA) = kⁿ · det(A)",
    hook: 'k enters n times — it is an n-dimensional cage, not an ordinary number.',
  },
  36: {
    id: 'det-product',
    formula: 'det(AB) = det(A) · det(B)',
    name: 'Determinant of a product',
    meaning: 'Two cages in sequence stretch by the product of their stretches — cages never add their stretch.',
    cast: '🗜️ cages A, B + 🧶 loom',
    action: 'The cages are woven into one and the loom stretches them together — stretches multiply.',
    emotion: 'Woven-stretch awe',
    scene:
      'You step from the Scaling Beams to the Twin-Cage Gate where cages A and B are woven into one and the loom stretches them together: stretches multiply — det(AB) = det(A) · det(B)',
    hook: 'Cages multiply their stretch — they never add it.',
  },
  37: {
    id: 'det-transpose',
    formula: 'det(Aᵀ) = det(A)',
    name: 'Transpose keeps the stretch',
    meaning: 'Turning the cage over through the mirror does not change how much it stretches.',
    cast: '🪟 mirror + 🗜️ cage',
    action: 'The cage rotates through the diagonal mirror — same volume, same stretch.',
    emotion: 'Turned-over calm',
    scene:
      'Crossing from the Twin-Cage Gate into the Turned Loom, the cage rotates through the diagonal mirror — same volume, same stretch: det(Aᵀ) = det(A)',
    hook: 'Turning the cage over never changes its stretch.',
  },
  38: {
    id: 'det-inverse',
    formula: 'det(A⁻¹) = 1/det(A)',
    name: 'Inverse divides the stretch',
    meaning: 'The twin runs the cage backwards, so its stretch is the reciprocal — which is why the twin needs a nonzero stretch.',
    cast: '🪞 twin + 🗜️ reciprocal stretch',
    action: 'The mirror twin rewinds the cage and the stretch gauge swings to its reciprocal.',
    emotion: 'Rewind-swing',
    scene:
      'You leave the Turned Loom for the Inverted Stretch where the Mirror Twin runs the cage backwards and the gauge swings to the reciprocal — det(A⁻¹) = 1/det(A)',
    hook: 'Undo divides the stretch — det ≠ 0 is exactly the price of a twin.',
  },
  39: {
    id: 'det-zero',
    formula: 'det(A) = 0 ⟺ A not invertible',
    name: 'Zero stretch, no twin',
    meaning: 'A zero determinant means the cage is squashed flat — a whole dimension crushed, and no twin can unsquash it.',
    cast: '🗜️ flat cage + 🚧 no-twin gate',
    action: 'The cage is pressed flat until a whole dimension vanishes.',
    emotion: 'Flat-dread',
    scene:
      'Stepping from the Inverted Stretch to the Flattened Sheet, the cage is squashed flat — a whole dimension crushed to zero, nothing can unsquash it: det(A) = 0 ⟺ A not invertible',
    hook: 'Zero stretch equals flat equals no mirror twin.',
  },
  40: {
    id: 'adjugate',
    formula: 'A · adj(A) = det(A) · I',
    name: 'Adjugate companion',
    meaning: 'The cofactor table stitched into a companion matrix always shakes A\'s hand to det(A) times the monolith.',
    cast: '📎 companion tab + 🅰️ A + 🗿 det·I',
    action: 'The companion shakes A\'s hand and out comes the blank monolith scaled by the stretch.',
    emotion: 'Companion-handshake warmth',
    scene:
      "You pass from the Flattened Sheet to the Adjugate Tab where the cofactor table is stitched into a companion and shakes A's hand — the result is the blank monolith scaled by the stretch: A · adj(A) = det(A) · I",
    hook: 'Divide the handshake by det and you have built the twin: A⁻¹ = adj(A)/det(A).',
  },
  41: {
    id: 'subspace-test',
    formula: '0 ∈ W, u+v ∈ W, cu ∈ W',
    name: 'Subspace three-door test',
    meaning: 'A subset is a subspace exactly when it holds zero and stays closed under adding and scaling.',
    cast: '🚪 three doors + 🧍 zero mat',
    action: 'A candidate room must pass all three doors: zero welcome mat, add-in, scale-in.',
    emotion: 'Checkpoint patience',
    scene:
      'You leave the Adjugate Tab through a green door into the Three-Door Test, where a candidate room must survive all three doors — zero welcome mat, addition stays inside, scaling stays inside: 0 ∈ W, u+v ∈ W, cu ∈ W',
    hook: 'Three doors: zero, add, scale — miss one and the room is out.',
  },
  42: {
    id: 'span',
    formula: 'span{v₁..vₖ} = {c₁v₁ + … + cₖvₖ}',
    name: 'Span',
    meaning: 'The span is the whole canopy of everything you can reach by weighting and adding the given arrows.',
    cast: '⛺ tent poles + ⚖️ weights',
    action: 'K arrows are staked and the canopy of every weighted combination billows over them.',
    emotion: 'Canopy-billow wonder',
    scene:
      'You step from the Three-Door Test to the Tent Poles where k arrows are staked and the canopy of every weighted combination billows over them — span{v₁..vₖ} = {c₁v₁ + … + cₖvₖ}',
    hook: 'The poles hold the fabric; the weights shape every reachable point.',
  },
  43: {
    id: 'independence',
    formula: 'c₁v₁ + … + cₖvₖ = 0 ⇒ all cᵢ = 0',
    name: 'Linear independence',
    meaning: 'Vectors are independent only when the only way back to the origin is to slacken every rope to zero.',
    cast: '🪢 taut ropes + 🕳️ origin stake',
    action: 'The tangle can only be pulled back to the origin if every rope is slackened to nothing.',
    emotion: 'Taut-rope tension',
    scene:
      'You leave the Tent Poles at the Tether Test where the only way to pull the whole tangle back to the origin stake is to slacken every rope: c₁v₁ + … + cₖvₖ = 0 ⇒ all cᵢ = 0',
    hook: 'No free ride back to zero — that is independence.',
  },
  44: {
    id: 'basis',
    formula: 'B = independent + spanning',
    name: 'Basis',
    meaning: 'A basis is a taut rope-set that also holds the whole floor: independent and spanning at once.',
    cast: '🧱 cornerstones + 🪢 taut ropes',
    action: 'The masons lay the two qualifying stones side by side — taut ropes that also hold the floor.',
    emotion: 'Foundation-solid calm',
    scene:
      'Passing from the Tether Test to the Cornerstones, the masons lay the two qualifying stones side by side — taut ropes that also hold the whole floor: B = independent + spanning',
    hook: 'Taut plus covering equals cornerstones — you need both stones.',
  },
  45: {
    id: 'dimension',
    formula: 'dim V = # vectors in any basis',
    name: 'Dimension',
    meaning: 'Every basis of a space has the same length — that unchanging count is the dimension.',
    cast: '📏 height ruler + 🧱 every stone-row',
    action: 'Every valid stone-row of the room is measured and all rulers agree.',
    emotion: 'Ruler-agreement trust',
    scene:
      'You step from the Cornerstones to the Height Rule where every valid stone-row of the room is measured — all rulers agree: dim V = # vectors in any basis',
    hook: 'Any basis works; the count never changes.',
  },
  46: {
    id: 'coordinates',
    formula: '[x]B = (c₁,…,cₙ) with x = c₁b₁ + … + cₙbₙ',
    name: 'Coordinates',
    meaning: 'Relative to a basis, a vector is just its list of weights — the receipt that rebuilds it from the cornerstones.',
    cast: '🧭 Explorer x + 📒 weight ledger',
    action: 'The Explorer trades street clothes for the weights that rebuild it from the stones.',
    emotion: 'Receipt-in-hand clarity',
    scene:
      'Leaving the Height Rule you reach the Weight Ledger where the Explorer x trades its street clothes for the weights that rebuild it from the cornerstones: [x]B = (c₁,…,cₙ) with x = c₁b₁ + … + cₙbₙ',
    hook: 'A vector is its receipt: the weights that buy it back from the basis.',
  },
  47: {
    id: 'change-of-basis',
    formula: 'x = P_B [x]B',
    name: 'Change of basis',
    meaning: 'The basis matrix P_B is the portal that converts basis-weights into street coordinates.',
    cast: '🚪 portal P_B + 📒 weight list',
    action: 'The weight-list steps through the portal and comes out wearing street coordinates.',
    emotion: 'Doorway-threshold spark',
    scene:
      'You walk from the Weight Ledger into the Portal Frame where the weight-list steps through and comes out as street coordinates — x = P_B [x]B',
    hook: 'Weights in, street vector out — P_B is the doorway.',
  },
  48: {
    id: 'n-vector-equivalence',
    formula: 'n vectors in Rⁿ: spanning ⟺ independent ⟺ basis',
    name: 'The twin-gate theorem',
    meaning: 'For n vectors in n-dimensional space, holding any one of the three properties forces the other two.',
    cast: '🚪 twin gates + 📐 Rⁿ room',
    action: 'The two gates that looked different turn out to be the same gate — pass one, pass all.',
    emotion: 'Gate-collapse surprise',
    scene:
      'Stepping from the Portal Frame to the Twin-Gate Theorem, the two gates that looked different turn out to be one gate: pass one and you have passed all — n vectors in Rⁿ: spanning ⟺ independent ⟺ basis',
    hook: 'In Rⁿ one property buys all three — you only ever check one.',
  },
  49: {
    id: 'nullity',
    formula: 'nullity(A) = dim Null(A)',
    name: 'Nullity',
    meaning: 'The nullity counts how many free directions fall into the sinkhole — the cistern\'s depth in dimensions.',
    cast: '🛢️ cistern + 📏 rope measure',
    action: 'A rope is lowered into the sinkhole and its free depths are measured in directions.',
    emotion: 'Depth-plummet focus',
    scene:
      "You leave the Twin-Gate Theorem and lower a rope into the Cistern Depth, measuring how far the sinkhole runs: nullity(A) = dim Null(A)",
    hook: 'Count the free variables — that is the cistern\'s depth.',
  },
  50: {
    id: 'row-rank',
    formula: 'row rank = column rank',
    name: 'Row rank equals column rank',
    meaning: 'The rows and the columns of the same matrix always produce the same rank — two lighthouses, one height.',
    cast: '🗼 row lighthouse + 🗼 column lighthouse',
    action: 'Both lighthouses are measured side by side and match to the last lit floor.',
    emotion: 'Twin-tower awe',
    scene:
      'Descending from the Cistern Depth you arrive at Equal Heights where the row-lighthouse and the column-lighthouse are measured side by side — identical to the last floor: row rank = column rank',
    hook: 'The palace\'s quiet miracle: rows and columns always tie.',
  },
  51: {
    id: 'eigen',
    formula: 'Av = λv, v ≠ 0',
    name: 'Eigenvalue equation',
    meaning: 'An eigenvector is a direction the titan only stretches, never turns; λ is the stretch amount.',
    cast: '🅰️ titan A + 🏹 favourite arrow + 🦎 λ',
    action: "A spins its best-loved arrow and it returns on its own line, λ times taller.",
    emotion: 'Favourite-direction delight',
    scene:
      'You step from Equal Heights into the Favourite Arrow hall where the Letter-Titan A spins its best-loved arrow — it comes out on its own line, λ times taller: Av = λv, v ≠ 0',
    hook: 'A never turns its favourite arrow — it only scales it.',
  },
  52: {
    id: 'characteristic',
    formula: 'det(A − λI) = 0',
    name: 'Characteristic equation',
    meaning: 'λ is an eigenvalue exactly when shifting A by λ and squeezing kills its stretch — the cage flattens.',
    cast: '🗜️ cage A − λI + 📉 dead stretch',
    action: 'A minus λ-times-the-monolith is squeezed until its stretch dies to zero.',
    emotion: 'Flatten-to-find thrill',
    scene:
      "You leave the Favourite Arrow at the Polynomial Door where A minus λ-times-the-monolith is squeezed flat until its cage stretch dies: det(A − λI) = 0",
    hook: 'Hunt eigenvalues by flattening the shifted cage.',
  },
  53: {
    id: 'eigenspace',
    formula: 'Eλ = Null(A − λI)',
    name: 'Eigenspace',
    meaning: "Every eigenvector for λ, plus zero, falls down the same shaft: the null space of A − λI.",
    cast: '🛢️ well + 🏹 arrows for λ',
    action: 'All arrows that λ favours slide down one shared shaft into the well.',
    emotion: 'Shared-shaft belonging',
    scene:
      'Passing from the Polynomial Door you peer into the Eigenspace Well — every arrow that λ favours falls down the same shaft: Eλ = Null(A − λI)',
    hook: 'Each eigenvalue owns its own well of directions.',
  },
  54: {
    id: 'triangular-eigen',
    formula: "triangular: λ's are the diagonal entries",
    name: 'Triangular eigenvalues',
    meaning: 'For a triangular cage the eigenvalues sit printed on the diagonal — no squeezing required.',
    cast: '📐 triangular wall + 🦎 dials on diagonal',
    action: "The cage's dials are read straight off the wall where they hang.",
    emotion: 'Printed-answer relief',
    scene:
      "You climb from the Eigenspace Well to the Diagonal Rampart where the triangular cage's dials sit right on the wall — read them off: triangular: λ's are the diagonal entries",
    hook: 'Triangular cages print their eigenvalues on the wall.',
  },
  55: {
    id: 'det-eigen-product',
    formula: 'det(A) = λ₁λ₂…λₙ',
    name: 'Determinant is the λ product',
    meaning: "The cage's stretch is audited against the λ receipts — they always multiply to the same total.",
    cast: '🗜️ stretch cage + 🦎 λ receipts',
    action: 'The λ receipts are run through the audit machine and multiply to the stretch.',
    emotion: 'Audit-balanced trust',
    scene:
      "You step from the Diagonal Rampart to the Volume Ledger where the cage's stretch is audited — the λ receipts multiply to the same total: det(A) = λ₁λ₂…λₙ",
    hook: 'Volume equals the product of the stretches.',
  },
  56: {
    id: 'trace-eigen-sum',
    formula: 'tr(A) = λ₁ + … + λₙ',
    name: 'Trace is the λ sum',
    meaning: 'The diagonal sum is double-entry booked against the λ column — the two books always balance.',
    cast: '🔁 trace loop + 📒 λ ledger',
    action: 'The diagonal sum and the λ column are entered as twin ledgers and balance.',
    emotion: 'Books-balance calm',
    scene:
      "You leave the Volume Ledger and enter the Trace Ledger where the diagonal sum is double-entry booked against the λ column: tr(A) = λ₁ + … + λₙ",
    hook: 'Diagonal sum equals λ sum — two books, one balance.',
  },
  57: {
    id: 'diagonalization',
    formula: 'A = PDP⁻¹',
    name: 'Diagonalization',
    meaning: 'With n independent eigenvectors, the titan explodes into portal frame, dial board and undo-portal.',
    cast: '🚪 portal P + 🎛️ dial D + 🪞 undo P⁻¹',
    action: 'The titan explodes on the assembly table into its three labelled parts.',
    emotion: 'Assembly-floor awe',
    scene:
      "You pass from the Trace Ledger into the Dial Corridor where the titan A explodes into the Portal frame P, the Dial board D of λ's, and the undo-portal P⁻¹: A = PDP⁻¹",
    hook: 'Step in through P, read the dials, step back through P⁻¹.',
  },
  58: {
    id: 'diagonal-powers',
    formula: 'Aᵏ = PDᵏP⁻¹',
    name: 'Powers via dials',
    meaning: "Diagonalization turns a brutal k-fold product into k easy raises of the diagonal dials.",
    cast: '🎛️ dials + 🛗 power chute',
    action: 'Powering the titan means powering only the dials — they rise like lift floors.',
    emotion: 'Shortcut-elation',
    scene:
      'You slide from the Dial Corridor down the Power Chute where powering the titan means powering only the dials — diagonal entries rise like lift floors: Aᵏ = PDᵏP⁻¹',
    hook: 'Never multiply k times — just raise the dials.',
  },
  59: {
    id: 'inverse-eigen',
    formula: '(A⁻¹)v = λ⁻¹v',
    name: 'Inverse stretches reciprocally',
    meaning: 'Eigenvectors survive inversion unchanged; their eigenvalues flip to reciprocals.',
    cast: '🪞 twin + 🏹 same arrow + 🦎 1/λ',
    action: 'The twin meets the favourite arrow and the stretch gauge swings to its reciprocal.',
    emotion: 'Same-arrow comfort',
    scene:
      'You step from the Power Chute to the Reciprocal Twin where the mirror twin meets the favourite arrow — the stretch flips to its reciprocal: (A⁻¹)v = λ⁻¹v',
    hook: 'Same arrow, upside-down stretch.',
  },
  60: {
    id: 'cayley-hamilton',
    formula: 'p_A(A) = 0',
    name: 'Cayley–Hamilton',
    meaning: 'Every matrix satisfies its own characteristic polynomial — plug the machine into its own horoscope and it vanishes.',
    cast: '📜 charter p_A + 🅰️ drinking A',
    action: 'The matrix drinks its own charter and collapses into the sinkhole.',
    emotion: 'Self-fulfilling-awe',
    scene:
      "You leave the Reciprocal Twin at the Charter Plaque where the matrix drinks its own characteristic polynomial and vanishes into the sinkhole: p_A(A) = 0",
    hook: 'The matrix believes its own horoscope — plug A into p and get zero.',
  },
  61: {
    id: 'dot-product',
    formula: 'u·v = u₁v₁ + … + uₙvₙ',
    name: 'Dot product',
    meaning: 'Multiply matching components, then pour all the products into one basin.',
    cast: '⛲ fountain + 🏹🏹 component pairs',
    action: "Two arrows lay components side by side, multiply each pair, and toss the products into the basin.",
    emotion: 'Pair-and-pour rhythm',
    scene:
      "You step from the Charter Plaque into the Dot Fountain where two arrows lay their components side by side, multiply each pair and pour the products into the basin: u·v = u₁v₁ + … + uₙvₙ",
    hook: 'Pair up, multiply, pour together.',
  },
  62: {
    id: 'dot-as-product',
    formula: 'u·v = uᵀv',
    name: 'Dot as a 1×1 product',
    meaning: 'Written as a product, the dot is one row meeting one column — the handshake that returns the same number.',
    cast: '🪟 u turns row + 🅱️ v turns column',
    action: 'u turns sideways, v stands tall, and one shuttle pass computes the number you already knew.',
    emotion: 'Handshake-click',
    scene:
      'You leave the Dot Fountain at the Row-Column Handshake where u turns sideways, v stands tall, and one shuttle pass returns the same number: u·v = uᵀv',
    hook: 'A row meets a column; the product is the number you already knew.',
  },
  63: {
    id: 'norm',
    formula: '‖v‖ = √(v·v)',
    name: 'Norm (length)',
    meaning: 'Length is the square root of a vector dotted with itself — measure it against its own shadow.',
    cast: '📏 calipers + ⚡ self-weld + 🕳️ root cave',
    action: 'The calipers close on v, take its self-dot, then dig down to the root.',
    emotion: 'Root-dig resolve',
    scene:
      'Passing from the Row-Column Handshake to the Caliper Post, the calipers close on arrow v: take its self-dot, then dig to the root — ‖v‖ = √(v·v)',
    hook: 'Self-dot first, root second — that is the ruler.',
  },
  64: {
    id: 'cauchy-schwarz',
    formula: '|u·v| ≤ ‖u‖‖v‖',
    name: 'Cauchy–Schwarz',
    meaning: 'The dot product paces toward the corner but can never touch the ceiling of both lengths multiplied.',
    cast: '🚧 ceiling bar + ⚡ wandering dot',
    action: 'The dot product rises toward the slant ceiling and stops dead at the bar.',
    emotion: 'Ceiling-struck hush',
    scene:
      'You step from the Caliper Post under the Slant Ceiling where the dot product paces toward the corner and can never touch the roof: |u·v| ≤ ‖u‖‖v‖',
    hook: 'Alignment can only subtract — the ceiling is both lengths multiplied.',
  },
  65: {
    id: 'angle',
    formula: 'cosθ = (u·v)/(‖u‖‖v‖)',
    name: 'Angle formula',
    meaning: 'The protractor reads the angle straight from the gap the ceiling allows: dot divided by lengths.',
    cast: '🎯 protractor θ + ⚡ dot + 📏 lengths',
    action: 'The arch protractor divides the ceiling gap and swings to the exact angle.',
    emotion: 'Swing-to-true',
    scene:
      "You leave the Slant Ceiling beneath the Angle Arch where the arch's protractor reads the angle straight from the ceiling's gap: cosθ = (u·v)/(‖u‖‖v‖)",
    hook: 'Dot over lengths — the protractor formula.',
  },
  66: {
    id: 'orthogonality',
    formula: 'u ⊥ v ⟺ u·v = 0',
    name: 'Orthogonality test',
    meaning: 'Two arrows stand square exactly when the fountain between them runs dry.',
    cast: '📐 right-angle corner + ⛲ dry fountain',
    action: 'The walls stand square precisely when the dot fountain drains to zero.',
    emotion: 'Square-and-dry clarity',
    scene:
      'You step from the Angle Arch into the Right-Angle Corner where the walls stand square exactly when the fountain runs dry: u ⊥ v ⟺ u·v = 0',
    hook: 'Square equals zero dot — the driest test in the palace.',
  },
  67: {
    id: 'pythagoras',
    formula: 'u ⊥ v ⇒ ‖u+v‖² = ‖u‖² + ‖v‖²',
    name: 'Pythagoras for vectors',
    meaning: 'Right-angled arrows obey the tiled theorem: the diagonal square fits exactly over the two leg squares.',
    cast: '🧱 L-tiles + 📐 right triangle',
    action: "A right triangle is tiled into the two leg-squares and the hypotenuse square fits exactly.",
    emotion: 'Tile-click satisfaction',
    scene:
      'You walk from the Right-Angle Corner over the L-Tile Floor where a right triangle is tiled into the two leg-squares — the hypotenuse square fits exactly: u ⊥ v ⇒ ‖u+v‖² = ‖u‖² + ‖v‖²',
    hook: 'Right angle means squares add — the floor proves it.',
  },
  68: {
    id: 'projection',
    formula: 'proj_w u = (u·w)/(w·w) · w',
    name: 'Projection onto a line',
    meaning: "The shadow of u on w is w scaled by how much u leans along it — the ratio of welds.",
    cast: '💡 lamp + 🏹 u + 📏 line w',
    action: 'u is thrown against line w and its shadow is stamped along w at the weld-ratio scale.',
    emotion: 'Shadow-stamp thud',
    scene:
      'You leave the L-Tile Floor at the Lamp Post where u is thrown against line w and its shadow is stamped along w, scaled by the ratio of welds: proj_w u = (u·w)/(w·w) · w',
    hook: 'Ratio of welds, times w — the shadow formula.',
  },
  69: {
    id: 'decomposition',
    formula: 'u = proj_w u + z, z ⊥ w',
    name: 'Orthogonal decomposition',
    meaning: 'Every arrow splits cleanly into its shadow plus a piece standing square off the line.',
    cast: '🌞 shadow + 📐 rising z',
    action: 'Each arrow divides into its shadow and a perpendicular leftover rising off the line.',
    emotion: 'Clean-split relief',
    scene:
      'You step from the Lamp Post along the Shadow Line where every arrow splits cleanly into its shadow and a perpendicular z rising off the line: u = proj_w u + z, z ⊥ w',
    hook: 'Shadow plus right-angle leftover — the split is always clean.',
  },
  70: {
    id: 'orthogonal-complement',
    formula: 'W⊥ = {v : v·w = 0 ∀ w ∈ W}',
    name: 'Orthogonal complement',
    meaning: 'The complement gathers every arrow that echoes back as zero from every wall of W.',
    cast: '📢 voices + 🧱 walls of W',
    action: 'Every voice that echoes zero from all of W\'s walls is collected into one room.',
    emotion: 'Echo-zero hush',
    scene:
      "You leave the Shadow Line into the Echo Chamber where every voice that echoes back as zero from all of W's walls is collected: W⊥ = {v : v·w = 0 ∀ w ∈ W}",
    hook: 'Zero echo from every wall — that is the complement.',
  },
  71: {
    id: 'orthonormal',
    formula: 'uᵢ·uⱼ = 0 (i≠j), ‖uᵢ‖ = 1',
    name: 'Orthonormal set',
    meaning: 'A perfect guard: every soldier square to every other, and every soldier exactly one guard-tall.',
    cast: '👑 guard rows + 📐 square + 📏 unit',
    action: 'The guard clicks into place — square to each other, size one, no exceptions.',
    emotion: 'Click-into-place pride',
    scene:
      "You step from the Echo Chamber into the Guard of Honor where every soldier stands square to every other and exactly one guard-tall: uᵢ·uⱼ = 0 (i≠j), ‖uᵢ‖ = 1",
    hook: 'Square to each other, size one — the perfect guard.',
  },
  72: {
    id: 'q-transpose-inverse',
    formula: 'QᵀQ = I',
    name: 'Transpose is inverse for Q',
    meaning: "For a guard-matrix the mirror does the twin's job for free — transpose equals inverse.",
    cast: '👑 guard Q + 🪟 mirror + 🗿 monolith',
    action: 'The guard passes its own mirror through itself and the turnstile clicks to the blank monolith.',
    emotion: 'Free-servant delight',
    scene:
      "You leave the Guard of Honor at the Turnstile Gate where the guard-matrix Q passes its mirror through itself and the turnstile clicks to the blank monolith: QᵀQ = I",
    hook: "Q's mirror does the twin's job for free — no inversion required.",
  },
  73: {
    id: 'projection-qq',
    formula: 'proj_W u = QQᵀu',
    name: 'Projection via Q',
    meaning: 'Send u out through the mirror and back through the guard: it lands as its shadow in W.',
    cast: '👑 Q + 🪟 Qᵀ + 🏹 u',
    action: 'u is swept behind the curtain by the mirror and brought back, landing as its shadow.',
    emotion: 'Curtain-sweep grace',
    scene:
      "Passing from the Turnstile Gate to the Shadow Curtain, u is swept behind the curtain by Q's mirror and brought back — landing as its shadow in W: proj_W u = QQᵀu",
    hook: 'Out through the mirror, back through the guard — the shadow lands.',
  },
  74: {
    id: 'gram-schmidt',
    formula: 'uₖ = vₖ − Σⱼ<k proj_uⱼ vₖ',
    name: 'Gram–Schmidt',
    meaning: 'Each new arrow has every older shadow chiselled off it until it stands square alone.',
    cast: '🔨 chisel + 💡 old shadows',
    action: 'Old projections are chiselled away one by one until the arrow stands square.',
    emotion: 'Chisel-shaving focus',
    scene:
      'You step from the Shadow Curtain to the Chisel Line where each new arrow has every older shadow chiselled off it until it stands square: uₖ = vₖ − Σⱼ<k proj_uⱼ vₖ',
    hook: 'Chisel off the old shadows — order matters, left to right.',
  },
  75: {
    id: 'qr',
    formula: 'A = QR',
    name: 'QR factorization',
    meaning: 'Any raw plate splits into the guard Q (directions) and the upper ramp R (weights).',
    cast: '👑 guard Q + 📈 ramp R',
    action: 'The raw plate A is split on the factory bench into guard and ramp.',
    emotion: 'Two-part unpacking',
    scene:
      'You leave the Chisel Line at the Ramp Factory where the raw plate A is split into the guard Q and the upper ramp R: A = QR',
    hook: 'Guard holds the directions; ramp holds the weights.',
  },
  76: {
    id: 'normal-equations',
    formula: 'AᵀAx̂ = Aᵀb',
    name: 'Normal equations',
    meaning: 'The unreachable load is caught by Aᵀ and the best answer x̂ is where both pans settle level.',
    cast: '🛒 unreachable b + 🪞 Aᵀ catch + ⚖️ table',
    action: 'Aᵀ catches the thrown load and both pans of the balance table settle level.',
    emotion: 'Pans-level settle',
    scene:
      'You step from the Ramp Factory to the Balance Table where the unreachable load b is caught by Aᵀ and both pans settle level: AᵀAx̂ = Aᵀb',
    hook: 'Catch the load with Aᵀ, then let the pans balance.',
  },
  77: {
    id: 'ls-solution',
    formula: 'x̂ = (AᵀA)⁻¹Aᵀb',
    name: 'Least-squares solution',
    meaning: 'When the columns are independent, the best weights come from undoing AᵀA and applying it to the caught load.',
    cast: '🪞 twin of AᵀA + 🛒 caught load',
    action: "The twin of AᵀA undoes the catch and stamps the best-fitting weights.",
    emotion: 'Best-fit stamp',
    scene:
      'You leave the Balance Table at the Best-Fit Desk where the twin of AᵀA undoes the catch and stamps the best weights: x̂ = (AᵀA)⁻¹Aᵀb',
    hook: 'Undo the normal equation — but only if AᵀA has a twin.',
  },
  78: {
    id: 'residual-orthogonal',
    formula: 'Aᵀ(b − Ax̂) = 0',
    name: 'Residual falls in the sinkhole',
    meaning: "At the best fit the leftover b − Ax̂ is square to every column — Aᵀ hears nothing from it.",
    cast: '💧 leftover + 🛢️ sinkhole of Aᵀ',
    action: 'The leftover is dropped and Aᵀ hears nothing: it fell square into the sinkhole.',
    emotion: 'Zero-echo completion',
    scene:
      'You step from the Best-Fit Desk to the Sinkhole Test where the leftover b − Ax̂ is dropped — Aᵀ hears nothing: it fell square into the sinkhole: Aᵀ(b − Ax̂) = 0',
    hook: 'No echo means the fit is finished.',
  },
  79: {
    id: 'projection-idempotent',
    formula: 'P² = P',
    name: 'Projection is idempotent',
    meaning: 'Pressing the shadow-plate once already flattens it — a second press changes nothing.',
    cast: '🔨 double press + 🌞 shadow plate',
    action: 'The shadow-plate is pressed twice and the second press meets no resistance at all.',
    emotion: 'Second-press nothingness',
    scene:
      'You leave the Sinkhole Test at the Double Press where pressing the shadow-plate once already flattens it — a second press changes nothing: P² = P',
    hook: 'Shadows do not double-stamp.',
  },
  80: {
    id: 'cramers-rule',
    formula: 'xᵢ = det(Aᵢ)/det(A)',
    name: "Cramer's rule",
    meaning: "Read each unknown off its own card: swap in the load column, divide the two cage stretches.",
    cast: '🗜️ cages Aᵢ, A + 🃏 swap cards',
    action: 'One card per unknown: the i-th column is swapped for the load, then the stretches divide.',
    emotion: 'Card-flip exactness',
    scene:
      "You walk from the Double Press to Cramer's Slips where each unknown is read off its own card: swap the i-th column for the load, divide the two stretches — xᵢ = det(Aᵢ)/det(A)",
    hook: 'One card per unknown — swap column i, divide the cages.',
  },
  81: {
    id: 'spectral-theorem',
    formula: 'A = Aᵀ ⟹ A = QDQᵀ',
    name: 'Spectral theorem',
    meaning: 'Every real symmetric titan unfolds under the dome into a perfect guard-frame and dials.',
    cast: '⚖️ symmetric A + 👑 Q + 🎛️ D',
    action: 'The symmetric titan unfolds into guard-frame, dials, and its own reverse frame.',
    emotion: 'Dome-unfolding awe',
    scene:
      "You step from Cramer's Slips into the Symmetry Dome where a symmetric titan unfolds under the dome into a perfect guard-frame and dials: A = Aᵀ ⟹ A = QDQᵀ",
    hook: 'Symmetry buys the cleanest diagonalization in the palace.',
  },
  82: {
    id: 'real-eigenvalues',
    formula: 'A symmetric ⇒ λ ∈ ℝ',
    name: 'Real eigenvalues',
    meaning: 'Symmetric matrices ring only real eigenvalues — no ghost tones in this rotunda.',
    cast: '🔔 real bells + 🦎 λ',
    action: 'Every bell rings out as a real number; ghost tones cannot sound here.',
    emotion: 'Clear-bell honesty',
    scene:
      'You leave the Symmetry Dome at the Real Bells where every eigenvalue rings out as a real number — no ghost tones: A symmetric ⇒ λ ∈ ℝ',
    hook: 'The bells only ring real.',
  },
  83: {
    id: 'orthogonal-diagonalization',
    formula: 'A = QDQᵀ, Qᵀ = Q⁻¹',
    name: 'Orthogonal diagonalization',
    meaning: "For symmetric matrices the eigen-frame is orthonormal — the portal's twin is its own mirror.",
    cast: '👑 Q + 🪟 Qᵀ = Q⁻¹ + 🎛️ D',
    action: 'The portal\'s mirror and its twin turn out to be the same servant, bowing both ways.',
    emotion: 'Twin-mirror reverence',
    scene:
      "You walk from the Real Bells between the Twin Spires where the portal frame's twin is its own mirror: stepping in is stepping out reversed — A = QDQᵀ, Qᵀ = Q⁻¹",
    hook: 'In the symmetric world, mirror and twin are the same servant.',
  },
  84: {
    id: 'quadratic-form',
    formula: 'q(x) = xᵀAx',
    name: 'Quadratic form',
    meaning: 'The terrain function scores a direction x: choose the slope, and the marble\'s height answers.',
    cast: '🎱 marble + 🧱 terrain A + 🧭 direction x',
    action: "The marble rolls the direction x picks and the bowl's height answers back.",
    emotion: 'Roll-and-answer play',
    scene:
      "You step from the Twin Spires into the Marble Bowl where the Explorer's direction feeds the terrain function and the marble's height answers: q(x) = xᵀAx",
    hook: 'The bowl is the formula — x chooses the slope it rolls on.',
  },
  85: {
    id: 'positive-definite',
    formula: 'A positive definite ⟺ all λ > 0',
    name: 'Positive definite test',
    meaning: 'A form holds water exactly when every dial reads positive — no negative λ anywhere.',
    cast: '🥣 water bowl + 🦎 all-positive λ',
    action: 'Every dial is checked and the well holds every drop poured in.',
    emotion: 'Water-holding trust',
    scene:
      'You leave the Marble Bowl at the Upward Well where every dial reads positive and the well holds every drop: A positive definite ⟺ all λ > 0',
    hook: 'All λ up equals water held — the bowl never spills.',
  },
  86: {
    id: 'sylvester',
    formula: 'leading minors > 0 ⇒ positive definite',
    name: "Sylvester's criterion",
    meaning: 'Check the corner-stones in order: every leading principal minor bright means the bowl is positive definite.',
    cast: '🧱 leading minors + 🕯️ ordered steps',
    action: 'Each step\'s corner-stone is inspected in order and every one reads bright.',
    emotion: 'Step-by-step assurance',
    scene:
      'You climb from the Upward Well to the Cornerstone Steps where each step\'s corner-stone is checked in order — every one bright: leading minors > 0 ⇒ positive definite',
    hook: 'Walk the steps in order — a dark stone anywhere stops you.',
  },
  87: {
    id: 'rayleigh',
    formula: 'R(x) = xᵀAx / xᵀx',
    name: 'Rayleigh quotient',
    meaning: "The form's average stretch on direction x — swing it and its peaks and valleys are the eigenvalues.",
    cast: '🎡 pendulum + ⚖️ ratio',
    action: "The pendulum's average height swings as the ratio of bowl-height to length-squared.",
    emotion: 'Swinging-measure play',
    scene:
      "You step from the Cornerstone Steps to the Pendulum Range where the average height over direction x swings as the ratio: R(x) = xᵀAx / xᵀx",
    hook: "Swing the quotient — its peaks and valleys are the λ's.",
  },
  88: {
    id: 'spectral-decomposition',
    formula: 'A = λ₁q₁q₁ᵀ + … + λₙqₙqₙᵀ',
    name: 'Spectral decomposition',
    meaning: 'The titan splits into one rank-one painted band per guard-direction, each carrying its eigenvalue.',
    cast: '🌈 λ bands + 👑 guards q',
    action: 'One band per eigenvector peels off the prism, painted its eigenvalue.',
    emotion: 'Band-peel spectacle',
    scene:
      'You leave the Pendulum Range at the Prism Bands where the titan splits into one painted band per guard-direction, each carrying its λ: A = λ₁q₁q₁ᵀ + … + λₙqₙqₙᵀ',
    hook: 'One band per eigenvector, painted its eigenvalue.',
  },
  89: {
    id: 'signature',
    formula: 'signature = (p, q) = (#λ>0, #λ<0)',
    name: 'Signature',
    meaning: 'Count the λ\'s on the positive pan and the negative pan — that pair is the terrain\'s unchangeable shape.',
    cast: '⚖️ two pans + 🦎 λ weights',
    action: 'The λ weights are sorted onto two pans and each side is counted aloud.',
    emotion: 'Counted-balance calm',
    scene:
      "You walk from the Prism Bands to the Balance Weights where the λ's are sorted onto two pans — count each side: signature = (p, q) = (#λ>0, #λ<0)",
    hook: "Count the pans: the signs are the terrain's true shape.",
  },
  90: {
    id: 'psd',
    formula: 'xᵀAx ≥ 0 for all x ⟺ all λ ≥ 0',
    name: 'Positive semidefinite',
    meaning: 'The marble never falls below the floor: no negative dip anywhere means no negative eigenvalue.',
    cast: '🥣 floor-holding bowl + 🦎 λ ≥ 0',
    action: 'The marble rolls every direction and never dips below the floor.',
    emotion: 'Floor-held calm',
    scene:
      'You step from the Balance Weights into the Water Bowl where the marble never falls below the floor and every dial reads zero-or-up: xᵀAx ≥ 0 for all x ⟺ all λ ≥ 0',
    hook: 'The floor holds everywhere — zero dips allowed.',
  },
  91: {
    id: 'svd',
    formula: 'A = UΣVᵀ',
    name: 'Singular value decomposition',
    meaning: 'Every matrix — invertible or not — splits into a rotation, a stretch, and a rotation back.',
    cast: '⬆️ upright U + 🧺 scoreboard Σ + ⬇️ turntable V',
    action: 'The titan is refracted through the three-prism gate into turn, stretch, turn-back.',
    emotion: 'Prism-refraction awe',
    scene:
      'You leave the Water Bowl and take the lift to the Three-Prism Gate where the titan is refracted into an upright frame U, a scoreboard Σ of stretches, and a velvet turntable V: A = UΣVᵀ',
    hook: 'Turn, stretch, turn back — every matrix has this receipt.',
  },
  92: {
    id: 'singular-values',
    formula: 'σᵢ = √(eigenvalues of AᵀA)',
    name: 'Singular values',
    meaning: "Square the machine, read its dials, take the roots: those are the gauge readings σ.",
    cast: '🪞 mirror machine AᵀA + 📈 gauges σ',
    action: "Each gauge is calibrated by squaring the machine and rooting its dials.",
    emotion: 'Calibration-click',
    scene:
      "You step from the Three-Prism Gate to the Stretch Gauges where each gauge is calibrated by squaring the machine and reading its dials' roots: σᵢ = √(eigenvalues of AᵀA)",
    hook: 'Square the machine, take the roots — the gauges light up.',
  },
  93: {
    id: 'rank-sigma',
    formula: 'rank(A) = # {σᵢ > 0}',
    name: 'Rank counts live gauges',
    meaning: 'The lighthouse height is exactly how many singular-value gauges read above zero.',
    cast: '🗼 rank + 📈 live gauges',
    action: 'Every gauge above zero is ticked as one lit floor.',
    emotion: 'Tallying-light focus',
    scene:
      'You leave the Stretch Gauges at the Light Count where every gauge reading above zero is one lit floor: rank(A) = # {σᵢ > 0}',
    hook: 'Count the non-zero gauges.',
  },
  94: {
    id: 'ata-svd',
    formula: 'AᵀA = VΣ²Vᵀ',
    name: "The mirror machine's dials",
    meaning: 'AᵀA shares the turntable V with the SVD and its eigenvalues are the squared gauges.',
    cast: '🪞 AᵀA + ⬇️ V + 📈 Σ²',
    action: "Feeding A through its own mirror builds the turntable's eigen-machine with squared dials.",
    emotion: 'Machine-within-machine awe',
    scene:
      "You walk from the Light Count to the Mirror Machine where feeding A through its own mirror builds the velvet turntable's eigen-machine: AᵀA = VΣ²Vᵀ",
    hook: 'The mirror machine squares the gauges — same turntable V.',
  },
  95: {
    id: 'pseudoinverse',
    formula: 'A⁺ = VΣ⁺Uᵀ',
    name: 'Pseudoinverse',
    meaning: "The twin A never had: invert the live gauges, ignore the dead ones — the best possible undo.",
    cast: '🔑 phantom key + 📈 Σ⁺ gauges',
    action: 'The twin is cut anyway: zero gauges become zero slots in the key.',
    emotion: 'Phantom-servant loyalty',
    scene:
      'You step from the Mirror Machine to the Phantom Key where the twin A never had is cut anyway — zero gauges become zero slots: A⁺ = VΣ⁺Uᵀ',
    hook: 'The twin for matrices that have no twin.',
  },
  96: {
    id: 'eckart-young',
    formula: 'min_{rank ≤ k} ‖A − B‖ = σₖ₊₁',
    name: 'Best rank-k approximation',
    meaning: 'Chop the matrix after gauge k: the closest rank-k stand-in misses by exactly the next gauge.',
    cast: '✂️ rank-k chop + 📈 next gauge',
    action: 'The crowd tries every rank-k stand-in and the error floor is read off the next gauge.',
    emotion: 'Floor-of-error certainty',
    scene:
      'You leave the Phantom Key at the Best-Rank Stage where the crowd tries every rank-k stand-in and the error floor is read off the next gauge: min_{rank ≤ k} ‖A − B‖ = σₖ₊₁',
    hook: 'Chop after gauge k — the leftover error is gauge k+1.',
  },
  97: {
    id: 'fundamental-theorem-maps',
    formula: 'dim ker T + dim im T = n',
    name: 'Rank–nullity for maps',
    meaning: "The sinkhole room and the image room always share the doors of one n-room house.",
    cast: '⚙️ map T + 🛢️ ker room + 🖼️ im room',
    action: 'The two rooms are measured together and always fill the whole house exactly.',
    emotion: 'House-filling fit',
    scene:
      "You walk from the Best-Rank Stage into the Two Rooms where the sinkhole room and the image room always share the doors of one n-room house: dim ker T + dim im T = n",
    hook: "The same rank–nullity theorem — wearing a map's clothes.",
  },
  98: {
    id: 'matrix-of-map',
    formula: '[T(v)] = [T] · [v]',
    name: 'Matrix of a linear map',
    meaning: 'Once bases are chosen, a linear map stops being abstract and becomes plain matrix multiplication.',
    cast: '⚙️ map T + 📋 table [T] + 🗣️ coordinate speech',
    action: "A vector's speech is interpreted through the map's table and answered in the same language.",
    emotion: 'Translation-click',
    scene:
      "You step from the Two Rooms into the Translator Booth where a vector's speech is interpreted through the map's table: [T(v)] = [T] · [v]",
    hook: 'A map is a matrix wearing a basis.',
  },
  99: {
    id: 'similarity',
    formula: 'A = P⁻¹BP ⇒ spec(A) = spec(B)',
    name: 'Similarity',
    meaning: 'Two titans wearing each other\'s coordinates share the same eigenvalue collection — only the wardrobe differs.',
    cast: '🚪 portal P⁻¹BP + 🦎 shared spectrum',
    action: 'The titans swap coordinates and the λ collection on the shelf never changes.',
    emotion: 'Wardrobe-swap calm',
    scene:
      "You leave the Translator Booth in the Twin Gallery where two titans wear each other's coordinates — the λ collection never changes: A = P⁻¹BP ⇒ spec(A) = spec(B)",
    hook: 'Same spectrum, different wardrobe.',
  },
  100: {
    id: 'four-subspaces',
    formula: 'Null(Aᵀ) = Col(A)⊥',
    name: 'The four subspaces',
    meaning: "The palace's four halls brace square against each other: the left-null room is exactly perpendicular to the parade ground.",
    cast: '🏛️ four halls + 📐 right angle',
    action: 'The four halls lock into place braced at exact right angles, closing the palace.',
    emotion: 'Final-brace triumph',
    scene:
      "You arrive from the Twin Gallery at the Four-Axis Finale where the palace's four halls are braced square against each other — the left-null room stands exactly perpendicular to the parade ground: Null(Aᵀ) = Col(A)⊥",
    hook: 'The palace closes on a right angle: columns square to the left-null room.',
  },
};

function joinCast(cast: string): string {
  return cast;
}

export const FORMULA_STOPS: FormulaStop[] = Array.from({ length: 100 }, (_, idx) => {
  const n = idx + 1;
  const wingId = Math.floor(idx / 10);
  const posInWing = idx % 10;
  const wing = FORMULA_WINGS[wingId];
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
    chain: [`${wing.name} — ${locus}`, joinCast(entry.cast), entry.action, entry.formula],
    hook: entry.hook,
  };
});

export const stopsInWing = (wingId: number) => FORMULA_STOPS.slice(wingId * 10, wingId * 10 + 10);
export const stopByN = (n: number) => FORMULA_STOPS[n - 1];
