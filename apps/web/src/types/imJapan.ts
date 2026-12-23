export type ImPhaseGroup =
  | "Tahap 1: Dasar & Asrama (Bab 1–5)"
  | "Tahap 2: Aktivitas & Sifat (Bab 6–10)"
  | "Tahap 3: Instruksi & Aturan Kerja (Bab 11–15)"
  | "Tahap 4: Kewajiban & Pengalaman (Bab 16–20)"
  | "Tahap 5: Laporan & Siap Berangkat (Bab 21–25)";

export interface ImAisatsuItem {
  id: string;
  category: "Harian & Asrama" | "Kerja & Pabrik" | "Izin & Laporan";
  ja: string;
  reading: string;
  romaji: string;
  idMeaning: string;
  whenToUse: string;
}

export interface ImSafetyVocab {
  id: string;
  category: "K3 & Keselamatan" | "Alat & Mesin" | "Aturan Pabrik & 5S";
  ja: string;
  reading: string;
  romaji: string;
  idMeaning: string;
  noteId: string;
}

export interface ImHorensoScenario {
  id: string;
  pillar: "Houkoku (Laporan)" | "Renraku (Kontak)" | "Soudan (Konsultasi)" | "Kehidupan Jepang";
  titleId: string;
  situationId: string;
  phraseJa: string;
  phraseReading: string;
  phraseId: string;
  tipId: string;
}

export interface ImPatternItem {
  pattern: string;
  meaningId: string;
  exampleJa: string;
  exampleReading: string;
  exampleId: string;
}

export interface ImVocabItem {
  ja: string;
  reading: string;
  romaji: string;
  id: string;
}

export interface ImDialogueLine {
  speaker: string;
  ja: string;
  reading: string;
  id: string;
}

export interface ImQuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanationId: string;
}

export interface ImKyoukashoChapter {
  chapter: number;
  phase: ImPhaseGroup;
  titleJa: string;
  titleId: string;
  goalId: string;
  patterns: ImPatternItem[];
  vocab: ImVocabItem[];
  dialogueTitle: string;
  dialogue: ImDialogueLine[];
  quiz: ImQuizQuestion[];
  fieldTip: string;
}
