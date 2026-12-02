import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Github, Instagram } from 'lucide-react';
import { ThemeConfig } from '../types/game';
import { soundEngine } from '../utils/soundEngine';

interface WelcomeSplashProps {
  theme: ThemeConfig;
  onFinish: () => void;
}

const FLOATING_EMOJIS = [
  { emoji: '⭐', left: '7%', size: 'text-2xl sm:text-3xl', delay: '0s', duration: '9.5s' },
  { emoji: '❤️', left: '16%', size: 'text-xl sm:text-2xl', delay: '1.8s', duration: '11s' },
  { emoji: '✨', left: '26%', size: 'text-2xl sm:text-3xl', delay: '3.2s', duration: '8.8s' },
  { emoji: '🎮', left: '37%', size: 'text-2xl sm:text-3xl', delay: '0.9s', duration: '10.5s' },
  { emoji: '❤️', left: '51%', size: 'text-xl sm:text-2xl', delay: '2.6s', duration: '9.8s' },
  { emoji: '⭐', left: '63%', size: 'text-2xl sm:text-3xl', delay: '0.4s', duration: '11.2s' },
  { emoji: '✨', left: '75%', size: 'text-xl sm:text-2xl', delay: '2.1s', duration: '9.2s' },
  { emoji: '🎮', left: '85%', size: 'text-2xl sm:text-3xl', delay: '3.7s', duration: '10.2s' },
  { emoji: '❤️', left: '92%', size: 'text-lg sm:text-2xl', delay: '1.2s', duration: '8.6s' },
  { emoji: '⭐', left: '44%', size: 'text-lg sm:text-xl', delay: '4.1s', duration: '10.8s' },
];

export const WelcomeSplash: React.FC<WelcomeSplashProps> = ({ theme, onFinish }) => {
  const [isExiting, setIsExiting] = useState(false);
  const dismissedRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);

  const handleDismiss = useCallback(
    (withClickSound = false) => {
      if (dismissedRef.current) return;
      dismissedRef.current = true;

      if (withClickSound) {
        soundEngine.playClick();
      }

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      setIsExiting(true);
      exitTimerRef.current = window.setTimeout(
        () => {
          onFinish();
        },
        prefersReducedMotion ? 10 : 480
      );
    },
    [onFinish]
  );

  // Auto-advance after 5 seconds if user does not click
  useEffect(() => {
    const autoTimer = window.setTimeout(() => {
      handleDismiss(false);
    }, 5000);

    return () => {
      window.clearTimeout(autoTimer);
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, [handleDismiss]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Layar Sambutan"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-between px-5 py-7 sm:py-10 bg-gradient-to-br ${theme.pageBg} overflow-hidden transition-opacity duration-500 motion-reduce:transition-none ${
        isExiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Floating Background Emojis */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {FLOATING_EMOJIS.map((item, idx) => (
          <span
            key={idx}
            className={`absolute bottom-0 select-none splash-float-emoji ${item.size}`}
            style={{
              left: item.left,
              animationDelay: item.delay,
              animationDuration: item.duration,
            }}
          >
            {item.emoji}
          </span>
        ))}
      </div>

      {/* Top Spacer / Soft Pill */}
      <div
        className="relative z-10 splash-fade-up"
        style={{ animationDelay: '0.05s' }}
      >
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-rose-200/80 shadow-sm text-rose-600 text-xs sm:text-sm font-bold">
          <span>❤️</span>
          <span>Our Little Adventure</span>
        </span>
      </div>

      {/* Center Welcome Content */}
      <div className="relative z-10 max-w-2xl w-full text-center flex flex-col items-center my-auto px-2">
        {/* Line 1: Main Headline */}
        <h1
          className="splash-fade-up font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight text-slate-800"
          style={{ animationDelay: '0.12s' }}
        >
          <span className="bg-gradient-to-r from-rose-600 via-pink-500 to-rose-400 bg-clip-text text-transparent">
            Selamat Datang di Game Buatan Adimas
          </span>{' '}
          <span
            className="inline-block splash-wave"
            role="img"
            aria-label="melambai"
          >
            👋
          </span>
        </h1>

        {/* Line 2: Elegant Creator Signature */}
        <div
          className="splash-fade-in mt-5 sm:mt-6 px-6 py-3.5 rounded-2xl bg-rose-950/65 backdrop-blur-md border border-white/20 shadow-sm flex flex-col items-center text-center"
          style={{ animationDelay: '0.45s' }}
        >
          <span
            className="block w-[40px] h-[2px] rounded-full bg-white/50 mb-3"
            aria-hidden="true"
          />
          <div className="flex flex-col items-center gap-0.5">
            <span className="uppercase tracking-[0.2em] text-[12px] sm:text-[13px] font-medium text-white opacity-70 leading-tight">
              DIBUAT OLEH
            </span>
            <p className="font-semibold text-[18px] sm:text-[19px] md:text-[20px] text-white leading-snug max-w-[290px] sm:max-w-md md:max-w-none md:whitespace-nowrap">
              Mikuwuww Games by Adimas Prawit Akbar Setiawan
            </p>
          </div>
        </div>

        {/* Line 3: Pulsing CTA Button */}
        <div
          className="splash-fade-up mt-8 sm:mt-10"
          style={{ animationDelay: '0.72s' }}
        >
          <button
            type="button"
            onClick={() => handleDismiss(true)}
            className={`splash-btn-pulse inline-flex items-center justify-center gap-2.5 px-8 sm:px-10 py-4 rounded-2xl bg-gradient-to-r ${theme.accentGradient} text-white font-display font-bold text-lg sm:text-xl hover:brightness-105 active:scale-95 transition`}
          >
            <span>Mulai Main 🎮</span>
          </button>
        </div>

        {/* Subtle Auto-Continue Hint */}
        <p
          className="splash-fade-up mt-4 text-xs text-slate-500/75 font-medium"
          style={{ animationDelay: '0.95s' }}
        >
          Otomatis masuk ke menu awal dalam 5 detik…
        </p>
      </div>

      {/* Bottom Creator Links */}
      <div
        className="relative z-10 splash-fade-up flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[13px] sm:text-sm text-slate-600/80"
        style={{ animationDelay: '0.88s' }}
      >
        <a
          href="https://instagram.com/admsakbrr_"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/65 hover:bg-white border border-rose-200/70 text-slate-600 hover:text-rose-600 transition-colors duration-200 shadow-sm"
        >
          <Instagram className="w-3.5 h-3.5 shrink-0" />
          <span>@admsakbrr_</span>
        </a>
        <a
          href="https://github.com/AdimasPrawitAkbarSetiawan"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/65 hover:bg-white border border-rose-200/70 text-slate-600 hover:text-rose-600 transition-colors duration-200 shadow-sm"
        >
          <Github className="w-3.5 h-3.5 shrink-0" />
          <span>GitHub</span>
        </a>
      </div>
    </div>
  );
};
