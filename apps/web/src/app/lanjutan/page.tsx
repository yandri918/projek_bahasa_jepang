"use client";

import { useLearning } from "@/components/LearningProvider";
import { MinnaPractice } from "@/components/MinnaPractice";
import { MinnaExams } from "@/components/MinnaExams";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Award,
  BookOpen,
  CheckCircle2,
  Circle,
  GraduationCap,
  MessageCircle,
  Search,
  Sparkles,
} from "lucide-react";
import { PemulaChapterWorkspace } from "@/components/PemulaChapterWorkspace";
import { LANJUTAN_CHAPTERS, LANJUTAN_MODULE_GROUPS } from "@/data/lanjutanCurriculum";
import type { LanjutanModuleGroup } from "@/types/pemula";

const STORAGE_KEY = "ai_sensei_lanjutan_completed_v1";

export default function PaketLanjutanPage() {
  const learning = useLearning();
  const [selectedChapterNum, setSelectedChapterNum] = useState<number>(26);
  const [mobileView, setMobileView] = useState<"list" | "detail">("list");
  const [groupFilter, setGroupFilter] = useState<"ALL" | LanjutanModuleGroup>("ALL");
  const [search, setSearch] = useState("");
  const [completedChapters, setCompletedChapters] = useState<number[]>([]);

  useEffect(() => {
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
    return LANJUTAN_CHAPTERS.filter((c) => {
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
    LANJUTAN_CHAPTERS.find((c) => c.chapter === selectedChapterNum) ?? LANJUTAN_CHAPTERS[0];

  const completionPct = Math.round((completedChapters.length / LANJUTAN_CHAPTERS.length) * 100);

  const handleSelectChapter = (num: number) => {
    setSelectedChapterNum(num);
    setMobileView("detail");
  };

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-[#192741] via-[#124559] to-[#08665B] p-5 text-white shadow-sm sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold">
              <Award className="h-3.5 w-3.5 text-[#F6C48B]" />
              Paket Belajar Lanjutan · Kurikulum Shokyuu II Honsatsu (Bab 26–50)
            </div>
            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Jalur JLPT N4 &amp; Siap Kerja Keigo
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-white/85 sm:text-sm">
              Kurikulum 25 bab lanjutan mengikuti alur buku <strong>Minna no Nihongo II Honsatsu</strong>:
              dari Bentuk Potensial, Pasif, Kausatif, hingga <strong>Sonkeigo &amp; Kenjougo</strong> untuk wawancara dan lingkungan kerja Jepang.
            </p>
          </div>

          <div className="w-full rounded-2xl bg-white/12 p-4 backdrop-blur-xs sm:w-64">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>Progres Paket Lanjutan</span>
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
              <span>325 Kata · 125 Soal N4</span>
            </div>
          </div>
        </div>

        {/* Quick Navigation */}
        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href="/pemula"
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/25"
          >
            <GraduationCap className="h-3.5 w-3.5" /> Kembali ke Paket Pemula (Bab 1–25)
          </Link>
          <Link
            href="/sensei"
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/25"
          >
            <MessageCircle className="h-3.5 w-3.5" /> Tanya AI Sensei
          </Link>
          <Link
            href="/simulasi"
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/25"
          >
            <BookOpen className="h-3.5 w-3.5" /> Simulasi JLPT N4
          </Link>
          <Link
            href="/karier"
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/25"
          >
            <Sparkles className="h-3.5 w-3.5" /> Karier &amp; Rirekisho
          </Link>
        </div>
      </section>

      <MinnaPractice book="II" />
      <MinnaExams advanced />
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
              Semua (Bab 26–50)
            </button>
            {LANJUTAN_MODULE_GROUPS.map((g) => (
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
              placeholder="Cari bab 26–50, keigo, pasif..."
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
              <span className="text-[11px] font-semibold text-[#08665B]">Shokyuu II</span>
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
          <PemulaChapterWorkspace
            chapter={activeChapter}
            isCompleted={completedChapters.includes(activeChapter.chapter)}
            onToggleComplete={toggleComplete}
            onMarkComplete={markComplete}
            hasPrev={activeChapter.chapter > 26}
            hasNext={activeChapter.chapter < 50}
            maxChapterNum={50}
            onPrev={() => setSelectedChapterNum((n) => Math.max(26, n - 1))}
            onNext={() => setSelectedChapterNum((n) => Math.min(50, n + 1))}
            onBackMobile={() => setMobileView("list")}
          />
        </section>
      </div>
    </div>
  );
}
