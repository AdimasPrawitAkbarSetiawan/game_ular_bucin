/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fredoka"', '"Nunito"', 'ui-rounded', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', '"Nunito"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'float-heart': 'floatHeart 10s linear infinite',
        'bounce-soft': 'bounceSoft 2s ease-in-out infinite',
        'pop-in': 'popIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'dice-roll': 'diceRoll 0.45s ease-in-out infinite',
        'pulse-ring': 'pulseRing 1.8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'confetti-fall': 'confettiFall 3.5s linear infinite',
        'wiggle': 'wiggle 0.5s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        floatHeart: {
          '0%': { transform: 'translateY(110vh) scale(0.7) rotate(0deg)', opacity: '0' },
          '15%': { opacity: '0.55' },
          '85%': { opacity: '0.45' },
          '100%': { transform: 'translateY(-12vh) scale(1.1) rotate(25deg)', opacity: '0' },
        },
        bounceSoft: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        popIn: {
          '0%': { transform: 'scale(0.82)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        diceRoll: {
          '0%': { transform: 'rotate(0deg) scale(1)' },
          '25%': { transform: 'rotate(90deg) scale(1.12)' },
          '50%': { transform: 'rotate(180deg) scale(0.95)' },
          '75%': { transform: 'rotate(270deg) scale(1.12)' },
          '100%': { transform: 'rotate(360deg) scale(1)' },
        },
        pulseRing: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.85' },
          '50%': { transform: 'scale(1.15)', opacity: '0.4' },
        },
        confettiFall: {
          '0%': { transform: 'translateY(-10vh) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(110vh) rotate(720deg)', opacity: '0.2' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-4deg)' },
          '50%': { transform: 'rotate(4deg)' },
        },
      },
    },
  },
  plugins: [],
};
