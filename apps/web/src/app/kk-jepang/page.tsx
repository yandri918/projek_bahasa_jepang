"use client";

import React, { useState } from "react";
import { FileSpreadsheet } from "lucide-react";
import { KkJepangGenerator } from "@/components/KkJepangGenerator";
import { OfficialDocGenerator } from "@/components/OfficialDocGenerator";
import { IsaTgPackGenerator } from "@/components/IsaTgPackGenerator";

type DocTab = "isa-tg" | "kk" | "akta" | "nikah" | "ijazah";

const DOC_TABS: { id: DocTab; label: string; jp: string }[] = [
  { id: "isa-tg", label: "Paket Imigrasi TG (11 Form)", jp: "出入国在留管理庁 参考様式" },
  { id: "kk", label: "Kartu Keluarga (KK)", jp: "戸籍謄本" },
  { id: "akta", label: "Akta Kelahiran", jp: "出生証明書" },
  { id: "nikah", label: "Surat / Buku Nikah", jp: "婚姻証明書" },
  { id: "ijazah", label: "Ijazah", jp: "卒業証明書" },
];

export default function KkJepangPage() {
  const [activeDoc, setActiveDoc] = useState<DocTab>("isa-tg");

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-[#192741]/10 bg-white p-6 shadow-sm print:hidden">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#08665B]/12 px-3 py-1 text-xs font-bold text-[#08665B]">
          <FileSpreadsheet className="h-3.5 w-3.5" /> Dokumen Administrasi Visa TG &amp; Fuyou Koujo (扶養控除)
        </span>
        <h1 className="mt-2.5 text-2xl font-bold text-[#192741]">
          Generator Dokumen Resmi Versi Bahasa Jepang
        </h1>
        <p className="mt-1 max-w-3xl text-sm text-[#192741]/70">
          Susun <strong>11 Formulir Resmi Imigrasi Jepang TG (参考様式第1-3〜5-8号)</strong> serta
          terjemahan <strong>KK (戸籍謄本)</strong>, <strong>Akta Kelahiran (出生証明書)</strong>,{" "}
          <strong>Surat Nikah (婚姻証明書)</strong>, dan <strong>Ijazah (卒業証明書)</strong> siap
          cetak PDF.
        </p>

        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {DOC_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveDoc(t.id)}
              className={`rounded-2xl border-2 px-3.5 py-2.5 text-left transition ${
                activeDoc === t.id
                  ? "border-[#08665B] bg-[#08665B] text-white shadow-xs"
                  : "border-[#192741]/12 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/50"
              }`}
            >
              <div className="text-xs font-bold">{t.label}</div>
              <div
                className={`mt-0.5 text-[11px] ${
                  activeDoc === t.id ? "text-white/85" : "text-[#192741]/60"
                }`}
              >
                {t.jp}
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeDoc === "isa-tg" ? (
        <IsaTgPackGenerator />
      ) : activeDoc === "kk" ? (
        <KkJepangGenerator />
      ) : (
        <OfficialDocGenerator kind={activeDoc} />
      )}
    </div>
  );
}
