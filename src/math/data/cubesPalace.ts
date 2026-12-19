import { pegsFor, type PegItem } from '../lib/major';

/**
 * The Cubes Palace (1³–100³).
 *
 * One unbroken descent: the surface Block Gate → the quarry → gems → crystal →
 * ember → geyser → fungus → clockwork → lava → the Heart of Earth.
 * Ten themed wings of ten permanent loci each. Every stop stores a cube as:
 *   LOCATION → BASE PEG → SCENE → CUBE PEGS → n³.
 * Each scene opens with the walk-in from the previous locus (or the wing door),
 * so the whole palace reads as a single journey deeper with every step — and
 * every cube bigger than the last.
 */

export interface CubeWing {
  id: number; // 0..9 (0 = 1-10, 1 = 11-20, ..., 9 = 91-100)
  name: string;
  emoji: string;
  rangeLabel: string;
  theme: string;
  /** Two-sentence portrait of the chamber and its cubes. */
  blurb: string;
  /** How you step into this wing from the previous wing's final locus. */
  entrance: string;
  color: string;
  color2: string;
  /** 10 permanent loci in walk order. */
  loci: string[];
}

export interface CubeStop {
  n: number;
  cube: number;
  wingId: number;
  posInWing: number; // 0..9
  locus: string;
  basePegs: PegItem[];
  cubePegs: PegItem[];
  /** Vivid impossible motion happening right at the locus. */
  action: string;
  /** Visceral feeling that glues the scene. */
  emotion: string;
  /** Full mini-story: walk-in from the previous locus + event + the cube payoff. */
  scene: string;
  /** Ordered beats of the recall chain. */
  chain: string[];
  /** Short arithmetic insight linking this cube to its structure or neighbours. */
  hook: string;
}

export const CUBE_WINGS: CubeWing[] = [
  {
    id: 0,
    name: 'The Block Gateyard',
    emoji: '🧱',
    rangeLabel: '1³ – 10³',
    theme: 'Surface yard of hand-sized blocks',
    blurb:
      'A stone-cutting yard on the surface, where the cubes are still small enough to hold. Ten stops from the Block Gate down to the freight Lift Doors that drop you into the quarry.',
    entrance: 'The palace wall swings open onto the Block Gate.',
    color: '#94a3b8',
    color2: '#334155',
    loci: [
      'Block Gate', 'Gravel Drive', 'Crate Stack', 'Chisel Table', 'Sand Pit',
      'Timber Fence', 'Dust Cart', 'Model Shelf', 'Weighbridge', 'Lift Doors',
    ],
  },
  {
    id: 1,
    name: "The Mason's Quarry",
    emoji: '🪨',
    rangeLabel: '11³ – 20³',
    theme: 'Terraced rings of cut stone',
    blurb:
      'A terraced stone quarry cut in rings, 1,331 chiselled up to 8,000. Follow the rim past the Saw Trough and out through the Crystal Crack where the rock starts to shine.',
    entrance: 'The Lift Doors grind open and you step onto the Quarry Rim.',
    color: '#d8b26e',
    color2: '#6b4f2a',
    loci: [
      'Quarry Rim', 'Saw Trough', 'Marble Slab', 'Rubble Chute', 'Rope Winch',
      'Carved Niche', 'Torch Hook', 'Fossil Wall', 'Drain Tunnel', 'Crystal Crack',
    ],
  },
  {
    id: 2,
    name: 'The Gem Caverns',
    emoji: '💎',
    rangeLabel: '21³ – 30³',
    theme: 'Geodes, gems & glittering pockets',
    blurb:
      'A glittering cavern of geodes and gemstone pockets, 9,261 climbing to 27,000. Every ledge flashes colour, and the Shaft Stairs at the end climb to the crystal galleries.',
    entrance: 'You squeeze through the Crystal Crack into the Geode Door.',
    color: '#e879f9',
    color2: '#86198f',
    loci: [
      'Geode Door', 'Amethyst Alcove', 'Diamond Sill', 'Ruby Grotto', 'Pearl Pool',
      'Jade Ledge', 'Opal Shelf', 'Topaz Beam', 'Treasure Niche', 'Shaft Stairs',
    ],
  },
  {
    id: 3,
    name: 'The Crystal Galleries',
    emoji: '🔮',
    rangeLabel: '31³ – 40³',
    theme: 'Prisms, selenite & rose quartz',
    blurb:
      'A museum of prisms, selenite and rose quartz lit from within, 29,791 to 64,000. The bridges chime as you cross, and the Tunnel Mouth at the far end breathes warm air.',
    entrance: 'The Shaft Stairs spill you onto the Prism Porch.',
    color: '#67e8f9',
    color2: '#155e75',
    loci: [
      'Prism Porch', 'Selenite Column', 'Quartz Bridge', 'Calcite Steps', 'Rose Quartz Bench',
      'Obsidian Arch', 'Moonstone Gate', 'Gypsum Garden', 'Crystal Fork', 'Tunnel Mouth',
    ],
  },
  {
    id: 4,
    name: 'The Ember Shafts',
    emoji: '🔥',
    rangeLabel: '41³ – 50³',
    theme: 'Deep forges smelting cubes red-hot',
    blurb:
      'Deep forges where miners smelt the cubes red-hot, 68,921 to 125,000. Carts of coal rattle past the anvils until the Iron Ladder climbs to the Heat Door.',
    entrance: 'The Tunnel Mouth opens onto the Ember Portal.',
    color: '#fb923c',
    color2: '#7c2d12',
    loci: [
      'Ember Portal', 'Coal Cart', 'Bellows Bay', 'Slag Heap', 'Forge Anvil',
      'Copper Vein', 'Flame Vent', 'Lamp Post', 'Iron Ladder', 'Heat Door',
    ],
  },
  {
    id: 5,
    name: 'The Geyser Terraces',
    emoji: '💦',
    rangeLabel: '51³ – 60³',
    theme: 'Mineral springs & boiling pools',
    blurb:
      'Terraced hot springs bubbling up through mineral crust, 132,651 to 216,000. Past the Boiling Pool the boardwalk squeaks around geysers to the Vent Ladder.',
    entrance: 'The Heat Door hisses open into the Steam Curtain.',
    color: '#2dd4bf',
    color2: '#134e4a',
    loci: [
      'Steam Curtain', 'Boiling Pool', 'Sinter Terrace', 'Mud Pot', 'Hot Spring',
      'Fumarole Vent', 'Mineral Rim', 'Plank Walk', 'Geyser Basin', 'Vent Ladder',
    ],
  },
  {
    id: 6,
    name: 'The Fungal Groves',
    emoji: '🍄',
    rangeLabel: '61³ – 70³',
    theme: 'Giant glowing mushrooms in the dark',
    blurb:
      'A forest of giant mushrooms glowing in the dark, 226,981 to 343,000. Spores drift between the caps until the Echo Shaft carries your steps down to the machines.',
    entrance: 'The Vent Ladder tops out on the Spore Landing.',
    color: '#a3e635',
    color2: '#3f6212',
    loci: [
      'Spore Landing', 'Glowcap Circle', 'Toadstool Row', 'Mycelium Mat', 'Firefly Stump',
      'Bracket Shelf', 'Root Chimney', 'Cap Canopy', 'Slug Trail', 'Echo Shaft',
    ],
  },
  {
    id: 7,
    name: 'The Clockwork Deep',
    emoji: '⚙️',
    rangeLabel: '71³ – 80³',
    theme: 'A buried hall of cogs & springs',
    blurb:
      'A buried machine hall ticking with cogs and springs, 357,911 to 512,000. Every step turns something until the Drive Shaft bores on toward the lava.',
    entrance: 'The Echo Shaft deposits you at the Gear Door.',
    color: '#ca8a04',
    color2: '#713f12',
    loci: [
      'Gear Door', 'Cog Alley', 'Spring Bench', 'Pendulum Well', 'Ratchet Rail',
      'Balance Wheel', 'Oil Cistern', 'Bell Crank', 'Escapement Niche', 'Drive Shaft',
    ],
  },
  {
    id: 8,
    name: 'The Lava Aqueducts',
    emoji: '🌋',
    rangeLabel: '81³ – 90³',
    theme: 'Stone channels of running lava',
    blurb:
      'Stone channels carrying rivers of lava, 531,441 to 729,000. Hop the crust islands past the Fire Fountain to the Core Lift that descends to the planet’s heart.',
    entrance: 'The Drive Shaft lowers you onto the Basalt Weir.',
    color: '#ef4444',
    color2: '#7f1d1d',
    loci: [
      'Basalt Weir', 'Magma Channel', 'Cinder Bank', 'Sulfur Bridge', 'Lava Lock',
      'Crust Walk', 'Fire Fountain', 'Scoria Jetty', 'Basalt Steps', 'Core Lift',
    ],
  },
  {
    id: 9,
    name: 'The World Core',
    emoji: '💠',
    rangeLabel: '91³ – 100³',
    theme: 'The molten centre of the palace-world',
    blurb:
      'The molten centre of the palace-world, 753,571 to 1,000,000. Pressure rises chamber by chamber until the Heart of Earth holds the final cube: one million.',
    entrance: 'The Core Lift parts and the Antechamber glows before you.',
    color: '#fbbf24',
    color2: '#78350f',
    loci: [
      'Core Antechamber', 'Gravity Dial', 'Iron Heart', 'Nickel Ring', 'Compass Rose',
      'Mantle Window', 'Seismic Bell', 'Centrifuge Stage', 'World Axis', 'Heart of Earth',
    ],
  },
];

type StopContent = { action: string; emotion: string; scene: string; hook: string };

/** Hand-written content for stops 1..100 (keyed by n). */
const CONTENT: Record<number, StopContent> = {
  // ---------- Wing 0 · The Block Gateyard (1³–10³) ----------
  1: {
    action: 'The iron knocker molds itself into a perfect cube and taps back at you.',
    emotion: 'Quiet beginnings',
    scene:
      'Pushing open the Block Gate, you find a black Top Hat (1) perched on the knocker — it tips, compresses, and reforms as the very same Top Hat, one block deep: 1 × 1 × 1 = 1.',
    hook: '1³ = 1 — the unit cube; every block in the palace is built from it.',
  },
  2: {
    action: 'A hen pecks a seed into the gravel and ivy erupts in two neat square patches.',
    emotion: 'Scratchy surprise',
    scene:
      'Crossing the Gravel Drive from the Block Gate, a white Hen (2) pecks a seed into the stones and a tangle of Ivy (8) erupts in two square patches, one above the other: 2 × 2 × 2 = 8.',
    hook: '2³ = 8 — two by two by two: the first cube with real depth.',
  },
  3: {
    action: 'A glazed ham multiplies into a wobbling tower three wide, three deep, three high.',
    emotion: 'Wobbly amazement',
    scene:
      'Past the Gravel Drive at the Crate Stack, a glossy Ham (3) rests on the boards — it multiplies into a tower three wide, three deep, three high, capped by a Giraffe Neck (27): 3 × 3 × 3 = 27.',
    hook: '3³ = 27 — three nines stacked; the first two-digit cube.',
  },
  4: {
    action: 'Four chisel strikes send a ribbon of hair spiralling into a glass jar packed solid.',
    emotion: 'Chipped focus',
    scene:
      'At the Chisel Table beyond the Crate Stack, four strikes of the mason’s chisel send a ribbon of Hair (4) spiralling into a glass Jar (64) packed four by four by four: 4 × 4 × 4 = 64.',
    hook: '4³ = 64 — both a square (8²) and a cube (4³): the smallest sixth power after 1.',
  },
  5: {
    action: 'Hail pelts the sand pit and every stone bounces into a dented tin can.',
    emotion: 'Tinny racket',
    scene:
      'You stomp across the Sand Pit from the Chisel Table as Hail (5) rattles down — each stone bounces into a Tin (12) can, a hundred and twenty-five hailstones clattering inside: 5 × 5 × 5 = 125.',
    hook: '5³ = 125 — it ends in 125, the loudest three digits a cube can wear.',
  },
  6: {
    action: 'A runaway shoe hops the timber fence and lands in a net bulging with shoes.',
    emotion: 'Bouncy hustle',
    scene:
      'Leaving the Sand Pit for the Timber Fence, a runaway Shoe (6) hops the rails and lands in a Volleyball Net (21) strung with shoes, six by six by six: 6 × 6 × 6 = 216.',
    hook: '6³ = 216 — six thirty-sixes; 216 is also 6 × 6 × 6 on the number line.',
  },
  7: {
    action: 'A drowsy cow climbs into the dust cart beside a mare and a glazed ham.',
    emotion: 'Dusty contentment',
    scene:
      'Behind the Timber Fence at the Dust Cart, a drowsy Cow (7) climbs in beside a Mare (34) and a glazed Ham (3) — three tiers of seven by seven: 7 × 7 × 7 = 343.',
    hook: '7³ = 343 — a palindrome: 3-4-3 reads the same in both directions.',
  },
  8: {
    action: 'Ivy pops the lid off a model jar and a hen struts out into eight square pens.',
    emotion: 'Toy-box glee',
    scene:
      'You reach the Model Shelf past the Dust Cart where a vine of Ivy (8) pops the Pot Lid (51) off a jar and a Hen (2) struts out into eight square pens: 8 × 8 × 8 = 512.',
    hook: '8³ = 512 — two to the ninth power (2⁹): a power of two wearing a cube.',
  },
  9: {
    action: 'One bee lands on the weighbridge scale and a gold coin tips the beam.',
    emotion: 'Tipping suspense',
    scene:
      'From the Model Shelf you step onto the Weighbridge, where a single Bee (9) lands on the scale and a gold Coin (72) tips the beam with a second Bee (9) buzzing above: 9 × 9 × 9 = 729.',
    hook: '9³ = 729 — also 27², so it is a square wearing a cube costume.',
  },
  10: {
    action: 'Ten toes stamp the lift button and a conveyor delivers toes drowned in sauce.',
    emotion: 'Freight-lift thrill',
    scene:
      'Stamping off the Weighbridge, your ten Toes (10) hit the Lift Doors button — the lift arrives carrying a crate of Toes (10) and a barrel of red Sauce (00), a thousand pieces: 10 × 10 × 10 = 1,000.',
    hook: '10³ = 1,000 — ten tens tens: the first power-of-ten cube, a thousand.',
  },

  // ---------- Wing 1 · The Mason's Quarry (11³–20³) ----------
  11: {
    action: 'A fat toad croaks on the quarry rim and spits a dime onto a folded yoga mat.',
    emotion: 'Slimy grandeur',
    scene:
      'The Lift Doors grind open and you step onto the Quarry Rim, where a fat Toad (11) croaks on the ledge and spits a Dime (13) that bounces on a folded Yoga Mat (31): 11 × 11 × 11 = 1,331.',
    hook: '11³ = 1,331 — a palindrome: 1-3-3-1 reads both ways.',
  },
  12: {
    action: 'A tin can rolls under the saw blade and pops out as a tack pinning a knife.',
    emotion: 'Blade-flash shock',
    scene:
      'Descending from the Quarry Rim to the Saw Trough, a Tin (12) can rolls under the blade and pops into a brass Tack (17) pinning a Knife (28) to the wet stone: 12 × 12 × 12 = 1,728.',
    hook: '12³ = 1,728 — a great gross: twelve dozen dozen.',
  },
  13: {
    action: 'A dime skitters across the marble slab and hops into a net over a drying book.',
    emotion: 'Click-clack focus',
    scene:
      'You slide a Dime (13) across the Marble Slab from the Saw Trough and it hops into a Volleyball Net (21) draped over a Book (97) drying in the sun: 13 × 13 × 13 = 2,197.',
    hook: '13³ = 2,197 — thirteen times its own square (169).',
  },
  14: {
    action: 'A tire bounces down the rubble chute and lodges in a giraffe neck mid-air.',
    emotion: 'Ricochet rush',
    scene:
      'At the Rubble Chute beyond the Marble Slab, a Tire (14) bounces down and lodges in a Giraffe Neck (27) poking from the rubble while a Rower (44) rows through the dust: 14 × 14 × 14 = 2,744.',
    hook: '14³ = 2,744 — fourteen times its own square (196).',
  },
  15: {
    action: 'The rope winch cranks a square tile out of the pit with a mummy clinging to coal.',
    emotion: 'Winch-strain awe',
    scene:
      'You crank the Rope Winch past the Rubble Chute and a square Tile (15) lifts out with a small Mummy (33) clinging to a Lump of Coal (75): 15 × 15 × 15 = 3,375.',
    hook: '15³ = 3,375 — ends in 375; every cube of a multiple of 5 wears one of 125, 375, 625 or 875.',
  },
  16: {
    action: 'A silver dish spins in the niche while a rose blooms over a thorny bush.',
    emotion: 'Bloom-in-dark wonder',
    scene:
      'In the Carved Niche beyond the Rope Winch, a silver Dish (16) spins and a Rose (40) blooms over a thorny Bush (96) growing straight out of the stone: 16 × 16 × 16 = 4,096.',
    hook: '16³ = 4,096 — a sixth power (2¹²): both a square (64²) and a cube (16³).',
  },
  17: {
    action: 'A brass tack fires into the dark and pins a rope with a dime tied at its end.',
    emotion: 'Pinned-dark thrill',
    scene:
      'You leave the Carved Niche and pass the Torch Hook where a brass Tack (17) fires into the dark and pins a Rope (49) with a Dime (13) tied at its end: 17 × 17 × 17 = 4,913.',
    hook: '17³ = 4,913 — seventeen times its own square (289).',
  },
  18: {
    action: 'A dove bursts from a fossil hollow and drops a leaf onto a carved crescent moon.',
    emotion: 'Feather-fossil hush',
    scene:
      'You leave the Torch Hook as a Dove (18) flutters out of the Fossil Wall hollow and drops a Leaf (58) onto a crescent Moon (32) chiselled in the rock: 18 × 18 × 18 = 5,832.',
    hook: '18³ = 5,832 — eighteen times its own square (324).',
  },
  19: {
    action: 'Tape sticks to the wet tunnel wall beside a chef frying under a red lip print.',
    emotion: 'Drip-dark focus',
    scene:
      'You leave the Fossil Wall and crouch into the Drain Tunnel where Tape (19) sticks to the wet wall beside a Chef (68) frying on a griddle and a red Lip (59) print on the pipe: 19 × 19 × 19 = 6,859.',
    hook: '19³ = 6,859 — nineteen times its own square (361).',
  },
  20: {
    action: 'A nose presses to the crystal crack as a sauce-filled vase topples through the gap.',
    emotion: 'Glassy plunge',
    scene:
      'You crawl out of the Drain Tunnel to the Crystal Crack, where a Nose (20) presses to the glass and a Vase (80) of red Sauce (00) topples through the gap: 20 × 20 × 20 = 8,000.',
    hook: '20³ = 8,000 — eight thousands: 8 × 10³, the round cube of twenty.',
  },

  // ---------- Wing 2 · The Gem Caverns (21³–30³) ----------
  21: {
    action: 'A volleyball net slung across the geode door sags under a giant diving bone.',
    emotion: 'Doorway dazzle',
    scene:
      'Squeezing through the Crystal Crack, you push open the Geode Door — a Volleyball Net (21) slung across it sags under a giant Bone (92) as a Paper Jet (61) dive-bombs: 21 × 21 × 21 = 9,261.',
    hook: '21³ = 9,261 — the last cube of the thousands-nines before five digits.',
  },
  22: {
    action: 'A nun kneels among amethysts as ten toes stomp a sprouting jar.',
    emotion: 'Cavernous reverence',
    scene:
      'You slip from the Geode Door into the Amethyst Alcove, where a Nun (22) kneels among crystals as ten Toes (10) stomp a Jar (64) sprouting Ivy (8): 22 × 22 × 22 = 10,648.',
    hook: '22³ = 10,648 — the first cube above ten thousand.',
  },
  23: {
    action: 'A garden gnome brews in a tin on a silver dish while a cow licks the diamond.',
    emotion: 'Sweet-sparkle grin',
    scene:
      'Past the Amethyst Alcove at the Diamond Sill, a Garden Gnome (23) brews in a Tin (12) on a silver Dish (16) while a Cow (3) licks the diamond: 23 × 23 × 23 = 12,167.',
    hook: '23³ = 12,167 — twenty-three times its own square (529).',
  },
  24: {
    action: 'Nero the lion bats a dime through a folding fan into a red hair ribbon.',
    emotion: 'Royally playful',
    scene:
      'You leave the Diamond Sill for the Ruby Grotto where Nero the lion (24) bats a Dime (13) through a Folding Fan (8) into a red Hair (4) ribbon: 24 × 24 × 24 = 13,824.',
    hook: '24³ = 13,824 — a dozen cubed, doubled: 1,728 × 8.',
  },
  25: {
    action: 'A giant nail drives a square tile through a chain as hail patters on the pearls.',
    emotion: 'Pearl-rattle shock',
    scene:
      'At the Pearl Pool beyond the Ruby Grotto, a giant Nail (25) drives a square Tile (15) through a Chain (62) as Hail (5) patters on the pearls: 25 × 25 × 25 = 15,625.',
    hook: '25³ = 15,625 — a sixth power (5⁶): both 125² and 25³, and it ends in 625.',
  },
  26: {
    action: 'A nacho dives off the jade ledge with a tack pinning a lock to a shoe.',
    emotion: 'Crunchy freefall',
    scene:
      'You hop from the Pearl Pool to the Jade Ledge where a Nacho (26) dives off with a brass Tack (17) pinning a Lock (57) to a Shoe (6): 26 × 26 × 26 = 17,576.',
    hook: '26³ = 17,576 — twenty-six times its own square (676).',
  },
  27: {
    action: 'A giraffe neck pokes through a roll of tape while a chef fries ham on the glow.',
    emotion: 'Neck-high bustle',
    scene:
      'Past the Jade Ledge along the Opal Shelf, a Giraffe Neck (27) pokes through a roll of Tape (19) while a Chef (68) fries a Ham (3) on the glow: 27 × 27 × 27 = 19,683.',
    hook: '27³ = 19,683 — three to the ninth power (3⁹): 27 is 3³, cubed again.',
  },
  28: {
    action: 'A knife taps the topaz beam and ricochets into a net over a bell and a hen.',
    emotion: 'Beam-balance ping',
    scene:
      'Balancing along the Topaz Beam from the Opal Shelf, you tap a Knife (28) that ricochets into a Volleyball Net (21) over a Bell (95) clapper and a Hen (2): 28 × 28 × 28 = 21,952.',
    hook: '28³ = 21,952 — twenty-eight times its own square (784).',
  },
  29: {
    action: 'A door knob turns itself and out strolls a lion past a movie projector bee.',
    scene:
      'You leave the Topaz Beam for the Treasure Niche, where a Door Knob (29) turns itself and out strolls Nero the lion (24) past a Movie (38) projector with a Bee (9) on the lens: 29 × 29 × 29 = 24,389.',
    emotion: 'Premiere swagger',
    hook: '29³ = 24,389 — twenty-nine times its own square (841).',
  },
  30: {
    action: 'A mouse rides a giraffe neck down the shaft stairs through a waterfall of sauce.',
    emotion: 'Slide-down glee',
    scene:
      'Descending from the Treasure Niche to the Shaft Stairs, a Mouse (30) rides a Giraffe Neck (27) down through a waterfall of Sauce (00) into the Sea (0) below: 30 × 30 × 30 = 27,000.',
    hook: '30³ = 27,000 — twenty-seven thousands: 27 × 10³, and 27 itself is 3³.',
  },

  // ---------- Wing 3 · The Crystal Galleries (31³–40³) ----------
  31: {
    action: 'A yoga mat unrolls itself under a door knob, a cap and a top hat in a glass pyramid.',
    emotion: 'Porch-light calm',
    scene:
      'The Shaft Stairs spill you onto the Prism Porch, where a Yoga Mat (31) unrolls itself under a Door Knob (29), a Cap (79) and a Top Hat (1) in a glass pyramid: 31 × 31 × 31 = 29,791.',
    hook: '31³ = 29,791 — the last cube below thirty thousand.',
  },
  32: {
    action: 'A crescent moon sticks to the selenite beside a fan of cash sprouting ivy.',
    emotion: 'Stick-to-wall wonder',
    scene:
      'You circle the Prism Porch to the Selenite Column where a crescent Moon (32) sticks to the crystal beside a fan of Cash (77) sprouting Ivy (8): 32 × 32 × 32 = 32,768.',
    hook: '32³ = 32,768 — two to the fifteenth power (2¹⁵): a pure power of two again.',
  },
  33: {
    action: 'A mummy unwraps mid-bridge into mail, a cheeky bum and a cow below.',
    emotion: 'Unwrap-in-air gasp',
    scene:
      'Crossing from the Selenite Column onto the Quartz Bridge, a Mummy (33) unwraps into a Letter of Mail (35), a cheeky Bum (93) and a Cow (7) below: 33 × 33 × 33 = 35,937.',
    hook: '33³ = 35,937 — thirty-three times its own square (1,089).',
  },
  34: {
    action: 'A mare clops up the calcite steps past a map with a mouse nibbling red hair.',
    emotion: 'Step-clatter rhythm',
    scene:
      'You step from the Quartz Bridge up the Calcite Steps as a Mare (34) clops past a Map (39) with a Mouse (30) nibbling a red Hair (4): 34 × 34 × 34 = 39,304.',
    hook: '34³ = 39,304 — it crosses forty thousand minus 696; thirty-four squared is 1,156.',
  },
  35: {
    action: 'An envelope opens on the rose quartz bench and rain, fog and hail pour out.',
    emotion: 'Storm-in-envelope shock',
    scene:
      'At the foot of the Calcite Steps on the Rose Quartz Bench, a Letter of Mail (35) opens and Rain (42), Fog (85) and Hail (5) pour out of the envelope: 35 × 35 × 35 = 42,875.',
    hook: '35³ = 42,875 — it ends in 875, the last of the four cube endings for fives.',
  },
  36: {
    action: 'A match strikes under the obsidian arch and a roach scurries into a mini jail.',
    emotion: 'Arch-flash drama',
    scene:
      'You leave the Rose Quartz Bench and strike a Match (36) under the Obsidian Arch — a Roach (46) skitters into a mini Jail (65) and a Shoe (6): 36 × 36 × 36 = 46,656.',
    hook: '36³ = 46,656 — six to the sixth power (6⁶): a sixth power ending in 6.',
  },
  37: {
    action: 'A coffee mug tips lace over a mini jail and a ham at the moonstone gate.',
    emotion: 'Spill-over giggles',
    scene:
      'Under the Obsidian Arch you reach the Moonstone Gate where a Coffee Mug (37) tips Lace (50) over a mini Jail (65) and a Ham (3): 37 × 37 × 37 = 50,653.',
    hook: '37³ = 50,653 — the first cube above fifty thousand.',
  },
  38: {
    action: 'A movie screen unrolls in the gypsum garden and a lure casts through the fog.',
    emotion: 'Outdoor-cinema buzz',
    scene:
      'You pass the Moonstone Gate into the Gypsum Garden, where a Movie (38) screen unrolls and a Fishing Lure (54) casts through Fog (85) at a Hen (2): 38 × 38 × 38 = 54,872.',
    hook: '38³ = 54,872 — thirty-eight times its own square (1,444).',
  },
  39: {
    action: 'A map at the crystal fork shows two paths with a lip print and a choosing bee.',
    emotion: 'Fork-in-dark hush',
    scene:
      'At the Crystal Fork beyond the Gypsum Garden, a Map (39) shows two paths, a red Lip (59) print on the Yoga Mat (31) and a Bee (9) choosing: 39 × 39 × 39 = 59,319.',
    hook: '39³ = 59,319 — thirty-nine times its own square (1,521).',
  },
  40: {
    action: 'A rose wilts into a jar of sauce floating on sea water at the tunnel mouth.',
    emotion: 'Warm-air farewell',
    scene:
      'You follow the Crystal Fork to the Tunnel Mouth where a Rose (40) wilts into a glass Jar (64) of Sauce (00) floating on Sea (0): 40 × 40 × 40 = 64,000.',
    hook: '40³ = 64,000 — sixty-four thousands: 64 × 10³, and 64 itself is 4³ and 8².',
  },

  // ---------- Wing 4 · The Ember Shafts (41³–50³) ----------
  41: {
    action: 'A rat sprints past a chef roasting a bone in a top hat pan at the portal.',
    emotion: 'Portal-heat blast',
    scene:
      'The Tunnel Mouth opens onto the Ember Portal where a Rat (41) sprints past a Chef (68) roasting a Bone (92) in a Top Hat (1) pan: 41 × 41 × 41 = 68,921.',
    hook: '41³ = 68,921 — forty-one times its own square (1,681).',
  },
  42: {
    action: 'Rain drums the coal cart roof while a toy car laps a sofa sprouting ivy.',
    emotion: 'Sizzle-under-rain rush',
    scene:
      'You climb into the Coal Cart past the Ember Portal as Rain (42) drums the roof — a toy Car (74) laps a Sofa (08) sprouting Ivy (8): 42 × 42 × 42 = 74,088.',
    hook: '42³ = 74,088 — forty-two times its own square (1,764).',
  },
  43: {
    action: 'A ram head-butts a cap into a lace curtain and a startled cow at the bellows.',
    emotion: 'Bellows-blast whoosh',
    scene:
      'You leave the Coal Cart for the Bellows Bay where a Ram (43) head-butts a Cap (79) into a Lace (50) curtain and a Cow (7): 43 × 43 × 43 = 79,507.',
    hook: '43³ = 79,507 — forty-three times its own square (1,849).',
  },
  44: {
    action: 'An oarsman rows through molten slag past a file and a dove with red hair.',
    emotion: 'Slag-splash daring',
    scene:
      'From the Bellows Bay you wade the Slag Heap where a Rower (44) rows through molten slag past a File (85) and a Dove (18) with red Hair (4): 44 × 44 × 44 = 85,184.',
    hook: '44³ = 85,184 — forty-four times its own square (1,936).',
  },
  45: {
    action: 'A bread roll squashes under the forge hammer into a bat, a tin and hail of sparks.',
    emotion: 'Hammer-clang jolt',
    scene:
      'At the Forge Anvil beyond the Slag Heap, a Bread Roll (45) squashes under the hammer into a Bat (91), a Tin (12) and a Hail (5) of sparks: 45 × 45 × 45 = 91,125.',
    hook: '45³ = 91,125 — it ends in 125 again, like 5³ and 45³ before it.',
  },
  46: {
    action: 'A cockroach gnaws a book in the copper vein while a mummy loses a shoe.',
    emotion: 'Gnaw-in-the-dark creep',
    scene:
      'You follow the Forge Anvil into the Copper Vein where a Roach (46) gnaws a Book (97) while a Mummy (33) loses a Shoe (6): 46 × 46 × 46 = 97,336.',
    hook: '46³ = 97,336 — forty-six times its own square (2,116).',
  },
  47: {
    action: 'A rock tumbles to the flame vent where ten toes stomp a movie reel gnome.',
    emotion: 'Vent-blast tumble',
    scene:
      'From the Copper Vein a Rock (47) tumbles to the Flame Vent where ten Toes (10) stomp a Movie (38) reel with a Gnome (23) in the cast: 47 × 47 × 47 = 103,823.',
    hook: '47³ = 103,823 — the first cube above one hundred thousand.',
  },
  48: {
    action: 'A roof tile slides off the lamp post carrying a toad under a sail and a bone.',
    emotion: 'Sliding-off yelp',
    scene:
      'You leave the Flame Vent for the Lamp Post where a Roof (48) tile slides off carrying a Toad (11) under a Sail (05) and a Bone (92): 48 × 48 × 48 = 110,592.',
    hook: '48³ = 110,592 — forty-eight times its own square (2,304).',
  },
  49: {
    action: 'A rope hauled up the ladder trails a toad, a fan of cash and its own coils.',
    emotion: 'Ladder-burn climb',
    scene:
      'You haul yourself up the Iron Ladder from the Lamp Post, a Rope (49) trailing a Toad (11), a fan of Cash (76) and its own coils: 49 × 49 × 49 = 117,649.',
    hook: '49³ = 117,649 — seven to the sixth power (7⁶): a sixth power that climbs past a hundred thousand.',
  },
  50: {
    action: 'A lace ribbon melts onto a tin of lace and sauce at the shimmering heat door.',
    emotion: 'Doorway-melt haze',
    scene:
      'At the top of the Iron Ladder the Heat Door shimmers — a ribbon of Lace (50) melts onto a Tin (12) of Lace (50) and red Sauce (00): 50 × 50 × 50 = 125,000.',
    hook: '50³ = 125,000 — 125 thousands: 5³ × 10³, half of a quarter-million.',
  },

  // ---------- Wing 5 · The Geyser Terraces (51³–60³) ----------
  51: {
    action: 'A pot lid rattles under the steam curtain with a dime and a nacho riding it.',
    emotion: 'Lid-rattle cackle',
    scene:
      'The Heat Door hisses open into the Steam Curtain where a Pot Lid (51) rattles under a Dime (13) and a Nacho (26) riding the steam: 51 × 51 × 51 = 132,651.',
    hook: '51³ = 132,651 — fifty-one times its own square (2,601).',
  },
  52: {
    action: 'A lion paws a floating tire with sushi on a sofa raft at the boiling pool.',
    emotion: 'Bubble-burst roar',
    scene:
      'You part the Steam Curtain to the Boiling Pool where a Lion (52) paws a Tire (14) floating with Sushi (06) on a Sofa (08) raft: 52 × 52 × 52 = 140,608.',
    hook: '52³ = 140,608 — fifty-two times its own square (2,704).',
  },
  53: {
    action: 'A lamb hops the sinter terrace past a tire, a fife and a birthday cake.',
    emotion: 'Terrace-spring bounce',
    scene:
      'From the Boiling Pool you climb to the Sinter Terrace where a Lamb (53) hops past a Tire (14), a Fife (88) and a Birthday Cake (77): 53 × 53 × 53 = 148,877.',
    hook: '53³ = 148,877 — fifty-three times its own square (2,809).',
  },
  54: {
    action: 'A fishing lure dangles a tile, a toy car and a glass jar over the mud pot.',
    emotion: 'Dangle-over-steam nerves',
    scene:
      'At the Sinter Terrace edge above the Mud Pot, a Fishing Lure (54) dangles a square Tile (15), a toy Car (74) and a glass Jar (64): 54 × 54 × 54 = 157,464.',
    hook: '54³ = 157,464 — fifty-four times its own square (2,916).',
  },
  55: {
    action: 'A lily blooms on a dish of jam and coal in the middle of the hot spring.',
    emotion: 'Petal-steam softness',
    scene:
      'You slip from the Mud Pot to the Hot Spring where a Lily (55) blooms on a silver Dish (16) full of Strawberry Jam (63) and Coal (75): 55 × 55 × 55 = 166,375.',
    hook: '55³ = 166,375 — it ends in 375, the second of the four cube endings for fives.',
  },
  56: {
    action: 'Your leash snaps a tack into a second leash around a dish at the fumarole.',
    emotion: 'Snap-back cackle',
    scene:
      'Leaving the Hot Spring for the Fumarole Vent, your Leash (56) snaps a brass Tack (17) into a second Leash (56) around a Dish (16): 56 × 56 × 56 = 175,616.',
    hook: '56³ = 175,616 — fifty-six times its own square (3,136).',
  },
  57: {
    action: 'A padlock clamps a dove, a pot lid and a cheeky bum on the mineral rim.',
    emotion: 'Clamp-in-steam shock',
    scene:
      'You edge from the Fumarole Vent along the Mineral Rim where a Lock (57) clamps a Dove (18), a Pot Lid (51) and a cheeky Bum (93): 57 × 57 × 57 = 185,193.',
    hook: '57³ = 185,193 — fifty-seven times its own square (3,249).',
  },
  58: {
    action: 'A dry leaf skitters down the plank walk chasing tape, a lid and a tin can.',
    emotion: 'Plank-bounce patter',
    scene:
      'A dry Leaf (58) skitters from the Mineral Rim onto the Plank Walk, chasing a strip of Tape (19), a Pot Lid (51) and a Tin (12): 58 × 58 × 58 = 195,112.',
    hook: '58³ = 195,112 — fifty-eight times its own square (3,364).',
  },
  59: {
    action: 'A lip print lands on your nose as a lamb tips a cap into the geyser basin.',
    emotion: 'Geyser-timed wink',
    scene:
      'You cross the Plank Walk to the Geyser Basin where a glossy Lip (59) print lands on your Nose (20) as a Lamb (53) tips a Cap (79): 59 × 59 × 59 = 205,379.',
    hook: '59³ = 205,379 — fifty-nine times its own square (3,481).',
  },
  60: {
    action: 'A wedge of cheese melts into a volleyball net dipped in its own sauce.',
    emotion: 'Melt-at-the-edge sigh',
    scene:
      'At the Vent Ladder past the Geyser Basin, a wedge of Cheese (60) melts into a Volleyball Net (21) dipped in its own Sauce (00): 60 × 60 × 60 = 216,000.',
    hook: '60³ = 216,000 — 216 thousands: 6³ × 10³, and 216 itself is 6³.',
  },

  // ---------- Wing 6 · The Fungal Groves (61³–70³) ----------
  61: {
    action: 'A paper jet loops past a nun, a ship and a slice of fat on the spore landing.',
    emotion: 'Spore-puff whoosh',
    scene:
      'The Vent Ladder tops out on the Spore Landing where a Paper Jet (61) loops past a Nun (22), a Ship (69) and a slice of Fat (81): 61 × 61 × 61 = 226,981.',
    hook: '61³ = 226,981 — sixty-one times its own square (3,721).',
  },
  62: {
    action: 'A chain drags a garden gnome through foam and a knife in the glowcap circle.',
    emotion: 'Glow-in-dark chase',
    scene:
      'You step from the Spore Landing into the Glowcap Circle where a Chain (62) drags a Garden Gnome (23) through Foam (83) and a Knife (28): 62 × 62 × 62 = 238,328.',
    hook: '62³ = 238,328 — sixty-two times its own square (3,844).',
  },
  63: {
    action: 'Jam spills down the toadstool row over a nail, sauce and a rolling rock.',
    emotion: 'Sticky-sweet trickle',
    scene:
      'Past the Glowcap Circle along Toadstool Row, a Jar of Strawberry Jam (63) spills over a Nail (25), Sauce (00) and a Rock (47): 63 × 63 × 63 = 250,047.',
    hook: '63³ = 250,047 — a quarter-million cube, sixty-three times 3,969.',
  },
  64: {
    action: 'You plop onto the mycelium mat and a glass jar holds a nacho netted by a rower.',
    emotion: 'Soft-landing bounce',
    scene:
      'You plop onto the Mycelium Mat from Toadstool Row where a glass Jar (64) holds a Nacho (26) netted by a Rower (44): 64 × 64 × 64 = 262,144.',
    hook: '64³ = 262,144 — two to the eighteenth power (2¹⁸): the power-of-two cube again.',
  },
  65: {
    action: 'A mini jail on the firefly stump holds a giraffe neck, a roach and a nail.',
    emotion: 'Firefly-strobe chill',
    scene:
      'From the Mycelium Mat you reach the Firefly Stump where a mini Jail (65) holds a Giraffe Neck (27), a Roach (46) and a Nail (25): 65 × 65 × 65 = 274,625.',
    hook: '65³ = 274,625 — it ends in 625, the third of the four cube endings for fives.',
  },
  66: {
    action: 'A judge gavels a knife, a toy car and a bush off the bracket shelf.',
    emotion: 'Court-in-the-fungi absurd',
    scene:
      'You leave the Firefly Stump for the Bracket Shelf where a Judge (66) gavels a Knife (28), a toy Car (74) and a Bush (96) on the shelf: 66 × 66 × 66 = 287,496.',
    hook: '66³ = 287,496 — sixty-six times its own square (4,356).',
  },
  67: {
    action: 'A chick pops from the root chimney with a mouse, a striped sock and jam.',
    emotion: 'Chimney-pop surprise',
    scene:
      'You climb the Root Chimney from the Bracket Shelf where a Chick (67) pops out with a Mouse (30), a striped Sock (07) and Jam (63): 67 × 67 × 67 = 300,763.',
    hook: '67³ = 300,763 — the first cube above three hundred thousand.',
  },
  68: {
    action: 'A chef rolls out a yoga mat for a rower oaring under a crescent moon.',
    emotion: 'Cap-canopy calm',
    scene:
      'Under the Cap Canopy past the Root Chimney, a Chef (68) rolls out a Yoga Mat (31) for a Rower (44) oaring under a crescent Moon (32): 68 × 68 × 68 = 314,432.',
    hook: '68³ = 314,432 — sixty-eight times its own square (4,624).',
  },
  69: {
    action: 'A toy ship sails the slug slime past a crescent moon, a file and soap.',
    emotion: 'Slime-sloop glide',
    scene:
      'You follow the Slug Trail from the Cap Canopy where a toy Ship (69) sails the slime past a crescent Moon (32), a File (85) and a bar of Soap (09): 69 × 69 × 69 = 328,509.',
    hook: '69³ = 328,509 — sixty-nine times its own square (4,761).',
  },
  70: {
    action: 'A kiss echoes down the shaft as a mare, a mouse and a splash of sauce answer.',
    emotion: 'Echo-kiss whimsy',
    scene:
      'At the Echo Shaft beyond the Slug Trail, a Lip Kiss (70) echoes back as a Mare (34), a Mouse (30) and a splash of Sauce (00): 70 × 70 × 70 = 343,000.',
    hook: '70³ = 343,000 — 343 thousands: 7³ × 10³, and 343 itself is 7³.',
  },

  // ---------- Wing 7 · The Clockwork Deep (71³–80³) ----------
  71: {
    action: 'A cat slinks through the gear door past mail, a cap and a toad.',
    emotion: 'Gear-whirr stealth',
    scene:
      'The Echo Shaft deposits you at the Gear Door where a Cat (71) slinks past a Letter of Mail (35), a Cap (79) and a Toad (11): 71 × 71 × 71 = 357,911.',
    hook: '71³ = 357,911 — seventy-one times its own square (5,041).',
  },
  72: {
    action: 'A gold coin rolls down cog alley past a coffee mug, a moon and a roof tile.',
    emotion: 'Coin-through-cogs ping',
    scene:
      'You slip from the Gear Door into Cog Alley where a gold Coin (72) rolls past a Coffee Mug (37), a Moon (32) and a Roof (48): 72 × 72 × 72 = 373,248.',
    hook: '72³ = 373,248 — seventy-two times its own square (5,184).',
  },
  73: {
    action: 'A comb winds a movie projector bus and a tack on the spring bench.',
    emotion: 'Spring-coil tension',
    scene:
      'From Cog Alley to the Spring Bench, a Comb (73) winds a Movie (38) projector with a Bus (90) and a brass Tack (17): 73 × 73 × 73 = 389,017.',
    hook: '73³ = 389,017 — seventy-three times its own square (5,329).',
  },
  74: {
    action: 'A car swings past the pendulum well with a rose, a lion and nero on the seat.',
    emotion: 'Pendulum-swing sway',
    scene:
      'You park at the Pendulum Well from the Spring Bench where a Car (74) swings past a Rose (40), a Lion (52) and Nero (24): 74 × 74 × 74 = 405,224.',
    hook: '74³ = 405,224 — seventy-four times its own square (5,476).',
  },
  75: {
    action: 'A lump of coal clicks down the ratchet rail past rain, a dove and more coal.',
    emotion: 'Click-click-click focus',
    scene:
      'Climbing from the Pendulum Well to the Ratchet Rail, a Lump of Coal (75) clicks down past Rain (42), a Dove (18) and more Coal (75): 75 × 75 × 75 = 421,875.',
    hook: '75³ = 421,875 — it ends in 875, the last of the four cube endings for fives.',
  },
  76: {
    action: 'Cash fans out over the balance wheel past a ram, a gold fob and more cash.',
    emotion: 'Wealth-in-gears grin',
    scene:
      'You leave the Ratchet Rail for the Balance Wheel where Cash (76) fans out past a Ram (43), a gold Fob (89) and more Cash (76): 76 × 76 × 76 = 438,976.',
    hook: '76³ = 438,976 — seventy-six times its own square (5,776).',
  },
  77: {
    action: 'A birthday cake bobs on the oil cistern past a roll, a jail and a mummy.',
    emotion: 'Oil-slick party',
    scene:
      'At the Oil Cistern beyond the Balance Wheel, a Birthday Cake (77) bobs past a Bread Roll (45), a mini Jail (65) and a Mummy (33): 77 × 77 × 77 = 456,533.',
    hook: '77³ = 456,533 — seventy-seven times its own square (5,929).',
  },
  78: {
    action: 'You crank the bell crank and a cave opens in the wall with rock, roll and lion.',
    emotion: 'Cranks-in-the-dark grip',
    scene:
      'You crank the Bell Crank from the Oil Cistern and a Cave (78) opens in the wall — a Rock (47), a Bread Roll (45) and a Lion (52): 78 × 78 × 78 = 474,552.',
    hook: '78³ = 474,552 — seventy-eight times its own square (6,084).',
  },
  79: {
    action: 'Your cap catches a rope, a mouse and a map on the escapement niche.',
    emotion: 'Tick-tock snag',
    scene:
      'From the Bell Crank to the Escapement Niche, your Cap (79) catches a Rope (49), a Mouse (30) and a Map (39): 79 × 79 × 79 = 493,039.',
    hook: '79³ = 493,039 — seventy-nine times its own square (6,241).',
  },
  80: {
    action: 'A tall vase tips its lid, your nose and sauce down the drive shaft.',
    emotion: 'Shaft-drop tumble',
    scene:
      'You set off down the Drive Shaft from the Escapement Niche where a tall Vase (80) tips its Pot Lid (51), your Nose (20) and Sauce (00): 80 × 80 × 80 = 512,000.',
    hook: '80³ = 512,000 — 512 thousands: 8³ × 10³, and 512 alone is 2⁹.',
  },

  // ---------- Wing 8 · The Lava Aqueducts (81³–90³) ----------
  81: {
    action: 'A burger fat patty sizzles past a lamb, a tire and a rat on the basalt weir.',
    emotion: 'Weir-side sizzle',
    scene:
      'The Drive Shaft lowers you onto the Basalt Weir where a Burger Fat (81) sizzles past a Lamb (53), a Tire (14) and a Rat (41): 81 × 81 × 81 = 531,441.',
    hook: '81³ = 531,441 — three to the twelfth power (3¹²): the power-of-three cube.',
  },
  82: {
    action: 'A folding fan blows a lily, a dime and a chef along the magma channel.',
    emotion: 'Heat-fan breeze',
    scene:
      'You fan yourself on the Basalt Weir toward the Magma Channel where a Folding Fan (82) blows a Lily (55), a Dime (13) and a Chef (68): 82 × 82 × 82 = 551,368.',
    hook: '82³ = 551,368 — eighty-two times its own square (6,724).',
  },
  83: {
    action: 'Shaving foam buries a lock, a tack and fog on the cinder bank.',
    emotion: 'Foam-on-embers hush',
    scene:
      'From the Magma Channel you hop the Cinder Bank where Shaving Foam (83) buries a Lock (57), a brass Tack (17) and Fog (85): 83 × 83 × 83 = 571,787.',
    hook: '83³ = 571,787 — eighty-three times its own square (6,889).',
  },
  84: {
    action: 'Fire scorches a red lip onto a giraffe neck and a glowing zero on the bridge.',
    emotion: 'Sulfur-flare sting',
    scene:
      'You cross from the Cinder Bank onto the Sulfur Bridge where Fire (84) scorches a red Lip (59) onto a Giraffe Neck (27) and a Zero (04): 84 × 84 × 84 = 592,704.',
    hook: '84³ = 592,704 — eighty-four times its own square (7,056).',
  },
  85: {
    action: 'A crimson file springs open at the lava lock onto a jet, a rat and a nail.',
    emotion: 'Lock-and-load snap',
    scene:
      'At the Lava Lock past the Sulfur Bridge, a crimson File (85) opens onto a Paper Jet (61), a Rat (41) and a Nail (25): 85 × 85 × 85 = 614,125.',
    hook: '85³ = 614,125 — it ends in 125 again; eighty-five squared is 7,225.',
  },
  86: {
    action: 'A fish leaps the crust walk with jam, cheese and a leash trailing behind.',
    emotion: 'Crust-hop gasp',
    scene:
      'You tiptoe from the Lava Lock onto the Crust Walk where a Fish (86) leaps with Jam (63), Cheese (60) and a Leash (56): 86 × 86 × 86 = 636,056.',
    hook: '86³ = 636,056 — eighty-six times its own square (7,396).',
  },
  87: {
    action: 'Fog rolls off the crust and reveals a mini jail, a file and a sumo wrestler.',
    emotion: 'Fog-parting jolt',
    scene:
      'Fog (87) rolls from the Crust Walk to the Fire Fountain where it reveals a mini Jail (65), a File (85) and a Sumo (03): 87 × 87 × 87 = 658,503.',
    hook: '87³ = 658,503 — eighty-seven times its own square (7,569).',
  },
  88: {
    action: 'A fife tootles at the scoria jetty past a chef, a tire and a gold coin.',
    emotion: 'Jetty-jig tune',
    scene:
      'You tie up at the Scoria Jetty from the Fire Fountain where a Fife (88) tootles past a Chef (68), a Tire (14) and a Coin (72): 88 × 88 × 88 = 681,472.',
    hook: '88³ = 681,472 — eighty-eight times its own square (7,744).',
  },
  89: {
    action: 'A gold fob swings up the basalt steps past a kiss, a rope and a ship.',
    emotion: 'Step-climb swagger',
    scene:
      'You climb the Basalt Steps from the Scoria Jetty where a gold Fob (89) swings past a Lip Kiss (70), a Rope (49) and a Ship (69): 89 × 89 × 89 = 704,969.',
    hook: '89³ = 704,969 — eighty-nine times its own square (7,921).',
  },
  90: {
    action: 'A bus honks into the core lift as a gold coin rolls in with a sauce splash.',
    emotion: 'Last-stop honk',
    scene:
      'Boarding the Core Lift at the foot of the Basalt Steps, a Bus (90) honks as a gold Coin (72) rolls in with Sauce (00): 90 × 90 × 90 = 729,000.',
    hook: '90³ = 729,000 — 729 thousands: 9³ × 10³, and 729 alone is 9³ and 27².',
  },

  // ---------- Wing 9 · The World Core (91³–100³) ----------
  91: {
    action: 'A bat swoops past coal, mail and a cat in the glowing core antechamber.',
    emotion: 'Core-glow hush',
    scene:
      'The Core Lift parts and you step into the Core Antechamber where a Bat (91) swoops past a Lump of Coal (75), Mail (35) and a Cat (71): 91 × 91 × 91 = 753,571.',
    hook: '91³ = 753,571 — ninety-one times its own square (8,281).',
  },
  92: {
    action: 'You turn the gravity dial and a giant bone lifts off past cake, fish and fife.',
    emotion: 'Weightless lurch',
    scene:
      'You turn the Gravity Dial from the Core Antechamber where a giant Bone (92) lifts off past a Birthday Cake (77), a Fish (86) and a Fife (88): 92 × 92 × 92 = 778,688.',
    hook: '92³ = 778,688 — ninety-two times its own square (8,464).',
  },
  93: {
    action: 'A cheeky bum bounces off the iron heart past a vase, a ram and a lock.',
    emotion: 'Heart-thump bounce',
    scene:
      'You slump against the Iron Heart from the Gravity Dial where a cheeky Bum (93) bounces off a Vase (80), a Ram (43) and a Lock (57): 93 × 93 × 93 = 804,357.',
    hook: '93³ = 804,357 — the first cube above eight hundred thousand.',
  },
  94: {
    action: 'A bear shakes foam, a sail and fire while circling the nickel ring.',
    emotion: 'Ring-orbit thrill',
    scene:
      'You circle the Nickel Ring from the Iron Heart where a Bear (94) shakes Foam (83), a Sail (05) and Fire (84): 94 × 94 × 94 = 830,584.',
    hook: '94³ = 830,584 — ninety-four times its own square (8,836).',
  },
  95: {
    action: 'A great bell tolls at the compass rose past a file, a comb and coal.',
    emotion: 'Deep-earth toll',
    scene:
      'At the Compass Rose beyond the Nickel Ring, a great Bell (95) tolls past a File (85), a Comb (73) and Coal (75): 95 × 95 × 95 = 857,375.',
    hook: '95³ = 857,375 — it ends in 375; ninety-five squared is 9,025.',
  },
  96: {
    action: 'A bush taps the mantle window glass past a fife, a rock and a match.',
    emotion: 'Window-heat shimmer',
    scene:
      'You leave the Compass Rose for the Mantle Window where a Bush (96) taps the glass past a Fife (88), a Rock (47) and a Match (36): 96 × 96 × 96 = 884,736.',
    hook: '96³ = 884,736 — ninety-six times its own square (9,216).',
  },
  97: {
    action: 'The seismic bell rings and a book flaps past a bat, a nacho and a comb.',
    emotion: 'Quake-rattle gasp',
    scene:
      'The Seismic Bell rings from the Mantle Window as a Book (97) flaps past a Bat (91), a Nacho (26) and a Comb (73): 97 × 97 × 97 = 912,673.',
    hook: '97³ = 912,673 — (100 − 3)³: a million minus 87,327.',
  },
  98: {
    action: 'A puff of steam spins a bear, a toad and a bone on the centrifuge stage.',
    emotion: 'Spin-dizzy rush',
    scene:
      'You stumble from the Seismic Bell onto the Centrifuge Stage where a Puff (98) of steam spins a Bear (94), a Toad (11) and a Bone (92): 98 × 98 × 98 = 941,192.',
    hook: '98³ = 941,192 — (100 − 2)³: a million minus 58,808.',
  },
  99: {
    action: 'A pipe puffs past a book, the blazing sun and a second pipe on the world axis.',
    emotion: 'Axis-hug calm',
    scene:
      'You hug the World Axis off the Centrifuge Stage where a Pipe (99) puffs past a Book (97), a blazing Sun (02) and a second Pipe (99): 99 × 99 × 99 = 970,299.',
    hook: '99³ = 970,299 — (100 − 1)³: a million minus 29,701.',
  },
  100: {
    action: 'Toes and sea stamp a ring of sauce around another toes-and-sea at the core.',
    emotion: 'Million-cube triumph',
    scene:
      'You press both hands to the Heart of Earth past the World Axis — your Toes-and-Sea (100) stamp a ring of Sauce (00) around another Toes (10) at the Sea (0): 100 × 100 × 100 = 1,000,000.',
    hook: '100³ = 1,000,000 — a million: ten hundred-squared cubes stacked into one.',
  },
};

function joinPegs(pegs: PegItem[]): string {
  return pegs.map((p) => `${p.emoji} ${p.word}`).join(' + ');
}

export const CUBE_STOPS: CubeStop[] = Array.from({ length: 100 }, (_, idx) => {
  const n = idx + 1;
  const cube = n * n * n;
  const wingId = Math.floor(idx / 10);
  const posInWing = idx % 10;
  const wing = CUBE_WINGS[wingId];
  const locus = wing.loci[posInWing];
  const basePegs = pegsFor(String(n));
  const cubePegs = pegsFor(String(cube));
  const { action, emotion, scene, hook } = CONTENT[n];

  return {
    n,
    cube,
    wingId,
    posInWing,
    locus,
    basePegs,
    cubePegs,
    action,
    emotion,
    scene,
    chain: [
      `${wing.name} — ${locus}`,
      `${joinPegs(basePegs)} → ${n}`,
      `${n} × ${n} × ${n}`,
      `${joinPegs(cubePegs)} → ${cube.toLocaleString('en-US')}`,
    ],
    hook,
  };
});

export const stopsInWing = (wingId: number) => CUBE_STOPS.slice(wingId * 10, wingId * 10 + 10);
export const stopByN = (n: number) => CUBE_STOPS[n - 1];

/** The cube difference: n³ − (n−1)³ = 3n² − 3n + 1. */
export const cubeGap = (n: number) => n * n * n - (n - 1) * (n - 1) * (n - 1);
