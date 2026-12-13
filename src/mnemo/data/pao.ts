/**
 * PERSON / ACTION / OBJECT system for two-digit pairs (00–99).
 *
 * The idea: instead of a picture word, every pair of digits can become a
 * CHARACTER (person) + an ACTION (+ an OBJECT for the 6-digit version).
 *
 *   4 digits  ->  pair 1 = person,  pair 2 = action
 *   6 digits  ->  pair 1 = person,  pair 2 = action, pair 3 = object
 *
 * Example from the source material:
 *   7724 -> King Kong (77) delivering a karate kick (24)
 *   2488 -> Chuck Norris (24) catching a pass (88)
 *
 * Everything below is a suggestion — the app lets you overwrite any person,
 * action or object with your own (it is YOUR system).
 */

export type PairCard = {
  /** "00" .. "99" */
  pair: string;
  /** tens digit */
  a: number;
  /** units digit */
  b: number;
  person: string;
  personEmoji: string;
  action: string;
  actionEmoji: string;
  object: string;
  objectEmoji: string;
};

/** Actions and objects are keyed off the SECOND sound of the pair. */
const ACTION_BY_DIGIT: Record<number, [string, string]> = {
  0: ["sprinting", "🏃"],
  1: ["tap-dancing", "🩰"],
  2: ["ninja-kicking", "🦵"],
  3: ["moonwalking", "🕺"],
  4: ["rowing a boat", "🚣"],
  5: ["leaping", "🤸"],
  6: ["juggling", "🤹"],
  7: ["kicking down a door", "🚪"],
  8: ["backflipping", "🔄"],
  9: ["popping balloons", "🎈"],
};

const OBJECT_BY_DIGIT: Record<number, [string, string]> = {
  0: ["soccer ball", "⚽"],
  1: ["trophy", "🏆"],
  2: ["net", "🥅"],
  3: ["money bag", "💰"],
  4: ["rope", "🪢"],
  5: ["ladder", "🪜"],
  6: ["shield", "🛡️"],
  7: ["key", "🔑"],
  8: ["football", "🏈"],
  9: ["bowling ball", "🎳"],
};

/** [pair, person, emoji] */
const PEOPLE: Array<[string, string, string]> = [
  ["00", "Zeus", "⚡"],
  ["01", "Spartacus", "⚔️"],
  ["02", "Solid Snake", "🐍"],
  ["03", "Super Mario", "🍄"],
  ["04", "Sauron", "👁️"],
  ["05", "Slash", "🎸"],
  ["06", "Sasuke", "🥷"],
  ["07", "Scar", "🦁"],
  ["08", "Sven", "❄️"],
  ["09", "Spider-Man", "🕷️"],
  ["10", "Mike Tyson", "🥊"],
  ["11", "Toto", "🐕"],
  ["12", "Tin Man", "🤖"],
  ["13", "Timon", "🐗"],
  ["14", "T-Rex", "🦖"],
  ["15", "Teller", "🎩"],
  ["16", "T'Challa", "🐈‍⬛"],
  ["17", "Tigger", "🐯"],
  ["18", "Toph", "⛰️"],
  ["19", "Tupac", "🎙️"],
  ["20", "Nas", "🎤"],
  ["21", "Nikola Tesla", "🔌"],
  ["22", "Nanny", "👵"],
  ["23", "Nemo", "🐠"],
  ["24", "Chuck Norris", "🥋"],
  ["25", "Nala", "🦁"],
  ["26", "Nash", "🎾"],
  ["27", "Knuckles", "🦔"],
  ["28", "Neville Longbottom", "⚡"],
  ["29", "Neptune", "🔱"],
  ["30", "Moses", "🧔"],
  ["31", "Matador", "🐂"],
  ["32", "Moon Knight", "🌙"],
  ["33", "Mummy", "🧟"],
  ["34", "Mermaid", "🧜"],
  ["35", "Maleficent", "🐲"],
  ["36", "Macho Man", "💪"],
  ["37", "Megatron", "🤖"],
  ["38", "Mufasa", "🦁"],
  ["39", "Muppet", "🐸"],
  ["40", "R2-D2", "🤖"],
  ["41", "Remy", "🐀"],
  ["42", "Rain Man", "🎰"],
  ["43", "Romeo", "🥀"],
  ["44", "Zoro", "🗡️"],
  ["45", "Ralph", "🔨"],
  ["46", "Rush", "🥁"],
  ["47", "Rocky", "🥊"],
  ["48", "Rafiki", "🐒"],
  ["49", "Rapunzel", "👸"],
  ["50", "Lassie", "🐕"],
  ["51", "Light Yagami", "📓"],
  ["52", "Luna", "🌙"],
  ["53", "Llama", "🦙"],
  ["54", "Lara Croft", "🔫"],
  ["55", "Lilo", "🌺"],
  ["56", "Luchador", "🤼"],
  ["57", "Loki", "🐍"],
  ["58", "Luffy", "👒"],
  ["59", "Leprechaun", "🍀"],
  ["60", "Jesse Pinkman", "🧪"],
  ["61", "Jet Li", "🐉"],
  ["62", "Genie", "🧞"],
  ["63", "Jim Carrey", "😜"],
  ["64", "Jafar", "🦅"],
  ["65", "Jalapeño", "🌶️"],
  ["66", "Judge Judy", "👩‍⚖️"],
  ["67", "Jackie Chan", "🥋"],
  ["68", "Joffrey", "👑"],
  ["69", "Jupiter", "🪐"],
  ["70", "Casey Jones", "🚂"],
  ["71", "Katniss", "🏹"],
  ["72", "Conan", "⚔️"],
  ["73", "Kermit", "🐸"],
  ["74", "Kratos", "🪓"],
  ["75", "Cleopatra", "🐍"],
  ["76", "Kesha", "🎤"],
  ["77", "King Kong", "🦍"],
  ["78", "Koffing", "💨"],
  ["79", "Captain America", "🛡️"],
  ["80", "Phoenix", "🔥"],
  ["81", "Boba Fett", "🪖"],
  ["82", "Finn", "🧢"],
  ["83", "FOMO", "😰"],
  ["84", "Frodo", "💍"],
  ["85", "Flik", "🐜"],
  ["86", "Fischer", "♟️"],
  ["87", "Fuego", "💥"],
  ["88", "Michael Irvin", "🏈"],
  ["89", "Fifi", "💅"],
  ["90", "Busta Rhymes", "🎤"],
  ["91", "Harry Potter", "🪄"],
  ["92", "Bane", "😤"],
  ["93", "Bambi", "🦌"],
  ["94", "Brock", "💪"],
  ["95", "Bull", "🐃"],
  ["96", "Bashful", "😊"],
  ["97", "Peppa Pig", "🐷"],
  ["98", "Buffy", "🧛"],
  ["99", "Pippi Longstocking", "🦱"],
];

/** The three canonical examples from the source material. */
const OVERRIDES: Record<string, Partial<PairCard>> = {
  "24": {
    person: "Chuck Norris",
    personEmoji: "🥋",
    action: "karate-kicking",
    actionEmoji: "🦵",
    object: "wooden board",
    objectEmoji: "🪵",
  },
  "77": {
    person: "King Kong",
    personEmoji: "🦍",
    action: "climbing a skyscraper",
    actionEmoji: "🏢",
    object: "skyscraper",
    objectEmoji: "🏙️",
  },
  "88": {
    person: "Michael Irvin",
    personEmoji: "🏈",
    action: "catching a pass",
    actionEmoji: "🏈",
    object: "football",
    objectEmoji: "🏈",
  },
};

function build(): PairCard[] {
  return PEOPLE.map(([pair, person, personEmoji]) => {
    const a = Number(pair[0]);
    const b = Number(pair[1]);
    const [action, actionEmoji] = ACTION_BY_DIGIT[b];
    const [object, objectEmoji] = OBJECT_BY_DIGIT[b];
    return {
      pair,
      a,
      b,
      person,
      personEmoji,
      action,
      actionEmoji,
      object,
      objectEmoji,
      ...OVERRIDES[pair],
    } as PairCard;
  });
}

export const PAIRS: PairCard[] = build();
export const BY_PAIR = new Map<string, PairCard>(PAIRS.map((p) => [p.pair, p]));

export function pair(pairStr: string): PairCard {
  const p = BY_PAIR.get(pairStr);
  if (!p) throw new Error(`No character for ${pairStr}`);
  return p;
}

/** Split a digit string into 2-digit pairs: "7724" -> ["77","24"] */
export function toPairs(digits: string): string[] {
  const out: string[] = [];
  for (let i = 0; i < digits.length; i += 2) out.push(digits.slice(i, i + 2));
  return out;
}
