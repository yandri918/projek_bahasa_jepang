"use client";
import { rewardOnce, useChallengeProgress } from "./useChallengeProgress";

import React, { useEffect, useMemo, useState } from "react";
import { BookOpenCheck, CheckCircle2, Compass, Eye, Search, Volume2, XCircle } from "lucide-react";
import { useLearning } from "@/components/LearningProvider";
import yomuLessons from "@/data/nihongoChallengeYomuN4.json";

const DONE_KEY = "ai_sensei_nc_yomu_done_v1";

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = 0.88;
  window.speechSynthesis.speak(utter);
}

export function NihongoChallengeYomuView() {
  const learning = useLearning();
  const [query, setQuery] = useState("");
  const [selectedNo, setSelectedNo] = useState(1);
  const [done, setDone] = useState<number[]>([]);
  const [showTranslation, setShowTranslation] = useState(false);
  const { answers, answer, retry } = useChallengeProgress("yomu");

  useEffect(() => {
    try {
      const raw = learning.getItem(DONE_KEY);
      const saved = JSON.parse(raw ?? "[]");
      if (Array.isArray(saved)) setDone([...new Set(saved.filter(id => typeof id === "number"))]);
    } catch {
      // ignore
    }
  }, [learning]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return yomuLessons;
    return yomuLessons.filter(
      (l) =>
        String(l.lessonNumber).includes(q) ||
        l.titleJa.toLowerCase().includes(q) ||
        l.titleId.toLowerCase().includes(q)
    );
  }, [query]);

  const active =
    filtered.find((l) => l.lessonNumber === selectedNo) ?? filtered[0] ?? yomuLessons[0];

  const questionId = (index: number) => `yomu-${active.lessonNumber}-${index}`;
  const wrong = active.questions.flatMap((q, i) => {
    const id = questionId(i);
    return answers[id] && answers[id] !== q.correctAnswer ? [id] : [];
  });

  const toggleDone = (num: number) => {
    const exists = done.includes(num);
    const next = exists ? done.filter((n) => n !== num) : [...done, num];
    learning.setItem(DONE_KEY, JSON.stringify(next));
    rewardOnce(learning, DONE_KEY + ":" + num, exists ? 0 : 15);
    setDone(next);
  };

  const isDone = done.includes(active.lessonNumber);

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#08665B]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#08665B]">
              <BookOpenCheck className="h-3.5 w-3.5" /> Nihongo Challenge Yomu N4 (Part 2 · 15 Bab Bacaan)
            </span>
            <h3 className="mt-1 text-base font-extrabold text-[#192741]">
              Latihan Membaca (Dokkai) dengan Strategi, Kosakata &amp; Pembahasan Kunci
            </h3>
          </div>
          <span className="rounded-full bg-[#FAF8F3] px-3 py-1 text-xs font-bold text-[#192741]">
            Selesai: {done.length} / {yomuLessons.length} Bacaan
          </span>
        </div>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#192741]/40" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari judul bacaan (misal バレンタイン, 温泉, 健康診断)..."
            className="w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] py-2 pl-9 pr-3 text-sm text-[#192741] focus:border-[#08665B] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[270px_1fr]">
        <aside className="max-h-[70vh] space-y-1.5 overflow-y-auto rounded-2xl border border-[#192741]/10 bg-white p-3 shadow-sm">
          {filtered.map((lesson) => {
            const isSelected = lesson.lessonNumber === active.lessonNumber;
            const completed = done.includes(lesson.lessonNumber);
            return (
              <button
                key={lesson.lessonNumber}
                type="button"
                onClick={() => {
                  setSelectedNo(lesson.lessonNumber);
                  setShowTranslation(false);
                }}
                className={`flex w-full items-start justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition ${
                  isSelected
                    ? "border-[#08665B] bg-[#08665B] text-white"
                    : "border-transparent bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/30"
                }`}
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-bold opacity-75">
                    第{lesson.lessonNumber}回 · {lesson.questions.length} soal
                  </div>
                  <div className="truncate text-sm font-bold" lang="ja">
                    {lesson.titleJa}
                  </div>
                  <div className={`truncate text-xs ${isSelected ? "text-white/80" : "text-[#192741]/65"}`}>
                    {lesson.titleId}
                  </div>
                </div>
                {completed && (
                  <CheckCircle2 className={`h-4 w-4 shrink-0 ${isSelected ? "text-white" : "text-emerald-600"}`} />
                )}
              </button>
            );
          })}
        </aside>

        {filtered.length === 0 ? (
          <p role="status" className="p-4">Bab tidak ditemukan. Coba kata kunci lain.</p>
        ) : (
        <div className="space-y-5">
          {/* Strategi & Teks Bacaan */}
          <div className="rounded-2xl border border-[#192741]/10 bg-white p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#08665B]">
                  第{active.lessonNumber}回 · Bacaan Dokkai
                </span>
                <h4 className="mt-0.5 text-xl font-extrabold text-[#192741]" lang="ja">
                  {active.titleJa}
                </h4>
                <p className="text-sm font-medium text-[#192741]/70">{active.titleId}</p>
              </div>
              <button
                type="button"
                onClick={() => toggleDone(active.lessonNumber)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  isDone
                    ? "bg-emerald-600 text-white"
                    : "border border-[#08665B]/30 bg-[#08665B]/10 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {isDone ? "Bacaan Selesai" : "Tandai Selesai (+15 XP)"}
              </button>
            </div>

            <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-950">
              <Compass className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <div>
                <span className="font-bold">Strategi Membaca (読むときに大切なこと): </span>
                {active.readingStrategyId}
              </div>
            </div>

            <div className="rounded-xl border border-[#192741]/10 bg-[#FAF8F3] p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#192741]/60">
                  Teks Bacaan (日本語)
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => speakJa(active.passageJa)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1 text-xs font-semibold text-[#08665B] hover:bg-[#08665B] hover:text-white"
                  >
                    <Volume2 className="h-3.5 w-3.5" /> Dengar
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowTranslation((v) => !v)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1 text-xs font-semibold text-[#192741] hover:border-[#08665B]"
                  >
                    <Eye className="h-3.5 w-3.5" /> {showTranslation ? "Sembunyikan Arti" : "Lihat Terjemahan"}
                  </button>
                </div>
              </div>
              <p className="whitespace-pre-line text-base leading-loose text-[#192741]" lang="ja">
                {active.passageJa}
              </p>
              {showTranslation && (
                <div className="border-t border-[#192741]/10 pt-3">
                  <p className="whitespace-pre-line text-sm leading-relaxed text-[#192741]/80">
                    {active.passageId}
                  </p>
                </div>
              )}
            </div>

            {/* Kosakata Kunci */}
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#192741]/55">
                Kosakata Kunci ({active.vocabulary.length})
              </p>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {active.vocabulary.map((v, i) => (
                  <div
                    key={i}
                    className="flex items-start justify-between gap-2 rounded-xl border border-[#192741]/10 bg-[#FAF8F3] p-2.5"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#192741]" lang="ja">
                        {v.word}
                      </p>
                      <p className="text-xs text-[#08665B]" lang="ja">
                        {v.reading}
                      </p>
                      <p className="text-xs text-[#192741]/75">{v.meaningId}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakJa(v.word)}
                      className="shrink-0 rounded-lg border border-[#192741]/10 bg-white p-1 text-[#192741]/60 hover:text-[#08665B]"
                      title="Dengar kosakata"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Soal Pemahaman */}
          <div className="rounded-2xl border border-[#192741]/10 bg-white p-5 shadow-sm space-y-4">
            <h5 className="text-base font-extrabold text-[#192741]">
              Soal Pemahaman Bacaan ({active.questions.length} Soal)
            </h5>
            <div className="space-y-4">
              {wrong.length > 0 && (
                <button type="button" className="text-sm font-bold text-teal-800 underline" onClick={() => retry(wrong)}>
                  Ulangi {wrong.length} soal yang salah
                </button>
              )}
              {active.questions.map((q, qIdx) => {
                const key = questionId(qIdx);
                const picked = answers[key];
                const isRight = picked === q.correctAnswer;
                return (
                  <div
                    key={key}
                    className="rounded-xl border border-[#192741]/10 bg-[#FAF8F3] p-4 space-y-3"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#192741]" lang="ja">
                        {qIdx + 1}. {q.promptJa}
                      </p>
                      <p className="mt-0.5 text-xs text-[#192741]/65">{q.promptId}</p>
                    </div>
                    <div className="grid gap-2">
                      {q.options.map((opt) => {
                        const isChosen = picked === opt;
                        const isAnswer = opt === q.correctAnswer;
                        let cls =
                          "border-[#192741]/15 bg-white text-[#192741] hover:border-[#08665B]";
                        if (picked) {
                          if (isAnswer) cls = "border-emerald-600 bg-emerald-50 text-emerald-900";
                          else if (isChosen) cls = "border-rose-500 bg-rose-50 text-rose-900";
                          else cls = "border-[#192741]/10 bg-white/60 text-[#192741]/40";
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={!!picked}
                            onClick={() => {
                              answer(key, opt, q.correctAnswer);
                            }}
                            className={`rounded-xl border px-3.5 py-2.5 text-left text-sm font-semibold transition ${cls}`}
                            lang="ja"
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {picked && (
                      <div
                        className={`flex items-start gap-2 rounded-xl border p-3 text-xs leading-relaxed ${
                          isRight
                            ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                            : "border-amber-200 bg-amber-50 text-amber-950"
                        }`}
                      >
                        {isRight ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        ) : (
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                        )}
                        <div>
                          <p className="font-bold">
                            {isRight ? "Benar!" : `Belum tepat. Kunci: ${q.correctAnswer}`}
                          </p>
                          <p className="mt-0.5">{q.explanationId}</p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        )}
      </div>
    </div>
  );
}
