# Linear Algebra Notebook — 100 Formulas

> A chapter-by-chapter notebook of the core linear algebra formulas, each paired with its picture from the [Formula Image System](formula-image-system.md). Generated from `src/math/data/linearAlgebraPalace.ts` — the same content that powers **The Linear Algebra Palace** in the app (Math → Linear Algebra Palace).

| Chapter | Hall | Formulas |
|---|---|---|
| 1. Systems, elimination & rank | 🧮 The Hall of Equations | F01 – F10 |
| 2. Products, transposes & trace | 🔲 The Matrix Forge | F11 – F20 |
| 3. Inverses, uniqueness & LU | 🪞 The Mirror Twins' Vault | F21 – F30 |
| 4. Determinants & the stretch cage | 🧶 The Determinant Loom | F31 – F40 |
| 5. Subspaces, bases & dimension | 🌿 The Span Canopy | F41 – F50 |
| 6. Eigenvalues & diagonalization | 🧬 The Eigen Library | F51 – F60 |
| 7. Inner products & orthogonality | 📐 The Right-Angle Cloister | F61 – F70 |
| 8. Orthonormal bases, Gram–Schmidt & least squares | 🌞 The Shadow Workshop | F71 – F80 |
| 9. Symmetric matrices & quadratic forms | ⚖️ The Symmetry Rotunda | F81 – F90 |
| 10. SVD, linear maps & the four subspaces | 🛰️ The SVD Observatory | F91 – F100 |

---

## Chapter 1 — 🧮 The Hall of Equations

*Systems, elimination & rank · F01 – F10 · walk in: The palace doors swing open onto the Grand Entrance — chalk dust hanging in the light.*

The palace foyer: equation boards as tall as walls, row-ladders leaning on every rafter, and one scale that weighs both sides of every equals-gate. Ten stops from your first linear combination down to the Trivial Well.

### F01 · Linear combination

**Formula** — `c₁v₁ + c₂v₂ + … + cₖvₖ`

**Meaning** — Any weighted sum of vectors is a new vector: scale each arrow by its weight, then chain them head-to-tail.

**Picture** — ⚖️ ballast bags + 🏹 arrows: Ballast bags weigh the arrows down; the arrows chain head-to-tail into one new path. *(Weighted confidence)*

**Scene** (Grand Entrance) — You enter at the Grand Entrance where ballast bags (c₁…cₖ) sit on a row of arrows (v₁…vₖ): each bag scales its arrow, the arrows chain head-to-tail, and the path they trace is one new vector — c₁v₁ + c₂v₂ + … + cₖvₖ

**Hook** — Weights first, arrows second — the bags decide how far each arrow marches.

### F02 · Ax mixes the columns

**Formula** — `Ax = x₁a₁ + … + xₙaₙ`

**Meaning** — Multiplying A by x is just a weighted mix of A's columns, with x's entries as the weights.

**Picture** — 🅰️ columns + 🧭 Explorer x: The Explorer's coordinates tip into A's marching columns as ballast. *(Marching order)*

**Scene** (Column Parade) — You cross from the Grand Entrance to the Column Parade where the Explorer x tips its coordinates into the Letter-Titan A's marching columns: each column takes its weight and the parade steps off as one load — Ax = x₁a₁ + … + xₙaₙ

**Hook** — Columns march; x only chooses the weights.

### F03 · Solvability test

**Formula** — `Ax = b ⟺ b ∈ Col(A)`

**Meaning** — A system has a solution exactly when the load b stands on the parade ground built from A's columns.

**Picture** — 🛒 Bearer b + 🚩 parade ground: The Bearer marches to the gate and may only step onto ground its own mix can reach. *(Gate-held breath)*

**Scene** (Solvability Gate) — You step from the Column Parade to the Solvability Gate where the Bearer b tries to enter the parade ground: it is admitted only if some mix of columns reaches it — Ax = b ⟺ b ∈ Col(A)

**Hook** — No parade, no solution — b must belong to the columns.

### F04 · Consistency test

**Formula** — `rank(A) = rank([A|b])`

**Meaning** — Augmenting with b adds no new pivot exactly when b was reachable — the lighthouse stays the same height.

**Picture** — 🗼 rank lighthouse + 🛒 [A|b] board: The augmented board is lit floor by floor; a new pivot in b's column would break the tie. *(Held-tie relief)*

**Scene** (Consistency Desk) — You leave the Solvability Gate for the Consistency Desk where the augmented board [A|b] is lit: if b's column earns no extra pivot, both lighthouses stand equal — rank(A) = rank([A|b])

**Hook** — A new pivot in the b column is a contradiction — the system has no solution.

### F05 · Row ops are matrices

**Formula** — `A ↝ B ⟺ B = EA`

**Meaning** — Every row operation is exactly left-multiplication by an elementary matrix E — your hand is a matrix.

**Picture** — ⚙️ lever-pull E + 🅰️ board: Each lever-pull stamps itself into a small matrix that walks in from the left. *(Mechanical certainty)*

**Scene** (Row-Op Bridge) — You step from the Consistency Desk onto the Row-Op Bridge where every lever-pull E stamps itself into a matrix and marches in on the left: whatever your hands do, E does — A ↝ B ⟺ B = EA

**Hook** — Row operations live on the left side — that is where E shakes hands with A.

### F06 · RREF is unique

**Formula** — `RREF(A) is unique`

**Meaning** — Every matrix has exactly one reduced row-echelon form, no matter which path of row ops you take.

**Picture** — ✨ RREF mirror + 🛤️ many paths: Two different reduction paths polish the same board and meet at one identical reflection. *(Path-independent calm)*

**Scene** (RREF Mirror) — You leave the Row-Op Bridge into the RREF Mirror where two different reduction routes polish the same board and arrive at one identical reflection: RREF(A) is unique

**Hook** — Many paths, one mirror image — the destination never depends on your route.

### F07 · Solution set

**Formula** — `x = p + c₁v₁ + … + cₖvₖ`

**Meaning** — Every solution is one particular solution plus any drift through the free null-space directions.

**Picture** — ⛵ particular boat p + 🌊 free currents: The particular boat pushes off while free currents carry it anywhere on the water. *(Drifting freedom)*

**Scene** (Parametric Canal) — You turn from the RREF Mirror into the Parametric Canal where a particular boat p pushes off and free currents v₁…vₖ carry it anywhere on the water: every solution rides the same way — x = p + c₁v₁ + … + cₖvₖ

**Hook** — p finds the water; the free weights choose the drift.

### F08 · Rank counts pivots

**Formula** — `rank(A) = #pivots = dim Col(A)`

**Meaning** — The lighthouse's lit floors equal the pivot count, and that number is the depth of the column parade ground.

**Picture** — 🗼 lighthouse + 📊 dim ruler: Each pivot lights one floor; the ruler measures the parade ground beneath. *(Lit-floor pride)*

**Scene** (Pivot Tribune) — You leave the Parametric Canal and climb to the Pivot Tribune to count the lit floors of the rank-lighthouse: every pivot is one floor, and the ruler below reads the same number — rank(A) = #pivots = dim Col(A)

**Hook** — Count the pivots — that number is the dimension you get for free.

### F09 · Rank–nullity

**Formula** — `rank(A) + nullity(A) = n`

**Meaning** — Lit floors plus sinkhole depth always fill the whole building — pivots and free variables split the n columns.

**Picture** — 🗼 lit floors + 🛢️ cistern depth + 🏢 n-storey block: The scale weighs lighthouse and cistern together — they always balance the whole block. *(Perfectly divided)*

**Scene** (Scale of Nullity) — You step from the Pivot Tribune to the Scale of Nullity where the lit floors and the cistern depth are weighed together: they always fill every storey of the block — rank(A) + nullity(A) = n

**Hook** — Pivots plus holes equals columns — the scale never leaves a gap.

### F10 · The trivial solution

**Formula** — `Ax = 0 ⇒ x = 0 always solves it`

**Meaning** — The homogeneous system always has at least the zero solution — the Trivial Well never runs dry.

**Picture** — 🕳️ zero bucket + ⚖️ equals-gate: The zero bucket drops into the well and always comes back up, full of nothing. *(Safe-bottom certainty)*

**Scene** (Trivial Well) — You descend from the Scale of Nullity to the Trivial Well and drop the zero bucket: it always comes back up — Ax = 0 ⇒ x = 0 always solves it

**Hook** — The boring solution is guaranteed; the real question is whether others exist.

---

## Chapter 2 — 🔲 The Matrix Forge

*Products, transposes & trace · F11 – F20 · walk in: A service corridor from the Trivial Well opens into the hammering Matrix Forge.*

A roaring floor of furnaces where grids are stamped cell by cell, shuttles weave rows against columns, and a turntable flips whole products through a mirror. The hammering never stops on this floor.

### F11 · Add & scale entrywise

**Formula** — `(cA + dB)ᵢⱼ = caᵢⱼ + dbᵢⱼ`

**Meaning** — Matrices add and scale exactly like grids of numbers — cell by cell, pocket by pocket.

**Picture** — 🔲 grid-plates + 🥞 doses of c and d: Two grid-plates are stamped pocket by pocket, each receiving its own dose. *(Pocket-sized order)*

**Scene** (Entry Foundry) — From the Trivial Well a service corridor leads into the Entry Foundry where two grid-plates are stamped cell by cell: every pocket takes its own dose of c and d — (cA + dB)ᵢⱼ = caᵢⱼ + dbᵢⱼ

**Hook** — A grid of numbers obeys number rules — in every pocket at once.

### F12 · Matrix multiplication

**Formula** — `(AB)ᵢⱼ = Σₖ aᵢₖbₖⱼ`

**Meaning** — Entry (i,j) of AB weaves A's i-th row against B's j-th column: multiply matching pairs, then stack them.

**Picture** — 🌀 row shuttle + 🌀 column shuttle: A's row slides across B's column like a shuttle, counting matching pairs into one stack. *(Loom rhythm)*

**Scene** (Row-Column Loom) — Through the Entry Foundry's smoke into the Row-Column Loom where A's row and B's column slide across each other like shuttles, multiplying matching pairs into one stack — (AB)ᵢⱼ = Σₖ aᵢₖbₖⱼ

**Hook** — Row across, column down — multiply the pairs, then stack the total.

### F13 · Belts associate

**Formula** — `A(Bx) = (AB)x`

**Meaning** — Running B then A is the same machine as the combined product AB — grouping is free, order is not.

**Picture** — 🛗 B belt + 🔥 A belt: The Explorer rides belt B straight into belt A, and the two belts weld into one. *(Welded certainty)*

**Scene** (Composition Belt) — You step from the Row-Column Loom onto the Composition Belt where the Explorer x rides B's belt straight into A's belt and the two belts weld into one — A(Bx) = (AB)x

**Hook** — Belts may regroup; they never reverse.

### F14 · Product laws

**Formula** — `(AB)C = A(BC), A(B+C) = AB + AC`

**Meaning** — Matrix multiplication associates freely and distributes over sums — the tablet records both laws.

**Picture** — 🏛️ law tablet + ⚒️ chisels: Forge-chisels carve the two laws into stone that never cracks. *(Carved-in-stone trust)*

**Scene** (Law Tablet) — You pass from the Composition Belt to the Law Tablet where the forge-chisels carve the laws that never bend: (AB)C = A(BC), A(B+C) = AB + AC

**Hook** — Regroup freely and distribute over sums — but only over sums.

### F15 · Order matters

**Formula** — `AB ≠ BA`

**Meaning** — Two machines in different orders usually build different things — matrices do not commute.

**Picture** — 🅰️ titan A + 🅱️ titan B + ⚒️ swap anvil: The titans trade places on the anvil and the stamp changes under the hammer. *(Smug asymmetry)*

**Scene** (Swap Anvil) — You pass from the Law Tablet to the Swap Anvil where two titans trade places and the anvil's stamp changes: hammering A then B leaves a different mark than B then A — AB ≠ BA

**Hook** — Never swap the titans casually — the stamp changes.

### F16 · Transpose reverses products

**Formula** — `(AB)ᵀ = BᵀAᵀ`

**Meaning** — Turn a product inside out through the mirror and the factors march back in opposite order.

**Picture** — 🪟 diagonal mirror + 🔤 AB: The product rides the turntable through the mirror and comes out partners re-ordered, tail first. *(Gloves-off reversal)*

**Scene** (Mirror Turntable) — Crossing from the Swap Anvil to the Mirror Turntable, the product AB rides through the diagonal mirror and comes out with its partners re-ordered, tail first — (AB)ᵀ = BᵀAᵀ

**Hook** — The mirror flips order too — put your gloves on in reverse.

### F17 · Transpose

**Formula** — `(Aᵀ)ᵢⱼ = aⱼᵢ`

**Meaning** — The transpose reflects every entry across the diagonal — rows become columns, columns become rows.

**Picture** — 🪟 diagonal mirror + 🔢 walkers: Every walker crosses to its mirror slot, row i swapping with column j. *(Reflective calm)*

**Scene** (Diagonal Mirror) — You leave the Mirror Turntable before the great Diagonal Mirror where every entry walks to its mirror slot across the line — (Aᵀ)ᵢⱼ = aⱼᵢ

**Hook** — Row i, column j swap places; the diagonal is the mirror line itself.

### F18 · Outer product

**Formula** — `(uvᵀ)ᵢⱼ = uᵢvⱼ`

**Meaning** — Two arrows spread into a full grid of every u-entry against every v-entry — a rank-one wall.

**Picture** — 🏹 arrow u + 🏹 arrow v + 🧱 spray wall: The two arrows spray their entries across each other until one repeating texture covers the wall. *(Thin-sheet triumph)*

**Scene** (Rank-One Spray) — You step from the Diagonal Mirror into the Rank-One Spray where arrow u and arrow v spray their entries across each other until the whole wall is one repeating texture — (uvᵀ)ᵢⱼ = uᵢvⱼ

**Hook** — Two arrows make a wall, but the wall is only one layer thick (rank 1).

### F19 · Matrix powers

**Formula** — `AᵐAⁿ = Aᵐ⁺ⁿ`

**Meaning** — Stacking the same machine multiplies its exponents exactly like ordinary numbers.

**Picture** — 🛗 power elevator + 🔢 floor counter: Floors of the same machine stack and the counter adds them up. *(Rising-counter satisfaction)*

**Scene** (Power Elevator) — You climb from the Rank-One Spray to the Power Elevator where floors of the same machine stack and the floor counter adds them — AᵐAⁿ = Aᵐ⁺ⁿ

**Hook** — Same machine only — mixing AᵐBᵐ is a different story entirely.

### F20 · Trace is cyclic

**Formula** — `tr(AB) = tr(BA)`

**Meaning** — The diagonal sum survives a spin around the product loop — cycle the factors, keep the trace.

**Picture** — 🔁 trace loop + 🔤 AB / BA: The diagonal sum runs the loop with AB and comes back unchanged with BA. *(Closed-circuit calm)*

**Scene** (Trace Loop) — Riding down from the Power Elevator to the Trace Loop, the diagonal sum runs the circuit with AB and returns the same with BA — tr(AB) = tr(BA)

**Hook** — The loop only cares about the cycle, not where you start running it.

---

## Chapter 3 — 🪞 The Mirror Twins' Vault

*Inverses, uniqueness & LU · F21 – F30 · walk in: A polished door from the Trace Loop slides back into the Mirror Twins' Vault.*

The vault of doubles: every matrix has a twin here, handshakes dissolve machines into the blank monolith, and a ladder bay packs entire eliminations into two labelled parts.

### F21 · Inverse definition

**Formula** — `A⁻¹A = AA⁻¹ = I`

**Meaning** — The Mirror Twin undoes A from either side, and both handshakes collapse into the blank monolith I.

**Picture** — 🪞 Mirror Twin + 🅰️ titan + 🗿 monolith: The twin clasps A from both sides; both handshakes dissolve into the plain monolith. *(Twin-handshake relief)*

**Scene** (Twin Gate) — You leave the Trace Loop and enter the Twin Gate where the Mirror Twin A⁻¹ clasps its original A from both sides — both handshakes collapse into the blank monolith: A⁻¹A = AA⁻¹ = I

**Hook** — Both sides must shake — one-sided undoing is not an inverse.

### F22 · Solve with the twin

**Formula** — `Ax = b ⇒ x = A⁻¹b`

**Meaning** — If A can be undone, the unknown is just the Bearer pushed back through the mirror.

**Picture** — 🪞 twin + 🛒 load b: The stuck cart is un-stuck by running its load backwards through the mirror. *(Un-sticking relief)*

**Scene** (Undo Chamber) — You step through the Twin Gate into the Undo Chamber where the stuck cart Ax = b is freed by pushing the load backwards through the mirror — Ax = b ⇒ x = A⁻¹b

**Hook** — Un-stuck means: push b through A's twin.

### F23 · Product inverse reverses

**Formula** — `(AB)⁻¹ = B⁻¹A⁻¹`

**Meaning** — To undo a chain of machines, undo them in reverse order — last machine out first.

**Picture** — 🪞 twins A⁻¹, B⁻¹ + 🔗 chain AB: The twins shake hands back-to-front, peeling the chain from its tail. *(Gloves-off rhythm)*

**Scene** (Reversed Handshake) — You step from the Undo Chamber to the Reversed Handshake where the twins of a chained machine shake hands back-to-front — (AB)⁻¹ = B⁻¹A⁻¹

**Hook** — Reverse order, always — like taking off a pair of gloves.

### F24 · Transpose and inverse commute

**Formula** — `(Aᵀ)⁻¹ = (A⁻¹)ᵀ`

**Meaning** — Flipping and undoing are independent errands: the twin of the mirror-image is the mirror-image of the twin.

**Picture** — 🪞 twin + 🪟 swing mirror: The twin steps through the swing-door twice — flipped then undone, undone then flipped — and both paths meet. *(Two-paths-one-landing)*

**Scene** (Swung Mirror) — You pass from the Reversed Handshake to the Swung Mirror where the twin A⁻¹ steps through the swing-door twice — flipped then undone, undone then flipped — and both paths land together: (Aᵀ)⁻¹ = (A⁻¹)ᵀ

**Hook** — Two doors, same landing — the errands never interfere.

### F25 · Power inverse

**Formula** — `(Aᵏ)⁻¹ = (A⁻¹)ᵏ`

**Meaning** — The undo of a repeated machine is the twin repeated the same number of times.

**Picture** — 🧱 k stacked copies + 🪞 twins: Each copy is undone by its own twin, copy for copy, all k of them. *(Tidy repetition)*

**Scene** (Repeated Undo) — You leave the Swung Mirror for the Repeated Undo racks where k stacked copies are undone one twin at a time, copy for copy — (Aᵏ)⁻¹ = (A⁻¹)ᵏ

**Hook** — Same count, all twins — no extra tricks needed.

### F26 · The 2×2 twin

**Formula** — `A⁻¹ = 1/(ad−bc) · [[d, −b], [−c, a]]`

**Meaning** — For a 2×2: swap the diagonal, negate the off-diagonal, divide by the determinant.

**Picture** — 🪞 twin plate + ⚖️ ad−bc divider: The diagonal entries swap, the off-diagonals are chiselled negative, and the plate is divided. *(Ritual precision)*

**Scene** (Corner Niche) — You step from the Repeated Undo racks into the Corner Niche where the 2×2 twin is stamped: diagonal entries swap places, off-diagonals are chiselled negative, and the whole plate is divided by ad−bc — A⁻¹ = 1/(ad−bc) · [[d, −b], [−c, a]]

**Hook** — Swap, negate, divide — the whole 2×2 ritual in that order.

### F27 · The twin is unique

**Formula** — `AA⁻¹ = I and AC = I ⇒ C = A⁻¹`

**Meaning** — Anything that undoes A on one side must already be the inverse — there is only one twin.

**Picture** — 🪞 twin + 🤷 stranger C: A stranger C shakes A's hand once and dissolves — there was never a second twin. *(Possessive certainty)*

**Scene** (Absorption Alcove) — You step from the Corner Niche into the Absorption Alcove where a stranger C shakes A's hand once and dissolves: there was never a second twin — AA⁻¹ = I and AC = I ⇒ C = A⁻¹

**Hook** — One handshake proves the twin is unique.

### F28 · Invertible ⟺ silent sinkhole

**Formula** — `A invertible ⟺ Ax = 0 has only x = 0`

**Meaning** — A has a twin exactly when nothing but the zero bucket ever falls into its sinkhole.

**Picture** — 🪞 twin + 🛢️ empty sinkhole: The sinkhole is inspected: only the zero bucket rests at its bottom. *(Empty-cellar quiet)*

**Scene** (Silent Cellar) — You leave the Absorption Alcove and descend into the Silent Cellar where the sinkhole holds nothing but the zero bucket: nothing else ever falls — A invertible ⟺ Ax = 0 has only x = 0

**Hook** — A crowded sinkhole means the mirror is cracked.

### F29 · Invertible ⟺ full rank

**Formula** — `A invertible ⟺ rank(A) = n`

**Meaning** — Undoable means every floor of the lighthouse is lit — n pivots, no dark gaps.

**Picture** — 🪞 twin + 🗼 n lit floors: Every torch on the rampart is counted: n lit, none dark. *(Full-height pride)*

**Scene** (Full Rampart) — You climb from the Silent Cellar to the Full Rampart and count every torch on the wall — n lit floors, no dark gaps: A invertible ⟺ rank(A) = n

**Hook** — Full lighthouse height means the machine is fully undoable.

### F30 · LU decomposition

**Formula** — `PA = LU`

**Meaning** — Every matrix is an optional row-swap P, a down-ladder L, and an up-ramp U — elimination packaged.

**Picture** — 🚪 swap door P + 🪜 ladder L + 📈 ramp U: An entire elimination run is packed into ladder and ramp, with the swap-matrix holding the door. *(Packed-toolkit pride)*

**Scene** (Ladder Bay) — Passing from the Full Rampart into the Ladder Bay, the forge packs a whole elimination run into two labelled parts — ladder L and ramp U — with the swap-matrix P holding the door: PA = LU

**Hook** — Swap once, then down the ladder, then up the ramp.

---

## Chapter 4 — 🧶 The Determinant Loom

*Determinants & the stretch cage · F31 – F40 · walk in: The Ladder Bay's last rung steps straight onto the loom floor of the Determinant Loom.*

A great loom where cages of rubber thread are woven, stretched, mirrored and flattened. In this hall the only number that matters is the stretch factor — how much the cage grows areas and volumes.

### F31 · Leibniz determinant

**Formula** — `det A = Σ sign(σ) ∏ aᵢ,σ(i)`

**Meaning** — A grand tour over all permutations: pick one entry per row and column, multiply each route, add with signs.

**Picture** — 🧺 permutation basket + ➕/− signs: Every row picks exactly one column in a dizzy tour, each route tagged + or −. *(Dizzy-grandeur)*

**Scene** (Permutation Warp) — You leave the Ladder Bay and push through the Permutation Warp where every row picks exactly one column in a dizzy grand tour, each route tagged plus or minus — det A = Σ sign(σ) ∏ aᵢ,σ(i)

**Hook** — One entry per row and column — the sign counts the route's crossings.

### F32 · Cofactor expansion

**Formula** — `det A = Σⱼ (−1)ⁱ⁺ʲ aᵢⱼ det(Mᵢⱼ)`

**Meaning** — Peel the cage along one row: each entry drags its smaller cage (the minor) under a checkerboard sign.

**Picture** — ✂️ peeling row + 🗜️ minor cages: The cage is peeled along one row; each entry carries its little cage and a checkerboard flag. *(Peeling focus)*

**Scene** (Cofactor Shuttle) — You slide from the Permutation Warp onto the Cofactor Shuttle, peeling the cage along one row — every entry carries its minor cage Mᵢⱼ and a checkerboard flag: det A = Σⱼ (−1)ⁱ⁺ʲ aᵢⱼ det(Mᵢⱼ)

**Hook** — Checkerboard flags alternate + − + − as you march along the row.

### F33 · Triangular determinant

**Formula** — `det(triangular) = product of diagonal entries`

**Meaning** — Triangular cages stretch by nothing but their diagonal — multiply the diagonal and you are done.

**Picture** — 📐 triangular ramp + 🔢 diagonal: The ramp-cage collapses onto its diagonal and the stretch reads straight off the wall. *(Shortcut glee)*

**Scene** (Rampart Product) — You step from the Cofactor Shuttle to the Rampart Product where a triangular cage collapses onto its diagonal and the stretch reads straight off — det(triangular) = product of diagonal entries

**Hook** — For triangular cages, only the diagonal matters.

### F34 · Swaps flip the sign

**Formula** — `swap rows ⇒ det → −det`

**Meaning** — Swapping two rows mirrors the cage: orientation flips, magnitude unchanged.

**Picture** — 🌀 swap spindle + ➖ sign flag: Two rows leapfrog and the cage groans as its stretch flips sign. *(Mirror-groan)*

**Scene** (Swap Spindle) — You leave the Rampart Product at the Swap Spindle where two rows leapfrog each other and the cage's stretch flips sign — swap rows ⇒ det → −det

**Hook** — Every swap is a sign flip; two swaps put you back where you started.

### F35 · Scaling by k

**Formula** — `det(kA) = kⁿ · det(A)`

**Meaning** — Stretching every entry by k stretches the whole cage by k once per dimension.

**Picture** — 🔨 k-beams + 🗜️ n-dimensional cage: K-times beams push every entry outward and the cage's stretch multiplies by k once per row. *(Dimensional exasperation)*

**Scene** (Scaling Beams) — Passing from the Swap Spindle into the Scaling Beams, k-times beams push every entry outward — and the cage's stretch multiplies by k once for each of the n rows: det(kA) = kⁿ · det(A)

**Hook** — k enters n times — it is an n-dimensional cage, not an ordinary number.

### F36 · Determinant of a product

**Formula** — `det(AB) = det(A) · det(B)`

**Meaning** — Two cages in sequence stretch by the product of their stretches — cages never add their stretch.

**Picture** — 🗜️ cages A, B + 🧶 loom: The cages are woven into one and the loom stretches them together — stretches multiply. *(Woven-stretch awe)*

**Scene** (Twin-Cage Gate) — You step from the Scaling Beams to the Twin-Cage Gate where cages A and B are woven into one and the loom stretches them together: stretches multiply — det(AB) = det(A) · det(B)

**Hook** — Cages multiply their stretch — they never add it.

### F37 · Transpose keeps the stretch

**Formula** — `det(Aᵀ) = det(A)`

**Meaning** — Turning the cage over through the mirror does not change how much it stretches.

**Picture** — 🪟 mirror + 🗜️ cage: The cage rotates through the diagonal mirror — same volume, same stretch. *(Turned-over calm)*

**Scene** (Turned Loom) — Crossing from the Twin-Cage Gate into the Turned Loom, the cage rotates through the diagonal mirror — same volume, same stretch: det(Aᵀ) = det(A)

**Hook** — Turning the cage over never changes its stretch.

### F38 · Inverse divides the stretch

**Formula** — `det(A⁻¹) = 1/det(A)`

**Meaning** — The twin runs the cage backwards, so its stretch is the reciprocal — which is why the twin needs a nonzero stretch.

**Picture** — 🪞 twin + 🗜️ reciprocal stretch: The mirror twin rewinds the cage and the stretch gauge swings to its reciprocal. *(Rewind-swing)*

**Scene** (Inverted Stretch) — You leave the Turned Loom for the Inverted Stretch where the Mirror Twin runs the cage backwards and the gauge swings to the reciprocal — det(A⁻¹) = 1/det(A)

**Hook** — Undo divides the stretch — det ≠ 0 is exactly the price of a twin.

### F39 · Zero stretch, no twin

**Formula** — `det(A) = 0 ⟺ A not invertible`

**Meaning** — A zero determinant means the cage is squashed flat — a whole dimension crushed, and no twin can unsquash it.

**Picture** — 🗜️ flat cage + 🚧 no-twin gate: The cage is pressed flat until a whole dimension vanishes. *(Flat-dread)*

**Scene** (Flattened Sheet) — Stepping from the Inverted Stretch to the Flattened Sheet, the cage is squashed flat — a whole dimension crushed to zero, nothing can unsquash it: det(A) = 0 ⟺ A not invertible

**Hook** — Zero stretch equals flat equals no mirror twin.

### F40 · Adjugate companion

**Formula** — `A · adj(A) = det(A) · I`

**Meaning** — The cofactor table stitched into a companion matrix always shakes A's hand to det(A) times the monolith.

**Picture** — 📎 companion tab + 🅰️ A + 🗿 det·I: The companion shakes A's hand and out comes the blank monolith scaled by the stretch. *(Companion-handshake warmth)*

**Scene** (Adjugate Tab) — You pass from the Flattened Sheet to the Adjugate Tab where the cofactor table is stitched into a companion and shakes A's hand — the result is the blank monolith scaled by the stretch: A · adj(A) = det(A) · I

**Hook** — Divide the handshake by det and you have built the twin: A⁻¹ = adj(A)/det(A).

---

## Chapter 5 — 🌿 The Span Canopy

*Subspaces, bases & dimension · F41 – F50 · walk in: A green door from the Adjugate Tab opens into the Three-Door Test of the Span Canopy.*

A glasshouse of tent poles and taut ropes: canopies of every possible combination billow overhead while the cistern below measures how deep the null space runs. Three green doors guard every room.

### F41 · Subspace three-door test

**Formula** — `0 ∈ W, u+v ∈ W, cu ∈ W`

**Meaning** — A subset is a subspace exactly when it holds zero and stays closed under adding and scaling.

**Picture** — 🚪 three doors + 🧍 zero mat: A candidate room must pass all three doors: zero welcome mat, add-in, scale-in. *(Checkpoint patience)*

**Scene** (Three-Door Test) — You leave the Adjugate Tab through a green door into the Three-Door Test, where a candidate room must survive all three doors — zero welcome mat, addition stays inside, scaling stays inside: 0 ∈ W, u+v ∈ W, cu ∈ W

**Hook** — Three doors: zero, add, scale — miss one and the room is out.

### F42 · Span

**Formula** — `span{v₁..vₖ} = {c₁v₁ + … + cₖvₖ}`

**Meaning** — The span is the whole canopy of everything you can reach by weighting and adding the given arrows.

**Picture** — ⛺ tent poles + ⚖️ weights: K arrows are staked and the canopy of every weighted combination billows over them. *(Canopy-billow wonder)*

**Scene** (Tent Poles) — You step from the Three-Door Test to the Tent Poles where k arrows are staked and the canopy of every weighted combination billows over them — span{v₁..vₖ} = {c₁v₁ + … + cₖvₖ}

**Hook** — The poles hold the fabric; the weights shape every reachable point.

### F43 · Linear independence

**Formula** — `c₁v₁ + … + cₖvₖ = 0 ⇒ all cᵢ = 0`

**Meaning** — Vectors are independent only when the only way back to the origin is to slacken every rope to zero.

**Picture** — 🪢 taut ropes + 🕳️ origin stake: The tangle can only be pulled back to the origin if every rope is slackened to nothing. *(Taut-rope tension)*

**Scene** (Tether Test) — You leave the Tent Poles at the Tether Test where the only way to pull the whole tangle back to the origin stake is to slacken every rope: c₁v₁ + … + cₖvₖ = 0 ⇒ all cᵢ = 0

**Hook** — No free ride back to zero — that is independence.

### F44 · Basis

**Formula** — `B = independent + spanning`

**Meaning** — A basis is a taut rope-set that also holds the whole floor: independent and spanning at once.

**Picture** — 🧱 cornerstones + 🪢 taut ropes: The masons lay the two qualifying stones side by side — taut ropes that also hold the floor. *(Foundation-solid calm)*

**Scene** (Cornerstones) — Passing from the Tether Test to the Cornerstones, the masons lay the two qualifying stones side by side — taut ropes that also hold the whole floor: B = independent + spanning

**Hook** — Taut plus covering equals cornerstones — you need both stones.

### F45 · Dimension

**Formula** — `dim V = # vectors in any basis`

**Meaning** — Every basis of a space has the same length — that unchanging count is the dimension.

**Picture** — 📏 height ruler + 🧱 every stone-row: Every valid stone-row of the room is measured and all rulers agree. *(Ruler-agreement trust)*

**Scene** (Height Rule) — You step from the Cornerstones to the Height Rule where every valid stone-row of the room is measured — all rulers agree: dim V = # vectors in any basis

**Hook** — Any basis works; the count never changes.

### F46 · Coordinates

**Formula** — `[x]B = (c₁,…,cₙ) with x = c₁b₁ + … + cₙbₙ`

**Meaning** — Relative to a basis, a vector is just its list of weights — the receipt that rebuilds it from the cornerstones.

**Picture** — 🧭 Explorer x + 📒 weight ledger: The Explorer trades street clothes for the weights that rebuild it from the stones. *(Receipt-in-hand clarity)*

**Scene** (Weight Ledger) — Leaving the Height Rule you reach the Weight Ledger where the Explorer x trades its street clothes for the weights that rebuild it from the cornerstones: [x]B = (c₁,…,cₙ) with x = c₁b₁ + … + cₙbₙ

**Hook** — A vector is its receipt: the weights that buy it back from the basis.

### F47 · Change of basis

**Formula** — `x = P_B [x]B`

**Meaning** — The basis matrix P_B is the portal that converts basis-weights into street coordinates.

**Picture** — 🚪 portal P_B + 📒 weight list: The weight-list steps through the portal and comes out wearing street coordinates. *(Doorway-threshold spark)*

**Scene** (Portal Frame) — You walk from the Weight Ledger into the Portal Frame where the weight-list steps through and comes out as street coordinates — x = P_B [x]B

**Hook** — Weights in, street vector out — P_B is the doorway.

### F48 · The twin-gate theorem

**Formula** — `n vectors in Rⁿ: spanning ⟺ independent ⟺ basis`

**Meaning** — For n vectors in n-dimensional space, holding any one of the three properties forces the other two.

**Picture** — 🚪 twin gates + 📐 Rⁿ room: The two gates that looked different turn out to be the same gate — pass one, pass all. *(Gate-collapse surprise)*

**Scene** (Twin-Gate Theorem) — Stepping from the Portal Frame to the Twin-Gate Theorem, the two gates that looked different turn out to be one gate: pass one and you have passed all — n vectors in Rⁿ: spanning ⟺ independent ⟺ basis

**Hook** — In Rⁿ one property buys all three — you only ever check one.

### F49 · Nullity

**Formula** — `nullity(A) = dim Null(A)`

**Meaning** — The nullity counts how many free directions fall into the sinkhole — the cistern's depth in dimensions.

**Picture** — 🛢️ cistern + 📏 rope measure: A rope is lowered into the sinkhole and its free depths are measured in directions. *(Depth-plummet focus)*

**Scene** (Cistern Depth) — You leave the Twin-Gate Theorem and lower a rope into the Cistern Depth, measuring how far the sinkhole runs: nullity(A) = dim Null(A)

**Hook** — Count the free variables — that is the cistern's depth.

### F50 · Row rank equals column rank

**Formula** — `row rank = column rank`

**Meaning** — The rows and the columns of the same matrix always produce the same rank — two lighthouses, one height.

**Picture** — 🗼 row lighthouse + 🗼 column lighthouse: Both lighthouses are measured side by side and match to the last lit floor. *(Twin-tower awe)*

**Scene** (Equal Heights) — Descending from the Cistern Depth you arrive at Equal Heights where the row-lighthouse and the column-lighthouse are measured side by side — identical to the last floor: row rank = column rank

**Hook** — The palace's quiet miracle: rows and columns always tie.

---

## Chapter 6 — 🧬 The Eigen Library

*Eigenvalues & diagonalization · F51 – F60 · walk in: From Equal Heights a reading-room door swings into the Favourite Arrow hall.*

Quiet stacks of charter plaques and favourite arrows: matrices come here to discover the directions they love most, to read their dials, and — at the Charter Plaque — to drink their own horoscopes.

### F51 · Eigenvalue equation

**Formula** — `Av = λv, v ≠ 0`

**Meaning** — An eigenvector is a direction the titan only stretches, never turns; λ is the stretch amount.

**Picture** — 🅰️ titan A + 🏹 favourite arrow + 🦎 λ: A spins its best-loved arrow and it returns on its own line, λ times taller. *(Favourite-direction delight)*

**Scene** (Favourite Arrow) — You step from Equal Heights into the Favourite Arrow hall where the Letter-Titan A spins its best-loved arrow — it comes out on its own line, λ times taller: Av = λv, v ≠ 0

**Hook** — A never turns its favourite arrow — it only scales it.

### F52 · Characteristic equation

**Formula** — `det(A − λI) = 0`

**Meaning** — λ is an eigenvalue exactly when shifting A by λ and squeezing kills its stretch — the cage flattens.

**Picture** — 🗜️ cage A − λI + 📉 dead stretch: A minus λ-times-the-monolith is squeezed until its stretch dies to zero. *(Flatten-to-find thrill)*

**Scene** (Polynomial Door) — You leave the Favourite Arrow at the Polynomial Door where A minus λ-times-the-monolith is squeezed flat until its cage stretch dies: det(A − λI) = 0

**Hook** — Hunt eigenvalues by flattening the shifted cage.

### F53 · Eigenspace

**Formula** — `Eλ = Null(A − λI)`

**Meaning** — Every eigenvector for λ, plus zero, falls down the same shaft: the null space of A − λI.

**Picture** — 🛢️ well + 🏹 arrows for λ: All arrows that λ favours slide down one shared shaft into the well. *(Shared-shaft belonging)*

**Scene** (Eigenspace Well) — Passing from the Polynomial Door you peer into the Eigenspace Well — every arrow that λ favours falls down the same shaft: Eλ = Null(A − λI)

**Hook** — Each eigenvalue owns its own well of directions.

### F54 · Triangular eigenvalues

**Formula** — `triangular: λ's are the diagonal entries`

**Meaning** — For a triangular cage the eigenvalues sit printed on the diagonal — no squeezing required.

**Picture** — 📐 triangular wall + 🦎 dials on diagonal: The cage's dials are read straight off the wall where they hang. *(Printed-answer relief)*

**Scene** (Diagonal Rampart) — You climb from the Eigenspace Well to the Diagonal Rampart where the triangular cage's dials sit right on the wall — read them off: triangular: λ's are the diagonal entries

**Hook** — Triangular cages print their eigenvalues on the wall.

### F55 · Determinant is the λ product

**Formula** — `det(A) = λ₁λ₂…λₙ`

**Meaning** — The cage's stretch is audited against the λ receipts — they always multiply to the same total.

**Picture** — 🗜️ stretch cage + 🦎 λ receipts: The λ receipts are run through the audit machine and multiply to the stretch. *(Audit-balanced trust)*

**Scene** (Volume Ledger) — You step from the Diagonal Rampart to the Volume Ledger where the cage's stretch is audited — the λ receipts multiply to the same total: det(A) = λ₁λ₂…λₙ

**Hook** — Volume equals the product of the stretches.

### F56 · Trace is the λ sum

**Formula** — `tr(A) = λ₁ + … + λₙ`

**Meaning** — The diagonal sum is double-entry booked against the λ column — the two books always balance.

**Picture** — 🔁 trace loop + 📒 λ ledger: The diagonal sum and the λ column are entered as twin ledgers and balance. *(Books-balance calm)*

**Scene** (Trace Ledger) — You leave the Volume Ledger and enter the Trace Ledger where the diagonal sum is double-entry booked against the λ column: tr(A) = λ₁ + … + λₙ

**Hook** — Diagonal sum equals λ sum — two books, one balance.

### F57 · Diagonalization

**Formula** — `A = PDP⁻¹`

**Meaning** — With n independent eigenvectors, the titan explodes into portal frame, dial board and undo-portal.

**Picture** — 🚪 portal P + 🎛️ dial D + 🪞 undo P⁻¹: The titan explodes on the assembly table into its three labelled parts. *(Assembly-floor awe)*

**Scene** (Dial Corridor) — You pass from the Trace Ledger into the Dial Corridor where the titan A explodes into the Portal frame P, the Dial board D of λ's, and the undo-portal P⁻¹: A = PDP⁻¹

**Hook** — Step in through P, read the dials, step back through P⁻¹.

### F58 · Powers via dials

**Formula** — `Aᵏ = PDᵏP⁻¹`

**Meaning** — Diagonalization turns a brutal k-fold product into k easy raises of the diagonal dials.

**Picture** — 🎛️ dials + 🛗 power chute: Powering the titan means powering only the dials — they rise like lift floors. *(Shortcut-elation)*

**Scene** (Power Chute) — You slide from the Dial Corridor down the Power Chute where powering the titan means powering only the dials — diagonal entries rise like lift floors: Aᵏ = PDᵏP⁻¹

**Hook** — Never multiply k times — just raise the dials.

### F59 · Inverse stretches reciprocally

**Formula** — `(A⁻¹)v = λ⁻¹v`

**Meaning** — Eigenvectors survive inversion unchanged; their eigenvalues flip to reciprocals.

**Picture** — 🪞 twin + 🏹 same arrow + 🦎 1/λ: The twin meets the favourite arrow and the stretch gauge swings to its reciprocal. *(Same-arrow comfort)*

**Scene** (Reciprocal Twin) — You step from the Power Chute to the Reciprocal Twin where the mirror twin meets the favourite arrow — the stretch flips to its reciprocal: (A⁻¹)v = λ⁻¹v

**Hook** — Same arrow, upside-down stretch.

### F60 · Cayley–Hamilton

**Formula** — `p_A(A) = 0`

**Meaning** — Every matrix satisfies its own characteristic polynomial — plug the machine into its own horoscope and it vanishes.

**Picture** — 📜 charter p_A + 🅰️ drinking A: The matrix drinks its own charter and collapses into the sinkhole. *(Self-fulfilling-awe)*

**Scene** (Charter Plaque) — You leave the Reciprocal Twin at the Charter Plaque where the matrix drinks its own characteristic polynomial and vanishes into the sinkhole: p_A(A) = 0

**Hook** — The matrix believes its own horoscope — plug A into p and get zero.

---

## Chapter 7 — 📐 The Right-Angle Cloister

*Inner products & orthogonality · F61 – F70 · walk in: The Charter Plaque corridor bends at a perfect right angle into the Dot Fountain.*

A cloister of square corners, fountains that measure, and lamps casting shadows on the walls. Every walkway here meets at exactly ninety degrees, and the ceiling only allows so much slant.

### F61 · Dot product

**Formula** — `u·v = u₁v₁ + … + uₙvₙ`

**Meaning** — Multiply matching components, then pour all the products into one basin.

**Picture** — ⛲ fountain + 🏹🏹 component pairs: Two arrows lay components side by side, multiply each pair, and toss the products into the basin. *(Pair-and-pour rhythm)*

**Scene** (Dot Fountain) — You step from the Charter Plaque into the Dot Fountain where two arrows lay their components side by side, multiply each pair and pour the products into the basin: u·v = u₁v₁ + … + uₙvₙ

**Hook** — Pair up, multiply, pour together.

### F62 · Dot as a 1×1 product

**Formula** — `u·v = uᵀv`

**Meaning** — Written as a product, the dot is one row meeting one column — the handshake that returns the same number.

**Picture** — 🪟 u turns row + 🅱️ v turns column: u turns sideways, v stands tall, and one shuttle pass computes the number you already knew. *(Handshake-click)*

**Scene** (Row-Column Handshake) — You leave the Dot Fountain at the Row-Column Handshake where u turns sideways, v stands tall, and one shuttle pass returns the same number: u·v = uᵀv

**Hook** — A row meets a column; the product is the number you already knew.

### F63 · Norm (length)

**Formula** — `‖v‖ = √(v·v)`

**Meaning** — Length is the square root of a vector dotted with itself — measure it against its own shadow.

**Picture** — 📏 calipers + ⚡ self-weld + 🕳️ root cave: The calipers close on v, take its self-dot, then dig down to the root. *(Root-dig resolve)*

**Scene** (Caliper Post) — Passing from the Row-Column Handshake to the Caliper Post, the calipers close on arrow v: take its self-dot, then dig to the root — ‖v‖ = √(v·v)

**Hook** — Self-dot first, root second — that is the ruler.

### F64 · Cauchy–Schwarz

**Formula** — `|u·v| ≤ ‖u‖‖v‖`

**Meaning** — The dot product paces toward the corner but can never touch the ceiling of both lengths multiplied.

**Picture** — 🚧 ceiling bar + ⚡ wandering dot: The dot product rises toward the slant ceiling and stops dead at the bar. *(Ceiling-struck hush)*

**Scene** (Slant Ceiling) — You step from the Caliper Post under the Slant Ceiling where the dot product paces toward the corner and can never touch the roof: |u·v| ≤ ‖u‖‖v‖

**Hook** — Alignment can only subtract — the ceiling is both lengths multiplied.

### F65 · Angle formula

**Formula** — `cosθ = (u·v)/(‖u‖‖v‖)`

**Meaning** — The protractor reads the angle straight from the gap the ceiling allows: dot divided by lengths.

**Picture** — 🎯 protractor θ + ⚡ dot + 📏 lengths: The arch protractor divides the ceiling gap and swings to the exact angle. *(Swing-to-true)*

**Scene** (Angle Arch) — You leave the Slant Ceiling beneath the Angle Arch where the arch's protractor reads the angle straight from the ceiling's gap: cosθ = (u·v)/(‖u‖‖v‖)

**Hook** — Dot over lengths — the protractor formula.

### F66 · Orthogonality test

**Formula** — `u ⊥ v ⟺ u·v = 0`

**Meaning** — Two arrows stand square exactly when the fountain between them runs dry.

**Picture** — 📐 right-angle corner + ⛲ dry fountain: The walls stand square precisely when the dot fountain drains to zero. *(Square-and-dry clarity)*

**Scene** (Right-Angle Corner) — You step from the Angle Arch into the Right-Angle Corner where the walls stand square exactly when the fountain runs dry: u ⊥ v ⟺ u·v = 0

**Hook** — Square equals zero dot — the driest test in the palace.

### F67 · Pythagoras for vectors

**Formula** — `u ⊥ v ⇒ ‖u+v‖² = ‖u‖² + ‖v‖²`

**Meaning** — Right-angled arrows obey the tiled theorem: the diagonal square fits exactly over the two leg squares.

**Picture** — 🧱 L-tiles + 📐 right triangle: A right triangle is tiled into the two leg-squares and the hypotenuse square fits exactly. *(Tile-click satisfaction)*

**Scene** (L-Tile Floor) — You walk from the Right-Angle Corner over the L-Tile Floor where a right triangle is tiled into the two leg-squares — the hypotenuse square fits exactly: u ⊥ v ⇒ ‖u+v‖² = ‖u‖² + ‖v‖²

**Hook** — Right angle means squares add — the floor proves it.

### F68 · Projection onto a line

**Formula** — `proj_w u = (u·w)/(w·w) · w`

**Meaning** — The shadow of u on w is w scaled by how much u leans along it — the ratio of welds.

**Picture** — 💡 lamp + 🏹 u + 📏 line w: u is thrown against line w and its shadow is stamped along w at the weld-ratio scale. *(Shadow-stamp thud)*

**Scene** (Lamp Post) — You leave the L-Tile Floor at the Lamp Post where u is thrown against line w and its shadow is stamped along w, scaled by the ratio of welds: proj_w u = (u·w)/(w·w) · w

**Hook** — Ratio of welds, times w — the shadow formula.

### F69 · Orthogonal decomposition

**Formula** — `u = proj_w u + z, z ⊥ w`

**Meaning** — Every arrow splits cleanly into its shadow plus a piece standing square off the line.

**Picture** — 🌞 shadow + 📐 rising z: Each arrow divides into its shadow and a perpendicular leftover rising off the line. *(Clean-split relief)*

**Scene** (Shadow Line) — You step from the Lamp Post along the Shadow Line where every arrow splits cleanly into its shadow and a perpendicular z rising off the line: u = proj_w u + z, z ⊥ w

**Hook** — Shadow plus right-angle leftover — the split is always clean.

### F70 · Orthogonal complement

**Formula** — `W⊥ = {v : v·w = 0 ∀ w ∈ W}`

**Meaning** — The complement gathers every arrow that echoes back as zero from every wall of W.

**Picture** — 📢 voices + 🧱 walls of W: Every voice that echoes zero from all of W's walls is collected into one room. *(Echo-zero hush)*

**Scene** (Echo Chamber) — You leave the Shadow Line into the Echo Chamber where every voice that echoes back as zero from all of W's walls is collected: W⊥ = {v : v·w = 0 ∀ w ∈ W}

**Hook** — Zero echo from every wall — that is the complement.

---

## Chapter 8 — 🌞 The Shadow Workshop

*Orthonormal bases, Gram–Schmidt & least squares · F71 – F80 · walk in: From the Echo Chamber a trapdoor lifts into the Guard of Honor.*

A sunlit workshop of guards, chisels and balance tables: raw arrows are straightened into a guard of honour, and impossible loads are fitted with the best possible answer.

### F71 · Orthonormal set

**Formula** — `uᵢ·uⱼ = 0 (i≠j), ‖uᵢ‖ = 1`

**Meaning** — A perfect guard: every soldier square to every other, and every soldier exactly one guard-tall.

**Picture** — 👑 guard rows + 📐 square + 📏 unit: The guard clicks into place — square to each other, size one, no exceptions. *(Click-into-place pride)*

**Scene** (Guard of Honor) — You step from the Echo Chamber into the Guard of Honor where every soldier stands square to every other and exactly one guard-tall: uᵢ·uⱼ = 0 (i≠j), ‖uᵢ‖ = 1

**Hook** — Square to each other, size one — the perfect guard.

### F72 · Transpose is inverse for Q

**Formula** — `QᵀQ = I`

**Meaning** — For a guard-matrix the mirror does the twin's job for free — transpose equals inverse.

**Picture** — 👑 guard Q + 🪟 mirror + 🗿 monolith: The guard passes its own mirror through itself and the turnstile clicks to the blank monolith. *(Free-servant delight)*

**Scene** (Turnstile Gate) — You leave the Guard of Honor at the Turnstile Gate where the guard-matrix Q passes its mirror through itself and the turnstile clicks to the blank monolith: QᵀQ = I

**Hook** — Q's mirror does the twin's job for free — no inversion required.

### F73 · Projection via Q

**Formula** — `proj_W u = QQᵀu`

**Meaning** — Send u out through the mirror and back through the guard: it lands as its shadow in W.

**Picture** — 👑 Q + 🪟 Qᵀ + 🏹 u: u is swept behind the curtain by the mirror and brought back, landing as its shadow. *(Curtain-sweep grace)*

**Scene** (Shadow Curtain) — Passing from the Turnstile Gate to the Shadow Curtain, u is swept behind the curtain by Q's mirror and brought back — landing as its shadow in W: proj_W u = QQᵀu

**Hook** — Out through the mirror, back through the guard — the shadow lands.

### F74 · Gram–Schmidt

**Formula** — `uₖ = vₖ − Σⱼ<k proj_uⱼ vₖ`

**Meaning** — Each new arrow has every older shadow chiselled off it until it stands square alone.

**Picture** — 🔨 chisel + 💡 old shadows: Old projections are chiselled away one by one until the arrow stands square. *(Chisel-shaving focus)*

**Scene** (Chisel Line) — You step from the Shadow Curtain to the Chisel Line where each new arrow has every older shadow chiselled off it until it stands square: uₖ = vₖ − Σⱼ<k proj_uⱼ vₖ

**Hook** — Chisel off the old shadows — order matters, left to right.

### F75 · QR factorization

**Formula** — `A = QR`

**Meaning** — Any raw plate splits into the guard Q (directions) and the upper ramp R (weights).

**Picture** — 👑 guard Q + 📈 ramp R: The raw plate A is split on the factory bench into guard and ramp. *(Two-part unpacking)*

**Scene** (Ramp Factory) — You leave the Chisel Line at the Ramp Factory where the raw plate A is split into the guard Q and the upper ramp R: A = QR

**Hook** — Guard holds the directions; ramp holds the weights.

### F76 · Normal equations

**Formula** — `AᵀAx̂ = Aᵀb`

**Meaning** — The unreachable load is caught by Aᵀ and the best answer x̂ is where both pans settle level.

**Picture** — 🛒 unreachable b + 🪞 Aᵀ catch + ⚖️ table: Aᵀ catches the thrown load and both pans of the balance table settle level. *(Pans-level settle)*

**Scene** (Balance Table) — You step from the Ramp Factory to the Balance Table where the unreachable load b is caught by Aᵀ and both pans settle level: AᵀAx̂ = Aᵀb

**Hook** — Catch the load with Aᵀ, then let the pans balance.

### F77 · Least-squares solution

**Formula** — `x̂ = (AᵀA)⁻¹Aᵀb`

**Meaning** — When the columns are independent, the best weights come from undoing AᵀA and applying it to the caught load.

**Picture** — 🪞 twin of AᵀA + 🛒 caught load: The twin of AᵀA undoes the catch and stamps the best-fitting weights. *(Best-fit stamp)*

**Scene** (Best-Fit Desk) — You leave the Balance Table at the Best-Fit Desk where the twin of AᵀA undoes the catch and stamps the best weights: x̂ = (AᵀA)⁻¹Aᵀb

**Hook** — Undo the normal equation — but only if AᵀA has a twin.

### F78 · Residual falls in the sinkhole

**Formula** — `Aᵀ(b − Ax̂) = 0`

**Meaning** — At the best fit the leftover b − Ax̂ is square to every column — Aᵀ hears nothing from it.

**Picture** — 💧 leftover + 🛢️ sinkhole of Aᵀ: The leftover is dropped and Aᵀ hears nothing: it fell square into the sinkhole. *(Zero-echo completion)*

**Scene** (Sinkhole Test) — You step from the Best-Fit Desk to the Sinkhole Test where the leftover b − Ax̂ is dropped — Aᵀ hears nothing: it fell square into the sinkhole: Aᵀ(b − Ax̂) = 0

**Hook** — No echo means the fit is finished.

### F79 · Projection is idempotent

**Formula** — `P² = P`

**Meaning** — Pressing the shadow-plate once already flattens it — a second press changes nothing.

**Picture** — 🔨 double press + 🌞 shadow plate: The shadow-plate is pressed twice and the second press meets no resistance at all. *(Second-press nothingness)*

**Scene** (Double Press) — You leave the Sinkhole Test at the Double Press where pressing the shadow-plate once already flattens it — a second press changes nothing: P² = P

**Hook** — Shadows do not double-stamp.

### F80 · Cramer's rule

**Formula** — `xᵢ = det(Aᵢ)/det(A)`

**Meaning** — Read each unknown off its own card: swap in the load column, divide the two cage stretches.

**Picture** — 🗜️ cages Aᵢ, A + 🃏 swap cards: One card per unknown: the i-th column is swapped for the load, then the stretches divide. *(Card-flip exactness)*

**Scene** (Cramer's Slips) — You walk from the Double Press to Cramer's Slips where each unknown is read off its own card: swap the i-th column for the load, divide the two stretches — xᵢ = det(Aᵢ)/det(A)

**Hook** — One card per unknown — swap column i, divide the cages.

---

## Chapter 9 — ⚖️ The Symmetry Rotunda

*Symmetric matrices & quadratic forms · F81 – F90 · walk in: The Cramer's Slips desk opens onto the polished floor of the Symmetry Dome.*

A balanced rotunda where symmetric titans unfold into guards and dials, marbles roll in terrain bowls, and two pans always hang level. The calmest hall in the palace — and the most exact.

### F81 · Spectral theorem

**Formula** — `A = Aᵀ ⟹ A = QDQᵀ`

**Meaning** — Every real symmetric titan unfolds under the dome into a perfect guard-frame and dials.

**Picture** — ⚖️ symmetric A + 👑 Q + 🎛️ D: The symmetric titan unfolds into guard-frame, dials, and its own reverse frame. *(Dome-unfolding awe)*

**Scene** (Symmetry Dome) — You step from Cramer's Slips into the Symmetry Dome where a symmetric titan unfolds under the dome into a perfect guard-frame and dials: A = Aᵀ ⟹ A = QDQᵀ

**Hook** — Symmetry buys the cleanest diagonalization in the palace.

### F82 · Real eigenvalues

**Formula** — `A symmetric ⇒ λ ∈ ℝ`

**Meaning** — Symmetric matrices ring only real eigenvalues — no ghost tones in this rotunda.

**Picture** — 🔔 real bells + 🦎 λ: Every bell rings out as a real number; ghost tones cannot sound here. *(Clear-bell honesty)*

**Scene** (Real Bells) — You leave the Symmetry Dome at the Real Bells where every eigenvalue rings out as a real number — no ghost tones: A symmetric ⇒ λ ∈ ℝ

**Hook** — The bells only ring real.

### F83 · Orthogonal diagonalization

**Formula** — `A = QDQᵀ, Qᵀ = Q⁻¹`

**Meaning** — For symmetric matrices the eigen-frame is orthonormal — the portal's twin is its own mirror.

**Picture** — 👑 Q + 🪟 Qᵀ = Q⁻¹ + 🎛️ D: The portal's mirror and its twin turn out to be the same servant, bowing both ways. *(Twin-mirror reverence)*

**Scene** (Twin Spires) — You walk from the Real Bells between the Twin Spires where the portal frame's twin is its own mirror: stepping in is stepping out reversed — A = QDQᵀ, Qᵀ = Q⁻¹

**Hook** — In the symmetric world, mirror and twin are the same servant.

### F84 · Quadratic form

**Formula** — `q(x) = xᵀAx`

**Meaning** — The terrain function scores a direction x: choose the slope, and the marble's height answers.

**Picture** — 🎱 marble + 🧱 terrain A + 🧭 direction x: The marble rolls the direction x picks and the bowl's height answers back. *(Roll-and-answer play)*

**Scene** (Marble Bowl) — You step from the Twin Spires into the Marble Bowl where the Explorer's direction feeds the terrain function and the marble's height answers: q(x) = xᵀAx

**Hook** — The bowl is the formula — x chooses the slope it rolls on.

### F85 · Positive definite test

**Formula** — `A positive definite ⟺ all λ > 0`

**Meaning** — A form holds water exactly when every dial reads positive — no negative λ anywhere.

**Picture** — 🥣 water bowl + 🦎 all-positive λ: Every dial is checked and the well holds every drop poured in. *(Water-holding trust)*

**Scene** (Upward Well) — You leave the Marble Bowl at the Upward Well where every dial reads positive and the well holds every drop: A positive definite ⟺ all λ > 0

**Hook** — All λ up equals water held — the bowl never spills.

### F86 · Sylvester's criterion

**Formula** — `leading minors > 0 ⇒ positive definite`

**Meaning** — Check the corner-stones in order: every leading principal minor bright means the bowl is positive definite.

**Picture** — 🧱 leading minors + 🕯️ ordered steps: Each step's corner-stone is inspected in order and every one reads bright. *(Step-by-step assurance)*

**Scene** (Cornerstone Steps) — You climb from the Upward Well to the Cornerstone Steps where each step's corner-stone is checked in order — every one bright: leading minors > 0 ⇒ positive definite

**Hook** — Walk the steps in order — a dark stone anywhere stops you.

### F87 · Rayleigh quotient

**Formula** — `R(x) = xᵀAx / xᵀx`

**Meaning** — The form's average stretch on direction x — swing it and its peaks and valleys are the eigenvalues.

**Picture** — 🎡 pendulum + ⚖️ ratio: The pendulum's average height swings as the ratio of bowl-height to length-squared. *(Swinging-measure play)*

**Scene** (Pendulum Range) — You step from the Cornerstone Steps to the Pendulum Range where the average height over direction x swings as the ratio: R(x) = xᵀAx / xᵀx

**Hook** — Swing the quotient — its peaks and valleys are the λ's.

### F88 · Spectral decomposition

**Formula** — `A = λ₁q₁q₁ᵀ + … + λₙqₙqₙᵀ`

**Meaning** — The titan splits into one rank-one painted band per guard-direction, each carrying its eigenvalue.

**Picture** — 🌈 λ bands + 👑 guards q: One band per eigenvector peels off the prism, painted its eigenvalue. *(Band-peel spectacle)*

**Scene** (Prism Bands) — You leave the Pendulum Range at the Prism Bands where the titan splits into one painted band per guard-direction, each carrying its λ: A = λ₁q₁q₁ᵀ + … + λₙqₙqₙᵀ

**Hook** — One band per eigenvector, painted its eigenvalue.

### F89 · Signature

**Formula** — `signature = (p, q) = (#λ>0, #λ<0)`

**Meaning** — Count the λ's on the positive pan and the negative pan — that pair is the terrain's unchangeable shape.

**Picture** — ⚖️ two pans + 🦎 λ weights: The λ weights are sorted onto two pans and each side is counted aloud. *(Counted-balance calm)*

**Scene** (Balance Weights) — You walk from the Prism Bands to the Balance Weights where the λ's are sorted onto two pans — count each side: signature = (p, q) = (#λ>0, #λ<0)

**Hook** — Count the pans: the signs are the terrain's true shape.

### F90 · Positive semidefinite

**Formula** — `xᵀAx ≥ 0 for all x ⟺ all λ ≥ 0`

**Meaning** — The marble never falls below the floor: no negative dip anywhere means no negative eigenvalue.

**Picture** — 🥣 floor-holding bowl + 🦎 λ ≥ 0: The marble rolls every direction and never dips below the floor. *(Floor-held calm)*

**Scene** (Water Bowl) — You step from the Balance Weights into the Water Bowl where the marble never falls below the floor and every dial reads zero-or-up: xᵀAx ≥ 0 for all x ⟺ all λ ≥ 0

**Hook** — The floor holds everywhere — zero dips allowed.

---

## Chapter 10 — 🛰️ The SVD Observatory

*SVD, linear maps & the four subspaces · F91 – F100 · walk in: An express lift from the Water Bowl climbs to the Three-Prism Gate.*

The palace's high observatory: every matrix is refracted through the three-prism gate into rotation, stretch and rotation again — and from the Four-Axis Finale you can see all four halls braced square against each other.

### F91 · Singular value decomposition

**Formula** — `A = UΣVᵀ`

**Meaning** — Every matrix — invertible or not — splits into a rotation, a stretch, and a rotation back.

**Picture** — ⬆️ upright U + 🧺 scoreboard Σ + ⬇️ turntable V: The titan is refracted through the three-prism gate into turn, stretch, turn-back. *(Prism-refraction awe)*

**Scene** (Three-Prism Gate) — You leave the Water Bowl and take the lift to the Three-Prism Gate where the titan is refracted into an upright frame U, a scoreboard Σ of stretches, and a velvet turntable V: A = UΣVᵀ

**Hook** — Turn, stretch, turn back — every matrix has this receipt.

### F92 · Singular values

**Formula** — `σᵢ = √(eigenvalues of AᵀA)`

**Meaning** — Square the machine, read its dials, take the roots: those are the gauge readings σ.

**Picture** — 🪞 mirror machine AᵀA + 📈 gauges σ: Each gauge is calibrated by squaring the machine and rooting its dials. *(Calibration-click)*

**Scene** (Stretch Gauges) — You step from the Three-Prism Gate to the Stretch Gauges where each gauge is calibrated by squaring the machine and reading its dials' roots: σᵢ = √(eigenvalues of AᵀA)

**Hook** — Square the machine, take the roots — the gauges light up.

### F93 · Rank counts live gauges

**Formula** — `rank(A) = # {σᵢ > 0}`

**Meaning** — The lighthouse height is exactly how many singular-value gauges read above zero.

**Picture** — 🗼 rank + 📈 live gauges: Every gauge above zero is ticked as one lit floor. *(Tallying-light focus)*

**Scene** (Light Count) — You leave the Stretch Gauges at the Light Count where every gauge reading above zero is one lit floor: rank(A) = # {σᵢ > 0}

**Hook** — Count the non-zero gauges.

### F94 · The mirror machine's dials

**Formula** — `AᵀA = VΣ²Vᵀ`

**Meaning** — AᵀA shares the turntable V with the SVD and its eigenvalues are the squared gauges.

**Picture** — 🪞 AᵀA + ⬇️ V + 📈 Σ²: Feeding A through its own mirror builds the turntable's eigen-machine with squared dials. *(Machine-within-machine awe)*

**Scene** (Mirror Machine) — You walk from the Light Count to the Mirror Machine where feeding A through its own mirror builds the velvet turntable's eigen-machine: AᵀA = VΣ²Vᵀ

**Hook** — The mirror machine squares the gauges — same turntable V.

### F95 · Pseudoinverse

**Formula** — `A⁺ = VΣ⁺Uᵀ`

**Meaning** — The twin A never had: invert the live gauges, ignore the dead ones — the best possible undo.

**Picture** — 🔑 phantom key + 📈 Σ⁺ gauges: The twin is cut anyway: zero gauges become zero slots in the key. *(Phantom-servant loyalty)*

**Scene** (Phantom Key) — You step from the Mirror Machine to the Phantom Key where the twin A never had is cut anyway — zero gauges become zero slots: A⁺ = VΣ⁺Uᵀ

**Hook** — The twin for matrices that have no twin.

### F96 · Best rank-k approximation

**Formula** — `min_{rank ≤ k} ‖A − B‖ = σₖ₊₁`

**Meaning** — Chop the matrix after gauge k: the closest rank-k stand-in misses by exactly the next gauge.

**Picture** — ✂️ rank-k chop + 📈 next gauge: The crowd tries every rank-k stand-in and the error floor is read off the next gauge. *(Floor-of-error certainty)*

**Scene** (Best-Rank Stage) — You leave the Phantom Key at the Best-Rank Stage where the crowd tries every rank-k stand-in and the error floor is read off the next gauge: min_{rank ≤ k} ‖A − B‖ = σₖ₊₁

**Hook** — Chop after gauge k — the leftover error is gauge k+1.

### F97 · Rank–nullity for maps

**Formula** — `dim ker T + dim im T = n`

**Meaning** — The sinkhole room and the image room always share the doors of one n-room house.

**Picture** — ⚙️ map T + 🛢️ ker room + 🖼️ im room: The two rooms are measured together and always fill the whole house exactly. *(House-filling fit)*

**Scene** (Two Rooms) — You walk from the Best-Rank Stage into the Two Rooms where the sinkhole room and the image room always share the doors of one n-room house: dim ker T + dim im T = n

**Hook** — The same rank–nullity theorem — wearing a map's clothes.

### F98 · Matrix of a linear map

**Formula** — `[T(v)] = [T] · [v]`

**Meaning** — Once bases are chosen, a linear map stops being abstract and becomes plain matrix multiplication.

**Picture** — ⚙️ map T + 📋 table [T] + 🗣️ coordinate speech: A vector's speech is interpreted through the map's table and answered in the same language. *(Translation-click)*

**Scene** (Translator Booth) — You step from the Two Rooms into the Translator Booth where a vector's speech is interpreted through the map's table: [T(v)] = [T] · [v]

**Hook** — A map is a matrix wearing a basis.

### F99 · Similarity

**Formula** — `A = P⁻¹BP ⇒ spec(A) = spec(B)`

**Meaning** — Two titans wearing each other's coordinates share the same eigenvalue collection — only the wardrobe differs.

**Picture** — 🚪 portal P⁻¹BP + 🦎 shared spectrum: The titans swap coordinates and the λ collection on the shelf never changes. *(Wardrobe-swap calm)*

**Scene** (Twin Gallery) — You leave the Translator Booth in the Twin Gallery where two titans wear each other's coordinates — the λ collection never changes: A = P⁻¹BP ⇒ spec(A) = spec(B)

**Hook** — Same spectrum, different wardrobe.

### F100 · The four subspaces

**Formula** — `Null(Aᵀ) = Col(A)⊥`

**Meaning** — The palace's four halls brace square against each other: the left-null room is exactly perpendicular to the parade ground.

**Picture** — 🏛️ four halls + 📐 right angle: The four halls lock into place braced at exact right angles, closing the palace. *(Final-brace triumph)*

**Scene** (Four-Axis Finale) — You arrive from the Twin Gallery at the Four-Axis Finale where the palace's four halls are braced square against each other — the left-null room stands exactly perpendicular to the parade ground: Null(Aᵀ) = Col(A)⊥

**Hook** — The palace closes on a right angle: columns square to the left-null room.

---

*End of notebook. To lock the formulas in, walk **The Linear Algebra Palace** in the app: Map → Walk → Drill.*
