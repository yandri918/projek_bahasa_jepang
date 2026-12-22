"use client";

import React, { useRef, useState } from "react";
import { CheckCircle2, Download, ShieldCheck, Upload } from "lucide-react";
import { buildProgressBackup, restoreProgressBackup } from "@/lib/progressBackup";

export function ProgressBackupCard({ onRestored }: { onRestored?: () => void }) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const handleExport = () => {
    const payload = buildProgressBackup();
    const keyCount = Object.keys(payload.data).length;
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const dateTag = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `ai-sensei-backup-${dateTag}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatus({
      type: "ok",
      text: `Backup berhasil diunduh (${keyCount} modul progres: Unit Belajar, Buku Kesalahan, FSRS, Kanji, Simulasi).`,
    });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const res = restoreProgressBackup(text);
      if (!res.ok) {
        setStatus({ type: "err", text: res.error ?? "Gagal memulihkan backup." });
      } else {
        setStatus({
          type: "ok",
          text: `Berhasil memulihkan ${res.restoredKeys} modul progres!`,
        });
        onRestored?.();
      }
    } finally {
      e.target.value = "";
    }
  };

  return (
    <div className="rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2 text-sm font-bold text-[#192741]">
        <ShieldCheck className="h-4 w-4 text-[#08665B]" />
        Backup &amp; Pulihkan Progres Lokal (JSON)
      </div>
      <p className="mt-1 text-xs leading-relaxed text-[#192741]/65">
        Simpan cadangan seluruh progres (25 Unit Belajar, Buku Kesalahan, Kartu FSRS, Riwayat Kanji
        &amp; Simulasi) ke file JSON agar aman saat ganti HP atau browser.
      </p>

      <div className="mt-4 flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={handleExport}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white hover:bg-[#065249]"
        >
          <Download className="h-3.5 w-3.5" /> Unduh File Backup (.json)
        </button>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-4 py-2 text-xs font-bold text-[#192741] hover:border-[#08665B]"
        >
          <Upload className="h-3.5 w-3.5 text-[#08665B]" /> Pulihkan dari File
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          onChange={handleImportFile}
          className="hidden"
        />
      </div>

      {status && (
        <div
          className={`mt-3 flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold ${
            status.type === "ok"
              ? "bg-[#08665B]/10 text-[#08665B]"
              : "bg-[#E77960]/12 text-[#c9563c]"
          }`}
        >
          {status.type === "ok" && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />}
          <span>{status.text}</span>
        </div>
      )}
    </div>
  );
}
