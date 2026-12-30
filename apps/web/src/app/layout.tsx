import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata, Viewport } from "next";
import { AppShell } from "@/components/AppShell";
import { SubscriptionProvider } from "@/components/SubscriptionProvider";
import { BUNPOU_TOTAL } from "@/data/jlptCounts";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: "AI Sensei — Belajar Bahasa Jepang & Kanji Canvas (JLPT N5–N1)",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Platform belajar bahasa Jepang personal berbasis AI Sensei, kartu hafalan, Canvas Belajar Kanji, JFT-Basic, dan persiapan kerja Jepang (JLPT N5–N1).",
  keywords: [
    "belajar bahasa jepang",
    "JLPT N5",
    "JLPT N4",
    "JLPT N3",
    "JLPT N2",
    "JLPT N1",
    "JFT-Basic",
    "Latihan Menulis Kanji",
    "Tokutei Ginou",
    "AI Sensei",
  ],
  manifest: "/manifest.json",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "AI Sensei — Belajar Bahasa Jepang & Latihan Menulis Kanji (JLPT N5–N1)",
    description:
      `Platform belajar bahasa Jepang lengkap: 2.384 Kanji, 8.999 Kosakata, ${BUNPOU_TOTAL} Tata Bahasa, simulasi JLPT & JFT-Basic, AI Sensei tutor, dan alat karier Jepang.`,
    url: "/",
    siteName: SITE_NAME,
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/icon-512.png",
        width: 512,
        height: 512,
        alt: "AI Sensei — Belajar Bahasa Jepang",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "AI Sensei — Belajar Bahasa Jepang & Latihan Menulis Kanji (JLPT N5–N1)",
    description:
      "Belajar bahasa Jepang JLPT N5–N1, JFT-Basic, Latihan Menulis Kanji, dan AI Sensei tutor dalam bahasa Indonesia.",
    images: ["/icon-512.png"],
  },
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: SITE_NAME,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#08665B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        <ClerkProvider>
          <SubscriptionProvider>
            <AppShell>{children}</AppShell>
          </SubscriptionProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}
