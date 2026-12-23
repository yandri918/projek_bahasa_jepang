import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Kelas LPK — Alur Belajar, PR, Ulangan Harian, Ujian Akhir & Sertifikat Digital",
  description:
    "Sistem pembelajaran terstruktur untuk LPK & sekolah bahasa Jepang: Alur 4 tahap, pengumpulan PR + penilaian & feedback Sensei, Ulangan Harian, Ujian Akhir, dan Sertifikat Digital resmi.",
  path: "/lpk",
  keywords: ["LPK bahasa jepang", "kurikulum LPK Jepang", "sertifikat digital LPK", "ulangan harian bahasa jepang"],
});

export default function LpkLayout({ children }: { children: ReactNode }) {
  return children;
}
