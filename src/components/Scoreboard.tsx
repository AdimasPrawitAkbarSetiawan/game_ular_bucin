import React from 'react';
import { Flame, MessageCircleHeart, Sparkles, Dices } from 'lucide-react';
import { GAME_MODES } from '../data/themes';
import { GameMode, Player } from '../types/game';
import { PawnAvatar } from './PawnAvatar';

interface ScoreboardProps {
  players: [Player, Player];
  currentPlayerIndex: 0 | 1;
  lastDice: number | null;
  mode: GameMode;
  turnCount: number;
}

export const Scoreboard: React.FC<ScoreboardProps> = ({
  players,
  currentPlayerIndex,
  lastDice,
  mode,
  turnCount,
}) => {
  const modeInfo = GAME_MODES.find((m) => m.id === mode) ?? GAME_MODES[0];

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-3xl border-2 border-rose-100 shadow-lg p-4 sm:p-5 space-y-4">
      {/* Scoreboard Top Info */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="font-display font-bold text-slate-800 text-base sm:text-lg flex items-center gap-1.5">
            <span>Scoreboard</span>
            <span>💕</span>
          </h2>
          <p className="text-[11px] text-slate-500 font-medium">
            {modeInfo.emoji} {modeInfo.name} • Giliran #{turnCount}
          </p>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-100 text-rose-700 text-xs font-bold">
          <Dices className="w-4 h-4 text-rose-500" />
          <span>Dadu: {lastDice ?? '-'}</span>
        </div>
      </div>

      {/* Player Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
        {players.map((player, idx) => {
          const isTurn = currentPlayerIndex === idx;
          const progress = Math.min(100, Math.max(0, player.position));

          return (
            <div
              key={player.id}
              data-testid={`player-card-${player.id}`}
              className={`relative p-3.5 rounded-2xl border-2 transition-all duration-300 ${
                isTurn
                  ? 'bg-gradient-to-br from-rose-50 via-pink-50/60 to-white border-rose-400 shadow-md ring-2 ring-rose-100'
                  : 'bg-slate-50/70 border-slate-100'
              }`}
            >
              {/* Active turn ribbon */}
              {isTurn && (
                <span className="absolute -top-2.5 right-3 px-2.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-bold shadow-sm">
                  Giliran Bermain ✨
                </span>
              )}

              <div className="flex items-center gap-3">
                <PawnAvatar
                  pawnId={player.pawnId}
                  size="md"
                  active={isTurn}
                  labelBadge={`P${player.id}`}
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-slate-800 text-sm sm:text-base truncate">
                      {player.name}
                    </span>
                    <span className="shrink-0 text-xs font-extrabold text-rose-600 bg-white px-2 py-0.5 rounded-lg border border-rose-100 shadow-sm">
                      Kotak {player.position}
                    </span>
                  </div>

                  {/* Progress bar toward 100 */}
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 mb-1">
                      <span>Progress ke 100</span>
                      <span className="text-rose-600">{progress}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-rose-100/90 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-rose-400 via-pink-500 to-amber-400 transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Player stats */}
              <div className="mt-3 pt-2.5 border-t border-rose-100/80 grid grid-cols-3 gap-1.5 text-center">
                <div className="px-2 py-1 rounded-xl bg-sky-50 border border-sky-100">
                  <div className="flex items-center justify-center gap-1 text-[10px] font-bold text-sky-700">
                    <MessageCircleHeart className="w-3 h-3" />
                    <span>Truth</span>
                  </div>
                  <div className="font-display font-bold text-sm text-sky-900">
                    {player.truthsCompleted}
                  </div>
                </div>
                <div className="px-2 py-1 rounded-xl bg-pink-50 border border-pink-100">
                  <div className="flex items-center justify-center gap-1 text-[10px] font-bold text-pink-700">
                    <Flame className="w-3 h-3" />
                    <span>Dare</span>
                  </div>
                  <div className="font-display font-bold text-sm text-pink-900">
                    {player.daresCompleted}
                  </div>
                </div>
                <div className="px-2 py-1 rounded-xl bg-amber-50 border border-amber-100">
                  <div className="flex items-center justify-center gap-1 text-[10px] font-bold text-amber-700">
                    <Sparkles className="w-3 h-3" />
                    <span>Special</span>
                  </div>
                  <div className="font-display font-bold text-sm text-amber-900">
                    {player.specialsTriggered}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
