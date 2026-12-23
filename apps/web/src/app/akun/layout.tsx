import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Akun & Sinkronisasi Cloud",
  description: "Kelola akun AI Sensei dan sinkronisasi progres belajar lintas perangkat.",
  path: "/akun",
  noIndex: true,
});

export default function AkunLayout({ children }: { children: ReactNode }) {
  return children;
}
