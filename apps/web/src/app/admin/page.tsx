"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  BookMarked,
  CheckCircle2,
  Copy,
  Eye,
  FileSpreadsheet,
  KeyRound,
  Layers,
  PenTool,
  Save,
  ShieldCheck,
} from "lucide-react";
import { getSupabaseClient } from "@/lib/supabase";

type AdminTab = "bunpou" | "kotoba" | "kanji";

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

function sqlQuote(v: string): string {
  return `'${v.replace(/'/g, "''")}'`;
}

export default function AdminCmsPage() {
  const [tab, setTab] = useState<AdminTab>("bunpou");
  const [supabaseAdminReady, setSupabaseAdminReady] = useState<boolean | null>(null);
  const [authConfigured, setAuthConfigured] = useState<boolean>(false);
  const [adminAuthorized, setAdminAuthorized] = useState<boolean>(false);
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);
  const [adminSecretInput, setAdminSecretInput] = useState<string>("");
  const [statusMsg, setStatusMsg] = useState<{ type: "ok" | "warn" | "err"; text: string } | null>(
    null
  );
  const [saving, setSaving] = useState(false);
  const [generatedSql, setGeneratedSql] = useState<string>("");

  // Bunpou Form State
  const [bpLevel, setBpLevel] = useState(5);
  const [bpPattern, setBpPattern] = useState("〜てもいいですか");
  const [bpFormation, setBpFormation] = useState("Kata kerja bentuk て + もいいですか");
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

  // Kotoba Single + Bulk CSV State
  const [csvText, setCsvText] = useState(
    "external_id,jlpt_level,word,reading,meanings_id,example_ja,example_id\n" +
      "cms-n5-eki,5,駅,えき,stasiun,駅で友達を待ちます。,Saya menunggu teman di stasiun.\n" +
      "cms-n3-shimekiru,3,締め切り,しめきり,tenggat waktu,レポートの締め切りは金曜日です。,Tenggat laporan adalah hari Jumat."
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

  const buildAdminHeaders = useCallback(async (includeJson = true): Promise<Record<string, string>> => {
    const headers: Record<string, string> = {};
    if (includeJson) {
      headers["Content-Type"] = "application/json";
    }
    const sb = getSupabaseClient();
    if (sb) {
      const { data } = await sb.auth.getSession();
      const token = data.session?.access_token;
      setSignedInEmail(data.session?.user?.email ?? null);
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
    }
    if (adminSecretInput.trim()) {
      headers["X-Admin-Secret"] = adminSecretInput.trim();
    }
    return headers;
  }, [adminSecretInput]);

  const refreshAdminStatus = useCallback(async () => {
    try {
      const headers = await buildAdminHeaders(false);
      const res = await fetch("/api/admin/content", { headers });
      const d = (await res.json()) as {
        supabaseAdminReady?: boolean;
        authConfigured?: boolean;
        authorized?: boolean;
      };
      setSupabaseAdminReady(Boolean(d.supabaseAdminReady));
      setAuthConfigured(Boolean(d.authConfigured));
      setAdminAuthorized(Boolean(d.authorized));
    } catch {
      setSupabaseAdminReady(false);
      setAdminAuthorized(false);
    }
  }, [buildAdminHeaders]);

  useEffect(() => {
    void refreshAdminStatus();
  }, [refreshAdminStatus]);

  const handleSaveBunpou = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);

    const payload = {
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
    };

    const extId = `cms-n${bpLevel}-${Date.now()}`;
    const sqlPreview =
      `insert into public.grammar_points (external_id, jlpt_level, pattern, formation, politeness_level, meaning_id, explanation_id, examples, confused_with, source, license, is_published)\n` +
      `values (${sqlQuote(extId)}, ${bpLevel}, ${sqlQuote(bpPattern)}, ${sqlQuote(bpFormation)}, ${sqlQuote(bpPoliteness)}, ${sqlQuote(bpMeaningId)}, ${sqlQuote(bpExplanationId)}, ${sqlQuote(JSON.stringify(payload.examples))}::jsonb, array[${payload.confused_with.map(sqlQuote).join(", ")}]::text[], 'Admin-CMS', 'Internal-Editorial', ${bpPublished})\n` +
      `on conflict (external_id) do update set pattern = excluded.pattern, updated_at = now();`;

    try {
      const headers = await buildAdminHeaders(true);
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers,
        body: JSON.stringify({ kind: "bunpou", data: payload }),
      });
      const data = (await res.json()) as {
        savedToSupabase?: boolean;
        id?: string;
        message?: string;
        error?: string;
      };

      if (!res.ok) {
        setStatusMsg({ type: "err", text: data.error || "Gagal menyimpan bunpou." });
      } else if (data.savedToSupabase) {
        setStatusMsg({
          type: "ok",
          text: `Bunpou "${bpPattern}" berhasil diterbitkan langsung ke Supabase (ID: ${data.id})!`,
        });
        setGeneratedSql("");
      } else {
        setStatusMsg({
          type: "warn",
          text: data.message || "Mode Pratinjau SQL aktif (SUPABASE_SERVICE_ROLE_KEY belum diisi).",
        });
        setGeneratedSql(sqlPreview);
      }
    } catch {
      setStatusMsg({ type: "err", text: "Gagal menghubungi server Admin CMS." });
    } finally {
      setSaving(false);
    }
  };

  const handleValidateCsv = () => {
    const lines = csvText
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

    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(",").map((c) => c.trim());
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
        error = "jlpt_level harus 1-5";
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
      text: `Validasi selesai: ${validCount} baris valid, ${errCount} baris perlu perbaikan.`,
    });
  };

  const handleImportValidCsv = async () => {
    const valid = csvRows.filter((r) => !r.error);
    if (valid.length === 0) return;
    setSaving(true);

    const sqlLines = valid.map(
      (r) =>
        `insert into public.vocab (external_id, jlpt_level, word, reading, meanings_id, example_ja, example_id, source, license, is_published) values (${sqlQuote(r.external_id)}, ${r.jlpt_level}, ${sqlQuote(r.word)}, ${sqlQuote(r.reading)}, array[${r.meanings_id.map(sqlQuote).join(", ")}]::text[], ${sqlQuote(r.example_ja)}, ${sqlQuote(r.example_id)}, 'Admin-CMS-CSV', 'Internal-Editorial', true) on conflict (external_id) do update set meanings_id = excluded.meanings_id, updated_at = now();`
    );

    try {
      const headers = await buildAdminHeaders(true);
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers,
        body: JSON.stringify({ kind: "kotoba", data: { items: valid } }),
      });
      const data = (await res.json()) as {
        savedToSupabase?: boolean;
        count?: number;
        message?: string;
        error?: string;
      };
      if (!res.ok) {
        setStatusMsg({ type: "err", text: data.error || "Gagal impor kosakata." });
      } else if (data.savedToSupabase) {
        setStatusMsg({
          type: "ok",
          text: `${data.count} kosakata valid berhasil disimpan ke Supabase!`,
        });
        setGeneratedSql("");
      } else {
        setStatusMsg({
          type: "warn",
          text: data.message || "SQL siap disalin untuk dijalankan di Supabase.",
        });
        setGeneratedSql(sqlLines.join("\n"));
      }
    } finally {
      setSaving(false);
    }
  };

  const handleSaveKanji = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);

    const sqlPreview = `update public.kanji set meanings_id = array[${kjMeaningsId
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .map(sqlQuote)
      .join(", ")}]::text[], mnemonic_id = ${sqlQuote(kjMnemonicId)}, similar_kanji = array[${kjSimilar
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .map(sqlQuote)
      .join(", ")}]::text[], is_published = ${kjPublished}, updated_at = now() where character = ${sqlQuote(kjChar)};`;

    try {
      const headers = await buildAdminHeaders(true);
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers,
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
        savedToSupabase?: boolean;
        message?: string;
        error?: string;
      };
      if (!res.ok) {
        setStatusMsg({ type: "err", text: data.error || "Gagal memperbarui kanji." });
      } else if (data.savedToSupabase) {
        setStatusMsg({
          type: "ok",
          text: `Kurasi Kanji "${kjChar}" berhasil diperbarui di Supabase!`,
        });
        setGeneratedSql("");
      } else {
        setStatusMsg({
          type: "warn",
          text: data.message || "SQL update Kanji siap disalin.",
        });
        setGeneratedSql(sqlPreview);
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold text-[#192741]">
            <ShieldCheck className="h-6 w-6 text-[#08665B]" />
            Admin CMS Tanpa Coding (Katalog Global)
          </h1>
          <p className="mt-1 text-sm text-[#192741]/70">
            Susun, validasi, pratinjau, dan terbitkan materi Bunpou, Kotoba (CSV massal), dan
            kurasi Kanji tanpa mengubah kode.
          </p>
        </div>
        <div
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
            supabaseAdminReady && adminAuthorized
              ? "bg-[#08665B]/12 text-[#08665B]"
              : "bg-[#E77960]/15 text-[#b8462c]"
          }`}
        >
          {!supabaseAdminReady
            ? "Mode Draft / Export SQL (Isi SERVICE_ROLE_KEY untuk simpan langsung)"
            : adminAuthorized
              ? `Admin Terverifikasi${signedInEmail ? ` (${signedInEmail})` : ""}`
              : !authConfigured
                ? "Set ADMIN_EMAILS / ADMIN_API_SECRET di Server"
                : "Perlu Login Admin / Kunci Admin"}
        </div>
      </div>

      {/* Admin Auth Bar (ditampilkan saat Supabase Write aktif) */}
      {supabaseAdminReady && !adminAuthorized && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E77960]/30 bg-[#FFF7F5] p-4 text-xs text-[#192741]">
          <div className="space-y-1">
            <p className="font-bold text-[#b8462c]">
              Autentikasi Admin Diperlukan untuk Simpan ke Supabase
            </p>
            <p className="text-[#192741]/75">
              {signedInEmail
                ? `Login saat ini: ${signedInEmail} (belum terdaftar di ADMIN_EMAILS).`
                : "Login dengan akun admin di halaman Akun, atau masukkan kunci X-Admin-Secret di samping."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/akun"
              className="rounded-xl border border-[#192741]/15 bg-white px-3 py-2 font-semibold text-[#192741] hover:bg-[#FAF8F3]"
            >
              Ke Halaman Akun
            </Link>
            <div className="flex items-center gap-1.5 rounded-xl border border-[#192741]/15 bg-white px-2.5 py-1.5">
              <KeyRound className="h-3.5 w-3.5 text-[#192741]/50" />
              <input
                type="password"
                value={adminSecretInput}
                onChange={(e) => setAdminSecretInput(e.target.value)}
                placeholder="ADMIN_API_SECRET (opsional)"
                className="w-44 bg-transparent text-xs outline-none"
              />
            </div>
            <button
              type="button"
              onClick={() => void refreshAdminStatus()}
              className="rounded-xl bg-[#08665B] px-3 py-2 font-semibold text-white hover:bg-[#065249]"
            >
              Verifikasi
            </button>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-[#192741]/10 bg-white p-2 shadow-sm">
        {(
          [
            { id: "bunpou", label: "Editor Bunpou", icon: BookMarked },
            { id: "kotoba", label: "Impor Massal Kotoba (CSV)", icon: Layers },
            { id: "kanji", label: "Kurasi Kanji & Mnemonik", icon: PenTool },
          ] as const
        ).map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTab(t.id);
                setStatusMsg(null);
                setGeneratedSql("");
              }}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                tab === t.id
                  ? "bg-[#08665B] text-white shadow-xs"
                  : "text-[#192741]/70 hover:bg-[#FAF8F3] hover:text-[#192741]"
              }`}
            >
              <Icon className="h-4 w-4" /> {t.label}
            </button>
          );
        })}
      </div>

      {/* Status Banner */}
      {statusMsg && (
        <div
          className={`flex items-center gap-2 rounded-2xl border p-3.5 text-sm font-medium ${
            statusMsg.type === "ok"
              ? "border-[#08665B]/30 bg-[#08665B]/10 text-[#08665B]"
              : statusMsg.type === "warn"
                ? "border-amber-400/50 bg-amber-50 text-amber-900"
                : "border-[#E77960]/40 bg-[#E77960]/10 text-[#b8462c]"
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

      {/* TAB 1: BUNPOU EDITOR + LIVE STUDENT PREVIEW */}
      {tab === "bunpou" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <form
            onSubmit={handleSaveBunpou}
            className="space-y-4 rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm"
          >
            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs font-semibold text-[#192741]">
                Level JLPT
                <select
                  value={bpLevel}
                  onChange={(e) => setBpLevel(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-sm"
                >
                  {[5, 4, 3, 2, 1].map((l) => (
                    <option key={l} value={l}>
                      JLPT N{l}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-semibold text-[#192741]">
                Tingkat Kesopanan
                <select
                  value={bpPoliteness}
                  onChange={(e) => setBpPoliteness(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-sm"
                >
                  <option value="casual">Kasual</option>
                  <option value="neutral">Netral</option>
                  <option value="polite">Sopan (Teineigo)</option>
                  <option value="keigo">Keigo / Bisnis</option>
                  <option value="written">Bahasa Tulis / Formal</option>
                </select>
              </label>
            </div>

            <label className="block text-xs font-semibold text-[#192741]">
              Pola Tata Bahasa
              <input
                type="text"
                value={bpPattern}
                onChange={(e) => setBpPattern(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-sm"
                required
              />
            </label>

            <label className="block text-xs font-semibold text-[#192741]">
              Rumus Sambungan
              <input
                type="text"
                value={bpFormation}
                onChange={(e) => setBpFormation(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-sm"
              />
            </label>

            <label className="block text-xs font-semibold text-[#192741]">
              Arti Bahasa Indonesia
              <input
                type="text"
                value={bpMeaningId}
                onChange={(e) => setBpMeaningId(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-sm"
                required
              />
            </label>

            <label className="block text-xs font-semibold text-[#192741]">
              Penjelasan Bahasa Indonesia
              <textarea
                rows={3}
                value={bpExplanationId}
                onChange={(e) => setBpExplanationId(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-sm"
              />
            </label>

            <div className="space-y-2 rounded-2xl bg-[#FAF8F3] p-3.5">
              <div className="text-xs font-bold text-[#08665B]">Contoh Kalimat</div>
              <input
                type="text"
                value={bpExampleJa}
                onChange={(e) => setBpExampleJa(e.target.value)}
                placeholder="Kalimat Jepang"
                className="w-full rounded-lg border border-[#192741]/15 bg-white px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={bpExampleReading}
                onChange={(e) => setBpExampleReading(e.target.value)}
                placeholder="Furigana / Bacaan"
                className="w-full rounded-lg border border-[#192741]/15 bg-white px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={bpExampleId}
                onChange={(e) => setBpExampleId(e.target.value)}
                placeholder="Terjemahan Indonesia"
                className="w-full rounded-lg border border-[#192741]/15 bg-white px-3 py-2 text-xs"
              />
            </div>

            <label className="block text-xs font-semibold text-[#192741]">
              Sering Tertukar Dengan (pisahkan koma)
              <input
                type="text"
                value={bpConfused}
                onChange={(e) => setBpConfused(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-sm"
              />
            </label>

            <label className="flex items-center gap-2 text-xs font-semibold text-[#192741]">
              <input
                type="checkbox"
                checked={bpPublished}
                onChange={(e) => setBpPublished(e.target.checked)}
                className="h-4 w-4 accent-[#08665B]"
              />
              Langsung terbitkan ke katalog siswa (`is_published = true`)
            </label>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#08665B] px-5 py-3 text-sm font-bold text-white hover:bg-[#065249] disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              {saving ? "Menyimpan..." : "Simpan & Terbitkan Bunpou"}
            </button>
          </form>

          {/* Live Student Preview */}
          <div className="space-y-4">
            <div className="rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm">
              <div className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#E77960]">
                <Eye className="h-4 w-4" /> Pratinjau Tampilan Siswa
              </div>
              <span className="rounded-full bg-[#08665B]/12 px-3 py-0.5 text-xs font-bold text-[#08665B]">
                JLPT N{bpLevel}
              </span>
              <h2 className="mt-2.5 text-2xl font-bold text-[#192741]">
                {bpPattern || "(Pola Bunpou)"}
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#08665B]">
                Arti: {bpMeaningId || "—"}
              </p>
              <div className="mt-3 rounded-xl bg-[#08665B]/5 p-3 text-xs font-semibold text-[#192741]">
                Rumus: {bpFormation || "—"}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#192741]/85">{bpExplanationId}</p>
              {bpExampleJa && (
                <div className="mt-4 rounded-2xl bg-[#FAF8F3] p-3.5 text-sm">
                  <div className="font-bold text-[#192741]">{bpExampleJa}</div>
                  <div className="text-xs text-[#192741]/60">{bpExampleReading}</div>
                  <div className="mt-1 text-xs font-medium text-[#08665B]">{bpExampleId}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BULK CSV KOTOBA IMPORTER WITH ROW VALIDATION */}
      {tab === "kotoba" && (
        <div className="space-y-4 rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="flex items-center gap-2 text-base font-bold text-[#192741]">
                <FileSpreadsheet className="h-5 w-5 text-[#08665B]" />
                Impor Massal Kosakata (CSV UTF-8)
              </h2>
              <p className="mt-1 text-xs text-[#192741]/65">
                Format kolom: <code>external_id,jlpt_level,word,reading,meanings_id,example_ja,example_id</code>
              </p>
            </div>
          </div>

          <textarea
            rows={6}
            value={csvText}
            onChange={(e) => setCsvText(e.target.value)}
            className="w-full rounded-2xl border border-[#192741]/15 bg-[#FAF8F3] p-3.5 font-mono text-xs text-[#192741]"
          />

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleValidateCsv}
              className="rounded-xl border border-[#08665B] px-4 py-2.5 text-xs font-bold text-[#08665B] hover:bg-[#08665B]/10"
            >
              1. Validasi Per Baris
            </button>
            <button
              type="button"
              disabled={saving || csvRows.filter((r) => !r.error).length === 0}
              onClick={handleImportValidCsv}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#065249] disabled:opacity-40"
            >
              <Save className="h-4 w-4" />
              2. Simpan Baris Valid ({csvRows.filter((r) => !r.error).length})
            </button>
          </div>

          {csvRows.length > 0 && (
            <div className="overflow-x-auto rounded-2xl border border-[#192741]/10">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF8F3] text-[#192741]/70">
                  <tr>
                    <th className="px-3 py-2">Baris</th>
                    <th className="px-3 py-2">ID</th>
                    <th className="px-3 py-2">Level</th>
                    <th className="px-3 py-2">Kata</th>
                    <th className="px-3 py-2">Arti ID</th>
                    <th className="px-3 py-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#192741]/10">
                  {csvRows.map((r) => (
                    <tr key={r.lineNumber}>
                      <td className="px-3 py-2">{r.lineNumber}</td>
                      <td className="px-3 py-2 font-mono">{r.external_id}</td>
                      <td className="px-3 py-2">N{r.jlpt_level}</td>
                      <td className="px-3 py-2 font-bold">{r.word}</td>
                      <td className="px-3 py-2">{r.meanings_id.join(", ")}</td>
                      <td className="px-3 py-2">
                        {r.error ? (
                          <span className="font-semibold text-[#c9563c]">{r.error}</span>
                        ) : (
                          <span className="font-semibold text-[#08665B]">Valid</span>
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

      {/* TAB 3: KANJI MNEMONIC & INDONESIAN MEANING CURATION */}
      {tab === "kanji" && (
        <form
          onSubmit={handleSaveKanji}
          className="max-w-2xl space-y-4 rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm"
        >
          <h2 className="text-base font-bold text-[#192741]">
            Kurasi Arti Bahasa Indonesia &amp; Mnemonik Kanji
          </h2>
          <p className="text-xs text-[#192741]/65">
            Data urutan goresan (KanjiVG) tetap terjaga otomatis; editor cukup melengkapi arti
            bahasa Indonesia, cerita mnemonik, dan daftar kanji mirip.
          </p>

          <div className="grid grid-cols-[100px_1fr] gap-3">
            <label className="text-xs font-semibold text-[#192741]">
              Kanji
              <input
                type="text"
                maxLength={2}
                value={kjChar}
                onChange={(e) => setKjChar(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-center text-2xl font-bold"
                required
              />
            </label>
            <label className="text-xs font-semibold text-[#192741]">
              Arti Bahasa Indonesia (pisahkan koma)
              <input
                type="text"
                value={kjMeaningsId}
                onChange={(e) => setKjMeaningsId(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-3 text-sm"
                required
              />
            </label>
          </div>

          <label className="block text-xs font-semibold text-[#192741]">
            Cerita Mnemonik Bahasa Indonesia
            <textarea
              rows={3}
              value={kjMnemonicId}
              onChange={(e) => setKjMnemonicId(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-sm"
            />
          </label>

          <label className="block text-xs font-semibold text-[#192741]">
            Kanji Mirip (pisahkan koma)
            <input
              type="text"
              value={kjSimilar}
              onChange={(e) => setKjSimilar(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-sm"
            />
          </label>

          <label className="flex items-center gap-2 text-xs font-semibold text-[#192741]">
            <input
              type="checkbox"
              checked={kjPublished}
              onChange={(e) => setKjPublished(e.target.checked)}
              className="h-4 w-4 accent-[#08665B]"
            />
            Tampilkan di katalog Kanji siswa (`is_published = true`)
          </label>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#08665B] px-5 py-3 text-sm font-bold text-white hover:bg-[#065249] disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            {saving ? "Menyimpan..." : "Perbarui Kurasi Kanji"}
          </button>
        </form>
      )}

      {/* Generated SQL Fallback Box */}
      {generatedSql && (
        <div className="rounded-2xl border border-[#192741]/15 bg-[#192741] p-4 text-xs text-white">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-semibold text-[#FAF8F3]">
              SQL Siap Jalankan di Supabase SQL Editor
            </span>
            <button
              type="button"
              onClick={() => navigator.clipboard?.writeText(generatedSql)}
              className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1 text-[11px] font-semibold hover:bg-white/25"
            >
              <Copy className="h-3 w-3" /> Salin SQL
            </button>
          </div>
          <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-[11px] text-emerald-200">
            {generatedSql}
          </pre>
        </div>
      )}
    </div>
  );
}
