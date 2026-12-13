/**
 * The phonetic key: which consonant sounds belong to which digit.
 * Vowels (a e i o u) and the letters w, h and y are FREE — they carry no value,
 * which is why 1–9 all start with a silent "H" (Hat, Hen, Ham, Hair…).
 */
export const PHONETIC_KEY: Array<{
  digit: number;
  letters: string;
  speak: string;
  examples: string;
}> = [
  { digit: 0, letters: "S · Z", speak: "sss / zzz", examples: "NoSe · BuS · RoSeS" },
  { digit: 1, letters: "T · D", speak: "tuh / duh", examples: "HaT · DoT · TiRe" },
  { digit: 2, letters: "N", speak: "nuh", examples: "HeN · NeT · MooN" },
  { digit: 3, letters: "M", speak: "muh", examples: "HaM · MuG · MoP" },
  { digit: 4, letters: "R", speak: "ruh", examples: "HaiR · TiRe · RoCk" },
  { digit: 5, letters: "L", speak: "luh", examples: "HaiL · LiLy · LighT" },
  { digit: 6, letters: "Sh · J · Ch", speak: "shuh / juh / chuh", examples: "HaSH · DiSH · JuDGe" },
  { digit: 7, letters: "K · G · Q", speak: "kuh / guh / quh", examples: "HooK · MuG · CaSe" },
  { digit: 8, letters: "F · V", speak: "fuh / vuh", examples: "IVY · DoVe · FiRe" },
  { digit: 9, letters: "P · B", speak: "puh / buh", examples: "HooP · ToP · PiPe" },
];

export const PHONETIC_NOTES: Array<{ title: string; body: string }> = [
  {
    title: "Silent H for 1–9",
    body: 'Numbers 1–9 use the letter "H" because it is a silent consonant. It lets you start a one-sound number with a real word: Hat, Hen, Ham, Hair, Hail, Hash, Hook, Ivy, Hoop.',
  },
  {
    title: "Voiced = unvoiced",
    body: "P and B are made with the exact same mouth movement — so are T/D, K/G, Sh/J/Ch and F/V. Put your fingers on your throat: P is a puff of air, B is a buzz. Same shape, so they share a number.",
  },
  {
    title: "Vowels are free",
    body: "A, E, I, O, U (plus W, H, Y) have no value at all. That freedom is what lets you build a picture word for every pair of sounds: 25 could be NaiL, NaiLs, NaiLed, uNLoaD…",
  },
  {
    title: "Do the work once",
    body: "The first time you meet a number you translate it. The second time the picture is already filed. Turn every exit sign, price tag and phone number you see today into a picture.",
  },
];
