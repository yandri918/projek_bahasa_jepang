import { PublicLandingPage } from "@/components/PublicLandingPage";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Paket & Harga Langganan AI Sensei (JLPT, JFT-Basic, IM Japan & LPK)",
  description:
    "Pilih paket belajar bahasa Jepang sesuai targetmu: Gratis, Pro JLPT N5–N1, Siap Kerja Jepang (JFT-Basic hingga 250 poin & IM Japan), hingga Paket B2B LPK/Sekolah.",
  path: "/harga",
  keywords: ["harga kursus bahasa jepang online", "paket JFT-Basic", "paket LPK Jepang", "langganan JLPT"],
});

export default function HargaPage() {
  return <PublicLandingPage pricingOnly />;
}
