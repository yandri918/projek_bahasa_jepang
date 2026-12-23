import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Jalur Lanjutan (JLPT N3–N1 & Keigo)",
  description:
    "Materi bahasa Jepang tingkat menengah hingga mahir (JLPT N3–N1): Keigo bisnis, bacaan kompleks, nuansa tata bahasa, dan strategi lulus ujian.",
  path: "/lanjutan",
  keywords: ["bahasa jepang lanjutan", "keigo bisnis", "JLPT N3 N2 N1"],
});

export default function LanjutanLayout({ children }: { children: ReactNode }) {
  return children;
}
