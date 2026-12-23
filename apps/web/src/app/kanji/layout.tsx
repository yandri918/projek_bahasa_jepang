import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Canvas Belajar Kanji (2.384 Kanji N5–N1)",
  description:
    "Latihan menulis 2.384 Kanji JLPT N5–N1 dengan panduan urutan coretan KanjiVG, evaluasi goresan otomatis, radikal, onyomi/kunyomi, dan mnemonik Indonesia.",
  path: "/kanji",
  keywords: ["kanji canvas", "latihan menulis kanji", "urutan coretan kanji", "Kanji JLPT"],
});

export default function KanjiLayout({ children }: { children: ReactNode }) {
  return children;
}
