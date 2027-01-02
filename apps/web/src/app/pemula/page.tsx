"use client";

import { useLearning } from "@/components/LearningProvider";
import React, { useEffect, useMemo, useState } from "react";
import { StudyNavigation, paths } from "@/components/StudyNavigation";
import {
  CheckCircle2,
  Circle,
  Search,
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
  const [activeSection, setActiveSection] = useState("kana");
  const [selectedChapterNum, setSelectedChapterNum] = useState<number>(1);
  const [mobileView, setMobileView] = useState<"list" | "detail">("list");
  const [groupFilter, setGroupFilter] = useState<"ALL" | PemulaModuleGroup>("ALL");
  const [search, setSearch] = useState("");
  const [completedChapters, setCompletedChapters] = useState<number[]>([]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get("tab");
    const chapter = Number(params.get("bab"));
    if (window.location.hash === "#minna") setActiveSection("minna");
    else if (tab && paths.pemula.some(g => g.items.some(([id]) => id === tab))) setActiveSection(tab);
    else if (PEMULA_CHAPTERS.some(c => c.chapter === chapter)) {
      setActiveSection("chapters");
      setSelectedChapterNum(chapter);
      setMobileView("detail");
      requestAnimationFrame(() => document.getElementById("materi-bab")?.scrollIntoView());
    }
    try {
      const raw = learning.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const done = PEMULA_CHAPTERS.filter(c => parsed.includes(c.chapter)).map(c => c.chapter);
          setCompletedChapters(done);
          if (done.length && !tab && !chapter && !window.location.hash) {
            setActiveSection("chapters");
            setSelectedChapterNum(PEMULA_CHAPTERS.find(c => !done.includes(c.chapter))?.chapter ?? 1);
          }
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
    filteredChapters.find(c => c.chapter === selectedChapterNum) ?? filteredChapters[0] ?? PEMULA_CHAPTERS[0];
  const nextChapter = PEMULA_CHAPTERS.find(c => !completedChapters.includes(c.chapter));

  const handleSelectChapter = (num: number) => {
    setSelectedChapterNum(num);
    setMobileView("detail");
    requestAnimationFrame(() => document.getElementById("materi-bab")?.scrollIntoView({block:"start"}));
  };
  function openChapter(num: number) {
    setActiveSection("chapters");
    setGroupFilter("ALL");
    setSearch("");
    handleSelectChapter(num);
  }

  return (
    <div className="space-y-4">
      <StudyNavigation path="pemula" active={activeSection} change={id => {
        setActiveSection(id);
        if (id === "chapters") setMobileView("list");
      }} count={completedChapters.length} total={PEMULA_CHAPTERS.length}
        action={nextChapter ? (completedChapters.length ? "Lanjut Bab " : "Mulai Bab ") + nextChapter.chapter : "Tes pengulangan"}
        resume={() => nextChapter ? openChapter(nextChapter.chapter) : setActiveSection("fukushuu")} />
      {activeSection === "kana" && <KanaCanvasStudio />}
      {activeSection === "choukai" && <PemulaChoukai />}
      <div hidden={activeSection !== "minna"}><MinnaPractice book="I" /></div>
      <div hidden={activeSection !== "exam"}><MinnaExams /></div>
      {activeSection === "fukushuu" && <PemulaFukushuuPanel initialBook="I" />}
      {activeSection === "chapters" && (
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
                onClick={() => { setGroupFilter(g.id); setMobileView("list"); }}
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
              aria-label="Cari bab" onChange={(e) => { setSearch(e.target.value); setMobileView("list"); }}
              placeholder="Cari bab, pola, kosakata..."
              className="w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] py-2 pr-3 pl-9 text-xs text-[#192741] outline-none focus:border-[#08665B]"
            />
          </div>
        </div>
      </section>

      {/* Master-Detail Grid (Responsive Mobile + Desktop) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Chapter Roadmap List */}
        <aside
          className={`min-w-0 space-y-2 lg:col-span-4 ${
            mobileView === "detail" ? "hidden lg:block" : "block"
          }`}
        >
          <div className="rounded-3xl border border-[#192741]/10 bg-white p-3 shadow-xs">
            <div className="mb-2 flex items-center justify-between px-2 pt-1">
              <h2 className="text-xs font-extrabold uppercase tracking-wide text-[#192741]/65">
                Daftar bab ({filteredChapters.length})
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
                      <div className="whitespace-normal break-words text-xs font-bold">{c.titleId}</div>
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

        {filteredChapters.length > 0 && (
        <section
          className={`min-w-0 lg:col-span-8 ${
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
            onPrev={() => openChapter(activeChapter.chapter - 1)}
            onNext={() => openChapter(activeChapter.chapter + 1)}
            onBackMobile={() => setMobileView("list")}
          />
        </section>)}
      </div>
        </>
      )}
    </div>
  );
}
