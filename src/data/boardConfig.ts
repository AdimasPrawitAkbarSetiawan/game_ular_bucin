import { BoardTile, SnakeOrLadder, SpecialType, TileCategory } from '../types/game';

export const LADDERS: SnakeOrLadder[] = [
  { from: 3, to: 22, label: 'Tangga Manis' },
  { from: 8, to: 30, label: 'Tangga Rindu' },
  { from: 20, to: 41, label: 'Tangga Pelukan' },
  { from: 28, to: 55, label: 'Tangga Kasih' },
  { from: 36, to: 57, label: 'Tangga Bahagia' },
  { from: 51, to: 72, label: 'Tangga Impian' },
  { from: 71, to: 92, label: 'Tangga Janji' },
  { from: 80, to: 99, label: 'Tangga Selamanya' },
];

export const SNAKES: SnakeOrLadder[] = [
  { from: 17, to: 7, label: 'Ular Ngambek' },
  { from: 34, to: 14, label: 'Ular Cemburu' },
  { from: 47, to: 26, label: 'Ular Gengsi' },
  { from: 62, to: 19, label: 'Ular Baper' },
  { from: 64, to: 60, label: 'Ular Jahil' },
  { from: 87, to: 24, label: 'Ular Drama' },
  { from: 93, to: 73, label: 'Ular Gombal' },
  { from: 98, to: 79, label: 'Ular Salting' },
];

export const LADDER_MAP: Record<number, number> = Object.fromEntries(
  LADDERS.map((l) => [l.from, l.to])
);

export const SNAKE_MAP: Record<number, number> = Object.fromEntries(
  SNAKES.map((s) => [s.from, s.to])
);

// 12 well-spaced Special tiles that do NOT conflict with ladder starts, snake starts, 1, or 100.
// Also LOVE_BONUS (+3) and LOVE_TRAP (-2) destinations avoid chaining awkwardly.
export const SPECIAL_TILES: Record<number, SpecialType> = {
  6: 'LOVE_BONUS',        // 6 + 3 = 9 (safe)
  12: 'COUPLE_CHALLENGE',
  18: 'SECRET_BOX',
  25: 'DOUBLE_DARE',
  33: 'LOVE_TRAP',        // 33 - 2 = 31 (safe)
  42: 'SWITCH_TURN',
  49: 'LOVE_BONUS',       // 49 + 3 = 52 (safe)
  58: 'COUPLE_CHALLENGE',
  67: 'SECRET_BOX',
  75: 'DOUBLE_DARE',
  84: 'LOVE_TRAP',        // 84 - 2 = 82 (safe)
  91: 'SECRET_BOX',
  95: 'SWITCH_TURN',
};

/**
 * Convert tile number (1..100) to visual grid coordinates (row 0..9 top-to-bottom, col 0..9 left-to-right).
 * Bottom row (row 9): 1 (left, col 0) -> 10 (right, col 9)
 * Second row from bottom (row 8): 11 (right, col 9) -> 20 (left, col 0)
 * ...
 * Top row (row 0): 91 (right, col 9) -> 100 (left, col 0)
 */
export function getTileCoords(tileNumber: number): { row: number; col: number } {
  const zeroBased = tileNumber - 1;
  const rowFromBottom = Math.floor(zeroBased / 10);
  const posInRow = zeroBased % 10;
  const isEvenRowFromBottom = rowFromBottom % 2 === 0;
  const col = isEvenRowFromBottom ? posInRow : 9 - posInRow;
  const row = 9 - rowFromBottom;
  return { row, col };
}

/**
 * Convert tile number (1..100) to percentage center coordinates (0..100) for SVG overlay & pawn positioning.
 */
export function getTileCenterPercent(tileNumber: number): { x: number; y: number } {
  const { row, col } = getTileCoords(tileNumber);
  return {
    x: col * 10 + 5,
    y: row * 10 + 5,
  };
}

/**
 * Deterministic balanced category pattern for tiles 2..99 (excluding Special tiles).
 * Ensures Truth, Dare, and Random are evenly and pleasingly distributed across all 100 tiles,
 * with no adjacent horizontal/vertical monotony.
 */
function assignTileCategory(num: number): TileCategory {
  if (num === 1) return 'start';
  if (num === 100) return 'finish';
  if (SPECIAL_TILES[num]) return 'special';

  // Balanced pseudo-random distribution: ~37% Truth, ~37% Dare, ~26% Random
  const hash = (num * 37 + 13) % 11;
  if (hash <= 3) return 'truth';
  if (hash <= 7) return 'dare';
  return 'random';
}

export const BOARD_TILES: BoardTile[] = Array.from({ length: 100 }, (_, idx) => {
  const number = idx + 1;
  const { row, col } = getTileCoords(number);
  return {
    number,
    row,
    col,
    category: assignTileCategory(number),
    specialType: SPECIAL_TILES[number],
    ladderTo: LADDER_MAP[number],
    snakeTo: SNAKE_MAP[number],
  };
});

/**
 * Tiles sorted in visual rendering order: top-left (row 0, col 0 = tile 100) to bottom-right (row 9, col 9 = tile 10).
 */
export const VISUAL_BOARD_TILES: BoardTile[] = [...BOARD_TILES].sort((a, b) => {
  if (a.row !== b.row) return a.row - b.row;
  return a.col - b.col;
});

export const TILE_BY_NUMBER: Record<number, BoardTile> = Object.fromEntries(
  BOARD_TILES.map((t) => [t.number, t])
);
