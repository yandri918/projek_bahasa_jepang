"use client";
import { rewardOnce } from "./useChallengeProgress";

import { useLearning } from "@/components/LearningProvider";
import React, { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  PenTool,
  Search,
  Sparkles,
  Volume2,
  XCircle,
} from "lucide-react";
import { AiDeepExplainPanel } from "@/components/AiDeepExplainPanel";
import {
  NIHONGO_CHALLENGE_DRIVE_URL,
  NIHONGO_CHALLENGE_LESSONS,
} from "@/data/nihongoChallengeData";
import { loadKanjiLevel } from "@/lib/jlptDataLoader";
import type { KanjiEntry } from "@/types/learning";

const NihongoChallengeBunpoView = dynamic(
  () => import("@/components/NihongoChallengeBunpoView").then((m) => m.NihongoChallengeBunpoView),
  { loading: () => <p className="p-4 text-sm text-[#192741]/70">Memuat Bunpo N4…</p> }
);
const NihongoChallengeYomuView = dynamic(
  () => import("@/components/NihongoChallengeYomuView").then((m) => m.NihongoChallengeYomuView),
  { loading: () => <p className="p-4 text-sm text-[#192741]/70">Memuat Yomu N4…</p> }
);
const NihongoChallengeMasteryView = dynamic(
  () => import("@/components/NihongoChallengeMasteryView").then((m) => m.NihongoChallengeMasteryView),
  { loading: () => <p className="p-4 text-sm text-[#192741]/70">Memuat Uji Ulang &amp; Tes Akhir…</p> }
);

const NC_DONE_KEY = "ai_sensei_nihongo_challenge_done_v1";

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = 0.88;
  window.speechSynthesis.speak(utter);
}

let cachedKanjiMap: Map<string, KanjiEntry> | null = null;

export function NihongoChallengePanel() {
  const learning = useLearning();
  const [bookMode, setBookMode] = useState<"kanji" | "bunpo" | "yomu" | "mastery">("bunpo");
  const [part, setPart] = useState<"N5" | "N4">("N4");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>("nc-n4-01");
  const [doneLessons, setDoneLessons] = useState<string[]>([]);
  const [kanjiMap, setKanjiMap] = useState<Map<string, KanjiEntry>>(
    () => cachedKanjiMap ?? new Map()
  );

  // Per-lesson quick quiz state
  const [quizChoice, setQuizChoice] = useState<string | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    try {
      const raw = learning.getItem(NC_DONE_KEY);
      const saved = JSON.parse(raw ?? "[]");
      if (Array.isArray(saved)) setDoneLessons([...new Set(saved.filter(id => typeof id === "string"))]);
    } catch {
      // ignore
    }
  }, [learning]);

  useEffect(() => {
    if (cachedKanjiMap) return;
    let active = true;
    async function loadKanjiMeta() {
      try {
        const [k5, k4, k3] = await Promise.all([
          loadKanjiLevel(5, { lite: true }),
          loadKanjiLevel(4, { lite: true }),
          loadKanjiLevel(3, { lite: true }),
        ]);
        const list: KanjiEntry[] = [...k5, ...k4, ...k3];
        const map = new Map<string, KanjiEntry>();
        for (const item of list) {
          if (!map.has(item.character)) map.set(item.character, item);
        }
        cachedKanjiMap = map;
        if (active) setKanjiMap(map);
      } catch {
        // ignore
      }
    }
    void loadKanjiMeta();
    return () => {
      active = false;
    };
  }, []);

  const filteredLessons = useMemo(() => {
    return NIHONGO_CHALLENGE_LESSONS.filter((l) => {
      if (l.part !== part) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        l.titleJa.includes(q) ||
        l.titleId.toLowerCase().includes(q) ||
        l.kanji.some((k) => k.includes(q)) ||
        l.compounds.some(
          (c) =>
            c.word.includes(q) ||
            c.reading.includes(q) ||
            c.meaningId.toLowerCase().includes(q)
        )
      );
    });
  }, [part, query]);

  const activeLesson =
    filteredLessons.find((l) => l.id === selectedId) ??
    filteredLessons[0] ??
    NIHONGO_CHALLENGE_LESSONS[0];

  const handleSelectLesson = (id: string) => {
    setSelectedId(id);
    setQuizChoice(null);
    setQuizSubmitted(false);
  };

  const handleSwitchPart = (nextPart: "N5" | "N4") => {
    setPart(nextPart);
    const first = NIHONGO_CHALLENGE_LESSONS.find((l) => l.part === nextPart);
    if (first) handleSelectLesson(first.id);
  };

  const toggleDone = (lessonId: string) => {
    const exists = doneLessons.includes(lessonId);
    const next = exists ? doneLessons.filter((n) => n !== lessonId) : [...doneLessons, lessonId];
    learning.setItem(NC_DONE_KEY, JSON.stringify(next));
    rewardOnce(learning, NC_DONE_KEY + ":" + lessonId, exists ? 0 : 10);
    setDoneLessons(next);
  };

  const handleCheckQuiz = () => {
    if (!quizChoice || quizSubmitted) return;
    setQuizSubmitted(true);
    if (quizChoice === activeLesson.quiz.correctAnswer) {
      rewardOnce(learning, "kanji:" + activeLesson.id, 15);
    }
  };

  const partCountDone = NIHONGO_CHALLENGE_LESSONS.filter(
    (l) => l.part === part && doneLessons.includes(l.id)
  ).length;
  const partTotal = NIHONGO_CHALLENGE_LESSONS.filter((l) => l.part === part).length;

  return (
    <div className="space-y-5">
      {/* Book Mode Switcher: Kanji / Bunpo N4 / Yomu N4 */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-[#192741]/10 bg-white p-2 shadow-sm">
        {[
          { id: "bunpo" as const, label: "Bunpo N4 · Tata Bahasa (32 Bab · 119 Pola)" },
          { id: "yomu" as const, label: "Yomu N4 · Bacaan (15 Bab · 32 Soal)" },
          { id: "mastery" as const, label: "Uji Ulang & Tes Akhir (207 Soal)" },
          { id: "kanji" as const, label: "Kanji N5 & N4 (31 Bab · 310 Kanji)" },
        ].map((tab) => {
          const active = bookMode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setBookMode(tab.id)}
              className={`flex-1 min-w-[200px] rounded-xl px-4 py-2.5 text-xs font-extrabold transition ${
                active
                  ? "bg-[#192741] text-white shadow-sm"
                  : "bg-[#FAF8F3] text-[#192741]/75 hover:text-[#192741]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {bookMode === "bunpo" && <NihongoChallengeBunpoView />}
      {bookMode === "yomu" && <NihongoChallengeYomuView />}
      {bookMode === "mastery" && <NihongoChallengeMasteryView />}

      {bookMode === "kanji" && (
        <div className="space-y-5">
      {/* Top Bar */}
      <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E77960]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#c9563c]">
              <BookOpen className="h-3.5 w-3.5" /> Referensi Google Drive · Nihongo Challenge Kanji N4–N5
            </div>
            <h2 className="mt-1.5 text-base font-extrabold text-[#192741]">
              Nihongo Challenge Kanji (31 Bab · 310 Kanji Inti JFT-Basic)
            </h2>
            <p className="text-xs text-[#192741]/70">
              Disusun persis mengikuti urutan <strong>Part 1 N5 (11 Bab · 110 Kanji)</strong> dan{" "}
              <strong>Part 2 N4 (20 Bab · 200 Kanji)</strong> lengkap dengan kosakata gabungan (Jukugo), audio, &amp; kuis JFT.
            </p>
          </div>
          <a
            href={NIHONGO_CHALLENGE_DRIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#08665B]/30 bg-[#08665B]/8 px-3.5 py-2 text-xs font-bold text-[#08665B] transition hover:bg-[#08665B] hover:text-white"
          >
            Buka PDF di Google Drive <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#192741]/10 pt-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleSwitchPart("N5")}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                part === "N5"
                  ? "bg-[#08665B] text-white"
                  : "bg-[#FAF8F3] text-[#192741]/75 hover:text-[#192741]"
              }`}
            >
              Part 1 · N5 (11 Bab · 110 Kanji)
            </button>
            <button
              type="button"
              onClick={() => handleSwitchPart("N4")}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                part === "N4"
                  ? "bg-[#08665B] text-white"
                  : "bg-[#FAF8F3] text-[#192741]/75 hover:text-[#192741]"
              }`}
            >
              Part 2 · N4 (20 Bab · 200 Kanji)
            </button>
            <span className="rounded-full bg-[#08665B]/10 px-3 py-1 text-xs font-bold text-[#08665B]">
              Selesai {part}: {partCountDone}/{partTotal} Bab (Total {doneLessons.length}/31)
            </span>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#192741]/45" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari bab, huruf kanji, atau kata..."
              className="w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] py-2 pr-3 pl-9 text-xs text-[#192741] outline-none focus:border-[#08665B]"
            />
          </div>
        </div>
      </div>

      {/* Main Split View */}
      <div className="grid gap-6 lg:grid-cols-[310px_1fr]">
        {/* Left Lesson Sidebar */}
        <div className="flex max-h-[76vh] flex-col gap-2 overflow-y-auto pr-1">
          {filteredLessons.map((lesson) => {
            const isSelected = lesson.id === activeLesson.id;
            const isDone = doneLessons.includes(lesson.id);
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => handleSelectLesson(lesson.id)}
                className={`rounded-2xl border p-3.5 text-left transition ${
                  isSelected
                    ? "border-[#08665B] bg-[#08665B] text-white shadow-xs"
                    : "border-[#192741]/12 bg-white text-[#192741] hover:border-[#08665B]/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[10px] font-bold">
                  <span
                    className={`rounded-full px-2 py-0.5 ${
                      isSelected ? "bg-white/20 text-white" : "bg-[#FAF8F3] text-[#08665B]"
                    }`}
                  >
                    {lesson.part} · Lesson {lesson.lessonNumber}
                  </span>
                  {isDone && (
                    <span className={isSelected ? "text-[#F6C48B]" : "text-[#08665B]"}>
                      ✓ Selesai
                    </span>
                  )}
                </div>
                <div className="mt-1 text-sm font-extrabold">{lesson.titleJa}</div>
                <div
                  className={`text-xs ${
                    isSelected ? "text-white/85" : "text-[#192741]/70"
                  }`}
                >
                  {lesson.titleId}
                </div>
                <div
                  className={`mt-1.5 text-xs tracking-widest ${
                    isSelected ? "text-[#F6C48B]" : "text-[#192741]/60"
                  }`}
                >
                  {lesson.kanji.join(" ")}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Lesson Detail */}
        <div className="space-y-5">
          {/* Header Card */}
          <div className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="rounded-full bg-[#08665B]/12 px-2.5 py-0.5 text-[11px] font-bold text-[#08665B]">
                  Nihongo Challenge {activeLesson.part} · Lesson {activeLesson.lessonNumber} (10 Kanji)
                </span>
                <h3 className="mt-2 text-xl font-extrabold text-[#192741]">
                  {activeLesson.titleJa}{" "}
                  <span className="text-sm font-medium text-[#192741]/55">
                    ({activeLesson.titleReading})
                  </span>
                </h3>
                <p className="text-sm font-bold text-[#08665B]">{activeLesson.titleId}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#192741]/80">
                  {activeLesson.themeSummaryId}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => toggleDone(activeLesson.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    doneLessons.includes(activeLesson.id)
                      ? "bg-[#08665B] text-white"
                      : "border border-[#08665B] text-[#08665B] hover:bg-[#08665B]/10"
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {doneLessons.includes(activeLesson.id)
                    ? "Bab Selesai (+10 XP)"
                    : "Tandai Selesai"}
                </button>
                <Link
                  href={`/kanji?level=${activeLesson.part === "N5" ? 5 : 4}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs font-bold text-[#192741] hover:border-[#08665B]"
                >
                  <PenTool className="h-3.5 w-3.5 text-[#08665B]" /> Latih Tulis di Latihan Menulis Kanji
                </Link>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-[#E77960]/30 bg-[#E77960]/8 p-3.5 text-xs text-[#192741]">
              <strong className="text-[#c9563c]">Tips Ujian JFT-Basic:</strong>{" "}
              {activeLesson.jftTip}
            </div>
          </div>

          {/* 10 Kanji Grid */}
          <div className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-sm">
            <h4 className="text-sm font-extrabold text-[#192741]">
              10 Kanji Inti Lesson {activeLesson.lessonNumber}
            </h4>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {activeLesson.kanji.map((ch) => {
                const meta = kanjiMap.get(ch);
                return (
                  <div
                    key={ch}
                    className="rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-3.5"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-3xl font-extrabold text-[#192741] shadow-xs">
                        {ch}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <span className="truncate text-sm font-extrabold text-[#08665B]">
                            {meta?.meanings_id?.slice(0, 3).join(", ") || "Memuat arti..."}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              speakJa(meta?.kunyomi?.[0]?.replace(/\..*/, "") || ch)
                            }
                            className="shrink-0 rounded-lg bg-white p-1.5 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                            title="Dengarkan pelafalan"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="mt-1 text-[11px] text-[#192741]/75">
                          <strong>On:</strong> {meta?.onyomi?.slice(0, 3).join("・") || "—"}
                        </div>
                        <div className="text-[11px] text-[#192741]/75">
                          <strong>Kun:</strong> {meta?.kunyomi?.slice(0, 3).join("・") || "—"}
                        </div>
                        {meta?.stroke_count && (
                          <div className="mt-0.5 text-[10px] font-semibold text-[#192741]/55">
                            {meta.stroke_count} goresan
                            {meta.radical ? ` · Radikal ${meta.radical}` : ""}
                          </div>
                        )}
                      </div>
                    </div>

                    <AiDeepExplainPanel
                      compact
                      itemKind="kanji"
                      itemKey={`nc-${activeLesson.id}-${ch}`}
                      title={ch}
                      reading={[
                        ...(meta?.onyomi?.slice(0, 2) ?? []),
                        ...(meta?.kunyomi?.slice(0, 2) ?? []),
                      ].join(" / ")}
                      meaningId={meta?.meanings_id?.join(", ") || ch}
                      jlptLevel={activeLesson.part === "N5" ? 5 : 4}
                      extra={`Nihongo Challenge ${activeLesson.part} Lesson ${activeLesson.lessonNumber}: ${activeLesson.titleId}`}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* High-Frequency Compounds (Jukugo) */}
          <div className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-sm">
            <h4 className="text-sm font-extrabold text-[#192741]">
              Kosakata Gabungan (Jukugo) Wajib Hafal
            </h4>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
              {activeLesson.compounds.map((c) => (
                <div
                  key={c.word}
                  className="flex items-start justify-between gap-2 rounded-2xl bg-[#FAF8F3] p-3"
                >
                  <div>
                    <div className="text-base font-extrabold text-[#192741]">{c.word}</div>
                    <div className="text-xs text-[#192741]/60">{c.reading}</div>
                    <div className="mt-0.5 text-xs font-bold text-[#08665B]">{c.meaningId}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakJa(c.word)}
                    className="shrink-0 rounded-lg bg-white p-1.5 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                    title="Putar audio"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Lesson Mini-Quiz */}
          <div className="rounded-3xl border border-[#08665B]/25 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <h4 className="flex items-center gap-1.5 text-sm font-extrabold text-[#192741]">
                <Sparkles className="h-4 w-4 text-[#E77960]" />
                Kuis Cepat JFT — Lesson {activeLesson.lessonNumber}
              </h4>
              <button
                type="button"
                onClick={() => speakJa(activeLesson.quiz.promptJa)}
                className="inline-flex items-center gap-1 rounded-lg bg-[#FAF8F3] px-2.5 py-1 text-xs font-bold text-[#08665B] hover:bg-[#08665B] hover:text-white"
              >
                <Volume2 className="h-3.5 w-3.5" /> Dengarkan Kalimat
              </button>
            </div>

            <div className="mt-3 rounded-2xl bg-[#FAF8F3] p-4">
              <div className="text-base font-extrabold text-[#192741]">
                {activeLesson.quiz.promptJa}
              </div>
              <div className="mt-1 text-xs font-semibold text-[#08665B]">
                {activeLesson.quiz.promptId}
              </div>
            </div>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {activeLesson.quiz.options.map((opt) => {
                const picked = quizChoice === opt;
                let style =
                  "border-[#192741]/15 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/50";
                if (quizSubmitted && opt === activeLesson.quiz.correctAnswer) {
                  style = "border-[#08665B] bg-[#08665B]/12 text-[#08665B]";
                } else if (quizSubmitted && picked && opt !== activeLesson.quiz.correctAnswer) {
                  style = "border-[#E77960] bg-[#E77960]/12 text-[#b8462c]";
                } else if (picked) {
                  style = "border-[#08665B] bg-[#08665B] text-white";
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={quizSubmitted}
                    onClick={() => setQuizChoice(opt)}
                    className={`rounded-xl border-2 px-3.5 py-2.5 text-left text-xs font-bold transition ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {!quizSubmitted ? (
              <div className="mt-3 flex justify-end">
                <button
                  type="button"
                  disabled={!quizChoice}
                  onClick={handleCheckQuiz}
                  className="rounded-xl bg-[#08665B] px-5 py-2 text-xs font-bold text-white hover:bg-[#065249] disabled:opacity-40"
                >
                  Periksa Jawaban
                </button>
              </div>
            ) : (
              <div
                className={`mt-3 rounded-2xl border p-3.5 text-xs ${
                  quizChoice === activeLesson.quiz.correctAnswer
                    ? "border-[#08665B]/30 bg-[#08665B]/8"
                    : "border-[#E77960]/35 bg-[#E77960]/10"
                }`}
              >
                <div className="flex items-center gap-1.5 font-extrabold">
                  {quizChoice === activeLesson.quiz.correctAnswer ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-[#08665B]" />
                      <span className="text-[#08665B]">Benar! (+15 XP)</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4 text-[#c9563c]" />
                      <span className="text-[#c9563c]">
                        Kunci: {activeLesson.quiz.correctAnswer}
                      </span>
                    </>
                  )}
                </div>
                <p className="mt-1.5 leading-relaxed text-[#192741]">
                  {activeLesson.quiz.explanationId}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
        </div>
      )}
    </div>
  );
}
