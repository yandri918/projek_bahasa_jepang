import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Pindai Kanji & OCR Foto Bahasa Jepang",
  description:
    "Pindai tulisan Kanji dari foto, buku, atau menu Jepang menggunakan AI OCR untuk melihat cara baca, arti bahasa Indonesia, dan rincian kosakata.",
  path: "/scan-kanji",
  keywords: ["scan kanji", "OCR bahasa jepang", "terjemah foto kanji"],
});

export default function ScanKanjiLayout({ children }: { children: ReactNode }) {
  return children;
}
