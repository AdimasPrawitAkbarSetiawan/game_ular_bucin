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
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-between px-5 py-5 sm:py-8 bg-gradient-to-br ${theme.pageBg} overflow-y-auto overflow-x-hidden transition-opacity duration-500 motion-reduce:transition-none ${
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
          <span>Love Ladders: Truth or Dare</span>
        </span>
      </div>

      {/* Center Welcome Content */}
      <div className="relative z-10 max-w-3xl w-full text-center flex flex-col items-center my-auto px-2 py-3">
        {/* Cute Animated Illustration: Happy Couple + Cute Snake + Love Ladder */}
        <div
          className="splash-fade-up mb-3 sm:mb-4 w-full max-w-[340px] sm:max-w-[400px]"
          style={{ animationDelay: '0.06s' }}
        >
          <svg
            viewBox="0 0 380 135"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto drop-shadow-sm"
            role="img"
            aria-label="Animasi ular lucu dan pasangan bahagia"
          >
            {/* Soft ground shadow */}
            <ellipse cx="190" cy="122" rx="158" ry="10" fill="#FECDD3" fillOpacity="0.55" />

            {/* LEFT: Cute Pastel Animated Snake */}
            <g className="splash-snake-slither">
              {/* Cute curvy snake body */}
              <path
                d="M36 112 C22 100, 30 82, 48 80 C66 78, 72 62, 56 52 C44 45, 50 32, 66 34"
                stroke="#059669"
                strokeWidth="17"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M36 112 C22 100, 30 82, 48 80 C66 78, 72 62, 56 52 C44 45, 50 32, 66 34"
                stroke="#34D399"
                strokeWidth="12.5"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M36 112 C22 100, 30 82, 48 80 C66 78, 72 62, 56 52 C44 45, 50 32, 66 34"
                stroke="#D1FAE5"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeDasharray="4 11"
                fill="none"
              />
              {/* Cute snake head */}
              <g transform="translate(72 34)">
                {/* Tiny playful forked tongue */}
                <path
                  d="M12 2 L20 2 M20 2 L24 -1.5 M20 2 L24 5.5"
                  stroke="#F43F5E"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <ellipse cx="0" cy="0" rx="14" ry="11.5" fill="#34D399" stroke="#059669" strokeWidth="2.5" />
                {/* Cute rosy cheeks */}
                <circle cx="4" cy="5.5" r="2.6" fill="#FDA4AF" />
                <circle cx="-5" cy="5.5" r="2.6" fill="#FDA4AF" />
                {/* Sparkly eyes */}
                <circle cx="-3.5" cy="-2" r="3.4" fill="#FFFFFF" />
                <circle cx="5" cy="-2" r="3.4" fill="#FFFFFF" />
                <circle cx="-2.8" cy="-2" r="1.9" fill="#1E293B" />
                <circle cx="5.7" cy="-2" r="1.9" fill="#1E293B" />
                <circle cx="-2.2" cy="-2.8" r="0.7" fill="#FFFFFF" />
                <circle cx="6.3" cy="-2.8" r="0.7" fill="#FFFFFF" />
                {/* Cute tiny smile */}
                <path d="M-2 4.2 Q1 6.8 4 4.2" stroke="#065F46" strokeWidth="1.7" strokeLinecap="round" />
                {/* Tiny pink bow/heart on head */}
                <path
                  d="M0 -13 C0 -15.5 -3.5 -17 -5 -15 C-6.5 -13 -3.5 -9.5 0 -7 C3.5 -9.5 6.5 -13 5 -15 C3.5 -17 0 -15.5 0 -13Z"
                  fill="#FB7185"
                />
              </g>
            </g>

            {/* CENTER: Happy Couple Holding Hands */}
            <g className="splash-couple-happy">
              {/* Soft warm halo behind couple */}
              <circle cx="190" cy="68" r="52" fill="#FFE4E6" fillOpacity="0.65" />

              {/* Partner 1 (Left) */}
              <g>
                <path d="M138 120 C138 94 148 84 163 84 C177 84 185 95 185 120 Z" fill="#60A5FA" />
                <path d="M154 84 Q163 91 172 84" stroke="#EFF6FF" strokeWidth="3" strokeLinecap="round" />
                <circle cx="162" cy="57" r="22" fill="#3B2F2F" />
                <circle cx="163" cy="62" r="19" fill="#FDE1D3" />
                <path
                  d="M144 58 C144 44 155 38 166 39 C176 40 182 48 181 59 C175 52 167 49 157 52 C151 53 147 56 144 58Z"
                  fill="#3B2F2F"
                />
                {/* Rosy cheeks */}
                <ellipse cx="152" cy="67" rx="3.8" ry="2.2" fill="#FDA4AF" opacity="0.8" />
                <ellipse cx="173" cy="67" rx="3.8" ry="2.2" fill="#FDA4AF" opacity="0.8" />
                {/* Joyful smiling eyes */}
                <path d="M154 61 Q156.5 57.5 159 61" stroke="#3B2F2F" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M166 61 Q168.5 57.5 171 61" stroke="#3B2F2F" strokeWidth="2.2" strokeLinecap="round" />
                {/* Happy big smile */}
                <path d="M158 69 Q163 75 168 69" stroke="#BE123C" strokeWidth="2.1" strokeLinecap="round" fill="#FDA4AF" fillOpacity="0.35" />
                {/* Reaching hand */}
                <path d="M178 96 Q187 104 190 102" stroke="#60A5FA" strokeWidth="8.5" strokeLinecap="round" />
              </g>

              {/* Partner 2 (Right) */}
              <g>
                <path
                  d="M196 60 C195 42 205 34 218 35 C232 36 241 49 240 72 C239 87 235 95 230 98 L200 97 C196 89 195 74 196 60Z"
                  fill="#4A2C2A"
                />
                <path d="M195 120 C196 95 205 84 218 84 C232 84 242 94 242 120 Z" fill="#FB7185" />
                <circle cx="218" cy="94" r="3" fill="#FFF1F2" />
                <circle cx="218" cy="63" r="18.5" fill="#FFE4D6" />
                <path
                  d="M200 59 C201 46 211 39 221 40 C231 41 237 49 236 60 C230 53 221 51 211 53 C206 54 202 57 200 59Z"
                  fill="#4A2C2A"
                />
                <rect x="226" y="47" width="8" height="3.5" rx="1.75" transform="rotate(20 226 47)" fill="#FBBF24" />
                {/* Rosy cheeks */}
                <ellipse cx="207" cy="68" rx="3.8" ry="2.2" fill="#FB7185" opacity="0.7" />
                <ellipse cx="228" cy="68" rx="3.8" ry="2.2" fill="#FB7185" opacity="0.7" />
                {/* Joyful smiling eyes */}
                <path d="M209 62 Q211.5 58.5 214 62" stroke="#4A2C2A" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M221 62 Q223.5 58.5 226 62" stroke="#4A2C2A" strokeWidth="2.2" strokeLinecap="round" />
                {/* Happy big smile */}
                <path d="M213 70 Q218 76 223 70" stroke="#BE123C" strokeWidth="2.1" strokeLinecap="round" fill="#FDA4AF" fillOpacity="0.35" />
                {/* Reaching hand */}
                <path d="M202 96 Q193 104 190 102" stroke="#FB7185" strokeWidth="8.5" strokeLinecap="round" />
              </g>

              {/* Joined hands */}
              <circle cx="190" cy="102" r="4.5" fill="#FDE1D3" />
            </g>

            {/* Popping Hearts above Couple */}
            <g className="splash-heart-pop">
              <path
                d="M190 22 C190 16.5 182.5 13 179 17.5 C175.5 22 182.5 29 190 34.5 C197.5 29 204.5 22 201 17.5 C197.5 13 190 16.5 190 22Z"
                fill="#F43F5E"
              />
              <path
                d="M164 16 C164 13.5 160.5 12 159 14 C157.5 16 160.5 19 164 21.5 C167.5 19 170.5 16 169 14 C167.5 12 164 13.5 164 16Z"
                fill="#F472B6"
                opacity="0.85"
              />
              <path
                d="M217 17 C217 14.5 213.5 13 212 15 C210.5 17 213.5 20 217 22.5 C220.5 20 223.5 17 222 15 C220.5 13 217 14.5 217 17Z"
                fill="#FB923C"
                opacity="0.85"
              />
            </g>

            {/* RIGHT: Cute Pastel Love Ladder */}
            <g className="splash-ladder-sway">
              <g transform="translate(306 26) rotate(10)">
                <line x1="6" y1="6" x2="6" y2="88" stroke="#D97706" strokeWidth="6.5" strokeLinecap="round" />
                <line x1="6" y1="6" x2="6" y2="88" stroke="#FBBF24" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="34" y1="6" x2="34" y2="88" stroke="#D97706" strokeWidth="6.5" strokeLinecap="round" />
                <line x1="34" y1="6" x2="34" y2="88" stroke="#FBBF24" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="6" y1="20" x2="34" y2="20" stroke="#D97706" strokeWidth="5.5" strokeLinecap="round" />
                <line x1="6" y1="20" x2="34" y2="20" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" />
                <line x1="6" y1="38" x2="34" y2="38" stroke="#D97706" strokeWidth="5.5" strokeLinecap="round" />
                <line x1="6" y1="38" x2="34" y2="38" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" />
                <line x1="6" y1="56" x2="34" y2="56" stroke="#D97706" strokeWidth="5.5" strokeLinecap="round" />
                <line x1="6" y1="56" x2="34" y2="56" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" />
                <line x1="6" y1="74" x2="34" y2="74" stroke="#D97706" strokeWidth="5.5" strokeLinecap="round" />
                <line x1="6" y1="74" x2="34" y2="74" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" />
                {/* Cute heart charm on top of ladder */}
                <path
                  d="M20 4 C20 0 14.5 -2.5 12 1 C9.5 4.5 14.5 9.5 20 13.5 C25.5 9.5 30.5 4.5 28 1 C25.5 -2.5 20 0 20 4Z"
                  fill="#FB7185"
                />
              </g>
            </g>
          </svg>
        </div>

        {/* Line 1: Main Headline */}
        <h1
          className="splash-fade-up font-display text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-slate-800"
          style={{ animationDelay: '0.14s' }}
        >
          <span className="bg-gradient-to-r from-rose-600 via-pink-500 to-rose-400 bg-clip-text text-transparent">
            Selamat Datang di Game Love Ladders: Truth or Dare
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
