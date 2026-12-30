import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Persiapan JFT-Basic A2, Simulasi Ujian 250 Poin & Kanji",
  description:
    "Simulasi Ujian JFT-Basic (50 atau 60 soal · 60 menit · skor simulasi + lembar jawaban digital), bank 1.400 soal pembahasan, 31 lesson Nihongo Challenge Kanji (310 Kanji), dan 494 Kata Kanji Marugoto A1–B1.",
  path: "/jft-basic",
  keywords: ["JFT-Basic", "Simulasi Ujian JFT-Basic", "soal JFT-Basic A2", "Nihongo Challenge Kanji", "Tokutei Ginou"],
});

export default function JftBasicLayout({ children }: { children: ReactNode }) {
  return children;
}
