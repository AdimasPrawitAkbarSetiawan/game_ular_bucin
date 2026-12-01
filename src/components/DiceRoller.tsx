import React from 'react';
import { Dices } from 'lucide-react';
import { Player, ThemeConfig } from '../types/game';
import { PawnAvatar } from './PawnAvatar';

interface DiceRollerProps {
  diceValue: number;
  isRolling: boolean;
  disabled: boolean;
  currentPlayer: Player;
  theme: ThemeConfig;
  statusMessage: string;
  onRoll: () => void;
}

// 3x3 pip positions for dice faces 1..6
const PIP_MAP: Record<number, number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

export const DiceRoller: React.FC<DiceRollerProps> = ({
  diceValue,
  isRolling,
  disabled,
  currentPlayer,
  theme,
  statusMessage,
  onRoll,
}) => {
  const pips = PIP_MAP[diceValue] ?? PIP_MAP[1];

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-3xl border-2 border-rose-100 shadow-lg p-4 sm:p-5">
      {/* Turn indicator header */}
      <div className="flex items-center justify-between gap-2 pb-3.5 mb-3.5 border-b border-rose-100">
        <div className="flex items-center gap-2.5 min-w-0">
          <PawnAvatar pawnId={currentPlayer.pawnId} size="sm" active />
          <div className="min-w-0">
            <div className="text-[11px] font-bold uppercase tracking-wider text-rose-500">
              Giliran Sekarang
            </div>
            <div className="font-display font-bold text-slate-800 text-base sm:text-lg truncate">
              {currentPlayer.name}
            </div>
          </div>
        </div>
        <span className="shrink-0 px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-600 text-xs font-bold">
          Kotak {currentPlayer.position}
        </span>
      </div>

      {/* Dice Visual + Roll CTA */}
      <div className="flex items-center gap-4">
        {/* Physical-style 3D Pastel Die */}
        <div className="relative shrink-0">
          <div
            data-testid="dice-face"
            data-value={diceValue}
            className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-white via-rose-50 to-rose-100 border-2 border-rose-300 shadow-[0_8px_18px_-4px_rgba(225,29,72,0.28),inset_0_2px_4px_rgba(255,255,255,0.9)] p-2.5 grid grid-cols-3 grid-rows-3 gap-1 place-items-center transition-transform ${
              isRolling ? 'animate-dice-roll' : 'hover:scale-105'
            }`}
          >
            {Array.from({ length: 9 }, (_, i) => {
              const hasPip = pips.includes(i);
              return (
                <span
                  key={i}
                  className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-150 ${
                    hasPip
                      ? 'bg-gradient-to-br from-rose-500 to-rose-700 shadow-inner scale-100'
                      : 'scale-0 opacity-0'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Roll Button */}
        <div className="flex-1 min-w-0">
          <button
            type="button"
            onClick={onRoll}
            disabled={disabled}
            data-testid="roll-dice-btn"
            className={`w-full py-3.5 sm:py-4 px-4 rounded-2xl bg-gradient-to-r ${theme.accentGradient} text-white font-display font-bold text-base sm:text-lg shadow-lg shadow-rose-300/50 flex items-center justify-center gap-2 transition-all ${
              disabled
                ? 'opacity-50 cursor-not-allowed scale-100'
                : 'hover:shadow-xl hover:scale-[1.02] active:scale-[0.97]'
            }`}
          >
            <Dices className={`w-5 h-5 ${isRolling ? 'animate-spin' : ''}`} />
            <span>{isRolling ? 'Mengocok...' : 'ROLL DICE'}</span>
          </button>

          <p className="mt-2 text-xs text-slate-600 font-medium text-center leading-snug min-h-[2rem] flex items-center justify-center">
            {statusMessage}
          </p>
        </div>
      </div>
    </div>
  );
};
