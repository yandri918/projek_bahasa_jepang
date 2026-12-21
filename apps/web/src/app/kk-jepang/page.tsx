"use client";

import React from "react";
import { FileSpreadsheet } from "lucide-react";
import { KkJepangGenerator } from "@/components/KkJepangGenerator";

export default function KkJepangPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-[#192741]/10 bg-white p-6 shadow-sm print:hidden">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#08665B]/12 px-3 py-1 text-xs font-bold text-[#08665B]">
          <FileSpreadsheet className="h-3.5 w-3.5" /> Dokumen Administrasi Jepang · 戸籍謄本
        </span>
        <h1 className="mt-2.5 text-2xl font-bold text-[#192741]">
          Generator Kartu Keluarga (KK) Versi Bahasa Jepang
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-[#192741]/70">
          Terjemahkan Kartu Keluarga Indonesia ke format resmi <strong>戸籍謄本</strong> (15 kolom,
          10 baris, format tanggal <code>年・月・日</code>) untuk keperluan pengajuan visa,
          tanggungan pajak (扶養控除), atau pemberkasan LPK/SO &amp; perusahaan Jepang.
        </p>
      </div>

      <KkJepangGenerator />
    </div>
  );
}
