// ───────────────────────────────────────────────────────────────
//  CORE DATA: 64-square Chess Major System, 12 fixed piece images,
//  start-square stories and the unique memory-palace generator.
//  RULE: word = FILE-letter sound at the START  +  RANK Major-System consonant at the END.
//  Major System ranks: 1=T/D  2=N  3=M  4=R  5=L  6=J/SH/CH  7=K/G  8=F/V
// ───────────────────────────────────────────────────────────────
export const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"] as const;
export const RANKS = [1, 2, 3, 4, 5, 6, 7, 8] as const;

export const FILE_SOUND: Record<string, string> = {
  a: "A- (vowel 'a' start)", b: "B-", c: "K- (hard C)", d: "D-", e: "E- (vowel 'e' start)", f: "F-", g: "G- (hard G)", h: "H-",
};
export const RANK_SOUND: Record<number, string> = {
  1: "T / D", 2: "N", 3: "M", 4: "R", 5: "L", 6: "J / SH / CH", 7: "K / G", 8: "F / V",
};
export const RANK_HOOK: Record<number, string> = {
  1: "T has 1 downstroke", 2: "N has 2 downstrokes", 3: "M has 3 downstrokes", 4: "R is the 4th letter of 'fouR'",
  5: "L = Roman 50 (L)", 6: "J flipped looks like 6", 7: "K is made of two 7s", 8: "cursive f looks like 8",
};

const W: Record<string, [string, string][]> = {
  a: [["Aid", "🩹"], ["Anna", "👧"], ["Ammo", "🔫"], ["Arrow", "🏹"], ["Ale", "🍺"], ["Ash", "🌳"], ["Aqua", "🌊"], ["Avo", "🥑"]],
  b: [["Bat", "🦇"], ["Bone", "🦴"], ["Bomb", "💣"], ["Bear", "🐻"], ["Bell", "🔔"], ["Beach", "🏖️"], ["Book", "📕"], ["Beef", "🥩"]],
  c: [["Cat", "🐱"], ["Coin", "🪙"], ["Camo", "🪖"], ["Car", "🚗"], ["Cola", "🥤"], ["Couch", "🛋️"], ["Cake", "🎂"], ["Cave", "🕳️"]],
  d: [["Dad", "👨"], ["Dune", "🏜️"], ["Dam", "🦫"], ["Door", "🚪"], ["Doll", "🪆"], ["Dish", "🍽️"], ["Duck", "🦆"], ["Dove", "🕊️"]],
  e: [["Eddy", "🌀"], ["Eon", "⏳"], ["Emu", "🐦"], ["Ear", "👂"], ["Eel", "⚡"], ["Each", "🏷️"], ["Egg", "🥚"], ["Eve", "🍎"]],
  f: [["Foot", "🦶"], ["Fin", "🦈"], ["Foam", "🛁"], ["Fire", "🔥"], ["Fool", "🤡"], ["Fish", "🐟"], ["Fog", "🌫️"], ["Five", "✋"]],
  g: [["Goat", "🐐"], ["Gown", "👗"], ["Gum", "🍬"], ["Gear", "⚙️"], ["Goal", "🥅"], ["Gush", "🛢️"], ["Gig", "🎸"], ["Guava", "🍈"]],
  h: [["Hat", "🎩"], ["Hen", "🐔"], ["Ham", "🍖"], ["Hair", "💇"], ["Hill", "⛰️"], ["Hush", "🤫"], ["Hook", "🪝"], ["Hive", "🐝"]],
};

export interface SquareInfo { sq: string; file: string; rank: number; word: string; emoji: string; dark: boolean; fi: number; }
export const SQUARES: SquareInfo[] = [];
export const SQ: Record<string, SquareInfo> = {};
FILES.forEach((f, fi) => {
  RANKS.forEach((r) => {
    const [word, emoji] = W[f][r - 1];
    const info: SquareInfo = { sq: f + r, file: f, rank: r, word, emoji, dark: (fi + 1 + r) % 2 === 0, fi };
    SQUARES.push(info); SQ[info.sq] = info;
  });
});
export const ALL_SQ = SQUARES.map((s) => s.sq);
export const sqWord = (s: string) => SQ[s]?.word ?? s;
export const sqEmoji = (s: string) => SQ[s]?.emoji ?? "";
export const sqLabel = (s: string) => `${SQ[s].emoji} ${SQ[s].word}`;
export const isDark = (s: string) => SQ[s].dark;
export const shuffle = <T,>(a: T[]): T[] => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
export const pick = <T,>(a: T[]): T => a[Math.floor(Math.random() * a.length)];

// ───────────────────── 12 FIXED PIECE IMAGES (never change!) ─────────────────────
export interface PieceImg { key: string; color: "w" | "b"; type: string; name: string; emoji: string; glyph: string; hook: string; verb: string; }
const P = (key: string, name: string, emoji: string, glyph: string, hook: string, verb: string): PieceImg =>
  ({ key, color: key[0] as "w" | "b", type: key[1], name, emoji, glyph, hook, verb });
export const PIECES: Record<string, PieceImg> = {
  wk: P("wk", "King Midas (white King)", "🤴", "♔", "Golden crown, everything he touches turns to gold. Very slow: one tiny step at a time.", "shuffles"),
  wq: P("wq", "Queen Cleopatra (white Queen)", "👸", "♕", "Snow-white gown, rides a litter in every direction – the most powerful lady.", "sweeps"),
  wr: P("wr", "Snow Fortress (white Rook)", "🏰", "♖", "A walking white castle tower on giant legs that only stomps in straight lines.", "thunders"),
  wb: P("wb", "Gandalf the White (white Bishop)", "🧙‍♂️", "♗", "White wizard whose staff shoots diagonal beams of light.", "beams"),
  wn: P("wn", "White Unicorn (white Knight)", "🦄", "♘", "Prancing white unicorn that leaps in an L over everything.", "leaps"),
  wp: P("wp", "Snowman Soldier (white Pawn)", "⛄", "♙", "Tiny carrot-nosed snowman recruit who waddles forward one step.", "waddles"),
  bk: P("bk", "Count Dracula (black King)", "🧛", "♚", "Crowned vampire in a cape, creeping one step at a time.", "creeps"),
  bq: P("bq", "Spider Queen (black Queen)", "🕷️", "♛", "Giant black widow with a crown, spinning webs in every direction.", "scuttles"),
  br: P("br", "Black Volcano Fortress (black Rook)", "🌋", "♜", "A smoking volcano-castle that rolls lava in straight lines.", "erupts"),
  bb: P("bb", "Grim Reaper (black Bishop)", "💀", "♝", "Hooded reaper whose scythe slices only along diagonals.", "slices"),
  bn: P("bn", "Black Stallion (black Knight)", "🐎", "♞", "Nightmare horse with a flaming mane, jumping in L-shapes.", "gallops"),
  bp: P("bp", "Coal Imp (black Pawn)", "😈", "♟", "Little sooty imp with a pitchfork, stomping down the board.", "stomps"),
};
export const PIECE_KEYS = Object.keys(PIECES);
export const TYPE_NAME: Record<string, string> = { k: "King", q: "Queen", r: "Rook", b: "Bishop", n: "Knight", p: "Pawn" };
export const pieceImg = (color: string, type: string) => PIECES[color + type];

// ───────────────────── INITIAL POSITION ─────────────────────
export const START: Record<string, string> = {};
"rnbqkbnr".split("").forEach((t, i) => { START[FILES[i] + 8] = "b" + t; START[FILES[i] + 1] = "w" + t; });
FILES.forEach((f) => { START[f + 2] = "wp"; START[f + 7] = "bp"; });
export const START_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

export const START_STORIES: Record<string, string> = {
  a1: "🏰 Snow Fortress sits on a giant first-aid kit 🩹 (Aid) and bandages its icy towers.",
  b1: "🦄 White Unicorn has a 🦇 Bat (Bat) hanging upside-down from its horn.",
  c1: "🧙‍♂️ Gandalf the White strokes a purring 🐱 Cat (Cat) on his shoulder.",
  d1: "👸 Queen Cleopatra scolds 👨 Dad (Dad) – Dad stands on HER own light colour: queen on her colour!",
  e1: "🤴 King Midas stirs a 🌀 Eddy (Eddy) – a whirlpool in his bath – and turns it to gold.",
  f1: "🧙‍♂️ the 2nd Gandalf the White has stubbed his 🦶 Foot (Foot) and beams light on it.",
  g1: "🦄 the 2nd White Unicorn gets head-butted by a 🐐 Goat (Goat).",
  h1: "🏰 the 2nd Snow Fortress wears a giant 🎩 Hat (Hat) as a roof.",
  a2: "⛄ Snowman Soldier holds hands with 👧 Anna (Anna), who builds him.",
  b2: "⛄ Snowman Soldier gnaws a 🦴 Bone (Bone) he found in the snow.",
  c2: "⛄ Snowman Soldier flips a shiny 🪙 Coin (Coin) from his carrot nose.",
  d2: "⛄ Snowman Soldier sleds down a sandy 🏜️ Dune (Dune).",
  e2: "⛄ Snowman Soldier melts under a huge ⏳ Eon (Eon) hourglass.",
  f2: "⛄ Snowman Soldier wears a 🦈 Fin (Fin) on his head like a shark.",
  g2: "⛄ Snowman Soldier is dressed in a ball 👗 Gown (Gown).",
  h2: "⛄ Snowman Soldier rides a clucking 🐔 Hen (Hen).",
  a7: "😈 Coal Imp surfs a giant 🌊 Aqua (Aqua) wave.",
  b7: "😈 Coal Imp reads a 📕 Book (Book) of spells.",
  c7: "😈 Coal Imp smashes face-first into a 🎂 Cake (Cake).",
  d7: "😈 Coal Imp is chased by a quacking 🦆 Duck (Duck).",
  e7: "😈 Coal Imp hatches out of a cracked 🥚 Egg (Egg).",
  f7: "😈 Coal Imp gets lost in thick 🌫️ Fog (Fog).",
  g7: "😈 Coal Imp shreds a 🎸 Gig (Gig) guitar on stage.",
  h7: "😈 Coal Imp dangles from a 🪝 Hook (Hook).",
  a8: "🌋 Black Volcano Fortress erupts mashed 🥑 Avo (Avo) guacamole.",
  b8: "🐎 Black Stallion chews raw 🥩 Beef (Beef) with flaming teeth.",
  c8: "💀 Grim Reaper lives inside a dark 🕳️ Cave (Cave).",
  d8: "🕷️ Spider Queen wraps a white 🕊️ Dove (Dove) in her web – queen on her dark colour.",
  e8: "🧛 Count Dracula bites an 🍎 Eve's (Eve) apple instead of a neck.",
  f8: "💀 the 2nd Grim Reaper counts ✋ Five (Five) skeleton fingers.",
  g8: "🐎 the 2nd Black Stallion munches a 🍈 Guava (Guava).",
  h8: "🌋 the 2nd Black Volcano erupts a swarm from a 🐝 Hive (Hive).",
};

// ───────────────────── MEMORY-PALACE GENERATOR ─────────────────────
// Every palace gets its OWN building and OWN unique objects (adjective+noun pair is never reused).
export const BUILDINGS = [
  "Lighthouse", "Windmill", "Observatory", "Pagoda", "Igloo", "Treehouse", "Submarine", "Circus Tent", "Clock Tower", "Opera House",
  "Greenhouse", "Pirate Ship", "Aquarium", "Castle Keep", "Bakery", "Public Library", "Planetarium", "Railway Station", "Monastery", "Swimming Baths",
  "Football Stadium", "Hospital", "Natural History Museum", "Cathedral", "Airport Terminal", "Barn", "Farmhouse", "Skyscraper", "Drive-in Cinema", "Fire Station",
  "Police Station", "Casino", "Roller Rink", "Zoo Reptile House", "Ice Palace", "Lumber Mill", "Brewery", "Blacksmith Forge", "Fish Market", "Toy Factory",
  "Chocolate Factory", "Ski Lodge", "Mountain Hut", "Desert Fort", "Egyptian Pyramid", "Roman Bathhouse", "Viking Longhouse", "Samurai Dojo", "Tea House", "Hot-Air Balloon Hangar",
  "Space Station", "Moon Base", "Underwater Dome", "Cable-Car Station", "Ferris Wheel", "Haunted Mansion", "Gingerbread House", "Candy Store", "Pizzeria", "Sushi Bar",
  "Cinema Multiplex", "Shopping Mall", "Supermarket", "Garden Shed", "Boathouse", "Houseboat", "Caravan Park", "Gold Mine", "Coal Mine", "Oil Rig",
  "Radio Station", "TV Studio", "Newspaper Office", "Post Office", "Bank Vault", "Town Hall", "Courthouse", "Prison Island", "Lighthouse Keeper's Cottage", "Wizard Tower",
  "Dragon Cave", "Hobbit Hole", "Elven Treetop City", "Dwarf Mine Hall", "Medieval Tavern", "Jousting Arena", "Colosseum", "Greek Temple", "Aztec Ziggurat", "Mosque Courtyard",
  "Buddhist Temple", "Hindu Temple", "Taj-like Palace", "Alpine Chalet", "Swiss Bank", "Dutch Canal House", "Venetian Gondola Palace", "Parisian Café", "London Tube Station", "New York Loft",
  "Wild-West Saloon", "Cowboy Ranch", "Safari Lodge", "Jungle Canopy Camp", "Polar Research Base", "Penguin Colony Hut", "Bee Apiary", "Mushroom Cottage", "Giant Teapot House", "Shoe House",
  "Piano Concert Hall", "Jazz Club", "Art Gallery", "Sculptor's Studio", "Tailor Shop", "Barber Shop", "Dentist Clinic", "Veterinary Clinic", "Flower Shop", "Bookshop Labyrinth",
  "Amusement Park Funhouse", "Water Park Tower", "Bowling Alley", "Gym Arena", "Boxing Ring Hall", "Chess Café", "Mini-Golf Course", "Campsite Lodge", "Orchard Barn", "Vineyard Cellar",
  "Rocket Launch Pad", "Radar Dome", "Train Depot", "Bus Garage", "Harbour Crane", "Customs House", "Ice-Cream Parlour", "Waffle House", "Carousel Pavilion", "Magic Theatre",
];
export const NOUNS = [
  "trombone", "anvil", "umbrella", "telescope", "teapot", "harpoon", "accordion", "scarecrow", "chandelier", "gramophone",
  "pogo stick", "bagpipes", "typewriter", "kayak", "cuckoo clock", "lantern", "ladder", "wheelbarrow", "hammock", "sundial",
  "bathtub", "barbell", "saxophone", "skateboard", "jukebox", "cannon", "mannequin", "periscope", "trampoline", "bicycle",
  "tuba", "cactus", "rocking chair", "sewing machine", "globe", "anchor", "violin", "guillotine-shaped cheese slicer", "snow globe", "microscope",
  "rubber duck", "wardrobe", "grandfather clock", "birdcage", "megaphone", "surfboard", "toaster", "pinball machine", "totem pole", "weather vane",
  "kettle drum", "treasure chest", "pitchfork", "hourglass", "fishing rod", "bagel", "piano", "windsock", "spinning wheel", "ironing board",
  "lawnmower", "fountain", "scales", "lamp post", "mailbox", "bellows", "cauldron", "easel", "xylophone", "beehive",
  "campfire", "bunk bed", "parachute", "snowplough", "stepladder", "tractor", "water tower", "waffle iron", "typewriter ribbon", "gong",
  "harp", "hot-air balloon", "jetpack", "kite", "lighthouse lamp", "magnifying glass", "nutcracker", "oar", "paintbrush", "quill pen",
  "radio", "scooter", "tambourine", "unicycle", "vacuum cleaner", "washing machine", "yo-yo", "zeppelin", "abacus", "banjo",
  "cello", "drawbridge", "escalator", "flute", "garden gnome", "hatstand", "iceberg", "jigsaw", "kennel", "lifebuoy",
  "metronome", "notice board", "ottoman", "pendulum", "quiver", "rolling pin", "sled", "thermos", "umpire chair", "vending machine",
  "wind chime", "x-ray lightbox", "yacht", "zip-line", "armchair", "bulldozer", "catapult", "dartboard", "espresso machine", "fire hydrant",
  "gazebo", "helmet", "incubator", "javelin", "keyboard", "lasso", "microphone", "noodle bowl", "owl statue", "popcorn machine",
  "rowing boat", "stopwatch", "trapeze", "ukulele", "ventriloquist dummy", "wheelchair ramp", "crystal ball", "diving bell", "easter-island head", "fax machine",
  "grappling hook", "harmonica", "inflatable dinosaur", "jam jar", "kiln", "lawn sprinkler", "mousetrap", "neon sign", "oil lamp", "parking meter",
];
export const ADJS = [
  "crimson", "golden", "giant", "tiny", "neon", "frozen", "flaming", "polka-dot", "glittering", "rusty", "striped", "emerald", "singing", "upside-down",
  "dripping", "velvet", "enormous", "translucent", "spiky", "fluffy", "electric", "chrome", "zebra-striped", "glowing", "melting", "purple", "jade",
];
export const SPOTS = [
  "the front gate", "the doorstep", "the entrance hall", "the first corridor", "the staircase", "the landing", "the main room", "the side room",
  "the workshop", "the kitchen", "the reading nook", "the balcony", "the attic", "the roof", "the back garden", "the garage",
];
export interface Station { spot: string; object: string; }
export function objectAt(g: number): string { return `${ADJS[(g * 7) % ADJS.length]} ${NOUNS[g % NOUNS.length]}`; }
// Each palace has its own building index (bid) and its own private range of object numbers (base) -> nothing repeats.
export interface PSlot { bid: number; base: number; }
export type PKind = "op" | "ga" | "misc" | "gm" | "bp";
export function slot(kind: PKind, idx: number): PSlot {
  if (kind === "op") return { bid: idx, base: idx * 30 };
  if (kind === "ga") return { bid: 54 + idx, base: 1620 + idx * 40 };
  if (kind === "misc") return { bid: 69 + idx, base: 2220 + idx * 12 };
  if (kind === "gm") return { bid: 100 + idx, base: 2820 + idx * 40 };
  // bp: brilliant puzzles – each puzzle gets its own palace
  return { bid: 110 + idx, base: 4000 + idx * 12 };
}
export function palaceFor(sl: PSlot, n: number): { building: string; stations: Station[] } {
  const stations: Station[] = [];
  for (let i = 0; i < n; i++) stations.push({ spot: (i >= 16 ? "upper floor, " : "") + SPOTS[i % 16], object: objectAt(sl.base + i) });
  return { building: BUILDINGS[sl.bid % BUILDINGS.length], stations };
}
export const article = (s: string) => (/^[aeiou]/i.test(s) ? "an" : "a") + " " + s;
