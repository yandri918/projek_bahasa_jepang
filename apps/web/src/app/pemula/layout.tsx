import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Jalur Pemula (Hiragana, Katakana & Dasar N5)",
  description:
    "Panduan terstruktur belajar bahasa Jepang dari nol: Hiragana, Katakana, partikel dasar, angka, dan percakapan sehari-hari untuk pemula.",
  path: "/pemula",
  keywords: ["belajar bahasa jepang pemula", "hiragana katakana", "bahasa jepang dari nol"],
});

export default function PemulaLayout({ children }: { children: ReactNode }) {
  return children;
}
