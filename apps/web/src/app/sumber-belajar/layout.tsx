import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Sumber Belajar & Referensi JLPT / JFT-Basic",
  description:
    "Kumpulan buku referensi, panduan Minna no Nihongo, Sou Matome, Kanzen Master, Irodori, dan sumber belajar bahasa Jepang terkurasi.",
  path: "/sumber-belajar",
  keywords: ["sumber belajar bahasa jepang", "buku JLPT", "Sou Matome", "Irodori"],
});

export default function SumberBelajarLayout({ children }: { children: ReactNode }) {
  return children;
}
