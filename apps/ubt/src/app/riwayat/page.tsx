"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Award, History, Printer, RefreshCw } from "lucide-react";
import { SECTION_LABELS } from "@/lib/ubtScoring";

interface AttemptRow {
  id: string;
  package_id: string;
  track: string;
  duration_sec: number;
  answered_count: number;
  correct_count: number;
  total_questions: number;
  percentage: number;
  scaled_score_250: number;
  cefr_band: string;
  section_breakdown: { section: string; correct: number; total: number }[];
  submitted_at: string;
}

interface StudentInfo {
  studentName: string;
  className: string;
  senseiName: string;
  classCode: string;
}

export default function RiwayatPage() {
  const [student, setStudent] = useState<StudentInfo | null>(null);
  const [attempts, setAttempts] = useState<AttemptRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [unauth, setUnauth] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/attempts");
      if (res.status === 401) {
        setUnauth(true);
        setStudent(null);
        return;
      }
      if (res.ok) {
        const data = (await res.json()) as { student: StudentInfo; attempts: AttemptRow[] };
        setStudent(data.student);
        setAttempts(data.attempts ?? []);
        setUnauth(false);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const summary = useMemo(() => {
    const best = attempts.reduce((m, a) => Math.max(m, a.scaled_score_250), 0);
    const avg =
      attempts.length > 0
        ? Math.round(attempts.reduce((s, a) => s + a.scaled_score_250, 0) / attempts.length)
        : 0;
    const passed = attempts.filter((a) => a.scaled_score_250 >= 200).length;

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

    return { best, avg, passed, sectionStats };
  }, [attempts]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm font-bold text-slate-500">
        Memuat Riwayat Nilai...
      </div>
    );
  }

  if (unauth || !student) {
    return (
      <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-10">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm space-y-4">
          <History className="mx-auto h-10 w-10 text-teal-700" />
          <h1 className="text-lg font-black text-slate-900">Riwayat Nilai Saya</h1>
          <p className="text-xs text-slate-600">
            Masukkan <strong>Kode Kelas / Kode Akses</strong> Anda di halaman utama terlebih dahulu untuk melihat
            riwayat skor ujian yang tersimpan di server.
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-teal-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Katalog UBT
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 print:bg-white">
      <header className="border-b border-slate-200 bg-slate-900 text-white print:bg-white print:text-slate-900">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/20 px-3 py-1 text-xs font-bold text-teal-300 print:border print:border-slate-300 print:bg-slate-100 print:text-slate-700">
              <Award className="h-3.5 w-3.5" /> Rapor Nilai Peserta · {student.classCode}
            </span>
            <h1 className="mt-2 text-2xl font-black">{student.studentName}</h1>
            <p className="text-xs text-slate-300 print:text-slate-600">
              {student.className} · Pembimbing: {student.senseiName} · Dicetak:{" "}
              {new Date().toLocaleDateString("id-ID", { dateStyle: "long" })}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 print:hidden">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-700"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Katalog UBT
            </Link>
            <button
              type="button"
              onClick={() => void load()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-700"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Refresh
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-500"
            >
              <Printer className="h-3.5 w-3.5" /> Cetak / PDF Rapor Saya
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="text-xs text-slate-500">Ujian Selesai</div>
            <div className="mt-1 text-2xl font-black text-slate-900">{attempts.length}×</div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="text-xs text-slate-500">Skor Terbaik</div>
            <div className="mt-1 text-2xl font-black text-teal-700">{summary.best} / 250</div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="text-xs text-slate-500">Rata-rata Skor</div>
            <div className="mt-1 text-2xl font-black text-slate-900">{summary.avg} / 250</div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="text-xs text-slate-500">Lulus A2.2 (≥200)</div>
            <div className="mt-1 text-2xl font-black text-emerald-700">{summary.passed}×</div>
          </div>
        </div>

        {summary.sectionStats.length > 0 && (
          <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <h2 className="text-sm font-extrabold text-slate-900">Evaluasi Seksi (Urut dari Terendah)</h2>
            <div className="grid gap-3 sm:grid-cols-4">
              {summary.sectionStats.map((s) => (
                <div key={s.section} className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                  <div className="text-xs text-slate-500">{s.label}</div>
                  <div className="mt-1 text-lg font-black text-slate-900">{s.pct}%</div>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <h2 className="text-sm font-extrabold text-slate-900">Riwayat Ujian Saya</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 text-slate-500">
                <tr>
                  <th className="py-2 pr-4">Paket</th>
                  <th className="py-2 pr-4">Benar / Total</th>
                  <th className="py-2 pr-4">Skor 250</th>
                  <th className="py-2 pr-4">Status CEFR</th>
                  <th className="py-2 pr-4">Waktu Submit</th>
                  <th className="py-2 print:hidden">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {attempts.map((a) => (
                  <tr key={a.id}>
                    <td className="py-2.5 pr-4 font-mono font-bold text-slate-900">{a.package_id}</td>
                    <td className="py-2.5 pr-4">
                      {a.correct_count}/{a.total_questions} ({a.percentage}%)
                    </td>
                    <td className="py-2.5 pr-4 font-black text-teal-700">{a.scaled_score_250}</td>
                    <td className="py-2.5 pr-4 font-semibold">{a.cefr_band}</td>
                    <td className="py-2.5 pr-4 text-slate-500">
                      {new Date(a.submitted_at).toLocaleString("id-ID")}
                    </td>
                    <td className="py-2.5 print:hidden">
                      <Link
                        href={`/ujian/${a.package_id}`}
                        className="rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-teal-700"
                      >
                        Kerjakan Lagi
                      </Link>
                    </td>
                  </tr>
                ))}
                {attempts.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-6 text-center text-slate-400">
                      Belum ada ujian yang dikumpulkan. Silakan kerjakan paket ujian dari katalog.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
