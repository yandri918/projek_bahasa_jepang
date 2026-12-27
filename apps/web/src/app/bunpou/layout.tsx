import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";
import { BUNPOU_TOTAL } from "@/data/jlptCounts";

export const metadata = createPageMetadata({
  title: `Tata Bahasa Bunpou (${BUNPOU_TOTAL} Pola Kalimat N5–N1)`,
  description:
    `Kuasai ${BUNPOU_TOTAL} pola tata bahasa (Bunpou) JLPT N5–N1 lengkap dengan rumus pembentukan, tingkat kesopanan, perbandingan pola mirip, dan contoh kalimat.`,
  path: "/bunpou",
  keywords: ["bunpou JLPT", "tata bahasa jepang", "pola kalimat bahasa jepang"],
});

export default function BunpouLayout({ children }: { children: ReactNode }) {
  return children;
}
