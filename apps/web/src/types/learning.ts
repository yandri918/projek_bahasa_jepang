export interface SvgStrokePath {
  order: number;
  d: string;
  type: string | null;
}

export interface KanjiEntry {
  id: number;
  character: string;
  jlpt_level: 1 | 2 | 3 | 4 | 5;
  stroke_count: number;
  radical: string | null;
  components: string[];
  onyomi: string[];
  kunyomi: string[];
  meanings_id: string[];
  meanings_en: string[];
  mnemonic_id: string;
  similar_kanji: string[];
  examples: Array<{
    word: string;
    reading: string;
    meaning_id: string;
  }>;
  svg_paths: SvgStrokePath[];
}

export type KanjiPracticeMode = "tracing" | "guided" | "recall";

export interface StrokePoint {
  x: number;
  y: number;
}

export interface StrokeEvalItem {
  strokeOrder: number;
  accuracy: number;
  directionOk: boolean;
  note: string;
}

export interface KanjiEvalResult {
  overallAccuracy: number;
  expectedStrokes: number;
  drawnStrokes: number;
  isPassed: boolean;
  strokes: StrokeEvalItem[];
  summary_id: string;
}

export interface UnitExercise {
  id: string;
  conceptCode: string;
  promptJa: string;
  promptFurigana: string;
  promptId: string;
  options: string[];
  correctAnswer: string;
  hintId: string;
  explanationId: string;
  comparisonJa: string;
  comparisonId: string;
  isTransfer?: boolean;
}

export interface GrammarExample {
  ja: string;
  reading: string;
  id: string;
}

export interface GrammarPoint {
  gakushudo?: { number: number; page: number };
  n3Bab?: { bab: number; number: number; page: number };
  id: number;
  external_id: string;
  jlpt_level: 1 | 2 | 3 | 4 | 5;
  pattern: string;
  formation: string;
  politeness_level: "casual" | "neutral" | "polite" | "keigo" | "written";
  meaning_id: string;
  meaning_en: string;
  explanation_id: string;
  examples: GrammarExample[];
  confused_with: string[];
  quickQuiz?: {
    promptJa: string;
    promptId: string;
    options: string[];
    correctAnswer: string;
    explanationId: string;
  };
}

export interface VocabEntry {
  id: number;
  external_id: string;
  jlpt_level: 1 | 2 | 3 | 4 | 5;
  word: string;
  reading: string;
  romaji: string;
  part_of_speech: string[];
  meanings_id: string[];
  meanings_en: string[];
  example_ja: string;
  example_reading: string;
  example_id: string;
}

export type FsrsRating = 1 | 2 | 3 | 4; // 1=Again, 2=Hard, 3=Good, 4=Easy

export interface FsrsCardState {
  external_id: string;
  stability: number;
  difficulty: number;
  elapsed_days: number;
  scheduled_days: number;
  reps: number;
  lapses: number;
  state: 0 | 1 | 2 | 3; // 0=New, 1=Learning, 2=Review, 3=Relearning
  due_at: string;
  last_review_at: string | null;
}

export interface RagSourceCard {
  id: string;
  kind: "bunpou" | "vocab" | "kanji" | "irodori";
  jlpt_level: number;
  title: string;
  reading?: string;
  summary_id: string;
  example_ja?: string;
}

export interface AdaptiveQuizItem {
  prompt_ja: string;
  prompt_id: string;
  options: string[];
  correct_index: number;
  explanation_id: string;
}

export interface DeepExplainExample {
  situation: string;
  ja: string;
  reading: string;
  id: string;
}

export interface DeepExplainResult {
  overview_id: string;
  nuance_and_usage_id: string;
  mnemonic_or_tip_id: string;
  examples: DeepExplainExample[];
  related_notes: string[];
}

export interface SenseiStructuredResponse {
  feedback_id: string;
  corrected_ja: string;
  reason_id: string;
  source_ids: string[];
  rag_sources?: RagSourceCard[];
  roleplay_reply_ja?: string;
  roleplay_reply_id?: string;
  quiz_items?: AdaptiveQuizItem[];
  deep_explain?: DeepExplainResult;
  next_exercise_id: string | null;
  confidence: number;
  mode: "gemini" | "editorial_fallback";
}
