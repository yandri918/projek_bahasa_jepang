import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Tata Bahasa Bunpou (526 Pola Kalimat N5–N1)",
  description:
    "Kuasai 526 pola tata bahasa (Bunpou) JLPT N5–N1 lengkap dengan rumus pembentukan, tingkat kesopanan, perbandingan pola mirip, dan contoh kalimat.",
  path: "/bunpou",
  keywords: ["bunpou JLPT", "tata bahasa jepang", "pola kalimat bahasa jepang"],
});

export default function BunpouLayout({ children }: { children: ReactNode }) {
  return children;
}
