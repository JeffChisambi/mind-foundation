import { useMemo } from 'react';

interface Props {
  value: number | string;
  columns?: number;
  /** highlight a specific column index from left (0-based among displayed columns) */
  highlightColumn?: number;
  compact?: boolean;
  className?: string;
}

function toDigits(value: number | string, columns: number): number[] {
  const s = String(value).replace(/[^0-9]/g, '');
  const padded = s.padStart(columns, '0').slice(-columns);
  return padded.split('').map((c) => Number(c));
}

export default function SorobanBoard({ value, columns = 5, highlightColumn, compact = false, className = '' }: Props) {
  const digits = useMemo(() => toDigits(value, columns), [value, columns]);
  const colW = compact ? 36 : 48;
  const topH = compact ? 44 : 58;
  const botH = compact ? 96 : 126;
  const barH = 6;
  const padX = 10;
  const padY = 10;
  const W = padX * 2 + columns * colW;
  const H = padY * 2 + topH + barH + botH;
  const rodX = (i: number) => padX + i * colW + colW / 2;
  const beadW = compact ? 24 : 30;
  const beadH = compact ? 14 : 18;


  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      style={{ maxWidth: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label={`Soroban showing ${digits.join('')}`}
    >
      <defs>
        <linearGradient id="sb-frame" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#5a3a1a" />
          <stop offset="100%" stopColor="#2e1a0b" />
        </linearGradient>
        <linearGradient id="sb-bead" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#f2c98a" />
          <stop offset="100%" stopColor="#c8873a" />
        </linearGradient>
        <linearGradient id="sb-bead-on" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <linearGradient id="sb-rod" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#8a8a8a" />
          <stop offset="50%" stopColor="#d6d6d6" />
          <stop offset="100%" stopColor="#7a7a7a" />
        </linearGradient>
      </defs>

      {/* frame */}
      <rect x={2} y={2} width={W - 4} height={H - 4} rx={10} fill="url(#sb-frame)" stroke="#a16207" strokeWidth={2} />
      <rect x={padX - 4} y={padY - 4} width={columns * colW + 8} height={H - padY * 2 + 8} rx={6} fill="#120d08" />

      {/* rods */}
      {digits.map((_, i) => (
        <line key={`rod-${i}`} x1={rodX(i)} y1={padY} x2={rodX(i)} y2={H - padY} stroke="url(#sb-rod)" strokeWidth={3} strokeLinecap="round" />
      ))}

      {/* reckoning bar */}
      <rect x={padX - 4} y={padY + topH} width={columns * colW + 8} height={barH} rx={2} fill="#d4a24a" stroke="#f3d98b" strokeWidth={0.5} />

      {/* column highlight */}
      {typeof highlightColumn === 'number' && highlightColumn >= 0 && highlightColumn < columns && (
        <rect
          x={padX + highlightColumn * colW + 2}
          y={padY}
          width={colW - 4}
          height={H - padY * 2}
          rx={6}
          fill="#f59e0b"
          opacity={0.12}
        />
      )}

      {/* beads */}
      {digits.map((d, i) => {
        const x = rodX(i);
        const heavenActive = d >= 5;
        const earthActive = d % 5; // 0-4
        const heavenYOff = padY; // top rest area starts
        // Heaven bead: when inactive it's at top, when active it's just above bar
        const heavenRestY = heavenYOff + beadH / 2 + 4;
        const heavenActiveY = padY + topH - beadH / 2 - 2;
        const hy = heavenActive ? heavenActiveY : heavenRestY;

        // Earth beads: 4 beads. Active ones are at top of bottom section (touching bar).
        // Inactive ones are at bottom.
        const earthTop = padY + topH + barH; // start of bottom section
        const earthGap = beadH + 2;
        const earthActiveStart = earthTop + beadH / 2 + 2; // first active bead position (closest to bar)
        const earthInactiveEnd = earthTop + botH - beadH / 2 - 2; // last inactive bead position (bottom)

        const earthBeads = [0, 1, 2, 3].map((bi) => {
          // bi 0 is topmost earth bead
          const isActive = bi < earthActive;
          let y: number;
          if (isActive) {
            y = earthActiveStart + bi * earthGap;
          } else {
            // place inactive beads from bottom up
            const inactiveIndexFromBottom = 3 - bi; // 0 for bottommost
            y = earthInactiveEnd - inactiveIndexFromBottom * earthGap;
          }
          return { bi, isActive, y };
        });

        return (
          <g key={`col-${i}`}>
            {/* heaven bead */}
            <ellipse
              cx={x}
              cy={hy}
              rx={beadW / 2}
              ry={beadH / 2}
              fill={heavenActive ? 'url(#sb-bead-on)' : 'url(#sb-bead)'}
              stroke={heavenActive ? '#fde68a' : '#8a5a2b'}
              strokeWidth={1}
            />
            {/* earth beads */}
            {earthBeads.map((b) => (
              <ellipse
                key={b.bi}
                cx={x}
                cy={b.y}
                rx={beadW / 2}
                ry={beadH / 2}
                fill={b.isActive ? 'url(#sb-bead-on)' : 'url(#sb-bead)'}
                stroke={b.isActive ? '#fde68a' : '#8a5a2b'}
                strokeWidth={1}
              />
            ))}
            {/* digit label */}
            <text x={x} y={H - 2} textAnchor="middle" fontSize={compact ? 9 : 11} fill="#f3d98b" fontFamily="ui-monospace, monospace">
              {d}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
