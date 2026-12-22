"use client";

import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  GraduationCap,
  Lightbulb,
  MessageSquareText,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
} from "lucide-react";
import { AiDeepExplainPanel } from "@/components/AiDeepExplainPanel";
import type { PemulaChapter } from "@/types/pemula";

type LessonTab = "vocab" | "patterns" | "dialogue" | "quiz";

interface PemulaChapterWorkspaceProps {
  chapter: PemulaChapter;
  isCompleted: boolean;
  onToggleComplete: (chapterNumber: number) => void;
  onMarkComplete: (chapterNumber: number) => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  maxChapterNum?: number;
  onBackMobile?: () => void;
}

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = 0.88;
  window.speechSynthesis.speak(utter);
}

export function PemulaChapterWorkspace({
  chapter,
  isCompleted,
  onToggleComplete,
  onMarkComplete,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
  maxChapterNum = 25,
  onBackMobile,
}: PemulaChapterWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<LessonTab>("vocab");
  const [showRomaji, setShowRomaji] = useState(true);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [playingDialogue, setPlayingDialogue] = useState(false);
  const [revealedDrills, setRevealedDrills] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setActiveTab("vocab");
    setAnswers({});
    setSubmitted(false);
    setPlayingDialogue(false);
    setRevealedDrills({});
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, [chapter.chapter]);

  const handlePlayAllDialogue = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    setPlayingDialogue(true);
    chapter.dialogue.forEach((line, idx) => {
      const utter = new SpeechSynthesisUtterance(line.ja);
      utter.lang = "ja-JP";
      utter.rate = 0.88;
      if (idx === chapter.dialogue.length - 1) {
        utter.onend = () => setPlayingDialogue(false);
        utter.onerror = () => setPlayingDialogue(false);
      }
      window.speechSynthesis.speak(utter);
    });
  };

  const correctCount = chapter.quiz.reduce((acc, q) => {
    return acc + (answers[q.id] === q.answerIndex ? 1 : 0);
  }, 0);

  const handleSubmitQuiz = () => {
    setSubmitted(true);
    if (correctCount >= Math.ceil(chapter.quiz.length * 0.66)) {
      onMarkComplete(chapter.chapter);
    }
  };

  const tabs: Array<{ id: LessonTab; label: string; count: number; icon: React.ComponentType<{ className?: string }> }> = [
    { id: "vocab", label: "Kosakata", count: chapter.vocab.length, icon: BookOpen },
    { id: "patterns", label: "Pola Kalimat", count: chapter.patterns.length, icon: Sparkles },
    { id: "dialogue", label: "Percakapan", count: chapter.dialogue.length, icon: MessageSquareText },
    { id: "quiz", label: "Latihan Bab", count: chapter.quiz.length, icon: ClipboardCheck },
  ];

  return (
    <div className="space-y-4">
      {/* Mobile Back & Prev/Next Bar */}
      <div className="flex items-center justify-between gap-2 lg:hidden">
        {onBackMobile && (
          <button
            type="button"
            onClick={onBackMobile}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/15 bg-white px-3 py-1.5 text-xs font-bold text-[#192741]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Daftar Bab
          </button>
        )}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={!hasPrev}
            onClick={onPrev}
            className="rounded-xl border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs font-bold text-[#192741] disabled:opacity-40"
          >
            ← Bab {chapter.chapter - 1}
          </button>
          <button
            type="button"
            disabled={!hasNext}
            onClick={onNext}
            className="rounded-xl border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs font-bold text-[#192741] disabled:opacity-40"
          >
            Bab {chapter.chapter + 1} →
          </button>
        </div>
      </div>

      {/* Chapter Hero Card */}
      <div className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#08665B] px-3 py-0.5 text-xs font-bold text-white">
                Bab {chapter.chapter} / {maxChapterNum}
              </span>
              <span className="rounded-full bg-[#FAF8F3] px-2.5 py-0.5 text-[11px] font-semibold text-[#192741]/75">
                {chapter.moduleGroup}
              </span>
              <span className="rounded-full bg-[#E77960]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#b8462c]">
                Target JLPT N{chapter.jlptTarget}
              </span>
            </div>
            <h2 className="mt-2.5 text-xl font-extrabold text-[#192741] sm:text-2xl">
              {chapter.titleId}
            </h2>
            <p className="mt-0.5 text-sm font-semibold text-[#08665B]">{chapter.titleJa}</p>
            <p className="mt-2 text-xs leading-relaxed text-[#192741]/75 sm:text-sm">
              <strong className="text-[#192741]">Target Bab:</strong> {chapter.goalId}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onToggleComplete(chapter.chapter)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-2xl px-3.5 py-2 text-xs font-bold transition ${
              isCompleted
                ? "bg-[#08665B] text-white"
                : "border border-[#08665B]/30 bg-[#08665B]/8 text-[#08665B] hover:bg-[#08665B]/15"
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            {isCompleted ? "Bab Selesai" : "Tandai Selesai"}
          </button>
        </div>

        {/* 4 Guided Lesson Tabs */}
        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center justify-center gap-1.5 rounded-2xl border px-3 py-2.5 text-xs font-bold transition ${
                  active
                    ? "border-[#08665B] bg-[#08665B] text-white shadow-xs"
                    : "border-[#192741]/10 bg-[#FAF8F3] text-[#192741]/80 hover:border-[#08665B]/35"
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    active ? "bg-white/20 text-white" : "bg-white text-[#192741]/60"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: KOSAKATA */}
      {activeTab === "vocab" && (
        <div className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#192741]/10 pb-3">
            <div>
              <h3 className="text-base font-bold text-[#192741]">
                Kosakata Inti Bab {chapter.chapter} (ことば)
              </h3>
              <p className="text-xs text-[#192741]/65">
                Klik tombol speaker untuk mendengarkan pelafalan asli Jepang, atau klik AI untuk penjelasan luas.
              </p>
            </div>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#FAF8F3] px-3 py-1.5 text-xs font-semibold text-[#192741]">
              <input
                type="checkbox"
                checked={showRomaji}
                onChange={(e) => setShowRomaji(e.target.checked)}
                className="accent-[#08665B]"
              />
              Tampilkan Romaji
            </label>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {chapter.vocab.map((item) => (
              <div
                key={item.ja}
                className="rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#08665B]">
                      {item.category}
                    </span>
                    <div className="mt-1.5 text-lg font-extrabold text-[#192741]">{item.ja}</div>
                    <div className="text-xs font-medium text-[#192741]/70">
                      {item.reading}
                      {showRomaji && (
                        <span className="ml-1.5 text-[#192741]/50">({item.romaji})</span>
                      )}
                    </div>
                    <div className="mt-1 text-sm font-bold text-[#08665B]">{item.id}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakJa(item.ja)}
                    title="Dengarkan pelafalan"
                    className="shrink-0 rounded-xl bg-white p-2 text-[#08665B] shadow-xs transition hover:bg-[#08665B] hover:text-white"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>

                <AiDeepExplainPanel
                  itemKind="vocab"
                  itemKey={`pemula-b${chapter.chapter}-${item.ja}`}
                  title={item.ja}
                  reading={item.reading}
                  meaningId={item.id}
                  jlptLevel={chapter.jlptTarget}
                  extra={`Kosakata Bab ${chapter.chapter} (${chapter.titleId}) - kategori ${item.category}`}
                  compact
                />
              </div>
            ))}
          </div>

          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={() => setActiveTab("patterns")}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white"
            >
              Lanjut ke Pola Kalimat <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: POLA KALIMAT */}
      {activeTab === "patterns" && (
        <div className="space-y-4">
          {chapter.patterns.map((p, idx) => (
            <div
              key={p.pattern}
              className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#08665B]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#08665B]">
                  Pola {idx + 1} · 文型
                </span>
                <span className="text-xs font-medium text-[#192741]/60">{p.reading}</span>
              </div>

              <h3 className="mt-2 text-lg font-extrabold text-[#192741]">{p.pattern}</h3>
              <p className="mt-0.5 text-sm font-bold text-[#08665B]">{p.meaningId}</p>

              <div className="mt-3 rounded-2xl bg-[#FAF8F3] p-3.5 text-xs">
                <div className="font-bold uppercase tracking-wide text-[#192741]/60">
                  Rumus Pembentukan
                </div>
                <div className="mt-1 font-semibold text-[#192741]">{p.formula}</div>
                <p className="mt-2 leading-relaxed text-[#192741]/80">{p.noteId}</p>
              </div>

              <div className="mt-3 flex items-start justify-between gap-3 rounded-2xl border border-[#08665B]/20 bg-[#08665B]/5 p-3.5">
                <div>
                  <div className="text-[10.5px] font-bold uppercase text-[#08665B]">
                    Contoh Kalimat (例文)
                  </div>
                  <div className="mt-1 text-base font-bold text-[#192741]">{p.exampleJa}</div>
                  <div className="text-xs text-[#192741]/65">{p.exampleReading}</div>
                  <div className="mt-1 text-xs font-semibold text-[#08665B]">{p.exampleId}</div>
                </div>
                <button
                  type="button"
                  onClick={() => speakJa(p.exampleJa)}
                  title="Putar contoh kalimat"
                  className="shrink-0 rounded-xl bg-white p-2 text-[#08665B] shadow-xs transition hover:bg-[#08665B] hover:text-white"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>

              <AiDeepExplainPanel
                itemKind="bunpou"
                itemKey={`pemula-pat-b${chapter.chapter}-${idx}`}
                title={p.pattern}
                reading={p.reading}
                meaningId={p.meaningId}
                jlptLevel={chapter.jlptTarget}
                extra={`Rumus: ${p.formula}. Catatan: ${p.noteId}. Contoh: ${p.exampleJa} (${p.exampleId})`}
              />
            </div>
          ))}

          {/* Common Mistakes (Jebakan Umum Pembelajar Indonesia) */}
          {chapter.commonMistakes && chapter.commonMistakes.length > 0 && (
            <div className="rounded-3xl border border-[#E77960]/30 bg-white p-5 shadow-xs">
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#b8462c]">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                Jebakan Umum Pembelajar Indonesia (Bab {chapter.chapter})
              </div>
              <div className="mt-3 space-y-3">
                {chapter.commonMistakes.map((m, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-3.5 text-xs"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-red-100 px-2 py-0.5 font-bold text-red-700">
                        ✕ Salah: {m.wrong}
                      </span>
                      <span className="rounded-md bg-emerald-100 px-2 py-0.5 font-bold text-emerald-800">
                        ✓ Benar: {m.right}
                      </span>
                    </div>
                    <p className="mt-2 leading-relaxed text-[#192741]/85">{m.whyId}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setActiveTab("dialogue")}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white"
            >
              Lanjut ke Percakapan (会話) <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: PERCAKAPAN */}
      {activeTab === "dialogue" && (
        <div className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#192741]/10 pb-3">
            <div>
              <div className="text-[11px] font-bold uppercase text-[#08665B]">
                Mini Dialog Bab {chapter.chapter} (会話)
              </div>
              <h3 className="text-base font-bold text-[#192741]">{chapter.dialogueTitle}</h3>
            </div>
            <button
              type="button"
              onClick={handlePlayAllDialogue}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#065249]"
            >
              <Play className="h-3.5 w-3.5" />
              {playingDialogue ? "Memutar Dialog..." : "Putar Semua Dialog"}
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {chapter.dialogue.map((line, i) => (
              <div
                key={i}
                className="flex items-start justify-between gap-3 rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-4"
              >
                <div className="space-y-1">
                  <span className="inline-block rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#08665B]">
                    {line.speaker}
                  </span>
                  <div className="text-base font-bold text-[#192741]">{line.ja}</div>
                  <div className="text-xs text-[#192741]/65">{line.reading}</div>
                  <div className="text-xs font-semibold text-[#08665B]">{line.id}</div>
                </div>
                <button
                  type="button"
                  onClick={() => speakJa(line.ja)}
                  title="Putar baris dialog"
                  className="shrink-0 rounded-xl bg-white p-2 text-[#08665B] shadow-xs transition hover:bg-[#08665B] hover:text-white"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={() => setActiveTab("quiz")}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white"
            >
              Uji Pemahaman di Latihan Bab <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 4: LATIHAN BAB */}
      {activeTab === "quiz" && (
        <div className="space-y-4">
          {/* Interactive Translation Drills (Renshuu B/C) */}
          {chapter.renshuuDrills && chapter.renshuuDrills.length > 0 && (
            <div className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-xs">
              <div className="border-b border-[#192741]/10 pb-3">
                <h3 className="text-base font-bold text-[#192741]">
                  Latihan Terjemahan Cepat (練習 B・C)
                </h3>
                <p className="text-xs text-[#192741]/65">
                  Coba ucapkan dalam bahasa Jepang terlebih dahulu, lalu klik <strong>Lihat Jawaban</strong> &amp; dengarkan audionya.
                </p>
              </div>
              <div className="mt-3.5 space-y-2.5">
                {chapter.renshuuDrills.map((drill, dIdx) => {
                  const isOpen = !!revealedDrills[dIdx];
                  return (
                    <div
                      key={dIdx}
                      className="rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs font-bold text-[#192741]">
                          {dIdx + 1}. {drill.promptId}
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedDrills((prev) => ({
                              ...prev,
                              [dIdx]: !prev[dIdx],
                            }))
                          }
                          className="inline-flex items-center gap-1 rounded-xl border border-[#08665B]/30 bg-white px-2.5 py-1 text-[11px] font-bold text-[#08665B] hover:bg-[#08665B] hover:text-white"
                        >
                          <Eye className="h-3 w-3" />
                          {isOpen ? "Sembunyikan" : "Lihat Jawaban"}
                        </button>
                      </div>
                      {isOpen && (
                        <div className="mt-2.5 flex items-start justify-between gap-2 rounded-xl bg-white p-3">
                          <div>
                            <div className="text-sm font-extrabold text-[#08665B]">
                              {drill.answerJa}
                            </div>
                            <div className="mt-0.5 text-[11px] text-[#192741]/65">
                              {drill.answerReading}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => speakJa(drill.answerJa)}
                            title="Putar audio jawaban"
                            className="shrink-0 rounded-lg bg-[#FAF8F3] p-1.5 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#192741]/10 pb-3">
              <div>
                <h3 className="text-base font-bold text-[#192741]">
                  Latihan Evaluasi Bab {chapter.chapter} (問題)
                </h3>
                <p className="text-xs text-[#192741]/65">
                  Jawab minimal {Math.ceil(chapter.quiz.length * 0.66)} dari {chapter.quiz.length} soal dengan benar untuk menandai bab ini selesai otomatis.
                </p>
              </div>
            {submitted && (
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setSubmitted(false);
                }}
                className="inline-flex items-center gap-1 rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-1.5 text-xs font-bold text-[#192741]"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Ulangi
              </button>
            )}
          </div>

          <div className="mt-4 space-y-4">
            {chapter.quiz.map((q, qIdx) => {
              const chosen = answers[q.id];
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-4"
                >
                  <div className="text-sm font-bold text-[#192741]">
                    {qIdx + 1}. {q.prompt}
                  </div>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = chosen === optIdx;
                      const isCorrect = optIdx === q.answerIndex;
                      let style =
                        "border-[#192741]/12 bg-white text-[#192741] hover:border-[#08665B]/50";
                      if (submitted) {
                        if (isCorrect) {
                          style = "border-[#08665B] bg-[#08665B] text-white";
                        } else if (isSelected && !isCorrect) {
                          style = "border-[#E77960] bg-[#E77960]/20 text-[#9c321b]";
                        }
                      } else if (isSelected) {
                        style = "border-[#08665B] bg-[#08665B]/12 text-[#08665B]";
                      }
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={submitted}
                          onClick={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              [q.id]: optIdx,
                            }))
                          }
                          className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition ${style}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {submitted && (
                    <div className="mt-3 rounded-xl bg-white p-3 text-xs leading-relaxed text-[#192741]/85">
                      <strong className="text-[#08665B]">Pembahasan:</strong> {q.explanationId}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            {!submitted ? (
              <button
                type="button"
                disabled={Object.keys(answers).length < chapter.quiz.length}
                onClick={handleSubmitQuiz}
                className="inline-flex items-center gap-2 rounded-xl bg-[#08665B] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#065249] disabled:opacity-45"
              >
                <GraduationCap className="h-4 w-4" /> Periksa Jawaban
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-xl bg-[#08665B]/10 px-3.5 py-2 text-xs font-extrabold text-[#08665B]">
                  Skor Bab {chapter.chapter}: {correctCount} / {chapter.quiz.length}
                </span>
                {hasNext && (
                  <button
                    type="button"
                    onClick={onNext}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white"
                  >
                    Lanjut ke Bab {chapter.chapter + 1} <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>
          </div>
        </div>
      )}

      {/* Sensei Practical Tip */}
      <div className="rounded-2xl border border-[#E77960]/30 bg-[#E77960]/8 p-4 text-xs text-[#192741]">
        <div className="flex items-center gap-1.5 font-bold text-[#b8462c]">
          <Lightbulb className="h-4 w-4" /> Catatan Sensei (Bab {chapter.chapter})
        </div>
        <p className="mt-1 leading-relaxed text-[#192741]/90">{chapter.senseiTip}</p>
      </div>

      {/* Desktop Prev/Next Footer */}
      <div className="hidden items-center justify-between pt-1 lg:flex">
        <button
          type="button"
          disabled={!hasPrev}
          onClick={onPrev}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/15 bg-white px-4 py-2 text-xs font-bold text-[#192741] transition hover:border-[#08665B]/40 disabled:opacity-40"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Bab Sebelumnya
        </button>
        <button
          type="button"
          disabled={!hasNext}
          onClick={onNext}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#065249] disabled:opacity-40"
        >
          Bab Berikutnya <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
