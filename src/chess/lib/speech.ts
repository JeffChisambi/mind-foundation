/**
 * Natural-voice speech helper for Chess Openings & Line Trainer.
 *
 * Supports two layers:
 *  1. Pre-generated natural voiceover audio files (preferred, when available).
 *  2. Browser speechSynthesis fallback, tuned to pick a natural female voice.
 *
 * The "generate natural voices" content lives under /audio/chess/voice/.
 */

const PIECE_WORDS: Record<string, string> = {
  K: "King",
  Q: "Queen",
  R: "Rook",
  B: "Bishop",
  N: "Knight",
};

/** Convert chess SAN like "Nxf3+" or "O-O-O" into natural spoken text. */
export function sanToSpeech(san: string): string {
  const clean = san.trim();
  if (clean.startsWith("O-O-O")) {
    const suffix = clean.includes("#") ? ", checkmate" : clean.includes("+") ? ", check" : "";
    return `Castles queenside${suffix}`;
  }
  if (clean.startsWith("O-O")) {
    const suffix = clean.includes("#") ? ", checkmate" : clean.includes("+") ? ", check" : "";
    return `Castles kingside${suffix}`;
  }

  let s = clean;
  let suffix = "";
  if (s.endsWith("#")) {
    suffix = ", checkmate";
    s = s.slice(0, -1);
  } else if (s.endsWith("+")) {
    suffix = ", check";
    s = s.slice(0, -1);
  }

  let promo = "";
  const promoIdx = s.indexOf("=");
  if (promoIdx !== -1) {
    const p = s[promoIdx + 1];
    promo = `, promotes to ${PIECE_WORDS[p] ?? p}`;
    s = s.slice(0, promoIdx);
  }

  const takes = s.includes("x");
  s = s.replace("x", "");

  const first = s[0];
  if (PIECE_WORDS[first]) {
    const rest = s.slice(1);
    const dest = rest.slice(-2);
    const disambig = rest.slice(0, -2);
    const disambigSpoken = disambig ? ` from ${disambig}` : "";
    const verb = takes ? "takes" : "to";
    return `${PIECE_WORDS[first]}${disambigSpoken} ${verb} ${dest[0]} ${dest[1]}${promo}${suffix}`;
  }

  // Pawn move
  if (takes && s.length >= 3) {
    return `${s[0]} takes ${s[1]} ${s[2]}${promo}${suffix}`;
  }
  if (s.length === 2) {
    return `${s[0]} ${s[1]}${promo}${suffix}`;
  }
  return `${clean}${promo}${suffix}`;
}

/** Strip emojis so screen/speech synthesis doesn't read "sparkle" or "triangular flag". */
export function cleanForSpeech(text: string): string {
  return text
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, " ")
    .replace(/\s*→\s*/g, " to ")
    .replace(/\s*–\s*/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

// ---------- audio file playback ----------

let currentAudio: HTMLAudioElement | null = null;
let currentAudioResolve: (() => void) | null = null;

function stopAudioEl() {
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch {
      /* ignore */
    }
    currentAudio = null;
  }
  if (currentAudioResolve) {
    const r = currentAudioResolve;
    currentAudioResolve = null;
    r();
  }
}

/** Play a pre-generated audio file. Resolves on end, rejects on error/missing. */
export function playAudioFile(src: string): Promise<void> {
  stopSpeaking();
  return new Promise((resolve, reject) => {
    const audio = new Audio(src);
    currentAudio = audio;
    const finish = (ok: boolean) => {
      if (currentAudio === audio) currentAudio = null;
      if (currentAudioResolve === finishResolve) currentAudioResolve = null;
      if (ok) resolve();
      else reject(new Error("audio load failed"));
    };
    const finishResolve = () => {
      if (currentAudio === audio) currentAudio = null;
      currentAudioResolve = null;
      resolve();
    };
    // When stopped externally, stopAudioEl() will call currentAudioResolve.
    currentAudioResolve = finishResolve;
    audio.onended = () => finish(true);
    audio.onerror = () => {
      if (currentAudio === audio) currentAudio = null;
      if (currentAudioResolve === finishResolve) currentAudioResolve = null;
      reject(new Error("audio load failed"));
    };
    audio.play().catch((e) => {
      if (currentAudio === audio) currentAudio = null;
      if (currentAudioResolve === finishResolve) currentAudioResolve = null;
      reject(e);
    });
  });
}

// ---------- browser TTS fallback ----------

let voicesCache: SpeechSynthesisVoice[] = [];
let voicesPrimed = false;

function refreshVoices() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const v = window.speechSynthesis.getVoices();
  if (v.length) voicesCache = v;
}

function primeVoices() {
  if (voicesPrimed || typeof window === "undefined" || !("speechSynthesis" in window)) return;
  voicesPrimed = true;
  refreshVoices();
  window.speechSynthesis.addEventListener("voiceschanged", refreshVoices);
}

const FEMALE_NAME_HINTS = [
  "aria",
  "jenny",
  "samantha",
  "serena",
  "libby",
  "zira",
  "sara",
  "ava",
  "emma",
  "amy",
  "joanna",
  "salli",
  "kimberly",
  "ivy",
  "kendra",
  "olivia",
  "victoria",
  "karen",
  "moira",
  "tessa",
  "fiona",
  "natasha",
  "sonia",
  "veena",
  "google uk english female",
  "google us english",
  "female",
  "woman",
];

const MALE_NAME_HINTS = ["guy", "daniel", "david", "mark", "james", "george", "ryan", "christopher", "eric", "roger", "brian", "alex", "male", "man"];

function isFemaleVoice(v: SpeechSynthesisVoice): boolean {
  const name = v.name.toLowerCase();
  if (FEMALE_NAME_HINTS.some((h) => name.includes(h))) return true;
  if (MALE_NAME_HINTS.some((h) => name.includes(h))) return false;
  // Unknown: prefer non-male as a mild heuristic (many defaults are female)
  return false;
}

export function pickNaturalVoice(): SpeechSynthesisVoice | null {
  primeVoices();
  refreshVoices();
  const voices = voicesCache.length
    ? voicesCache
    : typeof window !== "undefined" && "speechSynthesis" in window
      ? window.speechSynthesis.getVoices()
      : [];
  if (!voices.length) return null;

  const english = voices.filter((v) => v.lang.toLowerCase().startsWith("en"));
  const pool = english.length ? english : voices;

  const score = (v: SpeechSynthesisVoice): number => {
    const name = v.name.toLowerCase();
    let s = 0;
    // Natural / neural voices sound much better than legacy system ones.
    if (name.includes("natural") || name.includes("neural")) s += 60;
    if (name.includes("online")) s += 30;
    if (name.includes("google")) s += 25;
    // Prefer a female, charismatic-sounding narrator when available.
    if (isFemaleVoice(v)) s += 20;
    // Quality hints
    if (name.includes("aria") || name.includes("jenny") || name.includes("samantha") || name.includes("libby") || name.includes("serena") || name.includes("ava")) s += 15;
    if (v.lang.toLowerCase() === "en-us" || v.lang.toLowerCase() === "en-gb") s += 10;
    if (!v.localService) s += 5;
    return s;
  };

  return [...pool].sort((a, b) => score(b) - score(a))[0] ?? null;
}

export function stopSpeaking() {
  stopAudioEl();
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

let speechUnlocked = false;
/** Call from a user-gesture handler to unlock browser speech synthesis. */
export function unlockSpeech() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.resume();
  } catch { /* ignore */ }
  if (speechUnlocked) return;
  speechUnlocked = true;
  try {
    const u = new SpeechSynthesisUtterance(" ");
    u.volume = 0;
    u.rate = 1;
    u.pitch = 1;
    u.onend = () => { /* noop */ };
    u.onerror = () => { /* noop */ };
    window.speechSynthesis.speak(u);
  } catch {
    /* ignore */
  }
}

export function speakText(
  text: string,
  options?: {
    rate?: number;
    pitch?: number;
    onEnd?: () => void;
    onError?: () => void;
  },
) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    options?.onError?.();
    return;
  }

  stopSpeaking();
  primeVoices();
  const cleaned = cleanForSpeech(text);
  if (!cleaned) {
    options?.onEnd?.();
    return;
  }

  const utter = new SpeechSynthesisUtterance(cleaned);
  const voice = pickNaturalVoice();
  if (voice) utter.voice = voice;
  // Slightly warm/charismatic delivery.
  utter.rate = options?.rate ?? 0.95;
  utter.pitch = options?.pitch ?? 1.02;

  let settled = false;
  utter.onend = () => {
    if (settled) return;
    settled = true;
    options?.onEnd?.();
  };
  utter.onerror = () => {
    if (settled) return;
    settled = true;
    options?.onError?.();
  };

  try { window.speechSynthesis.resume(); } catch { /* ignore */ }
  window.speechSynthesis.speak(utter);
}

/**
 * Play a pre-generated natural voiceover file if present; otherwise fall back
 * to browser TTS. `audioSrc` is a public path like /audio/chess/voice/op-0.mp3.
 */
export function speakAudioOrText(
  text: string,
  options?: {
    audioSrc?: string;
    rate?: number;
    pitch?: number;
    onEnd?: () => void;
    onError?: () => void;
  },
) {
  const { audioSrc, ...rest } = options ?? {};
  if (audioSrc) {
    playAudioFile(audioSrc)
      .then(() => {
        options?.onEnd?.();
      })
      .catch(() => {
        // Missing or unplayable file -> fall back to browser TTS.
        speakText(text, rest);
      });
    return;
  }
  speakText(text, rest);
}

/** Public path for a pre-generated opening/gambit overview narration (all cards). */
export function openingVoiceSrc(kind: "op" | "ga", idx: number): string {
  return `/audio/chess/voice/${kind}-${idx}.mp3`;
}

/** Public path for a pre-generated single-card narration. */
export function openingCardVoiceSrc(kind: "op" | "ga", idx: number, cardId: string): string {
  return `/audio/chess/voice/${kind}-${idx}-${cardId}.mp3`;
}
