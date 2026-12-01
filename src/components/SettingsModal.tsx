import React from 'react';
import {
  X,
  Volume2,
  VolumeX,
  Music,
  RotateCcw,
  Home,
  Palette,
  PlusCircle,
} from 'lucide-react';
import { THEMES } from '../data/themes';
import { GameSettings, ThemeId } from '../types/game';

interface SettingsModalProps {
  isOpen: boolean;
  isInGame: boolean;
  settings: GameSettings;
  onUpdateSettings: (next: GameSettings) => void;
  onRestartGame?: () => void;
  onBackToHome?: () => void;
  onOpenCustomQuestions: () => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  isInGame,
  settings,
  onUpdateSettings,
  onRestartGame,
  onBackToHome,
  onOpenCustomQuestions,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-3xl border-2 border-rose-100 shadow-2xl animate-pop-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-rose-50 to-pink-50 border-b border-rose-100">
          <h2 id="settings-title" className="font-display text-2xl font-bold text-rose-700">
            Pengaturan ⚙️
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-white hover:bg-rose-100 text-rose-600 shadow-sm transition"
            aria-label="Tutup Pengaturan"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Audio controls */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Suara &amp; Musik
            </h3>

            {/* Sound Toggle */}
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-rose-50/60 border border-rose-100">
              <div className="flex items-center gap-3">
                {settings.soundEnabled ? (
                  <Volume2 className="w-5 h-5 text-rose-500" />
                ) : (
                  <VolumeX className="w-5 h-5 text-slate-400" />
                )}
                <div>
                  <div className="font-bold text-slate-800 text-sm">Efek Suara</div>
                  <div className="text-xs text-slate-500">Dadu, langkah pion, tangga &amp; kartu</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  onUpdateSettings({ ...settings, soundEnabled: !settings.soundEnabled })
                }
                className={`relative w-12 h-7 rounded-full transition-colors ${
                  settings.soundEnabled ? 'bg-rose-500' : 'bg-slate-300'
                }`}
                aria-pressed={settings.soundEnabled}
              >
                <span
                  className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    settings.soundEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Music Toggle */}
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-pink-50/60 border border-pink-100">
              <div className="flex items-center gap-3">
                <Music
                  className={`w-5 h-5 ${
                    settings.musicEnabled ? 'text-pink-500' : 'text-slate-400'
                  }`}
                />
                <div>
                  <div className="font-bold text-slate-800 text-sm">Musik Latar</div>
                  <div className="text-xs text-slate-500">Melodi kotak musik romantis lembut</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  onUpdateSettings({ ...settings, musicEnabled: !settings.musicEnabled })
                }
                className={`relative w-12 h-7 rounded-full transition-colors ${
                  settings.musicEnabled ? 'bg-pink-500' : 'bg-slate-300'
                }`}
                aria-pressed={settings.musicEnabled}
              >
                <span
                  className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    settings.musicEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Volume slider */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-700">Volume Suara</span>
                <span className="text-xs font-bold text-rose-600">
                  {Math.round(settings.volume * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={settings.volume}
                onChange={(e) =>
                  onUpdateSettings({ ...settings, volume: parseFloat(e.target.value) })
                }
                className="w-full accent-rose-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Color Themes */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5" />
              <span>Pilihan Tema Warna</span>
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {(Object.keys(THEMES) as ThemeId[]).map((id) => {
                const t = THEMES[id];
                const selected = settings.theme === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onUpdateSettings({ ...settings, theme: id })}
                    className={`p-3 rounded-2xl border-2 text-left transition ${
                      selected
                        ? 'border-rose-500 bg-rose-50/70 shadow-sm'
                        : 'border-slate-100 hover:border-rose-200 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 mb-2">
                      {t.previewColors.map((c, idx) => (
                        <span
                          key={idx}
                          className="w-5 h-5 rounded-full border border-white shadow-sm"
                          style={{ backgroundColor: c }}
                        />
                      ))}
                    </div>
                    <div className="font-bold text-slate-800 text-xs">{t.name}</div>
                    <div className="text-[11px] text-slate-500">{t.subtitle}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom Questions shortcut */}
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenCustomQuestions();
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 font-bold text-sm transition"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Kelola Pertanyaan Custom</span>
          </button>

          {/* In-game actions */}
          {isInGame && (
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRestartGame?.();
                }}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-bold text-sm transition"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Restart Game</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBackToHome?.();
                }}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-sm transition"
              >
                <Home className="w-4 h-4" />
                <span>Halaman Utama</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
