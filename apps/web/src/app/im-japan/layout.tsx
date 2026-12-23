import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Kyoukasho IM Japan — Pra-Pemberangkatan Magang Jepang (Bab 1–25)",
  description:
    "Materi lengkap bahasa Jepang dasar pra-pemberangkatan IM Japan: Aisatsu asrama & pabrik, Bab 1–25 konteks pemagang (jisshuusei), kosakata K3 & 5S, Horenso, dan tes evaluasi Fukushuu.",
  path: "/im-japan",
  keywords: [
    "IM Japan",
    "kyoukasho IM Japan",
    "materi pra pemberangkatan magang jepang",
    "bahasa jepang jisshuusei",
    "Horenso",
    "K3 pabrik jepang",
  ],
});

export default function ImJapanLayout({ children }: { children: ReactNode }) {
  return children;
}
