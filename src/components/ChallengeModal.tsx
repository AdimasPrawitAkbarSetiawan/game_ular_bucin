import React from 'react';
import {
  CheckCircle2,
  SkipForward,
  RefreshCw,
  MessageCircleHeart,
  Flame,
  HeartHandshake,
  Lock,
  MapPin,
} from 'lucide-react';
import { ActiveChallenge } from '../types/game';

interface ChallengeModalProps {
  challenge: ActiveChallenge | null;
  onDone: () => void;
  onSkip: () => void;
  onNextQuestion: () => void;
}

export const ChallengeModal: React.FC<ChallengeModalProps> = ({
  challenge,
  onDone,
  onSkip,
  onNextQuestion,
}) => {
  if (!challenge) return null;

  const isTruth = challenge.type === 'truth';
  const isDare = challenge.type === 'dare';
  const isCouple = challenge.type === 'couple';

  const headerGradient = isTruth
    ? 'from-sky-500 via-blue-500 to-indigo-500'
    : isDare
    ? 'from-rose-500 via-pink-500 to-fuchsia-500'
    : isCouple
    ? 'from-fuchsia-500 via-pink-500 to-rose-500'
    : 'from-amber-500 via-orange-500 to-rose-500';

  const badgeLabel =
    challenge.mode === 'double_dare'
      ? `DOUBLE DARE (${challenge.stepIndex}/${challenge.totalSteps})`
      : isTruth
      ? 'TRUTH'
      : isDare
      ? 'DARE'
      : isCouple
      ? 'COUPLE CHALLENGE'
      : 'SECRET BOX';

  const TypeIcon = isTruth
    ? MessageCircleHeart
    : isDare
    ? Flame
    : isCouple
    ? HeartHandshake
    : Lock;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="challenge-modal-title"
      data-testid="challenge-modal"
    >
      <div className="w-full max-w-lg bg-white rounded-[2rem] border-4 border-white shadow-[0_25px_70px_-15px_rgba(225,29,72,0.4)] overflow-hidden animate-pop-in">
        {/* Top colorful card header */}
        <div className={`relative px-6 pt-6 pb-7 bg-gradient-to-r ${headerGradient} text-white`}>
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-extrabold tracking-wide">
              <TypeIcon className="w-4 h-4" />
              <span>{badgeLabel}</span>
            </span>

            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/15 text-xs font-bold">
              <MapPin className="w-3.5 h-3.5" />
              <span>Kotak #{challenge.tileNumber}</span>
            </span>
          </div>

          <h2 id="challenge-modal-title" className="font-display text-2xl sm:text-3xl font-bold leading-tight">
            {isCouple
              ? `${challenge.playerName} & ${challenge.partnerName}`
              : `Giliran ${challenge.playerName}`}
          </h2>
          <p className="text-white/90 text-xs sm:text-sm font-semibold mt-1">
            Kategori: {challenge.category}
          </p>
        </div>

        {/* Question / Dare Content Body */}
        <div className="px-6 py-7 sm:px-8 sm:py-8 text-center">
          <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-rose-50/70 via-white to-amber-50/50 border-2 border-rose-100 shadow-inner min-h-[120px] flex items-center justify-center">
            <p
              data-testid="challenge-text"
              className="font-display text-lg sm:text-xl font-semibold text-slate-800 leading-relaxed"
            >
              “{challenge.text}”
            </p>
          </div>

          {challenge.mode === 'double_dare' && challenge.stepIndex === 1 && (
            <p className="mt-3 text-xs font-bold text-rose-500">
              ⚡ Selesaikan Dare pertama dulu, lalu lanjut ke Dare kedua!
            </p>
          )}

          {/* Action Buttons: DONE, SKIP, NEXT QUESTION */}
          <div className="mt-6 space-y-2.5">
            <button
              type="button"
              onClick={onDone}
              data-testid="challenge-done-btn"
              className={`w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r ${headerGradient} text-white font-display font-bold text-base sm:text-lg shadow-lg hover:shadow-xl hover:scale-[1.01] active:scale-[0.98] transition flex items-center justify-center gap-2`}
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>
                {challenge.mode === 'double_dare' && challenge.stepIndex === 1
                  ? 'DONE — LANJUT DARE #2'
                  : 'DONE'}
              </span>
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={onNextQuestion}
                data-testid="challenge-next-btn"
                className="py-3 px-4 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition"
              >
                <RefreshCw className="w-4 h-4" />
                <span>NEXT QUESTION</span>
              </button>

              <button
                type="button"
                onClick={onSkip}
                data-testid="challenge-skip-btn"
                className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition"
              >
                <SkipForward className="w-4 h-4" />
                <span>SKIP</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
