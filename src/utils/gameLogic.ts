import { DARE_QUESTIONS } from '../data/dareQuestions';
import { COUPLE_CHALLENGES, SECRET_BOX_QUESTIONS, SpecialPromptItem } from '../data/specialChallenges';
import { TRUTH_QUESTIONS } from '../data/truthQuestions';
import { GameMode, QuestionCategory, QuestionItem, QuestionType } from '../types/game';

const MODE_ALLOWED_CATEGORIES: Record<GameMode, QuestionCategory[]> = {
  sweet: [
    'Romantic Truth',
    'Funny Truth',
    'Romantic Dare',
    'Funny Dare',
    'Challenge Dare',
  ],
  romantic: [
    'Romantic Truth',
    'Deep Talk Truth',
    'Romantic Dare',
    'Challenge Dare',
  ],
  spicy: [
    'Flirty Truth',
    'Deep Talk Truth',
    'Flirty Dare',
    'Romantic Dare',
  ],
  random: [
    'Romantic Truth',
    'Funny Truth',
    'Deep Talk Truth',
    'Flirty Truth',
    'Romantic Dare',
    'Funny Dare',
    'Challenge Dare',
    'Flirty Dare',
  ],
};

/**
 * Pick an unused Truth or Dare question respecting the selected GameMode and including custom questions.
 * Returns the picked item and updated usedIds set.
 */
export function pickQuestion(
  type: QuestionType,
  mode: GameMode,
  customQuestions: QuestionItem[],
  usedIds: Set<string>,
  excludeId?: string
): { item: QuestionItem; resetUsed: boolean } {
  const basePool = type === 'truth' ? TRUTH_QUESTIONS : DARE_QUESTIONS;
  const customOfType = customQuestions.filter((q) => q.type === type);
  const combined = [...basePool, ...customOfType];

  const allowed = MODE_ALLOWED_CATEGORIES[mode];
  // Custom questions are always eligible regardless of mode so players always see their own questions!
  const modeFiltered = combined.filter(
    (q) => q.isCustom || allowed.includes(q.category)
  );
  const pool = modeFiltered.length > 0 ? modeFiltered : combined;

  const unused = pool.filter((q) => !usedIds.has(q.id) && q.id !== excludeId);

  if (unused.length > 0) {
    const chosen = unused[Math.floor(Math.random() * unused.length)];
    return { item: chosen, resetUsed: false };
  }

  // All questions in this pool have been used in this session — reset pool cleanly
  const fallbackPool = pool.filter((q) => q.id !== excludeId);
  const chosen =
    fallbackPool[Math.floor(Math.random() * fallbackPool.length)] ?? pool[0];
  return { item: chosen, resetUsed: true };
}

export function pickSpecialPrompt(
  kind: 'couple' | 'secret',
  usedIds: Set<string>,
  excludeId?: string
): { item: SpecialPromptItem; resetUsed: boolean } {
  const pool = kind === 'couple' ? COUPLE_CHALLENGES : SECRET_BOX_QUESTIONS;
  const unused = pool.filter((q) => !usedIds.has(q.id) && q.id !== excludeId);

  if (unused.length > 0) {
    return {
      item: unused[Math.floor(Math.random() * unused.length)],
      resetUsed: false,
    };
  }

  const fallback = pool.filter((q) => q.id !== excludeId);
  return {
    item: fallback[Math.floor(Math.random() * fallback.length)] ?? pool[0],
    resetUsed: true,
  };
}

export function rollDiceValue(): number {
  return Math.floor(Math.random() * 6) + 1;
}
