/**
 * Thin wrapper around the Stockfish 19 lite (single-threaded WASM) web worker.
 * The worker files live in public/engine/ (stockfish-19-lite-single.js + .wasm).
 */

export type EngineScore = { cp: number } | { mate: number };

export type EngineResult = {
  bestMove: string; // UCI like "e2e4" or "e7e8q"
  ponder?: string;
  score: EngineScore | null;
};

type Pending = {
  fen: string;
  movetime: number;
  depth?: number;
  resolve: (r: EngineResult) => void;
  reject: (e: Error) => void;
};

export class StockfishEngine {
  private worker: Worker | null = null;
  private ready = false;
  private queue: Pending[] = [];
  private current: Pending | null = null;
  private lastScore: EngineScore | null = null;
  private listeners: Array<(line: string) => void> = [];
  private initPromise: Promise<void> | null = null;
  private dead = false;
  private currentTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(private workerUrl = "/engine/stockfish-19-lite-single.js") {}

  async init(): Promise<void> {
    if (this.ready) return;
    if (this.initPromise) return this.initPromise;
    this.initPromise = new Promise<void>((resolve, reject) => {
      try {
        const w = new Worker(this.workerUrl);
        this.worker = w;
        let resolved = false;
        const timer = setTimeout(() => {
          if (resolved) return;
          resolved = true;
          this.dead = true;
          try { w.terminate(); } catch { /* ignore */ }
          this.worker = null;
          reject(new Error("Stockfish init timeout"));
        }, 15000);
        const onReady = () => {
          if (resolved) return;
          resolved = true;
          clearTimeout(timer);
          this.ready = true;
          resolve();
        };
        w.onmessage = (ev: MessageEvent) => {
          const line = typeof ev.data === "string" ? ev.data : String(ev.data);
          this.handleLine(line, onReady);
        };
        w.onerror = (err) => {
          if (!resolved) {
            resolved = true;
            clearTimeout(timer);
            this.dead = true;
            reject(new Error("Stockfish worker failed to load"));
          } else {
            this.dead = true;
          }
          if (this.current) {
            this.current.reject(new Error("Stockfish worker error"));
            this.current = null;
          }
          console.error("Stockfish worker error", err);
        };
        w.postMessage("uci");
      } catch (e) {
        this.dead = true;
        reject(e instanceof Error ? e : new Error(String(e)));
      }
    });
    return this.initPromise;
  }

  private handleLine(line: string, onReady: () => void) {
    for (const fn of this.listeners) fn(line);

    if (line === "uciok") {
      this.worker?.postMessage("isready");
      return;
    }
    if (line === "readyok") {
      this.worker?.postMessage("ucinewgame");
      onReady();
      this.pump();
      return;
    }

    if (line.startsWith("info ") && this.current) {
      const score = parseScore(line);
      if (score) this.lastScore = score;
    }

    if (line.startsWith("bestmove ") && this.current) {
      if (this.currentTimer) { clearTimeout(this.currentTimer); this.currentTimer = null; }
      const parts = line.split(/\s+/);
      const bestMove = parts[1] ?? "(none)";
      const ponderIdx = parts.indexOf("ponder");
      const ponder = ponderIdx >= 0 ? parts[ponderIdx + 1] : undefined;
      const result: EngineResult = {
        bestMove,
        ponder,
        score: this.lastScore,
      };
      const pending = this.current;
      this.current = null;
      this.lastScore = null;
      pending.resolve(result);
      this.pump();
    }
  }

  private pump() {
    if (!this.ready || this.current || this.queue.length === 0) return;
    const next = this.queue.shift()!;
    this.current = next;
    this.lastScore = null;
    this.worker?.postMessage(`position fen ${next.fen}`);
    if (next.depth) {
      this.worker?.postMessage(`go depth ${next.depth}`);
    } else {
      this.worker?.postMessage(`go movetime ${next.movetime}`);
    }
    // Safety timeout: if no bestmove arrives, fail this request.
    const ms = next.depth ? 15000 : Math.max(3000, next.movetime + 5000);
    this.currentTimer = setTimeout(() => {
      if (this.current === next) {
        this.current = null;
        this.lastScore = null;
        this.currentTimer = null;
        try { this.worker?.postMessage("stop"); } catch { /* ignore */ }
        next.reject(new Error("Stockfish analyze timeout"));
        this.pump();
      }
    }, ms);
  }

  async analyze(fen: string, opts?: { movetime?: number; depth?: number }): Promise<EngineResult> {
    await this.init();
    if (this.dead || !this.worker) throw new Error("Engine not available");
    return new Promise<EngineResult>((resolve, reject) => {
      this.queue.push({
        fen,
        movetime: opts?.movetime ?? 700,
        depth: opts?.depth,
        resolve,
        reject,
      });
      this.pump();
    });
  }

  /** Cancel any queued (not current) work. */
  clearQueue() {
    for (const p of this.queue) p.reject(new Error("cancelled"));
    this.queue = [];
  }

  stop() {
    if (this.worker) {
      try {
        this.worker.postMessage("stop");
      } catch {
        /* ignore */
      }
    }
  }

  destroy() {
    this.clearQueue();
    if (this.currentTimer) { clearTimeout(this.currentTimer); this.currentTimer = null; }
    if (this.current) {
      this.current.reject(new Error("destroyed"));
      this.current = null;
    }
    if (this.worker) {
      try {
        this.worker.terminate();
      } catch {
        /* ignore */
      }
      this.worker = null;
    }
    this.ready = false;
    this.dead = true;
  }
}

function parseScore(line: string): EngineScore | null {
  // e.g. "info depth 12 ... score cp 34 ..." or "score mate 3"
  const mate = line.match(/\bscore mate (-?\d+)/);
  if (mate) return { mate: parseInt(mate[1], 10) };
  const cp = line.match(/\bscore cp (-?\d+)/);
  if (cp) return { cp: parseInt(cp[1], 10) };
  return null;
}

/** Convert a UCI move like "e2e4" or "e7e8q" to {from,to,promotion}. */
export function parseUci(uci: string): { from: string; to: string; promotion?: string } | null {
  const m = uci.match(/^([a-h][1-8])([a-h][1-8])([qrbn])?$/);
  if (!m) return null;
  return { from: m[1], to: m[2], promotion: m[3] };
}

/** Score in centipawns from White's perspective. Mate scores become large cp. */
export function scoreToCp(score: EngineScore | null, turn: "w" | "b"): number | null {
  if (!score) return null;
  let cp: number;
  if ("mate" in score) {
    // Positive mate = side to move mates. Convert to big cp.
    const sign = score.mate >= 0 ? 1 : -1;
    cp = sign * (100000 - Math.abs(score.mate) * 100);
  } else {
    cp = score.cp;
  }
  // UCI score is from the side-to-move's perspective.
  return turn === "w" ? cp : -cp;
}
