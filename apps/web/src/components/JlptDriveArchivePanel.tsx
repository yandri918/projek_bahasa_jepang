"use client";

import React, { useMemo, useState } from "react";
import {
  Download,
  ExternalLink,
  FileText,
  FolderOpen,
  Search,
  Star,
} from "lucide-react";
import {
  ARCHIVE_DIRECT_PDFS,
  ARCHIVE_SESSION_FOLDERS,
  driveFileDownloadUrl,
  driveFilePreviewUrl,
  driveFolderUrl,
  ROOT_DRIVE_ARCHIVE_URL,
  type ArchiveLevelKey,
} from "@/data/jlptDriveArchive";

const LEVEL_TABS: Array<{ key: "all" | ArchiveLevelKey; label: string }> = [
  { key: "all", label: "Semua Level" },
  { key: "n45", label: "N4 & N5" },
  { key: "n3", label: "JLPT N3" },
  { key: "n2", label: "JLPT N2" },
  { key: "n1", label: "JLPT N1" },
];

export function JlptDriveArchivePanel() {
  const [levelFilter, setLevelFilter] = useState<"all" | ArchiveLevelKey>("all");
  const [search, setSearch] = useState("");

  const filteredPdfs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ARCHIVE_DIRECT_PDFS.filter((p) => {
      if (levelFilter !== "all" && p.levelKey !== levelFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.levelLabel.toLowerCase().includes(q)
      );
    });
  }, [levelFilter, search]);

  const filteredSessions = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ARCHIVE_SESSION_FOLDERS.filter((s) => {
      if (levelFilter !== "all" && s.levelKey !== levelFilter) return false;
      if (!q) return true;
      return (
        s.label.toLowerCase().includes(q) ||
        s.levelLabel.toLowerCase().includes(q) ||
        String(s.year).includes(q) ||
        (s.note ?? "").toLowerCase().includes(q)
      );
    });
  }, [levelFilter, search]);

  return (
    <div className="space-y-5">
      {/* Header & Filter Bar */}
      <div className="space-y-4 rounded-3xl border border-[#192741]/12 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#08665B]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#08665B]">
              <Download className="h-3.5 w-3.5" />
              Arsip PDF Mandiri · 70+ Paket Ujian JLPT (2010–2023)
            </div>
            <h2 className="mt-1.5 text-lg font-extrabold text-[#192741]">
              Unduh Mandiri Soal, Kunci Jawaban, Script Menyimak &amp; Lembar Jawaban
            </h2>
            <p className="mt-0.5 text-xs text-[#192741]/65">
              Seluruh arsip tahun 2010–2023 tersusun rapi per level dan tahun terbaru agar mudah
              diunduh atau dicetak untuk latihan offline.
            </p>
          </div>

          <a
            href={ROOT_DRIVE_ARCHIVE_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#065249]"
          >
            Buka Folder Induk Drive <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="flex flex-col gap-2.5 border-t border-[#192741]/10 pt-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {LEVEL_TABS.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setLevelFilter(t.key)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  levelFilter === t.key
                    ? "bg-[#192741] text-white"
                    : "bg-[#FAF8F3] text-[#192741]/75 hover:bg-[#08665B]/10"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#192741]/45" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari tahun (mis. 2022, 2021)..."
              className="w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] py-1.5 pr-3 pl-9 text-xs text-[#192741] outline-none focus:border-[#08665B]"
            />
          </div>
        </div>
      </div>

      {/* Direct-Download Compilations & Answer Sheets */}
      {filteredPdfs.length > 0 && (
        <section className="space-y-2.5">
          <div className="flex items-center justify-between px-1">
            <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-[#192741]">
              <FileText className="h-4 w-4 text-[#08665B]" />
              Download Langsung PDF (Lembar Jawaban, Soal Bintang ★ &amp; Script)
            </h3>
            <span className="text-[11px] font-semibold text-[#192741]/55">
              {filteredPdfs.length} file siap unduh
            </span>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {filteredPdfs.map((pdf) => (
              <div
                key={pdf.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#08665B]/12 px-2.5 py-0.5 text-[10px] font-extrabold text-[#08665B]">
                      {pdf.category === "soal_bintang" && <Star className="h-3 w-3" />}
                      JLPT {pdf.levelLabel}
                    </span>
                    <span className="text-[11px] font-semibold text-[#192741]/55">
                      PDF · {pdf.sizeLabel}
                    </span>
                  </div>
                  <div className="mt-2 text-sm font-bold text-[#192741]">{pdf.title}</div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={driveFileDownloadUrl(pdf.driveId)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#08665B] px-3 py-2 text-xs font-bold text-white hover:bg-[#065249]"
                  >
                    <Download className="h-3.5 w-3.5" /> Unduh PDF
                  </a>
                  <a
                    href={driveFilePreviewUrl(pdf.driveId)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs font-bold text-[#192741] hover:border-[#08665B]"
                  >
                    Lihat <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Year-by-Year Exam Session Folders */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-[#192741]">
            <FolderOpen className="h-4 w-4 text-[#08665B]" />
            Paket Soal Per Tahun &amp; Sesi ({filteredSessions.length} sesi)
          </h3>
          <span className="text-[11px] font-semibold text-[#192741]/55">
            Diurutkan terbaru → lama
          </span>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSessions.map((ses) => (
            <a
              key={ses.id}
              href={driveFolderUrl(ses.driveId)}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-3 rounded-2xl border border-[#192741]/10 bg-white p-3.5 shadow-xs transition hover:border-[#08665B] hover:bg-[#08665B]/4"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="rounded-md bg-[#192741] px-1.5 py-0.5 text-[10px] font-extrabold text-white">
                    {ses.levelLabel}
                  </span>
                  <span className="text-xs font-extrabold text-[#192741] group-hover:text-[#08665B]">
                    {ses.label}
                  </span>
                </div>
                <div className="mt-1 truncate text-[11px] text-[#192741]/60">
                  {ses.note ?? "PDF Soal, Jawaban & Script"}
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#FAF8F3] px-2.5 py-1.5 text-[11px] font-bold text-[#08665B] group-hover:bg-[#08665B] group-hover:text-white">
                Buka <ExternalLink className="h-3 w-3" />
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
