import React from 'react';
import {
  X,
  Dices,
  MessageCircleHeart,
  Flame,
  Shuffle,
  Sparkles,
  Trophy,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HowToPlayModal: React.FC<HowToPlayModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="howto-title"
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl border-2 border-rose-100 shadow-2xl animate-pop-in">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-gradient-to-r from-rose-50 to-pink-50 border-b border-rose-100">
          <div>
            <h2 id="howto-title" className="font-display text-2xl font-bold text-rose-700">
              Cara Bermain ❤️
            </h2>
            <p className="text-xs text-rose-500 font-medium">
              Love Ladders: Truth or Dare — Couple Snakes &amp; Ladders
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-white hover:bg-rose-100 text-rose-600 shadow-sm transition"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6 text-slate-700 text-sm leading-relaxed">
          {/* Basic rules */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-100">
              <div className="flex items-center gap-2 font-bold text-rose-700 mb-1.5">
                <Dices className="w-4 h-4" />
                <span>1. Lempar Dadu Bergantian</span>
              </div>
              <p className="text-xs text-slate-600">
                Mainkan berdua di satu perangkat (pass &amp; play). Tekan tombol <strong>ROLL DICE</strong> untuk melangkah 1–6 kotak mengikuti jalur zig-zag dari kotak 1 sampai 100.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-100">
              <div className="flex items-center gap-2 font-bold text-amber-700 mb-1.5">
                <Trophy className="w-4 h-4" />
                <span>2. Tepat di Kotak 100</span>
              </div>
              <p className="text-xs text-slate-600">
                Pemain pertama yang berhenti <strong>tepat di kotak 100</strong> adalah pemenangnya! Jika angka dadu melebihi 100, pion tetap di posisi sebelumnya.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100">
              <div className="flex items-center gap-2 font-bold text-emerald-700 mb-1.5">
                <TrendingUp className="w-4 h-4" />
                <span>3. Tangga Cinta (Naik)</span>
              </div>
              <p className="text-xs text-slate-600">
                Berhenti di kaki tangga? Yeay! Pionmu langsung melesat naik ke ujung tangga (3→22, 8→30, 20→41, 28→55, 36→57, 51→72, 71→92, 80→99).
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-100">
              <div className="flex items-center gap-2 font-bold text-purple-700 mb-1.5">
                <TrendingDown className="w-4 h-4" />
                <span>4. Ular Jahil (Turun)</span>
              </div>
              <p className="text-xs text-slate-600">
                Hati-hati kepala ular! Jika berhenti di kepala ular, pion meluncur turun ke ekornya (17→7, 34→14, 47→26, 62→19, 64→60, 87→24, 93→73, 98→79).
              </p>
            </div>
          </div>

          {/* Tile Categories */}
          <div>
            <h3 className="font-display font-bold text-base text-slate-800 mb-3">
              Warna &amp; Jenis Kotak Tantangan
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-center">
                <MessageCircleHeart className="w-5 h-5 text-sky-600 mx-auto mb-1" />
                <div className="font-bold text-sky-800 text-xs">TRUTH (Biru)</div>
                <div className="text-[11px] text-sky-700/80 mt-0.5">Jawab jujur dari hati</div>
              </div>
              <div className="p-3 rounded-xl bg-pink-50 border border-pink-200 text-center">
                <Flame className="w-5 h-5 text-pink-600 mx-auto mb-1" />
                <div className="font-bold text-pink-800 text-xs">DARE (Pink)</div>
                <div className="text-[11px] text-pink-700/80 mt-0.5">Lakukan tantangan seru</div>
              </div>
              <div className="p-3 rounded-xl bg-purple-50 border border-purple-200 text-center">
                <Shuffle className="w-5 h-5 text-purple-600 mx-auto mb-1" />
                <div className="font-bold text-purple-800 text-xs">RANDOM (Ungu)</div>
                <div className="text-[11px] text-purple-700/80 mt-0.5">Acak Truth atau Dare</div>
              </div>
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-center">
                <Sparkles className="w-5 h-5 text-amber-600 mx-auto mb-1" />
                <div className="font-bold text-amber-800 text-xs">SPECIAL (Kuning)</div>
                <div className="text-[11px] text-amber-700/80 mt-0.5">Efek &amp; kejutan spesial!</div>
              </div>
            </div>
          </div>

          {/* Special Box Guide */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-50 to-rose-50 border border-amber-200/80">
            <h3 className="font-display font-bold text-sm text-amber-900 mb-2">
              ✨ 6 Jenis Kotak Spesial:
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700">
              <li>🚀 <strong>LOVE BONUS:</strong> Bonus maju 3 kotak!</li>
              <li>⚡ <strong>DOUBLE DARE:</strong> Selesaikan 2 tantangan Dare!</li>
              <li>🕸️ <strong>LOVE TRAP:</strong> Mundur 2 kotak.</li>
              <li>🔀 <strong>SWITCH TURN:</strong> Bebas tantangan, langsung giliran pasangan!</li>
              <li>💞 <strong>COUPLE CHALLENGE:</strong> Tantangan kompak berdua!</li>
              <li>🔐 <strong>SECRET BOX:</strong> Pertanyaan rahasia personal.</li>
            </ul>
          </div>

          <div className="text-center pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-display font-bold shadow-md hover:shadow-lg transition"
            >
              Mengerti, Ayo Main! ❤️
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
