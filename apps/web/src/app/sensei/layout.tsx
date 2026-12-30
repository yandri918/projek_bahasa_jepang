import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "AI Sensei — Tutor & Percakapan Roleplay Bahasa Jepang",
  description:
    "Berlatih percakapan (Kaiwa) tanpa mengetik, koreksi karangan, simulasi wawancara kerja (Mensetsu), dan tanya jawab tata bahasa Jepang bersama AI Sensei.",
  path: "/sensei",
  keywords: ["AI Sensei", "tutor bahasa jepang AI", "latihan kaiwa", "mensetsu jepang"],
});

export default function SenseiLayout({ children }: { children: ReactNode }) {
  return children;
}
