import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Admin CMS Katalog Global",
  description: "Panel admin internal untuk kurasi materi Bunpou, Kotoba, dan Kanji.",
  path: "/admin",
  noIndex: true,
});

export default function AdminLayout({ children }: { children: ReactNode }) {
  return children;
}
