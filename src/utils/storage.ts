import { GameMode, GameSettings, QuestionItem } from '../types/game';

const KEYS = {
  SETUP: 'ola_player_setup_v1',
  SETTINGS: 'ola_game_settings_v1',
  CUSTOM_QUESTIONS: 'ola_custom_questions_v1',
};

export interface SavedSetup {
  player1Name: string;
  player1Pawn: string;
  player2Name: string;
  player2Pawn: string;
  mode: GameMode;
}

export const DEFAULT_SETUP: SavedSetup = {
  player1Name: 'Kamu',
  player1Pawn: 'heart-rose',
  player2Name: 'Sayang',
  player2Pawn: 'cat-sky',
  mode: 'sweet',
};

export const DEFAULT_SETTINGS: GameSettings = {
  soundEnabled: true,
  musicEnabled: false,
  volume: 0.65,
  theme: 'blush',
};

export function loadSavedSetup(): SavedSetup {
  try {
    const raw = localStorage.getItem(KEYS.SETUP);
    if (!raw) return DEFAULT_SETUP;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_SETUP,
      ...parsed,
    };
  } catch {
    return DEFAULT_SETUP;
  }
}

export function saveSetup(setup: SavedSetup): void {
  try {
    localStorage.setItem(KEYS.SETUP, JSON.stringify(setup));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadSettings(): GameSettings {
  try {
    const raw = localStorage.getItem(KEYS.SETTINGS);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: GameSettings): void {
  try {
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadCustomQuestions(): QuestionItem[] {
  try {
    const raw = localStorage.getItem(KEYS.CUSTOM_QUESTIONS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCustomQuestions(questions: QuestionItem[]): void {
  try {
    localStorage.setItem(KEYS.CUSTOM_QUESTIONS, JSON.stringify(questions));
  } catch {
    // Ignore storage quota errors
  }
}
