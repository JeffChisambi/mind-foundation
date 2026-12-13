/**
 * Natural-voice speech helper for Chess Openings & Line Trainer.
 * Picks the highest-quality natural English voice available in the browser
 * and converts chess SAN notation (e.g. "Nf3+", "O-O") into natural spoken English.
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

export function pickNaturalVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const english = voices.filter((v) => v.lang.toLowerCase().startsWith("en"));
  const pool = english.length ? english : voices;

  const score = (v: SpeechSynthesisVoice): number => {
    const name = v.name.toLowerCase();
    let s = 0;
    if (name.includes("natural") || name.includes("neural")) s += 50;
    if (name.includes("online")) s += 30;
    if (name.includes("google")) s += 25;
    if (name.includes("aria") || name.includes("jenny") || name.includes("guy") || name.includes("samantha") || name.includes("daniel") || name.includes("serena") || name.includes("libby")) s += 20;
    if (v.lang.toLowerCase() === "en-us" || v.lang.toLowerCase() === "en-gb") s += 10;
    if (!v.localService) s += 5;
    return s;
  };

  return [...pool].sort((a, b) => score(b) - score(a))[0] ?? null;
}

export function stopSpeaking() {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

export function speakText(
  text: string,
  options?: {
    rate?: number;
    onEnd?: () => void;
    onError?: () => void;
  },
) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    options?.onError?.();
    return;
  }

  window.speechSynthesis.cancel();
  const cleaned = cleanForSpeech(text);
  if (!cleaned) {
    options?.onEnd?.();
    return;
  }

  const utter = new SpeechSynthesisUtterance(cleaned);
  const voice = pickNaturalVoice();
  if (voice) utter.voice = voice;
  utter.rate = options?.rate ?? 0.96;
  utter.pitch = 1.0;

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

  window.speechSynthesis.speak(utter);
}
