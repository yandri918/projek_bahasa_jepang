import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Konversi & Panduan KK / Administrasi Jepang",
  description:
    "Panduan praktis dokumen keluarga, format penulisan alamat, katakana nama, dan administrasi kependudukan untuk pekerja dan pelajar Indonesia di Jepang.",
  path: "/kk-jepang",
  keywords: ["administrasi jepang", "dokumen jepang", "format nama katakana"],
});

export default function KkJepangLayout({ children }: { children: ReactNode }) {
  return children;
}
