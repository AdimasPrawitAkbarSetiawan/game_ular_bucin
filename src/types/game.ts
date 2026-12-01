export type GameMode = 'sweet' | 'romantic' | 'spicy' | 'random';

export type TileCategory = 'start' | 'finish' | 'truth' | 'dare' | 'random' | 'special';

export type SpecialType =
  | 'LOVE_BONUS'
  | 'DOUBLE_DARE'
  | 'LOVE_TRAP'
  | 'SWITCH_TURN'
  | 'COUPLE_CHALLENGE'
  | 'SECRET_BOX';

export type TruthCategory = 'Romantic Truth' | 'Funny Truth' | 'Deep Talk Truth' | 'Flirty Truth';
export type DareCategory = 'Romantic Dare' | 'Funny Dare' | 'Challenge Dare' | 'Flirty Dare';
export type QuestionType = 'truth' | 'dare';
export type QuestionCategory = TruthCategory | DareCategory;

export interface QuestionItem {
  id: string;
  type: QuestionType;
  category: QuestionCategory;
  text: string;
  isCustom?: boolean;
}

export interface PawnOption {
  id: string;
  label: string;
  emoji: string;
  color: string;
  bgLight: string;
  border: string;
  ring: string;
}

export interface Player {
  id: 1 | 2;
  name: string;
  pawnId: string;
  position: number; // 1 to 100
  truthsCompleted: number;
  daresCompleted: number;
  specialsTriggered: number;
  skipsCount: number;
}

export interface SnakeOrLadder {
  from: number;
  to: number;
  label?: string;
}

export interface BoardTile {
  number: number; // 1..100
  row: number; // visual row 0 (top) to 9 (bottom)
  col: number; // visual col 0 (left) to 9 (right)
  category: TileCategory;
  specialType?: SpecialType;
  ladderTo?: number;
  snakeTo?: number;
}

export type ThemeId = 'blush' | 'lavender' | 'peach' | 'berry';

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  subtitle: string;
  pageBg: string;
  boardFrameBg: string;
  accentGradient: string;
  accentText: string;
  badgeBg: string;
  previewColors: [string, string, string];
}

export interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  volume: number; // 0 to 1
  theme: ThemeId;
}

export interface ActiveChallenge {
  mode: 'normal' | 'double_dare' | 'couple_challenge' | 'secret_box';
  type: 'truth' | 'dare' | 'couple' | 'secret';
  category: string;
  text: string;
  questionId: string;
  tileNumber: number;
  playerName: string;
  partnerName: string;
  stepIndex?: number; // for double_dare: 1 or 2
  totalSteps?: number; // for double_dare: 2
}

export interface SpecialNotification {
  specialType: SpecialType;
  title: string;
  description: string;
  playerName: string;
  tileNumber: number;
}
