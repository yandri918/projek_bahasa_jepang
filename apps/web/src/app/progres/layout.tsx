import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Progres Belajar, Hari Berturut-turut & Catatan Kesalahan",
  description:
    "Pantau XP harian, hari belajar berturut-turut, jadwal pengulangan kartu, buku catatan kesalahan otomatis, dan cadangan progres belajar bahasa Jepang kamu.",
  path: "/progres",
  keywords: ["progres belajar JLPT", "mistake notebook", "study planner bahasa jepang"],
});

export default function ProgresLayout({ children }: { children: ReactNode }) {
  return children;
}
