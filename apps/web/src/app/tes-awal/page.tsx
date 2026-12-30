"use client";

import { useLearning } from "@/components/LearningProvider";
import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ClipboardCheck, RotateCcw } from "lucide-react";
import {
  evaluatePlacement,
  PLACEMENT_QUESTIONS,
  type GroupRecommendation,
} from "@/data/placementTest";

const GROUP_LABEL: Record<string, string> = {
  kana: "Kelompok 1 · Kana",
  kosakata: "Kelompok 2 · Kosakata",
  pola_kalimat: "Kelompok 3 · Pola Kalimat",
};

export default function TesAwalPage() {
  const learning = useLearning();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<GroupRecommendation[] | null>(null);

  const q = PLACEMENT_QUESTIONS[index];
  const currentChoice = answers[q.id] ?? null;

  const handleSelect = (choice: string) => {
    setAnswers((prev) => ({ ...prev, [q.id]: choice }));
  };

  const handleNext = () => {
    if (index + 1 >= PLACEMENT_QUESTIONS.length) {
      const evaluated = evaluatePlacement(answers);
      setResults(evaluated);
      try {
        learning.setItem(
          "ai_sensei_placement_result",
          JSON.stringify({ evaluated, at: new Date().toISOString() })
        );
      } catch {
        // ignore
      }
      return;
    }
    setIndex((prev) => prev + 1);
  };

  const handleRetake = () => {
    setIndex(0);
    setAnswers({});
    setResults(null);
  };

  if (results) {
    const totalCorrect = results.reduce((acc, r) => acc + r.correct, 0);
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#08665B]/12 text-[#08665B]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#192741]">Hasil Penempatan Sementara</h1>
              <p className="text-sm text-[#192741]/70">
                Total benar: <strong>{totalCorrect} / 12 soal</strong> (berlaku untuk modul pilot).
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {results.map((r) => (
              <div
                key={r.group}
                className="rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="font-bold text-[#192741]">{r.label}</div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      r.tier === "lanjut"
                        ? "bg-[#08665B]/15 text-[#08665B]"
                        : r.tier === "terbimbing"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-[#E77960]/15 text-[#b8462c]"
                    }`}
                  >
                    {r.correct}/{r.total} benar
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#192741]/80">
                  {r.recommendation}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleRetake}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/15 px-4 py-2.5 text-xs font-bold text-[#192741] hover:bg-[#FAF8F3]"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Uji Ulang
            </button>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/belajar"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#065249]"
              >
                Mulai Unit 04 <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/kanji"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#08665B] px-4 py-2.5 text-sm font-bold text-[#08665B] hover:bg-[#08665B]/10"
              >
                Buka Latihan Menulis Kanji
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#08665B]">
            <ClipboardCheck className="h-4 w-4" /> {GROUP_LABEL[q.group]}
          </div>
          <h1 className="mt-0.5 text-xl font-bold text-[#192741]">
            Tes Awal · Soal {index + 1} dari {PLACEMENT_QUESTIONS.length}
          </h1>
        </div>
        <Link
          href="/belajar"
          className="text-xs font-semibold text-[#192741]/60 hover:text-[#08665B] hover:underline"
        >
          Lewati tes, mulai dari nol →
        </Link>
      </div>

      {/* Progress bar */}
      <div className="h-2 w-full overflow-hidden rounded-full bg-[#192741]/10">
        <div
          className="h-full rounded-full bg-[#08665B] transition-all"
          style={{ width: `${((index + 1) / PLACEMENT_QUESTIONS.length) * 100}%` }}
        />
      </div>

      <div className="rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm">
        <div className="text-3xl font-bold text-[#192741]">{q.promptJa}</div>
        <p className="mt-2 text-sm text-[#192741]/75">{q.promptId}</p>

        <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
          {q.options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => handleSelect(opt)}
              className={`rounded-2xl border-2 px-4 py-3.5 text-left text-sm font-bold transition ${
                currentChoice === opt
                  ? "border-[#08665B] bg-[#08665B] text-white"
                  : "border-[#192741]/12 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/45"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* PRD requirement: "Belum tahu" option */}
        <button
          type="button"
          onClick={() => handleSelect("__BELUM_TAHU__")}
          className={`mt-3 w-full rounded-xl border px-4 py-2.5 text-xs font-semibold transition ${
            currentChoice === "__BELUM_TAHU__"
              ? "border-[#E77960] bg-[#E77960]/15 text-[#b8462c]"
              : "border-[#192741]/12 bg-white text-[#192741]/65 hover:bg-[#FAF8F3]"
          }`}
        >
          Belum tahu (lewati soal ini dengan jujur)
        </button>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            disabled={!currentChoice}
            onClick={handleNext}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#065249] disabled:opacity-40"
          >
            {index + 1 >= PLACEMENT_QUESTIONS.length ? "Lihat Rekomendasi" : "Lanjut"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
