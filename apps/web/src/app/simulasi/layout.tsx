import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Simulasi Ujian JLPT N5–N1 & Choukai Audio",
  description:
    "Uji kesiapan ujian JLPT N5–N1 dengan simulasi Moji, Goi, Bunpou, Dokkai, dan Choukai audio interaktif lengkap dengan pembahasan bahasa Indonesia.",
  path: "/simulasi",
  keywords: ["simulasi JLPT", "tryout JLPT online", "latihan soal JLPT", "choukai JLPT"],
});

export default function SimulasiLayout({ children }: { children: ReactNode }) {
  return children;
}
