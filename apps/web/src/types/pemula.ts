export type PemulaModuleGroup =
  | "Fondasi (Bab 1–5)"
  | "Aktivitas & Sifat (Bab 6–10)"
  | "Keinginan & Bentuk-Te (Bab 11–15)"
  | "Bentuk-Nai, Kamus & Ta (Bab 16–20)"
  | "Bentuk Biasa & Pengandaian (Bab 21–25)";

export type LanjutanModuleGroup =
  | "Potensial & Keadaan (Bab 26–30)"
  | "Niat, Saran & Syarat (Bab 31–35)"
  | "Pasif, Alasan & Tanya (Bab 36–40)"
  | "Tujuan, Dugaan & Kontras (Bab 41–45)"
  | "Kausatif & Keigo Bisnis (Bab 46–50)";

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

export interface PemulaCommonMistake {
  wrong: string;
  right: string;
  whyId: string;
}

export interface PemulaRenshuuDrill {
  promptId: string;
  answerJa: string;
  answerReading: string;
}

export interface PemulaChapter {
  chapter: number;
  moduleGroup: PemulaModuleGroup | LanjutanModuleGroup;
  titleJa: string;
  titleId: string;
  jlptTarget: 4 | 5;
  goalId: string;
  vocab: PemulaVocab[];
  patterns: PemulaPattern[];
  commonMistakes?: PemulaCommonMistake[];
  renshuuDrills?: PemulaRenshuuDrill[];
  dialogueTitle: string;
  dialogue: PemulaDialogueLine[];
  quiz: PemulaQuizQuestion[];
  senseiTip: string;
}

export interface PemulaChapterExpansion {
  extraVocab: PemulaVocab[];
  extraPatterns?: PemulaPattern[];
  commonMistakes: PemulaCommonMistake[];
  renshuuDrills: PemulaRenshuuDrill[];
  extraQuiz: PemulaQuizQuestion[];
}
