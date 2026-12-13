import type { Color, PieceSymbol } from "chess.js";

export type ThemeName = "wood" | "swamp";

interface Pal {
  main: string;
  shade: string;
  hi: string;
  line: string;
  eye: string;
  pupil: string;
}

const PAL: Record<Color, Pal> = {
  w: { main: "#d3d3ad", shade: "#a9a984", hi: "#efefd2", line: "#25301c", eye: "#c9ff60", pupil: "#25301c" },
  b: { main: "#2f8a3e", shade: "#1c612b", hi: "#4fae5f", line: "#0b2410", eye: "#eaffd0", pupil: "#0b2410" },
};

const SW = 3.2;

function Base({ c }: { c: Pal }) {
  return (
    <g>
      <path
        d="M21 93 Q21 85 29 85 H71 Q79 85 79 93 Z"
        fill={c.main}
        stroke={c.line}
        strokeWidth={SW}
        strokeLinejoin="round"
      />
      <path d="M27 89 H73" stroke={c.shade} strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

function Eye({ x, y, r = 4, c }: { x: number; y: number; r?: number; c: Pal }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={c.eye} stroke={c.line} strokeWidth={1.8} />
      <circle cx={x} cy={y + 0.4} r={r * 0.45} fill={c.pupil} />
    </g>
  );
}

function Tentacle({ d, c, w = 6.5 }: { d: string; c: Pal; w?: number }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={c.line} strokeWidth={w + 4.6} />
      <path d={d} stroke={c.main} strokeWidth={w} />
    </g>
  );
}

function Shape({ type, c }: { type: PieceSymbol; c: Pal }) {
  const o = { fill: c.main, stroke: c.line, strokeWidth: SW, strokeLinejoin: "round" as const };
  switch (type) {
    case "p":
      return (
        <g>
          <path d="M50 14 C40 22 37 33 41 43 C35 52 32 68 26 85 H74 C68 68 65 52 59 43 C63 33 60 22 50 14 Z" {...o} />
          <path
            d="M50 52 L43 84 M50 52 L57 84 M44 55 L34 82 M56 55 L66 82"
            stroke={c.shade}
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          <Eye x={45} y={36} r={4} c={c} />
          <Eye x={55} y={36} r={4} c={c} />
          <Base c={c} />
        </g>
      );
    case "r":
      return (
        <g>
          <path d="M33 46 L29 85 H71 L67 46 Z" {...o} />
          <path d="M40 58 V80 M50 56 V82 M60 58 V80" stroke={c.shade} strokeWidth="2" strokeLinecap="round" />
          <path d="M30 49 L24 12 L41 26 L50 21 L59 26 L76 12 L70 49 Z" {...o} />
          <path d="M35 31 L45 37 M65 31 L55 37" stroke={c.line} strokeWidth="3" strokeLinecap="round" />
          <circle cx="42" cy="40" r="3.2" fill={c.eye} stroke={c.line} strokeWidth="1.6" />
          <circle cx="58" cy="40" r="3.2" fill={c.eye} stroke={c.line} strokeWidth="1.6" />
          <path
            d="M41 46 H59 L57 52 L54 47 L50 53 L46 47 L43 52 Z"
            fill={c.hi}
            stroke={c.line}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <Base c={c} />
        </g>
      );
    case "n":
      return (
        <g>
          <path d="M46 22 L47 10 L55 24 Z" {...o} />
          <path
            d="M72 85 C75 62 75 44 63 30 C58 24 51 20 44 22 L34 32 C27 36 20 43 20 50 C20 56 27 58 32 55 L42 48 C37 58 30 70 29 85 Z"
            {...o}
          />
          <path
            d="M63 30 L70 25 L67 34 M67 43 L74 40 L70 49 M70 56 L77 55 L72 63"
            fill={c.shade}
            stroke={c.line}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M22 53 Q28 57 34 54" stroke={c.line} strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx="25" cy="49" r="1.7" fill={c.line} />
          <Eye x={45} y={34} r={3.6} c={c} />
          <Base c={c} />
        </g>
      );
    case "b":
      return (
        <g>
          <path
            d="M48 13 C58 16 65 28 60 39 C69 49 72 66 74 85 H29 C31 70 35 52 41 42 C37 30 40 17 48 13 Z"
            {...o}
          />
          <path
            d="M53 52 L49 84 M45 54 L38 84 M59 56 L61 84"
            stroke={c.shade}
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M43 25 C33 23 25 30 25 41 C30 36 36 35 43 37 Z"
            fill={c.hi}
            stroke={c.line}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <circle cx="50" cy="31" r="5" fill={c.eye} stroke={c.line} strokeWidth="2" />
          <path d="M47.5 31 H52.5" stroke={c.line} strokeWidth="2" strokeLinecap="round" />
          <Base c={c} />
        </g>
      );
    case "q":
      return (
        <g>
          <Tentacle c={c} d="M38 64 C24 58 20 42 28 32 C33 26 42 29 39 36" />
          <Tentacle c={c} d="M44 60 C38 46 39 32 44 22 C48 14 56 17 53 25" />
          <Tentacle c={c} d="M56 60 C62 46 61 32 56 22 C52 14 44 17 47 25" />
          <Tentacle c={c} d="M62 64 C76 58 80 42 72 32 C67 26 58 29 61 36" />
          <Tentacle c={c} d="M50 60 C50 50 50 44 50 38 C50 33 56 33 55 38" w={5.5} />
          <path d="M26 85 C24 70 33 59 50 57 C67 59 76 70 74 85 Z" {...o} />
          <path d="M34 70 C37 66 40 64 43 63 M66 70 C63 66 60 64 57 63" stroke={c.shade} strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx="50" cy="72" r="9" fill={c.eye} stroke={c.line} strokeWidth="2.4" />
          <circle cx="50" cy="72" r="4.2" fill={c.pupil} />
          <circle cx="48.5" cy="70.5" r="1.3" fill="#fff" opacity="0.85" />
          <Base c={c} />
        </g>
      );
    case "k":
      return (
        <g>
          <g fill="none" strokeLinecap="round">
            <path d="M50 5 V22 M43 11.5 H57" stroke={c.line} strokeWidth="8" />
            <path d="M50 5 V22 M43 11.5 H57" stroke={c.main} strokeWidth="3.6" />
          </g>
          <path d="M27 85 C22 70 26 58 34 51 H66 C74 58 78 70 73 85 Z" {...o} />
          <path
            d="M24 53 L18 36 L31 42 L34 25 L43 38 L50 23 L57 38 L66 25 L69 42 L82 36 L76 53 Z"
            {...o}
          />
          <path d="M34 44 L37 50 M50 36 V47 M66 44 L63 50" stroke={c.shade} strokeWidth="2.2" strokeLinecap="round" />
          <Eye x={40} y={64} r={6.2} c={c} />
          <Eye x={60} y={64} r={6.2} c={c} />
          <path d="M44 76 Q50 79 56 76" stroke={c.line} strokeWidth="2" fill="none" strokeLinecap="round" />
          <Base c={c} />
        </g>
      );
  }
}

export function MonsterPiece({ color, type }: { color: Color; type: PieceSymbol }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <Shape type={type} c={PAL[color]} />
    </svg>
  );
}

export function PieceGraphic({ theme, color, type }: { theme: ThemeName; color: Color; type: PieceSymbol }) {
  if (theme === "swamp") return <MonsterPiece color={color} type={type} />;
  return <img src={`./pieces/${color}${type.toUpperCase()}.svg`} alt="" draggable={false} />;
}

export const SHARD_COLORS: Record<ThemeName, Record<Color, string>> = {
  wood: { w: "#f3e3c3", b: "#2d2a28" },
  swamp: { w: "#d3d3ad", b: "#2f8a3e" },
};
