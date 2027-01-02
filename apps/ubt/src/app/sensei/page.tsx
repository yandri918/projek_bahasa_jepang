"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  GraduationCap,
  KeyRound,
  LogOut,
  Printer,
  RefreshCw,
  ShieldCheck,
  Users,
} from "lucide-react";
import ubtPackages from "@/data/ubtPackages.json";
import type { UbtPackage, UbtTrack } from "@/lib/types";
import { SECTION_LABELS } from "@/lib/ubtScoring";

interface DashboardData {
  classInfo: {
    id: string;
    name: string;
    sensei_name: string;
    class_code: string;
    max_students: number;
    allowed_tracks: UbtTrack[];
    unlocked_packages: string[] | null;
    is_active: boolean;
    expires_at: string | null;
  };
  students: { id: string; full_name: string; created_at: string }[];
  attempts: {
    id: string;
    student_id: string;
    student_name: string;
    package_id: string;
    track: UbtTrack;
    duration_sec: number;
    answered_count: number;
    correct_count: number;
    total_questions: number;
    percentage: number;
    scaled_score_250: number;
    cefr_band: string;
    section_breakdown: { section: string; correct: number; total: number }[];
    tab_switches?: number;
    submitted_at: string;
  }[];
}

export default function SenseiDashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [classCode, setClassCode] = useState("");
  const [pin, setPin] = useState("");
  const [loginError, setLoginError] = useState("");
  const [savingUnlock, setSavingUnlock] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState<string>("all");

  const loadDashboard = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/sensei/dashboard");
      if (res.ok) {
        const json = (await res.json()) as DashboardData;
        setData(json);
      } else {
        setData(null);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadDashboard();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/sensei/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ classCode, pin }),
    });
    const body = (await res.json()) as { error?: string };
    if (!res.ok) {
      setLoginError(body.error || "Login gagal.");
      return;
    }
    await loadDashboard();
  };

  const handleLogout = async () => {
    await fetch("/api/sensei/logout", { method: "POST" });
    setData(null);
  };

  const selectedStudent = useMemo(() => {
    if (!data || selectedStudentId === "all") return null;
    return data.students.find((s) => s.id === selectedStudentId) ?? null;
  }, [data, selectedStudentId]);

  const scopedAttempts = useMemo(() => {
    if (!data) return [];
    if (!selectedStudent) return data.attempts;
    return data.attempts.filter((a) => a.student_id === selectedStudent.id);
  }, [data, selectedStudent]);

  const stats = useMemo(() => {
    if (!data) return null;
    const attempts = scopedAttempts;
    const avgScore =
      attempts.length > 0
        ? Math.round(attempts.reduce((a, x) => a + x.scaled_score_250, 0) / attempts.length)
        : 0;
    const bestScore = attempts.reduce((m, a) => Math.max(m, a.scaled_score_250), 0);
    const passedCount = selectedStudent
      ? attempts.filter((a) => a.scaled_score_250 >= 200).length
      : new Set(attempts.filter((a) => a.scaled_score_250 >= 200).map((a) => a.student_id)).size;

    const secAgg: Record<string, { correct: number; total: number }> = {};
    for (const att of attempts) {
      for (const s of att.section_breakdown ?? []) {
        if (!secAgg[s.section]) secAgg[s.section] = { correct: 0, total: 0 };
        secAgg[s.section].correct += s.correct;
        secAgg[s.section].total += s.total;
      }
    }
    const sectionStats = Object.entries(secAgg)
      .map(([section, v]) => ({
        section,
        label: SECTION_LABELS[section as keyof typeof SECTION_LABELS] ?? section,
        pct: v.total > 0 ? Math.round((v.correct / v.total) * 100) : 0,
      }))
      .sort((a, b) => a.pct - b.pct);

    return { avgScore, bestScore, passedCount, sectionStats };
  }, [data, scopedAttempts, selectedStudent]);

  const studentSummary = useMemo(() => {
    if (!data) return [];
    return data.students.map((stu) => {
      const myAttempts = data.attempts.filter((a) => a.student_id === stu.id);
      const best = myAttempts.reduce((m, a) => Math.max(m, a.scaled_score_250), 0);
      const totalTabSwitches = myAttempts.reduce((s, a) => s + (a.tab_switches ?? 0), 0);
      const latest = myAttempts[0];
      return {
        ...stu,
        attemptCount: myAttempts.length,
        bestScore: best,
        totalTabSwitches,
        latestScore: latest?.scaled_score_250 ?? null,
        latestBand: latest?.cefr_band ?? "-",
        latestPkg: latest?.package_id ?? "-",
      };
    });
  }, [data]);

  const trackPackages = useMemo(() => {
    if (!data) return [];
    return (ubtPackages as UbtPackage[]).filter(
      (p) => !p.isTrial && data.classInfo.allowed_tracks.includes(p.track)
    );
  }, [data]);

  const handleToggleAllPackages = async (unlockAll: boolean) => {
    if (!data) return;
    setSavingUnlock(true);
    try {
      const next = unlockAll ? null : trackPackages.slice(0, 3).map((p) => p.id);
      await fetch("/api/sensei/class", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ unlockedPackages: next }),
      });
      await loadDashboard();
    } finally {
      setSavingUnlock(false);
    }
  };

  const handleTogglePackage = async (pkgId: string) => {
    if (!data) return;
    setSavingUnlock(true);
    try {
      const current = data.classInfo.unlocked_packages ?? trackPackages.map((p) => p.id);
      const next = current.includes(pkgId)
        ? current.filter((id) => id !== pkgId)
        : [...current, pkgId];
      await fetch("/api/sensei/class", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ unlockedPackages: next }),
      });
      await loadDashboard();
    } finally {
      setSavingUnlock(false);
    }
  };

  const handleExportCsv = () => {
    if (!data) return;
    const rows = [
      ["Nama Siswa", "Paket", "Benar", "Total", "Persen", "Skor 250", "CEFR", "Waktu Submit"],
      ...data.attempts.map((a) => [
        a.student_name,
        a.package_id,
        String(a.correct_count),
        String(a.total_questions),
        `${a.percentage}%`,
        String(a.scaled_score_250),
        a.cefr_band,
        new Date(a.submitted_at).toLocaleString("id-ID"),
      ]),
    ];
    const csv = `\uFEFF${rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(",")).join("\n")}`;
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `rekap-${data.classInfo.class_code}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm font-bold text-slate-500">
        Memuat Portal Sensei...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-10">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-100 text-teal-800">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-lg font-black text-slate-900">Portal Sensei UBT</h1>
              <p className="text-xs text-slate-500">Masuk dengan Kode Kelas &amp; PIN Sensei.</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">Kode Kelas</label>
              <input
                type="text"
                required
                value={classCode}
                onChange={(e) => setClassCode(e.target.value.toUpperCase())}
                placeholder="BUDI-JFT-01"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-bold uppercase focus:border-teal-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">PIN Sensei</label>
              <input
                type="password"
                required
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="••••"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-teal-600 focus:outline-none"
              />
            </div>
            {loginError && (
              <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
                {loginError}
              </p>
            )}
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-extrabold text-white hover:bg-teal-700"
            >
              <KeyRound className="h-4 w-4" /> Masuk Dashboard Sensei
            </button>
          </form>

          <Link href="/" className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-teal-700">
            <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Katalog UBT
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 print:bg-white">
      <header className="border-b border-slate-200 bg-slate-900 text-white print:bg-white print:text-slate-900">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/20 px-3 py-1 text-xs font-bold text-teal-300 print:border print:border-slate-300 print:bg-slate-100 print:text-slate-700">
              <ShieldCheck className="h-3.5 w-3.5" />{" "}
              {selectedStudent
                ? `Rapor Individual Siswa · ${data.classInfo.class_code}`
                : `Laporan Kelas UBT · ${data.classInfo.class_code}`}
            </span>
            <h1 className="mt-2 text-2xl font-black">
              {selectedStudent ? `${selectedStudent.full_name} — ${data.classInfo.name}` : data.classInfo.name}
            </h1>
            <p className="text-xs text-slate-300 print:text-slate-600">
              Sensei: {data.classInfo.sensei_name} ·{" "}
              {selectedStudent
                ? `Total Ujian: ${scopedAttempts.length}×`
                : `Kuota: ${data.students.length}/${data.classInfo.max_students} siswa`}
              {" · "}Dicetak: {new Date().toLocaleDateString("id-ID", { dateStyle: "long" })}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 print:hidden">
            <button
              type="button"
              onClick={() => void loadDashboard()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-700"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Refresh
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-slate-900 hover:bg-slate-100"
            >
              <Printer className="h-3.5 w-3.5" />{" "}
              {selectedStudent ? "Cetak / PDF Rapor Siswa" : "Cetak / PDF Laporan Kelas"}
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-500"
            >
              <Download className="h-3.5 w-3.5" /> Export Rekap CSV
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 px-3.5 py-2 text-xs font-bold text-slate-200 hover:bg-rose-700"
            >
              <LogOut className="h-3.5 w-3.5" /> Keluar
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 print:hidden">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
            <Users className="h-4 w-4 text-teal-700" />
            <span>Tampilan Laporan:</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-teal-600 focus:outline-none"
            >
              <option value="all">Semua Siswa (Laporan Kelas)</option>
              {data.students.map((s) => (
                <option key={s.id} value={s.id}>
                  Rapor Siswa: {s.full_name}
                </option>
              ))}
            </select>
            {selectedStudent && (
              <button
                type="button"
                onClick={() => setSelectedStudentId("all")}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 hover:border-teal-600"
              >
                ← Kembali ke Laporan Kelas
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="text-xs text-slate-500">
              {selectedStudent ? "Skor Terbaik Siswa" : "Siswa Terdaftar"}
            </div>
            <div className="mt-1 text-2xl font-black text-slate-900">
              {selectedStudent
                ? `${stats?.bestScore ?? 0} / 250`
                : `${data.students.length} / ${data.classInfo.max_students}`}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="text-xs text-slate-500">
              {selectedStudent ? "Ujian Dikerjakan" : "Total Ujian Masuk"}
            </div>
            <div className="mt-1 text-2xl font-black text-slate-900">{scopedAttempts.length}</div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="text-xs text-slate-500">Rata-rata Skor UBT</div>
            <div className="mt-1 text-2xl font-black text-teal-700">{stats?.avgScore ?? 0} / 250</div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="text-xs text-slate-500">
              {selectedStudent ? "Kali Lulus A2.2 (≥200)" : "Siswa Tembus A2.2 (≥200)"}
            </div>
            <div className="mt-1 text-2xl font-black text-emerald-700">{stats?.passedCount ?? 0}</div>
          </div>
        </div>

        {stats && stats.sectionStats.length > 0 && (
          <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <h2 className="text-sm font-extrabold text-slate-900">
              {selectedStudent
                ? `Kelemahan ${selectedStudent.full_name} per Seksi (Urut dari Terendah)`
                : "Kelemahan Kelas per Seksi (Urut dari Terendah)"}
            </h2>
            <div className="grid gap-3 sm:grid-cols-4">
              {stats.sectionStats.map((s) => (
                <div key={s.section} className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                  <div className="text-xs text-slate-500">{s.label}</div>
                  <div className="mt-1 text-lg font-black text-slate-900">{s.pct}%</div>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 print:hidden">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-extrabold text-slate-900">Kontrol Akses Paket Kelas</h2>
              <p className="text-xs text-slate-500">
                {data.classInfo.unlocked_packages === null
                  ? "Semua paket di jalur kelas terbuka."
                  : `${data.classInfo.unlocked_packages.length} paket dibuka secara bertahap.`}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={savingUnlock}
                onClick={() => void handleToggleAllPackages(true)}
                className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-teal-700 disabled:opacity-50"
              >
                Buka Semua Paket
              </button>
              <button
                type="button"
                disabled={savingUnlock}
                onClick={() => void handleToggleAllPackages(false)}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-teal-600 disabled:opacity-50"
              >
                Mode Bertahap (3 Paket Awal)
              </button>
            </div>
          </div>

          {data.classInfo.unlocked_packages !== null && (
            <div className="flex flex-wrap gap-1.5">
              {trackPackages.map((p) => {
                const active = data.classInfo.unlocked_packages?.includes(p.id) ?? false;
                return (
                  <button
                    key={p.id}
                    type="button"
                    disabled={savingUnlock}
                    onClick={() => void handleTogglePackage(p.id)}
                    className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-bold transition ${
                      active
                        ? "bg-teal-600 text-white"
                        : "border border-slate-200 bg-slate-50 text-slate-500 hover:border-teal-600"
                    }`}
                  >
                    {p.id}
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {selectedStudent ? (
          <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-teal-700" />
                <h2 className="text-sm font-extrabold text-slate-900">
                  Riwayat Ujian Individual — {selectedStudent.full_name}
                </h2>
              </div>
              <span className="text-xs text-slate-500">{scopedAttempts.length} percobaan</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 text-slate-500">
                  <tr>
                    <th className="py-2 pr-4">Paket</th>
                    <th className="py-2 pr-4">Benar / Total</th>
                    <th className="py-2 pr-4">Skor 250</th>
                    <th className="py-2 pr-4">Status CEFR</th>
                    <th className="py-2 pr-4">Keluar Layar</th>
                    <th className="py-2">Waktu Submit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {scopedAttempts.map((att) => (
                    <tr key={att.id}>
                      <td className="py-2.5 pr-4 font-mono font-bold text-slate-900">{att.package_id}</td>
                      <td className="py-2.5 pr-4">
                        {att.correct_count}/{att.total_questions} ({att.percentage}%)
                      </td>
                      <td className="py-2.5 pr-4 font-black text-teal-700">{att.scaled_score_250}</td>
                      <td className="py-2.5 pr-4 font-semibold">{att.cefr_band}</td>
                      <td className="py-2.5 pr-4">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                            (att.tab_switches ?? 0) > 0
                              ? "bg-rose-100 text-rose-700"
                              : "bg-emerald-100 text-emerald-700"
                          }`}
                        >
                          {(att.tab_switches ?? 0) > 0 ? `${att.tab_switches}×` : "Bersih (0×)"}
                        </span>
                      </td>
                      <td className="py-2.5 text-slate-500">
                        {new Date(att.submitted_at).toLocaleString("id-ID")}
                      </td>
                    </tr>
                  ))}
                  {scopedAttempts.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-6 text-center text-slate-400">
                        Siswa ini belum mengumpulkan ujian.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        ) : (
          <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-teal-700" />
              <h2 className="text-sm font-extrabold text-slate-900">Rekap Kemajuan Siswa (Per Kelas)</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 text-slate-500">
                  <tr>
                    <th className="py-2 pr-4">Nama Siswa</th>
                    <th className="py-2 pr-4">Ujian Selesai</th>
                    <th className="py-2 pr-4">Skor Terbaik</th>
                    <th className="py-2 pr-4">Skor Terakhir</th>
                    <th className="py-2 pr-4">Paket Terakhir</th>
                    <th className="py-2 pr-4">Keluar Layar</th>
                    <th className="py-2 pr-4">Status CEFR</th>
                    <th className="py-2 print:hidden">Rapor</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {studentSummary.map((stu) => (
                    <tr key={stu.id}>
                      <td className="py-2.5 pr-4 font-bold text-slate-900">{stu.full_name}</td>
                      <td className="py-2.5 pr-4">{stu.attemptCount}×</td>
                      <td className="py-2.5 pr-4 font-black text-teal-700">{stu.bestScore}</td>
                      <td className="py-2.5 pr-4">{stu.latestScore ?? "-"}</td>
                      <td className="py-2.5 pr-4 font-mono text-[11px]">{stu.latestPkg}</td>
                      <td className="py-2.5 pr-4">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                            stu.totalTabSwitches > 0
                              ? "bg-rose-100 text-rose-700"
                              : "bg-emerald-100 text-emerald-700"
                          }`}
                        >
                          {stu.totalTabSwitches > 0 ? `${stu.totalTabSwitches}×` : "0×"}
                        </span>
                      </td>
                      <td className="py-2.5 pr-4 font-semibold">{stu.latestBand}</td>
                      <td className="py-2.5 print:hidden">
                        <button
                          type="button"
                          onClick={() => setSelectedStudentId(stu.id)}
                          className="rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-teal-700"
                        >
                          Rapor &amp; PDF
                        </button>
                      </td>
                    </tr>
                  ))}
                  {studentSummary.length === 0 && (
                    <tr>
                      <td colSpan={7} className="py-6 text-center text-slate-400">
                        Belum ada siswa yang masuk dengan kode kelas {data.classInfo.class_code}.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
