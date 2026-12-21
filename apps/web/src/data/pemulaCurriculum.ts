import { PEMULA_CHAPTERS_A } from "@/data/pemulaChaptersA";
import { PEMULA_CHAPTERS_B } from "@/data/pemulaChaptersB";
import type { PemulaChapter, PemulaModuleGroup } from "@/types/pemula";

export const PEMULA_MODULE_GROUPS: Array<{
  id: PemulaModuleGroup;
  shortLabel: string;
  description: string;
}> = [
  {
    id: "Fondasi (Bab 1–5)",
    shortLabel: "Bab 1–5",
    description: "Perkenalan, benda, lokasi, harga, jam, dan perpindahan dasar.",
  },
  {
    id: "Aktivitas & Sifat (Bab 6–10)",
    shortLabel: "Bab 6–10",
    description: "Objek aktivitas, memberi-menerima, kata sifat, kesukaan, dan posisi.",
  },
  {
    id: "Keinginan & Bentuk-Te (Bab 11–15)",
    shortLabel: "Bab 11–15",
    description: "Satuan bilangan, perbandingan, keinginan, bentuk-Te, dan izin/larangan.",
  },
  {
    id: "Bentuk-Nai, Kamus & Ta (Bab 16–20)",
    shortLabel: "Bab 16–20",
    description: "Rangkaian kalimat, kewajiban, hobi, pengalaman, dan bentuk biasa.",
  },
  {
    id: "Bentuk Biasa & Pengandaian (Bab 21–25)",
    shortLabel: "Bab 21–25",
    description: "Pendapat, anak kalimat, waktu/arah, bantuan, dan pengandaian.",
  },
];

export const PEMULA_CHAPTERS: PemulaChapter[] = [
  ...PEMULA_CHAPTERS_A,
  ...PEMULA_CHAPTERS_B,
];
