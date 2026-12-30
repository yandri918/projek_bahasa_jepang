import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Belajar JLPT N5–N1",
  description:
    "Kurikulum belajar bahasa Jepang interaktif dari JLPT N5 hingga N1 lengkap dengan latihan unit, Kosakata, Tata Bahasa, Kanji, dan penjelasan AI Sensei.",
  path: "/belajar",
  keywords: ["kurikulum JLPT", "latihan bahasa jepang", "belajar N5 N4 N3 N2 N1"],
});

export default function BelajarLayout({ children }: { children: ReactNode }) {
  return children;
}
