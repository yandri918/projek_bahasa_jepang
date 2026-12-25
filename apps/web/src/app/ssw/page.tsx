"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Download,
  ExternalLink,
  FileText,
  HeartHandshake,
  Lock,
  MessageSquare,
  RotateCcw,
  Search,
  Sparkles,
  Volume2,
  XCircle,
} from "lucide-react";
import {
  KAIGO_CHAPTER_1_DIALOGUES,
  KAIGO_CHAPTER_1_QUESTIONS,
  KAIGO_CHAPTER_1_SUBCHAPTERS,
  KAIGO_CHAPTER_1_VOCAB,
  SSW_SECTORS,
  type KaigoVocabItem,
  type SswSectorId,
} from "@/data/sswKaigoData";
import {
  KAIGO_CHAPTER_2_4_MODULES,
  KAIGO_CHAPTER_2_QUESTIONS,
  KAIGO_CHAPTER_3_QUESTIONS,
  KAIGO_CHAPTER_4_QUESTIONS,
  KAIGO_DEMENTIA_TABLE,
  KAIGO_EXAM_CHEATSHEET,
  KAIGO_EXAM_PACKS,
  KAIGO_JAPANESE_EXAM_QUESTIONS,
  KAIGO_SYMPATHETIC_TABLE,
  type KaigoPackId,
} from "@/data/sswKaigoExtraBank";
import {
  KAIGO_NIHONGO_PHRASE_SCENES,
  KAIGO_NIHONGO_QUIZ,
  KAIGO_NIHONGO_TOTAL_WORDS,
  KAIGO_NIHONGO_UNITS,
} from "@/data/sswKaigoNihongoData";
import { addUserXpCloud } from "@/lib/accountSync";
import { SswAgricultureWorkspace } from "@/components/SswAgricultureWorkspace";
import { SswLivestockWorkspace } from "@/components/SswLivestockWorkspace";
import { SswFoodWorkspace } from "@/components/SswFoodWorkspace";
import { SswRestaurantWorkspace } from "@/components/SswRestaurantWorkspace";

type KaigoTab = "materi" | "kosakata" | "kaiwa" | "cbt" | "nihongo";
type VocabCategory = "all" | KaigoVocabItem["category"];

const STORAGE_DONE_KEY = "ai_sensei_ssw_kaigo_ch1_done_v1";

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = 0.9;
  window.speechSynthesis.speak(utter);
}

const VOCAB_CAT_LABELS: Record<VocabCategory, string> = {
  all: "Semua (24)",
  konsep: "Konsep Inti",
  etika: "Etika & Privasi",
  profesi: "Profesi & Tim",
  keselamatan: "Keselamatan & Infeksi",
};

export default function SswModulePage() {
  const [selectedSector, setSelectedSector] = useState<SswSectorId>("kaigo");
  const [tab, setTab] = useState<KaigoTab>("materi");
  const [doneSubChapters, setDoneSubChapters] = useState<string[]>([]);

  // Vocab filter state
  const [vocabCat, setVocabCat] = useState<VocabCategory>("all");
  const [vocabQuery, setVocabQuery] = useState("");

  // CBT state
  const [cbtPack, setCbtPack] = useState<KaigoPackId | "all">("bab1");
  const [answers, setAnswers] = useState<Record<string, "A" | "B" | "C" | "D">>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  // Kaigo no Nihongo (001472066.pdf N4 textbook) state
  const [knPart, setKnPart] = useState<"all" | "I" | "II">("all");
  const [knQuery, setKnQuery] = useState("");
  const [knQuizAns, setKnQuizAns] = useState<Record<string, "A" | "B" | "C" | "D">>({});

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_DONE_KEY);
      if (raw) setDoneSubChapters(JSON.parse(raw) as string[]);
    } catch {
      // ignore
    }
  }, []);

  const toggleSubChapterDone = (id: string) => {
    setDoneSubChapters((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_DONE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      if (!exists) void addUserXpCloud(15);
      return next;
    });
  };

  const filteredVocab = useMemo(() => {
    const q = vocabQuery.trim().toLowerCase();
    return KAIGO_CHAPTER_1_VOCAB.filter((v) => {
      if (vocabCat !== "all" && v.category !== vocabCat) return false;
      if (!q) return true;
      return (
        v.kanji.includes(q) ||
        v.reading.includes(q) ||
        v.romaji.toLowerCase().includes(q) ||
        v.meaningId.toLowerCase().includes(q)
      );
    });
  }, [vocabCat, vocabQuery]);

  const allKaigoQuestions = useMemo(
    () => [
      ...KAIGO_CHAPTER_1_QUESTIONS,
      ...KAIGO_CHAPTER_2_QUESTIONS,
      ...KAIGO_CHAPTER_3_QUESTIONS,
      ...KAIGO_CHAPTER_4_QUESTIONS,
      ...KAIGO_JAPANESE_EXAM_QUESTIONS,
    ],
    []
  );

  const filteredQuestions = useMemo(() => {
    if (cbtPack === "bab1") return KAIGO_CHAPTER_1_QUESTIONS;
    if (cbtPack === "bab2") return KAIGO_CHAPTER_2_QUESTIONS;
    if (cbtPack === "bab3") return KAIGO_CHAPTER_3_QUESTIONS;
    if (cbtPack === "bab4") return KAIGO_CHAPTER_4_QUESTIONS;
    if (cbtPack === "nihongo") return KAIGO_JAPANESE_EXAM_QUESTIONS;
    return allKaigoQuestions;
  }, [cbtPack, allKaigoQuestions]);

  const filteredKnUnits = useMemo(() => {
    const q = knQuery.trim().toLowerCase();
    return KAIGO_NIHONGO_UNITS.filter((u) => knPart === "all" || u.part === knPart)
      .map((u) => ({
        ...u,
        words: q
          ? u.words.filter(
              (w) =>
                w.ja.includes(q) ||
                w.reading.includes(q) ||
                w.id.toLowerCase().includes(q) ||
                w.en.toLowerCase().includes(q)
            )
          : u.words,
      }))
      .filter((u) => u.words.length > 0);
  }, [knPart, knQuery]);

  const checkedCount = filteredQuestions.filter((q) => revealed[q.id]).length;
  const correctCount = filteredQuestions.filter(
    (q) => revealed[q.id] && answers[q.id] === q.correctKey
  ).length;
  const scorePct =
    checkedCount > 0 ? Math.round((correctCount / filteredQuestions.length) * 100) : 0;

  const activeSectorObj =
    SSW_SECTORS.find((s) => s.id === selectedSector) ?? SSW_SECTORS[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="rounded-3xl border border-[#E6DFD8] bg-[#FAF9F5] p-4 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3 sm:gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#08665B]/12 px-3 py-1 text-[11px] font-bold text-[#08665B]">
              <HeartHandshake className="h-3.5 w-3.5" /> Modul Tokutei Ginou (特定技能 · SSW)
            </span>
            <h1 className="mt-2.5 text-xl font-extrabold tracking-tight text-[#141413] sm:text-2xl">
              Persiapan Ujian Keterampilan SSW — 5 Bidang Aktif (850 Soal CBT)
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-[#192741]/70 sm:text-sm">
              Ekosistem terpadu setelah lulus <strong>JFT-Basic A2</strong>: pelajari materi resmi
              bidang kerja Jepang, glosarium istilah profesi, dialog kerja nyata, dan simulasi CBT
              berstandar Prometric.
            </p>
          </div>
          <Link
            href="/jft-basic"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#08665B]/30 bg-white px-3.5 py-2 text-xs font-bold text-[#08665B] transition hover:bg-[#08665B] hover:text-white"
          >
            <Compass className="h-3.5 w-3.5" /> Kembali ke JFT-Basic
          </Link>
        </div>

        {/* SSW Sector Selector */}
        <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-5 sm:gap-2.5 lg:grid-cols-3">
          {SSW_SECTORS.map((sec) => {
            const isSelected = sec.id === selectedSector;
            const isActive = sec.status === "active";
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => setSelectedSector(sec.id)}
                className={`flex flex-col justify-between rounded-2xl border p-3.5 text-left transition ${
                  isSelected
                    ? "border-[#08665B] bg-[#08665B] text-white shadow-xs"
                    : "border-[#E6DFD8] bg-white text-[#141413] hover:border-[#08665B]/45"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        isSelected
                          ? "bg-white/20 text-white"
                          : isActive
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-[#FAF9F5] text-[#192741]/60"
                      }`}
                    >
                      {sec.badge}
                    </span>
                    {!isActive && (
                      <Lock
                        className={`h-3.5 w-3.5 ${isSelected ? "text-white/75" : "text-[#192741]/40"}`}
                      />
                    )}
                  </div>
                  <div className="mt-2 text-sm font-bold">{sec.nameJa}</div>
                  <div
                    className={`text-[11px] font-semibold ${
                      isSelected ? "text-white/90" : "text-[#192741]/75"
                    }`}
                  >
                    {sec.nameId}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Agriculture, Livestock, Food Manufacturing & Restaurant Active Workspaces */}
      {selectedSector === "agriculture" ? (
        <SswAgricultureWorkspace />
      ) : selectedSector === "livestock" ? (
        <SswLivestockWorkspace />
      ) : selectedSector === "food" ? (
        <SswFoodWorkspace />
      ) : selectedSector === "restaurant" ? (
        <SswRestaurantWorkspace />
      ) : selectedSector !== "kaigo" ? (
        <section className="rounded-3xl border border-[#192741]/12 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FAF8F3] text-[#08665B]">
            <Lock className="h-6 w-6" />
          </div>
          <h2 className="mt-3 text-lg font-bold text-[#192741]">
            Bidang SSW {activeSectorObj.nameId} ({activeSectorObj.nameJa}) — Segera Hadir
          </h2>
          <p className="mx-auto mt-1.5 max-w-xl text-xs leading-relaxed text-[#192741]/70">
            Fokus ujian: {activeSectorObj.examSummary}. Target kelulusan:{" "}
            <strong>{activeSectorObj.passingScore}</strong>. Saat ini 5 bidang sudah aktif:{" "}
            <strong>Kaigo</strong>, <strong>Pengolahan Makanan</strong>,{" "}
            <strong>Restoran</strong>, <strong>Pertanian Tanaman</strong>, dan{" "}
            <strong>Peternakan</strong>.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedSector("kaigo")}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white hover:bg-[#065249]"
            >
              <HeartHandshake className="h-3.5 w-3.5" /> Kaigo (100 Soal)
            </button>
            <button
              type="button"
              onClick={() => setSelectedSector("food")}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#08665B] bg-white px-4 py-2 text-xs font-bold text-[#08665B] hover:bg-[#08665B]/10"
            >
              Pengolahan Makanan (150 Soal)
            </button>
            <button
              type="button"
              onClick={() => setSelectedSector("restaurant")}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#08665B] bg-white px-4 py-2 text-xs font-bold text-[#08665B] hover:bg-[#08665B]/10"
            >
              Restoran (150 Soal)
            </button>
            <button
              type="button"
              onClick={() => setSelectedSector("agriculture")}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#08665B] bg-white px-4 py-2 text-xs font-bold text-[#08665B] hover:bg-[#08665B]/10"
            >
              Pertanian (300 Soal)
            </button>
            <button
              type="button"
              onClick={() => setSelectedSector("livestock")}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#08665B] bg-white px-4 py-2 text-xs font-bold text-[#08665B] hover:bg-[#08665B]/10"
            >
              Peternakan (150 Soal)
            </button>
          </div>
        </section>
      ) : (
        <>
          {/* Kaigo Bab 1 KPI Strip */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
            <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs">
              <div className="text-[11px] font-semibold text-[#192741]/60">Bab Aktif</div>
              <div className="mt-1 text-base font-extrabold text-[#192741]">
                Bab 1 · 介護の基本
              </div>
              <div className="text-[11px] text-[#08665B]">Dasar-Dasar Kaigo (4 Sub-bab)</div>
            </div>
            <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs">
              <div className="text-[11px] font-semibold text-[#192741]/60">Progres Materi</div>
              <div className="mt-1 text-base font-extrabold text-[#08665B]">
                {doneSubChapters.length} / {KAIGO_CHAPTER_1_SUBCHAPTERS.length} Sub-bab
              </div>
              <div className="text-[11px] text-[#192741]/60">Tersimpan otomatis di akun</div>
            </div>
            <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs">
              <div className="text-[11px] font-semibold text-[#192741]/60">Istilah &amp; Dialog</div>
              <div className="mt-1 text-base font-extrabold text-[#192741]">
                {KAIGO_CHAPTER_1_VOCAB.length} Istilah · {KAIGO_CHAPTER_1_DIALOGUES.length} Kaiwa
              </div>
              <div className="text-[11px] text-[#192741]/60">Lengkap audio pelafalan ja-JP</div>
            </div>
            <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs">
              <div className="text-[11px] font-semibold text-[#192741]/60">Skor CBT Bab 1</div>
              <div className="mt-1 text-base font-extrabold text-[#192741]">
                {checkedCount > 0 ? `${scorePct}% (${correctCount}/${filteredQuestions.length})` : "Belum dikerjakan"}
              </div>
              <div className="text-[11px] text-[#192741]/60">Standar lulus Prometric: ≥ 60%</div>
            </div>
          </div>

          {/* Official MHLW Free PDF Download Bar */}
          <div className="rounded-3xl border border-[#08665B]/20 bg-white p-4 shadow-xs sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#08665B]/12 text-[#08665B]">
                  <FileText className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#141413] sm:text-sm">
                    Unduh Buku Teks Resmi Kaigo PDF (Gratis · MHLW Jepang)
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#192741]/65">
                    Tautan langsung ke PDF resmi Kementerian Kesehatan, Tenaga Kerja &amp;
                    Kesejahteraan Jepang (厚生労働省) untuk belajar offline.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="https://www.mhlw.go.jp/content/12000000/001472066.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#065249]"
                >
                  <Download className="h-3.5 w-3.5" /> Buku 1: Keterampilan SSW Kaigo (ID · 22MB)
                </a>
                <a
                  href="https://www.mhlw.go.jp/content/12000000/001118246.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#192741] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#253759]"
                >
                  <Download className="h-3.5 w-3.5" /> Buku 2: Panduan &amp; Bahasa Kaigo (ID · 4.3MB)
                </a>
                <a
                  href="https://www.mhlw.go.jp/content/12000000/001471473.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#08665B]/30 bg-[#FAF9F5] px-3 py-2 text-xs font-bold text-[#08665B] transition hover:bg-[#08665B] hover:text-white"
                >
                  <Download className="h-3.5 w-3.5" /> Buku 1 Edisi Jepang (JP)
                </a>
                <a
                  href="https://www.mhlw.go.jp/stf/newpage_28131.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/15 bg-white px-3 py-2 text-xs font-semibold text-[#192741]/80 transition hover:border-[#08665B]/40 hover:text-[#08665B]"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Portal Resmi MHLW
                </a>
              </div>
            </div>
          </div>

          {/* 4-Tab Bar */}
          <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto rounded-2xl border border-[#192741]/10 bg-white p-2 shadow-sm sm:flex-wrap sm:p-2.5">
            {(
              [
                { id: "materi", label: "1. Materi Lengkap Bab 1–4", icon: BookOpen },
                { id: "kosakata", label: "2. Glosarium Kaigo (24)", icon: Sparkles },
                { id: "kaiwa", label: "3. Kaiwa Panti Lansia", icon: MessageSquare },
                { id: "cbt", label: `4. Bank CBT Kaigo (${allKaigoQuestions.length} Soal)`, icon: ClipboardCheck },
                {
                  id: "nihongo",
                  label: `5. Bahasa Jepang Kaigo N4 (${KAIGO_NIHONGO_TOTAL_WORDS} Kata)`,
                  icon: Award,
                },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    tab === item.id
                      ? "bg-[#08665B] text-white shadow-xs"
                      : "bg-[#FAF8F3] text-[#192741]/75 hover:text-[#192741]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* TAB 1: MATERI BAB 1 */}
          {tab === "materi" && (
            <div className="space-y-4">
              {KAIGO_CHAPTER_1_SUBCHAPTERS.map((sub) => {
                const isDone = doneSubChapters.includes(sub.id);
                return (
                  <article
                    key={sub.id}
                    className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-sm sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-[#08665B]/12 px-2.5 py-0.5 text-[11px] font-bold text-[#08665B]">
                            {sub.code}
                          </span>
                          <span className="text-xs font-semibold text-[#192741]/60">
                            {sub.titleJa} ({sub.reading})
                          </span>
                        </div>
                        <h2 className="mt-1.5 text-lg font-bold text-[#192741]">{sub.titleId}</h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleSubChapterDone(sub.id)}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                          isDone
                            ? "bg-emerald-600 text-white"
                            : "border border-[#08665B]/30 bg-[#FAF8F3] text-[#08665B] hover:bg-[#08665B] hover:text-white"
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {isDone ? "Selesai Dipelajari" : "Tandai Selesai (+15 XP)"}
                      </button>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-[#192741]/80 sm:text-sm">
                      {sub.summaryId}
                    </p>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {sub.keyPoints.map((kp) => (
                        <div
                          key={kp.termJa}
                          className="rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-4"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="text-sm font-bold text-[#192741]">{kp.termJa}</div>
                              <div className="text-[11px] text-[#08665B] font-semibold">
                                {kp.reading} · {kp.termId}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => speakJa(kp.termJa)}
                              className="rounded-lg bg-white p-1.5 text-[#08665B] shadow-2xs hover:bg-[#08665B] hover:text-white"
                              title="Dengar pelafalan"
                            >
                              <Volume2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-[#192741]/80">
                            {kp.explanationId}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 rounded-2xl border border-amber-500/25 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-950">
                      <strong>Tips Ujian Prometric:</strong> {sub.examTipId}
                    </div>
                  </article>
                );
              })}

              {/* Bab 2, Bab 3, Bab 4 Structured Modules */}
              {KAIGO_CHAPTER_2_4_MODULES.map((mod) => (
                <article
                  key={mod.id}
                  className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-sm sm:p-6"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#08665B]/12 px-2.5 py-0.5 text-[11px] font-bold text-[#08665B]">
                      {mod.chapterCode}
                    </span>
                    <span className="text-xs font-semibold text-[#192741]/60">{mod.titleJa}</span>
                  </div>
                  <h2 className="mt-1.5 text-lg font-bold text-[#192741]">{mod.titleId}</h2>

                  <div className="mt-4 space-y-3">
                    {mod.sections.map((sec) => (
                      <div
                        key={sec.heading}
                        className="rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-4"
                      >
                        <h3 className="text-xs font-bold text-[#08665B] sm:text-sm">
                          {sec.heading}
                        </h3>
                        <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#192741]/85">
                          {sec.points.map((pt, i) => (
                            <li key={i}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Extra Visual Tables for Bab 2 */}
                  {mod.id === "kaigo-ch2" && (
                    <div className="mt-4 grid gap-4 lg:grid-cols-2">
                      <div className="overflow-x-auto rounded-2xl border border-[#192741]/12">
                        <div className="bg-[#192741] px-4 py-2 text-xs font-bold text-white">
                          Perbandingan Saraf Simpatik (Aktif) vs Parasimpatik (Istirahat)
                        </div>
                        <table className="w-full text-left text-xs">
                          <thead className="bg-[#FAF8F3] text-[#192741]/75">
                            <tr>
                              <th className="px-3 py-2 font-bold">Organ</th>
                              <th className="px-3 py-2 font-bold text-rose-700">Simpatik (Aktif)</th>
                              <th className="px-3 py-2 font-bold text-[#08665B]">Parasimpatik (Istirahat)</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#192741]/10 bg-white">
                            {KAIGO_SYMPATHETIC_TABLE.map((row) => (
                              <tr key={row.organ}>
                                <td className="px-3 py-2 font-semibold text-[#192741]">{row.organ}</td>
                                <td className="px-3 py-2 text-[#192741]/80">{row.sympathetic}</td>
                                <td className="px-3 py-2 text-[#192741]/80">{row.parasympathetic}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="overflow-x-auto rounded-2xl border border-[#192741]/12">
                        <div className="bg-[#08665B] px-4 py-2 text-xs font-bold text-white">
                          4 Jenis Utama Demensia &amp; Gejala Khasnya
                        </div>
                        <table className="w-full text-left text-xs">
                          <thead className="bg-[#FAF8F3] text-[#192741]/75">
                            <tr>
                              <th className="px-3 py-2 font-bold">Jenis</th>
                              <th className="px-3 py-2 font-bold">Kondisi Otak &amp; Gejala Utama</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#192741]/10 bg-white">
                            {KAIGO_DEMENTIA_TABLE.map((row) => (
                              <tr key={row.type}>
                                <td className="px-3 py-2 align-top font-bold text-[#192741]">
                                  {row.type}
                                </td>
                                <td className="px-3 py-2 text-[#192741]/80">
                                  <div className="font-semibold text-[#08665B]">{row.brainCondition}</div>
                                  <div className="mt-0.5">{row.symptoms}</div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </article>
              ))}

              {/* 24-Point High-Yield Exam Cheat Sheet */}
              <section className="rounded-3xl border border-[#08665B]/25 bg-[#FAF9F5] p-5 shadow-xs sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="inline-flex rounded-full bg-[#08665B]/12 px-2.5 py-0.5 text-[10.5px] font-bold text-[#08665B]">
                      Ringkasan Cepat Ujian Prometric · Bab 1–4
                    </span>
                    <h2 className="mt-1.5 text-lg font-bold text-[#141413]">
                      24 Poin Wajib Hafal Sebelum Ujian SSW Kaigo
                    </h2>
                  </div>
                </div>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {KAIGO_EXAM_CHEATSHEET.map((item, idx) => (
                    <div
                      key={item.topic}
                      className="rounded-2xl border border-[#E6DFD8] bg-white p-3.5 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[#192741]">
                          {idx + 1}. {item.topic}
                        </span>
                        <span className="shrink-0 rounded-md bg-[#FAF8F3] px-2 py-0.5 text-[10px] font-bold text-[#08665B]">
                          {item.keywordJa}
                        </span>
                      </div>
                      <p className="mt-1 leading-relaxed text-[#192741]/80">{item.summaryId}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* TAB 2: GLOSARIUM KAIGO */}
          {tab === "kosakata" && (
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#192741]/10 bg-white p-3.5 shadow-sm">
                <div className="flex flex-wrap gap-1.5">
                  {(Object.keys(VOCAB_CAT_LABELS) as VocabCategory[]).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setVocabCat(cat)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                        vocabCat === cat
                          ? "bg-[#08665B] text-white"
                          : "bg-[#FAF8F3] text-[#192741]/75 hover:text-[#192741]"
                      }`}
                    >
                      {VOCAB_CAT_LABELS[cat]}
                    </button>
                  ))}
                </div>
                <div className="relative w-full sm:w-64">
                  <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#192741]/45" />
                  <input
                    type="text"
                    value={vocabQuery}
                    onChange={(e) => setVocabQuery(e.target.value)}
                    placeholder="Cari kanji, bacaan, arti..."
                    className="w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] py-2 pr-3 pl-9 text-xs outline-none focus:border-[#08665B]"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {filteredVocab.map((v) => (
                  <div
                    key={v.id}
                    className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-lg font-bold text-[#192741]">{v.kanji}</div>
                        <div className="text-xs text-[#192741]/60">
                          {v.reading} · {v.romaji}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakJa(v.kanji)}
                        className="rounded-xl border border-[#192741]/10 bg-[#FAF8F3] p-2 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                        title="Dengar pelafalan"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-2 text-sm font-bold text-[#08665B]">{v.meaningId}</div>
                    <div className="mt-2.5 flex items-start justify-between gap-2 rounded-xl bg-[#FAF8F3] p-2.5 text-xs">
                      <div>
                        <div className="font-semibold text-[#192741]">{v.exampleJa}</div>
                        <div className="mt-0.5 text-[#192741]/65">{v.exampleId}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakJa(v.exampleJa)}
                        className="shrink-0 rounded-lg bg-white p-1.5 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                        title="Dengar contoh kalimat"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* TAB 3: KAIWA PANTI LANSIA */}
          {tab === "kaiwa" && (
            <div className="space-y-4">
              {KAIGO_CHAPTER_1_DIALOGUES.map((dlg) => (
                <section
                  key={dlg.id}
                  className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-sm sm:p-6"
                >
                  <h2 className="text-base font-bold text-[#192741]">{dlg.situationId}</h2>
                  <p className="text-xs font-semibold text-[#08665B]">{dlg.situationJa}</p>
                  <p className="mt-1.5 rounded-xl bg-amber-50/80 px-3 py-2 text-xs text-amber-950">
                    <strong>Etika Lapangan:</strong> {dlg.tipId}
                  </p>

                  <div className="mt-4 space-y-2.5">
                    {dlg.lines.map((line, idx) => (
                      <div
                        key={idx}
                        className="flex items-start justify-between gap-3 rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-3.5"
                      >
                        <div>
                          <span
                            className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              line.speaker === "Kaigo"
                                ? "bg-[#08665B] text-white"
                                : line.speaker === "Senior"
                                  ? "bg-[#192741] text-white"
                                  : "bg-[#E77960]/20 text-[#b8462c]"
                            }`}
                          >
                            {line.speaker === "Kaigo"
                              ? "Staf Kaigo"
                              : line.speaker === "Senior"
                                ? "Senior / Perawat"
                                : "Riyousha (Lansia)"}
                          </span>
                          <div className="mt-1.5 text-sm font-bold text-[#192741]">{line.ja}</div>
                          <div className="text-[11px] text-[#192741]/60">{line.reading}</div>
                          <div className="mt-1 text-xs font-medium text-[#08665B]">{line.id}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakJa(line.ja)}
                          className="shrink-0 rounded-xl bg-white p-2 text-[#08665B] shadow-2xs hover:bg-[#08665B] hover:text-white"
                          title="Dengar dialog"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}

          {/* TAB 4: LATIHAN CBT KAIGO (5 PAKET · 100 SOAL) */}
          {tab === "cbt" && (
            <div className="space-y-4">
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {KAIGO_EXAM_PACKS.map((pk) => {
                  const isSel = cbtPack === pk.id;
                  return (
                    <button
                      key={pk.id}
                      type="button"
                      onClick={() => setCbtPack(pk.id)}
                      className={`rounded-2xl border p-3.5 text-left transition ${
                        isSel
                          ? "border-[#08665B] bg-[#08665B] text-white shadow-xs"
                          : "border-[#E6DFD8] bg-white text-[#141413] hover:border-[#08665B]/50"
                      }`}
                    >
                      <div className="text-xs font-bold">{pk.titleId}</div>
                      <div
                        className={`mt-0.5 text-[10.5px] font-semibold ${
                          isSel ? "text-white/85" : "text-[#08665B]"
                        }`}
                      >
                        {pk.titleJa}
                      </div>
                      <p
                        className={`mt-1 line-clamp-2 text-[10.5px] ${
                          isSel ? "text-white/80" : "text-[#192741]/60"
                        }`}
                      >
                        {pk.descriptionId}
                      </p>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setCbtPack("all")}
                  className={`rounded-2xl border p-3.5 text-left transition ${
                    cbtPack === "all"
                      ? "border-[#192741] bg-[#192741] text-white shadow-xs"
                      : "border-[#E6DFD8] bg-[#FAF9F5] text-[#141413] hover:border-[#08665B]/50"
                  }`}
                >
                  <div className="text-xs font-bold">Maraton Lengkap</div>
                  <div
                    className={`mt-0.5 text-[10.5px] font-semibold ${
                      cbtPack === "all" ? "text-white/85" : "text-[#08665B]"
                    }`}
                  >
                    全{allKaigoQuestions.length}問 · Bab 1–4 + Bahasa Kaigo
                  </div>
                  <p
                    className={`mt-1 text-[10.5px] ${
                      cbtPack === "all" ? "text-white/80" : "text-[#192741]/60"
                    }`}
                  >
                    Gabungan seluruh {allKaigoQuestions.length} soal resmi bergaya Prometric.
                  </p>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#08665B]/25 bg-[#FAF9F5] p-4 text-xs">
                <div>
                  <span className="font-bold text-[#141413]">
                    {cbtPack === "all"
                      ? `Maraton Lengkap (${allKaigoQuestions.length} Soal)`
                      : KAIGO_EXAM_PACKS.find((p) => p.id === cbtPack)?.titleId}
                  </span>
                  <span className="ml-2 text-[#192741]/65">
                    Diperiksa: {checkedCount}/{filteredQuestions.length}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-[#192741]">
                    Skor: {correctCount}/{filteredQuestions.length} ({scorePct}%)
                  </span>
                  {checkedCount === filteredQuestions.length && (
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                        scorePct >= 60
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-rose-100 text-rose-800"
                      }`}
                    >
                      <Award className="h-3.5 w-3.5" />
                      {scorePct >= 60 ? "LULUS (≥60%)" : "PERLU ULANG"}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setAnswers({});
                      setRevealed({});
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 font-bold text-[#192741] hover:bg-[#FAF8F3]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Reset
                  </button>
                </div>
              </div>

              {filteredQuestions.map((q, idx) => {
                const picked = answers[q.id];
                const isRevealed = Boolean(revealed[q.id]);
                const isCorrect = isRevealed && picked === q.correctKey;

                return (
                  <div
                    key={q.id}
                    className="rounded-3xl border border-[#192741]/12 bg-white p-5 shadow-sm sm:p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="rounded-full bg-[#08665B]/12 px-3 py-1 font-bold text-[#08665B]">
                        Soal {idx + 1}/{filteredQuestions.length} · {q.subChapterCode}
                      </span>
                      <span className="rounded-full bg-[#FAF8F3] px-2.5 py-0.5 text-[11px] font-semibold text-[#192741]/65">
                        {q.part === "skill" ? "介護技能 (Keterampilan)" : "介護日本語 (Bahasa Kaigo)"}
                      </span>
                    </div>

                    <div className="mt-3 flex items-start justify-between gap-3">
                      <div>
                        <p className="whitespace-pre-line text-sm font-bold leading-relaxed text-[#192741]">
                          {q.questionJa}
                        </p>
                        <p className="mt-1 text-xs text-[#192741]/70">{q.questionId}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakJa(q.questionJa)}
                        className="shrink-0 rounded-xl bg-[#FAF8F3] p-2 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                        title="Dengar soal"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-4 grid gap-2">
                      {q.options.map((opt) => {
                        const selected = picked === opt.key;
                        const isRightOpt = opt.key === q.correctKey;
                        let cls =
                          "border-[#192741]/15 bg-[#FAF8F3]/60 text-[#192741] hover:border-[#08665B]/50";
                        if (isRevealed) {
                          if (isRightOpt) {
                            cls = "border-emerald-500 bg-emerald-50 text-emerald-950";
                          } else if (selected && !isRightOpt) {
                            cls = "border-rose-400 bg-rose-50 text-rose-950";
                          }
                        } else if (selected) {
                          cls = "border-[#08665B] bg-[#08665B]/10 text-[#08665B]";
                        }

                        return (
                          <button
                            key={opt.key}
                            type="button"
                            disabled={isRevealed}
                            onClick={() => {
                              setAnswers((prev) => ({ ...prev, [q.id]: opt.key }));
                              setRevealed((prev) => ({ ...prev, [q.id]: true }));
                              if (opt.key === q.correctKey) void addUserXpCloud(5);
                            }}
                            className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left text-xs transition ${cls}`}
                          >
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white font-bold shadow-2xs">
                              {opt.key}
                            </span>
                            <div>
                              <div className="font-bold">{opt.textJa}</div>
                              <div className="mt-0.5 opacity-80">{opt.textId}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {isRevealed && (
                      <div
                        className={`mt-4 flex items-start gap-2.5 rounded-2xl p-3.5 text-xs leading-relaxed ${
                          isCorrect
                            ? "bg-emerald-50 text-emerald-950"
                            : "bg-rose-50 text-rose-950"
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        ) : (
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                        )}
                        <div>
                          <div className="font-bold">
                            {isCorrect
                              ? "Benar! (+5 XP)"
                              : `Kurang tepat. Jawaban benar: ${q.correctKey}`}
                          </div>
                          <p className="mt-0.5">{q.explanationId}</p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 5: BAHASA JEPANG KAIGO N4 (KURIKULUM 介護の日本語 BAGIAN I & II) */}
          {tab === "nihongo" && (
            <div className="space-y-5">
              <div className="rounded-3xl border border-[#08665B]/20 bg-[#FAF9F5] p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="inline-flex rounded-full bg-[#08665B]/12 px-2.5 py-0.5 text-[10.5px] font-bold text-[#08665B]">
                      介護の日本語 · Level N4 · Bagian I &amp; II
                    </span>
                    <h2 className="mt-1.5 text-lg font-bold text-[#141413]">
                      Kamus Bergambar &amp; Ungkapan Komunikasi Kerja Kaigo ({KAIGO_NIHONGO_TOTAL_WORDS} Istilah)
                    </h2>
                    <p className="mt-0.5 text-xs text-[#192741]/70">
                      Mencakup Bagian I (Kursus Setelah Tiba di Jepang) &amp; Bagian II (Pelatihan di
                      Fasilitas Panti): anatomi tubuh, alat bantu, makan, ekskresi, pakaian, mandi,
                      cek kondisi tubuh, posisi tubuh, hingga shift kerja.
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        { id: "all", label: `Semua (${KAIGO_NIHONGO_UNITS.length} Unit)` },
                        { id: "I", label: "Bagian I · Dasar (9 Unit)" },
                        { id: "II", label: "Bagian II · Panti & Shift (4 Unit)" },
                      ] as const
                    ).map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setKnPart(p.id)}
                        className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                          knPart === p.id
                            ? "bg-[#08665B] text-white"
                            : "border border-[#E6DFD8] bg-white text-[#192741]/75 hover:text-[#192741]"
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                  <div className="relative w-full sm:w-64">
                    <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#192741]/45" />
                    <input
                      type="text"
                      value={knQuery}
                      onChange={(e) => setKnQuery(e.target.value)}
                      placeholder="Cari kosakata tubuh, alat, shift..."
                      className="w-full rounded-xl border border-[#192741]/15 bg-white py-2 pr-3 pl-9 text-xs outline-none focus:border-[#08665B]"
                    />
                  </div>
                </div>
              </div>

              {/* Units Vocabulary Grid */}
              <div className="space-y-4">
                {filteredKnUnits.map((unit) => (
                  <section
                    key={unit.id}
                    className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#192741]/10 pb-3">
                      <div>
                        <span className="rounded-full bg-[#FAF8F3] px-2.5 py-0.5 text-[10px] font-bold text-[#08665B]">
                          {unit.chapterLabel}
                        </span>
                        <h3 className="mt-1 text-base font-bold text-[#192741]">
                          {unit.titleId}{" "}
                          <span className="text-xs font-medium text-[#192741]/55">
                            ({unit.titleJa})
                          </span>
                        </h3>
                      </div>
                      <span className="text-xs font-bold text-[#192741]/55">
                        {unit.words.length} kata
                      </span>
                    </div>

                    <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {unit.words.map((w, idx) => (
                        <div
                          key={`${unit.id}-${idx}`}
                          className="flex items-start justify-between gap-2 rounded-2xl border border-[#192741]/10 bg-[#FAF8F3]/75 p-3"
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-[#192741]">{w.ja}</div>
                            <div className="text-[11px] text-[#192741]/60">{w.reading}</div>
                            <div className="mt-1 text-xs font-bold text-[#08665B]">{w.id}</div>
                            <div className="text-[10.5px] text-[#192741]/50">{w.en}</div>
                          </div>
                          <button
                            type="button"
                            onClick={() => speakJa(w.ja)}
                            className="shrink-0 rounded-lg bg-white p-1.5 text-[#08665B] shadow-2xs hover:bg-[#08665B] hover:text-white"
                            title="Dengar pelafalan"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </section>
                ))}
              </div>

              {/* Koekake Practical Scenes */}
              <section className="space-y-3 rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-sm">
                <h3 className="text-base font-bold text-[#192741]">
                  Ungkapan Komunikasi Lapangan (声かけ表現 · Bagian I &amp; II)
                </h3>
                <div className="grid gap-3 md:grid-cols-2">
                  {KAIGO_NIHONGO_PHRASE_SCENES.map((scene) => (
                    <div
                      key={scene.id}
                      className="rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-[#08665B]/12 px-2 py-0.5 text-[10px] font-bold text-[#08665B]">
                          Bagian {scene.part} · {scene.sceneJa}
                        </span>
                      </div>
                      <h4 className="mt-1.5 text-sm font-bold text-[#192741]">{scene.sceneId}</h4>
                      <p className="mt-0.5 text-[11px] text-[#192741]/65">{scene.contextId}</p>
                      <div className="mt-3 space-y-2">
                        {scene.lines.map((line, i) => (
                          <div
                            key={i}
                            className="flex items-start justify-between gap-2 rounded-xl bg-white p-2.5 text-xs"
                          >
                            <div>
                              <span className="font-bold text-[#08665B]">{line.role}: </span>
                              <span className="font-bold text-[#192741]">{line.ja}</span>
                              <div className="text-[10.5px] text-[#192741]/55">{line.reading}</div>
                              <div className="mt-0.5 text-[11px] text-[#192741]/80">{line.id}</div>
                            </div>
                            <button
                              type="button"
                              onClick={() => speakJa(line.ja)}
                              className="shrink-0 rounded-lg bg-[#FAF8F3] p-1.5 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                            >
                              <Volume2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Mini Quiz Kaigo no Nihongo */}
              <section className="space-y-3 rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-[#192741]">
                    Kuis Cepat Bahasa Jepang Kaigo N4 ({KAIGO_NIHONGO_QUIZ.length} Soal)
                  </h3>
                  <button
                    type="button"
                    onClick={() => setKnQuizAns({})}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#192741]/15 px-2.5 py-1 text-xs font-bold text-[#192741] hover:bg-[#FAF8F3]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Ulangi
                  </button>
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  {KAIGO_NIHONGO_QUIZ.map((q, idx) => {
                    const picked = knQuizAns[q.id];
                    const done = Boolean(picked);
                    const right = picked === q.correctKey;
                    return (
                      <div
                        key={q.id}
                        className="rounded-2xl border border-[#192741]/10 bg-[#FAF8F3]/60 p-4 text-xs"
                      >
                        <div className="text-[10.5px] font-bold text-[#08665B]">
                          No. {idx + 1} · {q.unitLabel}
                        </div>
                        <div className="mt-1 font-bold text-[#192741]">{q.questionJa}</div>
                        <div className="text-[11px] text-[#192741]/70">{q.questionId}</div>
                        <div className="mt-2.5 grid gap-1.5">
                          {q.options.map((opt) => {
                            let cls = "border-[#192741]/15 bg-white text-[#192741]";
                            if (done) {
                              if (opt.key === q.correctKey) {
                                cls = "border-emerald-500 bg-emerald-50 text-emerald-900 font-bold";
                              } else if (picked === opt.key) {
                                cls = "border-rose-400 bg-rose-50 text-rose-900";
                              }
                            }
                            return (
                              <button
                                key={opt.key}
                                type="button"
                                disabled={done}
                                onClick={() => {
                                  setKnQuizAns((prev) => ({ ...prev, [q.id]: opt.key }));
                                  if (opt.key === q.correctKey) void addUserXpCloud(5);
                                }}
                                className={`rounded-xl border px-3 py-2 text-left text-xs transition ${cls}`}
                              >
                                <span className="mr-1.5 font-bold">{opt.key}.</span>
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>
                        {done && (
                          <div
                            className={`mt-2.5 rounded-xl p-2.5 text-[11px] ${
                              right ? "bg-emerald-50 text-emerald-950" : "bg-rose-50 text-rose-950"
                            }`}
                          >
                            <strong>{right ? "Benar!" : `Jawaban: ${q.correctKey}.`}</strong>{" "}
                            {q.explanationId}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          )}
        </>
      )}
    </div>
  );
}
