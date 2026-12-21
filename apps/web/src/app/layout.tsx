import type { Metadata } from "next";
import { AppShell } from "@/components/AppShell";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Sensei — Belajar Bahasa Jepang & Kanji Canvas (JLPT N5–N1)",
  description:
    "Platform belajar bahasa Jepang personal berbasis AI Sensei, FSRS, dan Canvas Belajar Kanji untuk JLPT N5–N1.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
