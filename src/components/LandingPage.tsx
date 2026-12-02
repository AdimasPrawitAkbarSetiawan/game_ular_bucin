import React from 'react';
import {
  BookOpen,
  Heart,
  Play,
  Settings,
  Sparkles,
  PlusCircle,
  Check,
} from 'lucide-react';
import { GAME_MODES, PAWN_OPTIONS } from '../data/themes';
import { GameMode, ThemeConfig } from '../types/game';
import { CoupleIllustration } from './CoupleIllustration';
import { PawnAvatar } from './PawnAvatar';

interface LandingPageProps {
  player1Name: string;
  player1Pawn: string;
  player2Name: string;
  player2Pawn: string;
  mode: GameMode;
  customCount: number;
  theme: ThemeConfig;
  onChangePlayer1Name: (val: string) => void;
  onChangePlayer1Pawn: (id: string) => void;
  onChangePlayer2Name: (val: string) => void;
  onChangePlayer2Pawn: (id: string) => void;
  onChangeMode: (mode: GameMode) => void;
  onStartGame: () => void;
  onOpenHowToPlay: () => void;
  onOpenSettings: () => void;
  onOpenCustomQuestions: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  player1Name,
  player1Pawn,
  player2Name,
  player2Pawn,
  mode,
  customCount,
  theme,
  onChangePlayer1Name,
  onChangePlayer1Pawn,
  onChangePlayer2Name,
  onChangePlayer2Pawn,
  onChangeMode,
  onStartGame,
  onOpenHowToPlay,
  onOpenSettings,
  onOpenCustomQuestions,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStartGame();
  };

  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col items-center justify-center px-4 py-8 sm:py-10">
      <div className="w-full max-w-5xl">
        {/* Top bar quick actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur border border-rose-200/80 shadow-sm text-rose-600 text-xs sm:text-sm font-semibold">
            <Heart className="w-4 h-4 fill-rose-500 text-rose-500 animate-pulse" />
            <span>Couple Edition • 100 Kotak • Offline Ready</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCustomQuestions}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/85 hover:bg-white text-rose-700 border border-rose-200 shadow-sm text-xs sm:text-sm font-semibold transition hover:-translate-y-0.5"
            >
              <PlusCircle className="w-4 h-4 text-rose-500" />
              <span>Custom</span>
              {customCount > 0 && (
                <span className="ml-0.5 px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px]">
                  {customCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={onOpenHowToPlay}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/85 hover:bg-white text-slate-700 border border-rose-200 shadow-sm text-xs sm:text-sm font-semibold transition hover:-translate-y-0.5"
            >
              <BookOpen className="w-4 h-4 text-rose-500" />
              <span>HOW TO PLAY</span>
            </button>
            <button
              type="button"
              onClick={onOpenSettings}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/85 hover:bg-white text-slate-700 border border-rose-200 shadow-sm text-xs sm:text-sm font-semibold transition hover:-translate-y-0.5"
            >
              <Settings className="w-4 h-4 text-rose-500" />
              <span>SETTINGS</span>
            </button>
          </div>
        </div>

        {/* Hero + Setup Main Card */}
        <div className="bg-white/85 backdrop-blur-md rounded-[2rem] border-2 border-white shadow-[0_20px_60px_-15px_rgba(225,29,72,0.18)] overflow-hidden">
          {/* Romantic Hero Header */}
          <div className="relative px-6 pt-8 pb-6 sm:px-10 bg-gradient-to-br from-rose-50/90 via-pink-50/70 to-amber-50/70 border-b border-rose-100 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-rose-200 text-rose-600 text-xs sm:text-sm font-bold shadow-sm mb-3">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Let&apos;s Play Together ❤️</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl md:text-[3.25rem] font-bold tracking-tight leading-tight bg-gradient-to-r from-rose-600 via-pink-500 to-rose-400 bg-clip-text text-transparent drop-shadow-sm">
              Love Ladders: Truth or Dare
            </h1>

            <p className="mt-2 text-rose-700/80 font-medium italic text-base sm:text-lg">
              100 Steps, Countless Memories.
            </p>

            <div className="flex justify-center mt-3">
              <CoupleIllustration className="w-56 h-40 sm:w-64 sm:h-44 animate-float-slow" />
            </div>
          </div>

          {/* Form Setup */}
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 lg:p-10 space-y-8">
            {/* Players Setup Grid */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-rose-100 text-rose-600 font-bold text-sm">
                  1
                </span>
                <h2 className="font-display text-lg sm:text-xl font-bold text-slate-800">
                  Kenalan Dulu Yuk — Nama &amp; Pion Pasangan
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Player 1 Card */}
                <div className="p-5 rounded-2xl bg-gradient-to-br from-rose-50/90 to-white border-2 border-rose-100 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <label
                      htmlFor="p1-name"
                      className="text-sm font-bold text-rose-700 flex items-center gap-2"
                    >
                      <span className="px-2.5 py-0.5 rounded-full bg-rose-500 text-white text-xs">
                        Player 1
                      </span>
                      <span>Pemain Pertama</span>
                    </label>
                    <PawnAvatar pawnId={player1Pawn} size="sm" active />
                  </div>

                  <input
                    id="p1-name"
                    type="text"
                    maxLength={18}
                    value={player1Name}
                    onChange={(e) => onChangePlayer1Name(e.target.value)}
                    placeholder="Masukkan nama Player 1..."
                    className="w-full px-4 py-2.5 rounded-xl bg-white border-2 border-rose-200 focus:border-rose-400 focus:ring-4 focus:ring-rose-100 outline-none text-slate-800 font-semibold transition"
                  />

                  <p className="mt-3.5 mb-2 text-xs font-semibold text-slate-500">
                    Pilih Karakter / Warna Pion:
                  </p>
                  <div className="grid grid-cols-4 gap-2">
                    {PAWN_OPTIONS.map((opt) => {
                      const selected = player1Pawn === opt.id;
                      const usedByOther = player2Pawn === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onChangePlayer1Pawn(opt.id)}
                          disabled={usedByOther}
                          className={`relative flex flex-col items-center justify-center p-2 rounded-xl border-2 transition ${
                            selected
                              ? 'border-rose-500 bg-rose-50 shadow-sm scale-[1.03]'
                              : usedByOther
                              ? 'border-slate-100 bg-slate-50 opacity-40 cursor-not-allowed'
                              : 'border-slate-100 bg-white hover:border-rose-200 hover:bg-rose-50/40'
                          }`}
                          title={usedByOther ? 'Dipakai Player 2' : opt.label}
                        >
                          <span className="text-xl leading-none">{opt.emoji}</span>
                          <span
                            className="w-3 h-3 rounded-full mt-1 border border-white shadow-sm"
                            style={{ backgroundColor: opt.color }}
                          />
                          {selected && (
                            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-rose-500 text-white flex items-center justify-center">
                              <Check className="w-2.5 h-2.5 stroke-[3]" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Player 2 Card */}
                <div className="p-5 rounded-2xl bg-gradient-to-br from-sky-50/80 to-white border-2 border-sky-100 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <label
                      htmlFor="p2-name"
                      className="text-sm font-bold text-sky-700 flex items-center gap-2"
                    >
                      <span className="px-2.5 py-0.5 rounded-full bg-sky-500 text-white text-xs">
                        Player 2
                      </span>
                      <span>Pemain Kedua</span>
                    </label>
                    <PawnAvatar pawnId={player2Pawn} size="sm" active />
                  </div>

                  <input
                    id="p2-name"
                    type="text"
                    maxLength={18}
                    value={player2Name}
                    onChange={(e) => onChangePlayer2Name(e.target.value)}
                    placeholder="Masukkan nama Player 2..."
                    className="w-full px-4 py-2.5 rounded-xl bg-white border-2 border-sky-200 focus:border-sky-400 focus:ring-4 focus:ring-sky-100 outline-none text-slate-800 font-semibold transition"
                  />

                  <p className="mt-3.5 mb-2 text-xs font-semibold text-slate-500">
                    Pilih Karakter / Warna Pion:
                  </p>
                  <div className="grid grid-cols-4 gap-2">
                    {PAWN_OPTIONS.map((opt) => {
                      const selected = player2Pawn === opt.id;
                      const usedByOther = player1Pawn === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onChangePlayer2Pawn(opt.id)}
                          disabled={usedByOther}
                          className={`relative flex flex-col items-center justify-center p-2 rounded-xl border-2 transition ${
                            selected
                              ? 'border-sky-500 bg-sky-50 shadow-sm scale-[1.03]'
                              : usedByOther
                              ? 'border-slate-100 bg-slate-50 opacity-40 cursor-not-allowed'
                              : 'border-slate-100 bg-white hover:border-sky-200 hover:bg-sky-50/40'
                          }`}
                          title={usedByOther ? 'Dipakai Player 1' : opt.label}
                        >
                          <span className="text-xl leading-none">{opt.emoji}</span>
                          <span
                            className="w-3 h-3 rounded-full mt-1 border border-white shadow-sm"
                            style={{ backgroundColor: opt.color }}
                          />
                          {selected && (
                            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-sky-500 text-white flex items-center justify-center">
                              <Check className="w-2.5 h-2.5 stroke-[3]" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Game Mode Selection */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-rose-100 text-rose-600 font-bold text-sm">
                  2
                </span>
                <h2 className="font-display text-lg sm:text-xl font-bold text-slate-800">
                  Pilih Mode Permainan
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {GAME_MODES.map((m) => {
                  const isSelected = mode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => onChangeMode(m.id)}
                      className={`text-left p-4 rounded-2xl border-2 transition-all relative ${
                        isSelected
                          ? 'border-rose-500 bg-rose-50/80 shadow-md -translate-y-0.5 ring-4 ring-rose-100'
                          : 'border-slate-100 bg-white hover:border-rose-200 hover:bg-rose-50/30'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-2xl">{m.emoji}</span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            isSelected
                              ? 'bg-rose-500 text-white'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {m.badge}
                        </span>
                      </div>
                      <div className="font-display font-bold text-slate-800 text-base">
                        {m.name}
                      </div>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        {m.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
              <button
                type="submit"
                className={`w-full sm:w-auto min-w-[240px] inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r ${theme.accentGradient} text-white font-display font-bold text-lg shadow-lg shadow-rose-300/60 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition`}
              >
                <Play className="w-5 h-5 fill-white" />
                <span>START GAME</span>
              </button>

              <div className="flex items-center gap-2.5 w-full sm:w-auto justify-center">
                <button
                  type="button"
                  onClick={onOpenHowToPlay}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-sm border border-rose-200 transition"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>HOW TO PLAY</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenSettings}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-sm border border-slate-200 transition"
                >
                  <Settings className="w-4 h-4" />
                  <span>SETTINGS</span>
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Footer subtle credit */}
        <p className="text-center text-xs text-rose-700/60 mt-5 font-medium">
          208+ Pertanyaan Truth &amp; Dare • 16 Kotak Ular &amp; Tangga • 100% Bisa Dimainkan Offline ❤️
        </p>
      </div>
    </div>
  );
};
