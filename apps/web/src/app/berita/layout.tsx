import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Belajar dari Berita Jepang · Bacaan, Kosakata dan Kuis",
  description:
    "Baca berita Jepang terkini dengan furigana, terjemahan bantuan, audio bacaan, dan ekstraktor kosakata otomatis untuk melatih Membaca.",
  path: "/berita",
  keywords: ["NHK News Web Easy", "baca berita bahasa jepang", "latihan dokkai"],
});

export default function BeritaLayout({ children }: { children: ReactNode }) {
  return children;
}
