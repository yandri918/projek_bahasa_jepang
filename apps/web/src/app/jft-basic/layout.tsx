import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Persiapan JFT-Basic A2 & Nihongo Challenge Kanji",
  description:
    "Latihan soal JFT-Basic A2 (307 soal resmi format CBT lengkap pembahasan) dan 31 lesson Nihongo Challenge Kanji N5–N4 untuk persiapan kerja Tokutei Ginou di Jepang.",
  path: "/jft-basic",
  keywords: ["JFT-Basic", "soal JFT-Basic A2", "Nihongo Challenge Kanji", "Tokutei Ginou"],
});

export default function JftBasicLayout({ children }: { children: ReactNode }) {
  return children;
}
