import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Progres Belajar, Streak & Mistake Notebook",
  description:
    "Pantau XP harian, streak belajar, jadwal review FSRS, buku catatan kesalahan otomatis, dan backup progres belajar bahasa Jepang kamu.",
  path: "/progres",
  keywords: ["progres belajar JLPT", "mistake notebook", "study planner bahasa jepang"],
});

export default function ProgresLayout({ children }: { children: ReactNode }) {
  return children;
}
