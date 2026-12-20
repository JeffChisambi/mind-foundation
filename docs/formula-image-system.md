# The Formula Image System

**A Major System for mathematics: turning formulas into images.**

The Major System converts digits → consonant sounds → words → pictures, so abstract
numbers become things you can see, move, and collide. The Formula Image System does
the same job for *formulas*: symbol and structure → fixed picture → one vivid scene you
can replay left-to-right and read the equation back out of.

---

## 1. Why it works

| | Major System | Formula Image System |
|---|---|---|
| Input | a number (`1728`) | a formula (`det(AB) = det(A)·det(B)`) |
| Stable code | digit → sound (`1=t, 7=k, 2=n, 8=t`) | symbol → picture (`det` → stretching cage) |
| Unit of memory | a **word** ("tin can") | a **scene** (two cages woven, one stretch) |
| Composition | words collide into images | actors collide under operator-verbs |
| Recall chain | digit → sound → word | stage → cast → action → gate → symbols |
| Law | concrete beats abstract, absurdity sticks | same |

Two facts make it work:

1. **Formulas are sentences.** Every formula has a grammar — *subject, verb, object,
   result*. A scene simply acts that sentence out.
2. **Pictures are stable, prose is not.** You can forget the wording of a definition and
   still keep the picture of it forever.

---

## 2. The Cast — every symbol gets one picture (forever)

Once a symbol gets its picture, it never changes. Cross-formula reuse is the whole point:
the same mirror that inverts a matrix also undoes a power, also undoes a product.

### 2.1 Constants & special numbers

| Symbol | Picture | Why |
|---|---|---|
| `0` | **hole / donut** | nothing, emptiness you can fall into |
| `1` | **lone walker** | a single unit, one of everything |
| `I` | **blank monolith** (identity) | perfectly plain, does nothing to anything |
| `e` | **money tree sprouting** | compound growth, the forever-sprout |
| `π` | **pie / arch** | the classic slice-and-arch |
| `∞` | **ouroboros ring** | no end to come back to |
| `i` | **mirror ghost** | exists only in reflection (imaginary) |

### 2.2 Operators — every operator is a **verb**

| Symbol | Picture (the verb) | Reads as |
|---|---|---|
| `+` | **pancake stack** (onto one cart) | "stack onto" |
| `−` | **chisel slice** | "cut off" |
| `×` | **spinning shuttle** (loom cross) | "spin through each other" |
| `·` | **spot-weld flash** | "weld here" |
| `÷` | **splitting fence** | "divide the field" |
| `^n` | **rocket with n floors** | "launch up n storeys" |
| `√` | **root cave** | "dig down to the root" |
| `Σ` | **gathering basket** | "collect them all" |
| `Π` | **factory conveyor** | "run through the line" |
| `∫` | **winding ribbon road** | "follow the ribbon end to end" |
| `∂` | **peeling layer** | "peel one variable at a time" |
| `⁻¹` | **mirror twin** | "the one that undoes you" |
| `ᵀ` | **diagonal mirror** | "flip across the mirror line" |
| `⟹`, `→` | **throw-portal** | "throws you out the other side" |
| `⟺` | **double door** | "works both ways" |
| `≠` | **barred gate** | "locked, no" |
| `≤`, `≥` | **half-gate (one bar up)** | "allowed up to here" |
| `∈` | **stepping through a door** | "lives inside" |
| `⊥` | **right-angle corner** | "square against" |
| `‖·‖` | **calipers** | "measure the length of" |

### 2.3 Variables — the actors

| Symbol | Picture | Role |
|---|---|---|
| `x` | **the Explorer** (X marks the spot) | the unknown you are hunting |
| `y` | **the Sidekick** at the forked path | the second unknown |
| `z` | **the Sleeper** | the quiet third unknown |
| `t` | **ticking Clock** | time parameter |
| `v, w, u` | **arrow-creatures** (quiver arrows) | vectors, they point and march |
| `A, B` | **Letter-Titans** (giant A/B-shaped machines) | matrices, factories with gears |
| `b` | **the Bearer** (cart of load) | the right-hand side, the cargo |
| `P` | **Portal frame** | change-of-coordinates gateway |
| `Q` | **Guard of honor** (perfectly aligned rows) | orthonormal basis soldiers |
| `λ` | **tuning-fork Lizard** | eigenvalue, the stretch amount |
| `σ` | **stretch gauge** | singular value |
| `θ` | **target** (angle to hit) | the angle |
| `c₁…cₖ` | **ballast bags** (weights) | the coefficients |
| `k, n` | **Tallier** (clicker) | counters, dimensions |
| `T` | **gear-machine** | a linear map |

### 2.4 Objects — the recurring cast of the palace

| Formula object | Picture | Note |
|---|---|---|
| `det(A)` | **stretch cage** (rubber cage that scales areas/volumes) | det = how much the cage stretches |
| `A⁻¹` | **Mirror Twin** | same picture as `⁻¹` — one image, forever |
| `rank(A)` | **lighthouse height** (how many lit floors) | |
| `Null(A)` | **sinkhole / cistern** | everything that falls to zero |
| `Col(A)` | **parade ground** (the columns marching) | |
| `span` | **tent canopy** over its poles | |
| basis | **cornerstones** | |
| eigenvector `v` | **favourite-arrow carrier** (the direction A loves) | |
| `proj_w u` | **lamp shadow** cast on line w | |
| orthonormal set | **guard of honor** (equal height, right angles) | |
| `Q` | same guard — `QᵀQ = I` means the guard never slouches | |
| least squares | **averaging net** catching thrown loads | |
| quadratic form | **marble on a terrain bowl** | |
| positive definite | **bowl that holds water** (opens upward) | |
| SVD | **three-prism machine** (Upright frame, Scoreboard, Velvet turntable) | |
| elementary matrix | **one lever-pull** | |
| `LU` | **two-stage ramp** (L ladder, U upper ramp) | |

### 2.5 The calculus cast (same pictures, new actors)

Calculus reuses every picture above and adds a small cast:

| Symbol | Picture | Reads as |
|---|---|---|
| `∫` | **winding ribbon road** | "unroll the ribbon from a to b" |
| `d/dx`, `f'` | **the differentiator prism** — squeezes Δx down to a single spark | "squeeze the step until it becomes the slope" |
| `dx`, `Δx` | **one tiny tread** on the ribbon / one spark of the step | "one step this small" |
| `lim` | **the approaching doorway** — you may stand *in* it, never *on* it | "get arbitrarily close" |
| `F` (antiderivative) | **the parent of f** — the shadow that produced f (`F' = f`) | "the thing whose echo is f" |
| `C` | **the constant ghost** — free to drift, pinned by one condition | "one unknown height, fixed by one data point" |
| `f''` | **the smile-meter** (positive = smile up, negative = frown) | "which way does the bowl face" |
| `eˣ` | **the evergreen sprout** — the only plant that is its own shadow | "growth equal to itself" |
| `aₙ` / `Σaₙ` | **beads on an infinite string** / beads poured into the gathering basket | "count the beads forever" |
| `Rₙ`, error | **the leftover scrap** after n cuts | "what the approximation missed" |

**Recipe note — the Fundamental Theorem is Recipe 3 (Machine) run backwards twice:**
the area-machine `∫_a^x f` and the squeeze-machine `d/dx` are inverses of each other —
build the scene as two machines on one conveyor, each undoing the other.

---

---

## 3. The Grammar — five slots of every scene

Read any formula **left to right** as a sentence; build the scene in the same order:

```
 STAGE (LHS)      GATE        ACTION           CAST / PAYOFF (RHS)
┌──────────┐   ┌─────┐   ┌──────────────┐   ┌──────────────────────┐
│ det(AB)  │ = │ ⚖️  │   │ woven cages  │   │ det(A) · det(B)      │
│ stretch  │   │gate │   │ stretch once │   │ stretch A × stretch B│
└──────────┘   └─────┘   └──────────────┘   └──────────────────────┘
   what          the        what happens        who it happens to /
 (the subject)  balance     (the verb)          what falls out
```

- **Stage** — what the formula is *about* (the protagonist object).
- **Gate** — `=` is a balance gate: whatever passes through must weigh the same on both sides.
- **Action** — operators are verbs; do them in order, left to right.
- **Cast** — operands are actors with fixed pictures.
- **Payoff** — the right side is the *result image*; it must land as a snap, not a restatement.

---

## 4. Six scene recipes (match the formula's shape)

| Recipe | Formula shape | Scene template |
|---|---|---|
| **1. Workbench** (definition) | `X = …` | X's workshop; its parts laid out on the bench |
| **2. Balance** (equation) | `LHS = RHS` | both sides weighed at the equals-gate; the heavy insight is *why* they balance |
| **3. Machine** (map/transform) | `T(x) = …`, `→` | input on the conveyor, machine runs, output out the other side |
| **4. Assembly** (decomposition) | `A = PDP⁻¹`, `A = LU`, SVD | the object *explodes* into labelled parts on the assembly table |
| **5. Fence** (bound/inequality) | `≤`, `≥` | a fence/ceiling: the quantity paces up to the bar and stops |
| **6. Chain rule** (product rule for objects) | `f(A·B) = f(A)·f(B)` | two objects run the line together; their effects multiply at the end |

---

## 5. The laws of vividness

1. **Concrete over abstract.** Never "the determinant is multiplicative" — always *the
   stretch cage's stretch multiplies*.
2. **One picture per symbol, forever.** Stability beats cleverness. If `⁻¹` is a mirror
   today, it is a mirror in 20 years.
3. **Absurd scale and collision.** A Letter-Titan wearing the Bearer's cart as a hat
   sticks; a polite sentence does not.
4. **Sensory detail + emotion.** Sound, smell, texture — and *why it feels* (relief,
   dread, smugness). Emotion is the glue (same reason the Major System's scenes are
   outrageous).
5. **Every scene has a verb.** Static pictures fade; things that *move* persist.
6. **End with the formula, verbatim.** The scene always snaps shut with the real
   symbols written out — that's the bridge back to paper.
7. **Chain the loci.** Each scene physically starts at the previous scene's location
   (you walk in through its door) — locations give you the *order* of the formulas.

---

## 6. The recall protocol (4 beats → speak the symbols)

To produce a formula from memory:

1. **Name the stage** — which hall, which object ("the stretch cage's hall" → det).
2. **Call the cast** — which actors are on stage (A, B → two titans/cages).
3. **Run the action** — replay the verb left to right (woven → stretched → product).
4. **Snap the gate** — the equals-gate closes; say the symbols as they land.

Then check: *does the sentence you can say equal the picture you can see?* If yes, write
it down — that's the formula.

**Production drills:** show the scene → write the formula (hardest, do these last).
**Recognition drills:** show the formula → name its recipe and cast (fast warm-up).

---

## 7. Worked examples

### `A⁻¹A = I` — Recipe: Balance
> The **Mirror Twin** `A⁻¹` walks up to its original `A` at the **equals-gate** and they
> shake hands — the handshake annihilates both into the **blank monolith** `I`: a
> perfectly plain pillar that does nothing to anything. `A⁻¹A = I`
>
> Chain: Mirror Vault → 🪞A⁻¹ + 🔤A → handshake at the gate → `A⁻¹A = I`

### `det(AB) = det(A)·det(B)` — Recipe: Chain rule
> Two **stretch cages** A and B are fed into the **loom** together, woven into one big
> cage. The loom stretches a square by `det(AB)` — and that total stretch is exactly
> cage A's stretch times cage B's stretch. `det(AB) = det(A)·det(B)`
>
> Hook: cages never *add* their stretch; they **multiply** it.

### `Av = λv` — Recipe: Machine
> The Letter-Titan **A** grabs its favourite **arrow-creature** `v` and spins it in the
> machine — `v` comes out walking along *its own line*, just `λ` times taller. A
> doesn't turn `v`, only stretches it: that's why `v` is *eigen* (own) and `λ` is the
> stretch amount. `Av = λv, v ≠ 0`

### `A = PDP⁻¹` — Recipe: Assembly
> The titan `A` **explodes** on the assembly table into three labelled parts: the
> **Portal frame** `P` (step into the eigen-coordinates), the **Dial** `D` (all the λ's
> along the diagonal — nothing to do but watch the dials), and the **undo-portal**
> `P⁻¹` (step back out). `A = PDP⁻¹`
>
> Hook: the portal is always entered *twice, in opposite order* — out, do the easy
> thing, back in.

### `AᵀAx̂ = Aᵀb` — Recipe: Balance (least squares)
> You can't reach the load `b` exactly, so you throw it at the machine `A` and catch
> the **lamp-shadow** with `Aᵀ`. At the best spot `x̂` the catch is *perfectly
> balanced* on both sides of the gate — and the leftover `b − Ax̂` has fallen
> completely into `Aᵀ`'s sinkhole (it's orthogonal to every column). `AᵀAx̂ = Aᵀb`

---

## 8. Where it's used

- **Linear Algebra Palace** — 100 formulas, one scene each, built strictly with this
  system (see `src/math/data/linearAlgebraPalace.ts`, notebook in
  `docs/linear-algebra-notebook.md`).
- **Calculus Palace** — 100 formulas, one scene each, using the calculus cast above
  (see `src/math/data/calculusPalace.ts`, notebook in `docs/calculus-notebook.md`).
- Any formula you meet elsewhere: run the 4-beat protocol once, write the scene in the
  margin, and the formula is yours.
