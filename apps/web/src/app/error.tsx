"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log sanitized client error digest for diagnostics without exposing secrets
    if (error?.digest) {
      // eslint-disable-next-line no-console
      console.error("App error boundary caught digest:", error.digest);
    }
  }, [error]);

  return (
    <div className="mx-auto my-12 max-w-lg rounded-3xl border border-[#E77960]/35 bg-white p-8 text-center shadow-sm">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E77960]/15 text-[#c9563c]">
        <AlertTriangle className="h-7 w-7" />
      </div>
      <h1 className="mt-4 text-xl font-extrabold text-[#192741]">
        Terjadi Kendala Sementara
      </h1>
      <p className="mt-2 text-xs leading-relaxed text-[#192741]/70">
        Halaman ini mengalami gangguan tak terduga. Progres belajarmu tetap aman tersimpan di
        perangkat. Silakan muat ulang atau kembali ke Beranda.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-2.5">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#065249]"
        >
          <RotateCcw className="h-4 w-4" /> Coba Muat Ulang
        </button>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-5 py-2.5 text-xs font-bold text-[#192741] hover:border-[#08665B]"
        >
          <Home className="h-4 w-4" /> Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
