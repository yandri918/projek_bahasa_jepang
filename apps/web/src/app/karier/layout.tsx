import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Karier Jepang — Rirekisho & Dokumen Tokutei Ginou",
  description:
    "Generator CV Jepang (Rirekisho), paket dokumen ISA Tokutei Ginou, perpanjangan visa TG, dan latihan wawancara kerja (Mensetsu) untuk kerja di Jepang.",
  path: "/karier",
  keywords: ["rirekisho generator", "kerja di jepang", "dokumen tokutei ginou", "CV bahasa jepang"],
});

export default function KarierLayout({ children }: { children: ReactNode }) {
  return children;
}
