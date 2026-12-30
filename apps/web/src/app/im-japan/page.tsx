"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ListChecks,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  HardHat,
  Lightbulb,
  MessageSquareText,
  Plane,
  RotateCcw,
  ShieldAlert,
  Volume2,
  XCircle,
} from "lucide-react";
import {
  IM_AISATSU_LIST,
  IM_HORENSO_SCENARIOS,
  IM_SAFETY_VOCAB,
} from "@/data/imJapanAisatsuSafety";
import {
  IM_FUKUSHUU_QUIZ,
  IM_JAPAN_CHAPTERS,
  IM_PHASE_GROUPS,
} from "@/data/imJapanCurriculum";
import { QwenSvgSceneGallery } from "@/components/QwenSvgSceneGallery";
import { ImJapanSelection } from "@/components/ImJapanSelection";
import { ImJapanPractice } from "@/components/ImJapanPractice";
import type { Subject } from "@/lib/imJapanPractice";
import { useLearning } from "@/components/LearningProvider";
import { recordMistake } from "@/lib/mistakeNotebook";
import type { ImPhaseGroup } from "@/types/imJapan";

type ActiveTab = "seleksi" | "latihan" | "kyoukasho" | "aisatsu" | "k3_horenso" | "evaluasi";

const COMPLETED_KEY = "ai_sensei_im_japan_completed_chapters_v1";

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const clean = text.replace(/（[^）]*）/g, "").replace(/\([^)]*\)/g, "");
  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = "ja-JP";
  utter.rate = 0.88;
  window.speechSynthesis.speak(utter);
}

export default function ImJapanPage() {
  const learning = useLearning();
  const [tab, setTab] = useState<ActiveTab>("seleksi");
  const [subject, setSubject] = useState<Subject>("math");
  const [inExam, setInExam] = useState(false);
  useEffect(() => {
    const link = new URLSearchParams(window.location.search).get("latihan");
    if (link === "wawancara" || link === "psikotes") {
      setSubject(link === "wawancara" ? "interview" : "psych");
      setTab("latihan");
    }
  }, []);
  function changeTab(next: ActiveTab) {
    if (next === tab) return;
    if (inExam && !window.confirm("Keluar dari latihan? Jawaban sesi ini akan hilang.")) return;
    setInExam(false);
    setTab(next);
  }
  const [selectedPhase, setSelectedPhase] = useState<ImPhaseGroup>(IM_PHASE_GROUPS[0]);
  const [chapterNum, setChapterNum] = useState<number>(1);
  const [completedChapters, setCompletedChapters] = useState<number[]>([]);
  const [chapterQuizAns, setChapterQuizAns] = useState<Record<string, number>>({});

  // Aisatsu & K3 filters
  const [aisatsuCat, setAisatsuCat] = useState<string>("Semua");
  const [safetyCat, setSafetyCat] = useState<string>("Semua");

  // Evaluasi Fukushuu state
  const [evalIdx, setEvalIdx] = useState<number>(0);
  const [evalSelected, setEvalSelected] = useState<number | null>(null);
  const [evalSubmitted, setEvalSubmitted] = useState<boolean>(false);
  const [evalScore, setEvalScore] = useState<number>(0);
  const [evalFinished, setEvalFinished] = useState<boolean>(false);

  useEffect(() => {
    let localNums: number[] = [];
    try {
      const raw = learning.getItem(COMPLETED_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          localNums = parsed.filter((n) => typeof n === "number");
          setCompletedChapters(localNums);
        }
      }
    } catch {
      // ignore storage errors
    }

  }, [learning]);

  const chaptersInPhase = useMemo(
    () => IM_JAPAN_CHAPTERS.filter((c) => c.phase === selectedPhase),
    [selectedPhase]
  );

  const activeChapter =
    IM_JAPAN_CHAPTERS.find((c) => c.chapter === chapterNum) ?? IM_JAPAN_CHAPTERS[0];

  const markChapterDone = (num: number) => {
    if (completedChapters.includes(num)) return;
    const next = [...completedChapters, num];
    learning.setItem(COMPLETED_KEY, JSON.stringify(next));
    learning.addXp(20);
    setCompletedChapters(next);
  };

  const handleSelectPhase = (phase: ImPhaseGroup) => {
    setSelectedPhase(phase);
    const first = IM_JAPAN_CHAPTERS.find((c) => c.phase === phase);
    if (first) setChapterNum(first.chapter);
  };

  const filteredAisatsu = useMemo(
    () =>
      aisatsuCat === "Semua"
        ? IM_AISATSU_LIST
        : IM_AISATSU_LIST.filter((a) => a.category === aisatsuCat),
    [aisatsuCat]
  );

  const filteredSafety = useMemo(
    () =>
      safetyCat === "Semua"
        ? IM_SAFETY_VOCAB
        : IM_SAFETY_VOCAB.filter((s) => s.category === safetyCat),
    [safetyCat]
  );

  const currentEvalQ = IM_FUKUSHUU_QUIZ[evalIdx] ?? IM_FUKUSHUU_QUIZ[0];
  const evalIsCorrect = evalSubmitted && evalSelected === currentEvalQ.answerIndex;

  const handleSubmitEval = () => {
    if (evalSelected === null || evalSubmitted) return;
    setEvalSubmitted(true);
    if (evalSelected === currentEvalQ.answerIndex) {
      setEvalScore((s) => s + 1);
    } else {
      recordMistake(learning, {
        id: `im-japan-${currentEvalQ.id}`,
        source: "belajar",
        jlptLevel: 5,
        categoryLabel: "IM Japan Pra-Pemberangkatan",
        promptJa: currentEvalQ.prompt,
        options: currentEvalQ.options,
        correctAnswer: currentEvalQ.options[currentEvalQ.answerIndex] ?? "",
        lastWrongAnswer: currentEvalQ.options[evalSelected] ?? "",
        explanationId: currentEvalQ.explanationId,
      });
    }
  };

  const handleNextEval = () => {
    if (evalIdx + 1 >= IM_FUKUSHUU_QUIZ.length) {
      setEvalFinished(true);
      learning.addXp(35);
      return;
    }
    setEvalIdx((i) => i + 1);
    setEvalSelected(null);
    setEvalSubmitted(false);
  };

  const resetEval = () => {
    setEvalIdx(0);
    setEvalSelected(null);
    setEvalSubmitted(false);
    setEvalScore(0);
    setEvalFinished(false);
  };

  const progressPct = Math.round((completedChapters.length / IM_JAPAN_CHAPTERS.length) * 100);

  return (
    <div className="space-y-6">
      {/* Hero Header (DESIGN.md warm cream + terracotta editorial) */}
      <section id="im-japan-menu" className="scroll-mt-20 rounded-3xl border border-[#E6DFD8] bg-[#FAF9F5] p-6 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#CC785C]/30 bg-[#CC785C]/10 px-3 py-1 text-xs font-semibold text-[#A9583E]">
              <Plane className="h-3.5 w-3.5" />
              Program Pemagangan IM Japan
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
              {tab === "seleksi" ? "Pendaftaran dan seleksi IM Japan" : tab === "latihan" ? "Latihan seleksi IM Japan" : "Kyoukasho Bahasa Jepang Dasar — Siap Berangkat"}
            </h1>
            <p className="text-sm leading-relaxed text-[#3D3D3A]">
              {tab === "seleksi"
                ? "Cek jadwal daerah, siapkan berkas dan pelajari tahapan tes. Pendaftaran dilakukan melalui portal IM Japan dan kanal yang ditunjuk panitia daerah."
                : tab === "latihan" ? "Coba soal matematika dan bahasa Jepang, cek target fisik, lalu berlatih wawancara dan psikotes."
                : "Pelajari bab 1–25, aisatsu, pola kalimat kerja, K3, 5S dan laporan Horenso. Uji pemahaman melalui evaluasi Pengulangan."}
            </p>
          </div>

          <div className="min-w-[200px] rounded-2xl border border-[#E6DFD8] bg-[#F5F0E8] p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-[#3D3D3A]">
              <span>Progres Kyoukasho</span>
              <span className="text-[#08665B]">
                {completedChapters.length}/{IM_JAPAN_CHAPTERS.length} Bab
              </span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#E6DFD8]">
              <div
                className="h-full rounded-full bg-[#CC785C] transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <p className="mt-2 text-[11px] text-[#6C6A64]">
              Target belajar di AI Sensei · Bab 1–25 dan skor latihan ≥ 80%.
            </p>
          </div>
        </div>

        {/* Mode Tabs */}
        <div className="mt-5 flex flex-wrap gap-2">
          {(
            [
              { id: "seleksi", label: "Pendaftaran & Seleksi", icon: ClipboardCheck },
              { id: "latihan", label: "Latihan Seleksi", icon: ListChecks },
              { id: "kyoukasho", label: "Kyoukasho Bab 1–25", icon: BookOpen },
              { id: "aisatsu", label: `Salam dan Sapaan & Etika (${IM_AISATSU_LIST.length})`, icon: MessageSquareText },
              { id: "k3_horenso", label: "K3, 5S & Horenso", icon: HardHat },
              { id: "evaluasi", label: `Tes Evaluasi (${IM_FUKUSHUU_QUIZ.length} Soal)`, icon: ClipboardCheck },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                aria-pressed={active}
                type="button"
                onClick={() => changeTab(t.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                  active
                    ? "bg-[#CC785C] text-white shadow-xs"
                    : "border border-[#E6DFD8] bg-white text-[#3D3D3A] hover:bg-[#F5F0E8]"
                }`}
              >
                <Icon className="h-4 w-4" />
                {t.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* QWEN-SVG ANIMATED SITUATION SCENES (Visible outside evaluation test) */}
      {tab === "latihan" && <ImJapanPractice subject={subject} onSubject={setSubject} onExam={setInExam} inExam={inExam} />}
      {tab === "seleksi" && <ImJapanSelection onPractice={chosen=>{
        setSubject(chosen);
        setTab("latihan");
        document.getElementById("im-japan-menu")?.scrollIntoView();
      }} onStudy={() => {
        setTab("kyoukasho");
        document.getElementById("im-japan-menu")?.scrollIntoView();
      }} />}
      {tab !== "evaluasi" && tab !== "seleksi" && tab !== "latihan" && <QwenSvgSceneGallery category="im_japan" />}

      {/* TAB 1: KYOUKASHO BAB 1–25 */}
      {tab === "kyoukasho" && (
        <div className="space-y-5">
          {/* Phase Picker */}
          <div className="flex flex-wrap gap-2">
            {IM_PHASE_GROUPS.map((phase) => (
              <button
                key={phase}
                type="button"
                onClick={() => handleSelectPhase(phase)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  selectedPhase === phase
                    ? "bg-[#141413] text-[#FAF9F5]"
                    : "border border-[#E6DFD8] bg-white text-[#3D3D3A] hover:bg-[#F5F0E8]"
                }`}
              >
                {phase}
              </button>
            ))}
          </div>

          {/* Chapter Buttons in Phase */}
          <div className="grid gap-2 sm:grid-cols-5">
            {chaptersInPhase.map((ch) => {
              const isSelected = ch.chapter === activeChapter.chapter;
              const isDone = completedChapters.includes(ch.chapter);
              return (
                <button
                  key={ch.chapter}
                  type="button"
                  onClick={() => setChapterNum(ch.chapter)}
                  className={`flex flex-col items-start rounded-2xl border p-3 text-left transition ${
                    isSelected
                      ? "border-[#CC785C] bg-[#FAF9F5] ring-2 ring-[#CC785C]/25"
                      : "border-[#E6DFD8] bg-white hover:bg-[#F5F0E8]/60"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wide text-[#A9583E]">
                      Bab {ch.chapter}
                    </span>
                    {isDone && <CheckCircle2 className="h-4 w-4 text-[#08665B]" />}
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs font-semibold text-[#141413]">
                    {ch.titleId.replace(/^Bab \d+:\s*/, "")}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Chapter Detail */}
          <article className="space-y-6 rounded-3xl border border-[#E6DFD8] bg-white p-6 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#EBE6DF] pb-4">
              <div>
                <p className="text-xs font-semibold text-[#A9583E]">{activeChapter.titleJa}</p>
                <h2 className="mt-1 text-xl font-bold text-[#141413]">{activeChapter.titleId}</h2>
                <p className="mt-1 text-sm text-[#3D3D3A]">{activeChapter.goalId}</p>
              </div>
              <button
                type="button"
                onClick={() => markChapterDone(activeChapter.chapter)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  completedChapters.includes(activeChapter.chapter)
                    ? "bg-[#08665B]/12 text-[#08665B]"
                    : "bg-[#08665B] text-white hover:bg-[#065249]"
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {completedChapters.includes(activeChapter.chapter)
                  ? "Bab Selesai (+20 XP)"
                  : "Tandai Bab Selesai"}
              </button>
            </div>

            {/* Patterns */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-[#141413]">Pola Kalimat Utama (Bunkei)</h3>
              <div className="grid gap-3 md:grid-cols-2">
                {activeChapter.patterns.map((p, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-4 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-[#141413]">{p.pattern}</p>
                        <p className="text-xs font-medium text-[#A9583E]">{p.meaningId}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakJa(p.exampleJa)}
                        className="rounded-lg border border-[#E6DFD8] bg-white p-1.5 text-[#3D3D3A] hover:bg-[#F5F0E8]"
                        title="Dengarkan contoh kalimat"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="rounded-xl bg-white p-3 text-xs border border-[#EBE6DF]">
                      <p className="font-semibold text-[#141413]">{p.exampleJa}</p>
                      <p className="text-[#6C6A64]">{p.exampleReading}</p>
                      <p className="mt-1 text-[#3D3D3A]">{p.exampleId}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Workplace Vocab */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-[#141413]">Kosakata Wajib Bab {activeChapter.chapter}</h3>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
                {activeChapter.vocab.map((v, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => speakJa(v.ja)}
                    className="flex flex-col items-start rounded-2xl border border-[#E6DFD8] bg-[#F5F0E8]/60 p-3 text-left transition hover:border-[#CC785C]"
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="text-sm font-bold text-[#141413]">{v.ja}</span>
                      <Volume2 className="h-3.5 w-3.5 text-[#6C6A64]" />
                    </div>
                    <span className="text-[11px] text-[#6C6A64]">{v.reading} ({v.romaji})</span>
                    <span className="mt-1 text-xs font-medium text-[#3D3D3A]">{v.id}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Dialogue */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-[#141413]">
                Percakapan Lapangan: {activeChapter.dialogueTitle}
              </h3>
              <div className="space-y-2 rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-4">
                {activeChapter.dialogue.map((line, idx) => (
                  <div
                    key={idx}
                    className="flex items-start justify-between gap-3 rounded-xl bg-white p-3 border border-[#EBE6DF]"
                  >
                    <div className="space-y-0.5 text-xs">
                      <span className="inline-block rounded-md bg-[#F5F0E8] px-2 py-0.5 text-[11px] font-bold text-[#A9583E]">
                        {line.speaker}
                      </span>
                      <p className="pt-1 text-sm font-semibold text-[#141413]">{line.ja}</p>
                      <p className="text-[#6C6A64]">{line.reading}</p>
                      <p className="text-[#3D3D3A]">{line.id}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakJa(line.ja)}
                      className="shrink-0 rounded-lg border border-[#E6DFD8] p-2 text-[#3D3D3A] hover:bg-[#F5F0E8]"
                      title="Putar audio dialog"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Mini Quiz */}
            {activeChapter.quiz.map((q) => {
              const chosen = chapterQuizAns[q.id];
              const answered = chosen !== undefined;
              return (
                <div
                  key={q.id}
                  className="space-y-3 rounded-2xl border border-[#CC785C]/30 bg-[#FAF9F5] p-4"
                >
                  <p className="text-xs font-bold uppercase tracking-wide text-[#A9583E]">
                    Cek Pemahaman Bab {activeChapter.chapter}
                  </p>
                  <p className="text-sm font-semibold text-[#141413]">{q.prompt}</p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt, idx) => {
                      const isPicked = chosen === idx;
                      const isRight = idx === q.answerIndex;
                      let cls = "border-[#E6DFD8] bg-white text-[#141413] hover:bg-[#F5F0E8]";
                      if (answered && isRight) {
                        cls = "border-[#08665B] bg-[#08665B]/10 text-[#08665B] font-semibold";
                      } else if (answered && isPicked && !isRight) {
                        cls = "border-red-400 bg-red-50 text-red-700";
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setChapterQuizAns((prev) => ({ ...prev, [q.id]: idx }));
                            if (idx === q.answerIndex) {
                              markChapterDone(activeChapter.chapter);
                            }
                          }}
                          className={`rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <p className="text-xs text-[#3D3D3A]">
                      <strong>Penjelasan:</strong> {q.explanationId}
                    </p>
                  )}
                </div>
              );
            })}

            {/* Field Tip */}
            <div className="flex items-start gap-3 rounded-2xl border border-[#E6DFD8] bg-[#F5F0E8] p-4 text-xs text-[#3D3D3A]">
              <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#A9583E]" />
              <div>
                <p className="font-bold text-[#141413]">Tips Lapangan IM Japan:</p>
                <p className="mt-0.5">{activeChapter.fieldTip}</p>
              </div>
            </div>
          </article>
        </div>
      )}

      {/* TAB 2: AISATSU & ETIKA */}
      {tab === "aisatsu" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {["Semua", "Harian & Asrama", "Kerja & Pabrik", "Izin & Laporan"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setAisatsuCat(cat)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  aisatsuCat === cat
                    ? "bg-[#141413] text-[#FAF9F5]"
                    : "border border-[#E6DFD8] bg-white text-[#3D3D3A] hover:bg-[#F5F0E8]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {filteredAisatsu.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E6DFD8] bg-white p-4 shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-block rounded-full bg-[#F5F0E8] px-2.5 py-0.5 text-[11px] font-semibold text-[#A9583E]">
                      {item.category}
                    </span>
                    <p className="mt-2 text-base font-bold text-[#141413]">{item.ja}</p>
                    <p className="text-xs text-[#6C6A64]">
                      {item.reading} · <em>{item.romaji}</em>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakJa(item.ja)}
                    className="rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] p-2 text-[#3D3D3A] hover:bg-[#F5F0E8]"
                    title="Dengarkan pengucapan"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-3 border-t border-[#EBE6DF] pt-2.5 text-xs">
                  <p className="font-semibold text-[#141413]">{item.idMeaning}</p>
                  <p className="mt-1 text-[#6C6A64]">{item.whenToUse}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: K3, 5S & HORENSO */}
      {tab === "k3_horenso" && (
        <div className="space-y-6">
          {/* Safety & 5S Section */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-lg font-bold text-[#141413]">
                <ShieldAlert className="h-5 w-5 text-[#CC785C]" />
                Kosakata K3 (Anzen), Mesin &amp; Budaya 5S
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {["Semua", "K3 & Keselamatan", "Alat & Mesin", "Aturan Pabrik & 5S"].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSafetyCat(cat)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                      safetyCat === cat
                        ? "bg-[#141413] text-[#FAF9F5]"
                        : "border border-[#E6DFD8] bg-white text-[#3D3D3A] hover:bg-[#F5F0E8]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSafety.map((s) => (
                <div
                  key={s.id}
                  className="rounded-2xl border border-[#E6DFD8] bg-white p-4 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-semibold text-[#A9583E]">{s.category}</span>
                      <p className="mt-1 text-base font-bold text-[#141413]">{s.ja}</p>
                      <p className="text-xs text-[#6C6A64]">
                        {s.reading} ({s.romaji})
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakJa(s.ja)}
                      className="rounded-lg border border-[#E6DFD8] p-1.5 text-[#3D3D3A] hover:bg-[#F5F0E8]"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-2 text-xs font-semibold text-[#141413]">{s.idMeaning}</p>
                  <p className="mt-1 text-xs text-[#6C6A64]">{s.noteId}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Horenso & Japan Daily Life */}
          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#141413]">
              <AlertTriangle className="h-5 w-5 text-[#CC785C]" />
              Skenario HORENSO (報告・連絡・相談) &amp; Kehidupan di Jepang
            </h2>
            <div className="grid gap-3 md:grid-cols-2">
              {IM_HORENSO_SCENARIOS.map((sc) => (
                <div
                  key={sc.id}
                  className="rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-4 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-block rounded-full bg-[#CC785C]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#A9583E]">
                        {sc.pillar}
                      </span>
                      <h3 className="mt-1.5 text-sm font-bold text-[#141413]">{sc.titleId}</h3>
                      <p className="text-xs text-[#6C6A64]">{sc.situationId}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakJa(sc.phraseJa)}
                      className="rounded-xl border border-[#E6DFD8] bg-white p-2 text-[#3D3D3A] hover:bg-[#F5F0E8]"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="rounded-xl border border-[#EBE6DF] bg-white p-3 text-xs">
                    <p className="text-sm font-semibold text-[#141413]">{sc.phraseJa}</p>
                    <p className="text-[#6C6A64]">{sc.phraseReading}</p>
                    <p className="mt-1 text-[#3D3D3A]">{sc.phraseId}</p>
                  </div>
                  <p className="text-xs text-[#3D3D3A]">
                    <strong>Catatan:</strong> {sc.tipId}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 4: TES EVALUASI FUKUSHUU */}
      {tab === "evaluasi" && (
        <section className="rounded-3xl border border-[#E6DFD8] bg-white p-6 shadow-xs">
          {evalFinished ? (
            <div className="space-y-4 text-center py-6">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#08665B]" />
              <h2 className="text-2xl font-bold text-[#141413]">
                Evaluasi Pra-Pemberangkatan Selesai!
              </h2>
              <p className="text-sm text-[#3D3D3A]">
                Skor kamu:{" "}
                <strong className="text-lg text-[#08665B]">
                  {evalScore} / {IM_FUKUSHUU_QUIZ.length} (
                  {Math.round((evalScore / IM_FUKUSHUU_QUIZ.length) * 100)}%)
                </strong>
              </p>
              <p className="mx-auto max-w-md text-xs text-[#6C6A64]">
                {evalScore / IM_FUKUSHUU_QUIZ.length >= 0.8
                  ? "Luar biasa! Kamu sudah mencapai standar kelulusan pra-pemberangkatan (≥ 80%). Lanjutkan latihan JFT-Basic atau wawancara di menu Karier."
                  : "Terus ulangi Bab 1–25, Salam dan Sapaan, dan K3/Horenso. Kesalahanmu sudah dicatat otomatis ke Catatan Kesalahan di halaman Progres."}
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetEval}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#CC785C] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#A9583E]"
                >
                  <RotateCcw className="h-4 w-4" /> Ulangi Tes Evaluasi
                </button>
                <Link
                  href="/jft-basic"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-5 py-2.5 text-xs font-semibold text-[#141413] hover:bg-[#F5F0E8]"
                >
                  Lanjut ke JFT-Basic
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex items-center justify-between text-xs font-semibold text-[#6C6A64]">
                <span>
                  Soal {evalIdx + 1} dari {IM_FUKUSHUU_QUIZ.length}
                </span>
                <span>Skor sementara: {evalScore}</span>
              </div>
              <h2 className="text-base font-bold text-[#141413]">{currentEvalQ.prompt}</h2>
              <div className="grid gap-2.5">
                {currentEvalQ.options.map((opt, idx) => {
                  const picked = evalSelected === idx;
                  const right = idx === currentEvalQ.answerIndex;
                  let cls = "border-[#E6DFD8] bg-[#FAF9F5] text-[#141413] hover:bg-[#F5F0E8]";
                  if (evalSubmitted && right) {
                    cls = "border-[#08665B] bg-[#08665B]/10 text-[#08665B] font-semibold";
                  } else if (evalSubmitted && picked && !right) {
                    cls = "border-red-400 bg-red-50 text-red-700";
                  } else if (picked) {
                    cls = "border-[#CC785C] bg-[#CC785C]/10 text-[#141413] font-semibold";
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={evalSubmitted}
                      onClick={() => setEvalSelected(idx)}
                      className={`rounded-2xl border px-4 py-3 text-left text-sm transition ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {evalSubmitted && (
                <div
                  className={`flex items-start gap-2.5 rounded-2xl p-4 text-xs ${
                    evalIsCorrect
                      ? "bg-[#08665B]/10 text-[#08665B]"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {evalIsCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <div>
                    <p className="font-bold">
                      {evalIsCorrect ? "Benar!" : "Kurang tepat — dicatat ke Catatan Kesalahan."}
                    </p>
                    <p className="mt-1 text-[#3D3D3A]">{currentEvalQ.explanationId}</p>
                  </div>
                </div>
              )}

              <div className="flex justify-end">
                {!evalSubmitted ? (
                  <button
                    type="button"
                    disabled={evalSelected === null}
                    onClick={handleSubmitEval}
                    className="rounded-xl bg-[#CC785C] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#A9583E] disabled:opacity-40"
                  >
                    Periksa Jawaban
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleNextEval}
                    className="rounded-xl bg-[#141413] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#252523]"
                  >
                    {evalIdx + 1 >= IM_FUKUSHUU_QUIZ.length ? "Lihat Hasil" : "Soal Berikutnya"}
                  </button>
                )}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
