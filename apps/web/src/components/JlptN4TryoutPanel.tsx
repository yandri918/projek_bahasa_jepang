"use client";

import { useLearning } from "@/components/LearningProvider";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Play,
  RotateCcw,
  ShieldCheck,
  Volume2,
  XCircle,
} from "lucide-react";
import {
  JLPT_N4_INFO_TABLE_ROWS,
  JLPT_N4_TRYOUT_QUESTIONS,
} from "@/data/jlptN4TryoutData";
import {
  formatN4Timer,
  JLPT_N4_DURATION_SECONDS,
  JLPT_N4_MAX_CHOUKAI,
  JLPT_N4_MAX_GENGO_DOKKAI,
  JLPT_N4_MAX_SCORE,
  JLPT_N4_PASS_CHOUKAI,
  JLPT_N4_PASS_GENGO_DOKKAI,
  JLPT_N4_PASS_TOTAL,
  scoreJlptN4Tryout,
  type JlptN4SessionId,
} from "@/lib/jlptN4Scoring";
import { recordMistake } from "@/lib/mistakeNotebook";
import { mergeNumericBestScore } from "@/lib/progressCloudSync";

const N4_TRYOUT_BEST_KEY = "ai_sensei_jlpt_n4_tryout_best_v1";

type Phase = "intro" | "active" | "result";

const SESSION_META: ReadonlyArray<{
  id: JlptN4SessionId;
  title: string;
  shortTitle: string;
  jpTitle: string;
  minutes: number;
  startIndex: number;
  count: number;
}> = [
  {
    id: "moji_goi",
    title: "Sesi 1 · Huruf dan Kosakata",
    shortTitle: "Huruf dan Kosakata",
    jpTitle: "文字・語彙",
    minutes: 25,
    startIndex: 0,
    count: 20,
  },
  {
    id: "bunpou_dokkai",
    title: "Sesi 2 · Tata Bahasa & Membaca",
    shortTitle: "Tata Bahasa dan Membaca",
    jpTitle: "文法・読解",
    minutes: 55,
    startIndex: 20,
    count: 25,
  },
  {
    id: "choukai",
    title: "Sesi 3 · Menyimak (Audio)",
    shortTitle: "Menyimak",
    jpTitle: "聴解",
    minutes: 35,
    startIndex: 45,
    count: 15,
  },
];

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = 0.88;
  window.speechSynthesis.speak(utter);
}

export function JlptN4TryoutPanel() {
  const learning = useLearning();
  const [phase, setPhase] = useState<Phase>("intro");
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(JLPT_N4_DURATION_SECONDS);
  const [bestScore, setBestScore] = useState<number | null>(null);
  const [confirmSubmit, setConfirmSubmit] = useState<boolean>(false);
  const [reviewFilter, setReviewFilter] = useState<"wrong" | "all" | JlptN4SessionId>("wrong");

  const submittedRef = useRef<boolean>(false);
  const answersRef = useRef<Record<string, string>>({});
  answersRef.current = answers;

  useEffect(() => {
    let localVal: number | null = null;
    try {
      const raw = learning.getItem(N4_TRYOUT_BEST_KEY);
      if (raw) {
        const parsed = Number(raw);
        if (Number.isFinite(parsed) && parsed > 0) {
          localVal = parsed;
          setBestScore(parsed);
        }
      }
    } catch {
      // ignore
    }
    let cancelled = false;
    void learning.loadCloudProgress<{ bestScore: number }>(N4_TRYOUT_BEST_KEY).then((cloud) => {
      if (cancelled || !cloud || typeof cloud.bestScore !== "number") return;
      const merged = mergeNumericBestScore(localVal, cloud.bestScore);
      if (merged !== null) {
        setBestScore(merged);
        try {
          learning.setItem(N4_TRYOUT_BEST_KEY, String(merged));
        } catch {
          // ignore
        }
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const finalizeExam = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setConfirmSubmit(false);
    setPhase("result");

    const curAns = answersRef.current;
    const result = scoreJlptN4Tryout(JLPT_N4_TRYOUT_QUESTIONS, curAns);

    for (const q of JLPT_N4_TRYOUT_QUESTIONS) {
      const picked = curAns[q.id];
      if (picked !== q.correctAnswer) {
        recordMistake(learning, {
          id: `jlpt-n4-tryout-${q.id}`,
          source: "simulasi",
          jlptLevel: 4,
          categoryLabel: `Tryout JLPT N4 · ${q.mondaiLabel}`,
          promptJa: q.contextJa ? `${q.contextJa}\n\n${q.promptJa}` : q.promptJa,
          options: [...q.options],
          correctAnswer: q.correctAnswer,
          lastWrongAnswer: picked ?? "(Belum dijawab)",
          explanationId: q.explanationId,
        });
      }
    }

    setBestScore((prev) => {
      const next = prev !== null ? Math.max(prev, result.totalScore) : result.totalScore;
      try {
        learning.setItem(N4_TRYOUT_BEST_KEY, String(next));
      } catch {
        // ignore
      }
      void learning.saveCloudProgress(N4_TRYOUT_BEST_KEY, { bestScore: next });
      return next;
    });

    learning.addXp(result.passed ? 80 : 50);
  }, []);

  useEffect(() => {
    if (phase !== "active") return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          finalizeExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, finalizeExam]);

  const handleStart = () => {
    submittedRef.current = false;
    setCurrentIndex(0);
    setAnswers({});
    setFlagged({});
    setSecondsLeft(JLPT_N4_DURATION_SECONDS);
    setConfirmSubmit(false);
    setReviewFilter("wrong");
    setPhase("active");
  };

  const currentQuestion = JLPT_N4_TRYOUT_QUESTIONS[currentIndex];
  const answeredCount = useMemo(
    () => JLPT_N4_TRYOUT_QUESTIONS.filter((q) => Boolean(answers[q.id])).length,
    [answers]
  );
  const flaggedCount = useMemo(
    () => JLPT_N4_TRYOUT_QUESTIONS.filter((q) => Boolean(flagged[q.id])).length,
    [flagged]
  );

  const scoreResult = useMemo(
    () => (phase === "result" ? scoreJlptN4Tryout(JLPT_N4_TRYOUT_QUESTIONS, answers) : null),
    [phase, answers]
  );

  const reviewItems = useMemo(() => {
    if (phase !== "result") return [];
    return JLPT_N4_TRYOUT_QUESTIONS.map((q, idx) => ({ q, num: idx + 1 })).filter(({ q }) => {
      if (reviewFilter === "all") return true;
      if (reviewFilter === "wrong") return answers[q.id] !== q.correctAnswer;
      return q.session === reviewFilter;
    });
  }, [phase, answers, reviewFilter]);

  // ── INTRO ─────────────────────────────────────────────────────────────────────
  if (phase === "intro") {
    return (
      <div className="rounded-3xl border border-[#E6DFD8] bg-[#FAF9F5] p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CC785C]/15 px-3 py-1 text-xs font-bold text-[#A9583E]">
              <ShieldCheck className="h-3.5 w-3.5" /> Format Resmi JLPT N4 · 100% Soal Orisinal
            </span>
            <h2 className="mt-3 text-2xl font-bold text-[#141413]">
              Tryout JLPT N4 Lengkap (60 Soal · 15 Tipe Soal · Skor 180)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#192741]/75">
              Mengikuti struktur resmi ujian <strong>JLPT N4</strong>: 5 tipe Huruf dan Kosakata, 6 tipe
              Tata Bahasa &amp; Membaca (termasuk soal <strong>★ Susun Kalimat</strong>, Cloze, Bacaan
              Pendek/Menengah, &amp; Tabel Informasi), serta 4 tipe <strong>Menyimak Audio TTS</strong>.
            </p>
          </div>

          {bestScore !== null && (
            <div className="rounded-2xl border border-[#08665B]/20 bg-white px-5 py-3.5 text-center shadow-xs">
              <p className="text-[11px] font-bold tracking-wide text-[#192741]/55 uppercase">
                Skor Terbaikmu
              </p>
              <p className="mt-0.5 text-2xl font-black text-[#08665B]">
                {bestScore}{" "}
                <span className="text-sm font-semibold text-[#192741]/45">/ {JLPT_N4_MAX_SCORE}</span>
              </p>
              <p className="text-[11px] font-semibold text-[#08665B]">
                {bestScore >= JLPT_N4_PASS_TOTAL ? "Lulus Standar N4!" : `Target ≥ ${JLPT_N4_PASS_TOTAL}`}
              </p>
            </div>
          )}
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {SESSION_META.map((s) => (
            <div key={s.id} className="rounded-2xl border border-[#E6DFD8] bg-white p-4">
              <p className="text-xs font-bold text-[#A9583E]">{s.jpTitle}</p>
              <p className="mt-0.5 text-sm font-bold text-[#141413]">{s.title}</p>
              <p className="mt-2 text-xs text-[#192741]/70">
                <strong>{s.count} soal</strong> · Durasi acuan {s.minutes} menit
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#08665B]/15 bg-[#08665B]/5 p-4 text-xs text-[#192741]/80">
          <div className="space-y-1">
            <p>
              <strong>Syarat Lulus Resmi JLPT N4:</strong> Skor total{" "}
              <strong>≥ {JLPT_N4_PASS_TOTAL}/{JLPT_N4_MAX_SCORE}</strong>, Pengetahuan Bahasa + Membaca{" "}
              <strong>≥ {JLPT_N4_PASS_GENGO_DOKKAI}/{JLPT_N4_MAX_GENGO_DOKKAI}</strong>, dan Menyimak{" "}
              <strong>≥ {JLPT_N4_PASS_CHOUKAI}/{JLPT_N4_MAX_CHOUKAI}</strong>.
            </p>
            <p>
              <strong>Waktu Total:</strong> 115 menit (25 + 55 + 35 menit) dengan Lembar Jawab Digital 1–60.
            </p>
          </div>
          <button
            type="button"
            onClick={handleStart}
            className="inline-flex items-center gap-2 rounded-xl bg-[#08665B] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#065249]"
          >
            <Play className="h-4 w-4" /> Mulai Tryout JLPT N4
          </button>
        </div>
      </div>
    );
  }

  // ── ACTIVE ────────────────────────────────────────────────────────────────────
  if (phase === "active" && currentQuestion) {
    const isLowTime = secondsLeft <= 600;
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E6DFD8] bg-white px-4 py-3 shadow-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-[#141413] px-2.5 py-1 text-xs font-bold text-white">
              Soal {currentIndex + 1} / {JLPT_N4_TRYOUT_QUESTIONS.length}
            </span>
            <span className="rounded-lg bg-[#F5F0E8] px-2.5 py-1 text-xs font-bold text-[#A9583E]">
              {currentQuestion.mondaiLabel}
            </span>
            <span className="text-xs text-[#192741]/65">
              Terjawab: <strong>{answeredCount}/60</strong>
              {flaggedCount > 0 && ` · Ragu: ${flaggedCount}`}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <div
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-sm font-bold ${
                isLowTime ? "bg-red-100 text-red-700" : "bg-[#08665B]/10 text-[#08665B]"
              }`}
            >
              <Clock className="h-4 w-4" />
              {formatN4Timer(secondsLeft)}
            </div>
            <button
              type="button"
              onClick={() => setConfirmSubmit(true)}
              className="rounded-xl bg-[#CC785C] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#A9583E]"
            >
              Kumpulkan
            </button>
          </div>
        </div>

        {/* 3-Session Quick Jump */}
        <div className="grid grid-cols-3 gap-2">
          {SESSION_META.map((s) => {
            const done = JLPT_N4_TRYOUT_QUESTIONS.slice(
              s.startIndex,
              s.startIndex + s.count
            ).filter((q) => Boolean(answers[q.id])).length;
            const isActive = currentQuestion.session === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setCurrentIndex(s.startIndex)}
                className={`rounded-xl border px-3 py-2 text-left text-xs transition ${
                  isActive
                    ? "border-[#08665B] bg-[#08665B] text-white"
                    : "border-[#E6DFD8] bg-white text-[#192741]/80 hover:border-[#08665B]/40"
                }`}
              >
                <div className="font-bold">{s.shortTitle}</div>
                <div className={isActive ? "text-white/80" : "text-[#192741]/55"}>
                  No. {s.startIndex + 1}–{s.startIndex + s.count} · {done}/{s.count}
                </div>
              </button>
            );
          })}
        </div>

        {confirmSubmit && (
          <div className="rounded-2xl border border-[#CC785C] bg-[#FAF9F5] p-4 shadow-sm">
            <p className="text-sm font-bold text-[#141413]">Kumpulkan Tryout JLPT N4 sekarang?</p>
            <p className="mt-1 text-xs text-[#192741]/75">
              Terjawab <strong>{answeredCount} / 60 soal</strong> · Sisa waktu:{" "}
              <strong>{formatN4Timer(secondsLeft)}</strong>.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={finalizeExam}
                className="rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white hover:bg-[#065249]"
              >
                Ya, Hitung Skor 180
              </button>
              <button
                type="button"
                onClick={() => setConfirmSubmit(false)}
                className="rounded-xl border border-[#192741]/15 bg-white px-4 py-2 text-xs font-bold text-[#192741]"
              >
                Lanjut Mengerjakan
              </button>
            </div>
          </div>
        )}

        <div className="grid gap-5 lg:grid-cols-[1fr_290px]">
          <div className="rounded-3xl border border-[#E6DFD8] bg-white p-5 shadow-xs sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-[#F5F0E8] px-3 py-1 text-xs font-bold text-[#A9583E]">
                {currentQuestion.mondaiLabel}
              </span>
              <button
                type="button"
                onClick={() =>
                  setFlagged((prev) => ({
                    ...prev,
                    [currentQuestion.id]: !prev[currentQuestion.id],
                  }))
                }
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                  flagged[currentQuestion.id]
                    ? "border-amber-400 bg-amber-50 text-amber-800"
                    : "border-[#192741]/15 bg-[#FAF9F5] text-[#192741]/70"
                }`}
              >
                <Flag className="h-3.5 w-3.5" />
                {flagged[currentQuestion.id] ? "Ditandai Ragu" : "Tandai Ragu"}
              </button>
            </div>

            {currentQuestion.visualEmoji && (
              <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-3.5">
                <span className="text-3xl">{currentQuestion.visualEmoji}</span>
                {currentQuestion.visualCaptionId && (
                  <p className="text-xs font-medium text-[#192741]/80">
                    {currentQuestion.visualCaptionId}
                  </p>
                )}
              </div>
            )}

            {currentQuestion.audioScriptJa && (
              <div className="mt-4 rounded-2xl border border-[#08665B]/20 bg-[#08665B]/5 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-[#08665B]">
                      Audio Menyimak JLPT N4 (ja-JP TTS)
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#192741]/65">
                      Transkrip disembunyikan selama ujian dan dibuka di pembahasan.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakJa(currentQuestion.audioScriptJa!)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white hover:bg-[#065249]"
                  >
                    <Volume2 className="h-4 w-4" /> Putar Audio
                  </button>
                </div>
              </div>
            )}

            {currentQuestion.contextJa && (
              <div className="mt-4 rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-4">
                <p className="whitespace-pre-line text-sm leading-relaxed text-[#141413]">
                  {currentQuestion.contextJa}
                </p>
              </div>
            )}

            {currentQuestion.showInfoTable && (
              <div className="mt-4 overflow-x-auto rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-3">
                <p className="mb-2 text-xs font-bold text-[#141413]">
                  市民センター 週末イベント案内 (Tabel Informasi Akhir Pekan)
                </p>
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E6DFD8] text-[#A9583E]">
                      <th className="py-1.5 pr-2">イベント</th>
                      <th className="py-1.5 pr-2">日時</th>
                      <th className="py-1.5 pr-2">場所</th>
                      <th className="py-1.5 pr-2">料金</th>
                      <th className="py-1.5">注意・備考</th>
                    </tr>
                  </thead>
                  <tbody>
                    {JLPT_N4_INFO_TABLE_ROWS.map((row) => (
                      <tr key={row.event} className="border-b border-[#E6DFD8]/70 last:border-0">
                        <td className="py-2 pr-2 font-bold text-[#141413]">{row.event}</td>
                        <td className="py-2 pr-2 text-[#192741]/80">{row.dayTime}</td>
                        <td className="py-2 pr-2 text-[#192741]/80">{row.place}</td>
                        <td className="py-2 pr-2 font-semibold text-[#08665B]">{row.fee}</td>
                        <td className="py-2 text-[#192741]/75">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <p className="mt-5 whitespace-pre-line text-base font-bold text-[#141413]">
              {currentIndex + 1}. {currentQuestion.promptJa}
            </p>
            <p className="mt-1 text-xs font-medium text-[#08665B]">{currentQuestion.promptId}</p>

            <div className="mt-4 space-y-2.5">
              {currentQuestion.options.map((opt, oIdx) => {
                const selected = answers[currentQuestion.id] === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: opt }))
                    }
                    className={`flex w-full items-start gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition ${
                      selected
                        ? "border-[#08665B] bg-[#08665B]/10 font-semibold text-[#141413]"
                        : "border-[#E6DFD8] bg-white text-[#192741]/85 hover:border-[#08665B]/40 hover:bg-[#FAF9F5]"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        selected ? "bg-[#08665B] text-white" : "bg-[#F5F0E8] text-[#192741]/70"
                      }`}
                    >
                      {oIdx + 1}
                    </span>
                    <span className="leading-snug">{opt}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E6DFD8] pt-4">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/15 px-3.5 py-2 text-xs font-bold text-[#192741] disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" /> Sebelumnya
              </button>
              {currentIndex < JLPT_N4_TRYOUT_QUESTIONS.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((i) =>
                      Math.min(JLPT_N4_TRYOUT_QUESTIONS.length - 1, i + 1)
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white hover:bg-[#065249]"
                >
                  Berikutnya <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmSubmit(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#CC785C] px-4 py-2 text-xs font-bold text-white hover:bg-[#A9583E]"
                >
                  Selesai &amp; Kumpulkan
                </button>
              )}
            </div>
          </div>

          <aside className="rounded-3xl border border-[#E6DFD8] bg-[#FAF9F5] p-4 shadow-xs">
            <h3 className="text-xs font-bold tracking-wide text-[#141413] uppercase">
              Lembar Jawab Digital (1–60)
            </h3>
            <div className="mt-3 grid grid-cols-6 gap-1.5">
              {JLPT_N4_TRYOUT_QUESTIONS.map((q, idx) => {
                const isCurrent = idx === currentIndex;
                const isAnswered = Boolean(answers[q.id]);
                const isFlagged = Boolean(flagged[q.id]);
                let cls = "border border-[#E6DFD8] bg-white text-[#192741]/75";
                if (isFlagged) {
                  cls = "border border-amber-400 bg-amber-100 text-amber-900 font-bold";
                } else if (isAnswered) {
                  cls = "border border-[#08665B] bg-[#08665B] text-white font-bold";
                }
                if (isCurrent) cls += " ring-2 ring-[#CC785C] ring-offset-1";
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`flex h-8 items-center justify-center rounded-lg text-xs transition ${cls}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // ── RESULT ────────────────────────────────────────────────────────────────────
  if (phase === "result" && scoreResult) {
    return (
      <div className="space-y-6">
        <div
          className={`rounded-3xl border p-6 shadow-sm sm:p-7 ${
            scoreResult.passed
              ? "border-[#08665B]/30 bg-[#08665B]/8"
              : "border-[#CC785C]/35 bg-[#FAF9F5]"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                  scoreResult.passed ? "bg-[#08665B] text-white" : "bg-[#CC785C] text-white"
                }`}
              >
                <Award className="h-3.5 w-3.5" />
                {scoreResult.passed
                  ? "LULUS STANDAR JLPT N4 (≥ 90 & Semua Seksi Lulus)"
                  : "BELUM LULUS — PERIKSA SYARAT TOTAL & SEKSI"}
              </span>
              <h2 className="mt-3 text-3xl font-black text-[#141413]">
                {scoreResult.totalScore}{" "}
                <span className="text-base font-bold text-[#192741]/55">
                  / {scoreResult.maxScore} Poin
                </span>
              </h2>
              <p className="mt-1 text-xs text-[#192741]/75">
                Huruf dan Kosakata {scoreResult.mojiGoiCorrect}/{scoreResult.mojiGoiTotal} · Tata Bahasa &amp; Membaca{" "}
                {scoreResult.bunpouDokkaiCorrect}/{scoreResult.bunpouDokkaiTotal} · Menyimak{" "}
                {scoreResult.choukaiCorrect}/{scoreResult.choukaiTotal}
              </p>
            </div>
            <button
              type="button"
              onClick={handleStart}
              className="inline-flex items-center gap-2 rounded-xl bg-[#08665B] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#065249]"
            >
              <RotateCcw className="h-4 w-4" /> Ulangi Tryout N4
            </button>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E6DFD8] bg-white p-4">
              <p className="text-xs font-bold text-[#192741]/65">
                Pengetahuan Bahasa (Huruf, Kosakata, dan Tata Bahasa) + Membaca
              </p>
              <p className="mt-1 text-xl font-black text-[#141413]">
                {scoreResult.gengoDokkaiScore} / {scoreResult.gengoDokkaiMax} pt
              </p>
              <p
                className={`text-xs font-semibold ${
                  scoreResult.gengoDokkaiPassed ? "text-[#08665B]" : "text-red-700"
                }`}
              >
                {scoreResult.gengoDokkaiPassed
                  ? `Lulus seksi (≥ ${JLPT_N4_PASS_GENGO_DOKKAI})`
                  : `Belum memenuhi batas minimum (≥ ${JLPT_N4_PASS_GENGO_DOKKAI})`}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E6DFD8] bg-white p-4">
              <p className="text-xs font-bold text-[#192741]/65">Menyimak (聴解)</p>
              <p className="mt-1 text-xl font-black text-[#141413]">
                {scoreResult.choukaiScore} / {scoreResult.choukaiMax} pt
              </p>
              <p
                className={`text-xs font-semibold ${
                  scoreResult.choukaiPassed ? "text-[#08665B]" : "text-red-700"
                }`}
              >
                {scoreResult.choukaiPassed
                  ? `Lulus seksi (≥ ${JLPT_N4_PASS_CHOUKAI})`
                  : `Belum memenuhi batas minimum (≥ ${JLPT_N4_PASS_CHOUKAI})`}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-bold text-[#141413]">
            Pembahasan ({reviewItems.length} soal)
          </h3>
          <div className="flex flex-wrap gap-1.5 text-xs font-bold">
            {(
              [
                { id: "wrong", label: "Yang Salah" },
                { id: "all", label: "Semua (60)" },
                { id: "moji_goi", label: "Huruf dan Kosakata" },
                { id: "bunpou_dokkai", label: "Tata Bahasa & Membaca" },
                { id: "choukai", label: "Menyimak" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setReviewFilter(tab.id)}
                className={`rounded-lg px-3 py-1.5 transition ${
                  reviewFilter === tab.id
                    ? "bg-[#08665B] text-white"
                    : "bg-[#F5F0E8] text-[#192741]/75"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {reviewItems.map(({ q, num }) => {
            const picked = answers[q.id];
            const isCorrect = picked === q.correctAnswer;
            return (
              <div key={q.id} className="rounded-2xl border border-[#E6DFD8] bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#A9583E]">
                    No. {num} · {q.mondaiLabel}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      isCorrect ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" /> Benar
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3.5 w-3.5" /> Salah
                      </>
                    )}
                  </span>
                </div>

                {q.audioScriptJa && (
                  <div className="mt-2 rounded-xl bg-[#08665B]/5 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-[#08665B]">Transkrip Audio:</span>
                      <button
                        type="button"
                        onClick={() => speakJa(q.audioScriptJa!)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#08665B] px-2.5 py-1 text-[11px] font-bold text-white"
                      >
                        <Volume2 className="h-3 w-3" /> Putar
                      </button>
                    </div>
                    <p className="mt-1.5 whitespace-pre-line text-xs text-[#141413]">
                      {q.audioScriptJa}
                    </p>
                  </div>
                )}

                <p className="mt-2 whitespace-pre-line text-sm font-bold text-[#141413]">
                  {q.promptJa}
                </p>
                <div className="mt-2 space-y-1 text-xs">
                  <p className={isCorrect ? "text-emerald-700" : "text-red-700"}>
                    Jawabanmu: <strong>{picked ?? "(Tidak dijawab)"}</strong>
                  </p>
                  {!isCorrect && (
                    <p className="text-emerald-700">
                      Jawaban benar: <strong>{q.correctAnswer}</strong>
                    </p>
                  )}
                </div>
                <p className="mt-3 rounded-xl bg-[#FAF9F5] p-3 text-xs leading-relaxed text-[#192741]/85">
                  <strong>Pembahasan:</strong> {q.explanationId}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return null;
}
