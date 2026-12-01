import React from 'react';
import { Trophy, RotateCcw, Home, Heart, MessageCircleHeart, Flame } from 'lucide-react';
import { Player } from '../types/game';
import { PawnAvatar } from './PawnAvatar';

interface WinnerModalProps {
  winner: Player | null;
  players: [Player, Player];
  turnCount: number;
  onPlayAgain: () => void;
  onBackToHome: () => void;
}

const CONFETTI_PIECES = Array.from({ length: 34 }, (_, i) => ({
  left: `${(i * 2.95) % 100}%`,
  delay: `${(i * 0.17) % 3.2}s`,
  duration: `${2.8 + (i % 4) * 0.6}s`,
  color: ['#fb7185', '#f472b6', '#fbbf24', '#38bdf8', '#a78bfa', '#34d399'][i % 6],
  size: i % 3 === 0 ? 11 : 8,
}));

export const WinnerModal: React.FC<WinnerModalProps> = ({
  winner,
  players,
  turnCount,
  onPlayAgain,
  onBackToHome,
}) => {
  if (!winner) return null;

  const totalTruths = players[0].truthsCompleted + players[1].truthsCompleted;
  const totalDares = players[0].daresCompleted + players[1].daresCompleted;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-rose-950/60 backdrop-blur-md overflow-hidden"
      role="dialog"
      aria-modal="true"
      data-testid="winner-modal"
    >
      {/* Confetti celebration overlay */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        {CONFETTI_PIECES.map((c, idx) => (
          <span
            key={idx}
            className="absolute -top-4 rounded-sm animate-confetti-fall"
            style={{
              left: c.left,
              width: c.size,
              height: c.size * 1.4,
              backgroundColor: c.color,
              animationDelay: c.delay,
              animationDuration: c.duration,
            }}
          />
        ))}
      </div>

      {/* Main Winner Card */}
      <div className="relative z-10 w-full max-w-xl max-h-[92vh] overflow-y-auto bg-white rounded-[2.2rem] border-4 border-amber-200 shadow-2xl animate-pop-in text-center">
        <div className="px-6 pt-8 pb-7 bg-gradient-to-br from-rose-500 via-pink-500 to-amber-400 text-white">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/25 backdrop-blur-sm mb-3 animate-bounce-soft">
            <Trophy className="w-9 h-9 text-amber-200 fill-amber-200" />
          </div>

          <div className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-amber-100">
            YOU ARE THE WINNER!
          </div>

          <div className="flex items-center justify-center gap-3 mt-3">
            <PawnAvatar pawnId={winner.pawnId} size="lg" active />
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold drop-shadow-sm">
              {winner.name} 🎉
            </h2>
          </div>

          <p className="mt-4 text-sm sm:text-base text-white/95 font-medium max-w-md mx-auto leading-relaxed">
            &ldquo;Congratulations! You completed 100 little steps together. The best adventure is still ahead of you. ❤️&rdquo;
          </p>
        </div>

        {/* Game Stats */}
        <div className="p-6 sm:p-7 space-y-5">
          <div className="grid grid-cols-3 gap-2.5">
            <div className="p-3 rounded-2xl bg-sky-50 border border-sky-100">
              <MessageCircleHeart className="w-5 h-5 text-sky-500 mx-auto mb-1" />
              <div className="font-display text-2xl font-bold text-sky-900">{totalTruths}</div>
              <div className="text-[11px] font-bold text-sky-700">Total Truth</div>
            </div>
            <div className="p-3 rounded-2xl bg-pink-50 border border-pink-100">
              <Flame className="w-5 h-5 text-pink-500 mx-auto mb-1" />
              <div className="font-display text-2xl font-bold text-pink-900">{totalDares}</div>
              <div className="text-[11px] font-bold text-pink-700">Total Dare</div>
            </div>
            <div className="p-3 rounded-2xl bg-rose-50 border border-rose-100">
              <Heart className="w-5 h-5 text-rose-500 fill-rose-400 mx-auto mb-1" />
              <div className="font-display text-2xl font-bold text-rose-900">{turnCount}</div>
              <div className="text-[11px] font-bold text-rose-700">Total Giliran</div>
            </div>
          </div>

          {/* Per-player breakdown */}
          <div className="grid grid-cols-2 gap-3 text-left">
            {players.map((p) => (
              <div
                key={p.id}
                className={`p-3.5 rounded-2xl border-2 ${
                  p.id === winner.id
                    ? 'bg-amber-50/70 border-amber-300'
                    : 'bg-slate-50 border-slate-100'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <PawnAvatar pawnId={p.pawnId} size="xs" />
                  <span className="font-display font-bold text-slate-800 text-sm truncate">
                    {p.name}
                  </span>
                </div>
                <div className="space-y-0.5 text-xs text-slate-600 font-medium">
                  <div>Posisi akhir: <strong>Kotak {p.position}</strong></div>
                  <div>Truth selesai: <strong>{p.truthsCompleted}</strong></div>
                  <div>Dare selesai: <strong>{p.daresCompleted}</strong></div>
                </div>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={onPlayAgain}
              data-testid="play-again-btn"
              className="flex-1 py-3.5 px-5 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 text-white font-display font-bold text-base shadow-lg hover:shadow-xl hover:scale-[1.01] transition flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-5 h-5" />
              <span>PLAY AGAIN</span>
            </button>
            <button
              type="button"
              onClick={onBackToHome}
              data-testid="back-home-btn"
              className="flex-1 py-3.5 px-5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-display font-bold text-base transition flex items-center justify-center gap-2"
            >
              <Home className="w-5 h-5" />
              <span>BACK TO HOME</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
