"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import {
  AlertCircle,
  BookMarked,
  CheckCircle2,
  Database,
  Download,
  Eye,
  EyeOff,
  FileSpreadsheet,
  KeyRound,
  Layers,
  PenTool,
  Save,
  ShieldCheck,
  Trash2,
  Upload,
  Users,
} from "lucide-react";
import { AdminSubscribersPanel } from "@/components/AdminSubscribersPanel";

type AdminTab = "bunpou" | "kotoba" | "kanji" | "katalog" | "pelanggan";

interface CmsCatalogItem {
  external_id: string;
  kind: "bunpou" | "kotoba" | "kanji";
  jlpt_level: number;
  title: string;
  payload: Record<string, unknown>;
  is_published: boolean;
  updated_by: string | null;
  updated_at: string;
}

interface CsvValidationRow {
  lineNumber: number;
  external_id: string;
  jlpt_level: number;
  word: string;
  reading: string;
  meanings_id: string[];
  example_ja: string;
  example_id: string;
  error?: string;
}

export default function AdminCmsPage() {
  const { user } = useUser();
  const [tab, setTab] = useState<AdminTab>("bunpou");
  const [storageMode, setStorageMode] = useState<"postgres" | "supabase" | "preview">("preview");
  const [adminAuthorized, setAdminAuthorized] = useState<boolean>(false);
  const [adminSecretInput, setAdminSecretInput] = useState<string>("");
  const [catalogItems, setCatalogItems] = useState<CmsCatalogItem[]>([]);
  const [statusMsg, setStatusMsg] = useState<{ type: "ok" | "warn" | "err"; text: string } | null>(
    null
  );
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [dbCounts, setDbCounts] = useState<{
    jftPractice: number;
    jftIrodori: number;
    kotoba: number;
    kanji: number;
    cmsItems: number;
  } | null>(null);

  // Bunpou Form State
  const [bpLevel, setBpLevel] = useState(5);
  const [bpPattern, setBpPattern] = useState("〜てもいいですか");
  const [bpFormation, setBpFormation] = useState("KK bentuk て + もいいですか");
  const [bpPoliteness, setBpPoliteness] = useState("polite");
  const [bpMeaningId, setBpMeaningId] = useState("bolehkah ~?");
  const [bpExplanationId, setBpExplanationId] = useState(
    "Digunakan untuk meminta izin secara sopan kepada lawan bicara."
  );
  const [bpExampleJa, setBpExampleJa] = useState("ここで写真を撮ってもいいですか。");
  const [bpExampleReading, setBpExampleReading] = useState(
    "ここ で しゃしん を とっても いい ですか。"
  );
  const [bpExampleId, setBpExampleId] = useState("Bolehkah saya mengambil foto di sini?");
  const [bpConfused, setBpConfused] = useState("〜てはいけません (tidak boleh)");
  const [bpPublished, setBpPublished] = useState(true);

  // Kotoba Bulk CSV State
  const csvFileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [csvText, setCsvText] = useState(
    "external_id,jlpt_level,word,reading,meanings_id,example_ja,example_id\n" +
      "cms-n5-eki,5,駅,えき,stasiun,駅で友達を待ちます。,Saya menunggu teman di stasiun.\n" +
      "cms-n4-shimekiru,4,締め切り,しめきり,tenggat waktu,レポートの締め切りは金曜日です。,Tenggat laporan adalah hari Jumat."
  );
  const [csvRows, setCsvRows] = useState<CsvValidationRow[]>([]);

  // Kanji Curation State
  const [kjChar, setKjChar] = useState("待");
  const [kjMeaningsId, setKjMeaningsId] = useState("menunggu");
  const [kjMnemonicId, setKjMnemonicId] = useState(
    "Langkah kaki (彳) berhenti di depan kuil (寺) untuk MENUNGGU teman."
  );
  const [kjSimilar, setKjSimilar] = useState("持, 特, 時");
  const [kjPublished, setKjPublished] = useState(true);

  const signedInEmail = user?.primaryEmailAddress?.emailAddress ?? null;

  const buildHeaders = useCallback(
    (includeJson = true): Record<string, string> => {
      const headers: Record<string, string> = {};
      if (includeJson) headers["Content-Type"] = "application/json";
      if (adminSecretInput.trim()) headers["X-Admin-Secret"] = adminSecretInput.trim();
      return headers;
    },
    [adminSecretInput]
  );

  const refreshAdminStatus = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/content", {
        headers: buildHeaders(false),
        cache: "no-store",
      });
      const d = (await res.json()) as {
        postgresReady?: boolean;
        supabaseAdminReady?: boolean;
        storageMode?: "postgres" | "supabase" | "preview";
        authorized?: boolean;
        items?: CmsCatalogItem[];
      };
      setStorageMode(
        d.storageMode ?? (d.postgresReady ? "postgres" : d.supabaseAdminReady ? "supabase" : "preview")
      );
      setAdminAuthorized(Boolean(d.authorized));
      if (Array.isArray(d.items)) {
        setCatalogItems(d.items);
      }
    } catch {
      setStorageMode("preview");
      setAdminAuthorized(false);
    }
  }, [buildHeaders]);

  useEffect(() => {
    void refreshAdminStatus();
  }, [refreshAdminStatus]);

  const handleSaveBunpou = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: buildHeaders(true),
        body: JSON.stringify({
          kind: "bunpou",
          data: {
            jlpt_level: bpLevel,
            pattern: bpPattern,
            formation: bpFormation,
            politeness_level: bpPoliteness,
            meaning_id: bpMeaningId,
            explanation_id: bpExplanationId,
            examples: bpExampleJa.trim()
              ? [{ ja: bpExampleJa.trim(), reading: bpExampleReading.trim(), id: bpExampleId.trim() }]
              : [],
            confused_with: bpConfused
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean),
            is_published: bpPublished,
          },
        }),
      });
      const data = (await res.json()) as {
        savedToPostgres?: boolean;
        savedToSupabase?: boolean;
        id?: string;
        message?: string;
        error?: string;
      };
      if (!res.ok) {
        setStatusMsg({ type: "err", text: data.error || "Gagal menyimpan bunpou." });
      } else if (data.savedToPostgres || data.savedToSupabase) {
        setStatusMsg({
          type: "ok",
          text: `Bunpou "${bpPattern}" berhasil disimpan ke Katalog Global (ID: ${data.id})!`,
        });
        await refreshAdminStatus();
      } else {
        setStatusMsg({ type: "warn", text: data.message || "Mode pratinjau aktif." });
      }
    } catch {
      setStatusMsg({ type: "err", text: "Gagal menghubungi server Admin CMS." });
    } finally {
      setSaving(false);
    }
  };

  const parseCsvLine = (line: string): string[] => {
    const out: string[] = [];
    let current = "";
    let inQuotes = false;
    for (let i = 0; i < line.length; i += 1) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          current += '"';
          i += 1;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === "," && !inQuotes) {
        out.push(current.trim());
        current = "";
      } else {
        current += ch;
      }
    }
    out.push(current.trim());
    return out;
  };

  const validateCsvContent = (rawCsv: string, sourceLabel?: string) => {
    const clean = rawCsv.replace(/^\uFEFF/, "");
    const lines = clean
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length <= 1) {
      setCsvRows([]);
      setStatusMsg({ type: "err", text: "CSV harus berisi header dan minimal 1 baris data." });
      return;
    }

    const seenIds = new Set<string>();
    const parsed: CsvValidationRow[] = [];
    for (let i = 1; i < lines.length; i += 1) {
      const cols = parseCsvLine(lines[i]);
      const [external_id = "", lvlStr = "", word = "", reading = "", meaningStr = "", example_ja = "", example_id = ""] =
        cols;
      const jlpt_level = Number.parseInt(lvlStr, 10);
      const meanings_id = meaningStr
        .split(";")
        .map((m) => m.trim())
        .filter(Boolean);

      let error: string | undefined;
      if (!external_id) error = "external_id kosong";
      else if (seenIds.has(external_id)) error = `ID ganda: ${external_id}`;
      else if (!Number.isInteger(jlpt_level) || jlpt_level < 1 || jlpt_level > 5)
        error = "jlpt_level harus 1–5";
      else if (!word) error = "kolom word kosong";
      else if (meanings_id.length === 0) error = "kolom meanings_id kosong";

      if (external_id) seenIds.add(external_id);
      parsed.push({
        lineNumber: i + 1,
        external_id,
        jlpt_level: Number.isNaN(jlpt_level) ? 5 : jlpt_level,
        word,
        reading: reading || word,
        meanings_id,
        example_ja,
        example_id,
        error,
      });
    }

    setCsvRows(parsed);
    const validCount = parsed.filter((r) => !r.error).length;
    const errCount = parsed.length - validCount;
    setStatusMsg({
      type: errCount === 0 ? "ok" : "warn",
      text: `${sourceLabel ? `File "${sourceLabel}" dimuat — ` : ""}Validasi selesai: ${validCount} baris valid, ${errCount} baris perlu perbaikan.`,
    });
  };

  const handleValidateCsv = () => {
    validateCsvContent(csvText);
  };

  const handleDownloadCsvTemplate = () => {
    const template =
      "\uFEFFexternal_id,jlpt_level,word,reading,meanings_id,example_ja,example_id\n" +
      "cms-n5-eki,5,駅,えき,stasiun,駅で友達を待ちます。,Saya menunggu teman di stasiun.\n" +
      "cms-n4-shimekiru,4,締め切り,しめきり,tenggat waktu;batas akhir,レポートの締め切りは金曜日です。,Tenggat laporan adalah hari Jumat.\n" +
      "cms-n4-yoyaku,4,予約,よやく,reservasi;pemesanan,病院の予約をしました。,Saya sudah membuat reservasi rumah sakit.\n";
    const blob = new Blob([template], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "template-kotoba-ai-sensei.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleUploadCsvFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".csv") && !file.name.toLowerCase().endsWith(".txt")) {
      setStatusMsg({ type: "err", text: "Format file harus .csv (simpan dari Excel/Google Sheets sebagai CSV UTF-8)." });
      e.target.value = "";
      return;
    }
    try {
      const content = (await file.text()).replace(/^\uFEFF/, "");
      setUploadedFileName(file.name);
      setCsvText(content);
      validateCsvContent(content, file.name);
    } catch {
      setStatusMsg({ type: "err", text: "Gagal membaca file CSV yang dipilih." });
    } finally {
      e.target.value = "";
    }
  };

  const handleImportValidCsv = async () => {
    const valid = csvRows.filter((r) => !r.error);
    if (valid.length === 0) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: buildHeaders(true),
        body: JSON.stringify({ kind: "kotoba", data: { items: valid } }),
      });
      const data = (await res.json()) as {
        savedToPostgres?: boolean;
        savedToSupabase?: boolean;
        count?: number;
        error?: string;
      };
      if (!res.ok) {
        setStatusMsg({ type: "err", text: data.error || "Gagal impor kosakata." });
      } else if (data.savedToPostgres || data.savedToSupabase) {
        setStatusMsg({
          type: "ok",
          text: `${data.count} kosakata valid berhasil disimpan ke Railway PostgreSQL!`,
        });
        await refreshAdminStatus();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleSaveKanji = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: buildHeaders(true),
        body: JSON.stringify({
          kind: "kanji",
          data: {
            character: kjChar,
            meanings_id: kjMeaningsId,
            mnemonic_id: kjMnemonicId,
            similar_kanji: kjSimilar,
            is_published: kjPublished,
          },
        }),
      });
      const data = (await res.json()) as {
        savedToPostgres?: boolean;
        savedToSupabase?: boolean;
        error?: string;
      };
      if (!res.ok) {
        setStatusMsg({ type: "err", text: data.error || "Gagal memperbarui kurasi kanji." });
      } else if (data.savedToPostgres || data.savedToSupabase) {
        setStatusMsg({
          type: "ok",
          text: `Kurasi Kanji "${kjChar}" berhasil disimpan ke Katalog Global!`,
        });
        await refreshAdminStatus();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (item: CmsCatalogItem) => {
    await fetch("/api/admin/content", {
      method: "POST",
      headers: buildHeaders(true),
      body: JSON.stringify({
        kind: item.kind,
        action: "toggle_publish",
        data: { external_id: item.external_id, is_published: !item.is_published },
      }),
    });
    await refreshAdminStatus();
  };

  const handleDeleteItem = async (item: CmsCatalogItem) => {
    await fetch("/api/admin/content", {
      method: "POST",
      headers: buildHeaders(true),
      body: JSON.stringify({
        kind: item.kind,
        action: "delete",
        data: { external_id: item.external_id },
      }),
    });
    setStatusMsg({ type: "ok", text: `Item "${item.title}" dihapus dari katalog CMS.` });
    await refreshAdminStatus();
  };

  const refreshDbCounts = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/seed-content", {
        headers: buildHeaders(false),
        cache: "no-store",
      });
      if (!res.ok) return;
      const data = (await res.json()) as {
        configured?: boolean;
        counts?: {
          jftPractice: number;
          jftIrodori: number;
          kotoba: number;
          kanji: number;
          cmsItems: number;
        };
      };
      if (data.counts) setDbCounts(data.counts);
    } catch {
      // ignore
    }
  }, [buildHeaders]);

  useEffect(() => {
    if (adminAuthorized) {
      void refreshDbCounts();
    }
  }, [adminAuthorized, refreshDbCounts]);

  const handleSeedDatabase = async (scope: "all" | "jft" | "kotoba" | "kanji" = "all") => {
    setSeeding(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/admin/seed-content", {
        method: "POST",
        headers: buildHeaders(true),
        body: JSON.stringify({ scope }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        counts?: {
          jftPractice: number;
          jftIrodori: number;
          kotoba: number;
          kanji: number;
          cmsItems: number;
        };
      };
      if (!res.ok) {
        setStatusMsg({ type: "err", text: data.error || "Gagal sinkronisasi ke PostgreSQL." });
      } else {
        if (data.counts) setDbCounts(data.counts);
        setStatusMsg({
          type: "ok",
          text: data.message || "Sinkronisasi PostgreSQL & refresh cache berhasil!",
        });
      }
    } catch {
      setStatusMsg({ type: "err", text: "Gagal menghubungi server sinkronisasi." });
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Modern Editorial Header */}
      <section className="rounded-3xl border border-[#E6DFD8] bg-[#FAF9F5] p-6 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#08665B]/12 px-3 py-1 text-[11px] font-bold text-[#08665B]">
              <ShieldCheck className="h-3.5 w-3.5" /> Admin CMS Tanpa Coding · Katalog Global
            </span>
            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#141413]">
              Kelola Bunpou, Kosakata CSV &amp; Kurasi Kanji
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-[#192741]/70 sm:text-sm">
              Tambah, terbitkan, atau perbarui materi belajar langsung ke{" "}
              <strong>Railway PostgreSQL</strong> melalui akun Clerk Admin tanpa perlu edit kode.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-bold ${
                storageMode === "postgres"
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-amber-100 text-amber-800"
              }`}
            >
              <Database className="h-3.5 w-3.5" />
              {storageMode === "postgres"
                ? "Railway PostgreSQL Aktif"
                : storageMode === "supabase"
                  ? "Supabase Aktif"
                  : "Mode Pratinjau"}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-bold ${
                adminAuthorized ? "bg-[#08665B] text-white" : "bg-white text-[#192741]/75 border border-[#E6DFD8]"
              }`}
            >
              <KeyRound className="h-3.5 w-3.5" />
              {adminAuthorized ? `Admin: ${signedInEmail || "Terverifikasi"}` : "Perlu Akses Admin"}
            </span>
          </div>
        </div>

        {/* PostgreSQL Master Catalog & Cache Sync Bar */}
        {adminAuthorized && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#08665B]/20 bg-white p-3.5 text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-bold text-[#141413]">PostgreSQL + Cache:</span>
              <span className="rounded-lg bg-[#FAF9F5] px-2.5 py-1 font-semibold text-[#192741]">
                JFT: {dbCounts ? (dbCounts.jftPractice + dbCounts.jftIrodori).toLocaleString("id-ID") : "—"} soal
              </span>
              <span className="rounded-lg bg-[#FAF9F5] px-2.5 py-1 font-semibold text-[#192741]">
                Kotoba: {dbCounts ? dbCounts.kotoba.toLocaleString("id-ID") : "—"}
              </span>
              <span className="rounded-lg bg-[#FAF9F5] px-2.5 py-1 font-semibold text-[#192741]">
                Kanji: {dbCounts ? dbCounts.kanji.toLocaleString("id-ID") : "—"}
              </span>
            </div>
            <button
              type="button"
              disabled={seeding}
              onClick={() => handleSeedDatabase("all")}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#065249] disabled:opacity-60"
            >
              <Database className="h-3.5 w-3.5" />
              {seeding ? "Menyinkronkan..." : "Sinkronkan Semua ke PostgreSQL"}
            </button>
          </div>
        )}

        {/* Optional Admin Secret Bar (only if not yet authorized via Clerk) */}
        {!adminAuthorized && (
          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-[#CC785C]/30 bg-white p-3.5 text-xs">
            <input
              type="password"
              value={adminSecretInput}
              onChange={(e) => setAdminSecretInput(e.target.value)}
              placeholder="Masukkan ADMIN_API_SECRET (opsional jika akun belum ada di ADMIN_EMAILS)..."
              className="min-w-[260px] flex-1 rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 text-xs outline-none focus:border-[#08665B]"
            />
            <button
              type="button"
              onClick={() => void refreshAdminStatus()}
              className="rounded-xl bg-[#08665B] px-4 py-2 font-bold text-white hover:bg-[#065249]"
            >
              Verifikasi Akses
            </button>
          </div>
        )}

        {/* 5 Clean Tabs */}
        <div className="mt-5 flex flex-wrap gap-1.5 rounded-xl bg-white p-1.5 text-xs font-bold">
          {(
            [
              { id: "bunpou", label: "1. Tambah Bunpou", icon: BookMarked },
              { id: "kotoba", label: "2. Impor Kotoba (CSV)", icon: FileSpreadsheet },
              { id: "kanji", label: "3. Kurasi Kanji", icon: PenTool },
              { id: "katalog", label: `4. Katalog Tersimpan (${catalogItems.length})`, icon: Layers },
              { id: "pelanggan", label: "5. Pelanggan & Langganan", icon: Users },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 transition ${
                  tab === t.id
                    ? "bg-[#08665B] text-white shadow-xs"
                    : "text-[#192741]/75 hover:bg-[#FAF9F5]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" /> {t.label}
              </button>
            );
          })}
        </div>

        {statusMsg && (
          <div
            className={`mt-4 flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold ${
              statusMsg.type === "ok"
                ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                : statusMsg.type === "warn"
                  ? "border-amber-300 bg-amber-50 text-amber-900"
                  : "border-red-300 bg-red-50 text-red-900"
            }`}
          >
            {statusMsg.type === "ok" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" />
            )}
            <span>{statusMsg.text}</span>
          </div>
        )}
      </section>

      {/* TAB 1: BUNPOU FORM + LIVE PREVIEW */}
      {tab === "bunpou" && (
        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <form
            onSubmit={(e) => void handleSaveBunpou(e)}
            className="space-y-4 rounded-3xl border border-[#E6DFD8] bg-white p-6 shadow-xs"
          >
            <h2 className="text-base font-bold text-[#141413]">Tambah / Perbarui Pola Bunpou</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className="block text-[11px] font-bold text-[#192741]/70">Level JLPT</label>
                <select
                  value={bpLevel}
                  onChange={(e) => setBpLevel(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 text-xs font-bold"
                >
                  {[5, 4, 3, 2, 1].map((l) => (
                    <option key={l} value={l}>
                      JLPT N{l}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#192741]/70">Pola Kalimat *</label>
                <input
                  type="text"
                  required
                  value={bpPattern}
                  onChange={(e) => setBpPattern(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#192741]/70">Kesopanan</label>
                <select
                  value={bpPoliteness}
                  onChange={(e) => setBpPoliteness(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 text-xs font-bold"
                >
                  <option value="polite">Sopan (Teineigo)</option>
                  <option value="casual">Kasual</option>
                  <option value="formal">Formal / Keigo</option>
                </select>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-[11px] font-bold text-[#192741]/70">Rumus Pembentukan</label>
                <input
                  type="text"
                  value={bpFormation}
                  onChange={(e) => setBpFormation(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#192741]/70">Arti Bahasa Indonesia *</label>
                <input
                  type="text"
                  required
                  value={bpMeaningId}
                  onChange={(e) => setBpMeaningId(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 text-xs font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#192741]/70">Penjelasan Singkat</label>
              <textarea
                rows={2}
                value={bpExplanationId}
                onChange={(e) => setBpExplanationId(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] p-3 text-xs"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className="block text-[11px] font-bold text-[#192741]/70">Contoh (Jepang)</label>
                <input
                  type="text"
                  value={bpExampleJa}
                  onChange={(e) => setBpExampleJa(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#192741]/70">Furigana</label>
                <input
                  type="text"
                  value={bpExampleReading}
                  onChange={(e) => setBpExampleReading(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#192741]/70">Terjemahan</label>
                <input
                  type="text"
                  value={bpExampleId}
                  onChange={(e) => setBpExampleId(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 text-xs"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <label className="inline-flex items-center gap-2 text-xs font-bold text-[#141413]">
                <input
                  type="checkbox"
                  checked={bpPublished}
                  onChange={(e) => setBpPublished(e.target.checked)}
                  className="accent-[#08665B]"
                />
                Langsung Terbitkan ke Katalog
              </label>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#065249] disabled:opacity-50"
              >
                <Save className="h-3.5 w-3.5" />
                {saving ? "Menyimpan..." : "Simpan Bunpou"}
              </button>
            </div>
          </form>

          {/* Live Card Preview */}
          <div className="rounded-3xl border border-[#E6DFD8] bg-[#FAF9F5] p-6">
            <p className="text-[11px] font-bold tracking-wider text-[#A9583E] uppercase">
              Pratinjau Kartu Siswa
            </p>
            <div className="mt-3 rounded-2xl border border-[#E6DFD8] bg-white p-5 shadow-2xs">
              <span className="rounded-full bg-[#08665B]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#08665B]">
                JLPT N{bpLevel} · {bpPoliteness}
              </span>
              <h3 className="mt-2 text-xl font-black text-[#141413]">{bpPattern || "—"}</h3>
              <p className="mt-1 font-mono text-xs text-[#08665B]">{bpFormation}</p>
              <p className="mt-2 text-sm font-bold text-[#141413]">{bpMeaningId}</p>
              <p className="mt-1 text-xs text-[#192741]/75">{bpExplanationId}</p>
              {bpExampleJa && (
                <div className="mt-3 rounded-xl bg-[#FAF9F5] p-3 text-xs">
                  <p className="font-bold text-[#141413]">{bpExampleJa}</p>
                  <p className="text-[#08665B]">{bpExampleReading}</p>
                  <p className="mt-0.5 text-[#192741]/75">{bpExampleId}</p>
                </div>
              )}
              {bpConfused && (
                <p className="mt-2.5 text-[11px] text-[#A9583E]">
                  <strong>Sering tertukar:</strong> {bpConfused}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: KOTOBA CSV IMPORT */}
      {tab === "kotoba" && (
        <div className="space-y-4 rounded-3xl border border-[#E6DFD8] bg-white p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[#141413]">Impor Kosakata Massal (CSV)</h2>
              <p className="text-xs text-[#192741]/70">
                Upload langsung file <code>.csv</code> dari Excel/Google Sheets atau tempel teks CSV di bawah.
                Format: <code>external_id,jlpt_level,word,reading,meanings_id,example_ja,example_id</code>
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <input
                ref={csvFileInputRef}
                type="file"
                accept=".csv,text/csv"
                onChange={(e) => void handleUploadCsvFile(e)}
                className="hidden"
              />
              <button
                type="button"
                onClick={handleDownloadCsvTemplate}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3.5 py-2 text-xs font-bold text-[#141413] hover:border-[#08665B]"
              >
                <Download className="h-3.5 w-3.5 text-[#08665B]" /> Download Template .csv
              </button>
              <button
                type="button"
                onClick={() => csvFileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#CC785C] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#A9583E]"
              >
                <Upload className="h-3.5 w-3.5" /> Upload File .csv
              </button>
              <button
                type="button"
                onClick={handleValidateCsv}
                className="rounded-xl border border-[#08665B] px-3.5 py-2 text-xs font-bold text-[#08665B] hover:bg-[#08665B]/10"
              >
                Validasi Ulang
              </button>
              <button
                type="button"
                disabled={saving || csvRows.filter((r) => !r.error).length === 0}
                onClick={() => void handleImportValidCsv()}
                className="rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white hover:bg-[#065249] disabled:opacity-45"
              >
                Simpan ke PostgreSQL ({csvRows.filter((r) => !r.error).length})
              </button>
            </div>
          </div>

          {uploadedFileName && (
            <div className="inline-flex items-center gap-2 rounded-xl bg-[#08665B]/8 px-3 py-1.5 text-xs font-semibold text-[#08665B]">
              <FileSpreadsheet className="h-3.5 w-3.5" />
              File dimuat: <strong>{uploadedFileName}</strong> (otomatis tervalidasi)
            </div>
          )}

          <textarea
            rows={6}
            value={csvText}
            onChange={(e) => setCsvText(e.target.value)}
            className="w-full rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-3.5 font-mono text-xs text-[#141413] outline-none focus:border-[#08665B]"
          />

          {csvRows.length > 0 && (
            <div className="overflow-x-auto rounded-2xl border border-[#E6DFD8]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF9F5] text-[#A9583E]">
                  <tr>
                    <th className="p-2.5">Baris</th>
                    <th className="p-2.5">ID</th>
                    <th className="p-2.5">Level</th>
                    <th className="p-2.5">Kata</th>
                    <th className="p-2.5">Arti</th>
                    <th className="p-2.5">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {csvRows.map((r) => (
                    <tr key={`${r.lineNumber}-${r.external_id}`} className="border-t border-[#E6DFD8]">
                      <td className="p-2.5">{r.lineNumber}</td>
                      <td className="p-2.5 font-mono">{r.external_id}</td>
                      <td className="p-2.5">N{r.jlpt_level}</td>
                      <td className="p-2.5 font-bold">
                        {r.word} ({r.reading})
                      </td>
                      <td className="p-2.5">{r.meanings_id.join(", ")}</td>
                      <td className="p-2.5 font-bold">
                        {r.error ? (
                          <span className="text-red-600">{r.error}</span>
                        ) : (
                          <span className="text-emerald-700">✓ Valid</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: KURASI KANJI */}
      {tab === "kanji" && (
        <form
          onSubmit={(e) => void handleSaveKanji(e)}
          className="space-y-4 rounded-3xl border border-[#E6DFD8] bg-white p-6 shadow-xs"
        >
          <h2 className="text-base font-bold text-[#141413]">Kurasi Arti &amp; Mnemonik Kanji</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="block text-[11px] font-bold text-[#192741]/70">Karakter Kanji *</label>
              <input
                type="text"
                required
                maxLength={4}
                value={kjChar}
                onChange={(e) => setKjChar(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 text-lg font-bold"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#192741]/70">Arti Indonesia (pisah koma)</label>
              <input
                type="text"
                value={kjMeaningsId}
                onChange={(e) => setKjMeaningsId(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 text-xs font-semibold"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#192741]/70">Kanji Mirip (pisah koma)</label>
              <input
                type="text"
                value={kjSimilar}
                onChange={(e) => setKjSimilar(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#192741]/70">Cerita Mnemonik Indonesia</label>
            <textarea
              rows={2}
              value={kjMnemonicId}
              onChange={(e) => setKjMnemonicId(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] p-3 text-xs"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="inline-flex items-center gap-2 text-xs font-bold text-[#141413]">
              <input
                type="checkbox"
                checked={kjPublished}
                onChange={(e) => setKjPublished(e.target.checked)}
                className="accent-[#08665B]"
              />
              Terbitkan Kurasi Kanji
            </label>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#065249] disabled:opacity-50"
            >
              <Save className="h-3.5 w-3.5" />
              {saving ? "Menyimpan..." : "Simpan Kurasi Kanji"}
            </button>
          </div>
        </form>
      )}

      {/* TAB 4: KATALOG TERSIMPAN DI RAILWAY POSTGRESQL */}
      {tab === "katalog" && (
        <div className="space-y-3 rounded-3xl border border-[#E6DFD8] bg-white p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[#141413]">
                Katalog Global Tersimpan ({catalogItems.length} Item)
              </h2>
              <p className="text-xs text-[#192741]/70">
                Semua materi yang ditambahkan lewat CMS tersimpan langsung di tabel{" "}
                <code>cms_catalog_items</code> (Railway PostgreSQL).
              </p>
            </div>
            <Link
              href="/belajar"
              className="rounded-xl border border-[#08665B]/30 bg-[#08665B]/8 px-3.5 py-2 text-xs font-bold text-[#08665B]"
            >
              Lihat Pusat Belajar →
            </Link>
          </div>

          {catalogItems.length === 0 ? (
            <div className="rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-6 text-center text-xs text-[#192741]/65">
              Belum ada materi custom di katalog CMS. Tambahkan Bunpou, Kotoba CSV, atau Kurasi Kanji
              pada tab 1–3 untuk langsung tersimpan ke PostgreSQL.
            </div>
          ) : (
            <div className="space-y-2">
              {catalogItems.map((item) => (
                <div
                  key={item.external_id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-3.5 text-xs"
                >
                  <div>
                    <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#A9583E] uppercase">
                      {item.kind} · N{item.jlpt_level}
                    </span>
                    <p className="mt-1 text-sm font-bold text-[#141413]">{item.title}</p>
                    <p className="text-[11px] text-[#192741]/60">
                      ID: {item.external_id} · Oleh: {item.updated_by || "Admin"}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void handleTogglePublish(item)}
                      className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 font-bold ${
                        item.is_published
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {item.is_published ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                      {item.is_published ? "Terbit" : "Draft"}
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteItem(item)}
                      className="rounded-xl border border-red-200 bg-white p-2 text-red-600 hover:bg-red-50"
                      title="Hapus item"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "pelanggan" && <AdminSubscribersPanel />}
    </div>
  );
}
