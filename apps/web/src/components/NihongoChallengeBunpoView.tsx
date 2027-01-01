"use client";
import { rewardOnce, useChallengeProgress } from "./useChallengeProgress";

import React, { useEffect, useMemo, useState } from "react";
import { BookOpen, CheckCircle2, Search, Sparkles, Volume2, XCircle } from "lucide-react";
import { useLearning } from "@/components/LearningProvider";
import { AiDeepExplainPanel } from "@/components/AiDeepExplainPanel";
import bunpoLessons from "@/data/nihongoChallengeBunpoN4.json";

const DONE_KEY = "ai_sensei_nc_bunpo_done_v1";

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = 0.88;
  window.speechSynthesis.speak(utter);
}

export function NihongoChallengeBunpoView() {
  const learning = useLearning();
  const [query, setQuery] = useState("");
  const [selectedNo, setSelectedNo] = useState(1);
  const [done, setDone] = useState<number[]>([]);
  const { answers, answer, retry } = useChallengeProgress("bunpo");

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
    if (!q) return bunpoLessons;
    return bunpoLessons.filter(
      (l) =>
        String(l.lessonNumber).includes(q) ||
        l.titleJa.toLowerCase().includes(q) ||
        l.titleId.toLowerCase().includes(q) ||
        l.patterns.some(
          (p) => p.pattern.toLowerCase().includes(q) || p.meaningId.toLowerCase().includes(q)
        )
    );
  }, [query]);

  const active =
    filtered.find((l) => l.lessonNumber === selectedNo) ?? filtered[0] ?? bunpoLessons[0];

  const questionId = (index: number) => `${active.lessonNumber}-${index}`;
  const wrong = active.quiz.flatMap((q, i) => {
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
      {/* Header & Progress */}
      <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#08665B]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#08665B]">
              <BookOpen className="h-3.5 w-3.5" /> Nihongo Challenge Bunpo N4 (Part 1 · 32 Bab)
            </span>
            <h3 className="mt-1 text-base font-extrabold text-[#192741]">
              Tata Bahasa N4 Lengkap dengan Cerita, Aturan Sambung &amp; Pembahasan Buku
            </h3>
          </div>
          <span className="rounded-full bg-[#FAF8F3] px-3 py-1 text-xs font-bold text-[#192741]">
            Selesai: {done.length} / {bunpoLessons.length} Bab
          </span>
        </div>
        <div className="mt-3 relative">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#192741]/40" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari bab, pola tata bahasa (misal ～ば, ～ておく, はず), atau arti..."
            className="w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] py-2 pl-9 pr-3 text-sm text-[#192741] focus:border-[#08665B] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[290px_1fr]">
        {/* Daftar Bab 1-32 */}
        <aside className="max-h-[70vh] space-y-1.5 overflow-y-auto rounded-2xl border border-[#192741]/10 bg-white p-3 shadow-sm">
          {filtered.map((lesson) => {
            const isSelected = lesson.lessonNumber === active.lessonNumber;
            const completed = done.includes(lesson.lessonNumber);
            return (
              <button
                key={lesson.lessonNumber}
                type="button"
                onClick={() => setSelectedNo(lesson.lessonNumber)}
                className={`flex w-full items-start justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition ${
                  isSelected
                    ? "border-[#08665B] bg-[#08665B] text-white"
                    : "border-transparent bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/30"
                }`}
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-bold opacity-75">
                    第{lesson.lessonNumber}話 · {lesson.patterns.length} pola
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

        {/* Konten Bab Aktif */}
        {filtered.length === 0 ? (
          <p role="status" className="p-4">Bab tidak ditemukan. Coba kata kunci lain.</p>
        ) : (
        <div className="space-y-5">
          {/* Cerita Pembuka */}
          <div className="rounded-2xl border border-[#192741]/10 bg-white p-5 shadow-sm space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#08665B]">
                  第{active.lessonNumber}話 · Pembuka Bab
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
                {isDone ? "Bab Selesai" : "Tandai Selesai (+15 XP)"}
              </button>
            </div>

            <div className="rounded-xl border border-[#08665B]/15 bg-[#FAF8F3] p-4 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <p className="text-base font-semibold leading-relaxed text-[#192741]" lang="ja">
                  {active.storyJa}
                </p>
                <button
                  type="button"
                  onClick={() => speakJa(active.storyJa)}
                  className="shrink-0 rounded-lg border border-[#192741]/15 bg-white p-1.5 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                  title="Dengarkan cerita pembuka"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
              <p className="text-sm text-[#192741]/75">{active.storyId}</p>
            </div>
          </div>

          {/* Daftar Pola Tata Bahasa + Pembahasan Detail */}
          <div className="space-y-4">
            {active.patterns.map((pat, idx) => (
              <article
                key={pat.pattern + idx}
                className="rounded-2xl border border-[#192741]/10 bg-white p-5 shadow-sm space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#192741]/10 pb-3">
                  <div>
                    <span className="inline-block rounded-md bg-[#E77960]/15 px-2 py-0.5 text-[11px] font-bold text-[#c9563c]">
                      文型 {idx + 1}
                    </span>
                    <h5 className="mt-1 text-lg font-extrabold text-[#192741]" lang="ja">
                      {pat.pattern}
                    </h5>
                    <p className="text-sm font-semibold text-[#08665B]">{pat.meaningId}</p>
                  </div>
                  <div className="rounded-xl border border-[#192741]/10 bg-[#FAF8F3] px-3 py-1.5 text-xs">
                    <span className="font-bold text-[#192741]/60">Aturan Sambung: </span>
                    <span className="font-semibold text-[#192741]" lang="ja">
                      {pat.connection}
                    </span>
                  </div>
                </div>

                <div className="rounded-xl bg-teal-50/60 border border-teal-100 p-3.5 text-sm leading-relaxed text-[#192741]/90">
                  <span className="font-bold text-[#08665B]">Pembahasan Buku: </span>
                  {pat.explanationId}
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#192741]/55">
                    Contoh Kalimat ({pat.examples.length})
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {pat.examples.map((ex, eIdx) => (
                      <div
                        key={eIdx}
                        className="flex items-start justify-between gap-2 rounded-xl border border-[#192741]/10 bg-[#FAF8F3] p-3"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#192741]" lang="ja">
                            {ex.ja}
                          </p>
                          <p className="mt-0.5 text-xs text-[#192741]/70">{ex.id}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakJa(ex.ja)}
                          className="shrink-0 rounded-lg border border-[#192741]/10 bg-white p-1.5 text-[#192741]/60 hover:text-[#08665B]"
                          title="Putar audio contoh"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <AiDeepExplainPanel
                  itemKind="bunpou"
                  itemKey={`nc-n4-bab-${active.lessonNumber}-${idx}`}
                  title={pat.pattern}
                  reading={pat.connection}
                  meaningId={pat.meaningId}
                  jlptLevel={4}
                  extra={pat.explanationId}
                  compact
                />
              </article>
            ))}
          </div>

          {/* Latihan Soal Bab */}
          <div className="rounded-2xl border border-[#192741]/10 bg-white p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#E77960]" />
              <h5 className="text-base font-extrabold text-[#192741]">
                Latihan Bab {active.lessonNumber} (れんしゅう · {active.quiz.length} Soal)
              </h5>
            </div>
            <div className="space-y-4">
              {wrong.length > 0 && (
                <button type="button" className="text-sm font-bold text-teal-800 underline" onClick={() => retry(wrong)}>
                  Ulangi {wrong.length} soal yang salah
                </button>
              )}
              {active.quiz.map((q, qIdx) => {
                const key = questionId(qIdx);
                const picked = answers[key];
                const isRight = picked === q.correctAnswer;
                return (
                  <div
                    key={key}
                    className="rounded-xl border border-[#192741]/10 bg-[#FAF8F3] p-4 space-y-3"
                  >
                    <p className="text-sm font-bold text-[#192741]" lang="ja">
                      {qIdx + 1}. {q.promptJa}
                    </p>
                    <div className="grid gap-2 sm:grid-cols-2">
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
