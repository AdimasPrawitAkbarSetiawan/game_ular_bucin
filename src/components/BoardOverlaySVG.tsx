import React from 'react';
import { getTileCoords, LADDERS, SNAKES } from '../data/boardConfig';

interface BoardOverlaySVGProps {
  activeJump?: { type: 'ladder' | 'snake'; from: number; to: number } | null;
}

const SNAKE_PALETTES = [
  { body: '#fb7185', stripe: '#ffe4e6', belly: '#fda4af', outline: '#be123c' }, // Rose
  { body: '#34d399', stripe: '#d1fae5', belly: '#6ee7b7', outline: '#047857' }, // Mint
  { body: '#a78bfa', stripe: '#ede9fe', belly: '#c4b5fd', outline: '#6d28d9' }, // Lavender
  { body: '#fb923c', stripe: '#ffedd5', belly: '#fdba74', outline: '#c2410c' }, // Coral
  { body: '#38bdf8', stripe: '#e0f2fe', belly: '#7dd3fc', outline: '#0369a1' }, // Sky
  { body: '#f472b6', stripe: '#fce7f3', belly: '#f9a8d4', outline: '#be185d' }, // Berry
  { body: '#facc15', stripe: '#fef9c3', belly: '#fde047', outline: '#a16207' }, // Gold
  { body: '#f87171', stripe: '#fee2e2', belly: '#fca5a5', outline: '#b91c1c' }, // Soft Red
];

const LADDER_PALETTES = [
  { rail: '#d97706', rung: '#f59e0b', highlight: '#fef3c7' }, // Honey wood
  { rail: '#b45309', rung: '#d97706', highlight: '#fde68a' }, // Warm oak
  { rail: '#e11d48', rung: '#fb7185', highlight: '#ffe4e6' }, // Rose gold
  { rail: '#0d9488', rung: '#2dd4bf', highlight: '#ccfbf1' }, // Pastel teal
];

function getAnchorPoint(tileNum: number): { x: number; y: number } {
  const { row, col } = getTileCoords(tileNum);
  // Offset slightly right/down from top-left corner so tile numbers stay 100% readable
  return {
    x: col * 100 + 56,
    y: row * 100 + 58,
  };
}

export const BoardOverlaySVG: React.FC<BoardOverlaySVGProps> = ({ activeJump }) => {
  return (
    <svg
      viewBox="0 0 1000 1000"
      className="pointer-events-none absolute inset-0 w-full h-full z-10"
      aria-hidden="true"
    >
      <defs>
        <filter id="softShadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#881337" floodOpacity="0.18" />
        </filter>
        <filter id="activeGlow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#f43f5e" floodOpacity="0.65" />
        </filter>
      </defs>

      {/* ========================================= */}
      {/* LADDERS (8 Classic Pastel Board Ladders) */}
      {/* ========================================= */}
      {LADDERS.map((ladder, idx) => {
        const start = getAnchorPoint(ladder.from);
        const end = getAnchorPoint(ladder.to);
        const palette = LADDER_PALETTES[idx % LADDER_PALETTES.length];
        const isHighlighted =
          activeJump?.type === 'ladder' &&
          activeJump.from === ladder.from &&
          activeJump.to === ladder.to;

        const dx = end.x - start.x;
        const dy = end.y - start.y;
        const len = Math.hypot(dx, dy);
        // Unit perpendicular vector
        const ux = -dy / len;
        const uy = dx / len;
        const halfWidth = 14;

        const leftRail = {
          x1: start.x + ux * halfWidth,
          y1: start.y + uy * halfWidth,
          x2: end.x + ux * halfWidth,
          y2: end.y + uy * halfWidth,
        };
        const rightRail = {
          x1: start.x - ux * halfWidth,
          y1: start.y - uy * halfWidth,
          x2: end.x - ux * halfWidth,
          y2: end.y - uy * halfWidth,
        };

        const rungCount = Math.max(4, Math.floor(len / 34));
        const rungs = Array.from({ length: rungCount }, (_, rIdx) => {
          const t = (rIdx + 1) / (rungCount + 1);
          const cx = start.x + dx * t;
          const cy = start.y + dy * t;
          return {
            x1: cx + ux * (halfWidth - 1),
            y1: cy + uy * (halfWidth - 1),
            x2: cx - ux * (halfWidth - 1),
            y2: cy - uy * (halfWidth - 1),
          };
        });

        return (
          <g
            key={`ladder-${ladder.from}-${ladder.to}`}
            filter={isHighlighted ? 'url(#activeGlow)' : 'url(#softShadow)'}
            opacity={isHighlighted ? 1 : 0.9}
          >
            {/* Rungs */}
            {rungs.map((r, rIdx) => (
              <g key={rIdx}>
                <line
                  x1={r.x1}
                  y1={r.y1}
                  x2={r.x2}
                  y2={r.y2}
                  stroke={palette.rail}
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <line
                  x1={r.x1}
                  y1={r.y1}
                  x2={r.x2}
                  y2={r.y2}
                  stroke={palette.highlight}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </g>
            ))}

            {/* Side Rails */}
            <line
              x1={leftRail.x1}
              y1={leftRail.y1}
              x2={leftRail.x2}
              y2={leftRail.y2}
              stroke={palette.rail}
              strokeWidth="8.5"
              strokeLinecap="round"
            />
            <line
              x1={leftRail.x1}
              y1={leftRail.y1}
              x2={leftRail.x2}
              y2={leftRail.y2}
              stroke={palette.rung}
              strokeWidth="4"
              strokeLinecap="round"
            />

            <line
              x1={rightRail.x1}
              y1={rightRail.y1}
              x2={rightRail.x2}
              y2={rightRail.y2}
              stroke={palette.rail}
              strokeWidth="8.5"
              strokeLinecap="round"
            />
            <line
              x1={rightRail.x1}
              y1={rightRail.y1}
              x2={rightRail.x2}
              y2={rightRail.y2}
              stroke={palette.rung}
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>
        );
      })}

      {/* ========================================= */}
      {/* SNAKES (8 Cute S-Curved Pastel Snakes)    */}
      {/* ========================================= */}
      {SNAKES.map((snake, idx) => {
        const head = getAnchorPoint(snake.from);
        const tail = getAnchorPoint(snake.to);
        const pal = SNAKE_PALETTES[idx % SNAKE_PALETTES.length];
        const isHighlighted =
          activeJump?.type === 'snake' &&
          activeJump.from === snake.from &&
          activeJump.to === snake.to;

        const dx = tail.x - head.x;
        const dy = tail.y - head.y;
        const len = Math.hypot(dx, dy);
        // Perpendicular unit vector
        const px = -dy / len;
        const py = dx / len;

        // Wave amplitude scales nicely with distance so short snakes (64->60) also look cute!
        const amp = Math.min(48, Math.max(22, len * 0.14)) * (idx % 2 === 0 ? 1 : -1);

        // Smooth symmetrical S-curve cubic Bezier from head to tail
        const cp1x = head.x + dx * 0.3 + px * amp;
        const cp1y = head.y + dy * 0.3 + py * amp;
        const cp2x = head.x + dx * 0.7 - px * amp;
        const cp2y = head.y + dy * 0.7 - py * amp;

        const pathD = `M ${head.x} ${head.y} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${tail.x} ${tail.y}`;

        // Head facing angle (slightly toward start direction)
        const angleRad = Math.atan2(cp1y - head.y, cp1x - head.x);
        const headDeg = (angleRad * 180) / Math.PI + 180;

        return (
          <g
            key={`snake-${snake.from}-${snake.to}`}
            filter={isHighlighted ? 'url(#activeGlow)' : 'url(#softShadow)'}
            opacity={isHighlighted ? 1 : 0.88}
          >
            {/* Outer outline */}
            <path
              d={pathD}
              fill="none"
              stroke={pal.outline}
              strokeWidth="21"
              strokeLinecap="round"
            />
            {/* Main body */}
            <path
              d={pathD}
              fill="none"
              stroke={pal.body}
              strokeWidth="16"
              strokeLinecap="round"
            />
            {/* Cute decorative dashed stripes */}
            <path
              d={pathD}
              fill="none"
              stroke={pal.stripe}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray="6 18"
            />

            {/* Tail tip dot */}
            <circle cx={tail.x} cy={tail.y} r="5.5" fill={pal.outline} />
            <circle cx={tail.x} cy={tail.y} r="3.5" fill={pal.belly} />

            {/* Cute Snake Head at `from` */}
            <g transform={`translate(${head.x} ${head.y}) rotate(${headDeg})`}>
              {/* Tiny cute forked tongue */}
              <path
                d="M 14 0 L 23 0 M 23 0 L 27 -3.5 M 23 0 L 27 3.5"
                stroke="#e11d48"
                strokeWidth="2.2"
                strokeLinecap="round"
                fill="none"
              />
              {/* Head oval */}
              <ellipse
                cx="2"
                cy="0"
                rx="15"
                ry="12.5"
                fill={pal.body}
                stroke={pal.outline}
                strokeWidth="2.8"
              />
              {/* Cute rosy cheeks */}
              <circle cx="5" cy="-7" r="2.6" fill="#fda4af" opacity="0.85" />
              <circle cx="5" cy="7" r="2.6" fill="#fda4af" opacity="0.85" />
              {/* Big adorable eyes */}
              <circle cx="5" cy="-4.8" r="3.6" fill="#ffffff" />
              <circle cx="5" cy="4.8" r="3.6" fill="#ffffff" />
              <circle cx="6.2" cy="-4.8" r="2" fill="#1e293b" />
              <circle cx="6.2" cy="4.8" r="2" fill="#1e293b" />
              <circle cx="6.8" cy="-5.4" r="0.7" fill="#ffffff" />
              <circle cx="6.8" cy="4.2" r="0.7" fill="#ffffff" />
            </g>
          </g>
        );
      })}
    </svg>
  );
};
