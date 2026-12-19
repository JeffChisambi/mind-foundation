import { pegsFor, type PegItem } from '../lib/major';

/**
 * The Squares Palace (1²–100²).
 *
 * One continuous walk through ten themed wings of ten permanent loci each.
 * Every stop stores a square as:  LOCATION → BASE PEG → SCENE → SQUARE PEGS → n².
 * Each scene opens with the walk-in from the previous locus (or the wing door),
 * so the whole palace reads as a single unbroken journey from the Front Gate
 * to the Peak Beacon.
 */

export interface SquareWing {
  id: number; // 0..9 (0 = 1-10, 1 = 11-20, ..., 9 = 91-100)
  name: string;
  emoji: string;
  rangeLabel: string;
  theme: string;
  /** Two-sentence portrait of the room and its squares. */
  blurb: string;
  /** How you step into this wing from the previous wing's final locus. */
  entrance: string;
  color: string;
  color2: string;
  /** 10 permanent loci in walk order. */
  loci: string[];
}

export interface SquareStop {
  n: number;
  square: number;
  wingId: number;
  posInWing: number; // 0..9
  locus: string;
  basePegs: PegItem[];
  squarePegs: PegItem[];
  /** Vivid impossible motion happening right at the locus. */
  action: string;
  /** Visceral feeling that glues the scene. */
  emotion: string;
  /** Full mini-story: walk-in from the previous locus + event + the square payoff. */
  scene: string;
  /** Ordered beats of the recall chain. */
  chain: string[];
  /** Short arithmetic insight linking this square to its neighbours or structure. */
  hook: string;
}

export const SQUARE_WINGS: SquareWing[] = [
  {
    id: 0,
    name: 'The Porch of Foundations',
    emoji: '🧱',
    rangeLabel: '1² – 10²',
    theme: 'Single-digit roots & first steps',
    blurb:
      "The palace's front garden, where the walk begins. Ten humble stops teach the single-digit squares before the Threshold Step opens into the gallery.",
    entrance: 'The iron Front Gate swings open onto the cobble path of the porch.',
    color: '#818cf8',
    color2: '#312e81',
    loci: [
      'Front Gate', 'Cobble Path', 'Stone Well', 'Oak Bench', 'Garden Arch',
      'Sundial Plinth', 'Lantern Post', 'Ivy Wall', 'Bronze Bell', 'Threshold Step',
    ],
  },
  {
    id: 1,
    name: 'The Teen Gallery',
    emoji: '🖼️',
    rangeLabel: '11² – 20²',
    theme: 'Hundreds & classic 3-digit squares',
    blurb:
      'A skylit art gallery hung with framed squares from 121 to 400. You enter across the Foyer Rug and leave through the Gallery Exit into the cloister.',
    entrance: "The porch's Threshold Step slides you across the Foyer Rug.",
    color: '#38bdf8',
    color2: '#0c4a6e',
    loci: [
      'Foyer Rug', 'Coat Rack', 'Marble Bust', 'Velvet Rope', 'Gilded Frame',
      'Display Case', 'Spiral Banister', 'Skylight Bench', 'Curator Desk', 'Gallery Exit',
    ],
  },
  {
    id: 2,
    name: 'The Twenties Cloister',
    emoji: '🏛️',
    rangeLabel: '21² – 30²',
    theme: '400s to 900s along stone arches',
    blurb:
      'A stone cloister wrapped around a herb garden, walked arch by arch. The East Archway admits you; the West Archway releases you into the foundry heat.',
    entrance: 'The Gallery Exit spills you under the cloister’s East Archway.',
    color: '#34d399',
    color2: '#064e3b',
    loci: [
      'East Archway', 'Herb Bed', 'Rain Cistern', 'Carved Pillar', 'Stone Gargoyle',
      'Mossy Fountain', 'Bell Rope', 'Cloister Bench', 'Sundial Gate', 'West Archway',
    ],
  },
  {
    id: 3,
    name: 'The Thirties Foundry',
    emoji: '⚒️',
    rangeLabel: '31² – 40²',
    theme: 'Crossing into 4-digit squares (961–1,600)',
    blurb:
      'A roaring iron foundry of bellows, vats and sparks — where the squares leap past a thousand. The Bellows Door breathes you in; the Iron Shutters spit you out.',
    entrance: 'The West Archway leads straight into the blast of the Bellows Door.',
    color: '#fbbf24',
    color2: '#78350f',
    loci: [
      'Bellows Door', 'Coal Hopper', 'Anvil Block', 'Quench Trough', 'Hammer Rack',
      'Smelting Vat', 'Ingot Cart', 'Sparks Grate', 'Foreman Bench', 'Iron Shutters',
    ],
  },
  {
    id: 4,
    name: 'The Forties Conservatory',
    emoji: '🌿',
    rangeLabel: '41² – 50²',
    theme: '1,681 to 2,500 in glass & mist',
    blurb:
      'A misty glasshouse of ferns, koi and cacti, 1,681 climbing to 2,500. You arrive through sliding glass and exit at the Garden Door beneath the observatory stairs.',
    entrance: 'Behind the Iron Shutters, glass doors slide you into the vestibule.',
    color: '#2dd4bf',
    color2: '#134e4a',
    loci: [
      'Glass Vestibule', 'Fern Terrace', 'Orchid Shelf', 'Misting Pipe', 'Koi Basin',
      'Cedar Bridge', 'Bamboo Screen', 'Potting Table', 'Cactus Dome', 'Garden Door',
    ],
  },
  {
    id: 5,
    name: 'The Fifties Observatory',
    emoji: '🔭',
    rangeLabel: '51² – 60²',
    theme: '2,601 to 3,600 under the dome',
    blurb:
      'A copper dome of telescopes and star charts, climbed by a brass spiral from 2,601 to 3,600. The Roof Platform drops you out into the night market.',
    entrance: 'The Garden Door opens onto the observatory’s Brass Hatch.',
    color: '#c084fc',
    color2: '#581c87',
    loci: [
      'Brass Hatch', 'Star Chart', 'Orrery Table', 'Lens Cabinet', 'Pendulum Pit',
      'Telescope Pier', 'Balcony Rail', 'Comet Alcove', 'Clock Drive', 'Roof Platform',
    ],
  },
  {
    id: 6,
    name: 'The Sixties Bazaar',
    emoji: '🏮',
    rangeLabel: '61² – 70²',
    theme: '3,721 to 4,900 through market stalls',
    blurb:
      'A lantern-lit market of silk, spice and hammered brass, 3,721 to 4,900. The curtain drops you under the Silk Canopy; the Bazaar Gate spits you into the vaults.',
    entrance: 'You descend from the Roof Platform through the bazaar curtain onto the Silk Canopy.',
    color: '#fb7185',
    color2: '#881337',
    loci: [
      'Silk Canopy', 'Spice Counter', 'Carpet Loom', 'Brass Scales', 'Tea Samovar',
      'Lantern Stall', 'Pottery Shelf', 'Drum Corner', 'Sweetmeat Cart', 'Bazaar Gate',
    ],
  },
  {
    id: 7,
    name: 'The Seventies Treasury',
    emoji: '🪙',
    rangeLabel: '71² – 80²',
    theme: '5,041 to 6,400 in gilded vaults',
    blurb:
      'Gilded vaults of ledgers, rubies and coin presses where every square glitters above five thousand. The Bazaar Gate grinds open at the Vault Wheel.',
    entrance: 'The Bazaar Gate grinds open into the gilded Vault Wheel.',
    color: '#f59e0b',
    color2: '#7c2d12',
    loci: [
      'Vault Wheel', 'Gold Ledger', 'Coin Press', 'Ruby Tray', 'Silver Chest',
      'Crown Case', 'Scale Pedestal', 'Velvet Drawer', 'Key Rack', 'Steward Door',
    ],
  },
  {
    id: 8,
    name: 'The Eighties Harbor',
    emoji: '⚓',
    rangeLabel: '81² – 90²',
    theme: '6,561 to 8,100 along the pier',
    blurb:
      'A working harbor of cranes, buoys and salt rope, curving from 6,561 to 8,100 out along the pier. The trail up the summit starts at the Breakwater End.',
    entrance: 'The Steward Door opens onto the harbor wall at the Harbor Bollard.',
    color: '#60a5fa',
    color2: '#1e3a8a',
    loci: [
      'Harbor Bollard', 'Rope Coil', 'Cargo Crane', 'Fisherman Crate', 'Lighthouse Step',
      'Compass Buoy', 'Anchor Chain', 'Timber Pier', 'Sail Loft', 'Breakwater End',
    ],
  },
  {
    id: 9,
    name: 'The Nineties Summit',
    emoji: '🏔️',
    rangeLabel: '91² – 100²',
    theme: '8,281 to 10,000 at the peak',
    blurb:
      'The climb to the palace roof: cairns, ridges and a final beacon, 8,281 to 10,000. Base Camp starts it; the Peak Beacon finishes all one hundred squares.',
    entrance: 'The Breakwater End meets the Base Camp trail.',
    color: '#a78bfa',
    color2: '#4c1d95',
    loci: [
      'Base Camp', 'Snow Bridge', 'Ice Cairn', 'Rope Traverse', 'Windy Ridge',
      'Flagpole', 'Granite Ledge', 'Eagle Nest', 'Summit Bell', 'Peak Beacon',
    ],
  },
];

type StopContent = { action: string; emotion: string; scene: string; hook: string };

/** Hand-written content for stops 1..100 (keyed by n). */
const CONTENT: Record<number, StopContent> = {
  // ---------- Wing 0 · The Porch of Foundations (1²–10²) ----------
  1: {
    action: 'The iron knocker lifts by itself, taps once, and a Top Hat tips back on the gatepost.',
    emotion: 'Quiet beginnings',
    scene:
      'Pushing open the palace Front Gate, you find a black Top Hat (1) perched on the knocker. It tips its brim to you — then tips again into its own reflection until Hat meets Hat and the number 1 glows on the oak. One times one is still one: 1.',
    hook: '1² = 1 — the seed square; every bigger square in the palace grows from it.',
  },
  2: {
    action: 'A hen pecks the cobblestones and yanks up fistfuls of hair-colored ribbon.',
    emotion: 'Giggly surprise',
    scene:
      'Following the cobble path from the Front Gate, a white Hen (2) struts ahead of you, pecking the stones. Each peck sprouts a tuft of red Hair (4) that sticks straight up — four tufts in a row, two by two: 2 × 2 = 4.',
    hook: '2² = 4 — double one twice and you land on four.',
  },
  3: {
    action: 'A glazed ham on the well rim wakes a ring of bees that spiral upward in threes.',
    emotion: 'Sweet alarm',
    scene:
      'You leave the Cobble Path and lean over the Stone Well, where a glossy Ham (3) rests on the rim. The smell wakes nine Bees (9) that rise in a humming ring above the water — three threes circling the stones: 3 × 3 = 9.',
    hook: '3² = 9 — three threes; the first square that is also a cube (3³).',
  },
  4: {
    action: 'A ribbon of hair draped over the bench snags a waiter’s silver dish mid-spin.',
    emotion: 'Clattering tension',
    scene:
      'Crossing from the Stone Well to the Oak Bench, you drape a ribbon of Hair (4) over the backrest. A passing waiter’s silver Dish (16) snags it and spins — stacking sixteen gleaming plates in four rows of four: 4 × 4 = 16.',
    hook: '4² = 16 — four fours.',
  },
  5: {
    action: 'Hail pelts through the arch and every stone hardens mid-air into a steel nail.',
    emotion: 'Stinging rush',
    scene:
      'Past the Oak Bench, under the Garden Arch a sudden squall of Hail (5) rattles the trellis, and every stone hardens mid-air into a steel Nail (25) — five rows of five nails pinning the arch’s banner to the wood: 5 × 5 = 25.',
    hook: '5² = 25 — a quarter of 100, so quartering 100 brings you home.',
  },
  6: {
    action: 'A lone shoe scrapes the sundial and strikes a ring of thirty-six matches alight.',
    emotion: 'Sparking glee',
    scene:
      'Leaving the Garden Arch behind, you reach the Sundial Plinth where a runaway Shoe (6) hops the stone and scrapes a spark — thirty-six Matches (36) flare up around the dial in six blazing rows of six: 6 × 6 = 36.',
    hook: '6² = 36 — six sixes.',
  },
  7: {
    action: 'A drowsy cow rests on the post and forty-nine rope coils weave a net around the lamp.',
    emotion: 'Warm wonder',
    scene:
      'A few steps past the Sundial Plinth, a drowsy Cow (7) leans against the Lantern Post iron. From its horns unwind forty-nine coils of Rope (49) that weave a seven-by-seven net around the glowing lamp: 7 × 7 = 49.',
    hook: '7² = 49 — seven sevens; one short of the round 50.',
  },
  8: {
    action: 'The ivy pulses and pops sixty-four glass jars out of its stems in eight shelves.',
    emotion: 'Leafy shock',
    scene:
      'You leave the Lantern Post and press your palm to the Ivy Wall where a thick vine of Ivy (8) pulses under the leaves. It pops sixty-four glass Jars (64) from its stems — eight shelves of eight, each jar catching the light: 8 × 8 = 64.',
    hook: '8² = 64 — eight eights; double 32, double again to 64.',
  },
  9: {
    action: 'One bee bumps the bronze bell and the toll shakes eighty-one fat drops from the comb.',
    emotion: 'Ear-buzzing jolt',
    scene:
      'Past the Ivy Wall, a single Bee (9) bumps the Bronze Bell and the deep toll shakes the hive above it — eighty-one golden drops of Fat (81) fall in nine globules of nine: 9 × 9 = 81.',
    hook: '9² = 81 — nine nines; drop the 8 and you have 9².',
  },
  10: {
    action: 'Ten toes stamp the threshold and a hundred more toes appear at a shallow tide line.',
    emotion: 'Threshold thrill',
    scene:
      'Hearing the Bronze Bell fade behind you, you stamp your ten Toes (10) on the Threshold Step and splash into a shallow mirror of Sea (0) at the doorway — ten toes again, ten times over, a hundred toes at the tide line: 10 × 10 = 100.',
    hook: '10² = 100 — ten tens: the first power-of-ten square, the porch to the whole palace.',
  },

  // ---------- Wing 1 · The Teen Gallery (11²–20²) ----------
  11: {
    action: 'A fat toad croaks on the rug and spits up a dented tin wearing a top hat.',
    emotion: 'Slimy delight',
    scene:
      'Stepping from the porch Threshold onto the Teen Gallery’s Foyer Rug, a plump Toad (11) croaks and spits out a dented Tin Can (12) crowned with a Top Hat (1) — Tin plus Hat spells one hundred twenty-one: 11 × 11 = 121.',
    hook: '11² = 121 — eleven-eleven, the palindromic square you can read both ways.',
  },
  12: {
    action: 'A tin can rolls off the coat rack and morphs into a flaming tire trailing hair.',
    emotion: 'Screeching heat',
    scene:
      'Crossing from the Foyer Rug to the Coat Rack, you hang your coat — and a Tin Can (12) rattles off the pegs, hits the floor and rolls out as a blazing Tire (14) with a ribbon of red Hair (4) streaming behind it: 12 × 12 = 144.',
    hook: '12² = 144 — a dozen dozen; say “a dozen” and 144 answers.',
  },
  13: {
    action: 'A dime flips onto the bust’s pedestal and a wobbling dish balances a bee on top.',
    emotion: 'Tightrope nerves',
    scene:
      'Past the Coat Rack, beside the Marble Bust, a Dime (13) flips high and lands on the pedestal, where a silver Dish (16) wobbles on its rim with a Bee (9) glued to the crown — thirteen thirteens: 13 × 13 = 169.',
    hook: '13² = 169 — thirteen thirteens.',
  },
  14: {
    action: 'A rolling tire skids into the velvet rope and wraps itself in tape with a shoe stuck on.',
    emotion: 'Sticky adrenaline',
    scene:
      'Leaving the Marble Bust behind, a runaway Tire (14) skids along the Velvet Rope and wraps itself in glossy Tape (19) — a Shoe (6) stuck fast to the free end, swinging as the tire spins: 14 × 14 = 196.',
    hook: '14² = 196 — fourteen fourteens.',
  },
  15: {
    action: 'The floor tile levitates into the gilt frame where a nun shakes a hail machine.',
    emotion: 'Weightless awe',
    scene:
      'You step past the Velvet Rope and the square Tile (15) you kicked up sticks fast to the Gilded Frame; inside the gilt, a Nun (22) in the painting shakes a Hail (5) machine until two hundred twenty-five hailstones clatter along the gold: 15 × 15 = 225.',
    hook: '15² = 225 — a quarter of 900 (30²), so halving 30 squares it.',
  },
  16: {
    action: 'A silver dish spins on its edge and sprouts a nail that stabs a shoe to the velvet.',
    emotion: 'Sharp balance',
    scene:
      'Through the Gilded Frame arch into the Display Case, a silver Dish (16) spins on its edge, sprouts a steel Nail (25) and drives it through a Shoe (6) into the velvet lining — sixteen sixteen-times: 16 × 16 = 256.',
    hook: '16² = 256 — sixteen sixteens; a computer’s favourite round square.',
  },
  17: {
    action: 'Sliding the banister, a brass tack fires from your pocket and pins a knife mid-air.',
    emotion: 'Pinned yelp',
    scene:
      'Clear of the Display Case, you slide down the Spiral Banister — a brass Tack (17) fires from your pocket and pins a gleaming Knife (28) to the rail, a Bee (9) buzzing on the handle as you skid to a stop: 17 × 17 = 289.',
    hook: '17² = 289 — seventeen seventeens.',
  },
  18: {
    action: 'A dove bursts through the skylight and lands on a crescent moon comb of red hair.',
    emotion: 'Sudden peace',
    scene:
      'You reach the Skylight Bench below the Spiral Banister; above it a Dove (18) bursts through the glass panes and lands on a crescent Moon (32) hung in the frame, trailing a comb of red Hair (4): 18 × 18 = 324.',
    hook: '18² = 324 — eighteen eighteens.',
  },
  19: {
    action: 'Tape unwinds across the curator’s desk, dragging a lit match that sets a top hat alight.',
    emotion: 'Smoky focus',
    scene:
      'Past the Skylight Bench, on the Curator Desk, a roll of Tape (19) unwinds across the ledgers, dragging a struck Match (36) that sets a Top Hat (1) alight — the hat spins, smoking, as nineteen nineteens burn bright: 19 × 19 = 361.',
    hook: '19² = 361 — nineteen nineteens.',
  },
  20: {
    action: 'A nose twitches at the exit and follows a floating rose out across a lapping sea.',
    emotion: 'Breezy release',
    scene:
      'You leave the Curator Desk for the Gallery Exit, where a Nose (20) on your face pulls you through the doorway after a floating Rose (40) that bobs on a shallow Sea (0) in the cloister court — twenty twenties: 20 × 20 = 400.',
    hook: '20² = 400 — twenty twenties, four hundreds: double 200 and you are there.',
  },

  // ---------- Wing 2 · The Twenties Cloister (21²–30²) ----------
  21: {
    action: 'A volleyball net drops from the arch and catches an oarsman rowing under a top hat.',
    emotion: 'Court-side glee',
    scene:
      'Ducking through the East Archway straight from the Gallery Exit, a Volleyball Net (21) drops onto your shoulders — beneath it a Rower (44) in a Top Hat (1) rows his shell straight through the mesh: 21 × 21 = 441.',
    hook: '21² = 441 — twenty-one squared; 441 is 21 rows of 21.',
  },
  22: {
    action: 'A nun kneels at the herb bed and blesses a roof tile sprouting a strand of red hair.',
    emotion: 'Herbal reverence',
    scene:
      'Past the East Archway, tending the Herb Bed, a Nun (22) kneels and blesses a terracotta Roof (48) tile set in the thyme — a strand of red Hair (4) sprouts from the ridge as the herbs hum: 22 × 22 = 484.',
    hook: '22² = 484 — twenty-two doubled is 44, and 44² is 1,936; here you only need 484.',
  },
  23: {
    action: 'A garden gnome surfaces from the cistern riding a lion with a bee on its mane.',
    emotion: 'Absurd majesty',
    scene:
      'You leave the Herb Bed for the Rain Cistern, where a Garden Gnome (23) surfaces up to his beard, riding a Lion (52) that paddles through the water with a Bee (9) clinging to its mane: 23 × 23 = 529.',
    hook: '23² = 529 — twenty-three squared; 5 + 2 + 9 = 16, which is 4².',
  },
  24: {
    action: 'Nero the lion paws a padlock on the pillar with a shoe dangling from the shackle.',
    emotion: 'Royal swagger',
    scene:
      'You leave the Rain Cistern and circle the Carved Pillar, where Nero the lion (24) sits king of the cloister, pawing a heavy Lock (57) with a Shoe (6) dangling from its shackle: 24 × 24 = 576.',
    hook: '24² = 576 — twice 288, or four dozen-dozen (4 × 144).',
  },
  25: {
    action: 'A giant nail drives itself through a chain as hail rattles down the gargoyle’s back.',
    emotion: 'Cold conviction',
    scene:
      'Past the Carved Pillar, on the Stone Gargoyle’s ledge a giant Nail (25) drives itself through a hanging Chain (62) while Hail (5) rattles off the stone wings — twenty-five nails, twenty-five hailstones: 25 × 25 = 625.',
    hook: '25² = 625 — five to the fourth power (5⁴), a quarter of 2,500.',
  },
  26: {
    action: 'A crisp nacho dives off the fountain rim and turns mid-air into a chick in a shoe.',
    emotion: 'Crunchy shock',
    scene:
      'You step from the Stone Gargoyle down to the Mossy Fountain, where a crisp Nacho (26) bounces off the rim, dives toward the water and turns mid-air into a fluffy Chick (67) wearing a Shoe (6): 26 × 26 = 676.',
    hook: '26² = 676 — twenty-six squared.',
  },
  27: {
    action: 'You pull the bell rope and a giraffe’s neck swings out with a spinning coin on top.',
    emotion: 'Neck-craning awe',
    scene:
      'Leaving the Mossy Fountain, you give the Bell Rope a tug and a Giraffe’s Neck (27) swings out of the belfry, a Coin (72) with a Bee (9) stuck to it spinning at the very tip: 27 × 27 = 729.',
    hook: '27² = 729 — twenty-seven cubed too (27 = 3³, so 27² = 9³ = 729).',
  },
  28: {
    action: 'A knife carves a cave mouth in the wall and hair curtains the opening.',
    emotion: 'Cave-chill hush',
    scene:
      'You leave the Bell Rope and crouch under the Cloister Bench, where a Knife (28) scrapes along the plaster and carves a Cave (78) mouth in the wall, a curtain of Hair (4) hanging over the dark: 28 × 28 = 784.',
    hook: '28² = 784 — twenty-eight squared; 784 is 4 × 196 (double 14², double again).',
  },
  29: {
    action: 'A door knob turns itself and opens onto a fire spinning a top hat on a poker.',
    emotion: 'Flinty surprise',
    scene:
      'Rounding the Cloister Bench, you reach the Sundial Gate where a brass Door Knob (29) turns by itself and swings the wicket open onto a Fire (84) that spins a Top Hat (1) on a poker like a baton: 29 × 29 = 841.',
    hook: '29² = 841 — twenty-nine squared.',
  },
  30: {
    action: 'A mouse squeaks under the arch and hops a double-decker bus fording the sea.',
    emotion: 'Splashing escape',
    scene:
      'Squeaking away from the Sundial Gate and through the West Archway, a Mouse (30) dodges your boots and hops a double-decker Bus (90) just as it fords the shallow Sea (0) beyond the cloister — thirty thirties: 30 × 30 = 900.',
    hook: '30² = 900 — thirty thirties, nine hundreds: one hundred short of the round 1,000.',
  },

  // ---------- Wing 3 · The Thirties Foundry (31²–40²) ----------
  31: {
    action: 'The bellows blast drops you onto a yoga mat where a bush in a top hat sprouts.',
    emotion: 'Blast-off calm',
    scene:
      'You push through the Bellows Door straight from the West Archway and the blast drops you onto a Yoga Mat (31) — on it a Bush (96) in a Top Hat (1) sprouts from the hot air, leaves rattling: 31 × 31 = 961.',
    hook: '31² = 961 — the first square past 900; 961 is 31 rows of 31.',
  },
  32: {
    action: 'A crescent moon slides down the coal hopper and lands a toes stamp on Nero.',
    emotion: 'Lunar thud',
    scene:
      'Past the Bellows Door, a crescent Moon (32) slides down the Coal Hopper with the coal and lands toe-first — a row of ten Toes (10) stamping Nero the lion (24) flat on the grate: 32 × 32 = 1,024.',
    hook: '32² = 1,024 — two to the tenth power (2¹⁰), the kilobyte square.',
  },
  33: {
    action: 'A mummy stomps the anvil and leaves ten toe prints beside a gold fob.',
    emotion: 'Dust-choked bang',
    scene:
      'You leave the Coal Hopper for the Anvil Block, where a bandaged Mummy (33) stomps with both feet, leaving ten Toes (10) prints scorched into the metal beside a ticking gold Fob (89): 33 × 33 = 1,089.',
    hook: '33² = 1,089 — thirty-three squared.',
  },
  34: {
    action: 'A mare rears at the trough and a toad on a leash splashes into the steam.',
    emotion: 'Mane-flying shock',
    scene:
      'Stepping over the Anvil Block to the Quench Trough, a Mare (34) rears, and the Toad (11) on her Leash (56) swings wide and splashes straight into the hissing steam — thirty-four squared hisses back: 34 × 34 = 1,156.',
    hook: '34² = 1,156 — thirty-four squared.',
  },
  35: {
    action: 'A letter of mail flutters down and pins a tin can to a giant nail.',
    emotion: 'Papercut panic',
    scene:
      'You leave the Quench Trough and reach for a hammer at the Hammer Rack when a Letter of Mail (35) flutters down, pinning a Tin (12) can onto a giant Nail (25) driven through the rack: 35 × 35 = 1,225.',
    hook: '35² = 1,225 — an odd multiple of 5, so its square always ends in 25.',
  },
  36: {
    action: 'A match drops in the vat and ignites a tin rocket that crashes into a bush.',
    emotion: 'Whooshing fire',
    scene:
      'Past the Hammer Rack, a Match (36) drops into the Smelting Vat and the fumes ignite — a Tin (12) rocket shrieks out and crashes into a scorched Bush (96) by the wall: 36 × 36 = 1,296.',
    hook: '36² = 1,296 — thirty-six squared.',
  },
  37: {
    action: 'A coffee mug tips on the ingot cart and its spill becomes a coin ship.',
    emotion: 'Steamy amusement',
    scene:
      'You leave the Smelting Vat and climb to the Ingot Cart where a steaming Coffee Mug (37) tips and its spill becomes a tiny Ship (69) carrying a Dime (13) as its only cargo across the molten glow: 37 × 37 = 1,369.',
    hook: '37² = 1,369 — thirty-seven squared.',
  },
  38: {
    action: 'Sparks flicker into a movie screen where a tire rows a boat through the grate.',
    emotion: 'Cinema buzz',
    scene:
      'Sparks trailing from the Ingot Cart flicker up the wall at the Sparks Grate and freeze into a Movie (38) screen, where a Tire (14) tows a Rower (44) oaring across a sea of embers: 38 × 38 = 1,444.',
    hook: '38² = 1,444 — double 19, so it is four 19² (4 × 361).',
  },
  39: {
    action: 'A map unrolls on the foreman’s bench showing a tile island inside a net.',
    emotion: 'Charted focus',
    scene:
      'You cross from the Sparks Grate to the Foreman Bench, where a Map (39) unrolls across the wood — its workshop island shows a square Tile (15) at the centre, ringed by a giant Volleyball Net (21) offshore: 39 × 39 = 1,521.',
    hook: '39² = 1,521 — thirty-nine squared; 39 + 21 = 60, and 1,521 + 79 = 1,600 (40²).',
  },
  40: {
    action: 'The iron shutters slam and a rose wilts onto a dish drowning in red sauce.',
    emotion: 'Dramatic close',
    scene:
      'Leaving the Foreman Bench, you bolt the Iron Shutters against the heat and a Rose (40) wilts on the sill, its petals falling onto a silver Dish (16) heaped with red Sauce (00) — forty forties: 40 × 40 = 1,600.',
    hook: '40² = 1,600 — forty forties, sixteen hundreds: double 800 and you are there.',
  },

  // ---------- Wing 4 · The Forties Conservatory (41²–50²) ----------
  41: {
    action: 'A rat sprints across the glass carrying a greasy dish with a slice of fat on it.',
    emotion: 'Skittering haste',
    scene:
      'Glass doors slide you from the Iron Shutters into the Glass Vestibule, where a Rat (41) sprints across the wet floor with a greasy Dish (16) and a slice of Fat (81) sliding on top: 41 × 41 = 1,681.',
    hook: '41² = 1,681 — forty-one squared.',
  },
  42: {
    action: 'Warm rain pins a brass tack through a jar with every single drop.',
    emotion: 'Pitter-patter focus',
    scene:
      'Out of the Glass Vestibule, Rain (42) drums the ferns of the Fern Terrace, and every drop pins a brass Tack (17) straight through a glass Jar (64) standing on the rail — sixteen by sixteen of them: 42 × 42 = 1,764.',
    hook: '42² = 1,764 — forty-two squared.',
  },
  43: {
    action: 'A ram head-butts the orchid shelf and frees a dove tangled in rope.',
    emotion: 'Battering release',
    scene:
      'You leave the Fern Terrace for the Orchid Shelf, where a Ram (43) lowers his horns and head-butts the frame — a Dove (18) bursts free of the tangled Rope (49) and spirals up through the mist: 43 × 43 = 1,849.',
    hook: '43² = 1,849 — forty-three squared.',
  },
  44: {
    action: 'An oarsman rows under the misting pipe and snags tape with a match flaring on the end.',
    emotion: 'Regatta spark',
    scene:
      'You leave the Orchid Shelf and pass under the Misting Pipe as a Rower (44) rows his shell through the spray, snagging a trailing strip of Tape (19) with a lit Match (36) flaring at its end: 44 × 44 = 1,936.',
    hook: '44² = 1,936 — the digits split 19 | 36, exactly its tape-and-match pegs.',
  },
  45: {
    action: 'A bread roll bounces off your nose into the koi basin and floats on a nail raft.',
    emotion: 'Crumbly giggles',
    scene:
      'Past the Misting Pipe beside the Koi Basin, a Bread Roll (45) bounces off your Nose (20), arcs over the water and lands floating on a raft of Nail (25) spikes that the koi circle warily: 45 × 45 = 2,025.',
    hook: '45² = 2,025 — forty-five squared; it ends in 25 like every square of a multiple of 5 that is odd.',
  },
  46: {
    action: 'A cockroach skitters across the cedar bridge into a net draped over a dish.',
    emotion: 'Shiver-sprint',
    scene:
      'You leave the Koi Basin and a Roach (46) skitters across the Cedar Bridge and dives into a Volleyball Net (21) draped over a silver Dish (16) at the far post, legs pedalling the mesh: 46 × 46 = 2,116.',
    hook: '46² = 2,116 — forty-six squared.',
  },
  47: {
    action: 'A rock sails through the bamboo screen into a nun’s soapy hands.',
    emotion: 'Soapy startle',
    scene:
      'You step from the Cedar Bridge toward the Bamboo Screen as a Rock (47) sails through it with a crack and lands in a Nun’s (22) soapy hands at the basin — Soap (09) suds erupting over her sleeves: 47 × 47 = 2,209.',
    hook: '47² = 2,209 — forty-seven squared.',
  },
  48: {
    action: 'A roof tile shelters a gnome watering a zero seed on the potting table.',
    emotion: 'Tender mischief',
    scene:
      'You leave the Bamboo Screen for the Potting Table, where a Roof (48) tile shelters a Garden Gnome (23) who waters a glowing Zero (04) seed — it sprouts a ring of light as the soil darkens: 48 × 48 = 2,304.',
    hook: '48² = 2,304 — forty-eight squared; 48 is 50 − 2, so 2,304 is 2,500 − 196.',
  },
  49: {
    action: 'A rope tossed up the dome lassoes a lion beside a sprouting seed.',
    emotion: 'Clean loop',
    scene:
      'From the Potting Table you toss a Rope (49) up into the Cactus Dome; it loops perfectly around Nero the lion (24) on the gantry beside a sprouting Seed (01): 49 × 49 = 2,401.',
    hook: '49² = 2,401 — exactly 99 below 50² (2,500): the neighbour square of the round fifty.',
  },
  50: {
    action: 'A lace ribbon at the garden door ties a nail to a jar of sauce.',
    emotion: 'Ceremonial finish',
    scene:
      'You climb from the Cactus Dome to the Garden Door, where a ribbon of Lace (50) ties itself around a Nail (25) and a jar of red Sauce (00) hanging on the handle — half of 5,000 in a bow: 50 × 50 = 2,500.',
    hook: '50² = 2,500 — half of 5,000, and a quarter of the palace roof (10,000).',
  },

  // ---------- Wing 5 · The Fifties Observatory (51²–60²) ----------
  51: {
    action: 'The brass hatch pops and a pot lid clatters out spinning into a nacho with a seed.',
    emotion: 'Lid-rattle jolt',
    scene:
      'You twist open the Brass Hatch straight from the Garden Door, and a Pot Lid (51) clatters out, spinning across the floor into a Nacho (26) planted with a glowing Seed (01): 51 × 51 = 2,601.',
    hook: '51² = 2,601 — fifty-one squared; 51 is 50 + 1, so 2,601 = 2,500 + 100 + 1.',
  },
  52: {
    action: 'A lion on the star chart stretches his neck toward a glowing zero star.',
    emotion: 'Starlit stretch',
    scene:
      'You leave the Brass Hatch and climb to the Star Chart, where a Lion (52) painted among the constellations stretches his Neck (27) toward a glowing Zero (04) star pinned at the chart’s edge: 52 × 52 = 2,704.',
    hook: '52² = 2,704 — fifty-two squared.',
  },
  53: {
    action: 'A lamb hops onto the orrery and butts a knife through a bar of soap.',
    emotion: 'Woolly thwack',
    scene:
      'You step from the Star Chart to the Orrery Table as a Lamb (53) hops between the whirring planets and butts a Knife (28) clean through a bar of Soap (09) spinning on Mars: 53 × 53 = 2,809.',
    hook: '53² = 2,809 — fifty-three squared.',
  },
  54: {
    action: 'A fishing lure swings from the cabinet and hooks a door knob onto a dish.',
    emotion: 'Hook-line snap',
    scene:
      'You leave the Orrery Table for the Lens Cabinet, where a Fishing Lure (54) swings on its line and hooks a Door Knob (29) — hoisting it straight onto a silver Dish (16) balanced on the shelf: 54 × 54 = 2,916.',
    hook: '54² = 2,916 — fifty-four squared.',
  },
  55: {
    action: 'A lily blooms at the pendulum pit and a mouse rides the swing’s nail bob.',
    emotion: 'Petal-swing sway',
    scene:
      'You pass the Lens Cabinet and look down into the Pendulum Pit, where a Lily (55) blooms from the swinging chain and a Mouse (30) rides the Nail (25) bob back and forth, whiskers flying: 55 × 55 = 3,025.',
    hook: '55² = 3,025 — fifty-five squared; it ends in 25, like all odd multiples of 5.',
  },
  56: {
    action: 'A leash tugs a yoga mat along the pier where a match lights the way.',
    emotion: 'Leash-tug hustle',
    scene:
      'Climbing out of the Pendulum Pit, your Leash (56) tugs a Yoga Mat (31) down the Telescope Pier, and a Match (36) struck on the railing lights the path ahead in quick orange flares: 56 × 56 = 3,136.',
    hook: '56² = 3,136 — fifty-six squared.',
  },
  57: {
    action: 'A padlocked rail catches a crescent moon hung on rope.',
    emotion: 'Click of certainty',
    scene:
      'You leave the Telescope Pier for the Balcony Rail, where a Lock (57) snaps shut on the iron — inside its shackle hangs a crescent Moon (32) suspended on a Rope (49) from the dome: 57 × 57 = 3,249.',
    hook: '57² = 3,249 — fifty-seven squared.',
  },
  58: {
    action: 'A leaf drifts into the comet alcove and wraps a mummy whose jar glows.',
    emotion: 'Whispering drift',
    scene:
      'You step from the Balcony Rail toward the Comet Alcove as a dry Leaf (58) drifts in and wraps itself around a small Mummy (33) whose glass Jar (64) glows with captured starlight: 58 × 58 = 3,364.',
    hook: '58² = 3,364 — fifty-eight squared.',
  },
  59: {
    action: 'A red lip prints a kiss on the clock drive as a mare stamps beside a sizzling patty.',
    emotion: 'Kiss-sizzle heat',
    scene:
      'You leave the Comet Alcove for the Clock Drive, where a glossy red Lip (59) prints a kiss on the gear and a Mare (34) stamps down beside a sizzling Fat (81) patty dropped on the cogs: 59 × 59 = 3,481.',
    hook: '59² = 3,481 — fifty-nine squared; 59 is 60 − 1, so 3,481 = 3,600 − 119.',
  },
  60: {
    action: 'A wedge of cheese melts over a match dip in sauce on the roof platform.',
    emotion: 'Melted triumph',
    scene:
      'You climb from the Clock Drive to the Roof Platform under the open dome, where a wedge of Cheese (60) melts over a Match (36) dip in red Sauce (00) — sixty sixties bubbling to a golden crust: 60 × 60 = 3,600.',
    hook: '60² = 3,600 — sixty sixties, thirty-six hundreds: double 1,800 and you are there.',
  },

  // ---------- Wing 6 · The Sixties Bazaar (61²–70²) ----------
  61: {
    action: 'A paper jet zoomes under the silk canopy and crash-lands in a coffee mug in a net.',
    emotion: 'Loop-de-loop thrill',
    scene:
      'You descend from the Roof Platform through the bazaar curtain onto the Silk Canopy, where a Paper Jet (61) zoomes under the silk and crash-lands in a Coffee Mug (37) inside a Volleyball Net (21): 61 × 61 = 3,721.',
    hook: '61² = 3,721 — sixty-one squared.',
  },
  62: {
    action: 'A chain rattles across the spice counter dragging a movie poster of an oarsman.',
    emotion: 'Clank-and-smoke',
    scene:
      'You leave the Silk Canopy for the Spice Counter, where a heavy Chain (62) rattles along and drags a mini Movie (38) poster of a Rower (44) rowing through paprika clouds: 62 × 62 = 3,844.',
    hook: '62² = 3,844 — sixty-two squared.',
  },
  63: {
    action: 'Strawberry jam spills on the loom and the weave turns into a map with a ship.',
    emotion: 'Sticky wonder',
    scene:
      'You step from the Spice Counter to the Carpet Loom as a jar of Strawberry Jam (63) tips onto it and the wet weave turns into a Map (39) with a Ship (69) sailing a jam-red sea: 63 × 63 = 3,969.',
    hook: '63² = 3,969 — sixty-three squared; 3,969 is 9 × 441 (nine 21²).',
  },
  64: {
    action: 'A jam jar on the scales balances a rose against a thorny bush.',
    emotion: 'Tipping scale',
    scene:
      'You leave the Carpet Loom for the Brass Scales, where a Jam Jar (64) balances one pan, a Rose (40) weighing down the other against a thorny Bush (96) — the beam hovers dead level: 64 × 64 = 4,096.',
    hook: '64² = 4,096 — two to the twelfth power (2¹⁰ × 4), the megabyte square.',
  },
  65: {
    action: 'A mini jail steams beside the samovar while tea rain hammers a nail through the roof.',
    emotion: 'Steamy lockup',
    scene:
      'You cross from the Brass Scales to the Tea Samovar, where a mini Jail (65) steams on the tray and Rain (42) of condensed tea hammers a Nail (25) through its little roof: 65 × 65 = 4,225.',
    hook: '65² = 4,225 — sixty-five squared; it ends in 25 like every odd multiple of 25.',
  },
  66: {
    action: 'A judge gavels the lantern stall as a ram on a leash head-butts the glass.',
    emotion: 'Courtroom chaos',
    scene:
      'Leaving the Tea Samovar, a Judge (66) strides past the Lantern Stall and gavels the air — a Ram (43) on a Leash (56) head-butts the lantern glass and light sprays everywhere: 66 × 66 = 4,356.',
    hook: '66² = 4,356 — double 33, so it is four 33² (4 × 1,089).',
  },
  67: {
    action: 'A chick pecks a jar on the shelf and out hops an oarsman wearing a gold fob.',
    emotion: 'Peep-of-surprise',
    scene:
      'You leave the Lantern Stall for the Pottery Shelf, where a Chick (67) pecks a painted jar and out hops a Rower (44) wearing a gold Fob (89) as big as he is: 67 × 67 = 4,489.',
    hook: '67² = 4,489 — sixty-seven squared.',
  },
  68: {
    action: 'A chef drumsticks a roach solo while a lion roars the beat.',
    emotion: 'Sticky groove',
    scene:
      'You step from the Pottery Shelf to the Drum Corner, where a Chef (68) spins his drumsticks on a Roach (46) shell-cymbal while Nero the lion (24) roars the downbeat — the whole stall shakes: 68 × 68 = 4,624.',
    hook: '68² = 4,624 — sixty-eight squared.',
  },
  69: {
    action: 'A toy ship rocks on the sweetmeat cart and grounds on a rock as a jet dive-bombs.',
    emotion: 'Harbour-fare raid',
    scene:
      'You leave the Drum Corner for the Sweetmeat Cart as a toy Ship (69) rocks along it, grounds on a Rock (47) of crystallised sugar, and a Paper Jet (61) dive-bombs through the candy flags: 69 × 69 = 4,761.',
    hook: '69² = 4,761 — sixty-nine squared; 69 is 70 − 1, so 4,761 = 4,900 − 139.',
  },
  70: {
    action: 'A lip kiss lands on the rope garland at the gate and drips sauce.',
    emotion: 'Sweet goodbye',
    scene:
      'You pass the Sweetmeat Cart and pause at the Bazaar Gate, where a glossy Lip Kiss (70) lands on the Rope (49) garland overhead, dripping red Sauce (00) onto the cobbles as you leave: 70 × 70 = 4,900.',
    hook: '70² = 4,900 — seventy seventies, forty-nine hundreds: one hundred short of 5,000.',
  },

  // ---------- Wing 7 · The Seventies Treasury (71²–80²) ----------
  71: {
    action: 'A cat slinks through the vault wearing lace with a rat tucked under one arm.',
    emotion: 'Silk-paw stealth',
    scene:
      'You spin the Vault Wheel straight from the Bazaar Gate and a Cat (71) slinks in wearing Lace (50) as a scarf, with a Rat (41) tucked under one paw: 71 × 71 = 5,041.',
    hook: '71² = 5,041 — the first square above 5,000; 5,041 = 5,000 + 41.',
  },
  72: {
    action: 'A gold coin flips from the ledger and lands a pot lid over a burst of fire.',
    emotion: 'Clink-flash greed',
    scene:
      'You leave the Vault Wheel for the Gold Ledger, where a gold Coin (72) flips out of its pages and clatters onto a Pot Lid (51) that smothers a burst of Fire (84) from the brazier: 72 × 72 = 5,184.',
    hook: '72² = 5,184 — seventy-two squared.',
  },
  73: {
    action: 'A comb rakes the coin press and leaves a lamb scratching a door knob.',
    emotion: 'Wool-tangle itch',
    scene:
      'You step from the Gold Ledger to the Coin Press as a Comb (73) rakes across its teeth and leaves a Lamb (53) scratching at a giant Door Knob (29) stamped into the die: 73 × 73 = 5,329.',
    hook: '73² = 5,329 — seventy-three squared.',
  },
  74: {
    action: 'A toy car races the ruby tray and snags a fishing lure trailing cash.',
    emotion: 'Rev-and-clink',
    scene:
      'You leave the Coin Press for the Ruby Tray, where a toy Car (74) races across it, snagging a Fishing Lure (54) that tows a fan of Cash (76) behind it through the rubies: 74 × 74 = 5,476.',
    hook: '74² = 5,476 — seventy-four squared.',
  },
  75: {
    action: 'A lump of coal glows in the silver chest and welds a leash to a giant nail.',
    emotion: 'Forge-glow focus',
    scene:
      'You cross from the Ruby Tray to the Silver Chest and drop a Lump of Coal (75) inside; it flares white and welds a Dog Leash (56) to a giant Nail (25) in a shower of sparks: 75 × 75 = 5,625.',
    hook: '75² = 5,625 — like every odd multiple of 25, it ends in 25.',
  },
  76: {
    action: 'Cash rains out of the crown case while a lock snaps shut around a second wad.',
    emotion: 'Vault-gasp glee',
    scene:
      'You leave the Silver Chest for the Crown Case, where Cash (76) rains down on the velvet — and a Lock (57) snaps shut around a second wad just before it blows away: 76 × 76 = 5,776.',
    hook: '76² = 5,776 — seventy-six squared.',
  },
  77: {
    action: 'A cake spins on the scale pedestal with a lip print on the icing and a knob candle.',
    emotion: 'Birthday hush',
    scene:
      'You step from the Crown Case to the Scale Pedestal, where a Birthday Cake (77) rides out spinning — a Lip (59) print on the icing and a Door Knob (29) for a candle, the scale ticking at level: 77 × 77 = 5,929.',
    hook: '77² = 5,929 — seventy-seven squared; 5,929 is 49 × 121 (seven squared times eleven squared).',
  },
  78: {
    action: 'The velvet drawer slides open and a cave breathes out melting cheese and fire.',
    emotion: 'Velvet-draft chill',
    scene:
      'You leave the Scale Pedestal and slide open the Velvet Drawer; a Cave (78) breathes cold air out of the dark — inside, Cheese (60) bubbles over a small Fire (84): 78 × 78 = 6,084.',
    hook: '78² = 6,084 — seventy-eight squared.',
  },
  79: {
    action: 'Your cap hooks on the key rack where a chain dangles a rat keyring.',
    emotion: 'Jingling grab',
    scene:
      'You step from the Velvet Drawer toward the Key Rack when your Cap (79) tips off and hooks onto it, where a Chain (62) dangles a keyring shaped like a Rat (41) that squeaks when it swings: 79 × 79 = 6,241.',
    hook: '79² = 6,241 — seventy-nine squared; 79 is 80 − 1, so 6,241 = 6,400 − 159.',
  },
  80: {
    action: 'A tall vase topples at the steward’s door and catches on a jam jar of sauce.',
    emotion: 'Wobble-relief',
    scene:
      'You leave the Key Rack for the Steward Door, where a tall Vase (80) topples off the ledge — it catches on a Jam Jar (64) brimming with Sauce (00), teeters, and steadies: 80 × 80 = 6,400.',
    hook: '80² = 6,400 — eighty eighties, sixty-four hundreds: double 3,200 and you are there.',
  },

  // ---------- Wing 8 · The Eighties Harbor (81²–90²) ----------
  81: {
    action: 'Burger fat drips down the bollard and sizzles into a mini jail with a paper jet circling.',
    emotion: 'Sizzle-snarl',
    scene:
      'You follow the harbor wall from the Steward Door to the Harbor Bollard, where greasy Burger Fat (81) drips down the iron and sizzles into a mini Jail (65) with a Paper Jet (61) circling above: 81 × 81 = 6,561.',
    hook: '6561 = 81² — and also 3⁸, so it is a cube of 9 and a square of 81.',
  },
  82: {
    action: 'A folding fan snaps open and blows a chick into a lion’s paws.',
    emotion: 'Feather-fan gust',
    scene:
      'You leave the Harbor Bollard for the Rope Coil, where a Folding Fan (82) snaps open in the sea wind and blows a Chick (67) tumbling straight into Nero the lion’s (24) waiting paws: 82 × 82 = 6,724.',
    hook: '82² = 6,724 — eighty-two squared.',
  },
  83: {
    action: 'Shaving foam erupts from the crane and buries a chef whose gold fob ticks above.',
    emotion: 'Frothy burial',
    scene:
      'You step from the Rope Coil under the Cargo Crane, where a geyser of Shaving Foam (83) erupts and buries a Chef (68) to his hat — his gold Fob (89) still ticks on a chain above the suds: 83 × 83 = 6,889.',
    hook: '83² = 6,889 — eighty-three squared.',
  },
  84: {
    action: 'Fire bursts from the fisherman’s crate and scorches a kiss onto a dog leash.',
    emotion: 'Ash-and-kiss sting',
    scene:
      'You cross from the Cargo Crane to the Fisherman Crate as Fire (84) bursts out of its drying nets, scorching a red Lip Kiss (70) onto a coiled Dog Leash (56): 84 × 84 = 7,056.',
    hook: '84² = 7,056 — eighty-four squared.',
  },
  85: {
    action: 'A crimson file springs open on the lighthouse step with a coin spinning on a nail.',
    emotion: 'Secret-file snap',
    scene:
      'You leave the Fisherman Crate and climb the Lighthouse Step, where a crimson File (85) springs open — inside, a Coin (72) spins on a Nail (25) driven through the stamped diagrams: 85 × 85 = 7,225.',
    hook: '85² = 7,225 — eighty-five squared; it ends in 25 like every odd multiple of 25.',
  },
  86: {
    action: 'A fish leaps from the buoy and its scales are combed by a bush on deck.',
    emotion: 'Silver-arc splash',
    scene:
      'You step down from the Lighthouse Step toward the Compass Buoy as a Fish (86) leaps from the swell beside it, its scales combed by a Bush (96) growing in a deck planter as it hangs in the air: 86 × 86 = 7,396.',
    hook: '86² = 7,396 — eighty-six squared.',
  },
  87: {
    action: 'Fog rolls along the anchor chain and reveals a coal barge towing a ship.',
    emotion: 'Horn-in-the-fog hush',
    scene:
      'You leave the Compass Buoy for the Anchor Chain as Fog (87) rolls in along it, and as the mist thins you see a Coal (75) barge towing a freighter Ship (69) through the murk: 87 × 87 = 7,569.',
    hook: '87² = 7,569 — eighty-seven squared.',
  },
  88: {
    action: 'A fife tootles down the pier piping a birthday cake toward a waiting oarsman.',
    emotion: 'Marching cheer',
    scene:
      'You step from the Anchor Chain onto the Timber Pier, where a Fife (88) tootles a marching tune, piping a Birthday Cake (77) on a tray toward a Rower (44) who rows in to claim it: 88 × 88 = 7,744.',
    hook: '88² = 7,744 — double 44, so it is four 44² (4 × 1,936).',
  },
  89: {
    action: 'A gold fob swings in the sail loft and knocks a cap into a net.',
    emotion: 'Pendulum bonk',
    scene:
      'You leave the Timber Pier and climb into the Sail Loft, where a gold Fob (89) swings from the rafters and knocks your Cap (79) off the peg — it sails into a hanging Volleyball Net (21): 89 × 89 = 7,921.',
    hook: '89² = 7,921 — eighty-nine squared; 89 is 90 − 1, so 7,921 = 8,100 − 179.',
  },
  90: {
    action: 'A double-decker brakes at the breakwater and a burger patty slides into a sauce sea.',
    emotion: 'Air-brake hiss',
    scene:
      'You walk from the Sail Loft out to the Breakwater End as a double-decker Bus (90) hisses its brakes there — a Burger Fat (81) patty slides off the dash and splashes into a red Sauce (00) sea: 90 × 90 = 8,100.',
    hook: '90² = 8,100 — eighty-one hundreds: 9² × 100.',
  },

  // ---------- Wing 9 · The Nineties Summit (91²–100²) ----------
  91: {
    action: 'A bat swoops past base camp on a gust that flips a burger fat patty into the air.',
    emotion: 'Updraft startle',
    scene:
      'The trail from the Breakwater End climbs to Base Camp, where a Bat (91) swoops past the tents on a gust from a Folding Fan (82) that flips a Burger Fat (81) patty into the air: 91 × 91 = 8,281.',
    hook: '91² = 8,281 — the first square above 8,000; 8,281 = 8,100 + 181.',
  },
  92: {
    action: 'A giant bone cracks the snow bridge and fire melts it into a jam jar.',
    emotion: 'Ice-crack shock',
    scene:
      'You leave Base Camp and cross the Snow Bridge, where a giant Bone (92) cracks the ice slab — a lick of Fire (84) melts it down and it re-freezes into a glass Jam Jar (64): 92 × 92 = 8,464.',
    hook: '92² = 8,464 — ninety-two squared.',
  },
  93: {
    action: 'A peach bum parks on the cairn and a fish slides down a rope sling.',
    emotion: 'Cheeky slide',
    scene:
      'You cross from the Snow Bridge and round the Ice Cairn, slipping on a Peach Bum (93) parked on the stones — a Fish (86) slides down a Rope (49) sling and flops onto the snow: 93 × 93 = 8,649.',
    hook: '93² = 8,649 — ninety-three squared; 93 is 3 × 31, and 31² was 961.',
  },
  94: {
    action: 'A grizzly plays the fife on the rope traverse while paws strike match sparks.',
    emotion: 'Daredevil tune',
    scene:
      'You leave the Ice Cairn and step onto the Rope Traverse, where a Grizzly Bear (94) shuffles across playing a Fife (88), his claws striking Match (36) sparks from the cable with every step: 94 × 94 = 8,836.',
    hook: '94² = 8,836 — ninety-four squared.',
  },
  95: {
    action: 'The windy ridge tolls a bell and a bus swerves dropping a nail into the gust.',
    emotion: 'Gale-ring roar',
    scene:
      'You stagger from the Rope Traverse onto the Windy Ridge, where a great Bell (95) tolls — a sightseeing Bus (90) swerves on the switchback and drops a Nail (25) that spins away down the slope: 95 × 95 = 9,025.',
    hook: '95² = 9,025 — ninety-five squared; it ends in 25 like every odd multiple of 25.',
  },
  96: {
    action: 'A bush coils the flagpole and its roots comb a bone against a silver dish.',
    emotion: 'Root-grip tenacity',
    scene:
      'You climb from the Windy Ridge to the Flagpole, where a Bush (96) coils around it in the gale, its roots combing a Bone (92) against a silver Dish (16) propped at the base: 96 × 96 = 9,216.',
    hook: '96² = 9,216 — ninety-six squared; 96 is 100 − 4, so 9,216 = 10,000 − 784.',
  },
  97: {
    action: 'A book opens itself on the ledge and a bear reads aloud while washing paws in soap.',
    emotion: 'Story-hush awe',
    scene:
      'You leave the Flagpole for the Granite Ledge, where a Book (97) opens itself in the wind and a Bear (94) sits reading aloud while washing his paws in a bar of Soap (09): 97 × 97 = 9,409.',
    hook: '97² = 9,409 — ninety-seven squared; 97 is prime, and 9,409 is its square.',
  },
  98: {
    action: 'A puff of steam lifts the eagle nest and a bush tumbles past a glowing zero star.',
    emotion: 'Feather-steam lift',
    scene:
      'You step from the Granite Ledge toward the Eagle Nest as a Puff (98) of warm vent-steam lifts it off its ledge — a Bush (96) tumbles past a glowing Zero (04) marker as the nest bobs: 98 × 98 = 9,604.',
    hook: '98² = 9,604 — (100 − 2)² = 10,000 − 400 + 4.',
  },
  99: {
    action: 'The summit bell rings and a pipe’s smoke clears to reveal a puff around a seed.',
    emotion: 'Penultimate hush',
    scene:
      'You leave the Eagle Nest and ring the Summit Bell; a Pipe (99) resting on the ledge puffs smoke that clears to reveal a Puff (98) ring around a glowing Seed (01): 99 × 99 = 9,801.',
    hook: '99² = 9,801 — (100 − 1)² = 10,000 − 199: one step from the roof of the palace.',
  },
  100: {
    action: 'Ten toes stamp the beacon and a ring of sauce traces another toes-and-sea inside.',
    emotion: 'Roof-top triumph',
    scene:
      'You leave the Summit Bell and stand on the Peak Beacon with your Toes-and-Sea (100) at the sky — you stamp down and a ring of red Sauce (00) traces another ten toes and sea inside your footprint, one hundred times one hundred: 100 × 100 = 10,000.',
    hook: '100² = 10,000 — ten thousand: the full square of the palace, the end of the walk.',
  },
};

function joinPegs(pegs: PegItem[]): string {
  return pegs.map((p) => `${p.emoji} ${p.word}`).join(' + ');
}

export const SQUARE_STOPS: SquareStop[] = Array.from({ length: 100 }, (_, idx) => {
  const n = idx + 1;
  const square = n * n;
  const wingId = Math.floor(idx / 10);
  const posInWing = idx % 10;
  const wing = SQUARE_WINGS[wingId];
  const locus = wing.loci[posInWing];
  const basePegs = pegsFor(String(n));
  const squarePegs = pegsFor(String(square));
  const { action, emotion, scene, hook } = CONTENT[n];

  return {
    n,
    square,
    wingId,
    posInWing,
    locus,
    basePegs,
    squarePegs,
    action,
    emotion,
    scene,
    chain: [
      `${wing.name} — ${locus}`,
      `${joinPegs(basePegs)} → ${n}`,
      `${n} × ${n}`,
      `${joinPegs(squarePegs)} → ${square.toLocaleString('en-US')}`,
    ],
    hook,
  };
});

export const stopsInWing = (wingId: number) => SQUARE_STOPS.slice(wingId * 10, wingId * 10 + 10);
export const stopByN = (n: number) => SQUARE_STOPS[n - 1];

/** The odd-number bridge: every square is the previous square plus the next odd. */
export const squareGap = (n: number) => 2 * n - 1;
