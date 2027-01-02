export type UbtTrack = "pemula" | "lanjutan" | "jft";
export type UbtSection = "moji_goi" | "kaiwa" | "dokkai" | "choukai" | "pemula" | "lanjutan";

export interface UbtQuestion {
  id: string;
  section: UbtSection;
  promptJa: string;
  promptId?: string;
  passageJa?: string;
  audioText?: string;
  audioUrl?: string;
  image?: string;
  choices: string[];
  correctAnswer: string;
  explanationId: string;
  source: string;
}

export interface UbtPackage {
  id: string;
  track: UbtTrack;
  isTrial: boolean;
  number: number;
  title: string;
  subtitle: string;
  durationMinutes: number;
  questions: UbtQuestion[];
}

export interface UbtScoreResult {
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  percentage: number;
  scaledScore250: number;
  cefrBand: "A2.2 (Lulus Standar SSW)" | "A2.1 (Dasar Lanjutan)" | "A1 (Dasar)" | "Belum Lulus (<A1)";
  passedJft: boolean;
  sectionStats: Record<UbtSection, { total: number; correct: number }>;
}
