import type { ReactNode } from "react";
import Link from "next/link";
import { currentUser } from "@clerk/nextjs/server";
import { createPageMetadata } from "@/lib/seo";
import { isAdminEmail } from "@/lib/aiQuota";

export const dynamic = "force-dynamic";

export const metadata = createPageMetadata({
  title: "Admin CMS Katalog Global",
  description: "Panel admin internal untuk kurasi materi Bunpou, Kotoba, dan Kanji.",
  path: "/admin",
  noIndex: true,
});

export default async function AdminLayout({ children }: { children: ReactNode }) {
  let allowed = false;
  try {
    const user = await currentUser();
    if (user) {
      const role = typeof user.publicMetadata?.role === "string" ? user.publicMetadata.role : "";
      const emails = user.emailAddresses.map((e) => e.emailAddress.trim().toLowerCase());
      allowed = role === "admin" || emails.some((e) => isAdminEmail(e));
    }
  } catch {
    allowed = false;
  }

  if (!allowed) {
    return (
      <main className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-6 text-center">
        <div className="rounded-3xl border border-[#E6DFD8] bg-white p-8 shadow-sm">
          <p className="text-xs font-bold tracking-wider text-[#A9583E] uppercase">
            Akses Terbatas · 403
          </p>
          <h1 className="mt-2 text-2xl font-black text-[#141413]">
            Halaman Khusus Admin
          </h1>
          <p className="mt-2 text-sm text-[#4D4B47]">
            Halaman ini hanya dapat diakses oleh akun pemilik (`ADMIN_EMAILS`).
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center justify-center rounded-2xl bg-[#08665B] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#065249]"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </main>
    );
  }

  return children;
}
