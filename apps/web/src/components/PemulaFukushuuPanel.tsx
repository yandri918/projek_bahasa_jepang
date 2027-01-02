"use client";

import { useLearning } from "@/components/LearningProvider";
import React, { useEffect, useState } from "react";
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  Volume2,
  XCircle,
} from "lucide-react";
import {
  PEMULA_FUKUSHUU_EXAMS,
  type FukushuuBook,
  type FukushuuExamId,
} from "@/data/pemulaFukushuuData";
import { PEMULA_FUKUSHUU_BOOK2_EXAMS } from "@/data/pemulaFukushuu2Data";
import { recordMistake } from "@/lib/mistakeNotebook";
import { mergeScoreMap } from "@/lib/progressCloudSync";

const BEST_SCORE_KEY = "ai_sensei_pemula_fukushuu_best_v1";

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const clean = text.replace(/[（(][^）)]*[）)]/g, "").replace(/[［\[\]］【】]/g, "");
  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = "ja-JP";
  utter.rate = 0.88;
  window.speechSynthesis.speak(utter);
}

export function PemulaFukushuuPanel({ initialBook = "I" }: { initialBook?: FukushuuBook }) {
  const learning = useLearning();
  const [selectedBook, setSelectedBook] = useState<FukushuuBook>(initialBook);
  const [selectedExamId, setSelectedExamId] = useState<FukushuuExamId>(initialBook === "I" ? "fuk-1-8" : "fuk2-26-33");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [bestScores, setBestScores] = useState<Record<string, number>>({});

  const visibleExams =
    selectedBook === "I" ? PEMULA_FUKUSHUU_EXAMS : PEMULA_FUKUSHUU_BOOK2_EXAMS;

  useEffect(() => {
    let localMap: Record<string, number> = {};
    try {
      const raw = learning.getItem(BEST_SCORE_KEY);
      if (raw) {
        localMap = JSON.parse(raw) as Record<string, number>;
        setBestScores(localMap);
      }
    } catch {
      // ignore
    }
    let cancelled = false;
    void learning.loadCloudProgress<Record<string, number>>(BEST_SCORE_KEY).then((cloud) => {
      if (cancelled || !cloud) return;
      const merged = mergeScoreMap(localMap, cloud);
      setBestScores(merged);
      try {
        learning.setItem(BEST_SCORE_KEY, JSON.stringify(merged));
      } catch {
        // ignore
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const exam =
    visibleExams.find((e) => e.id === selectedExamId) ?? visibleExams[0];

  const handleSelectBook = (book: FukushuuBook) => {
    setSelectedBook(book);
    const list = book === "I" ? PEMULA_FUKUSHUU_EXAMS : PEMULA_FUKUSHUU_BOOK2_EXAMS;
    setSelectedExamId(list[0].id);
    setAnswers({});
    setSubmitted(false);
  };

  const handleSelectExam = (id: FukushuuExamId) => {
    setSelectedExamId(id);
    setAnswers({});
    setSubmitted(false);
  };

  const answeredCount = exam.questions.filter((q) => answers[q.id] !== undefined).length;

  const correctCount = submitted
    ? exam.questions.filter((q) => answers[q.id] === q.answerIndex).length
    : 0;
  const totalScore = Math.round((correctCount / exam.questions.length) * 100);

  const handleSubmitExam = () => {
    if (submitted) return;
    setSubmitted(true);

    let right = 0;
    for (const q of exam.questions) {
      const picked = answers[q.id];
      if (picked === q.answerIndex) {
        right += 1;
      } else {
        recordMistake(learning, {
          id: `pemula-fuk-${q.id}`,
          source: "belajar",
          jlptLevel: exam.book === "II" ? 4 : 5,
          categoryLabel: `${exam.title} · ${q.category}`,
          promptJa: `${q.promptJa}\n${q.promptId}`,
          options: q.options,
          correctAnswer: q.options[q.answerIndex] ?? "",
          lastWrongAnswer: picked !== undefined ? (q.options[picked] ?? "") : "(Belum dijawab)",
          explanationId: q.explanationId,
        });
      }
    }

    const score = Math.round((right / exam.questions.length) * 100);
    setBestScores((prev) => {
      const nextBest = Math.max(prev[exam.id] ?? 0, score);
      const next = { ...prev, [exam.id]: nextBest };
      try {
        learning.setItem(BEST_SCORE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      void learning.saveCloudProgress(BEST_SCORE_KEY, next);
      return next;
    });
    learning.addXp(40);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="space-y-5">
      {/* Book I (Bab 1-25) vs Book II (Bab 26-50) Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E6DFD8] bg-white p-2 shadow-xs">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => handleSelectBook("I")}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              selectedBook === "I"
                ? "bg-[#08665B] text-white shadow-xs"
                : "bg-[#FAF9F5] text-[#192741]/75 hover:text-[#141413]"
            }`}
          >
            Minna I · Dasar N5 (Bab 1–25 · 4 Paket)
          </button>
          <button
            type="button"
            onClick={() => handleSelectBook("II")}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              selectedBook === "II"
                ? "bg-[#CC785C] text-white shadow-xs"
                : "bg-[#FAF9F5] text-[#192741]/75 hover:text-[#141413]"
            }`}
          >
            Minna II · Lanjutan N4 (Bab 26–50 · 4 Paket)
          </button>
        </div>
        <span className="px-2 text-xs font-semibold text-[#6C6A64]">
          Total 8 Paket · 160 Soal Evaluasi
        </span>
      </div>

      {/* 4 Exam Cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {visibleExams.map((ex) => {
          const active = ex.id === exam.id;
          const best = bestScores[ex.id];
          const passed = best !== undefined && best >= ex.passingScore;
          return (
            <button
              key={ex.id}
              type="button"
              onClick={() => handleSelectExam(ex.id)}
              className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                active
                  ? "border-[#CC785C] bg-[#FAF9F5] ring-2 ring-[#CC785C]/25"
                  : "border-[#E6DFD8] bg-white hover:bg-[#F5F0E8]/60"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[#A9583E]">{ex.rangeLabel}</span>
                  {best !== undefined && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        passed
                          ? "bg-[#08665B]/12 text-[#08665B]"
                          : "bg-[#E77960]/15 text-[#b8462c]"
                      }`}
                    >
                      Terbaik: {best}/100
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm font-bold text-[#141413]">{ex.title}</p>
                <p className="text-[11px] text-[#6C6A64]">{ex.jpTitle}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Exam Header & Score Banner */}
      <div className="rounded-3xl border border-[#E6DFD8] bg-[#FAF9F5] p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#141413]">
              <ClipboardCheck className="h-5 w-5 text-[#CC785C]" />
              {exam.title} — {exam.jpTitle}
            </h2>
            <p className="mt-1 text-xs text-[#3D3D3A]">{exam.descriptionId}</p>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold">
            <span className="rounded-xl border border-[#E6DFD8] bg-white px-3 py-2 text-[#141413]">
              Terjawab: {answeredCount}/{exam.questions.length}
            </span>
            {submitted && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#141413] px-3.5 py-2 text-white hover:bg-[#252523]"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Ulangi
              </button>
            )}
          </div>
        </div>

        {submitted && (
          <div
            className={`mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${
              totalScore >= exam.passingScore
                ? "border-[#08665B]/30 bg-[#08665B]/10 text-[#08665B]"
                : "border-[#CC785C]/40 bg-[#CC785C]/10 text-[#A9583E]"
            }`}
          >
            <div className="flex items-center gap-3">
              <Award className="h-8 w-8 shrink-0" />
              <div>
                <p className="text-base font-extrabold">
                  Skor Akhir: {totalScore} / 100 Poin ({correctCount}/{exam.questions.length} Benar)
                </p>
                <p className="text-xs text-[#3D3D3A]">
                  {totalScore >= exam.passingScore
                    ? "Lulus evaluasi! (+40 XP) Kamu siap melanjutkan ke tahap berikutnya."
                    : `Target kelulusan ${exam.passingScore} poin. Soal yang salah sudah dicatat otomatis ke Catatan Kesalahan.`}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Questions List */}
      <div className="space-y-3">
        {exam.questions.map((q, idx) => {
          const picked = answers[q.id];
          const isCorrect = submitted && picked === q.answerIndex;

          return (
            <div
              key={q.id}
              className="rounded-2xl border border-[#E6DFD8] bg-white p-5 shadow-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <span className="inline-block rounded-full bg-[#F5F0E8] px-2.5 py-0.5 text-[11px] font-bold text-[#A9583E]">
                    Soal {idx + 1} · {q.category} (5 Poin)
                  </span>
                  <p className="whitespace-pre-line pt-1 text-base font-bold text-[#141413]">
                    {q.promptJa}
                  </p>
                  <p className="text-xs font-medium text-[#6C6A64]">{q.promptId}</p>
                </div>
                <button
                  type="button"
                  onClick={() => speakJa(q.promptJa)}
                  className="shrink-0 rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] p-2 text-[#3D3D3A] hover:bg-[#F5F0E8]"
                  title="Dengarkan kalimat"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, optIdx) => {
                  const isPicked = picked === optIdx;
                  const isRight = optIdx === q.answerIndex;
                  let cls =
                    "border-[#E6DFD8] bg-[#FAF9F5] text-[#141413] hover:border-[#CC785C]/60";
                  if (submitted && isRight) {
                    cls = "border-[#08665B] bg-[#08665B]/12 text-[#08665B] font-bold";
                  } else if (submitted && isPicked && !isRight) {
                    cls = "border-red-400 bg-red-50 text-red-700";
                  } else if (isPicked) {
                    cls = "border-[#CC785C] bg-[#CC785C] text-white font-bold";
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div
                  className={`mt-3 flex items-start gap-2 rounded-xl p-3 text-xs ${
                    isCorrect
                      ? "bg-[#08665B]/8 text-[#08665B]"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <div>
                    <span className="font-bold">
                      {isCorrect ? "Benar (+5 poin) · " : `Kunci: ${q.options[q.answerIndex]} · `}
                    </span>
                    <span className="text-[#3D3D3A]">{q.explanationId}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Submit Bar */}
      {!submitted && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-4">
          <p className="text-xs text-[#3D3D3A]">
            {answeredCount < exam.questions.length
              ? `Masih ada ${exam.questions.length - answeredCount} soal belum dijawab. Kamu tetap bisa mengumpulkan kapan saja.`
              : "Semua 20 soal sudah dijawab! Siap diperiksa."}
          </p>
          <button
            type="button"
            onClick={handleSubmitExam}
            className="rounded-xl bg-[#CC785C] px-6 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#A9583E]"
          >
            Kumpulkan &amp; Lihat Skor (100 Poin)
          </button>
        </div>
      )}
    </div>
  );
}
