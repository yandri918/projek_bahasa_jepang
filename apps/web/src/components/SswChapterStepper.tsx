"use client";

import { useLearning } from "@/components/LearningProvider";
import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Volume2 } from "lucide-react";

export interface SswStepperChapter {
  id: string;
  code: string;
  titleId: string;
  titleJa?: string;
  reading?: string;
  summaryId?: string;
  sections: Array<{
    heading: string;
    points: string[];
  }>;
  examTipId?: string;
  practiceLabel?: string;
  onPractice?: () => void;
  extraContent?: React.ReactNode;
}

interface SswChapterStepperProps {
  chapters: SswStepperChapter[];
  doneIds: string[];
  onToggleDone: (id: string) => void;
  tipLabel?: string;
  onSpeakJa?: (text: string) => void;
  progressKey?: string;
}

export function SswChapterStepper({
  chapters,
  doneIds,
  onToggleDone,
  tipLabel = "Tips Ujian",
  onSpeakJa,
  progressKey,
}: SswChapterStepperProps) {
  const learning = useLearning();
  const [chapterIdx, setChapterIdx] = useState(0);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!progressKey) return;
    try {
      const saved = learning.getItem(`${progressKey}-chapter`);
      const index = Number(saved);
      if (saved !== null && Number.isInteger(index) && index >= 0 && index < chapters.length) setChapterIdx(index);
    } catch { /* Browsers may disable local storage. */ }
  }, [progressKey, chapters.length]);

  if (chapters.length === 0) return null;

  const safeIdx = Math.min(chapterIdx, chapters.length - 1);
  const ch = chapters[safeIdx];
  const isDone = doneIds.includes(ch.id);
  const completedCount = chapters.filter((c) => doneIds.includes(c.id)).length;

  const goTo = (nextIdx: number) => {
    setChapterIdx(nextIdx);
    if (progressKey) {
      try { learning.setItem(`${progressKey}-chapter`, String(nextIdx)); }
      catch { /* Navigation still works without storage. */ }
    }
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      ref={topRef}
      className="scroll-mt-20 space-y-5 rounded-3xl border border-[#192741]/10 bg-white p-4 text-sm text-[#192741] shadow-sm sm:p-6"
    >
      {/* Progress Bar (TG2 Style) */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-1">
          <strong className="text-xs font-bold text-[#192741] sm:text-sm">
            {completedCount} dari {chapters.length} bab selesai
          </strong>
          <span className="text-[11px] text-[#192741]/60">
            Alur belajar bertahap · Progres tersimpan otomatis
          </span>
        </div>
        <progress
          max={chapters.length}
          value={completedCount}
          className="mt-1.5 h-2 w-full accent-[#08665B]"
        />
      </div>

      {/* Chapter Selector Dropdown (TG2 Style) */}
      <label className="block text-xs font-bold text-[#192741] sm:text-sm">
        Pilih bab materi
        <select
          value={safeIdx}
          onChange={(e) => goTo(Number(e.target.value))}
          className="mt-1.5 w-full rounded-xl border border-[#192741]/15 bg-[#FAF9F5] p-3 text-xs font-semibold text-[#192741] outline-none focus:border-[#08665B] sm:text-sm"
        >
          {chapters.map((item, i) => (
            <option key={item.id} value={i}>
              {doneIds.includes(item.id) ? "✓ " : ""}
              {i + 1}. {item.code} — {item.titleId}
            </option>
          ))}
        </select>
      </label>

      {/* Active Chapter Content */}
      <article key={ch.id} className="space-y-4 leading-relaxed">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#08665B]/12 px-2.5 py-0.5 text-[11px] font-bold text-[#08665B]">
              {ch.code} ({safeIdx + 1}/{chapters.length})
            </span>
            {ch.titleJa && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#192741]/65">
                <span lang="ja">{ch.titleJa}</span>
                {ch.reading ? ` (${ch.reading})` : ""}
                {onSpeakJa && (
                  <button
                    type="button"
                    onClick={() => onSpeakJa(ch.titleJa!)}
                    className="rounded-md bg-[#FAF8F3] p-1 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                    title="Dengar pelafalan Jepang"
                  >
                    <Volume2 className="h-3 w-3" />
                  </button>
                )}
              </span>
            )}
          </div>
          <h2 className="mt-1.5 text-lg font-extrabold text-[#192741] sm:text-xl">
            {safeIdx + 1}. {ch.titleId}
          </h2>
        </div>

        {ch.summaryId && (
          <p className="text-xs leading-relaxed text-[#192741]/80 sm:text-sm">{ch.summaryId}</p>
        )}

        <div className="space-y-3">
          {ch.sections.map((sec) => (
            <div
              key={sec.heading}
              className="rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-4"
            >
              <h3 className="text-xs font-bold text-[#08665B] sm:text-sm">{sec.heading}</h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#192741]/85 sm:text-[13px]">
                {sec.points.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {ch.extraContent}

        {ch.examTipId && (
          <div className="rounded-2xl border border-amber-500/25 bg-amber-50/75 p-3.5 text-xs leading-relaxed text-amber-950">
            <strong>{tipLabel}:</strong> {ch.examTipId}
          </div>
        )}

        {/* Direct Practice CTA Button (TG2 Style) */}
        {ch.onPractice && (
          <div className="pt-1">
            <button
              type="button"
              onClick={ch.onPractice}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#08665B] px-4 py-3 text-xs font-bold text-white shadow-xs transition hover:bg-[#065249] sm:w-auto sm:text-sm"
            >
              {ch.practiceLabel ?? "Latihan Soal Bab Ini"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </article>

      {/* Bottom Stepper Footer: Mark Done + Prev / Next (TG2 Style) */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#192741]/10 pt-4">
        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-[#192741] sm:text-sm">
          <input
            type="checkbox"
            checked={isDone}
            onChange={() => onToggleDone(ch.id)}
            className="h-4 w-4 accent-[#08665B]"
          />
          {isDone ? "Bab selesai dipelajari ✓" : "Tandai bab selesai (+15 XP)"}
        </label>
        <div className="flex items-center gap-4">
          <button
            type="button"
            disabled={safeIdx === 0}
            onClick={() => goTo(safeIdx - 1)}
            className="text-xs font-bold text-[#08665B] transition hover:underline disabled:opacity-30 sm:text-sm"
          >
            ← Sebelumnya
          </button>
          <button
            type="button"
            disabled={safeIdx >= chapters.length - 1}
            onClick={() => goTo(safeIdx + 1)}
            className="text-xs font-bold text-[#08665B] transition hover:underline disabled:opacity-30 sm:text-sm"
          >
            Berikutnya →
          </button>
        </div>
      </div>
    </div>
  );
}
