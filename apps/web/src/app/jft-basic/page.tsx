"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  BookOpenCheck,
  CheckCircle2,
  Compass,
  Eye,
  GraduationCap,
  Search,
  Volume2,
  XCircle,
} from "lucide-react";
import { JftCbtSimulator } from "@/components/JftCbtSimulator";
import { JftIrodoriTrialPanel } from "@/components/JftIrodoriTrialPanel";
import { JftSession2SummaryPanel } from "@/components/JftSession2SummaryPanel";
import { MarugotoKanjiPanel } from "@/components/MarugotoKanjiPanel";
import { NihongoChallengePanel } from "@/components/NihongoChallengePanel";
import { QwenSvgSceneGallery } from "@/components/QwenSvgSceneGallery";
import { IRODORI_A2_LESSONS } from "@/data/irodoriA2Data";
import {
  JFT_PRACTICE_QUESTIONS,
  JFT_SECTION_GUIDES,
  type JftSectionId,
} from "@/data/jftBasicData";
import { JFT_COUPON_TABLE_ITEMS } from "@/data/jftPdfPackKaiwaDokkai";
import { NIHONGO_CHALLENGE_LESSONS } from "@/data/nihongoChallengeData";
import { addUserXpCloud } from "@/lib/accountSync";

const IRODORI_DONE_KEY = "ai_sensei_irodori_done_v1";

function speakJapanese(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = 0.88;
  window.speechSynthesis.speak(utter);
}

export default function JftBasicPage() {
  const [mode, setMode] = useState<"irodori" | "challenge" | "marugoto" | "materi" | "latihan" | "trial_irodori" | "cbt">("irodori");

  // Irodori 36-lesson state
  const [irodoriBook, setIrodoriBook] = useState<"A2-1" | "A2-2">("A2-1");
  const [irodoriQuery, setIrodoriQuery] = useState("");
  const [selectedLessonId, setSelectedLessonId] = useState(IRODORI_A2_LESSONS[0].id);
  const [doneLessons, setDoneLessons] = useState<string[]>([]);

  // JFT 4-section & practice state
  const [section, setSection] = useState<JftSectionId>("moji_goi");
  const [packFilter, setPackFilter] = useState<"all" | "core" | "pdf1" | "pdf2" | "pdf3" | "pdf4">("all");
  const [visibleLimit, setVisibleLimit] = useState<number>(15);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [showScripts, setShowScripts] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(IRODORI_DONE_KEY);
      if (raw) setDoneLessons(JSON.parse(raw) as string[]);
    } catch {
      // ignore
    }
  }, []);

  const toggleLessonDone = (lessonId: string) => {
    setDoneLessons((prev) => {
      const exists = prev.includes(lessonId);
      const next = exists ? prev.filter((id) => id !== lessonId) : [...prev, lessonId];
      try {
        window.localStorage.setItem(IRODORI_DONE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      if (!exists) void addUserXpCloud(10);
      return next;
    });
  };

  const filteredIrodori = useMemo(() => {
    return IRODORI_A2_LESSONS.filter((l) => {
      if (l.book !== irodoriBook) return false;
      if (!irodoriQuery.trim()) return true;
      const q = irodoriQuery.toLowerCase();
      return (
        l.topicId.toLowerCase().includes(q) ||
        l.titleJa.includes(q) ||
        l.titleId.toLowerCase().includes(q) ||
        l.canDo.toLowerCase().includes(q) ||
        l.grammarFocus.some((g) => g.toLowerCase().includes(q))
      );
    });
  }, [irodoriBook, irodoriQuery]);

  const activeLesson =
    filteredIrodori.find((l) => l.id === selectedLessonId) ??
    filteredIrodori[0] ??
    IRODORI_A2_LESSONS[0];

  const activeGuide = useMemo(
    () => JFT_SECTION_GUIDES.find((g) => g.id === section) ?? JFT_SECTION_GUIDES[0],
    [section]
  );

  const sectionQuestions = useMemo(
    () =>
      JFT_PRACTICE_QUESTIONS.filter((q) => {
        if (q.section !== section) return false;
        const isPdf1 = q.id.startsWith("jft-pdf-");
        const isPdf2 = q.id.startsWith("jft-pdf2-");
        const isPdf3 = q.id.startsWith("jft-pdf3-");
        const isPdf4 = q.id.startsWith("jft-pdf4-");
        if (packFilter === "pdf1") return isPdf1;
        if (packFilter === "pdf2") return isPdf2;
        if (packFilter === "pdf3") return isPdf3;
        if (packFilter === "pdf4") return isPdf4;
        if (packFilter === "core") return !isPdf1 && !isPdf2 && !isPdf3 && !isPdf4;
        return true;
      }),
    [section, packFilter]
  );

  useEffect(() => {
    setVisibleLimit(15);
  }, [section, packFilter]);

  const handleCheckQuestion = (qId: string, correctAnswer: string) => {
    if (!answers[qId] || revealed[qId]) return;
    setRevealed((prev) => ({ ...prev, [qId]: true }));
    if (answers[qId] === correctAnswer) {
      void addUserXpCloud(15);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl border border-[#192741]/10 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#08665B]/12 px-3 py-1 text-xs font-bold text-[#08665B]">
              <Compass className="h-3.5 w-3.5" /> Irodori A2 (36 Bab) + Nihongo Challenge (310 Kanji) · JFT-Basic &amp; SSW 1
            </span>
            <h1 className="mt-2.5 text-2xl font-bold text-[#192741]">
              Materi &amp; Pembahasan JFT-Basic (Irodori A2 + Nihongo Challenge)
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-[#192741]/70">
              Kurikulum lengkap <strong>36 Bab Irodori A2-1 &amp; A2-2</strong>,{" "}
              <strong>{NIHONGO_CHALLENGE_LESSONS.length} Bab Nihongo Challenge Kanji N5–N4 (310 Kanji)</strong>,
              strategi 4 bagian ujian, dan{" "}
              <strong>{JFT_PRACTICE_QUESTIONS.length} soal pembahasan</strong> lengkap dengan audio Choukai.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-xl bg-[#FAF8F3] p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => setMode("irodori")}
              className={`rounded-lg px-3.5 py-2 transition ${
                mode === "irodori"
                  ? "bg-[#08665B] text-white shadow-xs"
                  : "text-[#192741]/70 hover:text-[#192741]"
              }`}
            >
              Irodori A2 (36 Bab)
            </button>
            <button
              type="button"
              onClick={() => setMode("challenge")}
              className={`rounded-lg px-3.5 py-2 transition ${
                mode === "challenge"
                  ? "bg-[#08665B] text-white shadow-xs"
                  : "text-[#192741]/70 hover:text-[#192741]"
              }`}
            >
              Nihongo Challenge (310 Kanji)
            </button>
            <button
              type="button"
              onClick={() => setMode("marugoto")}
              className={`rounded-lg px-3.5 py-2 transition ${
                mode === "marugoto"
                  ? "bg-[#08665B] text-white shadow-xs"
                  : "text-[#192741]/70 hover:text-[#192741]"
              }`}
            >
              Marugoto Kanji (494 Kata)
            </button>
            <button
              type="button"
              onClick={() => setMode("materi")}
              className={`rounded-lg px-3.5 py-2 transition ${
                mode === "materi"
                  ? "bg-[#08665B] text-white shadow-xs"
                  : "text-[#192741]/70 hover:text-[#192741]"
              }`}
            >
              4 Bagian JFT
            </button>
            <button
              type="button"
              onClick={() => setMode("latihan")}
              className={`rounded-lg px-3.5 py-2 transition ${
                mode === "latihan"
                  ? "bg-[#08665B] text-white shadow-xs"
                  : "text-[#192741]/70 hover:text-[#192741]"
              }`}
            >
              Latihan ({JFT_PRACTICE_QUESTIONS.length} Soal)
            </button>
            <button
              type="button"
              onClick={() => setMode("trial_irodori")}
              className={`rounded-lg px-3.5 py-2 transition ${
                mode === "trial_irodori"
                  ? "bg-[#08665B] text-white shadow-xs"
                  : "bg-[#08665B]/10 text-[#08665B] hover:bg-[#08665B]/20"
              }`}
            >
              Trial Exam Irodori (60 Soal)
            </button>
            <button
              type="button"
              onClick={() => setMode("cbt")}
              className={`rounded-lg px-3.5 py-2 transition ${
                mode === "cbt"
                  ? "bg-[#CC785C] text-white shadow-xs"
                  : "bg-[#CC785C]/12 text-[#A9583E] hover:bg-[#CC785C]/20"
              }`}
            >
              Simulasi CBT (60 Soal · 250 Poin)
            </button>
          </div>
        </div>
      </div>

      {/* MODE 1D: SIMULASI CBT RESMI JFT-BASIC (60 SOAL · 60 MENIT · SKOR 250) */}
      {mode === "cbt" && <JftCbtSimulator />}

      {/* MODE 1E: TRIAL EXAM IRODORI TERPISAH (60 SOAL · 4 BAGIAN · AUDIO TTS) */}
      {mode === "trial_irodori" && <JftIrodoriTrialPanel />}

      {/* QWEN-SVG ANIMATED SITUATION SCENES (Visible outside CBT & Trial Exam mode) */}
      {mode !== "cbt" && mode !== "trial_irodori" && <QwenSvgSceneGallery category="jft" />}

      {/* MODE 1B: NIHONGO CHALLENGE KANJI N5-N4 (31 BAB · 310 KANJI) */}
      {mode === "challenge" && <NihongoChallengePanel />}

      {/* MODE 1C: MARUGOTO KANJI WORD LIST (494 KATA · A1–B1) */}
      {mode === "marugoto" && <MarugotoKanjiPanel />}

      {/* MODE 1: KURIKULUM IRODORI A2 (36 BAB LENGKAP) */}
      {mode === "irodori" && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#192741]/10 bg-white p-3.5 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setIrodoriBook("A2-1")}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  irodoriBook === "A2-1"
                    ? "bg-[#08665B] text-white"
                    : "bg-[#FAF8F3] text-[#192741]/75 hover:text-[#192741]"
                }`}
              >
                Irodori Elementary 1 / A2-1 (Bab 1–18)
              </button>
              <button
                type="button"
                onClick={() => setIrodoriBook("A2-2")}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  irodoriBook === "A2-2"
                    ? "bg-[#08665B] text-white"
                    : "bg-[#FAF8F3] text-[#192741]/75 hover:text-[#192741]"
                }`}
              >
                Irodori Elementary 2 / A2-2 (Bab 1–18)
              </button>
              <span className="rounded-full bg-[#08665B]/10 px-3 py-1 text-xs font-bold text-[#08665B]">
                Selesai: {doneLessons.length} / {IRODORI_A2_LESSONS.length} Bab
              </span>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#192741]/45" />
              <input
                type="text"
                value={irodoriQuery}
                onChange={(e) => setIrodoriQuery(e.target.value)}
                placeholder="Cari topik, bab, atau pola..."
                className="w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] py-2 pr-3 pl-9 text-xs text-[#192741] outline-none focus:border-[#08665B]"
              />
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
            {/* Left Lesson List */}
            <div className="flex max-h-[76vh] flex-col gap-2 overflow-y-auto pr-1">
              {filteredIrodori.map((lesson) => {
                const isSelected = lesson.id === activeLesson.id;
                const isDone = doneLessons.includes(lesson.id);
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => setSelectedLessonId(lesson.id)}
                    className={`rounded-2xl border p-3.5 text-left transition ${
                      isSelected
                        ? "border-[#08665B] bg-[#08665B] text-white shadow-xs"
                        : "border-[#192741]/12 bg-white text-[#192741] hover:border-[#08665B]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[10px] font-bold">
                      <span
                        className={`rounded-full px-2 py-0.5 ${
                          isSelected
                            ? "bg-white/20 text-white"
                            : "bg-[#FAF8F3] text-[#08665B]"
                        }`}
                      >
                        {lesson.book} · Bab {lesson.lessonNumber}
                      </span>
                      <span className={isSelected ? "text-white/85" : "text-[#192741]/55"}>
                        {isDone ? "✓ Selesai" : lesson.topicId}
                      </span>
                    </div>
                    <div className="mt-1.5 text-sm font-bold">{lesson.titleJa}</div>
                    <div
                      className={`mt-0.5 text-xs ${
                        isSelected ? "text-white/85" : "text-[#192741]/65"
                      }`}
                    >
                      {lesson.titleId}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Lesson Detail */}
            <div className="rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#08665B]/12 px-3 py-1 text-xs font-bold text-[#08665B]">
                    Irodori {activeLesson.book} · Bab {activeLesson.lessonNumber}
                  </span>
                  <span className="rounded-full bg-[#FAF8F3] px-3 py-1 text-xs font-semibold text-[#192741]/70">
                    Topik: {activeLesson.topicId}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleLessonDone(activeLesson.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    doneLessons.includes(activeLesson.id)
                      ? "bg-[#08665B] text-white"
                      : "border border-[#08665B] text-[#08665B] hover:bg-[#08665B]/10"
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {doneLessons.includes(activeLesson.id)
                    ? "Bab Selesai (+10 XP)"
                    : "Tandai Bab Selesai"}
                </button>
              </div>

              <div className="mt-4 flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold text-[#192741]">{activeLesson.titleJa}</h2>
                  <p className="mt-1 text-sm font-semibold text-[#08665B]">
                    {activeLesson.titleId}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => speakJapanese(activeLesson.titleJa)}
                  className="shrink-0 rounded-xl border border-[#192741]/12 bg-[#FAF8F3] p-2.5 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                  title="Dengar judul bab"
                >
                  <Volume2 className="h-5 w-5" />
                </button>
              </div>

              {/* Can-Do Target */}
              <div className="mt-4 rounded-2xl bg-[#08665B]/5 p-4">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#08665B]">
                  <GraduationCap className="h-4 w-4" /> Target Can-Do (Kompetensi Nyata)
                </div>
                <p className="mt-1 text-sm text-[#192741]/90">{activeLesson.canDo}</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {activeLesson.grammarFocus.map((gf) => (
                    <span
                      key={gf}
                      className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-[#192741] shadow-2xs"
                    >
                      {gf}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Phrases with Audio */}
              <div className="mt-5">
                <div className="text-xs font-bold uppercase tracking-wide text-[#192741]/60">
                  Ungkapan Kunci &amp; Audio Pelafalan
                </div>
                <div className="mt-2.5 space-y-2.5">
                  {activeLesson.keyPhrases.map((p, idx) => (
                    <div
                      key={idx}
                      className="flex items-start justify-between gap-3 rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-4"
                    >
                      <div>
                        <div className="text-base font-bold text-[#192741]">{p.ja}</div>
                        <div className="mt-0.5 text-xs text-[#192741]/60">{p.reading}</div>
                        <div className="mt-1 text-xs font-semibold text-[#08665B]">{p.id}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakJapanese(p.ja)}
                        className="shrink-0 rounded-xl bg-white p-2 text-[#08665B] shadow-2xs hover:bg-[#08665B] hover:text-white"
                        title="Putar audio"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* JFT-Basic Exam Tip */}
              <div className="mt-5 rounded-2xl border border-[#E77960]/30 bg-[#E77960]/8 p-4">
                <div className="text-xs font-bold text-[#b8462c]">
                  Tips Ujian JFT-Basic untuk Bab Ini
                </div>
                <p className="mt-1 text-sm leading-relaxed text-[#192741]/90">
                  {activeLesson.jftTip}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4 Official Section Selector for Mode 2 & 3 */}
      {(mode === "materi" || mode === "latihan") && (
        <div className="grid gap-2 sm:grid-cols-4">
          {JFT_SECTION_GUIDES.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setSection(g.id)}
              className={`rounded-2xl border p-3 text-left transition ${
                section === g.id
                  ? "border-[#08665B] bg-[#08665B] text-white shadow-xs"
                  : "border-[#192741]/12 bg-white text-[#192741] hover:border-[#08665B]/40"
              }`}
            >
              <div className="text-xs font-bold">{g.title}</div>
              <div
                className={`mt-0.5 text-[11px] ${
                  section === g.id ? "text-white/80" : "text-[#192741]/60"
                }`}
              >
                {g.jpTitle}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* MODE 2: STRATEGI 4 BAGIAN JFT */}
      {mode === "materi" && (
        <div className="space-y-5">
        <div className="rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wide text-[#08665B]">
            {activeGuide.jpTitle}
          </div>
          <h2 className="mt-1 text-xl font-bold text-[#192741]">{activeGuide.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#192741]/85">{activeGuide.summary}</p>

          <div className="mt-4 rounded-2xl border border-[#E77960]/30 bg-[#E77960]/8 p-4">
            <div className="text-xs font-bold text-[#b8462c]">Strategi Lulus JFT-Basic</div>
            <p className="mt-1 text-sm leading-relaxed text-[#192741]/90">
              {activeGuide.strategyTip}
            </p>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {activeGuide.expressions.map((ex) => (
              <div
                key={ex.ja}
                className="rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-base font-bold text-[#192741]">{ex.ja}</div>
                    <div className="text-xs text-[#192741]/60">{ex.reading}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakJapanese(ex.ja)}
                    className="rounded-xl bg-white p-2 text-[#08665B] shadow-2xs hover:bg-[#08665B] hover:text-white"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-2 text-sm font-bold text-[#08665B]">{ex.id}</div>
                <p className="mt-1 text-xs leading-relaxed text-[#192741]/70">{ex.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={() => setMode("latihan")}
              className="inline-flex items-center gap-2 rounded-xl bg-[#08665B] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#065249]"
            >
              <BookOpenCheck className="h-4 w-4" /> Latih Soal Bagian Ini →
            </button>
          </div>
        </div>

        {/* Rangkuman Lengkap Sesi 2: Tips, 16 Grammar Inti & 12 Expression */}
        <JftSession2SummaryPanel />
        </div>
      )}

      {/* MODE 3: LATIHAN & PEMBAHASAN */}
      {mode === "latihan" && (
        <div className="space-y-4">
          {/* Pack Filter & Counter */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#192741]/10 bg-white px-4 py-3 text-xs">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "all", label: "Semua Soal" },
                  { id: "pdf1", label: "Paket PDF 1 (132)" },
                  { id: "pdf2", label: "Paket PDF 2 (131)" },
                  { id: "pdf3", label: "Paket PDF 3 (50)" },
                  { id: "pdf4", label: "Paket Kisi-Kisi 4 (36)" },
                  { id: "core", label: "Paket Inti (49)" },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setPackFilter(f.id)}
                  className={`rounded-lg px-3 py-1.5 font-bold transition ${
                    packFilter === f.id
                      ? "bg-[#08665B] text-white"
                      : "bg-[#FAF8F3] text-[#192741]/70 hover:text-[#192741]"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <span className="font-semibold text-[#192741]/65">
              Menampilkan {Math.min(visibleLimit, sectionQuestions.length)} dari{" "}
              {sectionQuestions.length} soal di bagian ini
            </span>
          </div>

          {sectionQuestions.slice(0, visibleLimit).map((q, idx) => {
            const picked = answers[q.id];
            const isRevealed = Boolean(revealed[q.id]);
            const isCorrect = isRevealed && picked === q.correctAnswer;

            return (
              <div
                key={q.id}
                className="rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="rounded-full bg-[#08665B]/10 px-3 py-1 font-bold text-[#08665B]">
                    Soal {idx + 1} · {q.situation}
                  </span>
                  <span className="text-[#192741]/55">{activeGuide.jpTitle}</span>
                </div>

                {q.visualEmoji && (
                  <div className="mt-4 flex items-center gap-4 rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white text-3xl shadow-xs">
                      {q.visualEmoji}
                    </div>
                    <div className="text-xs leading-relaxed text-[#192741]/80">
                      <p className="font-bold text-[#08665B]">Ilustrasi Soal</p>
                      <p className="mt-0.5">{q.visualCaptionId}</p>
                    </div>
                  </div>
                )}

                {q.showCouponTable && (
                  <div className="mt-4 rounded-2xl border border-[#192741]/15 bg-[#FAF8F3] p-3">
                    <p className="mb-2 text-xs font-bold text-[#192741]">
                      Tabel Kupon Diskon Supermarket (①–⑮)
                    </p>
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-5">
                      {JFT_COUPON_TABLE_ITEMS.map((c) => (
                        <div
                          key={c.num}
                          className="rounded-xl border border-[#192741]/10 bg-white p-2 text-[11px]"
                        >
                          <div className="flex items-center justify-between font-bold text-[#08665B]">
                            <span>{c.num}</span>
                            <span className="text-[10px] text-[#192741]/60">{c.period}</span>
                          </div>
                          <p className="mt-0.5 font-bold text-[#192741]">{c.item}</p>
                          <p className="text-[10px] text-[#b8462c] font-semibold">{c.discount}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {q.audioScriptJa && (
                  <div className="mt-4 rounded-2xl border border-[#08665B]/20 bg-[#08665B]/5 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => speakJapanese(q.audioScriptJa!)}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white hover:bg-[#065249]"
                      >
                        <Volume2 className="h-4 w-4" /> Putar Audio Choukai (ja-JP)
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setShowScripts((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#192741]/70 hover:text-[#08665B]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        {showScripts[q.id] ? "Sembunyikan Skrip" : "Lihat Skrip Audio"}
                      </button>
                    </div>
                    {showScripts[q.id] && (
                      <p className="mt-3 rounded-xl bg-white p-3 text-sm leading-relaxed text-[#192741]">
                        {q.audioScriptJa}
                      </p>
                    )}
                  </div>
                )}

                {q.contextJa && (
                  <div className="mt-4 rounded-2xl bg-[#FAF8F3] p-4">
                    <div className="whitespace-pre-line text-base font-bold leading-relaxed text-[#192741]">
                      {q.contextJa}
                    </div>
                    {q.contextReading && (
                      <div className="mt-1 text-xs text-[#192741]/60">{q.contextReading}</div>
                    )}
                  </div>
                )}

                <p className="mt-4 text-sm font-semibold text-[#08665B]">{q.promptId}</p>

                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt) => {
                    const isSelected = picked === opt;
                    let cls =
                      "border-[#192741]/12 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/50";
                    if (isRevealed && opt === q.correctAnswer) {
                      cls = "border-[#08665B] bg-[#08665B]/12 text-[#08665B]";
                    } else if (isRevealed && isSelected && opt !== q.correctAnswer) {
                      cls = "border-[#E77960] bg-[#E77960]/12 text-[#b8462c]";
                    } else if (isSelected) {
                      cls = "border-[#08665B] bg-[#08665B] text-white";
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={isRevealed}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                        className={`rounded-xl border-2 px-4 py-3 text-left text-sm font-bold transition ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {!isRevealed ? (
                  <button
                    type="button"
                    disabled={!picked}
                    onClick={() => handleCheckQuestion(q.id, q.correctAnswer)}
                    className="mt-4 rounded-xl bg-[#08665B] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#065249] disabled:opacity-40"
                  >
                    Periksa &amp; Buka Pembahasan
                  </button>
                ) : (
                  <div
                    className={`mt-4 rounded-2xl border p-4 text-xs leading-relaxed ${
                      isCorrect
                        ? "border-[#08665B]/30 bg-[#08665B]/8"
                        : "border-[#E77960]/35 bg-[#E77960]/10"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-sm font-bold">
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-[#08665B]" />
                          <span className="text-[#08665B]">Benar! (+15 XP)</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4 text-[#c9563c]" />
                          <span className="text-[#c9563c]">
                            Belum tepat · Kunci: {q.correctAnswer}
                          </span>
                        </>
                      )}
                    </div>
                    <p className="mt-2 text-[#192741]">{q.explanationId}</p>
                    <p className="mt-1.5 text-[#192741]/70">
                      <strong>Catatan jebakan:</strong> {q.distractorNote}
                    </p>
                  </div>
                )}
              </div>
            );
          })}

          {visibleLimit < sectionQuestions.length && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setVisibleLimit((prev) => prev + 15)}
                className="rounded-xl border border-[#08665B]/30 bg-white px-6 py-3 text-xs font-bold text-[#08665B] shadow-xs hover:bg-[#08665B] hover:text-white transition"
              >
                Tampilkan 15 Soal Berikutnya ({sectionQuestions.length - visibleLimit} tersisa)
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
