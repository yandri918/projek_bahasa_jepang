import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Kamus & Flashcard Kotoba (10.031 Kosakata N5–N1)",
  description:
    "Pelajari 10.031 kosakata bahasa Jepang JLPT N5–N1 dengan audio pengucapan, filter jenis kata, contoh kalimat, dan review spaced-repetition FSRS.",
  path: "/kotoba",
  keywords: ["kotoba JLPT", "kosakata bahasa jepang", "flashcard bahasa jepang", "FSRS"],
});

export default function KotobaLayout({ children }: { children: ReactNode }) {
  return children;
}
