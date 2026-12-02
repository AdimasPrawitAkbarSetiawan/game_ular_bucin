import React from 'react';
import {
  Flame,
  MessageCircleHeart,
  Shuffle,
  Sparkles,
  Trophy,
  Flag,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import {
  getTileCenterPercent,
  VISUAL_BOARD_TILES,
} from '../data/boardConfig';
import { SPECIAL_META } from '../data/specialChallenges';
import { BoardTile, Player, ThemeConfig } from '../types/game';
import { BoardOverlaySVG } from './BoardOverlaySVG';
import { PawnAvatar } from './PawnAvatar';

interface GameBoardProps {
  players: [Player, Player];
  currentPlayerIndex: 0 | 1;
  hoppingPlayerId: 1 | 2 | null;
  glidingPlayerId: 1 | 2 | null;
  activeJump: { type: 'ladder' | 'snake'; from: number; to: number } | null;
  highlightTile: number | null;
  theme: ThemeConfig;
}

function getTileStyle(tile: BoardTile): string {
  const isAlt = (tile.row + tile.col) % 2 === 0;

  switch (tile.category) {
    case 'start':
      return 'bg-gradient-to-br from-rose-200 via-pink-100 to-amber-100 border-rose-300';
    case 'finish':
      return 'bg-gradient-to-br from-amber-200 via-rose-200 to-pink-200 border-amber-400';
    case 'truth':
      return isAlt
        ? 'bg-[#e0f2fe] border-sky-200/80'
        : 'bg-[#ebf7ff] border-sky-200/70';
    case 'dare':
      return isAlt
        ? 'bg-[#fce7f3] border-pink-200/80'
        : 'bg-[#fff0f6] border-pink-200/70';
    case 'random':
      return isAlt
        ? 'bg-[#f3e8ff] border-purple-200/80'
        : 'bg-[#f8f1ff] border-purple-200/70';
    case 'special':
      return 'bg-gradient-to-br from-[#fef3c7] via-[#fef9c3] to-[#fde68a] border-amber-300/90';
  }
}

function getNumberColor(tile: BoardTile): string {
  switch (tile.category) {
    case 'start':
      return 'text-rose-800';
    case 'finish':
      return 'text-amber-900';
    case 'truth':
      return 'text-sky-800';
    case 'dare':
      return 'text-pink-800';
    case 'random':
      return 'text-purple-800';
    case 'special':
      return 'text-amber-900';
  }
}

function renderTileBadgeIcon(tile: BoardTile) {
  if (tile.category === 'start') {
    return (
      <div className="flex flex-col items-center justify-center">
        <Flag className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-600 fill-rose-200" />
        <span className="text-[7px] sm:text-[9px] font-extrabold tracking-tight text-rose-700 leading-none mt-0.5">
          START
        </span>
      </div>
    );
  }
  if (tile.category === 'finish') {
    return (
      <div className="flex flex-col items-center justify-center">
        <Trophy className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-600 fill-amber-300" />
        <span className="text-[7px] sm:text-[9px] font-extrabold tracking-tight text-amber-800 leading-none mt-0.5">
          FINISH
        </span>
      </div>
    );
  }
  if (tile.category === 'special' && tile.specialType) {
    const meta = SPECIAL_META[tile.specialType];
    return (
      <div className="flex flex-col items-center justify-center" title={meta.title}>
        <span className="text-[11px] sm:text-sm leading-none">{meta.emoji}</span>
        <Sparkles className="w-2.5 h-2.5 text-amber-600 hidden sm:block mt-0.5" />
      </div>
    );
  }
  if (tile.category === 'truth') {
    return <MessageCircleHeart className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-sky-500/75" />;
  }
  if (tile.category === 'dare') {
    return <Flame className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-pink-500/75" />;
  }
  return <Shuffle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-purple-500/75" />;
}

export const GameBoard: React.FC<GameBoardProps> = ({
  players,
  currentPlayerIndex,
  hoppingPlayerId,
  glidingPlayerId,
  activeJump,
  highlightTile,
  theme,
}) => {
  const sameTile = players[0].position === players[1].position;

  return (
    <div
      className={`relative w-full max-w-[660px] mx-auto p-2 sm:p-3.5 rounded-[1.5rem] sm:rounded-[2rem] bg-gradient-to-br ${theme.boardFrameBg} border-[3px] border-white board-frame-shadow select-none`}
    >
      {/* Decorative board header strip */}
      <div className="flex items-center justify-between px-2 pb-2 text-[10px] sm:text-xs font-bold text-rose-700/80">
        <span className="flex items-center gap-1">
          <span>❤️</span>
          <span className="font-display tracking-wide">LOVE LADDERS: TRUTH OR DARE</span>
        </span>
        <span className="hidden sm:inline text-rose-600/70 italic font-medium">
          100 Steps, Countless Memories
        </span>
        <span className="px-2 py-0.5 rounded-full bg-white/80 text-rose-600 text-[10px] shadow-sm">
          10 × 10 Board
        </span>
      </div>

      {/* Main 10x10 Square Grid Container */}
      <div className="relative aspect-square w-full rounded-xl sm:rounded-2xl overflow-hidden border-[3px] border-rose-300/80 bg-white shadow-inner">
        {/* 100 Tiles Grid */}
        <div
          className="grid grid-cols-10 grid-rows-10 w-full h-full"
          role="grid"
          aria-label="Papan Ular Tangga 100 Kotak"
        >
          {VISUAL_BOARD_TILES.map((tile) => {
            const isHighlighted = highlightTile === tile.number;

            return (
              <div
                key={tile.number}
                data-tile={tile.number}
                data-category={tile.category}
                role="gridcell"
                className={`relative flex flex-col justify-between p-0.5 sm:p-1 border-[0.5px] tile-inset transition-all duration-300 ${getTileStyle(
                  tile
                )} ${
                  isHighlighted
                    ? 'ring-2 ring-inset ring-rose-500 brightness-105 z-[5]'
                    : ''
                }`}
              >
                {/* Top Row: Always crisp, readable tile number (above snakes/ladders via z-20) */}
                <div className="relative z-20 flex items-start justify-between leading-none">
                  <span
                    className={`inline-flex items-center justify-center px-1 py-0.5 rounded bg-white/80 backdrop-blur-[1px] text-[9px] sm:text-[11px] md:text-xs font-extrabold leading-none shadow-[0_1px_1px_rgba(0,0,0,0.06)] ${getNumberColor(
                      tile
                    )}`}
                  >
                    {tile.number}
                  </span>

                  {/* Tiny indicator badge on ladder/snake start squares */}
                  {tile.ladderTo && (
                    <span
                      className="hidden sm:inline-flex items-center px-1 rounded bg-emerald-500/90 text-white text-[8px] font-bold leading-tight shadow-sm"
                      title={`Naik tangga ke ${tile.ladderTo}`}
                    >
                      <ArrowUpRight className="w-2.5 h-2.5" />
                      {tile.ladderTo}
                    </span>
                  )}
                  {tile.snakeTo && (
                    <span
                      className="hidden sm:inline-flex items-center px-1 rounded bg-rose-500/90 text-white text-[8px] font-bold leading-tight shadow-sm"
                      title={`Turun ular ke ${tile.snakeTo}`}
                    >
                      <ArrowDownRight className="w-2.5 h-2.5" />
                      {tile.snakeTo}
                    </span>
                  )}
                </div>

                {/* Bottom-right category icon */}
                <div className="relative z-[5] flex items-end justify-end pr-0.5 pb-0.5">
                  {renderTileBadgeIcon(tile)}
                </div>
              </div>
            );
          })}
        </div>

        {/* SVG Snakes & Ladders Artwork Overlay */}
        <BoardOverlaySVG activeJump={activeJump} />

        {/* Animated Player Pawns Layer */}
        <div className="pointer-events-none absolute inset-0 z-30">
          {players.map((player, idx) => {
            const center = getTileCenterPercent(player.position);
            // Offset slightly when both players stand on the exact same square
            const offsetX = sameTile ? (idx === 0 ? -2.2 : 2.2) : 0;
            const offsetY = sameTile ? (idx === 0 ? 1.8 : -1.8) : 0;
            const isCurrent = currentPlayerIndex === idx;
            const isHopping = hoppingPlayerId === player.id;
            const isGliding = glidingPlayerId === player.id;

            return (
              <div
                key={player.id}
                data-pawn={`p${player.id}`}
                data-position={player.position}
                className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                  isGliding
                    ? 'transition-all duration-700 ease-in-out'
                    : 'transition-all duration-200 ease-out'
                } ${isHopping ? 'animate-pawn-hop' : ''}`}
                style={{
                  left: `${center.x + offsetX}%`,
                  top: `${center.y + offsetY}%`,
                  zIndex: isCurrent ? 35 : 31,
                }}
              >
                <div className="relative flex flex-col items-center">
                  {/* Pulsing ring for active turn pawn */}
                  {isCurrent && (
                    <span className="absolute -inset-1 rounded-full bg-rose-400/40 animate-pulse-ring" />
                  )}
                  <PawnAvatar
                    pawnId={player.pawnId}
                    size="sm"
                    active={isCurrent}
                    labelBadge={`P${player.id}`}
                    className="!w-6 !h-6 sm:!w-8 sm:!h-8 md:!w-9 md:!h-9 !text-xs sm:!text-base md:!text-lg"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Compact Legend Bar beneath the board */}
      <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[10px] sm:text-xs font-semibold text-slate-600">
        <span className="inline-flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-sky-200 border border-sky-400" />
          Truth
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-pink-200 border border-pink-400" />
          Dare
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-purple-200 border border-purple-400" />
          Random
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-amber-200 border border-amber-400" />
          Special
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="text-emerald-600 font-bold">🪜</span>
          Tangga (Naik)
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="text-rose-500 font-bold">🐍</span>
          Ular (Turun)
        </span>
      </div>
    </div>
  );
};
