import type { MetadataRoute } from "next";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://web-production-e6ce1ae8.up.railway.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/pemula",
    "/lanjutan",
    "/belajar",
    "/kotoba",
    "/bunpou",
    "/kanji",
    "/scan-kanji",
    "/im-japan",
    "/jft-basic",
    "/karier",
    "/kk-jepang",
    "/simulasi",
    "/sensei",
    "/berita",
    "/sumber-belajar",
    "/progres",
    "/tes-awal",
  ];

  const now = new Date();
  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
