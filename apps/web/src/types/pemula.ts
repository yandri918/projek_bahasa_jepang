export type PemulaModuleGroup =
  | "Fondasi (Bab 1–5)"
  | "Aktivitas & Sifat (Bab 6–10)"
  | "Keinginan & Bentuk-Te (Bab 11–15)"
  | "Bentuk-Nai, Kamus & Ta (Bab 16–20)"
  | "Bentuk Biasa & Pengandaian (Bab 21–25)";

export interface PemulaVocab {
  ja: string;
  reading: string;
  romaji: string;
  id: string;
  category: string;
}

export interface PemulaPattern {
  pattern: string;
  reading: string;
  meaningId: string;
  formula: string;
  noteId: string;
  exampleJa: string;
  exampleReading: string;
  exampleId: string;
}

export interface PemulaDialogueLine {
  speaker: string;
  ja: string;
  reading: string;
  id: string;
}

export interface PemulaQuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanationId: string;
}

export interface PemulaChapter {
  chapter: number;
  moduleGroup: PemulaModuleGroup;
  titleJa: string;
  titleId: string;
  jlptTarget: 5;
  goalId: string;
  vocab: PemulaVocab[];
  patterns: PemulaPattern[];
  dialogueTitle: string;
  dialogue: PemulaDialogueLine[];
  quiz: PemulaQuizQuestion[];
  senseiTip: string;
}
