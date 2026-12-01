import React from 'react';
import { Sparkles } from 'lucide-react';
import { SPECIAL_META } from '../data/specialChallenges';
import { SpecialNotification } from '../types/game';

interface SpecialEffectModalProps {
  notification: SpecialNotification | null;
  onContinue: () => void;
}

export const SpecialEffectModal: React.FC<SpecialEffectModalProps> = ({
  notification,
  onContinue,
}) => {
  if (!notification) return null;
  const meta = SPECIAL_META[notification.specialType];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      data-testid="special-modal"
    >
      <div className="w-full max-w-md bg-white rounded-[2rem] border-4 border-amber-200 shadow-2xl overflow-hidden animate-pop-in text-center">
        <div className={`px-6 py-8 bg-gradient-to-br ${meta.colorClass} text-white relative`}>
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/25 text-xs font-extrabold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SPECIAL BOX • KOTAK #{notification.tileNumber}</span>
          </div>

          <div className="text-6xl mb-3 animate-bounce-soft">{meta.emoji}</div>

          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
            {notification.title}
          </h2>
          <p className="text-white/90 text-xs sm:text-sm font-semibold mt-1">
            Untuk {notification.playerName}
          </p>
        </div>

        <div className="p-6 space-y-5">
          <p className="text-slate-700 font-medium text-sm sm:text-base leading-relaxed">
            {notification.description}
          </p>

          <button
            type="button"
            onClick={onContinue}
            data-testid="special-continue-btn"
            className={`w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r ${meta.colorClass} text-white font-display font-bold text-base shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition`}
          >
            Aktifkan Efek Spesial! ✨
          </button>
        </div>
      </div>
    </div>
  );
};
