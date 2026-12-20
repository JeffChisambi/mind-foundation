# Calculus Notebook — 100 Formulas

> A chapter-by-chapter notebook of the core calculus formulas (limits through Taylor series), each paired with its picture from the [Formula Image System](formula-image-system.md). Generated from `src/math/data/calculusPalace.ts` — the same content that powers **The Calculus Palace** in the app (Math → Calculus Palace).

| Chapter | Hall | Formulas |
|---|---|---|
| 1. Limits & continuity | 🚪 The Gate of Approaches | C01 – C10 |
| 2. Derivative rules | ⚙️ The Differentiation Engine | C11 – C20 |
| 3. Transcendental derivatives | 🌊 The Transcendental Gardens | C21 – C30 |
| 4. Applications of derivatives | 📈 The Slope Observatory | C31 – C40 |
| 5. Antiderivatives & indefinite integrals | 🧺 The Antiderivative Workshop | C41 – C50 |
| 6. Definite integrals & the Fundamental Theorem | ⚖️ The Area Balcony | C51 – C60 |
| 7. Integration techniques | 🛠️ The Techniques Forge | C61 – C70 |
| 8. Applications of integration | 🌍 The Measurement Halls | C71 – C80 |
| 9. Sequences & series | 🌀 The Infinite Corridor | C81 – C90 |
| 10. Taylor series & approximation | 🗼 The Taylor Tower | C91 – C100 |

---

## Chapter 1 — 🚪 The Gate of Approaches

*Limits & continuity · C01 – C10 · walk in: The palace doors open onto the Horizon Path, where x walks toward a limit that never quite arrives.*

At the palace gates functions walk toward values they never quite touch: horizons, twin doors, sandwich gates and one vault where closeness itself is measured. Learn the approach here and every later hall becomes possible.

### C01 · Limit (the approach)

**Formula** — `lim_{x→a} f(x) = L`

**Meaning** — As x walks toward a, f(x) walks toward L — the value at a itself is irrelevant to the walk.

**Picture** — 🚶 x + 🚪 approaching doorway: x keeps stepping toward a doorway it never touches while f(x) settles nearer L. *(Near-miss anticipation)*

**Scene** (Horizon Path) — You enter at the Horizon Path where the Explorer x keeps walking toward a doorway it never touches and the value L glows just beyond: lim_{x→a} f(x) = L

**Hook** — The doorway is about the approach — f(a) may not even exist.

### C02 · Limit laws

**Formula** — `lim(f + g) = lim f + lim g`

**Meaning** — Limits pass through sums, products and quotients: compute the pieces, then reassemble.

**Picture** — ⚖️ law tablets + 🧩 pieces: The tablets declare that approaches may be added, multiplied and divided piecewise. *(Piecewise confidence)*

**Scene** (Law Tablets) — You walk from the Horizon Path to the Law Tablets where the approach is split into pieces and reassembled: lim(f + g) = lim f + lim g

**Hook** — Break it into pieces, take each limit, put it back together.

### C03 · Squeeze theorem

**Formula** — `f ≤ g ≤ h, lim f = lim h = L ⇒ lim g = L`

**Meaning** — Pinch g between two functions that agree on the limit and g has nowhere to go but L.

**Picture** — 🥪 sandwich gate + 🔒 pinch: Two walls slide together and g is squeezed to the single value both walls share. *(Pinch-release relief)*

**Scene** (Sandwich Gate) — You leave the Law Tablets through the Sandwich Gate where two closing walls leave g only one value to take: f ≤ g ≤ h, lim f = lim h = L ⇒ lim g = L

**Hook** — When in doubt, sandwich it.

### C04 · One-sided limits

**Formula** — `lim_{x→a⁻} f = lim_{x→a⁺} f ⇒ lim_{x→a} f exists`

**Meaning** — Both doors must agree before the two-sided limit is allowed to exist.

**Picture** — 🚪 twin doors + 🚶 left & right: Two approaches walk through separate doors and must arrive at the same glow. *(Door-agreement check)*

**Scene** (Twin Doors) — You step from the Sandwich Gate to the Twin Doors where the left and right approaches compare notes: lim_{x→a⁻} f = lim_{x→a⁺} f ⇒ lim_{x→a} f exists

**Hook** — Disagreeing doors mean no limit — the classic cliff edge.

### C05 · Continuity

**Formula** — `lim_{x→a} f(x) = f(a)`

**Meaning** — The function is present at a and the approach lands exactly on it — no hole, no jump, no gap.

**Picture** — 🪢 unbroken cord + ⚖️ equality: The cord runs into the desk without a break: approach equals presence. *(Unbroken-cord calm)*

**Scene** (Equality Desk) — You pass from the Twin Doors to the Equality Desk where the cord of the function lands exactly where it stands: lim_{x→a} f(x) = f(a)

**Hook** — Present, reachable, landed — all three at once.

### C06 · Continuity substitution

**Formula** — `lim_{x→a} f(g(x)) = f(lim_{x→a} g(x))`

**Meaning** — A continuous outer function can swallow a limit whole — take the limit inside first.

**Picture** — 🕳️ swallowing outer f + 🎁 gift g: The outer function swallows the approached value whole instead of the approaching mess. *(Swallow-whole relief)*

**Scene** (Substitution Window) — You leave the Equality Desk at the Substitution Window where the outer function swallows the limit before touching the mess: lim_{x→a} f(g(x)) = f(lim_{x→a} g(x))

**Hook** — Continuous outsides eat limits — unwrap from the inside.

### C07 · Intermediate Value Theorem

**Formula** — `f continuous on [a,b], f(a) < 0 < f(b) ⇒ ∃ c: f(c) = 0`

**Meaning** — A continuous climb that passes below zero and above zero must cross zero somewhere.

**Picture** — 🏔️ continuous rope + ⚖️ zero line: The rope cannot step over the zero line — it must thread through it. *(Guaranteed-crossing faith)*

**Scene** (Bolzano Bench) — You step from the Substitution Window onto the Bolzano Bench where a continuous rope spanning negative and positive must thread the zero line: f continuous on [a,b], f(a) < 0 < f(b) ⇒ ∃ c: f(c) = 0

**Hook** — No teleporting for continuous ropes — roots exist between signs.

### C08 · Vertical asymptote

**Formula** — `lim_{x→a} f(x) = ∞`

**Meaning** — The function climbs without bound near a — the wall it approaches but never lands on.

**Picture** — 🧗 climbing f + 🧱 wall a + ♾️ ouroboros: The graph climbs the wall forever, taller with every step. *(Unbounded-rush vertigo)*

**Scene** (Asymptote Cliff) — You leave the Bolzano Bench at the Asymptote Cliff where the function climbs the wall a forever: lim_{x→a} f(x) = ∞

**Hook** — Infinite near a — the wall is the destination that never comes.

### C09 · Horizontal asymptote

**Formula** — `lim_{x→∞} f(x) = L`

**Meaning** — Far to the right the function settles onto the level line L — this is end behaviour.

**Picture** — 🌅 endless balcony + 📏 level L: The explorer walks the endless balcony while the graph flattens onto the level line. *(Far-horizon settle)*

**Scene** (Endless Balcony) — You climb from the Asymptote Cliff to the Endless Balcony where the far right of the graph settles onto its level line: lim_{x→∞} f(x) = L

**Hook** — End behaviour: watch where x runs, not where it starts.

### C10 · Epsilon–delta definition

**Formula** — `∀ε>0 ∃δ>0: 0<|x−a|<δ ⇒ |f(x)−L|<ε`

**Meaning** — Every tolerance ε around L can be met by some tolerance δ around a — closeness is guaranteed, not hoped.

**Picture** — 🛡️ ε blanket + 📏 δ leash + 🔒 vault: Each ε blanket is matched by a δ leash; no wandering value can escape. *(Vault-lock precision)*

**Scene** (Epsilon Vault) — You walk from the Endless Balcony into the Epsilon Vault where every ε blanket is matched by a δ leash: ∀ε>0 ∃δ>0: 0<|x−a|<δ ⇒ |f(x)−L|<ε

**Hook** — The ε blanket always fits — that is what "limit" means, formally.

---

## Chapter 2 — ⚙️ The Differentiation Engine

*Derivative rules · C11 – C20 · walk in: A catwalk from the Epsilon Vault drops into the Difference Well of the engine.*

The engine floor of the palace: a difference well where slopes are born, a spinner for products, a chute for quotients, and the great chain conveyor that runs the whole machine from a single spark.

### C11 · Derivative definition

**Formula** — `f'(x) = lim_{h→0} (f(x+h) − f(x)) / h`

**Meaning** — Shrink the step h to nothing and the secant slope becomes the tangent slope — the spark of differentiation.

**Picture** — ✨ spark h→0 + 📈 secant rope: The secant shrinks until its base collapses to a point and the slope becomes the tangent. *(Spark-catch focus)*

**Scene** (Difference Well) — A catwalk from the Epsilon Vault drops into the Difference Well where the secant shrinks to a single spark: f'(x) = lim_{h→0} (f(x+h) − f(x)) / h

**Hook** — A secant squeezed until it snaps into a spark — that is the derivative.

### C12 · Power rule

**Formula** — `d/dx xⁿ = n · xⁿ⁻¹`

**Meaning** — Bring the exponent down as a multiplier and subtract one — every monomial obeys.

**Picture** — 🔢 exponent n + 💎 prism: The exponent slides down in front of the prism and the power loses one floor. *(Slide-down ease)*

**Scene** (Power Bench) — You step from the Difference Well to the Power Bench where the exponent slides down in front and the power loses a floor: d/dx xⁿ = n · xⁿ⁻¹

**Hook** — Down it comes, minus one — the whole polynomial floor runs on this.

### C13 · Linearity of d/dx

**Formula** — `(cf + g)' = c·f' + g'`

**Meaning** — Differentiation respects scaling and adding: constants ride along, sums split apart.

**Picture** — 🛗 linearity rails + ⚖️ split: The rails split the track: constant multiples ride together, sums travel apart. *(Split-track order)*

**Scene** (Linearity Rails) — You leave the Power Bench and join the Linearity Rails where sums split and constants ride along: (cf + g)' = c·f' + g'

**Hook** — Constants ride free; sums travel in separate cars.

### C14 · Product rule

**Formula** — `(fg)' = f'·g + f·g'`

**Meaning** — Two moving parts take turns: each is differentiated while the other is held still.

**Picture** — 🌀 product spinner + 🔀 turn-taking: The spinner alternates — differentiate the first while the second holds, then swap. *(Turn-taking rhythm)*

**Scene** (Product Spinner) — You leave the Linearity Rails and board the Product Spinner where two moving parts take turns: (fg)' = f'·g + f·g'

**Hook** — One pair at a time — never differentiate both at once.

### C15 · Quotient rule

**Formula** — `(f/g)' = (f'·g − f·g') / g²`

**Meaning** — Like the product rule but with a sign flip and the denominator squared underneath.

**Picture** — 🛝 chute + 🔀 cross-difference + 🧱 g² floor: The numerator’s cross-difference lands on the squared floor. *(Cross-and-flip focus)*

**Scene** (Quotient Chute) — You slide from the Product Spinner to the Quotient Chute where the cross-difference lands on the squared floor: (f/g)' = (f'·g − f·g') / g²

**Hook** — Cross, subtract, divide by the bottom squared.

### C16 · Chain rule

**Formula** — `(f(g(x)))' = f'(g(x)) · g'(x)`

**Meaning** — Outer derivative at the inner value, times the inner derivative — layers of one machine.

**Picture** — ⛓️ chain conveyor + 🧅 layers: The conveyor peels one layer, differentiates it, and hands the spark to the next. *(Layer-peel flow)*

**Scene** (Chain Conveyor) — You step from the Quotient Chute onto the Chain Conveyor where each layer sparks the next: (f(g(x)))' = f'(g(x)) · g'(x)

**Hook** — Outside-in: differentiate the wrapper, then the candy inside.

### C17 · Generalised power rule

**Formula** — `d/dx [g(x)]ⁿ = n·[g(x)]ⁿ⁻¹ · g'(x)`

**Meaning** — Power rule outside, chain rule inside: the exponent still slides down, but g′ comes along.

**Picture** — 🔢 power + ⛓️ inner spark: The exponent slides down while the inner machine hands over its spark. *(Double-dare completion)*

**Scene** (Power Nook) — You step from the Chain Conveyor and climb to the Power Nook where the exponent slides down and the inner spark tags along: d/dx [g(x)]ⁿ = n·[g(x)]ⁿ⁻¹ · g'(x)

**Hook** — Slide the exponent down, then multiply by what is inside’s slope.

### C18 · Differentiable ⇒ continuous

**Formula** — `f' exists ⇒ f continuous`

**Meaning** — If the tangent exists, the cord has no jumps — but a smooth cord need not have a tangent.

**Picture** — 🪢 cord + ✨ tangent spark: A drawable tangent forces the cord unbroken; the reverse implication is refused entry. *(One-way-gate logic)*

**Scene** (Proof Wall) — You step from the Power Nook to the Proof Wall where a drawable tangent forces an unbroken cord: f' exists ⇒ f continuous

**Hook** — Smooth forces unbroken; unbroken does not force smooth.

### C19 · Implicit differentiation

**Formula** — `d/dx both sides ⇒ solve for y'`

**Meaning** — Treat y as a function of x, differentiate both sides, and fish y′ out of the wreckage.

**Picture** — 🖋️ implicit ink + 🎣 y-prime hook: Both sides are inked at once and y′ is fished out afterwards. *(Ink-and-fish craft)*

**Scene** (Implicit Ink Room) — You leave the Proof Wall into the Implicit Ink Room where both sides are differentiated at once and y′ is fished out: d/dx both sides ⇒ solve for y'

**Hook** — Differentiate everything, remember the hidden y′ chain, then solve.

### C20 · Logarithmic differentiation

**Formula** — `ln y = ln f ⇒ y'/y = (ln f)'`

**Meaning** — Take logs to unfold products into sums and powers into multiples, then differentiate.

**Picture** — 📜 log mirror + 🧩 unfold: Products unfold into sums under the log mirror and powers become multiples. *(Unfold-relief)*

**Scene** (Log Ledger) — You pass from the Implicit Ink Room to the Log Ledger where products unfold into sums under the log mirror: ln y = ln f ⇒ y'/y = (ln f)'

**Hook** — Log it, differentiate, multiply by y — the three-step ritual.

---

## Chapter 3 — 🌊 The Transcendental Gardens

*Transcendental derivatives · C21 – C30 · walk in: A vent from the Log Ledger opens onto the evergreen rows of the Transcendental Gardens.*

A glasshouse of the functions that outgrow polynomials: the evergreen sprout that is its own derivative, sine bowers, tangent trellises, and the strange x^x greenhouse where everything is possible.

### C21 · The evergreen derivative

**Formula** — `d/dx eˣ = eˣ`

**Meaning** — The exponential is its own derivative — growth equal to itself at every single point.

**Picture** — 🌱 evergreen sprout + 🪞 own-shadow: The sprout casts a shadow exactly its own size, everywhere on the path. *(Self-match wonder)*

**Scene** (Evergreen Sprout) — You step from the Log Ledger through the garden vent to the Evergreen Sprout, whose shadow is exactly its own size: d/dx eˣ = eˣ

**Hook** — The only plant that is its own shadow — that is why e exists.

### C22 · Exponential base a

**Formula** — `d/dx aˣ = aˣ · ln a`

**Meaning** — Any exponential grows at its own size times the constant ln a — for e that constant is 1.

**Picture** — 🌳 base-a tree + 📏 ln a ruler: Every tree casts a shadow scaled by its base constant ln a. *(Scaled-shadow clarity)*

**Scene** (Exponential Grove) — You leave the Evergreen Sprout for the Exponential Grove where every base-a tree casts a shadow scaled by its constant: d/dx aˣ = aˣ · ln a

**Hook** — Base e keeps the full shadow; other bases pay the tax ln a.

### C23 · Log derivative

**Formula** — `d/dx ln|x| = 1/x`

**Meaning** — The logarithm differentiates to the reciprocal — the absolute value lets both banks of the line in.

**Picture** — 📜 log bath + ↔️ both banks: The bath opens both banks of the number line and returns the reciprocal slope. *(Both-banks welcome)*

**Scene** (Log Bath) — You step from the Exponential Grove to the Log Bath where both banks of the line are welcome: d/dx ln|x| = 1/x

**Hook** — The slope of ln is the simplest curve there is: 1/x.

### C24 · Sine derivative

**Formula** — `d/dx sin x = cos x`

**Meaning** — The slope of the sine wave is the cosine wave — one quarter-turn ahead of it.

**Picture** — 🌊 sine bower + 🌙 cosine echo: Wherever the sine hill tilts, the cosine echo reads its slope aloud. *(Quarter-turn chase)*

**Scene** (Sine Bower) — You climb from the Log Bath into the Sine Bower where every tilt is read by the cosine echo: d/dx sin x = cos x

**Hook** — The wave chases its own slope in a endless quarter-turn loop.

### C25 · Cosine derivative

**Formula** — `d/dx cos x = −sin x`

**Meaning** — Cosine slopes downhill into negative sine — the wave turns through its falling quarter.

**Picture** — 🌙 cosine + ⬇️ negative sine stamp: The cosine willow slopes downhill and the negative sine stamps the fall. *(Downhill honesty)*

**Scene** (Cosine Willow) — You step from the Sine Bower to the Cosine Willow where every downhill is stamped negative: d/dx cos x = −sin x

**Hook** — Sine climbs by cosine; cosine falls by sine — the loop continues.

### C26 · Tangent derivative

**Formula** — `d/dx tan x = sec²x`

**Meaning** — The tangent's slope is its own square — always positive, steepening toward each wall.

**Picture** — 🌿 tangent trellis + 📈 always-positive square: The trellis steepens and its slope squares into secants, never going negative. *(Steep-climb glee)*

**Scene** (Tangent Trellis) — You pass from the Cosine Willow onto the Tangent Trellis where the slope squares itself into secants: d/dx tan x = sec²x

**Hook** — Always positive — the tangent only ever climbs between its walls.

### C27 · Arctan derivative

**Formula** — `d/dx arctan x = 1 / (1 + x²)`

**Meaning** — The inverse tangent slopes as a friendly bump: tallest at the origin, forever positive, never touching zero.

**Picture** — 🎯 arctan overlook + 🛝 soft bump: The slope bell-bumps across the line, tallest at the centre, always above it. *(Soft-bell calm)*

**Scene** (Arctan Overlook) — You climb from the Tangent Trellis to the Arctan Overlook where the slope bumps softly across the line: d/dx arctan x = 1 / (1 + x²)

**Hook** — The bump that never touches the floor — arctan grows forever, slowly.

### C28 · Arcsin derivative

**Formula** — `d/dx arcsin x = 1 / √(1 − x²)`

**Meaning** — The inverse sine stays gentle in the middle and races to infinity as x nears ±1.

**Picture** — 🧗 edge-racer + 🕳️ root cave: The slope stays gentle mid-gorge and races up the walls at both edges. *(Edge tension)*

**Scene** (Arcsin Grotto) — You leave the Arctan Overlook and descend into the Arcsin Grotto where the slope races up the walls at both edges: d/dx arcsin x = 1 / √(1 − x²)

**Hook** — Finite in the middle, infinite at the walls — watch the domain.

### C29 · Secant derivative

**Formula** — `d/dx sec x = sec x · tan x`

**Meaning** — The secant's slope is itself times its tangent partner — fastest where cosine is small.

**Picture** — 🪢 secant ivy + 🌿 tan partner: The ivy climbs hand-in-hand with tangent, multiplying at every node. *(Partner climb)*

**Scene** (Secant Ivy Walk) — You step from the Arcsin Grotto along the Secant Ivy Walk where secant climbs hand-in-hand with tangent: d/dx sec x = sec x · tan x

**Hook** — Secant never climbs alone — it always brings tangent along.

### C30 · x to the x

**Formula** — `d/dx xˣ = xˣ(1 + ln x)`

**Meaning** — A moving base and a moving exponent: take logs and both halves fold together into one rule.

**Picture** — 🌵 x^x greenhouse + 📜 log fold: The plant with a moving base and exponent takes logs and folds both halves together. *(Impossible-plant delight)*

**Scene** (x^x Greenhouse) — You leave the Secant Ivy Walk and enter the x^x Greenhouse where logs fold the moving base and exponent together: d/dx xˣ = xˣ(1 + ln x)

**Hook** — Base and exponent both moving? Logarithmic differentiation, every time.

---

## Chapter 4 — 📈 The Slope Observatory

*Applications of derivatives · C31 – C40 · walk in: A stair from the x^x Greenhouse climbs to the Secant Terrace of the Slope Observatory.*

A hilltop station of telescopes and gauges: secants sharpen into tangents, Rolle’s plateau proves every returning climb has a flat moment, and the summit ledger balances maxima against minima.

### C31 · Mean Value Theorem

**Formula** — `f'(c) = (f(b) − f(a)) / (b − a)`

**Meaning** — Somewhere inside the interval, the instantaneous slope equals the average slope across it.

**Picture** — 🔭 slope telescope + 📈 average line: The telescope sweeps until a tangent matches the secant tilt exactly. *(Sweep-to-match awe)*

**Scene** (Secant Terrace) — A stair from the x^x Greenhouse climbs to the Secant Terrace where the telescope finds a tangent matching the secant tilt: f'(c) = (f(b) − f(a)) / (b − a)

**Hook** — The curve must match its own average somewhere — that is the whole theorem.

### C32 · Rolle's theorem

**Formula** — `f(a) = f(b) ⇒ ∃ c: f'(c) = 0`

**Meaning** — Returning to the same height on a smooth path forces a flat moment somewhere in between.

**Picture** — 🏔️ smooth hill + ⚖️ equal ends: The climber returns to the same height and must flatten somewhere on the way. *(Flat-spot certainty)*

**Scene** (Rolle Plateau) — You step from the Secant Terrace onto Rolle Plateau where equal ends force a flat moment: f(a) = f(b) ⇒ ∃ c: f'(c) = 0

**Hook** — Come back to the same height, find a rest on the way.

### C33 · Climb rule

**Formula** — `f'(x) > 0 ⇒ f increasing`

**Meaning** — A positive derivative everywhere on an interval means the function never stops climbing there.

**Picture** — 📈 climb rule + ✨ uphill sparks: Every spark along the cord points uphill, so the climb never reverses. *(Never-backslide drive)*

**Scene** (Climb Rule) — You leave Rolle Plateau at the Climb Rule where every spark points uphill: f'(x) > 0 ⇒ f increasing

**Hook** — Positive slope means up — read the sign, read the story.

### C34 · Second-derivative test

**Formula** — `f'(c) = 0, f''(c) > 0 ⇒ local minimum`

**Meaning** — A flat point sitting inside a smiling bowl is the floor of a valley.

**Picture** — 😊 smile-meter + 📍 flat point: The flat point is weighed by the smile-meter: smile up means valley floor. *(Valley-floor discovery)*

**Scene** (Smile Test) — You pass from the Climb Rule to the Smile Test where the flat point is weighed by the smile-meter: f'(c) = 0, f''(c) > 0 ⇒ local minimum

**Hook** — Flat point + smile up = bottom; flat point + frown down = top.

### C35 · Concavity

**Formula** — `f''(x) > 0 ⇒ concave up (smile)`

**Meaning** — A positive second derivative bends the graph into a cup that can hold water.

**Picture** — 😊 smile-meter + 🍵 cup: The graph bends into a cup and holds every drop poured in. *(Cup-hold steadiness)*

**Scene** (Concavity Deck) — You step from the Smile Test to the Concavity Deck where the graph bends into a cup: f''(x) > 0 ⇒ concave up (smile)

**Hook** — Smile up, frown down — the second derivative only knows two faces.

### C36 · Related rates

**Formula** — `d/dt both sides ⇒ link dy/dt and dx/dt`

**Meaning** — Differentiate the shared equation with respect to time and the rates emerge linked by the same chain.

**Picture** — ⏱️ the Clock + ⛓️ shared chain: The clock cranks both sides at once and the rates surface linked together. *(Crank-turn urgency)*

**Scene** (Rates Crossing) — You climb from the Concavity Deck to Rates Crossing where the clock cranks both sides at once: d/dt both sides ⇒ link dy/dt and dx/dt

**Hook** — One clock ticks every variable — the chain rule does the rest.

### C37 · Linearization

**Formula** — `L(x) = f(a) + f'(a)(x − a)`

**Meaning** — The tangent line becomes a local stand-in for the curve — the simplest possible model near a.

**Picture** — 📏 tangent stand-in + 🎭 costume swap: The curve hands its costume to the tangent line for values near a. *(Costume-swap trust)*

**Scene** (Tangent Table) — You leave Rates Crossing at the Tangent Table where the curve's costume is borrowed by its tangent: L(x) = f(a) + f'(a)(x − a)

**Hook** — Near a, the straight line is honest enough — that is all of applied calculus.

### C38 · Differentials

**Formula** — `dy = f'(x) · dx`

**Meaning** — A tiny input tread dx becomes a tiny output step dy, scaled by the derivative.

**Picture** — 👣 tiny tread dx + 📏 slope scale: The tiny tread is multiplied by the slope and lands as dy. *(Tiny-step precision)*

**Scene** (Differential Ruler) — You step from the Tangent Table to the Differential Ruler where the tiny tread is scaled by the slope: dy = f'(x) · dx

**Hook** — dx is yours to choose; dy is the slope’s reply.

### C39 · L'Hôpital's rule

**Formula** — `lim f/g = lim f'/g'  (0/0 or ∞/∞)`

**Meaning** — For a stuck 0/0 or ∞/∞ ratio, differentiate top and bottom separately and try again.

**Picture** — 🚧 stuck ratio + 🔄 retry crank: The stuck ratio is re-cranked with fresh derivatives on top and bottom. *(Unstick relief)*

**Scene** (L'Hôpital Window) — You climb from the Differential Ruler to L'Hôpital Window where the stuck ratio is re-cranked with fresh derivatives: lim f/g = lim f'/g'  (0/0 or ∞/∞)

**Hook** — Only for 0/0 or ∞/∞ — check the form before you crank.

### C40 · Optimization

**Formula** — `f'(c) = 0, sign flip ⇒ extremum`

**Meaning** — List the flat points, check how the derivative’s sign flips, and the maxima and minima fall out.

**Picture** — 🏔️ summit ledger + 🔍 sign glass: Critical points are listed on the ledger and every sign flip is inspected through the glass. *(Summit-decision pride)*

**Scene** (Summit Ledger) — You leave L'Hôpital Window at the Summit Ledger where flat points are listed and sign flips inspected: f'(c) = 0, sign flip ⇒ extremum

**Hook** — Candidates on the ledger, verdicts from the sign.

---

## Chapter 5 — 🧺 The Antiderivative Workshop

*Antiderivatives & indefinite integrals · C41 – C50 · walk in: A service lift from the Summit Ledger descends to the Undo Basket of the workshop.*

The undo-floor of the palace: baskets that catch falling derivatives, spools of constant thread, and the chain-undo table where substitution re-threads the ribbon backwards.

### C41 · Antiderivative

**Formula** — `F' = f ⇒ ∫ f(x) dx = F(x) + C`

**Meaning** — Any parent whose shadow is f counts — and all such parents differ only by the constant ghost.

**Picture** — 🌳 parent tree F + 👻 constant ghost: The parent is matched to its falling shadow while the ghost drifts freely alongside. *(Shadow reunion)*

**Scene** (Undo Basket) — A service lift from the Summit Ledger descends to the Undo Basket where the parent tree is matched to its falling shadow and the ghost drifts beside it: F' = f ⇒ ∫ f(x) dx = F(x) + C

**Hook** — Every antiderivative comes with a +C — one condition pins it down.

### C42 · Integral power rule

**Formula** — `∫ xⁿ dx = xⁿ⁺¹/(n+1) + C  (n ≠ −1)`

**Meaning** — Raise the power by one, divide by the new power — the exact reverse of the derivative rule.

**Picture** — 🎗️ ribbon + 🔼 raise one + 📏 divide: The ribbon lifts the exponent one floor and divides by the new floor count. *(Reverse-slide ease)*

**Scene** (Power Loom) — You step from the Undo Basket to the Power Loom where the exponent is raised one floor and divided by it: ∫ xⁿ dx = xⁿ⁺¹/(n+1) + C  (n ≠ −1)

**Hook** — Up one, divide by it — and never try it at n = −1.

### C43 · The reciprocal integral

**Formula** — `∫ (1/x) dx = ln|x| + C`

**Meaning** — The one power the rule refuses lands in the natural logarithm, with both banks of the line admitted.

**Picture** — 📜 log bath + ↔️ both banks: The refused power slides sideways into the bath that accepts both signs. *(Refused-rule escape)*

**Scene** (Reciprocal Shelf) — You leave the Power Loom at the Reciprocal Shelf where the refused power slides into the log bath: ∫ (1/x) dx = ln|x| + C

**Hook** — n = −1 is the exception that built the logarithm.

### C44 · Sum rule for integrals

**Formula** — `∫ (f + g) dx = ∫ f dx + ∫ g dx`

**Meaning** — Integrals split across sums — one basket per term, then recombine.

**Picture** — 🧺 one basket per term + ➕ recombine: The sum is dealt into separate baskets, ribboned alone, then recombined. *(Deal-and-recombine)*

**Scene** (Sum Line) — You walk from the Reciprocal Shelf to the Sum Line where sums are dealt into one basket per term: ∫ (f + g) dx = ∫ f dx + ∫ g dx

**Hook** — Split the sum, ribbon each term, add the results back.

### C45 · Constant multiple

**Formula** — `∫ c·f dx = c · ∫ f dx`

**Meaning** — Constants ride outside the integral — only the shape inside gets ribboned.

**Picture** — 👻 ghost rides outside + 🎗️ ribbon inside: The constant ghost steps outside the ribbon while the shape rolls through. *(Ride-outside ease)*

**Scene** (Constant Spool) — You step from the Sum Line to the Constant Spool where the ghost rides outside while the shape rolls through: ∫ c·f dx = c · ∫ f dx

**Hook** — Constants wait outside the gate — they never enter the ribbon.

### C46 · Evergreen return

**Formula** — `∫ eˣ dx = eˣ + C`

**Meaning** — The evergreen integrates back into itself — the only fixed point of the undo-machine.

**Picture** — 🌱 sprout + ↩️ self-return: The basket catches the shadow and the sprout stands unchanged. *(Self-match calm)*

**Scene** (Evergreen Return) — You pass from the Constant Spool into the Evergreen Return where the sprout integrates back into itself: ∫ eˣ dx = eˣ + C

**Hook** — Derivative or integral — the evergreen never changes its face.

### C47 · Sine undo

**Formula** — `∫ sin x dx = −cos x + C`

**Meaning** — The wave integrates backward into negative cosine — the quarter-turn reversed and stamped.

**Picture** — 🌊 sine + ↩️ negative cosine: The wave rolls backwards one quarter-turn and lands stamped negative. *(Reverse-quarter glide)*

**Scene** (Sine Undo) — You leave the Evergreen Return at the Sine Undo where the wave rolls back a quarter-turn: ∫ sin x dx = −cos x + C

**Hook** — Undoing sine costs a minus sign — the sign you forgot in every exam.

### C48 · Cosine undo

**Formula** — `∫ cos x dx = sin x + C`

**Meaning** — Cosine integrates forward into sine — the quarter-turn the other way, no sign needed.

**Picture** — 🌙 cosine + ↩️ positive sine: The cosine slope rolls forward and lands as the rising wave. *(Forward-quarter lift)*

**Scene** (Cosine Undo) — You step from the Sine Undo to the Cosine Undo where the slope rolls forward into the rising wave: ∫ cos x dx = sin x + C

**Hook** — Cosine undoes clean; sine needs the minus — remember the pair.

### C49 · Secant-square return

**Formula** — `∫ sec²x dx = tan x + C`

**Meaning** — The trellis's own slope reels straight back into the trellis it came from.

**Picture** — 🌿 trellis + 📈 sec² slope: The steep slope is reeled back down into the tangent it came from. *(Reel-back ease)*

**Scene** (Secant Return) — You step from the Cosine Undo to the Secant Return where the steep slope is reeled back into its trellis: ∫ sec²x dx = tan x + C

**Hook** — Slope of tan is sec² — so integral of sec² is tan, straight back.

### C50 · u-substitution

**Formula** — `∫ f(g(x))·g'(x) dx = F(g(x)) + C`

**Meaning** — Spot the inner function with its derivative riding along: re-thread the ribbon in u and pull once.

**Picture** — 🧵 re-thread + 🎯 inner function g: The ribbon is re-threaded around the inner function and pulled through in one motion. *(Thread-snap satisfaction)*

**Scene** (Chain-Undo Table) — You leave the Secant Return at the Chain-Undo Table where the ribbon is re-threaded around the inner function: ∫ f(g(x))·g'(x) dx = F(g(x)) + C

**Hook** — The chain rule run backwards — if you can spot g and g′, you are done.

---

## Chapter 6 — ⚖️ The Area Balcony

*Definite integrals & the Fundamental Theorem · C51 – C60 · walk in: From the Chain-Undo Table the ribbon unrolls onto the Summation Rail of the balcony.*

A long balcony of rails and lifts where infinite sums stand still long enough to be measured — and where the two fundamental lifts prove that area and slope are the same machine run in opposite directions.

### C51 · Riemann sum

**Formula** — `∫_a^b f(x) dx = lim_{Δx→0} Σ f(xᵢ*) Δxᵢ`

**Meaning** — Slice, sample, multiply, add — then let the slices vanish and the sum stands still as the integral.

**Picture** — 🧺 basket of slices + 📏 vanishing Δx: Endless thin slices pile into the basket until their widths collapse to nothing. *(Sum standing still)*

**Scene** (Summation Rail) — From the Chain-Undo Table the ribbon unrolls onto the Summation Rail where slices pile up until their widths vanish: ∫_a^b f(x) dx = lim_{Δx→0} Σ f(xᵢ*) Δxᵢ

**Hook** — Infinite adding, zero width — the sum becomes a measurement.

### C52 · Fundamental Theorem (part 1)

**Formula** — `d/dx ∫_a^x f(t) dt = f(x)`

**Meaning** — The area-machine and the squeeze-machine are inverses: differentiating an accumulated area returns the height.

**Picture** — 💎 squeeze prism + 🎗️ area ribbon + 🔄 inverse pair: The prism squeezes the growing area and out pops exactly the height f(x). *(Machine-inverse revelation)*

**Scene** (First Fundamental Lift) — You step from the Summation Rail into the First Fundamental Lift where squeezing the growing area pops out the height: d/dx ∫_a^x f(t) dt = f(x)

**Hook** — Area undoes to height — the two machines are reverses of each other.

### C53 · Fundamental Theorem (part 2)

**Formula** — `∫_a^b f(x) dx = F(b) − F(a)`

**Meaning** — To measure the whole ribbon, evaluate the parent at the two ends and subtract.

**Picture** — 🌳 parent F at ends + ➖ subtract: The parent function is stamped at both ribbon ends and the difference is taken. *(End-stamp subtraction)*

**Scene** (Second Fundamental Lift) — You ride from the First Fundamental Lift to the Second Fundamental Lift where the ends are stamped and subtracted: ∫_a^b f(x) dx = F(b) − F(a)

**Hook** — No sums needed: evaluate, evaluate, subtract.

### C54 · Interval additivity

**Formula** — `∫_a^b f = ∫_a^c f + ∫_c^b f`

**Meaning** — Split the walk anywhere: the two ribbon pieces always add back to the whole.

**Picture** — 🎗️ two ribbon pieces + 📍 split pin: A pin drops at c and the ribbon breaks into two pieces that sum exactly. *(Pin-split neatness)*

**Scene** (Additivity Walk) — You leave the Second Fundamental Lift at the Additivity Walk where a pin at c splits the ribbon into two pieces that sum: ∫_a^b f = ∫_a^c f + ∫_c^b f

**Hook** — Cut anywhere — the pieces always add up.

### C55 · Linearity of the integral

**Formula** — `∫ (αf + βg) = α∫ f + β∫ g`

**Meaning** — Sums split and constants ride outside — the same rails as the derivative, running the other way.

**Picture** — ⚖️ split sums + 👻 constants ride out: Sums split into separate baskets and constants step outside the ribbon. *(Rail-family resemblance)*

**Scene** (Linearity Bench) — You leave the Additivity Walk at the Linearity Bench where sums split and constants ride out: ∫ (αf + βg) = α∫ f + β∫ g

**Hook** — Both machines live on the same linearity rails.

### C56 · Average value

**Formula** — `f_avg = (1/(b−a)) · ∫_a^b f(x) dx`

**Meaning** — Divide the total ribbon by the interval width: the constant height carrying the same area.

**Picture** — 📏 interval width + 🎗️ total area + ⚖️ melt flat: The ribbon melts flat into a rectangle of equal area across the interval. *(Melt-flat logic)*

**Scene** (Averaging Pole) — You step from the Linearity Bench to the Averaging Pole where the ribbon melts flat into a rectangle of equal area: f_avg = (1/(b−a)) · ∫_a^b f(x) dx

**Hook** — Area divided by width — the height the curve averages to.

### C57 · Mean Value Theorem for integrals

**Formula** — `∃ c ∈ [a,b]: f(c) = (1/(b−a)) ∫_a^b f`

**Meaning** — Somewhere the curve actually touches its own average height — the flattening was real at a point.

**Picture** — 📍 touch-point c + 📏 average line: The average line drops until the curve touches it at a real point. *(Touch-down proof)*

**Scene** (Mean Height Post) — You climb from the Averaging Pole to the Mean Height Post where the average line touches the curve at a real point: ∃ c ∈ [a,b]: f(c) = (1/(b−a)) ∫_a^b f

**Hook** — Every continuous curve meets its own average somewhere inside.

### C58 · Comparison property

**Formula** — `f ≤ g on [a,b] ⇒ ∫_a^b f ≤ ∫_a^b g`

**Meaning** — The taller ribbon always measures at least as much — order survives integration.

**Picture** — 📏 taller g + 🧺 bigger basket: The taller ribbon pours more into its basket and the order never inverts. *(Order-preserved trust)*

**Scene** (Comparison Rail) — You leave the Mean Height Post at the Comparison Rail where the taller ribbon pours the bigger basket: f ≤ g on [a,b] ⇒ ∫_a^b f ≤ ∫_a^b g

**Hook** — Bigger everywhere means bigger integral — and equality only when equal everywhere.

### C59 · Reversing bounds

**Formula** — `∫_a^b f dx = −∫_b^a f dx`

**Meaning** — Walking the ribbon backwards flips the sign — direction is recorded in the sign.

**Picture** — ↔️ direction flip + ➖ sign flag: The walker turns around and the measurement stamp flips negative. *(Turn-around honesty)*

**Scene** (Bounds Exchange) — You step from the Comparison Rail to the Bounds Exchange where turning around flips the stamp: ∫_a^b f dx = −∫_b^a f dx

**Hook** — Swap the ends, flip the sign — the sign remembers who came first.

### C60 · Even–odd shortcut

**Formula** — `∫_{-a}^{a} f dx = 2∫_0^a f dx (even), 0 (odd)`

**Meaning** — On a symmetric interval the odd half cancels to nothing and the even half doubles.

**Picture** — 🪞 even-odd mirror + ✖️ cancel / ✖2 double: The mirror cancels the odd half to zero and doubles the even half. *(Mirror-cancel delight)*

**Scene** (Even-Odd Mirror) — You leave the Bounds Exchange at the Even-Odd Mirror where the odd half vanishes and the even half doubles: ∫_{-a}^{a} f dx = 2∫_0^a f dx (even), 0 (odd)

**Hook** — Symmetric interval? Check even/odd before you integrate anything.

---

## Chapter 7 — 🛠️ The Techniques Forge

*Integration techniques · C61 – C70 · walk in: A trapdoor from the Even-Odd Mirror drops onto the Parts Anvil of the forge.*

The hardest floor in the palace: an anvil for parts, drawers full of fractions, crucibles for arctan and arcsin, and a chimney where improper integrals are burned all the way to their limits.

### C61 · Integration by parts

**Formula** — `∫ u dv = uv − ∫ v du`

**Meaning** — Differentiate the awkward factor, integrate the easy one, and hope the second integral is simpler.

**Picture** — 🔨 parts anvil + 🔀 role swap: The two factors swap roles on the anvil with a minus sign stamped between. *(Role-swap gamble)*

**Scene** (Parts Anvil) — A trapdoor from the Even-Odd Mirror drops onto the Parts Anvil where the two factors swap roles: ∫ u dv = uv − ∫ v du

**Hook** — LIATE order picks u: Logs, Inverse trig, Algebraic, Trig, Exponential.

### C62 · Log integral

**Formula** — `∫ ln x dx = x·ln x − x + C`

**Meaning** — The classic parts trophy: the log integrates into itself multiplied by x, minus x.

**Picture** — 📜 log trophy + 🔨 one parts strike: The log takes parts once and comes back wearing itself minus x. *(Trophy polish)*

**Scene** (Log Niche) — You step from the Parts Anvil into the Log Niche where the log returns wearing itself minus x: ∫ ln x dx = x·ln x − x + C

**Hook** — The log cannot be integrated directly — parts gives it a handle.

### C63 · Tangent integral

**Formula** — `∫ tan x dx = ln|sec x| + C`

**Meaning** — Write tan as sine over cosine, spot the derivative riding underneath, and land in the log.

**Picture** — 🌿 tangent split + 📜 log catch: The tangent splits into sine over cosine and the ratio falls into the log bath. *(Split-catch satisfaction)*

**Scene** (Tangent Nook) — You leave the Log Niche at the Tangent Nook where the tangent splits and its ratio falls into the log: ∫ tan x dx = ln|sec x| + C

**Hook** — Sin over cos with cos′ on top — the log is waiting underneath.

### C64 · Secant integral

**Formula** — `∫ sec x dx = ln|sec x + tan x| + C`

**Meaning** — Give the secant its sec·tan disguise and the pair drops into the log together.

**Picture** — 🪢 secant disguise + 📜 log with partner: The secant dons its disguise and lands in the log beside its partner. *(Disguise-trick glee)*

**Scene** (Secant Bench) — You step from the Tangent Nook to the Secant Bench where the secant dons its disguise and lands with its partner: ∫ sec x dx = ln|sec x + tan x| + C

**Hook** — The strangest standard integral — memorise the disguise.

### C65 · Base-a exponential integral

**Formula** — `∫ aˣ dx = aˣ/ln a + C`

**Meaning** — The evergreen rule generalizes: return the exponential and divide by its growth constant.

**Picture** — 🌳 base-a + 📏 ln a divider: The exponential returns and is divided by its own growth constant. *(Divide-by-growth ease)*

**Scene** (Base-Changer) — You climb from the Secant Bench to the Base-Changer where the exponential returns and is divided by its growth constant: ∫ aˣ dx = aˣ/ln a + C

**Hook** — Multiply by ln a going out, divide by ln a coming back.

### C66 · Partial fractions

**Formula** — `P(x)/Q(x) = Σ simpler fractions (Q factors)`

**Meaning** — Factor the denominator and shatter the ratio into a drawer of simple fractions that each integrate alone.

**Picture** — 🗄️ fraction drawers + 🧩 shatter: The ratio shatters into labelled drawers, one simple fraction each. *(Shatter-and-sort craft)*

**Scene** (Fraction Drawers) — You leave the Base-Changer at the Fraction Drawers where the ratio shatters into one simple fraction per drawer: P(x)/Q(x) = Σ simpler fractions (Q factors)

**Hook** — Factor first, shatter second, integrate each drawer on its own.

### C67 · Arctan integral

**Formula** — `∫ 1/(x² + a²) dx = (1/a)·arctan(x/a) + C`

**Meaning** — The bump pattern: a sum of squares in the denominator integrates to arctan.

**Picture** — 🔥 arctan crucible + 🎯 bump seal: The ratio is poured into the crucible and stamped with the arctan seal. *(Stamp reveal)*

**Scene** (Arctan Crucible) — You step from the Fraction Drawers to the Arctan Crucible where the ratio is stamped with the arctan seal: ∫ 1/(x² + a²) dx = (1/a)·arctan(x/a) + C

**Hook** — Plus under the fraction means arctan — minus under the root means arcsin.

### C68 · Arcsin integral

**Formula** — `∫ 1/√(a² − x²) dx = arcsin(x/a) + C`

**Meaning** — The root that hides a circle: a minus under the square root lands in arcsin.

**Picture** — 🕳️ root cave + 🧗 arcsin seal: The cave is entered and the result is stamped with the arcsin seal. *(Cave-seal reveal)*

**Scene** (Arcsin Crucible) — You pass from the Arctan Crucible into the Arcsin Crucible where the root cave is stamped with the arcsin seal: ∫ 1/√(a² − x²) dx = arcsin(x/a) + C

**Hook** — Minus under the root: arcsin. Plus over nothing: arctan.

### C69 · Trigonometric substitution

**Formula** — `x = a·sinθ ⇒ dx = a·cosθ dθ`

**Meaning** — When a²−x² appears, wear the sine costume and the stubborn root collapses into plain cosine.

**Picture** — 🎭 sine costume + 💥 root collapse: The variable puts on the sine costume and the stubborn root collapses flat. *(Costume-collapse relief)*

**Scene** (Trig-Sub Lathe) — You step from the Arcsin Crucible to the Trig-Sub Lathe where the sine costume collapses the stubborn root: x = a·sinθ ⇒ dx = a·cosθ dθ

**Hook** — a²−x² wears sine, a²+x² wears tan, x²−a² wears sec.

### C70 · Improper integral

**Formula** — `∫_a^∞ f(x) dx = lim_{t→∞} ∫_a^t f(x) dx`

**Meaning** — Chop the infinite ribbon at t, integrate the finite piece, then let t run forever.

**Picture** — ♾️ ouroboros + ✂️ chop at t + 🔥 chimney: The infinite ribbon is chopped at t, measured, and the limit is burned in the chimney. *(Burn-to-limit resolve)*

**Scene** (Improper Chimney) — You leave the Trig-Sub Lathe at the Improper Chimney where the infinite ribbon is chopped at t and measured to the limit: ∫_a^∞ f(x) dx = lim_{t→∞} ∫_a^t f(x) dx

**Hook** — Never integrate to infinity directly — chop first, then run the limit.

---

## Chapter 8 — 🌍 The Measurement Halls

*Applications of integration · C71 – C80 · walk in: The Improper Chimney’s smoke clears into the Between-Curve Gallery.*

Museums of the measurable: galleries of area between curves, a cathedral of slices, disk and washer wheels, a shell kiln — and the Growth Chamber where calculus solves its own differential equation.

### C71 · Area between curves

**Formula** — `A = ∫_a^b [f(x) − g(x)] dx`

**Meaning** — Subtract the lower curve from the upper one, then ribbon the gap from a to b.

**Picture** — 🖼️ two curves + 🎗️ gap ribbon: The gap between the two curves is ribboned end to end. *(Gap-measure satisfaction)*

**Scene** (Between-Curve Gallery) — The Improper Chimney's smoke clears into the Between-Curve Gallery where the gap between two curves is ribboned end to end: A = ∫_a^b [f(x) − g(x)] dx

**Hook** — Upper minus lower — the gap is the shape you are measuring.

### C72 · Slicing (Cavalieri)

**Formula** — `V = ∫_a^b A(x) dx`

**Meaning** — Stack cross-sections of known area A(x) along the axis — the whole volume is their sum.

**Picture** — 🪙 cross-section coins + 🧱 stack: Cross-sections are stacked like coins until the solid stands complete. *(Coin-stack build)*

**Scene** (Slice Cathedral) — You step from the Between-Curve Gallery into the Slice Cathedral where cross-sections stack like coins into a solid: V = ∫_a^b A(x) dx

**Hook** — Any solid is a stack — you only need the area of one slice.

### C73 · Disk method

**Formula** — `V = π ∫_a^b [R(x)]² dx`

**Meaning** — Rotate a curve around the axis: every sweep stamps a disk of radius R, area πR².

**Picture** — 💿 disk wheel + 🔁 rotation: The curve spins around the axis and each sweep stamps a solid disk. *(Spin-stamp rhythm)*

**Scene** (Disk Wheelhouse) — You leave the Slice Cathedral at the Disk Wheelhouse where the curve spins and each sweep stamps a disk: V = π ∫_a^b [R(x)]² dx

**Hook** — Spin it, slice it, πR² it — the disk recipe.

### C74 · Washer method

**Formula** — `V = π ∫_a^b ([R(x)]² − [r(x)]²) dx`

**Meaning** — A hole runs through the middle: outer disk minus inner disk — a washer at every slice.

**Picture** — 🍩 washer + ✖️ inner hole: Every slice is punched with an inner hole before it is measured. *(Punch-hole precision)*

**Scene** (Washer Shop) — You climb from the Disk Wheelhouse to the Washer Shop where every slice is punched with an inner hole: V = π ∫_a^b ([R(x)]² − [r(x)]²) dx

**Hook** — Outer radius squared minus inner radius squared — always π on the outside.

### C75 · Shell method

**Formula** — `V = 2π ∫_a^b x·f(x) dx`

**Meaning** — Wrap the solid in cylindrical shells: radius x, height f(x), summed outward from the axis.

**Picture** — 🛢️ shells + 🧻 wrap outward: Nested shells wrap outward from the axis, each adding its thin wall. *(Wrap-outward flow)*

**Scene** (Shell Kiln) — You leave the Washer Shop at the Shell Kiln where nested shells wrap outward from the axis: V = 2π ∫_a^b x·f(x) dx

**Hook** — Circumference times height times thickness — shells wrap, disks stack.

### C76 · Arc length

**Formula** — `L = ∫_a^b √(1 + [f'(x)]²) dx`

**Meaning** — Unroll the curve: every tiny tread dx and tiny rise dy combine under the root.

**Picture** — 🎗️ unrolled curve + 👣 treads + 🕳️ root cave: The curve unrolls into a straight ribbon of treads measured under the root. *(Unroll-to-measure calm)*

**Scene** (Ribbon Path) — You step from the Shell Kiln onto the Ribbon Path where the curve unrolls into treads under the root: L = ∫_a^b √(1 + [f'(x)]²) dx

**Hook** — Pythagoras in miniature: every tread adds dx² + dy² under the root.

### C77 · Surface area of revolution

**Formula** — `S = 2π ∫_a^b f(x)·√(1 + [f'(x)]²) dx`

**Meaning** — Each unrolled tread sweeps a ring of circumference 2πx — sum the rings for the skin.

**Picture** — 💍 rings + 🎗️ treads: Every unrolled tread sweeps a ring and the rings fuse into the solid's skin. *(Ring-fusion shimmer)*

**Scene** (Spinning Surface) — You leave the Ribbon Path and climb to the Spinning Surface where every tread sweeps a ring into the skin: S = 2π ∫_a^b f(x)·√(1 + [f'(x)]²) dx

**Hook** — Arc length times circumference — the skin recipe.

### C78 · Work

**Formula** — `W = ∫_a^b F(x) dx`

**Meaning** — When force varies along the path, slice it and sum the tiny pushes F·dx.

**Picture** — 💪 varying force + 👣 path slices: The varying push is sliced into tiny shoves and summed along the path. *(Shove-by-shove grit)*

**Scene** (Spring Bench) — You leave the Spinning Surface at the Spring Bench where varying pushes are sliced and summed: W = ∫_a^b F(x) dx

**Hook** — Hooke says stretching a spring by x costs kx²/2 — the integral of kx.

### C79 · Probability as area

**Formula** — `P(a ≤ X ≤ b) = ∫_a^b p(x) dx`

**Meaning** — Chance is area under the density curve between two outcomes — and the total area must be 1.

**Picture** — 🎲 density curve + 🧺 chance basket: The chance between two outcomes is scooped as area under the curve. *(Scoop-of-chance clarity)*

**Scene** (Chance Vault) — You step from the Spring Bench into the Chance Vault where chance is scooped as area under the curve: P(a ≤ X ≤ b) = ∫_a^b p(x) dx

**Hook** — Total area 1, partial area probability — calculus runs the dice.

### C80 · Exponential growth (the ODE)

**Formula** — `dy/dt = k·y ⇒ y = y₀·e^{kt}`

**Meaning** — Growth proportional to size is solved by the evergreen — calculus meeting its own differential equation.

**Picture** — 🌱 evergreen + ⏱️ clock + 🔁 self-feeding loop: The rate feeds on the size itself and the evergreen answers the challenge. *(Self-feeding rush)*

**Scene** (Growth Chamber) — You leave the Chance Vault in the Growth Chamber where rate feeds on size and the evergreen answers: dy/dt = k·y ⇒ y = y₀·e^{kt}

**Hook** — Anything that grows by what it already has lives on the evergreen.

---

## Chapter 9 — 🌀 The Infinite Corridor

*Sequences & series · C81 – C90 · walk in: From the Growth Chamber the door opens onto the Sequence Ledge of the Infinite Corridor.*

A corridor that never ends: sequence ledges march toward horizons, a fountain pours geometric beads, and turnstiles decide which series are allowed through the gate of convergence.

### C81 · Sequence limit

**Formula** — `aₙ → L as n → ∞`

**Meaning** — The beads march toward L: past some bead, every one of them lives inside any ε-band.

**Picture** — 📿 beads + 🚪 horizon door: The bead string marches toward the horizon and never leaves the band again. *(March-to-horizon calm)*

**Scene** (Sequence Ledge) — From the Growth Chamber the door opens onto the Sequence Ledge where beads march toward the horizon: aₙ → L as n → ∞

**Hook** — Eventually always inside — the ε-band catches the whole tail.

### C82 · Geometric series

**Formula** — `Σ_{n=0}^∞ arⁿ = a/(1−r),  |r| < 1`

**Meaning** — Each bead is r times the last: if r shrinks, the infinite pile totals exactly a/(1−r).

**Picture** — ⛲ shrinking fountain + 🧺 finite pile: The fountain pours beads each r times smaller and they pile to a finite total. *(Infinite-finite wonder)*

**Scene** (Geometric Fountain) — You step from the Sequence Ledge to the Geometric Fountain where each bead shrinks by r and the pile stays finite: Σ_{n=0}^∞ arⁿ = a/(1−r),  |r| < 1

**Hook** — Infinite beads, finite pile — only when the ratio hides below 1.

### C83 · Telescoping series

**Formula** — `Σ (bₙ − bₙ₊₁) = b₁ − lim bₙ₊₁`

**Meaning** — Middle terms cancel in pairs — the series collapses like a spyglass into its two ends.

**Picture** — 🔭 spyglass + ✖️ cancelling pairs: Every middle term cancels its neighbour and the series collapses to its ends. *(Collapse-to-ends delight)*

**Scene** (Telescoping Bridge) — You leave the Geometric Fountain at the Telescoping Bridge where middle terms cancel in pairs: Σ (bₙ − bₙ₊₁) = b₁ − lim bₙ₊₁

**Hook** — Write two terms, watch the middle vanish — only the ends survive.

### C84 · Divergence test

**Formula** — `aₙ ↛ 0 ⇒ Σ aₙ diverges`

**Meaning** — If the beads do not march to zero, the pile can never be finite — the turnstile rejects it outright.

**Picture** — 🚧 turnstile + 📿 stubborn beads: Beads that refuse to shrink are turned away at the divergence turnstile. *(Turnstile bluntness)*

**Scene** (Divergence Turnstile) — You leave the Telescoping Bridge at the Divergence Turnstile where beads that refuse to shrink are turned away: aₙ ↛ 0 ⇒ Σ aₙ diverges

**Hook** — Terms not going to zero? Diverged — stop work immediately.

### C85 · Integral test

**Formula** — `Σ aₙ converges ⟺ ∫ f(x) dx converges  (aₙ = f(n), f ↓)`

**Meaning** — A decreasing sequence can be tested by the area under its curve — same verdict, both or neither.

**Picture** — 📿 bead string + 🎗️ curve ribbon + 🚪 twin gates: The beads are laid against the curve and both gates open or close together. *(Twin-gate agreement)*

**Scene** (Integral Gate) — You step from the Divergence Turnstile to the Integral Gate where beads and curve are tested together: Σ aₙ converges ⟺ ∫ f(x) dx converges  (aₙ = f(n), f ↓)

**Hook** — A decreasing string is an integral wearing beads — test the area instead.

### C86 · Comparison test

**Formula** — `0 ≤ aₙ ≤ bₙ, Σ bₙ converges ⇒ Σ aₙ converges`

**Meaning** — A smaller non-negative pile under a convergent pile must also converge — borrow the bound.

**Picture** — 🧺 two piles + 📏 borrowed bound: The small pile is laid under the bounded pile and inherits its verdict. *(Borrowed-verdict ease)*

**Scene** (Comparison Shelf) — You leave the Integral Gate at the Comparison Shelf where the small pile inherits the bound's verdict: 0 ≤ aₙ ≤ bₙ, Σ bₙ converges ⇒ Σ aₙ converges

**Hook** — Smaller under a winner wins; bigger over a loser loses.

### C87 · Ratio test

**Formula** — `lim |aₙ₊₁/aₙ| = L < 1 ⇒ Σ aₙ converges`

**Meaning** — Weigh each bead against the next: a constant shrink ratio below 1 seals convergence.

**Picture** — ⚖️ bead ratio + 📉 shrink gauge: Consecutive beads are weighed against each other and a ratio under one seals the gate. *(Ratio-seal certainty)*

**Scene** (Ratio Turntable) — You climb from the Comparison Shelf to the Ratio Turntable where consecutive beads are weighed against each other: lim |aₙ₊₁/aₙ| = L < 1 ⇒ Σ aₙ converges

**Hook** — Factorials and powers? Reach for the ratio test first.

### C88 · Root test

**Formula** — `lim |aₙ|^(1/n) = L < 1 ⇒ Σ aₙ converges`

**Meaning** — Take the n-th root of each bead: the per-bead shrink rate below 1 converges the pile.

**Picture** — 🎛️ root dial + 📿 n-th roots: The dial takes the n-th root of each bead and reads the per-bead shrink rate. *(Dial-turn focus)*

**Scene** (Root Dial) — You leave the Ratio Turntable at the Root Dial where the n-th root of each bead is read: lim |aₙ|^(1/n) = L < 1 ⇒ Σ aₙ converges

**Hook** — Pure n-th powers? The dial reads them best.

### C89 · Alternating series test

**Formula** — `bₙ ↓ 0 ⇒ Σ (−1)ⁿ bₙ converges`

**Meaning** — Shrinking beads that switch signs cancel into convergence — even when the unsigned pile does not.

**Picture** — 🌀 alternating fan + 📉 shrinking weights: The fan flips signs while the beads shrink and the wobble settles to a value. *(Wobble-settle calm)*

**Scene** (Alternating Fan) — You step from the Root Dial to the Alternating Fan where shrinking beads flip signs and settle: bₙ ↓ 0 ⇒ Σ (−1)ⁿ bₙ converges

**Hook** — Shrinking and alternating is enough — absolute size can misbehave.

### C90 · Absolute convergence

**Formula** — `Σ |aₙ| converges ⇒ Σ aₙ converges`

**Meaning** — If the pile of magnitudes converges, the signed pile follows — order can no longer betray you.

**Picture** — 🔒 absolute safe + 📿 stripped magnitudes: All signs are stripped into the safe; once magnitudes settle, the signed series follows. *(Sign-strip safety)*

**Scene** (Absolute Safe) — You leave the Alternating Fan into the Absolute Safe where stripped magnitudes settle first: Σ |aₙ| converges ⇒ Σ aₙ converges

**Hook** — Strip the signs — if that pile stands, the original stands too.

---

## Chapter 10 — 🗼 The Taylor Tower

*Taylor series & approximation · C91 – C100 · walk in: An express stair from the Absolute Safe spirals up into the Derivative Wall of the tower.*

The tower where smooth functions are rebuilt from their derivatives alone: walls of factorial coefficients, scrap-bins of remainder — and at the very top, Euler’s Peak, where the exponential marries the circle.

### C91 · Taylor series

**Formula** — `f(x) = Σ f⁽ⁿ⁾(c)/n! · (x−c)ⁿ`

**Meaning** — Rebuild the function from its derivatives at one centre c — factorial weights, infinite beads.

**Picture** — 🗼 derivative wall + 🧺 factorial basket: Derivatives are gathered, divided by factorials, and poured into the infinite basket. *(Rebuild-from-derivatives awe)*

**Scene** (Derivative Wall) — An express stair from the Absolute Safe spirals up into the Derivative Wall where derivatives are gathered and divided by factorials: f(x) = Σ f⁽ⁿ⁾(c)/n! · (x−c)ⁿ

**Hook** — Derivatives at one point know the whole function — if it is smooth enough.

### C92 · Maclaurin series

**Formula** — `c = 0:  f(x) = Σ f⁽ⁿ⁾(0)/n! · xⁿ`

**Meaning** — The Taylor centre parked at zero — the everyday version you use in expansions.

**Picture** — 📍 zero-centre pin + 🧺 origin basket: The centre pin drops to zero and the basket fills with derivatives at the origin. *(Centre-park ease)*

**Scene** (Zero-Centre Desk) — You step from the Derivative Wall to the Zero-Centre Desk where the pin parks at zero: c = 0:  f(x) = Σ f⁽ⁿ⁾(0)/n! · xⁿ

**Hook** — Maclaurin is just Taylor at zero — no new machinery.

### C93 · Lagrange remainder

**Formula** — `Rₙ(x) = f⁽ⁿ⁺¹⁾(z)/(n+1)! · (x−c)ⁿ⁺¹`

**Meaning** — What the n-th polynomial missed: one more derivative at some hidden point z, weighted by the next power.

**Picture** — 🧵 leftover scrap + 📍 hidden point z: The scrap left after n cuts is measured by the next derivative at a hidden point. *(Scrap-measure honesty)*

**Scene** (Remainder Nook) — You step from the Zero-Centre Desk to the Remainder Nook where the scrap after n cuts is measured at a hidden point: Rₙ(x) = f⁽ⁿ⁺¹⁾(z)/(n+1)! · (x−c)ⁿ⁺¹

**Hook** — The error is a Taylor series of its own, with one more derivative.

### C94 · Evergreen series

**Formula** — `eˣ = Σ_{n=0}^∞ xⁿ/n!`

**Meaning** — The evergreen rebuilt from its own derivatives: at zero every derivative is 1, so every coefficient is 1/n!.

**Picture** — 🌱 evergreen + 🧺 all-ones basket: Every derivative at zero is 1 and the basket pours them over the factorials. *(All-ones abundance)*

**Scene** (Evergreen Series) — You leave the Remainder Nook at the Evergreen Series where every derivative at zero is 1: eˣ = Σ_{n=0}^∞ xⁿ/n!

**Hook** — The function that is its own derivative gets the simplest tower of all.

### C95 · Sine spiral series

**Formula** — `sin x = Σ_{n=0}^∞ (−1)ⁿ x²ⁿ⁺¹/(2n+1)!`

**Meaning** — Only odd powers survive, alternating in sign — the wave rebuilt from its quarter-turns.

**Picture** — 🌊 odd powers + 🔄 alternating signs: Even derivatives vanish at zero and the odd ones alternate down the spiral. *(Odd-survivor elegance)*

**Scene** (Sine Spiral) — You step from the Evergreen Series to the Sine Spiral where only odd powers survive: sin x = Σ_{n=0}^∞ (−1)ⁿ x²ⁿ⁺¹/(2n+1)!

**Hook** — Odd function, odd powers — and every even derivative dies at zero.

### C96 · Cosine spiral series

**Formula** — `cos x = Σ_{n=0}^∞ (−1)ⁿ x²ⁿ/(2n)!`

**Meaning** — The mirror sibling: only even powers, alternating — the quarter-turn standing behind sine.

**Picture** — 🌙 even powers + 🔄 alternation: Odd derivatives vanish and the even ones stack down the parallel spiral. *(Sibling-spiral symmetry)*

**Scene** (Cosine Spiral) — You step from the Sine Spiral into the Cosine Spiral where the even powers stack in alternation: cos x = Σ_{n=0}^∞ (−1)ⁿ x²ⁿ/(2n)!

**Hook** — Cosine is sine shifted a quarter-turn — the towers differ by one power.

### C97 · Log series

**Formula** — `ln(1+x) = Σ_{n=1}^∞ (−1)ⁿ⁺¹ xⁿ/n,  |x| ≤ 1`

**Meaning** — The logarithm rebuilt as an alternating harmonic tower — convergent up to and including x = 1.

**Picture** — 📜 log tower + ↔️ radius-one wall: The tower of alternating fractions rises and stops exactly at the radius-one wall. *(Radius-edge poise)*

**Scene** (Log Series) — You leave the Cosine Spiral at the Log Series where the alternating tower stops at the radius-one wall: ln(1+x) = Σ_{n=1}^∞ (−1)ⁿ⁺¹ xⁿ/n,  |x| ≤ 1

**Hook** — At x = 1 it becomes the alternating harmonic series: ln 2.

### C98 · Geometric mirror

**Formula** — `1/(1−x) = Σ_{n=0}^∞ xⁿ,  |x| < 1`

**Meaning** — The corridor fountain reborn as a Taylor series at zero — the two towers were always one.

**Picture** — ⛲ fountain reborn + 🪞 corridor mirror: The fountain from the corridor is reflected into the tower and both match exactly. *(Corridor-tower recognition)*

**Scene** (Geometric Mirror) — You step from the Log Series to the Geometric Mirror where the corridor fountain matches the tower exactly: 1/(1−x) = Σ_{n=0}^∞ xⁿ,  |x| < 1

**Hook** — The first series you ever met was already a Taylor series.

### C99 · Error bound

**Formula** — `|Rₙ(x)| ≤ M|x−c|ⁿ⁺¹/(n+1)!`

**Meaning** — If the derivatives never exceed M, the approximation error is fenced below by one clean fraction.

**Picture** — 🚧 error fence + 📏 M ceiling: The leftover scrap is fenced under a ceiling M divided by the next factorial. *(Fence-of-certainty)*

**Scene** (Error Bar) — You climb from the Geometric Mirror to the Error Bar where the scrap is fenced under the M ceiling: |Rₙ(x)| ≤ M|x−c|ⁿ⁺¹/(n+1)!

**Hook** — Bigger factorial wins the race — the error dies faster than the terms.

### C100 · Euler's formula

**Formula** — `e^{ix} = cos x + i·sin x`

**Meaning** — The tower's crown: send the evergreen into the imaginary direction and it lands exactly on the circle.

**Picture** — 🌱 imaginary march + 🥧 unit circle + ✨ crown: The evergreen marches into the imaginary direction and lands precisely on the circle. *(Crown-jewel awe)*

**Scene** (Euler's Peak) — You leave the Error Bar and arrive at Euler's Peak where the evergreen marches into the imaginary direction and lands on the circle: e^{ix} = cos x + i·sin x

**Hook** — At x = π: e^{iπ} + 1 = 0 — the crown of the whole palace.

---

*End of notebook. To lock the formulas in, walk **The Calculus Palace** in the app: Map → Walk → Drill.*
