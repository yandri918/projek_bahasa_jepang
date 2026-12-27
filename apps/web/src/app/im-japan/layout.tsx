import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "IM Japan — Pendaftaran, Seleksi Daerah dan Kyoukasho",
  description:
    "Cek jadwal dan syarat IM Japan. Latih matematika, bahasa Jepang dasar, ketahanan fisik, wawancara dua bahasa dan psikotes. Pelajari Kyoukasho bab 1–25.",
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
