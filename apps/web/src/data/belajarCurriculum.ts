import { BELAJAR_UNITS_N2_N1 } from "@/data/belajarUnitsN2N1";
import { BELAJAR_UNITS_N5_N3, type BelajarUnit } from "@/data/belajarUnitsN5N3";

export type { BelajarUnit };

export const BELAJAR_UNITS: BelajarUnit[] = [
  ...BELAJAR_UNITS_N5_N3,
  ...BELAJAR_UNITS_N2_N1,
];

export const BELAJAR_LEVEL_META: Record<
  5 | 4 | 3 | 2 | 1,
  { badge: string; title: string; subtitle: string }
> = {
  5: {
    badge: "JLPT N5",
    title: "Fondasi Bahasa Jepang",
    subtitle: "Partikel inti, konjugasi dasar kata kerja, dan kata sifat & perbandingan.",
  },
  4: {
    badge: "JLPT N4",
    title: "Tata Bahasa Kerja & Keigo",
    subtitle: "Potensial, pasif, kausatif, alasan/kontras, serta Sonkeigo & Kenjougo.",
  },
  3: {
    badge: "JLPT N3",
    title: "Menengah & Nuansa Nyata",
    subtitle: "Penyebab (おかげで・せいで), nuansa waktu, serta sudut pandang & kesimpulan.",
  },
  2: {
    badge: "JLPT N2",
    title: "Bisnis, Berita & Argumen",
    subtitle: "Penghubung formal, batasan/konsekuensi, serta kewajiban moral profesional.",
  },
  1: {
    badge: "JLPT N1",
    title: "Mahir, Akademik & Editorial",
    subtitle: "Bahasa resmi pemerintahan, kontras tajam, dan evaluasi tingkat puncak.",
  },
};
