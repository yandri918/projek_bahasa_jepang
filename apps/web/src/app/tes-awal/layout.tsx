import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Tes Penempatan Level JLPT (N5–N1)",
  description:
    "Ikuti tes awal singkat untuk mengetahui estimasi level bahasa Jepang kamu (N5–N1) dan dapatkan rekomendasi jalur belajar yang paling sesuai.",
  path: "/tes-awal",
  keywords: ["tes level bahasa jepang", "placement test JLPT", "cek level JLPT"],
});

export default function TesAwalLayout({ children }: { children: ReactNode }) {
  return children;
}
