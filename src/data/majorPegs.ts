/**
 * Canonical Major System peg words shared across Mnemo 100 and Major Math Memory.
 *
 * Consonant code:
 *   0 = S, Z, soft C        5 = L
 *   1 = T, D, Th            6 = J, Sh, Ch, soft G
 *   2 = N                   7 = K, hard C, hard G, Q
 *   3 = M                   8 = F, V, Ph
 *   4 = R                   9 = P, B
 */

export type CanonicalPeg = {
  word: string;
  emoji: string;
  sounds: string;
  speak: string;
};

/** Public URL for a generated peg image (lives in /public/major-pegs/). */
export function pegImageUrl(code: string, word: string): string {
  const slug = word.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return `/major-pegs/${code}-${slug}.png`;
}

/** 1-digit pegs (0–9) */
export const ONE_DIGIT_PEGS: Record<string, CanonicalPeg> = {
  "0": { word: "Sea", emoji: "🌊", sounds: "S", speak: "Sss" },
  "1": { word: "Hat", emoji: "🎩", sounds: "T", speak: "Tuh" },
  "2": { word: "Hen", emoji: "🐔", sounds: "N", speak: "Nuh" },
  "3": { word: "Ham", emoji: "🍖", sounds: "M", speak: "Muh" },
  "4": { word: "Hair", emoji: "💇", sounds: "R", speak: "Ruh" },
  "5": { word: "Hail", emoji: "🌨️", sounds: "L", speak: "Luh" },
  "6": { word: "Shoe", emoji: "👟", sounds: "Sh", speak: "Shuh" },
  "7": { word: "Cow", emoji: "🐄", sounds: "K", speak: "Kuh" },
  "8": { word: "Ivy", emoji: "🌿", sounds: "V", speak: "Vuh" },
  "9": { word: "Bee", emoji: "🐝", sounds: "B", speak: "Buh" },
};

/** 2-digit pegs (00–99) */
export const TWO_DIGIT_PEGS: Record<string, CanonicalPeg> = {
  "00": { word: "Sauce", emoji: "🍝", sounds: "SS", speak: "Sss + Sss" },
  "01": { word: "Seed", emoji: "🌱", sounds: "SD", speak: "Sss + Duh" },
  "02": { word: "Sun", emoji: "☀️", sounds: "SN", speak: "Sss + Nuh" },
  "03": { word: "Sumo", emoji: "🤼", sounds: "SM", speak: "Sss + Muh" },
  "04": { word: "Zero", emoji: "0️⃣", sounds: "ZR", speak: "Zzz + Ruh" },
  "05": { word: "Sail", emoji: "⛵", sounds: "SL", speak: "Sss + Luh" },
  "06": { word: "Sushi", emoji: "🍣", sounds: "SSh", speak: "Sss + Shuh" },
  "07": { word: "Sock", emoji: "🧦", sounds: "SK", speak: "Sss + Kuh" },
  "08": { word: "Sofa", emoji: "🛋️", sounds: "SF", speak: "Sss + Fuh" },
  "09": { word: "Soap", emoji: "🧼", sounds: "SP", speak: "Sss + Puh" },

  "10": { word: "Toes", emoji: "🦶", sounds: "TS", speak: "Tuh + Sss" },
  "11": { word: "Toad", emoji: "🐸", sounds: "TD", speak: "Tuh + Duh" },
  "12": { word: "Tin", emoji: "🥫", sounds: "TN", speak: "Tuh + Nuh" },
  "13": { word: "Dime", emoji: "🪙", sounds: "DM", speak: "Duh + Muh" },
  "14": { word: "Tire", emoji: "🛞", sounds: "TR", speak: "Tuh + Ruh" },
  "15": { word: "Tile", emoji: "🔲", sounds: "TL", speak: "Tuh + Luh" },
  "16": { word: "Dish", emoji: "🍽️", sounds: "DSh", speak: "Duh + Shuh" },
  "17": { word: "Tack", emoji: "📌", sounds: "TK", speak: "Tuh + Kuh" },
  "18": { word: "Dove", emoji: "🕊️", sounds: "DV", speak: "Duh + Vuh" },
  "19": { word: "Tape", emoji: "📼", sounds: "TP", speak: "Tuh + Puh" },

  "20": { word: "Nose", emoji: "👃", sounds: "NS", speak: "Nuh + Sss" },
  "21": { word: "Net", emoji: "🥅", sounds: "NT", speak: "Nuh + Tuh" },
  "22": { word: "Nun", emoji: "🧕", sounds: "NN", speak: "Nuh + Nuh" },
  "23": { word: "Gnome", emoji: "🧙", sounds: "NM", speak: "Nuh + Muh" },
  "24": { word: "Nero", emoji: "🦁", sounds: "NR", speak: "Nuh + Ruh" },
  "25": { word: "Nail", emoji: "🔩", sounds: "NL", speak: "Nuh + Luh" },
  "26": { word: "Nacho", emoji: "🌮", sounds: "NCh", speak: "Nuh + Chuh" },
  "27": { word: "Neck", emoji: "🦒", sounds: "NK", speak: "Nuh + Kuh" },
  "28": { word: "Knife", emoji: "🔪", sounds: "NF", speak: "Nuh + Fuh" },
  "29": { word: "Knob", emoji: "🚪", sounds: "NB", speak: "Nuh + Buh" },

  "30": { word: "Mouse", emoji: "🐭", sounds: "MS", speak: "Muh + Sss" },
  "31": { word: "Mat", emoji: "🧘", sounds: "MT", speak: "Muh + Tuh" },
  "32": { word: "Moon", emoji: "🌙", sounds: "MN", speak: "Muh + Nuh" },
  "33": { word: "Mummy", emoji: "🧻", sounds: "MM", speak: "Muh + Muh" },
  "34": { word: "Mare", emoji: "🐴", sounds: "MR", speak: "Muh + Ruh" },
  "35": { word: "Mail", emoji: "✉️", sounds: "ML", speak: "Muh + Luh" },
  "36": { word: "Match", emoji: "🔥", sounds: "MCh", speak: "Muh + Chuh" },
  "37": { word: "Mug", emoji: "☕", sounds: "MG", speak: "Muh + Guh" },
  "38": { word: "Movie", emoji: "🎬", sounds: "MV", speak: "Muh + Vuh" },
  "39": { word: "Map", emoji: "🗺️", sounds: "MP", speak: "Muh + Puh" },

  "40": { word: "Rose", emoji: "🌹", sounds: "RS", speak: "Ruh + Sss" },
  "41": { word: "Rat", emoji: "🐀", sounds: "RT", speak: "Ruh + Tuh" },
  "42": { word: "Rain", emoji: "🌧️", sounds: "RN", speak: "Ruh + Nuh" },
  "43": { word: "Ram", emoji: "🐏", sounds: "RM", speak: "Ruh + Muh" },
  "44": { word: "Rower", emoji: "🚣", sounds: "RR", speak: "Ruh + Ruh" },
  "45": { word: "Roll", emoji: "🥖", sounds: "RL", speak: "Ruh + Luh" },
  "46": { word: "Roach", emoji: "🪳", sounds: "RCh", speak: "Ruh + Chuh" },
  "47": { word: "Rock", emoji: "🪨", sounds: "RK", speak: "Ruh + Kuh" },
  "48": { word: "Roof", emoji: "🏠", sounds: "RF", speak: "Ruh + Fuh" },
  "49": { word: "Rope", emoji: "🪢", sounds: "RP", speak: "Ruh + Puh" },

  "50": { word: "Lace", emoji: "🎀", sounds: "LS", speak: "Luh + Sss" },
  "51": { word: "Lid", emoji: "🍲", sounds: "LD", speak: "Luh + Duh" },
  "52": { word: "Lion", emoji: "🦁", sounds: "LN", speak: "Luh + Nuh" },
  "53": { word: "Lamb", emoji: "🐑", sounds: "LM", speak: "Luh + Muh" },
  "54": { word: "Lure", emoji: "🎣", sounds: "LR", speak: "Luh + Ruh" },
  "55": { word: "Lily", emoji: "🌸", sounds: "LL", speak: "Luh + Luh" },
  "56": { word: "Leash", emoji: "🐕‍🦺", sounds: "LSh", speak: "Luh + Shuh" },
  "57": { word: "Lock", emoji: "🔒", sounds: "LK", speak: "Luh + Kuh" },
  "58": { word: "Leaf", emoji: "🍃", sounds: "LF", speak: "Luh + Fuh" },
  "59": { word: "Lip", emoji: "👄", sounds: "LP", speak: "Luh + Puh" },

  "60": { word: "Cheese", emoji: "🧀", sounds: "ChS", speak: "Chuh + Sss" },
  "61": { word: "Jet", emoji: "✈️", sounds: "JT", speak: "Juh + Tuh" },
  "62": { word: "Chain", emoji: "⛓️", sounds: "ChN", speak: "Chuh + Nuh" },
  "63": { word: "Jam", emoji: "🍓", sounds: "JM", speak: "Juh + Muh" },
  "64": { word: "Jar", emoji: "🫙", sounds: "JR", speak: "Juh + Ruh" },
  "65": { word: "Jail", emoji: "🔒", sounds: "JL", speak: "Juh + Luh" },
  "66": { word: "Judge", emoji: "👨‍⚖️", sounds: "JJ", speak: "Juh + Juh" },
  "67": { word: "Chick", emoji: "🐤", sounds: "ChK", speak: "Chuh + Kuh" },
  "68": { word: "Chef", emoji: "👨‍🍳", sounds: "ShF", speak: "Shuh + Fuh" },
  "69": { word: "Ship", emoji: "🚢", sounds: "ShP", speak: "Shuh + Puh" },

  "70": { word: "Kiss", emoji: "💋", sounds: "KS", speak: "Kuh + Sss" },
  "71": { word: "Cat", emoji: "🐱", sounds: "KT", speak: "Kuh + Tuh" },
  "72": { word: "Coin", emoji: "🪙", sounds: "KN", speak: "Kuh + Nuh" },
  "73": { word: "Comb", emoji: "💇", sounds: "KM", speak: "Kuh + Muh" },
  "74": { word: "Car", emoji: "🚗", sounds: "KR", speak: "Kuh + Ruh" },
  "75": { word: "Coal", emoji: "⚫", sounds: "KL", speak: "Kuh + Luh" },
  "76": { word: "Cash", emoji: "💵", sounds: "KSh", speak: "Kuh + Shuh" },
  "77": { word: "Cake", emoji: "🎂", sounds: "KK", speak: "Kuh + Kuh" },
  "78": { word: "Cave", emoji: "⛰️", sounds: "KV", speak: "Kuh + Vuh" },
  "79": { word: "Cap", emoji: "🧢", sounds: "KP", speak: "Kuh + Puh" },

  "80": { word: "Vase", emoji: "🏺", sounds: "VS", speak: "Vuh + Sss" },
  "81": { word: "Fat", emoji: "🍔", sounds: "FT", speak: "Fuh + Tuh" },
  "82": { word: "Fan", emoji: "🪭", sounds: "FN", speak: "Fuh + Nuh" },
  "83": { word: "Foam", emoji: "🫧", sounds: "FM", speak: "Fuh + Muh" },
  "84": { word: "Fire", emoji: "🔥", sounds: "FR", speak: "Fuh + Ruh" },
  "85": { word: "File", emoji: "📁", sounds: "FL", speak: "Fuh + Luh" },
  "86": { word: "Fish", emoji: "🐟", sounds: "FSh", speak: "Fuh + Shuh" },
  "87": { word: "Fog", emoji: "🌫️", sounds: "FG", speak: "Fuh + Guh" },
  "88": { word: "Fife", emoji: "🎺", sounds: "FF", speak: "Fuh + Fuh" },
  "89": { word: "Fob", emoji: "⌚", sounds: "FB", speak: "Fuh + Buh" },

  "90": { word: "Bus", emoji: "🚌", sounds: "BS", speak: "Buh + Sss" },
  "91": { word: "Bat", emoji: "🦇", sounds: "BT", speak: "Buh + Tuh" },
  "92": { word: "Bone", emoji: "🦴", sounds: "BN", speak: "Buh + Nuh" },
  "93": { word: "Bum", emoji: "🍑", sounds: "BM", speak: "Buh + Muh" },
  "94": { word: "Bear", emoji: "🐻", sounds: "BR", speak: "Buh + Ruh" },
  "95": { word: "Bell", emoji: "🔔", sounds: "BL", speak: "Buh + Luh" },
  "96": { word: "Bush", emoji: "🌳", sounds: "BSh", speak: "Buh + Shuh" },
  "97": { word: "Book", emoji: "📖", sounds: "BK", speak: "Buh + Kuh" },
  "98": { word: "Puff", emoji: "💨", sounds: "PF", speak: "Puh + Fuh" },
  "99": { word: "Pipe", emoji: "🚰", sounds: "PP", speak: "Puh + Puh" },
};
