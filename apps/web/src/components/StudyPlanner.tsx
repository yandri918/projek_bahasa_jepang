"use client";

import { useLearning } from "@/components/LearningProvider";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckSquare,
  Clock,
  RotateCcw,
  Sparkles,
  Square,
  Target,
} from "lucide-react";
import { BUNPOU_LEVEL_TOTALS, KANJI_LEVEL_TOTALS, KOTOBA_LEVEL_TOTALS } from "@/data/jlptCounts";
import type { SenseiStructuredResponse } from "@/types/learning";

type GoalKey = "N5" | "N4" | "N3" | "N2" | "N1" | "JFT-A2";

interface GoalSpec {
  label: string;
  jlptLevel: 1 | 2 | 3 | 4 | 5;
  vocabTotal: number;
  kanjiTotal: number;
  bunpouTotal: number;
  recommendedHours: number;
  primaryRoute: string;
}

const GOAL_SPECS: Record<GoalKey, GoalSpec> = {
  N5: {
    label: "JLPT N5 (Dasar)",
    jlptLevel: 5,
    vocabTotal: KOTOBA_LEVEL_TOTALS[5],
    kanjiTotal: KANJI_LEVEL_TOTALS[5],
    bunpouTotal: BUNPOU_LEVEL_TOTALS[5],
    recommendedHours: 150,
    primaryRoute: "/belajar",
  },
  N4: {
    label: "JLPT N4 (Dasar Lanjut)",
    jlptLevel: 4,
    vocabTotal: KOTOBA_LEVEL_TOTALS[4],
    kanjiTotal: KANJI_LEVEL_TOTALS[4],
    bunpouTotal: BUNPOU_LEVEL_TOTALS[4],
    recommendedHours: 200,
    primaryRoute: "/bunpou",
  },
  "JFT-A2": {
    label: "JFT-Basic A2 (Syarat TG/SSW)",
    jlptLevel: 4,
    vocabTotal: KOTOBA_LEVEL_TOTALS[5] + KOTOBA_LEVEL_TOTALS[4],
    kanjiTotal: KANJI_LEVEL_TOTALS[5] + KANJI_LEVEL_TOTALS[4],
    bunpouTotal: BUNPOU_LEVEL_TOTALS[5] + BUNPOU_LEVEL_TOTALS[4],
    recommendedHours: 220,
    primaryRoute: "/jft-basic",
  },
  N3: {
    label: "JLPT N3 (Menengah)",
    jlptLevel: 3,
    vocabTotal: KOTOBA_LEVEL_TOTALS[3],
    kanjiTotal: KANJI_LEVEL_TOTALS[3],
    bunpouTotal: BUNPOU_LEVEL_TOTALS[3],
    recommendedHours: 350,
    primaryRoute: "/bunpou",
  },
  N2: {
    label: "JLPT N2 (Menengah Atas)",
    jlptLevel: 2,
    vocabTotal: KOTOBA_LEVEL_TOTALS[2],
    kanjiTotal: KANJI_LEVEL_TOTALS[2],
    bunpouTotal: BUNPOU_LEVEL_TOTALS[2],
    recommendedHours: 500,
    primaryRoute: "/simulasi",
  },
  N1: {
    label: "JLPT N1 (Mahir)",
    jlptLevel: 1,
    vocabTotal: KOTOBA_LEVEL_TOTALS[1],
    kanjiTotal: KANJI_LEVEL_TOTALS[1],
    bunpouTotal: BUNPOU_LEVEL_TOTALS[1],
    recommendedHours: 700,
    primaryRoute: "/simulasi",
  },
};

interface SavedPlan {
  goal: GoalKey;
  examDate: string;
  dailyMinutes: number;
  daysPerWeek: number;
  checkedDays: Record<string, boolean>;
}

const PLAN_STORAGE_KEY = "ai_sensei_study_plan_v1";

function defaultExamDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 90);
  return d.toISOString().slice(0, 10);
}

const WEEK_DAYS = [
  { key: "senin", label: "Senin", focus: "Kosakata + Tata Bahasa Baru", href: "/kotoba" },
  { key: "selasa", label: "Selasa", focus: "Latihan Menulis Kanji + Penjelasan AI Sensei", href: "/kanji" },
  { key: "rabu", label: "Rabu", focus: "Tata Bahasa + Koreksi Karangan AI Sensei", href: "/bunpou" },
  { key: "kamis", label: "Kamis", focus: "Kosakata + Latihan Percakapan (Irodori)", href: "/sensei" },
  { key: "jumat", label: "Jumat", focus: "Latihan Menulis Kanji + JFT-Basic / Latihan Unit", href: "/jft-basic" },
  { key: "sabtu", label: "Sabtu", focus: "Mini Simulasi JLPT / Soal Adaptif AI", href: "/simulasi" },
  { key: "minggu", label: "Minggu", focus: "Ulangi Kosakata & Evaluasi Mingguan", href: "/kotoba" },
];

export function StudyPlanner({
  passedKanjiCount,
  vocabReviewedCount,
}: {
  passedKanjiCount: number;
  vocabReviewedCount: number;
}) {
  const learning = useLearning();
  const [goal, setGoal] = useState<GoalKey>("N4");
  const [examDate, setExamDate] = useState<string>(defaultExamDate);
  const [dailyMinutes, setDailyMinutes] = useState<number>(30);
  const [daysPerWeek, setDaysPerWeek] = useState<number>(6);
  const [checkedDays, setCheckedDays] = useState<Record<string, boolean>>({});
  const [aiLoading, setAiLoading] = useState(false);
  const [aiAdvice, setAiAdvice] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = learning.getItem(PLAN_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SavedPlan>;
        if (parsed.goal && parsed.goal in GOAL_SPECS) setGoal(parsed.goal);
        if (parsed.examDate) setExamDate(parsed.examDate);
        if (parsed.dailyMinutes) setDailyMinutes(parsed.dailyMinutes);
        if (parsed.daysPerWeek) setDaysPerWeek(parsed.daysPerWeek);
        if (parsed.checkedDays) setCheckedDays(parsed.checkedDays);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      const payload: SavedPlan = {
        goal,
        examDate,
        dailyMinutes,
        daysPerWeek,
        checkedDays,
      };
      learning.setItem(PLAN_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore
    }
  }, [goal, examDate, dailyMinutes, daysPerWeek, checkedDays]);

  const spec = GOAL_SPECS[goal];

  const metrics = useMemo(() => {
    const now = new Date();
    const target = new Date(examDate);
    const diffMs = target.getTime() - now.getTime();
    const daysLeft = Math.max(7, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
    const studyDays = Math.max(5, Math.round((daysLeft / 7) * daysPerWeek));
    const totalHours = Math.round((studyDays * dailyMinutes) / 60);

    const remainingVocab = Math.max(0, spec.vocabTotal - vocabReviewedCount);
    const remainingKanji = Math.max(0, spec.kanjiTotal - passedKanjiCount);

    const vocabPerDay = Math.max(3, Math.ceil(remainingVocab / studyDays));
    const kanjiPerDay = Math.max(1, Math.ceil(remainingKanji / studyDays));
    const bunpouPerDay = Math.max(1, Math.ceil(spec.bunpouTotal / studyDays));

    const readinessRatio = Math.min(100, Math.round((totalHours / spec.recommendedHours) * 100));
    const paceStatus: "ideal" | "tight" | "intense" =
      readinessRatio >= 85 ? "ideal" : readinessRatio >= 55 ? "tight" : "intense";

    return {
      daysLeft,
      studyDays,
      totalHours,
      vocabPerDay,
      kanjiPerDay,
      bunpouPerDay,
      readinessRatio,
      paceStatus,
    };
  }, [examDate, daysPerWeek, dailyMinutes, spec, vocabReviewedCount, passedKanjiCount]);

  const activeWeekDays = WEEK_DAYS.slice(0, daysPerWeek);
  const completedCount = activeWeekDays.filter((d) => checkedDays[d.key]).length;

  const handleAskAiStrategy = async () => {
    setAiLoading(true);
    try {
      const res = await fetch("/api/sensei", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Buatkan strategi belajar mingguan singkat (3 poin konkret) untuk target ${spec.label}, sisa ${metrics.daysLeft} hari menuju ujian, durasi ${dailyMinutes} menit/hari (${daysPerWeek} hari/minggu). Progres saat ini: ${vocabReviewedCount} kosakata diulas, ${passedKanjiCount} kanji lulus canvas. Kuota harian: ${metrics.vocabPerDay} kotoba, ${metrics.kanjiPerDay} kanji, ${metrics.bunpouPerDay} bunpou.`,
          contextType: "tutor",
          targetLevel: spec.jlptLevel,
        }),
      });
      const data = (await res.json()) as SenseiStructuredResponse;
      setAiAdvice(data.reason_id);
    } catch {
      setAiAdvice("Gagal menghubungi AI Sensei. Silakan coba beberapa saat lagi.");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Configuration Card */}
      <div className="rounded-3xl border border-[#192741]/10 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#08665B]/12 px-3 py-1 text-xs font-bold text-[#08665B]">
              <Target className="h-3.5 w-3.5" /> Perencanaan Belajar Otomatis (Study Planner)
            </span>
            <h2 className="mt-2 text-xl font-bold text-[#192741]">
              Atur Target Ujian &amp; Kuota Belajar Harian
            </h2>
            <p className="mt-1 text-xs text-[#192741]/65">
              Rencana tersimpan otomatis di perangkat Anda dan menyesuaikan jumlah Kosakata, Kanji,
              serta Tata Bahasa yang perlu dikuasai sebelum hari ujian.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCheckedDays({})}
            className="inline-flex items-center gap-1 rounded-xl border border-[#192741]/15 px-3 py-1.5 text-xs font-semibold text-[#192741]/70 hover:text-[#08665B]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Checklist Minggu Ini
          </button>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="text-xs font-semibold text-[#192741]">
            Target Ujian
            <select
              value={goal}
              onChange={(e) => setGoal(e.target.value as GoalKey)}
              className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs font-semibold"
            >
              {(Object.keys(GOAL_SPECS) as GoalKey[]).map((k) => (
                <option key={k} value={k}>
                  {GOAL_SPECS[k].label}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-semibold text-[#192741]">
            Tanggal Target Ujian
            <input
              type="date"
              value={examDate}
              onChange={(e) => setExamDate(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
            />
          </label>
          <label className="text-xs font-semibold text-[#192741]">
            Durasi Belajar / Hari
            <select
              value={dailyMinutes}
              onChange={(e) => setDailyMinutes(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs font-semibold"
            >
              <option value={15}>15 menit / hari (Ringan)</option>
              <option value={30}>30 menit / hari (Standar)</option>
              <option value={45}>45 menit / hari (Fokus)</option>
              <option value={60}>60 menit / hari (Intensif)</option>
              <option value={90}>90 menit / hari (Kebut Ujian)</option>
            </select>
          </label>
          <label className="text-xs font-semibold text-[#192741]">
            Frekuensi per Minggu
            <select
              value={daysPerWeek}
              onChange={(e) => setDaysPerWeek(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs font-semibold"
            >
              <option value={5}>5 hari / minggu (Sen–Jum)</option>
              <option value={6}>6 hari / minggu (Sen–Sab)</option>
              <option value={7}>7 hari / minggu (Setiap Hari)</option>
            </select>
          </label>
        </div>
      </div>

      {/* Daily Quota Summary Cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#08665B]">
            <Calendar className="h-4 w-4" /> Hitung Mundur Ujian
          </div>
          <div className="mt-2 text-2xl font-bold text-[#192741]">{metrics.daysLeft} hari</div>
          <div className="mt-0.5 text-[11px] text-[#192741]/60">
            ±{metrics.studyDays} sesi ({metrics.totalHours} jam total)
          </div>
        </div>

        <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-sm">
          <div className="text-xs font-semibold text-[#08665B]">Kuota Kosakata / Hari</div>
          <div className="mt-2 text-2xl font-bold text-[#192741]">
            {metrics.vocabPerDay} kata
          </div>
          <div className="mt-0.5 text-[11px] text-[#192741]/60">
            Target {spec.vocabTotal} kosakata ({vocabReviewedCount} diulas)
          </div>
        </div>

        <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-sm">
          <div className="text-xs font-semibold text-[#E77960]">Kuota Kanji &amp; Tata Bahasa</div>
          <div className="mt-2 text-2xl font-bold text-[#192741]">
            {metrics.kanjiPerDay} Kanji · {metrics.bunpouPerDay} Tata Bahasa
          </div>
          <div className="mt-0.5 text-[11px] text-[#192741]/60">
            Per sesi belajar ({dailyMinutes} menit)
          </div>
        </div>

        <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#08665B]">
            <Clock className="h-4 w-4" /> Kecukupan Jam Belajar
          </div>
          <div className="mt-2 text-2xl font-bold text-[#192741]">{metrics.readinessRatio}%</div>
          <div
            className={`mt-0.5 text-[11px] font-semibold ${
              metrics.paceStatus === "ideal"
                ? "text-[#08665B]"
                : metrics.paceStatus === "tight"
                  ? "text-amber-700"
                  : "text-[#c9563c]"
            }`}
          >
            {metrics.paceStatus === "ideal"
              ? "Ideal (On Track)"
              : metrics.paceStatus === "tight"
                ? "Cukup padat — tambah 15 mnt jika bisa"
                : "Sangat ketat — fokus materi inti & simulasi"}
          </div>
        </div>
      </div>

      {/* 7-Day Interactive Study Schedule */}
      <div className="rounded-3xl border border-[#192741]/10 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-[#192741]">
              Checklist Jadwal Mingguan ({completedCount}/{activeWeekDays.length} Hari Selesai)
            </h3>
            <p className="text-xs text-[#192741]/60">
              Centang setiap hari selesai belajar, atau klik &quot;Mulai&quot; untuk langsung menuju
              materinya.
            </p>
          </div>
          <button
            type="button"
            disabled={aiLoading}
            onClick={handleAskAiStrategy}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white hover:bg-[#065249] disabled:opacity-50"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#FFD166]" />
            {aiLoading ? "Menyusun Strategi..." : "Minta Strategi AI Sensei"}
          </button>
        </div>

        {/* Progress Bar */}
        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[#FAF8F3]">
          <div
            className="h-full rounded-full bg-[#08665B] transition-all"
            style={{
              width: `${Math.round((completedCount / Math.max(activeWeekDays.length, 1)) * 100)}%`,
            }}
          />
        </div>

        {aiAdvice && (
          <div className="mt-4 rounded-2xl border border-[#08665B]/25 bg-[#08665B]/5 p-4 text-xs leading-relaxed text-[#192741]">
            <div className="mb-1 flex items-center gap-1.5 font-bold text-[#08665B]">
              <Sparkles className="h-3.5 w-3.5 text-[#E77960]" /> Rekomendasi Strategi AI Sensei
            </div>
            <p className="whitespace-pre-line">{aiAdvice}</p>
          </div>
        )}

        <div className="mt-4 space-y-2">
          {activeWeekDays.map((day) => {
            const done = !!checkedDays[day.key];
            return (
              <div
                key={day.key}
                className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-3.5 transition ${
                  done
                    ? "border-[#08665B]/30 bg-[#08665B]/5"
                    : "border-[#192741]/10 bg-[#FAF8F3]"
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    setCheckedDays((prev) => ({ ...prev, [day.key]: !prev[day.key] }))
                  }
                  className="flex items-center gap-3 text-left"
                >
                  {done ? (
                    <CheckSquare className="h-5 w-5 shrink-0 text-[#08665B]" />
                  ) : (
                    <Square className="h-5 w-5 shrink-0 text-[#192741]/40" />
                  )}
                  <div>
                    <div
                      className={`text-xs font-bold ${
                        done ? "text-[#08665B] line-through" : "text-[#192741]"
                      }`}
                    >
                      {day.label} · {dailyMinutes} menit
                    </div>
                    <div className="text-xs text-[#192741]/70">
                      {day.focus} ({metrics.vocabPerDay} Kosakata, {metrics.kanjiPerDay} Kanji)
                    </div>
                  </div>
                </button>
                <Link
                  href={day.href}
                  className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-[#08665B] shadow-2xs hover:bg-[#08665B] hover:text-white"
                >
                  Mulai <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
