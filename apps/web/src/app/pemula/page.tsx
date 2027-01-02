"use client";

import { useLearning } from "@/components/LearningProvider";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  GraduationCap,
  Headphones,
  MessageCircle,
  PenTool,
  Search,
  Sparkles,
} from "lucide-react";
import { KanaCanvasStudio } from "@/components/KanaCanvasStudio";
import { PemulaChapterWorkspace } from "@/components/PemulaChapterWorkspace";
import { PemulaFukushuuPanel } from "@/components/PemulaFukushuuPanel";
import { MinnaPractice } from "@/components/MinnaPractice";
import { MinnaExams } from "@/components/MinnaExams";
import { PemulaChoukai } from "@/components/PemulaChoukai";
import { PEMULA_CHAPTERS, PEMULA_MODULE_GROUPS } from "@/data/pemulaCurriculum";
import type { PemulaModuleGroup } from "@/types/pemula";

const STORAGE_KEY = "ai_sensei_pemula_completed_v1";

export default function PaketPemulaPage() {
  const learning = useLearning();
  const [activeSection, setActiveSection] = useState<"kana" | "chapters" | "fukushuu" | "choukai">("kana");
  const [selectedChapterNum, setSelectedChapterNum] = useState<number>(1);
  const [mobileView, setMobileView] = useState<"list" | "detail">("list");
  const [groupFilter, setGroupFilter] = useState<"ALL" | PemulaModuleGroup>("ALL");
  const [search, setSearch] = useState("");
  const [completedChapters, setCompletedChapters] = useState<number[]>([]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const chapter = Number(params.get("bab"));
    if (params.get("tab") === "choukai") {
      setActiveSection("choukai");
      requestAnimationFrame(() => document.getElementById("contoh-choukai")?.scrollIntoView({block:"center"}));
    } else if (PEMULA_CHAPTERS.some(c=>c.chapter===chapter)) {
      setActiveSection("chapters");
      setSelectedChapterNum(chapter);
      setMobileView("detail");
      requestAnimationFrame(()=>document.getElementById("materi-bab")?.scrollIntoView());
    }
    try {
      const raw = learning.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setCompletedChapters(parsed.filter((n) => typeof n === "number"));
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const persistCompleted = (next: number[]) => {
    setCompletedChapters(next);
    try {
      learning.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const toggleComplete = (chapterNumber: number) => {
    const exists = completedChapters.includes(chapterNumber);
    const next = exists
      ? completedChapters.filter((n) => n !== chapterNumber)
      : [...completedChapters, chapterNumber].sort((a, b) => a - b);
    persistCompleted(next);
  };

  const markComplete = (chapterNumber: number) => {
    if (completedChapters.includes(chapterNumber)) return;
    persistCompleted([...completedChapters, chapterNumber].sort((a, b) => a - b));
  };

  const filteredChapters = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PEMULA_CHAPTERS.filter((c) => {
      const matchGroup = groupFilter === "ALL" || c.moduleGroup === groupFilter;
      if (!matchGroup) return false;
      if (!q) return true;
      const hay = [
        `bab ${c.chapter}`,
        c.titleId,
        c.titleJa,
        c.goalId,
        ...c.patterns.map((p) => `${p.pattern} ${p.meaningId}`),
        ...c.vocab.map((v) => `${v.ja} ${v.reading} ${v.id}`),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [groupFilter, search]);

  const activeChapter =
    PEMULA_CHAPTERS.find((c) => c.chapter === selectedChapterNum) ?? PEMULA_CHAPTERS[0];

  const completionPct = Math.round((completedChapters.length / PEMULA_CHAPTERS.length) * 100);
  const nextChapter = PEMULA_CHAPTERS.find(c=>!completedChapters.includes(c.chapter));

  const handleSelectChapter = (num: number) => {
    setSelectedChapterNum(num);
    setMobileView("detail");
  };

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-[#08665B] via-[#0a7a6d] to-[#192741] p-5 text-white shadow-sm sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold">
              <GraduationCap className="h-3.5 w-3.5 text-[#F6C48B]" />
              Paket Belajar Pemula · Kurikulum Shokyuu 1 (Bab 1–25)
            </div>
            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Bahasa Jepang dari nol
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-white/85 sm:text-sm">
              Mulai dengan hiragana dan katakana. Di setiap bab, dengarkan contoh,
              tirukan dialognya, lalu coba gunakan pola kalimat dalam kuis.
            </p>
          </div>

          <div className="w-full rounded-2xl bg-white/12 p-4 backdrop-blur-xs sm:w-64">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>Progres Paket Pemula</span>
              <span>{completionPct}%</span>
            </div>
            <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-[#F6C48B] transition-all duration-300"
                style={{ width: `${completionPct}%` }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between text-[11px] text-white/80">
              <span>{completedChapters.length} / 25 Bab selesai</span>
              <span>325 Kata · 125 Soal</span>
            </div>
          </div>
        </div>

        {/* Quick Links for Absolute Beginners */}
        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href="/sensei"
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/25"
          >
            <MessageCircle className="h-3.5 w-3.5" /> Tanya AI Sensei
          </Link>
          <Link
            href="/kotoba"
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/25"
          >
            <BookOpen className="h-3.5 w-3.5" /> Bank Kosakata N5
          </Link>
          <Link
            href="/lanjutan"
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/20 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/30"
          >
            <Sparkles className="h-3.5 w-3.5" /> Lanjut ke Paket Lanjutan (Bab 26–50)
          </Link>
          <Link
            href="/jft-basic"
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/25"
          >
            <Sparkles className="h-3.5 w-3.5" /> Lanjut JFT-Basic A2
          </Link>
        </div>
      </section>

      <MinnaExams />
      <MinnaPractice book="I" />
      <section className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
        <button
          type="button"
          onClick={() => setActiveSection("kana")}
          className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${
            activeSection === "kana"
              ? "border-[#08665B] bg-[#08665B] text-white shadow-xs"
              : "border-[#192741]/10 bg-white text-[#192741] hover:border-[#08665B]/45"
          }`}
        >
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-lg font-extrabold ${
              activeSection === "kana"
                ? "bg-white/15 text-[#F6C48B]"
                : "bg-[#08665B]/10 text-[#08665B]"
            }`}
          >
            あ
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-sm font-extrabold">
              <PenTool className="h-3.5 w-3.5 shrink-0" />
              Hiragana &amp; Katakana + Canvas
            </div>
            <p
              className={`mt-0.5 text-xs ${
                activeSection === "kana" ? "text-white/80" : "text-[#192741]/65"
              }`}
            >
              71 huruf lengkap (46 dasar + 25 dakuten), latihan tulis di kanvas &amp; suara asli.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveSection("chapters")}
          className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${
            activeSection === "chapters"
              ? "border-[#08665B] bg-[#08665B] text-white shadow-xs"
              : "border-[#192741]/10 bg-white text-[#192741] hover:border-[#08665B]/45"
          }`}
        >
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-sm font-extrabold ${
              activeSection === "chapters"
                ? "bg-white/15 text-[#F6C48B]"
                : "bg-[#08665B]/10 text-[#08665B]"
            }`}
          >
            1–25
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-sm font-extrabold">
              <GraduationCap className="h-4 w-4 shrink-0" />
              Kurikulum Bab 1–25 (Minna 1)
            </div>
            <p
              className={`mt-0.5 text-xs ${
                activeSection === "chapters" ? "text-white/80" : "text-[#192741]/65"
              }`}
            >
              Kosakata (325 kata), pola kalimat, jebakan umum, 75 Latihan, 125 soal &amp; AI Sensei.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveSection("fukushuu")}
          className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${
            activeSection === "fukushuu"
              ? "border-[#CC785C] bg-[#CC785C] text-white shadow-xs"
              : "border-[#192741]/10 bg-white text-[#192741] hover:border-[#CC785C]/50"
          }`}
        >
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-sm font-extrabold ${
              activeSection === "fukushuu"
                ? "bg-white/15 text-white"
                : "bg-[#CC785C]/12 text-[#A9583E]"
            }`}
          >
            復習
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-sm font-extrabold">
              <ClipboardCheck className="h-4 w-4 shrink-0" />
              Ujian Pengulangan (8 Paket)
            </div>
            <p
              className={`mt-0.5 text-xs ${
                activeSection === "fukushuu" ? "text-white/85" : "text-[#192741]/65"
              }`}
            >
              Minna I (Bab 1–25) &amp; Minna II (Bab 26–50) · 8 ujian 100 poin (160 soal + pembahasan).
            </p>
          </div>
        </button>
        <button type="button" aria-pressed={activeSection === "choukai"}
          onClick={() => setActiveSection("choukai")}
          className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${activeSection === "choukai"
            ? "border-[#08665B] bg-[#08665B] text-white"
            : "border-[#192741]/10 bg-white text-[#192741] hover:border-[#08665B]/45"}`}>
          <Headphones className={`h-11 w-11 shrink-0 rounded-2xl p-2.5 ${activeSection === "choukai" ? "bg-white/15 text-[#F6C48B]" : "bg-teal-50 text-teal-800"}`} />
          <span><span className="block text-sm font-extrabold">Choukai · 聴解</span>
            <span className="mt-1 block text-xs opacity-80">5 contoh dengan pembahasan dan 69 soal latihan gratis.</span></span>
        </button>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 text-sm">
        <div>
          <p className="font-bold text-teal-800">Urutan belajar pemula</p>
          <p>Kenali huruf kana → pelajari contoh tiap bab → kerjakan kuis → ulangi soal yang salah.</p>
        </div>
        {nextChapter ? <button type="button" className="rounded-xl bg-teal-800 px-4 py-3 font-bold text-white"
          onClick={()=>{
            setActiveSection("chapters");
            handleSelectChapter(nextChapter.chapter);
            requestAnimationFrame(()=>document.getElementById("materi-bab")?.scrollIntoView());
          }}>Lanjut bab {nextChapter.chapter} · {nextChapter.titleId} →</button> :
          <Link className="font-bold text-teal-800" href="/belajar?level=5">Latihan N5 →</Link>}
        <Link href="/progres" className="font-bold text-teal-800 underline">Lihat Kanban</Link>
      </div>
      {activeSection === "choukai" ? (
        <PemulaChoukai />
      ) : activeSection === "kana" ? (
        <KanaCanvasStudio />
      ) : activeSection === "fukushuu" ? (
        <PemulaFukushuuPanel />
      ) : (
        <>
          {/* Module Group Filter Chips + Search */}
          <section className="rounded-3xl border border-[#192741]/10 bg-white p-4 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setGroupFilter("ALL")}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                groupFilter === "ALL"
                  ? "bg-[#08665B] text-white"
                  : "bg-[#FAF8F3] text-[#192741]/75 hover:bg-[#08665B]/10"
              }`}
            >
              Semua (25 Bab)
            </button>
            {PEMULA_MODULE_GROUPS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setGroupFilter(g.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  groupFilter === g.id
                    ? "bg-[#08665B] text-white"
                    : "bg-[#FAF8F3] text-[#192741]/75 hover:bg-[#08665B]/10"
                }`}
              >
                {g.shortLabel}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#192741]/45" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari bab, pola, kosakata..."
              className="w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] py-2 pr-3 pl-9 text-xs text-[#192741] outline-none focus:border-[#08665B]"
            />
          </div>
        </div>
      </section>

      {/* Master-Detail Grid (Responsive Mobile + Desktop) */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left: Chapter Roadmap List */}
        <aside
          className={`space-y-2 lg:col-span-4 ${
            mobileView === "detail" ? "hidden lg:block" : "block"
          }`}
        >
          <div className="rounded-3xl border border-[#192741]/10 bg-white p-3 shadow-xs">
            <div className="mb-2 flex items-center justify-between px-2 pt-1">
              <h2 className="text-xs font-extrabold uppercase tracking-wide text-[#192741]/65">
                Daftar Kurikulum ({filteredChapters.length} Bab)
              </h2>
              <span className="text-[11px] font-semibold text-[#08665B]">Shokyuu 1</span>
            </div>

            <div className="max-h-[68vh] space-y-1.5 overflow-y-auto pr-1">
              {filteredChapters.map((c) => {
                const isActive = c.chapter === activeChapter.chapter;
                const done = completedChapters.includes(c.chapter);
                return (
                  <button
                    key={c.chapter}
                    type="button"
                    onClick={() => handleSelectChapter(c.chapter)}
                    className={`flex w-full items-start gap-3 rounded-2xl border p-3 text-left transition ${
                      isActive
                        ? "border-[#08665B] bg-[#08665B] text-white shadow-xs"
                        : "border-[#192741]/8 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/40"
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">
                      {done ? (
                        <CheckCircle2
                          className={`h-4 w-4 ${isActive ? "text-[#F6C48B]" : "text-[#08665B]"}`}
                        />
                      ) : (
                        <Circle
                          className={`h-4 w-4 ${isActive ? "text-white/50" : "text-[#192741]/30"}`}
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[11px] font-extrabold ${
                            isActive ? "text-[#F6C48B]" : "text-[#08665B]"
                          }`}
                        >
                          Bab {c.chapter}
                        </span>
                        <span
                          className={`truncate text-[10px] ${
                            isActive ? "text-white/75" : "text-[#192741]/50"
                          }`}
                        >
                          {c.patterns.length} pola · {c.vocab.length} kata
                        </span>
                      </div>
                      <div className="truncate text-xs font-bold">{c.titleId}</div>
                      <div
                        className={`truncate text-[11px] ${
                          isActive ? "text-white/80" : "text-[#192741]/60"
                        }`}
                      >
                        {c.titleJa}
                      </div>
                    </div>
                  </button>
                );
              })}

              {filteredChapters.length === 0 && (
                <div className="py-8 text-center text-xs text-[#192741]/60">
                  Tidak ada bab yang cocok dengan pencarian &ldquo;{search}&rdquo;.
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* Right: Active Chapter Workspace */}
        <section
          className={`lg:col-span-8 ${
            mobileView === "list" ? "hidden lg:block" : "block"
          }`}
        >
          <div id="materi-bab" className="scroll-mt-20" />
          <PemulaChapterWorkspace
            key={activeChapter.chapter}
            chapter={activeChapter}
            isCompleted={completedChapters.includes(activeChapter.chapter)}
            onToggleComplete={toggleComplete}
            onMarkComplete={markComplete}
            hasPrev={activeChapter.chapter > 1}
            hasNext={activeChapter.chapter < PEMULA_CHAPTERS.length}
            onPrev={() => setSelectedChapterNum((n) => Math.max(1, n - 1))}
            onNext={() => setSelectedChapterNum((n) => Math.min(PEMULA_CHAPTERS.length, n + 1))}
            onBackMobile={() => setMobileView("list")}
          />
        </section>
      </div>
        </>
      )}
    </div>
  );
}
