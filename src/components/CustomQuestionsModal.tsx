import React, { useState } from 'react';
import { X, Plus, Pencil, Trash2, Check, Sparkles } from 'lucide-react';
import {
  DareCategory,
  QuestionCategory,
  QuestionItem,
  QuestionType,
  TruthCategory,
} from '../types/game';

interface CustomQuestionsModalProps {
  isOpen: boolean;
  questions: QuestionItem[];
  onSaveQuestions: (next: QuestionItem[]) => void;
  onClose: () => void;
}

const TRUTH_CATEGORIES: TruthCategory[] = [
  'Romantic Truth',
  'Funny Truth',
  'Deep Talk Truth',
  'Flirty Truth',
];

const DARE_CATEGORIES: DareCategory[] = [
  'Romantic Dare',
  'Funny Dare',
  'Challenge Dare',
  'Flirty Dare',
];

export const CustomQuestionsModal: React.FC<CustomQuestionsModalProps> = ({
  isOpen,
  questions,
  onSaveQuestions,
  onClose,
}) => {
  const [type, setType] = useState<QuestionType>('truth');
  const [category, setCategory] = useState<QuestionCategory>('Romantic Truth');
  const [text, setText] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<'all' | 'truth' | 'dare'>('all');

  if (!isOpen) return null;

  const categoriesForType = type === 'truth' ? TRUTH_CATEGORIES : DARE_CATEGORIES;

  const handleTypeChange = (nextType: QuestionType) => {
    setType(nextType);
    setCategory(nextType === 'truth' ? 'Romantic Truth' : 'Romantic Dare');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = text.trim();
    if (!cleaned) return;

    if (editingId) {
      const updated = questions.map((q) =>
        q.id === editingId ? { ...q, type, category, text: cleaned } : q
      );
      onSaveQuestions(updated);
      setEditingId(null);
    } else {
      const newItem: QuestionItem = {
        id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        type,
        category,
        text: cleaned,
        isCustom: true,
      };
      onSaveQuestions([newItem, ...questions]);
    }
    setText('');
  };

  const handleEdit = (item: QuestionItem) => {
    setEditingId(item.id);
    setType(item.type);
    setCategory(item.category);
    setText(item.text);
  };

  const handleDelete = (id: string) => {
    onSaveQuestions(questions.filter((q) => q.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setText('');
    }
  };

  const filtered = questions.filter((q) =>
    filterType === 'all' ? true : q.type === filterType
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-q-title"
    >
      <div className="w-full max-w-2xl max-h-[90vh] flex flex-col bg-white rounded-3xl border-2 border-rose-100 shadow-2xl animate-pop-in overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-purple-50 via-pink-50 to-rose-50 border-b border-rose-100">
          <div>
            <h2 id="custom-q-title" className="font-display text-2xl font-bold text-rose-700 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-500" />
              <span>Pertanyaan Custom</span>
            </h2>
            <p className="text-xs text-slate-500">
              Tambahkan Truth &amp; Dare versi kalian sendiri — otomatis masuk ke pengacakan game!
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

        {/* Form + List */}
        <div className="p-6 overflow-y-auto space-y-6">
          <form
            onSubmit={handleSubmit}
            className="p-4 rounded-2xl bg-rose-50/60 border border-rose-100 space-y-3.5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Type tabs */}
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Jenis Tantangan
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleTypeChange('truth')}
                    className={`py-2 rounded-xl text-xs font-bold border-2 transition ${
                      type === 'truth'
                        ? 'bg-sky-500 text-white border-sky-500 shadow-sm'
                        : 'bg-white text-sky-700 border-sky-200 hover:bg-sky-50'
                    }`}
                  >
                    💙 TRUTH
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTypeChange('dare')}
                    className={`py-2 rounded-xl text-xs font-bold border-2 transition ${
                      type === 'dare'
                        ? 'bg-pink-500 text-white border-pink-500 shadow-sm'
                        : 'bg-white text-pink-700 border-pink-200 hover:bg-pink-50'
                    }`}
                  >
                    💗 DARE
                  </button>
                </div>
              </div>

              {/* Category selector */}
              <div>
                <label
                  htmlFor="custom-category"
                  className="block text-xs font-bold text-slate-600 mb-1.5"
                >
                  Kategori
                </label>
                <select
                  id="custom-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as QuestionCategory)}
                  className="w-full px-3 py-2 rounded-xl bg-white border-2 border-rose-200 text-xs font-semibold text-slate-700 focus:border-rose-400 outline-none"
                >
                  {categoriesForType.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="custom-text"
                className="block text-xs font-bold text-slate-600 mb-1.5"
              >
                {editingId ? 'Edit Isi Pertanyaan / Tantangan' : 'Tulis Pertanyaan / Tantangan Baru'}
              </label>
              <textarea
                id="custom-text"
                rows={2}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={
                  type === 'truth'
                    ? 'Contoh: Kapan kamu paling kangen sama aku minggu ini?'
                    : 'Contoh: Buatkan aku minuman favoritku setelah ronde ini selesai!'
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-rose-200 focus:border-rose-400 focus:ring-4 focus:ring-rose-100 outline-none text-sm text-slate-800 resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2">
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setText('');
                  }}
                  className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50"
                >
                  Batal Edit
                </button>
              )}
              <button
                type="submit"
                disabled={!text.trim()}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs font-bold shadow hover:shadow-md disabled:opacity-45 transition"
              >
                {editingId ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                <span>{editingId ? 'Simpan Perubahan' : 'Simpan Pertanyaan'}</span>
              </button>
            </div>
          </form>

          {/* List of saved custom questions */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="font-display font-bold text-slate-800 text-sm">
                Daftar Pertanyaan Custom ({questions.length})
              </h3>
              <div className="flex items-center gap-1.5 text-xs">
                {(['all', 'truth', 'dare'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilterType(f)}
                    className={`px-2.5 py-1 rounded-lg font-bold capitalize transition ${
                      filterType === f
                        ? 'bg-rose-500 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {f === 'all' ? 'Semua' : f}
                  </button>
                ))}
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-8 px-4 rounded-2xl border-2 border-dashed border-rose-200 text-slate-400 text-xs">
                Belum ada pertanyaan custom di sini. Yuk buat pertanyaan spesial ala kalian berdua! 💕
              </div>
            ) : (
              <div className="space-y-2.5">
                {filtered.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-3 p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:border-rose-200 transition"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            item.type === 'truth'
                              ? 'bg-sky-100 text-sky-700'
                              : 'bg-pink-100 text-pink-700'
                          }`}
                        >
                          {item.type}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-400">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-sm text-slate-700 break-words">{item.text}</p>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleEdit(item)}
                        className="p-2 rounded-lg text-slate-500 hover:text-amber-600 hover:bg-amber-50 transition"
                        title="Edit"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        className="p-2 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition"
                        title="Hapus"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
