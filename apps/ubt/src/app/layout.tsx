import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UBT Sensei — Simulasi Ujian Pemula & JFT-Basic",
  description:
    "Platform UBT (Ubiquitous-Based Test) khusus Pemula dan JFT-Basic dengan 88 paket ujian @ 50 soal, timer resmi, navigator soal, dan penilaian CEFR otomatis.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
