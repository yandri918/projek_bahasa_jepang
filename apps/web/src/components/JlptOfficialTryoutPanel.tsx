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
  formatOfficialTimer,
  scoreOfficialTryout,
  type OfficialTryoutConfig,
  type OfficialTryoutSectionId,
} from "@/lib/jlptOfficialScoring";
import { recordMistake } from "@/lib/mistakeNotebook";
import { mergeNumericBestScore } from "@/lib/progressCloudSync";

type Phase = "intro" | "active" | "result";

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = 0.88;
  window.speechSynthesis.speak(utter);
}

export function JlptOfficialTryoutPanel({ config }: { config: OfficialTryoutConfig }) {
  const learning = useLearning();
  const [phase, setPhase] = useState<Phase>("intro");
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(config.durationMinutes * 60);
  const [bestScore, setBestScore] = useState<number | null>(null);
  const [confirmSubmit, setConfirmSubmit] = useState<boolean>(false);
  const [reviewFilter, setReviewFilter] = useState<"wrong" | "all" | OfficialTryoutSectionId>("wrong");

  const submittedRef = useRef<boolean>(false);
  const answersRef = useRef<Record<string, string>>({});
  answersRef.current = answers;

  useEffect(() => {
    setPhase("intro");
    setCurrentIndex(0);
    setAnswers({});
    setFlagged({});
    setSecondsLeft(config.durationMinutes * 60);
    setConfirmSubmit(false);

    let localVal: number | null = null;
    try {
      const raw = learning.getItem(config.storageKey);
      if (raw) {
        const parsed = Number(raw);
        if (Number.isFinite(parsed) && parsed > 0) {
          localVal = parsed;
          setBestScore(parsed);
        } else {
          setBestScore(null);
        }
      } else {
        setBestScore(null);
      }
    } catch {
      setBestScore(null);
    }

    let cancelled = false;
    void learning.loadCloudProgress<{ bestScore: number }>(config.storageKey).then((cloud) => {
      if (cancelled || !cloud || typeof cloud.bestScore !== "number") return;
      const merged = mergeNumericBestScore(localVal, cloud.bestScore);
      if (merged !== null) {
        setBestScore(merged);
        try {
          learning.setItem(config.storageKey, String(merged));
        } catch {
          // ignore
        }
      }
    });
    return () => {
      cancelled = true;
    };
  }, [config.storageKey, config.durationMinutes]);

  const finalizeExam = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setConfirmSubmit(false);
    setPhase("result");

    const curAns = answersRef.current;
    const result = scoreOfficialTryout(config, curAns);

    for (const q of config.questions) {
      const picked = curAns[q.id];
      if (picked !== q.correctAnswer) {
        recordMistake(learning, {
          id: `jlpt-n${config.level}-tryout-${q.id}`,
          source: "simulasi",
          jlptLevel: config.level,
          categoryLabel: `Tryout JLPT N${config.level} · ${q.mondaiLabel}`,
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
        learning.setItem(config.storageKey, String(next));
      } catch {
        // ignore
      }
      void learning.saveCloudProgress(config.storageKey, { bestScore: next });
      return next;
    });

    learning.addXp(result.passed ? 80 : 50);
  }, [config]);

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
    setSecondsLeft(config.durationMinutes * 60);
    setConfirmSubmit(false);
    setReviewFilter("wrong");
    setPhase("active");
  };

  const currentQuestion = config.questions[currentIndex];
  const answeredCount = useMemo(
    () => config.questions.filter((q) => Boolean(answers[q.id])).length,
    [config.questions, answers]
  );
  const flaggedCount = useMemo(
    () => config.questions.filter((q) => Boolean(flagged[q.id])).length,
    [config.questions, flagged]
  );

  const scoreResult = useMemo(
    () => (phase === "result" ? scoreOfficialTryout(config, answers) : null),
    [phase, config, answers]
  );

  const reviewItems = useMemo(() => {
    if (phase !== "result") return [];
    return config.questions.map((q, idx) => ({ q, num: idx + 1 })).filter(({ q }) => {
      if (reviewFilter === "all") return true;
      if (reviewFilter === "wrong") return answers[q.id] !== q.correctAnswer;
      return q.session === reviewFilter;
    });
  }, [phase, config.questions, answers, reviewFilter]);

  // ── INTRO ─────────────────────────────────────────────────────────────────────
  if (phase === "intro") {
    return (
      <div className="rounded-3xl border border-[#E6DFD8] bg-[#FAF9F5] p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CC785C]/15 px-3 py-1 text-xs font-bold text-[#A9583E]">
              <ShieldCheck className="h-3.5 w-3.5" /> Format Resmi JLPT N{config.level} · 100% Soal Orisinal
            </span>
            <h2 className="mt-3 text-2xl font-bold text-[#141413]">{config.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#192741]/75">{config.subtitle}</p>
          </div>

          {bestScore !== null && (
            <div className="rounded-2xl border border-[#08665B]/20 bg-white px-5 py-3.5 text-center shadow-xs">
              <p className="text-[11px] font-bold tracking-wide text-[#192741]/55 uppercase">
                Skor Terbaikmu
              </p>
              <p className="mt-0.5 text-2xl font-black text-[#08665B]">
                {bestScore} <span className="text-sm font-semibold text-[#192741]/45">/ 180</span>
              </p>
              <p className="text-[11px] font-semibold text-[#08665B]">
                {bestScore >= config.passTotal
                  ? `Lulus Standar N${config.level}!`
                  : `Target ≥ ${config.passTotal}`}
              </p>
            </div>
          )}
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {config.sessions.map((s) => (
            <div key={s.id} className="rounded-2xl border border-[#E6DFD8] bg-white p-4">
              <p className="text-xs font-bold text-[#A9583E]">{s.jpTitle}</p>
              <p className="mt-0.5 text-sm font-bold text-[#141413]">{s.title}</p>
              <p className="mt-2 text-xs text-[#192741]/70">
                <strong>{s.count} soal</strong> · No. {s.startIndex + 1}–{s.startIndex + s.count}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#08665B]/15 bg-[#08665B]/5 p-4 text-xs text-[#192741]/80">
          <div className="space-y-1">
            <p>
              <strong>Syarat Lulus Resmi JLPT N{config.level}:</strong> Skor total{" "}
              <strong>≥ {config.passTotal}/180</strong>{" "}
              {config.scoringMode === "two_bucket_120_60"
                ? "+ Pengetahuan Bahasa dan Membaca ≥ 38/120 & Menyimak ≥ 19/60."
                : "+ ketiga seksi (言語知識, 読解, 聴解) masing-masing ≥ 19/60."}
            </p>
            <p>
              <strong>Waktu Acuan:</strong> {config.durationMinutes} menit · Skor tersinkron ke Cloud (saat login).
            </p>
          </div>
          <button
            type="button"
            onClick={handleStart}
            className="inline-flex items-center gap-2 rounded-xl bg-[#08665B] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#065249]"
          >
            <Play className="h-4 w-4" /> Mulai Tryout JLPT N{config.level}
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
              Soal {currentIndex + 1} / {config.questions.length}
            </span>
            <span className="rounded-lg bg-[#F5F0E8] px-2.5 py-1 text-xs font-bold text-[#A9583E]">
              {currentQuestion.mondaiLabel}
            </span>
            <span className="text-xs text-[#192741]/65">
              Terjawab: <strong>{answeredCount}/{config.questions.length}</strong>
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
              {formatOfficialTimer(secondsLeft)}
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

        <div className="grid grid-cols-3 gap-2">
          {config.sessions.map((s) => {
            const done = config.questions
              .slice(s.startIndex, s.startIndex + s.count)
              .filter((q) => Boolean(answers[q.id])).length;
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
            <p className="text-sm font-bold text-[#141413]">
              Kumpulkan Tryout JLPT N{config.level} sekarang?
            </p>
            <p className="mt-1 text-xs text-[#192741]/75">
              Terjawab <strong>{answeredCount} / {config.questions.length} soal</strong> · Sisa waktu:{" "}
              <strong>{formatOfficialTimer(secondsLeft)}</strong>.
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
                      Audio Menyimak JLPT N{config.level} (ja-JP TTS)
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
                <p className="mb-2 text-xs font-bold text-[#141413]">{config.infoTableTitle}</p>
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E6DFD8] text-[#A9583E]">
                      {config.infoTableHeaders.map((h) => (
                        <th key={h} className="py-1.5 pr-2">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {config.infoTableRows.map((row) => (
                      <tr key={row.col1} className="border-b border-[#E6DFD8]/70 last:border-0">
                        <td className="py-2 pr-2 font-bold text-[#141413]">{row.col1}</td>
                        <td className="py-2 pr-2 text-[#192741]/80">{row.col2}</td>
                        <td className="py-2 pr-2 font-semibold text-[#08665B]">{row.col3}</td>
                        <td className="py-2 pr-2 text-[#192741]/80">{row.col4}</td>
                        <td className="py-2 text-[#192741]/75">{row.col5}</td>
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
              {currentIndex < config.questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((i) => Math.min(config.questions.length - 1, i + 1))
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
              Lembar Jawab Digital (1–{config.questions.length})
            </h3>
            <div className="mt-3 grid grid-cols-6 gap-1.5">
              {config.questions.map((q, idx) => {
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
                  ? `LULUS STANDAR JLPT N${config.level} (≥ ${scoreResult.passTotal} & Semua Seksi Lulus)`
                  : `BELUM LULUS — PERIKSA TOTAL (≥ ${scoreResult.passTotal}) & BATAS SEKSI`}
              </span>
              <h2 className="mt-3 text-3xl font-black text-[#141413]">
                {scoreResult.totalScore}{" "}
                <span className="text-base font-bold text-[#192741]/55">/ 180 Poin</span>
              </h2>
              <p className="mt-1 text-xs text-[#192741]/75">
                Benar <strong>{scoreResult.totalCorrect} / {scoreResult.totalQuestions} soal</strong> ·
                Tersimpan otomatis ke Catatan Kesalahan &amp; Cloud.
              </p>
            </div>
            <button
              type="button"
              onClick={handleStart}
              className="inline-flex items-center gap-2 rounded-xl bg-[#08665B] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#065249]"
            >
              <RotateCcw className="h-4 w-4" /> Ulangi Tryout N{config.level}
            </button>
          </div>

          <div
            className={`mt-5 grid gap-3 ${
              scoreResult.buckets.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"
            }`}
          >
            {scoreResult.buckets.map((b) => (
              <div key={b.id} className="rounded-2xl border border-[#E6DFD8] bg-white p-4">
                <p className="text-xs font-bold text-[#192741]/65">{b.label}</p>
                <p className="mt-1 text-xl font-black text-[#141413]">
                  {b.score} / {b.maxScore} pt
                </p>
                <p className={`text-xs font-semibold ${b.passed ? "text-[#08665B]" : "text-red-700"}`}>
                  Benar {b.correct}/{b.total} ·{" "}
                  {b.passed ? `Lulus (≥ ${b.minPass})` : `Belum lolos (min ${b.minPass})`}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-bold text-[#141413]">
            Pembahasan ({reviewItems.length} soal)
          </h3>
          <div className="flex flex-wrap gap-1.5 text-xs font-bold">
            <button
              type="button"
              onClick={() => setReviewFilter("wrong")}
              className={`rounded-lg px-3 py-1.5 transition ${
                reviewFilter === "wrong" ? "bg-[#08665B] text-white" : "bg-[#F5F0E8] text-[#192741]/75"
              }`}
            >
              Yang Salah
            </button>
            <button
              type="button"
              onClick={() => setReviewFilter("all")}
              className={`rounded-lg px-3 py-1.5 transition ${
                reviewFilter === "all" ? "bg-[#08665B] text-white" : "bg-[#F5F0E8] text-[#192741]/75"
              }`}
            >
              Semua ({config.questions.length})
            </button>
            {config.sessions.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setReviewFilter(s.id)}
                className={`rounded-lg px-3 py-1.5 transition ${
                  reviewFilter === s.id ? "bg-[#08665B] text-white" : "bg-[#F5F0E8] text-[#192741]/75"
                }`}
              >
                {s.shortTitle}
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
