import { BELAJAR_UNITS_DEEP } from "@/data/belajarUnitsDeep";
import { BELAJAR_UNITS_N2_N1 } from "@/data/belajarUnitsN2N1";
import { BELAJAR_UNITS_N5_N3, type BelajarUnit } from "@/data/belajarUnitsN5N3";

export type { BelajarUnit };

const ALL_UNSORTED_UNITS: BelajarUnit[] = [
  ...BELAJAR_UNITS_N5_N3,
  ...BELAJAR_UNITS_N2_N1,
  ...BELAJAR_UNITS_DEEP,
];

export const BELAJAR_UNITS: BelajarUnit[] = [5, 4, 3, 2, 1].flatMap((lvl) =>
  ALL_UNSORTED_UNITS.filter((u) => u.jlptLevel === lvl).sort((a, b) =>
    a.id.localeCompare(b.id)
  )
);

export const BELAJAR_LEVEL_META: Record<
  5 | 4 | 3 | 2 | 1,
  { badge: string; title: string; subtitle: string }
> = {
  5: {
    badge: "JLPT N5",
    title: "Fondasi Bahasa Jepang",
    subtitle:
      "Partikel inti, konjugasi kata kerja, kata sifat & perbandingan, keberadaan/jumlah, serta memberi-menerima.",
  },
  4: {
    badge: "JLPT N4",
    title: "Tata Bahasa Kerja & Keigo",
    subtitle:
      "Potensial, pasif, kausatif, alasan/kontras, Keigo, 4 pengandaian inti, dan aksi bantu Bentuk-Te.",
  },
  3: {
    badge: "JLPT N3",
    title: "Menengah & Nuansa Nyata",
    subtitle:
      "Penyebab, nuansa waktu, dugaan logis, instruksi tak langsung, aturan, variasi, serta kontras dua sisi.",
  },
  2: {
    badge: "JLPT N2",
    title: "Bisnis, Berita & Argumen",
    subtitle:
      "Penghubung formal, batasan/konsekuensi, kewajiban profesional, tren perubahan, serta standar & landasan.",
  },
  1: {
    badge: "JLPT N1",
    title: "Mahir, Akademik & Editorial",
    subtitle:
      "Bahasa resmi pemerintahan, kontras tajam, evaluasi puncak, urutan instan kritis, dan keterpaksaan formal.",
  },
};
