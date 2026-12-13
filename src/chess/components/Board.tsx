import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Color, PieceSymbol } from "chess.js";
import { FILES, PIECES, SQ } from "../data/core";
import { BOARD_THEMES, getPieceUrl } from "../data/pieceAssets";
import { useChessTheme } from "../lib/theme";
import { playSelectSound } from "../lib/sound";
import { MonsterPiece, SHARD_COLORS } from "./SwampPieces";

export type Hl = "sel" | "good" | "bad" | "hint" | "last" | "mark" | "move";

export interface BoardOverlay {
  type: "line" | "arrow" | "rect";
  from: string;
  to?: string;
  color?: string;
  dashed?: boolean;
}

const PIECE_VALUES: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

export type MoveBadgeType = "brilliant" | "great" | "best" | "blunder" | "mistake" | "inaccuracy" | "good";

interface Props {
  pieces: Record<string, string>;
  onSquare?: (sq: string) => void;
  labels?: "none" | "code" | "word" | "both" | "coords";
  highlights?: Record<string, Hl>;
  overlays?: BoardOverlay[];
  checkSquare?: string | null;
  isMate?: boolean;
  flip?: boolean;
  pieceStyle?: "image" | "glyph";
  maxWidth?: number;
  moveBadge?: { sq: string; type: MoveBadgeType; key?: number | string } | null;
}

interface TrackedPiece {
  id: number;
  key: string;
  sq: string;
}

interface GhostPiece {
  id: number;
  key: string;
  sq: string;
}

interface Shard {
  dx: number;
  dy: number;
  r: number;
  s: number;
}

const HL: Record<Hl, string> = {
  sel: "sq-selected ring-4 ring-inset ring-yellow-300",
  good: "ring-4 ring-inset ring-emerald-300 bg-emerald-400/45",
  bad: "ring-4 ring-inset ring-rose-500 bg-rose-500/45",
  hint: "ring-4 ring-inset ring-sky-400 bg-sky-400/40",
  last: "sq-last",
  mark: "ring-4 ring-inset ring-fuchsia-400 bg-fuchsia-400/40",
  move: "dot",
};

function makeShards(n: number): Shard[] {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + Math.random() * 0.6;
    const dist = 34 * (0.55 + Math.random() * 0.75);
    return {
      dx: Math.cos(a) * dist,
      dy: Math.sin(a) * dist - 8,
      r: (Math.random() - 0.5) * 720,
      s: 6 + Math.random() * 8,
    };
  });
}

let globalPid = 1;
function buildTracked(pieces: Record<string, string>): TrackedPiece[] {
  return Object.entries(pieces)
    .filter(([, k]) => Boolean(k))
    .map(([sq, key]) => ({ id: globalPid++, key, sq }));
}

export default function Board({
  pieces,
  onSquare,
  labels = "coords",
  highlights = {},
  overlays = [],
  checkSquare = null,
  isMate = false,
  flip,
  pieceStyle,
  maxWidth = 560,
  moveBadge = null,
}: Props) {
  const { labTheme, pieceTheme, boardTheme } = useChessTheme();
  const effectiveStyle = pieceStyle ?? (pieceTheme === "glyph" ? "glyph" : "image");
  const bt = BOARD_THEMES[boardTheme] ?? BOARD_THEMES.swamp;

  const [tracked, setTracked] = useState<TrackedPiece[]>(() => buildTracked(pieces));
  const prevPiecesRef = useRef<Record<string, string>>(pieces);
  const trackedRef = useRef<TrackedPiece[]>(tracked);
  trackedRef.current = tracked;

  const prevSelRef = useRef<string | null>(null);
  const prevCheckRef = useRef<string | null>(null);
  const [animMap, setAnimMap] = useState<Record<number, { kind: "lift" | "hop" | "slam"; seq: number }>>({});
  const [ghost, setGhost] = useState<{ item: GhostPiece; seq: number } | null>(null);
  const [burst, setBurst] = useState<{ sq: string; color: Color; label?: string; big?: boolean; shards: Shard[]; seq: number } | null>(null);
  const [checkPulse, setCheckPulse] = useState<{ sq: string; seq: number } | null>(null);
  const [boardShake, setBoardShake] = useState<"" | "shake-sm" | "shake-lg">("");
  const seqRef = useRef(1);

  useEffect(() => {
    const prev = prevPiecesRef.current;
    prevPiecesRef.current = pieces;

    // Quick equality check
    const prevKeys = Object.keys(prev).filter((k) => prev[k]);
    const nextKeys = Object.keys(pieces).filter((k) => pieces[k]);
    if (prevKeys.length === nextKeys.length && nextKeys.every((sq) => prev[sq] === pieces[sq])) {
      return;
    }

    const diffCount =
      nextKeys.filter((sq) => prev[sq] !== pieces[sq]).length +
      prevKeys.filter((sq) => !pieces[sq]).length;

    // Full board reset / new position
    if (diffCount > 6) {
      setTracked(buildTracked(pieces));
      setAnimMap({});
      setGhost(null);
      setBurst(null);
      return;
    }

    // Incremental move / castle / capture — preserve piece IDs so CSS transform slides them!
    const currentTracked = [...trackedRef.current];
    const stayed: TrackedPiece[] = [];
    const vacated: TrackedPiece[] = [];

    for (const tp of currentTracked) {
      if (pieces[tp.sq] === tp.key) {
        stayed.push(tp);
      } else {
        vacated.push(tp);
      }
    }

    const appearedSqs = nextKeys.filter((sq) => pieces[sq] && prev[sq] !== pieces[sq]);
    const nextTracked: TrackedPiece[] = [...stayed];
    const nextAnims: Record<number, { kind: "lift" | "hop" | "slam"; seq: number }> = {};
    let capturedSq: string | null = null;
    let capturedKey: string | null = null;

    for (const toSq of appearedSqs) {
      const targetKey = pieces[toSq];
      // Find matching piece that left its square (exact key match, or same-color pawn for promotion)
      let matchIdx = vacated.findIndex((v) => v.key === targetKey);
      if (matchIdx === -1) {
        matchIdx = vacated.findIndex((v) => v.key[0] === targetKey[0] && v.key[1] === "p");
      }

      const wasEnemy = Boolean(prev[toSq] && prev[toSq][0] !== targetKey[0]);
      if (wasEnemy) {
        capturedSq = toSq;
        capturedKey = prev[toSq];
      }

      if (matchIdx !== -1) {
        const [moved] = vacated.splice(matchIdx, 1);
        const updated: TrackedPiece = { id: moved.id, key: targetKey, sq: toSq };
        nextTracked.push(updated);
        const seq = seqRef.current++;
        nextAnims[moved.id] = {
          kind: targetKey[1] === "n" ? "hop" : wasEnemy ? "slam" : "lift",
          seq,
        };
      } else {
        nextTracked.push({ id: globalPid++, key: targetKey, sq: toSq });
      }
    }

    setTracked(nextTracked);
    if (Object.keys(nextAnims).length > 0) {
      setAnimMap(nextAnims);
      const t1 = window.setTimeout(() => setAnimMap({}), 420);
      if (capturedSq && capturedKey) {
        const seq = seqRef.current++;
        const pt = capturedKey[1];
        const pts = PIECE_VALUES[pt] ?? 0;
        const big = pt === "q" || pt === "r";
        setGhost({ item: { id: globalPid++, key: capturedKey, sq: capturedSq }, seq });
        setBurst({
          sq: capturedSq,
          color: capturedKey[0] as Color,
          label: pts > 0 ? `+${pts}` : undefined,
          big,
          shards: makeShards(big ? 22 : 12),
          seq,
        });
        const tShake = window.setTimeout(() => setBoardShake(big ? "shake-lg" : "shake-sm"), 180);
        const tShakeOff = window.setTimeout(() => setBoardShake(""), big ? 740 : 520);
        const tClear = window.setTimeout(() => {
          setGhost((g) => (g?.seq === seq ? null : g));
          setBurst((b) => (b?.seq === seq ? null : b));
        }, 1150);
        return () => {
          window.clearTimeout(t1);
          window.clearTimeout(tShake);
          window.clearTimeout(tShakeOff);
          window.clearTimeout(tClear);
        };
      }
      return () => window.clearTimeout(t1);
    }
  }, [pieces]);

  // Trigger check pulse ring when checkSquare becomes active
  useEffect(() => {
    if (checkSquare && checkSquare !== prevCheckRef.current) {
      const seq = seqRef.current++;
      setCheckPulse({ sq: checkSquare, seq });
      const t = window.setTimeout(() => setCheckPulse((c) => (c?.seq === seq ? null : c)), 1200);
      prevCheckRef.current = checkSquare;
      return () => window.clearTimeout(t);
    }
    prevCheckRef.current = checkSquare;
  }, [checkSquare]);

  useEffect(() => {
    const selSq = Object.keys(highlights).find((sq) => highlights[sq] === "sel") ?? null;
    if (selSq && selSq !== prevSelRef.current && onSquare) {
      playSelectSound();
    }
    prevSelRef.current = selSq;
  }, [highlights, onSquare]);

  const files = flip ? [...FILES].reverse() : [...FILES];
  const ranks = flip ? [1, 2, 3, 4, 5, 6, 7, 8] : [8, 7, 6, 5, 4, 3, 2, 1];

  const coordOf = (sq: string) => {
    const f = (FILES as readonly string[]).indexOf(sq[0]);
    const r = Number(sq[1]);
    return { col: flip ? 7 - f : f, row: flip ? r - 1 : 8 - r };
  };

  const renderPieceGraphic = (key: string) => {
    const pc = PIECES[key];
    if (!pc) return null;
    if (effectiveStyle === "image" && pieceTheme === "swamp") {
      return <MonsterPiece color={pc.color as Color} type={pc.type as PieceSymbol} />;
    }
    const url = getPieceUrl(pieceTheme, pc.key);
    if (effectiveStyle === "image" && url) {
      return <img src={url} alt={pc.name} title={pc.name} draggable={false} />;
    }
    return (
      <span
        className="flex h-full w-full items-center justify-center"
        style={{
          fontSize: "9cqw",
          lineHeight: 1,
          color: pc.color === "w" ? "#fff" : "#111",
          textShadow: pc.color === "w" ? "0 0 2px #000,0 0 2px #000,0 0 3px #000" : "0 0 1px #fff",
        }}
      >
        {pc.color === "w" ? PIECES["b" + pc.type].glyph : pc.glyph}
      </span>
    );
  };

  const shardColors = SHARD_COLORS[labTheme];

  return (
    <div className="w-full mx-auto select-none" style={{ maxWidth, containerType: "inline-size" }}>
      <div
        className={`board chess-board-frame relative rounded-xl overflow-hidden border-[5px] shadow-2xl ${boardShake}`}
        style={{ borderColor: bt.border }}
      >
        {/* 8x8 Squares grid */}
        <div className="grid grid-cols-8">
          {ranks.map((r) =>
            files.map((f) => {
              const sq = f + r;
              const info = SQ[sq];
              const hl = highlights[sq];
              const hasPiece = Boolean(pieces[sq]);
              const isCaptureDot = hl === "move" && hasPiece;
              const isCheckSq = checkSquare === sq;
              const texClass = bt.textured
                ? info.dark
                  ? `sq sq-dark sq-tex-${boardTheme}`
                  : `sq sq-light sq-tex-${boardTheme}`
                : "sq";

              return (
                <div
                  key={sq}
                  onClick={() => onSquare?.(sq)}
                  style={bt.textured ? undefined : { backgroundColor: info.dark ? bt.dark : bt.light }}
                  className={`${texClass} relative aspect-square flex items-center justify-center ${
                    onSquare ? "cursor-pointer hover:brightness-110" : ""
                  } ${isCheckSq ? "sq-check" : ""} ${isCaptureDot ? "cap" : hl ? HL[hl] : ""}`}
                >
                  {(hl === "move" || isCaptureDot) && <i />}
                  {labels === "coords" && (
                    <>
                      {f === files[0] && (
                        <span
                          className="absolute top-0.5 left-1 font-bold z-[3]"
                          style={{ fontSize: "2.1cqw", color: info.dark ? bt.coordDark : bt.coordLight }}
                        >
                          {r}
                        </span>
                      )}
                      {r === ranks[7] && (
                        <span
                          className="absolute bottom-0.5 right-1 font-bold z-[3]"
                          style={{ fontSize: "2.1cqw", color: info.dark ? bt.coordDark : bt.coordLight }}
                        >
                          {f}
                        </span>
                      )}
                    </>
                  )}
                  {(labels === "code" || labels === "both") && (
                    <span className="absolute top-0.5 left-1 font-bold text-black/65 z-[3]" style={{ fontSize: "2.2cqw" }}>
                      {sq}
                    </span>
                  )}
                  {(labels === "word" || labels === "both") && !hasPiece && (
                    <div className="flex flex-col items-center leading-none text-black/80 z-[2]">
                      <span style={{ fontSize: "4.2cqw" }}>{info.emoji}</span>
                      <span className="font-semibold" style={{ fontSize: "1.9cqw" }}>
                        {info.word}
                      </span>
                    </div>
                  )}
                </div>
              );
            }),
          )}
        </div>

        {/* Supporting geometric lines & arrows overlay */}
        {overlays.length > 0 && (
          <svg
            viewBox="0 0 800 800"
            className="pointer-events-none absolute inset-0 h-full w-full z-[3]"
            aria-hidden="true"
          >
            <defs>
              <marker id="chessArrow" markerWidth="6" markerHeight="6" refX="4.5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="currentColor" />
              </marker>
            </defs>
            {overlays.map((ov, idx) => {
              const a = coordOf(ov.from);
              const color = ov.color ?? "#fde047";
              if (ov.type === "rect" && ov.to) {
                const b = coordOf(ov.to);
                const x = Math.min(a.col, b.col) * 100 + 8;
                const y = Math.min(a.row, b.row) * 100 + 8;
                const w = (Math.abs(b.col - a.col) + 1) * 100 - 16;
                const h = (Math.abs(b.row - a.row) + 1) * 100 - 16;
                return (
                  <rect
                    key={idx}
                    x={x}
                    y={y}
                    width={w}
                    height={h}
                    rx={12}
                    fill={color}
                    fillOpacity={0.12}
                    stroke={color}
                    strokeWidth={6}
                    strokeDasharray={ov.dashed ? "14 10" : undefined}
                  />
                );
              }
              if (ov.to) {
                const b = coordOf(ov.to);
                const x1 = a.col * 100 + 50;
                const y1 = a.row * 100 + 50;
                const x2 = b.col * 100 + 50;
                const y2 = b.row * 100 + 50;
                return (
                  <line
                    key={idx}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={color}
                    strokeWidth={8}
                    strokeLinecap="round"
                    strokeDasharray={ov.dashed ? "14 10" : undefined}
                    style={{ color }}
                    markerEnd={ov.type === "arrow" ? "url(#chessArrow)" : undefined}
                    opacity={0.9}
                  />
                );
              }
              return null;
            })}
          </svg>
        )}

        {/* Captured ghost piece */}
        {ghost && (() => {
          const { col, row } = coordOf(ghost.item.sq);
          return (
            <div
              key={ghost.item.id}
              className="ghost"
              style={{ transform: `translate(${col * 100}%, ${row * 100}%)` }}
            >
              <div className="pc-in">{renderPieceGraphic(ghost.item.key)}</div>
            </div>
          );
        })()}

        {/* Sliding animated pieces layer */}
        <div className="pointer-events-none absolute inset-0">
          {tracked.map((tp) => {
            const { col, row } = coordOf(tp.sq);
            const anim = animMap[tp.id];
            const isBad = highlights[tp.sq] === "bad";
            const isMatedKing = isMate && checkSquare === tp.sq;
            return (
              <div
                key={tp.id}
                className="pc"
                style={{ transform: `translate(${col * 100}%, ${row * 100}%)` }}
              >
                <div
                  key={anim ? `a-${anim.seq}` : undefined}
                  className={`pc-in ${isBad ? "invalid" : anim ? anim.kind : ""} ${isMatedKing ? "mated" : ""}`}
                >
                  {renderPieceGraphic(tp.key)}
                </div>
              </div>
            );
          })}
        </div>

        {/* Check pulse ring FX */}
        {checkPulse && (() => {
          const { col, row } = coordOf(checkPulse.sq);
          return (
            <div
              key={checkPulse.seq}
              className="fx-cell"
              style={{ left: `${col * 12.5}%`, top: `${row * 12.5}%` }}
            >
              <div className="fx-check" />
            </div>
          );
        })()}

        {/* Capture burst FX + floating points label */}
        {burst && (() => {
          const { col, row } = coordOf(burst.sq);
          return (
            <div
              key={burst.seq}
              className="fx-cell"
              style={{ left: `${col * 12.5}%`, top: `${row * 12.5}%` }}
            >
              <div className="chess-fx-flash" />
              <div className="chess-fx-ring" />
              {burst.big && <div className="chess-fx-ring r2" />}
              {burst.shards.map((sh, i) => (
                <div
                  key={i}
                  className="fx-shard"
                  style={
                    {
                      width: sh.s,
                      height: sh.s,
                      background: shardColors[burst.color],
                      "--dx": `${sh.dx}px`,
                      "--dy": `${sh.dy}px`,
                      "--r": `${sh.r}deg`,
                    } as CSSProperties
                  }
                />
              ))}
              {burst.label && <div className="fx-label">{burst.label}</div>}
            </div>
          );
        })()}

        {/* Move quality badge (brilliant / great / etc.) */}
        {moveBadge && (() => {
          const { col, row } = coordOf(moveBadge.sq);
          const meta: Record<string, { text: string; bg: string }> = {
            brilliant: { text: "!!", bg: "#1baca6" },
            great: { text: "!", bg: "#5c8bb0" },
            best: { text: "!!", bg: "#1baca6" },
            good: { text: "✓", bg: "#96bc4b" },
            inaccuracy: { text: "?!", bg: "#f0c15c" },
            mistake: { text: "?", bg: "#e58f2a" },
            blunder: { text: "??", bg: "#ca3431" },
          };
          const m = meta[moveBadge.type] || meta.great;
          return (
            <div
              key={`badge-${moveBadge.key ?? moveBadge.sq}-${moveBadge.type}`}
              className="pointer-events-none absolute"
              style={{ left: `${col * 12.5}%`, top: `${row * 12.5}%`, width: "12.5%", height: "12.5%" }}
            >
              <div
                className="move-badge"
                style={{
                  position: "absolute",
                  right: "-8%",
                  top: "-8%",
                  width: "42%",
                  height: "42%",
                  background: m.bg,
                  fontSize: "clamp(7px, 2.2cqw, 16px)",
                }}
              >
                {m.text}
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
