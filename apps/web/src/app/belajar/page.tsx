"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, HelpCircle, RotateCcw, Sparkles, XCircle } from "lucide-react";
import { UNIT_04_EXERCISES } from "@/data/unit04Exercises";
import { addUserXpCloud } from "@/lib/accountSync";

export default function BelajarUnit04Page() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [showFurigana, setShowFurigana] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const exercise = UNIT_04_EXERCISES[index];
  const isCorrect = submitted && selected === exercise.correctAnswer;

  const handleSubmit = () => {
    if (!selected || submitted) return;
    setSubmitted(true);
    if (selected === exercise.correctAnswer) {
      setCorrectCount((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 >= UNIT_04_EXERCISES.length) {
      setFinished(true);
      try {
        const xpEarned = correctCount * 15;
        window.localStorage.setItem(
          "ai_sensei_u04_last",
          JSON.stringify({
            correct: correctCount,
            total: UNIT_04_EXERCISES.length,
            xp: xpEarned,
            at: new Date().toISOString(),
          })
        );
        void addUserXpCloud(xpEarned);
      } catch {
        // ignore storage errors
      }
      return;
    }
    setIndex((prev) => prev + 1);
    setSelected(null);
    setSubmitted(false);
    setShowHint(false);
  };

  const handleRestart = () => {
    setIndex(0);
    setSelected(null);
    setSubmitted(false);
    setShowHint(false);
    setCorrectCount(0);
    setFinished(false);
  };

  if (finished) {
    const pct = Math.round((correctCount / UNIT_04_EXERCISES.length) * 100);
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-[#192741]/12 bg-white p-7 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#08665B]/12 text-[#08665B]">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h1 className="mt-4 text-2xl font-bold text-[#192741]">Sesi Unit 04 Selesai!</h1>
        <p className="mt-2 text-sm text-[#192741]/75">
          Kamu menjawab benar <strong>{correctCount}</strong> dari{" "}
          <strong>{UNIT_04_EXERCISES.length}</strong> soal ({pct}%) dan memperoleh{" "}
          <strong className="text-[#08665B]">+{correctCount * 15} XP</strong>.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/15 px-4 py-2.5 text-sm font-semibold text-[#192741] hover:bg-[#FAF8F3]"
          >
            <RotateCcw className="h-4 w-4" /> Ulangi Sesi
          </button>
          <Link
            href="/kanji"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#065249]"
          >
            Lanjut Latih Kanji Canvas <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      {/* Header & Progress */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wide text-[#08665B]">
            Unit 04 · Partikel に vs で
          </span>
          <h1 className="text-xl font-bold text-[#192741]">
            Soal {index + 1} dari {UNIT_04_EXERCISES.length}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setShowFurigana((prev) => !prev)}
          className="rounded-lg border border-[#192741]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#192741]"
        >
          Furigana: {showFurigana ? "Aktif" : "Mati"}
        </button>
      </div>

      {/* Progress Bar */}
      <div className="h-2 w-full overflow-hidden rounded-full bg-[#192741]/10">
        <div
          className="h-full rounded-full bg-[#08665B] transition-all"
          style={{ width: `${((index + 1) / UNIT_04_EXERCISES.length) * 100}%` }}
        />
      </div>

      {/* Single Question Card */}
      <div className="rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm">
        {exercise.isTransfer && (
          <span className="mb-3 inline-block rounded-full bg-[#E77960]/15 px-3 py-1 text-xs font-semibold text-[#c9563c]">
            Soal Transfer (Konteks Baru)
          </span>
        )}
        <div className="text-2xl font-bold tracking-wide text-[#192741] sm:text-3xl">
          {exercise.promptJa}
        </div>
        {showFurigana && (
          <div className="mt-1.5 text-sm text-[#192741]/60">{exercise.promptFurigana}</div>
        )}
        <div className="mt-3 text-sm font-medium text-[#08665B]">{exercise.promptId}</div>

        {/* Options */}
        <div className="mt-6 grid grid-cols-3 gap-3">
          {exercise.options.map((opt) => {
            const isPicked = selected === opt;
            let style =
              "border-[#192741]/15 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/50";
            if (submitted && opt === exercise.correctAnswer) {
              style = "border-[#08665B] bg-[#08665B]/12 text-[#08665B]";
            } else if (submitted && isPicked && opt !== exercise.correctAnswer) {
              style = "border-[#E77960] bg-[#E77960]/12 text-[#b8462c]";
            } else if (isPicked) {
              style = "border-[#08665B] bg-[#08665B] text-white";
            }

            return (
              <button
                key={opt}
                type="button"
                disabled={submitted}
                onClick={() => setSelected(opt)}
                className={`rounded-2xl border-2 py-4 text-xl font-bold transition ${style}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {/* Hint */}
        {!submitted && (
          <div className="mt-4 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setShowHint((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#192741]/65 hover:text-[#192741]"
            >
              <HelpCircle className="h-4 w-4" />
              {showHint ? "Sembunyikan Petunjuk" : "Lihat Petunjuk"}
            </button>
            <button
              type="button"
              disabled={!selected}
              onClick={handleSubmit}
              className="rounded-xl bg-[#08665B] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#065249] disabled:opacity-40"
            >
              Periksa Jawaban
            </button>
          </div>
        )}

        {showHint && !submitted && (
          <div className="mt-3 rounded-xl bg-[#FAF8F3] p-3 text-xs leading-relaxed text-[#192741]/80">
            {exercise.hintId}
          </div>
        )}

        {/* Feedback after submit */}
        {submitted && (
          <div
            className={`mt-5 rounded-2xl border p-4 ${
              isCorrect
                ? "border-[#08665B]/30 bg-[#08665B]/8"
                : "border-[#E77960]/35 bg-[#E77960]/10"
            }`}
          >
            <div className="flex items-center gap-2 font-bold">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-5 w-5 text-[#08665B]" />
                  <span className="text-[#08665B]">Benar! (+15 XP)</span>
                </>
              ) : (
                <>
                  <XCircle className="h-5 w-5 text-[#c9563c]" />
                  <span className="text-[#c9563c]">
                    Belum tepat. Kunci: {exercise.correctAnswer}
                  </span>
                </>
              )}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#192741]">
              {exercise.explanationId}
            </p>
            <div className="mt-2.5 rounded-xl bg-white/80 p-3 text-xs text-[#192741]/85">
              <strong>Pembanding:</strong> {exercise.comparisonJa}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <Link
                href="/sensei"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#c9563c] hover:underline"
              >
                <Sparkles className="h-3.5 w-3.5" /> Tanya AI Sensei lebih lanjut
              </Link>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#065249]"
              >
                {index + 1 >= UNIT_04_EXERCISES.length ? "Selesaikan Sesi" : "Soal Berikutnya"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
