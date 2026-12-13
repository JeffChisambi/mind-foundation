import { useMemo, useState } from "react";
import { Chess, type Color, type Move, type PieceSymbol, type Square } from "chess.js";
import Board, { type Hl } from "../components/Board";
import { Btn, Card, H, Tag } from "../components/ui";
import { PIECES, PIECE_KEYS, START_FEN } from "../data/core";
import { getPieceUrl } from "../data/pieceAssets";
import { useChessTheme } from "../lib/theme";
import { MonsterPiece } from "../components/SwampPieces";
import { fenToMap, mapToFen, moveEffect } from "../lib/util";
import { playMoveSound, playWrongSound } from "../lib/sound";

export default function SandboxPage() {
  const { pieceTheme } = useChessTheme();
  const [mode, setMode] = useState<"play" | "setup">("play");
  const [game, setGame] = useState(() => new Chess());
  const [fen, setFen] = useState(START_FEN);
  const [history, setHistory] = useState<Move[]>([]);
  const [sel, setSel] = useState<string | null>(null);
  const [flip, setFlip] = useState(false);
  const [labels, setLabels] = useState<"coords" | "both" | "word" | "none">("coords");
  const [promo, setPromo] = useState<{ from: Square; to: Square } | null>(null);

  // Free setup state
  const [setupMap, setSetupMap] = useState<Record<string, string>>(() => fenToMap(START_FEN));
  const [brush, setBrush] = useState<string>("wq");
  const [setupTurn, setSetupTurn] = useState<"w" | "b">("w");
  const [msg, setMsg] = useState("");

  const pieces = useMemo(() => (mode === "play" ? fenToMap(fen) : setupMap), [mode, fen, setupMap]);

  const hl: Record<string, Hl> = {};
  if (mode === "play") {
    if (history.length > 0) {
      const last = history[history.length - 1];
      hl[last.from] = "last";
      hl[last.to] = "last";
    }
    if (sel) {
      hl[sel] = "sel";
      for (const m of game.moves({ square: sel as Square, verbose: true })) {
        hl[m.to] = "move";
      }
    }
  }

  const commitPlayMove = (from: Square, to: Square, promotion?: PieceSymbol) => {
    try {
      const mv = game.move({ from, to, promotion });
      playMoveSound(mv);
      setFen(game.fen());
      setHistory(game.history({ verbose: true }));
      setSel(null);
      setPromo(null);
      setMsg("");
    } catch {
      playWrongSound();
      setSel(null);
    }
  };

  const handleSquareClick = (sq: string) => {
    if (mode === "setup") {
      setSetupMap((prev) => {
        const next = { ...prev };
        if (next[sq] === brush) delete next[sq];
        else next[sq] = brush;
        return next;
      });
      return;
    }

    if (game.isGameOver()) return;

    if (sel && sel !== sq) {
      const legal = game.moves({ square: sel as Square, verbose: true }).filter((m) => m.to === sq);
      if (legal.length > 0) {
        if (legal.some((m) => m.promotion)) {
          setPromo({ from: sel as Square, to: sq as Square });
          return;
        }
        commitPlayMove(sel as Square, sq as Square);
        return;
      }
    }

    const p = pieces[sq];
    if (p && p[0] === game.turn()) {
      setSel(sel === sq ? null : sq);
    } else {
      if (sel) playWrongSound();
      setSel(null);
    }
  };

  const undo = () => {
    const undone = game.undo();
    if (!undone) return;
    setFen(game.fen());
    setHistory(game.history({ verbose: true }));
    setSel(null);
    setPromo(null);
  };

  const resetGame = () => {
    const fresh = new Chess();
    setGame(fresh);
    setFen(fresh.fen());
    setHistory([]);
    setSel(null);
    setPromo(null);
    setMsg("");
  };

  const playFromSetup = () => {
    const customFen = mapToFen(setupMap, setupTurn);
    try {
      const g = new Chess(customFen);
      setGame(g);
      setFen(g.fen());
      setHistory([]);
      setSel(null);
      setMode("play");
      setMsg("");
    } catch {
      setMsg("Invalid position: make sure both sides have exactly one king.");
      playWrongSound();
    }
  };

  const lastMove = history.length > 0 ? history[history.length - 1] : null;
  const checkSquare = useMemo(() => {
    if (mode !== "play" || !game.inCheck()) return null;
    const turn = game.turn();
    for (const row of game.board()) {
      for (const p of row) {
        if (p && p.type === "k" && p.color === turn) return p.square;
      }
    }
    return null;
  }, [mode, game, fen]);

  const isMate = mode === "play" && game.isCheckmate();

  const captured = useMemo(() => {
    const cap: Record<"w" | "b", PieceSymbol[]> = { w: [], b: [] };
    const order: PieceSymbol[] = ["q", "r", "b", "n", "p"];
    const vals: Record<PieceSymbol, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
    for (const m of history) {
      if (m.captured) cap[m.color === "w" ? "b" : "w"].push(m.captured);
    }
    cap.w.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    cap.b.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    const wScore = cap.b.reduce((s, p) => s + vals[p], 0);
    const bScore = cap.w.reduce((s, p) => s + vals[p], 0);
    return { cap, lead: wScore - bScore };
  }, [history]);

  const statusText = isMate
    ? `Checkmate — ${game.turn() === "w" ? "Black" : "White"} wins!`
    : game.isStalemate()
      ? "Draw by stalemate"
      : game.isDraw()
        ? "Draw"
        : `${game.turn() === "w" ? "White" : "Black"} to move${game.inCheck() ? " — Check!" : ""}`;

  return (
    <div className="space-y-4">
      <H sub="Play freely, test openings and tactics, or set up any custom position to experiment on the board.">
        Sandbox Board
      </H>

      <div className="flex flex-wrap gap-2">
        <Btn
          active={mode === "play"}
          onClick={() => {
            setMode("play");
            setMsg("");
          }}
        >
          ♟ Play &amp; Experiment
        </Btn>
        <Btn
          active={mode === "setup"}
          onClick={() => {
            setSetupMap(fenToMap(fen));
            setMode("setup");
            setSel(null);
            setMsg("");
          }}
        >
          🧩 Free Board Setup
        </Btn>
        <Btn onClick={() => setFlip((f) => !f)}>🔄 Flip</Btn>
        <select
          aria-label="Board labels"
          value={labels}
          onChange={(e) => setLabels(e.target.value as typeof labels)}
          className="chess-btn rounded-xl px-3 py-2 text-sm font-semibold"
        >
          <option value="coords">Coordinates (a1–h8)</option>
          <option value="word">64-Square Words</option>
          <option value="both">Words + Codes</option>
          <option value="none">Clean Board</option>
        </select>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,520px)_1fr] gap-5 items-start">
        <div>
          <Board
            pieces={pieces}
            onSquare={handleSquareClick}
            highlights={hl}
            checkSquare={checkSquare}
            isMate={isMate}
            flip={flip}
            labels={labels}
            maxWidth={520}
          />
          {mode === "play" && (captured.cap.w.length > 0 || captured.cap.b.length > 0) && (
            <div className="mt-2.5 flex items-center justify-between gap-3 rounded-xl bg-black/25 px-3 py-2 text-xs">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-bold text-[var(--chess-ink-dim)]">White took:</span>
                {captured.cap.b.map((pt, idx) => (
                  <span key={idx} className="text-base leading-none">
                    {PIECES["b" + pt].glyph}
                  </span>
                ))}
                {captured.lead > 0 && <span className="font-mono font-bold text-[var(--chess-accent)]">+{captured.lead}</span>}
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-bold text-[var(--chess-ink-dim)]">Black took:</span>
                {captured.cap.w.map((pt, idx) => (
                  <span key={idx} className="text-base leading-none">
                    {PIECES["w" + pt].glyph}
                  </span>
                ))}
                {captured.lead < 0 && <span className="font-mono font-bold text-[var(--chess-accent)]">+{-captured.lead}</span>}
              </div>
            </div>
          )}
          {promo && (
            <Card className="mt-3">
              <div className="text-sm font-bold mb-2">Choose promotion piece:</div>
              <div className="flex gap-2">
                {(["q", "r", "b", "n"] as PieceSymbol[]).map((pt) => (
                  <Btn key={pt} kind="primary" onClick={() => commitPlayMove(promo.from, promo.to, pt)}>
                    {pt.toUpperCase()}
                  </Btn>
                ))}
              </div>
            </Card>
          )}
        </div>

        <div className="space-y-4">
          {mode === "play" ? (
            <>
              <Card>
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="font-bold text-lg text-[var(--chess-accent)]">{statusText}</div>
                  <Tag color={game.turn() === "w" ? "slate" : "green"}>
                    Move {Math.floor(history.length / 2) + 1}
                  </Tag>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  <Btn onClick={undo} disabled={history.length === 0}>
                    ↩ Undo
                  </Btn>
                  <Btn kind="primary" onClick={resetGame}>
                    ↺ Reset board
                  </Btn>
                </div>
                {lastMove && (
                  <div className="mt-3 rounded-xl bg-black/20 p-3 text-sm">
                    <span className="font-bold text-[var(--chess-accent)]">{lastMove.san}:</span>{" "}
                    {moveEffect(lastMove)}
                  </div>
                )}
              </Card>

              <Card>
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--chess-ink-dim)] mb-2">
                  Move list ({history.length} plies)
                </div>
                <div className="max-h-56 overflow-y-auto font-mono text-sm leading-7">
                  {history.length === 0 ? (
                    <span className="text-[var(--chess-ink-dim)]">Tap any piece to start moving.</span>
                  ) : (
                    history.map((m, i) => (
                      <span key={i} className="mr-1.5 inline-block">
                        {i % 2 === 0 && (
                          <span className="text-[var(--chess-ink-dim)] mr-1">{i / 2 + 1}.</span>
                        )}
                        <span className={i === history.length - 1 ? "rounded bg-white/20 px-1 font-bold" : ""}>
                          {m.san}
                        </span>
                      </span>
                    ))
                  )}
                </div>
              </Card>
            </>
          ) : (
            <Card>
              <div className="font-bold text-lg text-[var(--chess-accent)] mb-1">Free Position Editor</div>
              <p className="text-sm text-[var(--chess-ink-dim)] mb-3">
                Select a piece below and tap squares to place or remove it freely.
              </p>
              <div className="grid grid-cols-6 gap-2">
                {PIECE_KEYS.map((k) => {
                  const url = getPieceUrl(pieceTheme, k);
                  const pc = PIECES[k];
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setBrush(k)}
                      title={pc.name}
                      className={`flex items-center justify-center rounded-xl p-1.5 transition ${
                        brush === k ? "chess-btn-primary ring-2 ring-white" : "chess-btn"
                      }`}
                    >
                      {pieceTheme === "swamp" ? (
                        <div className="h-8 w-8">
                          <MonsterPiece color={pc.color as Color} type={pc.type as PieceSymbol} />
                        </div>
                      ) : url ? (
                        <img src={url} alt={pc.name} className="h-8 w-8 object-contain" />
                      ) : (
                        <span className="text-2xl leading-none">{pc.glyph}</span>
                      )}
                    </button>
                  );
                })}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <select
                  value={setupTurn}
                  onChange={(e) => setSetupTurn(e.target.value as "w" | "b")}
                  className="chess-btn rounded-xl px-3 py-2 text-sm font-semibold"
                >
                  <option value="w">White to move</option>
                  <option value="b">Black to move</option>
                </select>
                <Btn onClick={() => setSetupMap(fenToMap(START_FEN))}>Starting setup</Btn>
                <Btn kind="bad" onClick={() => setSetupMap({})}>
                  Clear board
                </Btn>
              </div>
              <div className="mt-3">
                <Btn kind="primary" onClick={playFromSetup}>
                  ▶ Play from this position
                </Btn>
              </div>
              {msg && <div className="mt-2 text-sm font-semibold text-rose-300">{msg}</div>}
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
