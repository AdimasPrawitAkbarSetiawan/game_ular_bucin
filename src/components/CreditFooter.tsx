import React from 'react';
import { Github, Instagram } from 'lucide-react';

export const CreditFooter: React.FC = () => {
  return (
    <footer className="relative z-10 mt-auto w-full py-4 px-4 text-center text-[13px] sm:text-sm text-slate-600/75 border-t border-rose-200/40 bg-white/35 backdrop-blur-[2px]">
      <p className="font-medium leading-snug">
        Game buatan Adimas Prawit Akbar Setiawan
      </p>
      <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[13px] sm:text-sm">
        <a
          href="https://instagram.com/admsakbrr_"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-slate-600/80 hover:text-rose-600 transition-colors duration-200 underline-offset-4 hover:underline"
        >
          <Instagram className="w-3.5 h-3.5 shrink-0" />
          <span>@admsakbrr_</span>
        </a>
        <span className="text-slate-400/70 select-none" aria-hidden="true">
          •
        </span>
        <a
          href="https://github.com/AdimasPrawitAkbarSetiawan"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-slate-600/80 hover:text-rose-600 transition-colors duration-200 underline-offset-4 hover:underline"
        >
          <Github className="w-3.5 h-3.5 shrink-0" />
          <span>GitHub</span>
        </a>
      </div>
    </footer>
  );
};
