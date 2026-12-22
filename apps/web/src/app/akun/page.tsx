"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Award,
  Brain,
  CheckCircle2,
  ClipboardCheck,
  CloudUpload,
  Download,
  Flame,
  Layers,
  LogIn,
  LogOut,
  PenTool,
  Save,
  Trash2,
  UserCircle2,
} from "lucide-react";
import {
  fetchFullAccountSnapshot,
  syncLocalProgressToCloud,
  type FullAccountSnapshot,
} from "@/lib/accountSync";
import { ProgressBackupCard } from "@/components/ProgressBackupCard";
import { getSupabaseClient } from "@/lib/supabase";
import type { GroupRecommendation } from "@/data/placementTest";

type AuthMode = "login" | "signup" | "reset";

interface UserSessionInfo {
  id: string;
  email: string;
}

export default function AkunPage() {
  const [authMode, setAuthMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");

  const [user, setUser] = useState<UserSessionInfo | null>(null);
  const [snapshot, setSnapshot] = useState<FullAccountSnapshot | null>(null);
  const [placementLocal, setPlacementLocal] = useState<GroupRecommendation[] | null>(null);
  const [localStats, setLocalStats] = useState({
    kanjiAttempts: 0,
    kanjiPassed: 0,
    fsrsCards: 0,
    u04Xp: 0,
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // Editable Profile & Goals (SIS-02)
  const [goalType, setGoalType] = useState<"general" | "jlpt" | "jft" | "ssw">("jlpt");
  const [targetLevel, setTargetLevel] = useState("N5");
  const [targetSswField, setTargetSswField] = useState("");
  const [dailyMinutes, setDailyMinutes] = useState(15);
  const [timezone, setTimezone] = useState("Asia/Jakarta");

  const loadLocalSummary = useCallback(() => {
    try {
      const kRaw = window.localStorage.getItem("ai_sensei_kanji_history");
      const kArr = kRaw ? (JSON.parse(kRaw) as Array<{ character: string; passed: boolean }>) : [];
      const fRaw = window.localStorage.getItem("ai_sensei_fsrs_vocab_v1");
      const fObj = fRaw ? (JSON.parse(fRaw) as Record<string, unknown>) : {};
      const uRaw = window.localStorage.getItem("ai_sensei_u04_last");
      const uObj = uRaw ? (JSON.parse(uRaw) as { xp?: number }) : {};
      const pRaw = window.localStorage.getItem("ai_sensei_placement_result");
      if (pRaw) {
        const pObj = JSON.parse(pRaw) as { evaluated?: GroupRecommendation[] };
        if (pObj.evaluated) setPlacementLocal(pObj.evaluated);
      }
      setLocalStats({
        kanjiAttempts: kArr.length,
        kanjiPassed: new Set(kArr.filter((k) => k.passed).map((k) => k.character)).size,
        fsrsCards: Object.keys(fObj).length,
        u04Xp: Number(uObj.xp || 0),
      });
    } catch {
      // ignore
    }
  }, []);

  const refreshCloudSnapshot = useCallback(async (userId: string) => {
    const snap = await fetchFullAccountSnapshot(userId);
    setSnapshot(snap);
    if (snap.profile) {
      setDisplayName(snap.profile.display_name || "");
      setDailyMinutes(snap.profile.daily_minutes || 15);
      setTimezone(snap.profile.timezone || "Asia/Jakarta");
    }
    if (snap.goal) {
      setGoalType(snap.goal.goal_type);
      setTargetLevel(snap.goal.target_level);
      setTargetSswField(snap.goal.target_ssw_field ?? "");
    }
  }, []);

  useEffect(() => {
    loadLocalSummary();
    const sb = getSupabaseClient();
    if (!sb) {
      setLoading(false);
      return;
    }

    sb.auth.getUser().then(async ({ data }) => {
      if (data.user) {
        setUser({ id: data.user.id, email: data.user.email ?? "" });
        await refreshCloudSnapshot(data.user.id);
      }
      setLoading(false);
    });
  }, [loadLocalSummary, refreshCloudSnapshot]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const sb = getSupabaseClient();
    if (!sb) {
      setMessage({ type: "err", text: "Konfigurasi Supabase belum tersedia." });
      return;
    }

    setSubmitting(true);
    setMessage(null);

    try {
      if (authMode === "signup") {
        const { data, error } = await sb.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { display_name: displayName.trim() || email.split("@")[0] },
          },
        });
        if (error) throw error;
        if (data.user && data.session) {
          setUser({ id: data.user.id, email: data.user.email ?? "" });
          await syncLocalProgressToCloud(data.user.id);
          await refreshCloudSnapshot(data.user.id);
          setMessage({
            type: "ok",
            text: "Pendaftaran berhasil! Data progres lokalmu otomatis disinkronkan ke akun.",
          });
        } else {
          setMessage({
            type: "ok",
            text: "Pendaftaran berhasil! Cek kotak masuk emailmu untuk verifikasi akun.",
          });
        }
      } else if (authMode === "login") {
        const { data, error } = await sb.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) throw error;
        if (data.user) {
          setUser({ id: data.user.id, email: data.user.email ?? "" });
          await syncLocalProgressToCloud(data.user.id);
          await refreshCloudSnapshot(data.user.id);
          setMessage({ type: "ok", text: "Berhasil masuk! Seluruh data akunmu telah dimuat." });
        }
      } else {
        const { error } = await sb.auth.resetPasswordForEmail(email.trim());
        if (error) throw error;
        setMessage({ type: "ok", text: "Tautan reset kata sandi telah dikirim ke emailmu." });
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Terjadi kesalahan autentikasi.";
      setMessage({ type: "err", text: msg });
    } finally {
      setSubmitting(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const sb = getSupabaseClient();
    if (!sb || !user) return;
    setSubmitting(true);
    setMessage(null);

    try {
      const { error: profErr } = await sb
        .from("profiles")
        .update({
          display_name: displayName.trim(),
          daily_minutes: dailyMinutes,
          timezone,
          updated_at: new Date().toISOString(),
        })
        .eq("id", user.id);

      if (profErr) throw profErr;

      await sb
        .from("user_goals")
        .update({ is_active: false })
        .eq("user_id", user.id)
        .eq("is_active", true);

      const { error: goalErr } = await sb.from("user_goals").insert({
        user_id: user.id,
        goal_type: goalType,
        target_level: targetLevel,
        target_ssw_field: goalType === "ssw" ? targetSswField.trim() || "Perhotelan" : null,
        is_active: true,
      });

      if (goalErr) throw goalErr;
      await refreshCloudSnapshot(user.id);
      setMessage({ type: "ok", text: "Seluruh profil & target belajarmu tersimpan ke Supabase!" });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Gagal menyimpan profil.";
      setMessage({ type: "err", text: msg });
    } finally {
      setSubmitting(false);
    }
  };

  const handleManualSync = async () => {
    if (!user) return;
    setSyncing(true);
    setMessage(null);
    try {
      const res = await syncLocalProgressToCloud(user.id);
      await refreshCloudSnapshot(user.id);
      setMessage({
        type: "ok",
        text: `Sinkronisasi selesai (${res.syncedFsrs} kartu FSRS diperbarui, XP tersinkron).`,
      });
    } finally {
      setSyncing(false);
    }
  };

  const handleDeleteMemory = async (memoryId: number) => {
    const sb = getSupabaseClient();
    if (!sb || !user) return;
    await sb
      .from("user_memories")
      .update({ is_active: false })
      .eq("id", memoryId)
      .eq("user_id", user.id);
    await refreshCloudSnapshot(user.id);
  };

  const handleExportAccountJson = () => {
    const exportObj = {
      exported_at: new Date().toISOString(),
      account: user,
      cloud_snapshot: snapshot,
      placement_test: placementLocal,
      local_summary: localStats,
    };
    const blob = new Blob([JSON.stringify(exportObj, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ai-sensei-data-akun-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSignOut = async () => {
    const sb = getSupabaseClient();
    if (sb) {
      await sb.auth.signOut();
    }
    try {
      window.localStorage.removeItem("ai_sensei_kanji_history");
      window.localStorage.removeItem("ai_sensei_u04_last");
      window.localStorage.removeItem("ai_sensei_fsrs_vocab_v1");
      window.localStorage.removeItem("ai_sensei_placement_result");
    } catch {
      // ignore
    }
    setUser(null);
    setSnapshot(null);
    setPlacementLocal(null);
    setLocalStats({ kanjiAttempts: 0, kanjiPassed: 0, fsrsCards: 0, u04Xp: 0 });
    setMessage({
      type: "ok",
      text: "Kamu sudah keluar dan seluruh data pribadi lokal di perangkat ini telah dibersihkan.",
    });
  };

  if (loading) {
    return <div className="p-6 text-sm text-[#192741]/60">Memuat seluruh data akun...</div>;
  }

  const displayXp = Math.max(snapshot?.profile?.xp_total ?? 0, localStats.u04Xp);
  const displayStreak = snapshot?.profile?.streak_days ?? 0;
  const displayKanjiPassed = Math.max(snapshot?.kanjiPassedCount ?? 0, localStats.kanjiPassed);
  const displayKanjiAttempts = Math.max(snapshot?.kanjiAttemptsCount ?? 0, localStats.kanjiAttempts);
  const displayFsrsCards = Math.max(snapshot?.fsrsCardsCount ?? 0, localStats.fsrsCards);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold text-[#192741]">
            <UserCircle2 className="h-6 w-6 text-[#08665B]" />
            Pusat Akun &amp; Data Belajar Individu
          </h1>
          <p className="mt-1 text-sm text-[#192741]/70">
            Seluruh data profil, target JLPT/SSW, XP, FSRS, Kanji Canvas, tes awal, dan memori AI
            Sensei dalam satu tempat.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleExportAccountJson}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/15 bg-white px-3.5 py-2 text-xs font-bold text-[#192741] hover:bg-[#FAF8F3]"
          >
            <Download className="h-3.5 w-3.5 text-[#08665B]" /> Ekspor Data (JSON)
          </button>
          {user && (
            <button
              type="button"
              onClick={handleManualSync}
              disabled={syncing}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#065249] disabled:opacity-50"
            >
              <CloudUpload className="h-3.5 w-3.5" />
              {syncing ? "Menyinkronkan..." : "Sinkron ke Cloud"}
            </button>
          )}
        </div>
      </div>

      {message && (
        <div
          className={`rounded-2xl border p-3.5 text-sm font-medium ${
            message.type === "ok"
              ? "border-[#08665B]/30 bg-[#08665B]/10 text-[#08665B]"
              : "border-[#E77960]/40 bg-[#E77960]/10 text-[#b8462c]"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Top Complete Metrics Grid (Always Visible — Cloud + Local) */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#08665B]">
            <Award className="h-4 w-4" /> Total XP
          </div>
          <div className="mt-1.5 text-2xl font-bold text-[#192741]">{displayXp} XP</div>
          <div className="mt-0.5 text-[11px] text-[#192741]/55">
            {user ? "Tersinkron di Supabase" : "Tersimpan lokal (masuk untuk sync)"}
          </div>
        </div>

        <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#E77960]">
            <Flame className="h-4 w-4" /> Kebiasaan Belajar
          </div>
          <div className="mt-1.5 text-2xl font-bold text-[#192741]">{displayStreak} hari</div>
          <div className="mt-0.5 text-[11px] text-[#192741]/55">
            Aktif terakhir: {snapshot?.profile?.last_active_date ?? "Hari ini"}
          </div>
        </div>

        <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#08665B]">
            <PenTool className="h-4 w-4" /> Kanji Canvas
          </div>
          <div className="mt-1.5 text-2xl font-bold text-[#192741]">
            {displayKanjiPassed} lulus
          </div>
          <div className="mt-0.5 text-[11px] text-[#192741]/55">
            {displayKanjiAttempts} percobaan · Rata-rata {snapshot?.avgKanjiAccuracy ?? 0}%
          </div>
        </div>

        <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#08665B]">
            <Layers className="h-4 w-4" /> Kartu FSRS
          </div>
          <div className="mt-1.5 text-2xl font-bold text-[#192741]">{displayFsrsCards} kartu</div>
          <div className="mt-0.5 text-[11px] text-[#192741]/55">
            Jatuh tempo cloud: {snapshot?.fsrsDueCount ?? 0}
          </div>
        </div>
      </div>

      {/* Main 2-column Layout: Auth/Profile + Learning Data */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left: Auth or Profile Form */}
        <div>
          {!user ? (
            <div className="rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm">
              <div className="mb-5 flex gap-1.5 rounded-xl bg-[#FAF8F3] p-1 text-xs font-semibold">
                {(
                  [
                    { id: "login", label: "Masuk" },
                    { id: "signup", label: "Daftar Baru" },
                    { id: "reset", label: "Reset Sandi" },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setAuthMode(m.id);
                      setMessage(null);
                    }}
                    className={`flex-1 rounded-lg py-2 transition ${
                      authMode === m.id
                        ? "bg-[#08665B] text-white shadow-xs"
                        : "text-[#192741]/70 hover:text-[#192741]"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleAuthSubmit} className="space-y-4">
                {authMode === "signup" && (
                  <label className="block text-xs font-semibold text-[#192741]">
                    Nama Panggilan
                    <input
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="Mis. Dina"
                      className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3.5 py-2.5 text-sm"
                    />
                  </label>
                )}

                <label className="block text-xs font-semibold text-[#192741]">
                  Email
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3.5 py-2.5 text-sm"
                  />
                </label>

                {authMode !== "reset" && (
                  <label className="block text-xs font-semibold text-[#192741]">
                    Kata Sandi
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimal 6 karakter"
                      className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3.5 py-2.5 text-sm"
                    />
                  </label>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#08665B] px-5 py-3 text-sm font-bold text-white hover:bg-[#065249] disabled:opacity-50"
                >
                  <LogIn className="h-4 w-4" />
                  {submitting
                    ? "Memproses..."
                    : authMode === "login"
                      ? "Masuk & Muat Data Akun"
                      : authMode === "signup"
                        ? "Daftar Akun Individu"
                        : "Kirim Tautan Reset"}
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-2xl border border-[#08665B]/25 bg-white p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 text-[#08665B]" />
                  <div>
                    <div className="text-sm font-bold text-[#192741]">{user.email}</div>
                    <div className="text-xs text-[#192741]/60">
                      Peran: {snapshot?.profile?.role ?? "student"} · Bergabung:{" "}
                      {snapshot?.profile?.created_at
                        ? new Date(snapshot.profile.created_at).toLocaleDateString("id-ID")
                        : "Baru saja"}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E77960]/40 bg-[#E77960]/10 px-3 py-2 text-xs font-bold text-[#b8462c] hover:bg-[#E77960]/20"
                >
                  <LogOut className="h-3.5 w-3.5" /> Keluar
                </button>
              </div>

              <form
                onSubmit={handleSaveProfile}
                className="space-y-4 rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm"
              >
                <h2 className="text-base font-bold text-[#192741]">
                  Identitas &amp; Target Belajar
                </h2>

                <label className="block text-xs font-semibold text-[#192741]">
                  Nama Tampilan
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3.5 py-2.5 text-sm"
                  />
                </label>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="text-xs font-semibold text-[#192741]">
                    Tujuan Utama
                    <select
                      value={goalType}
                      onChange={(e) =>
                        setGoalType(e.target.value as "general" | "jlpt" | "jft" | "ssw")
                      }
                      className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2.5 text-sm"
                    >
                      <option value="jlpt">Ujian JLPT (N5–N1)</option>
                      <option value="ssw">Kerja di Jepang (SSW 1–2)</option>
                      <option value="jft">JFT-Basic</option>
                      <option value="general">Percakapan Umum</option>
                    </select>
                  </label>

                  <label className="text-xs font-semibold text-[#192741]">
                    Target Level
                    <select
                      value={targetLevel}
                      onChange={(e) => setTargetLevel(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2.5 text-sm"
                    >
                      <option value="N5">JLPT N5</option>
                      <option value="N4">JLPT N4</option>
                      <option value="N3">JLPT N3</option>
                      <option value="N2">JLPT N2</option>
                      <option value="N1">JLPT N1</option>
                      <option value="SSW-1">SSW 1</option>
                      <option value="SSW-2">SSW 2</option>
                    </select>
                  </label>
                </div>

                {goalType === "ssw" && (
                  <label className="block text-xs font-semibold text-[#192741]">
                    Bidang SSW yang Diminati
                    <select
                      value={targetSswField || "Perhotelan"}
                      onChange={(e) => setTargetSswField(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2.5 text-sm"
                    >
                      <option value="Perhotelan">Perhotelan (Accommodation)</option>
                      <option value="Kaigo">Kaigo (Perawatan Lansia)</option>
                      <option value="Pertanian">Pertanian</option>
                      <option value="Manufaktur">Manufaktur</option>
                      <option value="Konstruksi">Konstruksi</option>
                    </select>
                  </label>
                )}

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="text-xs font-semibold text-[#192741]">
                    Durasi Harian
                    <select
                      value={dailyMinutes}
                      onChange={(e) => setDailyMinutes(Number(e.target.value))}
                      className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2.5 text-sm"
                    >
                      <option value={5}>5 menit / hari</option>
                      <option value={15}>15 menit / hari</option>
                      <option value={30}>30 menit / hari</option>
                      <option value={60}>60 menit / hari</option>
                    </select>
                  </label>

                  <label className="text-xs font-semibold text-[#192741]">
                    Zona Waktu
                    <select
                      value={timezone}
                      onChange={(e) => setTimezone(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2.5 text-sm"
                    >
                      <option value="Asia/Jakarta">WIB (Asia/Jakarta)</option>
                      <option value="Asia/Makassar">WITA (Asia/Makassar)</option>
                      <option value="Asia/Jayapura">WIT (Asia/Jayapura)</option>
                      <option value="Asia/Tokyo">JST (Asia/Tokyo)</option>
                    </select>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#08665B] px-5 py-3 text-sm font-bold text-white hover:bg-[#065249] disabled:opacity-50"
                >
                  <Save className="h-4 w-4" />
                  {submitting ? "Menyimpan..." : "Simpan Profil & Target"}
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Right: Placement Results & AI Sensei Memory Controls */}
        <div className="space-y-5">
          {/* Placement Test Summary */}
          <div className="rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-[#192741]">
                <ClipboardCheck className="h-4 w-4 text-[#E77960]" />
                Hasil Tes Penempatan Awal
              </div>
              <Link
                href="/tes-awal"
                className="text-xs font-bold text-[#08665B] hover:underline"
              >
                {placementLocal ? "Uji Ulang" : "Mulai Tes (12 Soal)"}
              </Link>
            </div>

            {placementLocal ? (
              <div className="mt-3 space-y-2">
                {placementLocal.map((r) => (
                  <div
                    key={r.group}
                    className="flex items-center justify-between rounded-xl bg-[#FAF8F3] px-3.5 py-2.5 text-xs"
                  >
                    <div>
                      <div className="font-bold text-[#192741]">{r.label}</div>
                      <div className="text-[#192741]/65">{r.recommendation}</div>
                    </div>
                    <span className="ml-2 shrink-0 rounded-full bg-white px-2.5 py-1 font-bold text-[#08665B]">
                      {r.correct}/{r.total}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-xs leading-relaxed text-[#192741]/65">
                Belum mengikuti tes awal. Tes 12 soal membantu AI Sensei menentukan titik mulai
                terbaik untuk Kana, Kosakata, dan Pola Kalimat.
              </p>
            )}
          </div>

          {/* AI Sensei Long-Term Memory (PRD v1.1 Privacy & Control) */}
          <div className="rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-bold text-[#192741]">
              <Brain className="h-4 w-4 text-[#08665B]" />
              Memori Jangka Panjang AI Sensei
            </div>
            <p className="mt-1 text-xs text-[#192741]/65">
              Kamu memegang kendali penuh atas pola kesalahan atau preferensi yang diingat oleh AI
              Sensei.
            </p>

            {snapshot && snapshot.memories.length > 0 ? (
              <div className="mt-3 space-y-2">
                {snapshot.memories.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center justify-between gap-2 rounded-xl bg-[#FAF8F3] px-3.5 py-2.5 text-xs"
                  >
                    <div>
                      <div className="font-bold text-[#192741]">{m.ref_key}</div>
                      <div className="text-[#192741]/70">{m.summary_id}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteMemory(m.id)}
                      className="rounded-lg p-1.5 text-[#c9563c] hover:bg-white"
                      title="Hapus memori ini"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-3 rounded-xl bg-[#FAF8F3] p-3 text-xs text-[#192741]/60">
                Belum ada catatan kelemahan tersimpan. Setelah 2 kesalahan independen pada konsep
                atau kanji yang sama, AI Sensei akan mencatatnya di sini agar mudah diulas.
              </div>
            )}
          </div>

          {/* Local Progress Backup & Restore (JSON) */}
          <ProgressBackupCard onRestored={loadLocalSummary} />
        </div>
      </div>
    </div>
  );
}
