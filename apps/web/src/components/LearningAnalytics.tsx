"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BarChart3,
  CheckCircle2,
  PenTool,
  Sparkles,
} from "lucide-react";
import type { FsrsCardState, SenseiStructuredResponse } from "@/types/learning";

export interface KanjiHistoryItem {
  character: string;
  jlpt_level: number;
  mode: string;
  accuracy: number;
  passed: boolean;
  at: string;
}

interface LearningAnalyticsProps {
  kanjiHistory: KanjiHistoryItem[];
  vocabCards: FsrsCardState[];
  u04Last: { correct: number; total: number; xp: number } | null;
}

export function LearningAnalytics({
  kanjiHistory,
  vocabCards,
  u04Last,
}: LearningAnalyticsProps) {
  const [aiLoading, setAiLoading] = useState(false);
  const [aiReport, setAiReport] = useState<string | null>(null);

  const stats = useMemo(() => {
    const now = new Date();
    const reviewedVocab = vocabCards.filter((c) => c.reps > 0);
    const masteredVocab = reviewedVocab.filter((c) => c.state >= 2 && c.lapses === 0);
    const dueVocab = reviewedVocab.filter((c) => new Date(c.due_at) <= now);
    const hardVocab = [...reviewedVocab]
      .filter((c) => c.lapses > 0 || c.difficulty >= 6.5)
      .sort((a, b) => b.lapses - a.lapses || b.difficulty - a.difficulty)
      .slice(0, 6);

    const passedKanjiSet = new Set(
      kanjiHistory.filter((h) => h.passed).map((h) => h.character)
    );
    const avgKanjiAcc =
      kanjiHistory.length > 0
        ? Math.round(
            kanjiHistory.reduce((acc, h) => acc + h.accuracy, 0) / kanjiHistory.length
          )
        : 0;

    // Best accuracy per kanji to identify weak ones
    const bestKanji = new Map<string, KanjiHistoryItem>();
    for (const h of kanjiHistory) {
      const prev = bestKanji.get(h.character);
      if (!prev || h.accuracy > prev.accuracy) {
        bestKanji.set(h.character, h);
      }
    }
    const weakKanji = Array.from(bestKanji.values())
      .filter((k) => !k.passed || k.accuracy < 80)
      .sort((a, b) => a.accuracy - b.accuracy)
      .slice(0, 6);

    // 14-day activity counts
    const dayCounts: { label: string; dateKey: string; count: number }[] = [];
    const countMap = new Map<string, number>();

    for (const h of kanjiHistory) {
      const dk = h.at.slice(0, 10);
      countMap.set(dk, (countMap.get(dk) ?? 0) + 1);
    }
    for (const c of reviewedVocab) {
      if (c.last_review_at) {
        const dk = c.last_review_at.slice(0, 10);
        countMap.set(dk, (countMap.get(dk) ?? 0) + 1);
      }
    }

    for (let i = 13; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dk = d.toISOString().slice(0, 10);
      dayCounts.push({
        label: `${d.getDate()}/${d.getMonth() + 1}`,
        dateKey: dk,
        count: countMap.get(dk) ?? 0,
      });
    }

    const maxDay = Math.max(1, ...dayCounts.map((d) => d.count));

    return {
      reviewedVocabCount: reviewedVocab.length,
      masteredVocabCount: masteredVocab.length,
      dueVocabCount: dueVocab.length,
      hardVocab,
      passedKanjiCount: passedKanjiSet.size,
      avgKanjiAcc,
      weakKanji,
      dayCounts,
      maxDay,
    };
  }, [kanjiHistory, vocabCards]);

  const handleRunAiDiagnosis = async () => {
    setAiLoading(true);
    try {
      const weakKanjiList = stats.weakKanji.map((k) => `${k.character}(${k.accuracy}%)`).join(", ");
      const prompt = `Analisis data pembelajaran bahasa Jepang saya dan berikan diagnosa singkat (Kekuatan, Titik Lemah, dan 3 Aksi Minggu Ini):
- Kosakata diulas: ${stats.reviewedVocabCount} (dikuasai: ${stats.masteredVocabCount}, jatuh tempo: ${stats.dueVocabCount}, kartu sulit: ${stats.hardVocab.length})
- Latihan Menulis Kanji lulus: ${stats.passedKanjiCount} (rata-rata akurasi goresan: ${stats.avgKanjiAcc}%, kanji perlu diulang: ${weakKanjiList || "belum ada"})
- Unit 04 terakhir: ${u04Last ? `${u04Last.correct}/${u04Last.total} benar (${u04Last.xp} XP)` : "belum dikerjakan"}`;

      const res = await fetch("/api/sensei", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          contextType: "tutor",
          targetLevel: 4,
        }),
      });
      const data = (await res.json()) as SenseiStructuredResponse;
      setAiReport(data.reason_id);
    } catch {
      setAiReport("Gagal menghubungi AI Sensei. Silakan coba beberapa saat lagi.");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* KPI Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#192741]/10 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#08665B]">
            <CheckCircle2 className="h-4 w-4" /> Kosakata
          </div>
          <div className="mt-2 text-2xl font-bold text-[#192741]">
            {stats.masteredVocabCount}{" "}
            <span className="text-sm font-normal text-[#192741]/55">
              / {stats.reviewedVocabCount} diulas
            </span>
          </div>
          <div className="mt-1 text-xs text-[#192741]/60">
            {stats.dueVocabCount} kartu jatuh tempo hari ini
          </div>
        </div>

        <div className="rounded-2xl border border-[#192741]/10 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#E77960]">
            <PenTool className="h-4 w-4" /> Latihan Menulis Kanji
          </div>
          <div className="mt-2 text-2xl font-bold text-[#192741]">
            {stats.passedKanjiCount} lulus
          </div>
          <div className="mt-1 text-xs text-[#192741]/60">
            Rata-rata akurasi: <strong>{stats.avgKanjiAcc}%</strong> ({kanjiHistory.length} sesi)
          </div>
        </div>

        <div className="rounded-2xl border border-[#192741]/10 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#08665B]">
            <Award className="h-4 w-4" /> Skor Unit 04
          </div>
          <div className="mt-2 text-2xl font-bold text-[#192741]">
            {u04Last ? `${u04Last.xp} XP` : "0 XP"}
          </div>
          <div className="mt-1 text-xs text-[#192741]/60">
            {u04Last ? `Akurasi ${u04Last.correct}/${u04Last.total}` : "Belum dikerjakan"}
          </div>
        </div>

        <div className="rounded-2xl border border-[#192741]/10 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#b8462c]">
            <AlertTriangle className="h-4 w-4" /> Titik Lemah Terdeteksi
          </div>
          <div className="mt-2 text-2xl font-bold text-[#192741]">
            {stats.hardVocab.length + stats.weakKanji.length} item
          </div>
          <div className="mt-1 text-xs text-[#192741]/60">
            {stats.hardVocab.length} Kosakata · {stats.weakKanji.length} Kanji perlu review
          </div>
        </div>
      </div>

      {/* 14-Day Activity Chart + AI Coach Diagnosis */}
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-[#192741]/10 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-bold text-[#192741]">
            <BarChart3 className="h-4 w-4 text-[#08665B]" /> Aktivitas Belajar 14 Hari Terakhir
          </div>
          <p className="mt-0.5 text-xs text-[#192741]/60">
            Gabungan jumlah kartu Kosakata &amp; latihan goresan Latihan Menulis Kanji per hari.
          </p>

          <div className="mt-5 flex h-36 items-end gap-1.5">
            {stats.dayCounts.map((d) => {
              const pct = Math.max(8, Math.round((d.count / stats.maxDay) * 100));
              return (
                <div key={d.dateKey} className="flex flex-1 flex-col items-center gap-1">
                  <span className="text-[10px] font-bold text-[#08665B]">
                    {d.count > 0 ? d.count : ""}
                  </span>
                  <div
                    className={`w-full rounded-t-md transition-all ${
                      d.count > 0 ? "bg-[#08665B]" : "bg-[#FAF8F3]"
                    }`}
                    style={{ height: `${d.count > 0 ? pct : 10}%` }}
                    title={`${d.dateKey}: ${d.count} aktivitas`}
                  />
                  <span className="text-[9px] text-[#192741]/55">{d.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* AI Learning Coach Box */}
        <div className="flex flex-col justify-between rounded-3xl border border-[#08665B]/25 bg-[#08665B]/5 p-6">
          <div>
            <div className="flex items-center gap-1.5 text-sm font-bold text-[#08665B]">
              <Sparkles className="h-4 w-4 text-[#E77960]" /> Diagnosa AI Learning Coach (Gemini)
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[#192741]/75">
              Biarkan AI Sensei menganalisis data kosakata, akurasi Latihan Menulis Kanji, dan progres
              latihanmu untuk memberikan saran perbaikan personal minggu ini.
            </p>

            {aiReport && (
              <div className="mt-3 max-h-48 overflow-y-auto rounded-2xl bg-white p-3.5 text-xs leading-relaxed whitespace-pre-line text-[#192741]">
                {aiReport}
              </div>
            )}
          </div>

          <button
            type="button"
            disabled={aiLoading}
            onClick={handleRunAiDiagnosis}
            className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#065249] disabled:opacity-50"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#FFD166]" />
            {aiLoading ? "Menganalisis Progresmu..." : "Jalankan Analisis AI Sensei"}
          </button>
        </div>
      </div>

      {/* Weakness Detector Cards */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#192741]">
              Kanji Perlu Diulang (Akurasi &lt; 80%)
            </h3>
            <Link
              href="/kanji"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#08665B] hover:underline"
            >
              Latih Canvas <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {stats.weakKanji.length === 0 ? (
            <p className="mt-3 text-xs text-[#192741]/60">
              Belum ada kanji lemah terdeteksi. Coba latihan goresan di menu <strong>Kanji</strong>.
            </p>
          ) : (
            <div className="mt-3 grid grid-cols-3 gap-2">
              {stats.weakKanji.map((k) => (
                <div
                  key={k.character}
                  className="rounded-xl border border-[#E77960]/30 bg-[#E77960]/8 p-2.5 text-center"
                >
                  <div className="text-2xl font-bold text-[#192741]">{k.character}</div>
                  <div className="mt-0.5 text-[10px] font-bold text-[#b8462c]">
                    N{k.jlpt_level} · {k.accuracy}%
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#192741]">
              Kosakata Tersulit (Sering Lupa)
            </h3>
            <Link
              href="/kotoba"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#08665B] hover:underline"
            >
              Ulangi Kosakata <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {stats.hardVocab.length === 0 ? (
            <p className="mt-3 text-xs text-[#192741]/60">
              Belum ada kartu Kosakata bermasalah. Lanjutkan ulasan harian di menu{" "}
              <strong>Kosakata</strong>.
            </p>
          ) : (
            <div className="mt-3 space-y-1.5">
              {stats.hardVocab.map((v) => (
                <div
                  key={v.external_id}
                  className="flex items-center justify-between rounded-xl bg-[#FAF8F3] px-3 py-2 text-xs"
                >
                  <span className="font-mono font-semibold text-[#192741]">{v.external_id}</span>
                  <span className="rounded-full bg-[#E77960]/15 px-2 py-0.5 text-[10px] font-bold text-[#b8462c]">
                    Lupa {v.lapses}× · Kesulitan {v.difficulty.toFixed(1)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Kanji Attempts Log */}
      <div className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-sm">
        <h3 className="text-sm font-bold text-[#192741]">Riwayat Latihan Menulis Kanji</h3>
        {kanjiHistory.length === 0 ? (
          <p className="mt-2 text-xs text-[#192741]/60">
            Belum ada riwayat. Tulis 1 kanji di tab <strong>Kanji</strong> lalu klik{" "}
            <strong>Cek Goresan</strong>.
          </p>
        ) : (
          <div className="mt-3 divide-y divide-[#192741]/10">
            {kanjiHistory.slice(0, 8).map((item, idx) => (
              <div key={idx} className="flex items-center justify-between py-2 text-xs">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FAF8F3] text-lg font-semibold text-[#192741]">
                    {item.character}
                  </span>
                  <div>
                    <div className="font-semibold text-[#192741]">
                      JLPT N{item.jlpt_level} · Mode {item.mode}
                    </div>
                    <div className="text-[11px] text-[#192741]/55">
                      {new Date(item.at).toLocaleString("id-ID")}
                    </div>
                  </div>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    item.passed
                      ? "bg-[#08665B]/12 text-[#08665B]"
                      : "bg-[#E77960]/15 text-[#c9563c]"
                  }`}
                >
                  {item.accuracy}% · {item.passed ? "Lulus" : "Ulangi"}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
