"use client";

import React from "react";
import Link from "next/link";
import { BookOpen, ShieldCheck } from "lucide-react";
import { AdminSubscribersPanel } from "@/components/AdminSubscribersPanel";

export default function AdminDashboardPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-12">
      <div className="rounded-3xl border border-[#E6DFD8] bg-[#FAF9F5] p-6 shadow-xs sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#08665B]/12 px-3 py-1 text-xs font-bold text-[#08665B]">
              <ShieldCheck className="h-3.5 w-3.5" /> Panel Owner
            </span>
            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#141413]">
              Pelanggan &amp; Langganan
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-[#192741]/70 sm:text-sm">
              Pantau seluruh akun terdaftar, status paket aktif, transaksi Midtrans, dan atur paket
              secara manual.
            </p>
          </div>

          <Link
            href="/admin/materi"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6DFD8] bg-white px-3.5 py-2 text-xs font-bold text-[#192741] transition hover:border-[#08665B]"
          >
            <BookOpen className="h-3.5 w-3.5 text-[#08665B]" /> Kelola Materi (CMS)
          </Link>
        </div>

        <AdminSubscribersPanel />
      </div>
    </div>
  );
}
