import type { Move } from "chess.js";

// Synthesised chess sound effects (Web Audio) from digital-chess-board-design — no audio files needed.
export type SoundName =
  | "move"
  | "capture"
  | "castle"
  | "check"
  | "promote"
  | "illegal"
  | "select"
  | "mate"
  | "draw"
  | "start";

export type SoundProfile = "wood" | "swamp";

interface ToneOpts {
  f: number;
  to?: number;
  type?: OscillatorType;
  dur: number;
  gain: number;
  delay?: number;
  lp?: number;
}
interface NoiseOpts {
  dur: number;
  gain: number;
  type: BiquadFilterType;
  f: number;
  toF?: number;
  q?: number;
  delay?: number;
}

class SoundEngine {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private noiseBuf!: AudioBuffer;
  enabled = true;
  volume = 0.7;
  profile: SoundProfile = "swamp";

  configure(o: { enabled?: boolean; volume?: number; profile?: SoundProfile }) {
    if (o.enabled !== undefined) this.enabled = o.enabled;
    if (o.volume !== undefined) {
      this.volume = o.volume;
      if (this.master) this.master.gain.value = this.volume;
    }
    if (o.profile) this.profile = o.profile;
  }

  private ensure(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.volume;
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 6;
      this.master.connect(comp);
      comp.connect(this.ctx.destination);
      const len = this.ctx.sampleRate * 2;
      this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state === "suspended") void this.ctx.resume();
    return this.ctx;
  }

  private tone(base: number, o: ToneOpts) {
    const ctx = this.ctx!;
    const t = ctx.currentTime + base + (o.delay ?? 0);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = o.type ?? "sine";
    osc.frequency.setValueAtTime(o.f, t);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + o.dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(o.gain, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur);
    let node: AudioNode = osc;
    if (o.lp) {
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = o.lp;
      osc.connect(lp);
      node = lp;
    }
    node.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + o.dur + 0.05);
  }

  private noise(base: number, o: NoiseOpts) {
    const ctx = this.ctx!;
    const t = ctx.currentTime + base + (o.delay ?? 0);
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const filt = ctx.createBiquadFilter();
    filt.type = o.type;
    filt.frequency.setValueAtTime(o.f, t);
    if (o.toF) filt.frequency.exponentialRampToValueAtTime(o.toF, t + o.dur);
    filt.Q.value = o.q ?? 0.7;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(o.gain, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur);
    src.connect(filt);
    filt.connect(g);
    g.connect(this.master);
    src.start(t, Math.random() * 1.5);
    src.stop(t + o.dur + 0.05);
  }

  play(name: SoundName, opts: { delay?: number; big?: boolean } = {}) {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const d = opts.delay ?? 0;
    const swamp = this.profile === "swamp";
    const T = (o: ToneOpts) => this.tone(d, o);
    const N = (o: NoiseOpts) => this.noise(d, o);

    switch (name) {
      case "move": {
        if (swamp) {
          T({ f: 200, to: 520, dur: 0.11, gain: 0.5 });
          T({ f: 90, to: 60, dur: 0.12, gain: 0.5 });
          N({ type: "bandpass", f: 700, q: 5, dur: 0.06, gain: 0.35 });
        } else {
          T({ f: 175, to: 78, dur: 0.12, gain: 0.8 });
          T({ f: 430, to: 300, type: "triangle", dur: 0.05, gain: 0.14 });
          N({ type: "bandpass", f: 950, q: 1.4, dur: 0.055, gain: 0.9 });
          N({ type: "highpass", f: 3800, dur: 0.012, gain: 0.28 });
        }
        break;
      }
      case "capture": {
        const big = opts.big;
        if (swamp) {
          T({ f: 120, to: 40, type: "sawtooth", dur: 0.32, gain: 0.35, lp: 450 });
          T({ f: 340, to: 70, dur: 0.22, gain: 0.6 });
          N({ type: "lowpass", f: 1800, toF: 160, dur: 0.28, gain: 1.0, q: 2 });
          N({ type: "bandpass", f: 500, q: 7, dur: 0.16, gain: 0.5, delay: 0.05 });
          N({ type: "bandpass", f: 900, q: 8, dur: 0.1, gain: 0.35, delay: 0.14 });
          if (big) T({ f: 70, to: 30, dur: 0.5, gain: 0.8, delay: 0.02 });
        } else {
          T({ f: 125, to: 48, dur: 0.24, gain: 1.0 });
          N({ type: "lowpass", f: 2000, dur: 0.15, gain: 0.9 });
          N({ type: "bandpass", f: 1500, q: 1, dur: 0.07, gain: 1.0 });
          N({ type: "highpass", f: 4200, dur: 0.025, gain: 0.55 });
          for (let i = 0; i < 3; i++) {
            const dl = 0.08 + i * 0.065 + Math.random() * 0.02;
            N({ type: "bandpass", f: 1700 + Math.random() * 1400, q: 3, dur: 0.035, gain: 0.4 - i * 0.1, delay: dl });
            T({ f: 560 + Math.random() * 300, to: 380, type: "triangle", dur: 0.035, gain: 0.1, delay: dl });
          }
          if (big) T({ f: 80, to: 38, dur: 0.4, gain: 0.85, delay: 0.015 });
        }
        break;
      }
      case "castle": {
        this.play("move", { delay: d });
        this.play("move", { delay: d + 0.16 });
        break;
      }
      case "check": {
        const type: OscillatorType = swamp ? "sawtooth" : "triangle";
        T({ f: swamp ? 330 : 784, type, dur: 0.14, gain: 0.22, lp: swamp ? 900 : undefined });
        T({ f: swamp ? 392 : 1046, type, dur: 0.2, gain: 0.22, delay: 0.13, lp: swamp ? 900 : undefined });
        break;
      }
      case "promote": {
        [523, 659, 784, 1046, 1318].forEach((f, i) =>
          T({ f, type: swamp ? "triangle" : "sine", dur: 0.32, gain: 0.22, delay: i * 0.07 }),
        );
        N({ type: "highpass", f: 6500, dur: 0.5, gain: 0.12, delay: 0.1 });
        break;
      }
      case "illegal": {
        T({ f: 150, to: 105, type: "square", dur: 0.12, gain: 0.2, lp: 650 });
        T({ f: 135, to: 95, type: "square", dur: 0.16, gain: 0.2, lp: 600, delay: 0.13 });
        N({ type: "lowpass", f: 320, dur: 0.1, gain: 0.5 });
        break;
      }
      case "select": {
        N({ type: "highpass", f: 2600, dur: 0.012, gain: 0.22 });
        T({ f: swamp ? 520 : 900, to: swamp ? 700 : 760, dur: 0.035, gain: 0.07 });
        break;
      }
      case "mate": {
        [392, 330, 262, 196].forEach((f, i) =>
          T({ f, type: "triangle", dur: 0.4, gain: 0.26, delay: i * 0.17, lp: 1500 }),
        );
        T({ f: 58, to: 36, dur: 1.0, gain: 0.9, delay: 0.1 });
        N({ type: "lowpass", f: 600, toF: 80, dur: 0.8, gain: 0.5, delay: 0.1 });
        break;
      }
      case "draw": {
        [440, 392, 330].forEach((f, i) => T({ f, dur: 0.4, gain: 0.22, delay: i * 0.18 }));
        break;
      }
      case "start": {
        this.play("move", { delay: d });
        this.play("move", { delay: d + 0.12 });
        T({ f: 392, type: "triangle", dur: 0.25, gain: 0.12, delay: 0.2 });
        break;
      }
    }
  }
}

export const sound = new SoundEngine();

export function playMoveSound(move?: Pick<Move, "san" | "captured" | "flags" | "promotion"> | null) {
  try {
    if (!move) {
      sound.play("move");
      return;
    }
    const isCastle = Boolean(move.flags && (move.flags.includes("k") || move.flags.includes("q")));
    const isCapture = Boolean(move.captured);
    const isPromo = Boolean(move.promotion);
    const isMate = Boolean(move.san?.includes("#"));
    const isCheck = !isMate && Boolean(move.san?.includes("+"));
    const big = move.captured === "q" || move.captured === "r";

    if (isCastle) sound.play("castle");
    else if (isCapture) sound.play("capture", { big });
    else sound.play("move");

    if (isPromo) sound.play("promote", { delay: 0.12 });
    if (isMate) sound.play("mate", { delay: 0.14 });
    else if (isCheck) sound.play("check", { delay: 0.14 });
  } catch {
    /* audio unavailable */
  }
}

export function playWrongSound() {
  try {
    sound.play("illegal");
  } catch {
    /* audio unavailable */
  }
}

export function playSelectSound() {
  try {
    sound.play("select");
  } catch {
    /* audio unavailable */
  }
}
