"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, KeyRound, Lock } from "lucide-react";

export function ClassAccessGate({ packageTitle, packageId }: { packageTitle: string; packageId: string }) {
  const router = useRouter();
  const [classCode, setClassCode] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/class/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ classCode, fullName }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Gagal masuk kelas.");
        return;
      }
      router.refresh();
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-lg flex-col justify-center px-4 py-10">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <span className="font-mono text-[11px] font-bold text-slate-400">{packageId}</span>
            <h1 className="text-lg font-black text-slate-900">{packageTitle}</h1>
          </div>
        </div>

        <p className="text-xs leading-relaxed text-slate-600">
          Paket ujian penuh ini hanya tersedia untuk peserta <strong>Kelas Sensei</strong>. Masukkan{" "}
          <strong>Kode Kelas</strong> dari sensei Anda dan <strong>Nama Lengkap</strong> untuk membuka akses dan
          mencatat skor otomatis ke rekap kelas.
        </p>

        <form onSubmit={handleJoin} className="space-y-3">
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">Kode Kelas</label>
            <input
              type="text"
              required
              value={classCode}
              onChange={(e) => setClassCode(e.target.value.toUpperCase())}
              placeholder="Contoh: BUDI-JFT-01"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-bold uppercase text-slate-900 focus:border-teal-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">Nama Lengkap Siswa</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Contoh: Andi Pratama"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-extrabold text-white hover:bg-teal-500 disabled:opacity-50"
          >
            <KeyRound className="h-4 w-4" />
            {loading ? "Memeriksa..." : "Masuk Kelas & Buka Ujian"}
          </button>
        </form>

        <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
          <Link href="/" className="inline-flex items-center gap-1 font-bold text-slate-600 hover:text-teal-700">
            <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Katalog
          </Link>
          <Link href="/ujian/trial-jft" className="font-bold text-teal-700 hover:underline">
            Coba Free Trial Dulu →
          </Link>
        </div>
      </div>
    </div>
  );
}
