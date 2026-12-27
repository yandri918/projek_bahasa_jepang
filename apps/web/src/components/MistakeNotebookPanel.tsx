"use client";

import { useLearning } from "@/components/LearningProvider";
import React, { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Play,
  RotateCcw,
  Trash2,
  Volume2,
  XCircle,
} from "lucide-react";
import { AiDeepExplainPanel } from "@/components/AiDeepExplainPanel";
import {
  clearAllMistakes,
  loadMistakes,
  markMistakeMastered,
  type MistakeEntry,
} from "@/lib/mistakeNotebook";

type LevelFilter = "all" | 5 | 4 | 3 | 2 | 1;

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const clean = text.replace(/[（）()＿_★【】]/g, " ");
  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = "ja-JP";
  utter.rate = 0.9;
  window.speechSynthesis.speak(utter);
}

export function MistakeNotebookPanel({
  onCountChange,
}: {
  onCountChange?: (count: number) => void;
}) {
  const learning = useLearning();
  const [entries, setEntries] = useState<MistakeEntry[]>([]);
  const [levelFilter, setLevelFilter] = useState<LevelFilter>("all");
  const [drillMode, setDrillMode] = useState(false);

  // Interactive drill state
  const [drillIdx, setDrillIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [masteredThisRun, setMasteredThisRun] = useState(0);

  useEffect(() => {
    const loaded = loadMistakes(learning);
    setEntries(loaded);
    onCountChange?.(loaded.length);
  }, [onCountChange]);

  const filtered = useMemo(
    () =>
      levelFilter === "all"
        ? entries
        : entries.filter((e) => e.jlptLevel === levelFilter),
    [entries, levelFilter]
  );

  const handleMarkMastered = (id: string) => {
    const next = markMistakeMastered(learning, id);
    setEntries(next);
    onCountChange?.(next.length);
  };

  const handleClearAll = () => {
    clearAllMistakes(learning);
    setEntries([]);
    setDrillMode(false);
    onCountChange?.(0);
  };

  const startDrill = () => {
    setDrillIdx(0);
    setPicked(null);
    setChecked(false);
    setMasteredThisRun(0);
    setDrillMode(true);
  };

  const currentDrill = filtered[drillIdx];

  const handleDrillPick = (opt: string) => {
    if (checked || !currentDrill) return;
    setPicked(opt);
    setChecked(true);
    if (opt === currentDrill.correctAnswer) {
      setMasteredThisRun((p) => p + 1);
      learning.addXp(15);
    }
  };

  const handleDrillNext = () => {
    if (!currentDrill) return;
    const wasCorrect = picked === currentDrill.correctAnswer;
    if (wasCorrect) {
      const nextList = markMistakeMastered(learning, currentDrill.id);
      setEntries(nextList);
      onCountChange?.(nextList.length);
      // Since current item was removed, keep same index if more remain
      const remaining =
        levelFilter === "all"
          ? nextList
          : nextList.filter((e) => e.jlptLevel === levelFilter);
      if (remaining.length === 0) {
        setDrillMode(false);
      } else if (drillIdx >= remaining.length) {
        setDrillIdx(0);
      }
    } else {
      if (drillIdx + 1 >= filtered.length) {
        setDrillIdx(0);
      } else {
        setDrillIdx((p) => p + 1);
      }
    }
    setPicked(null);
    setChecked(false);
  };

  if (entries.length === 0) {
    return (
      <div className="rounded-3xl border border-[#192741]/12 bg-white p-8 text-center shadow-xs">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#08665B]/12 text-[#08665B]">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h2 className="mt-4 text-lg font-extrabold text-[#192741]">
          Buku Kesalahan Masih Bersih!
        </h2>
        <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-[#192741]/70">
          Setiap jawaban yang salah di halaman <strong>/belajar</strong> maupun{" "}
          <strong>Bank Soal &amp; Simulasi JLPT</strong> akan otomatis tercatat di sini supaya
          bisa kamu latih ulang sampai benar-benar paham.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header & Controls */}
      <div className="space-y-3.5 rounded-3xl border border-[#192741]/12 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E77960]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#c9563c]">
              <AlertTriangle className="h-3.5 w-3.5" />
              Buku Kesalahan Otomatis · {entries.length} Soal Perlu Diulang
            </div>
            <h2 className="mt-1.5 text-lg font-extrabold text-[#192741]">
              Latih Khusus Soal yang Pernah Salah
            </h2>
            <p className="mt-0.5 text-xs text-[#192741]/65">
              Jawab benar di Mode Latih Ulang untuk menghapus soal dari daftar ini (+15 XP per soal
              dikuasai).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!drillMode ? (
              <button
                type="button"
                disabled={filtered.length === 0}
                onClick={startDrill}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white hover:bg-[#065249] disabled:opacity-40"
              >
                <Play className="h-3.5 w-3.5" /> Latih Ulang ({filtered.length} Soal)
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setDrillMode(false)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3.5 py-2 text-xs font-bold text-[#192741]"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Kembali ke Daftar
              </button>
            )}
            <button
              type="button"
              onClick={handleClearAll}
              className="inline-flex items-center gap-1 rounded-xl border border-[#E77960]/30 px-3 py-2 text-xs font-bold text-[#c9563c] hover:bg-[#E77960]/10"
            >
              <Trash2 className="h-3.5 w-3.5" /> Bersihkan
            </button>
          </div>
        </div>

        {/* Level Filter Pills */}
        <div className="flex flex-wrap gap-1.5 border-t border-[#192741]/10 pt-3">
          {(["all", 5, 4, 3, 2, 1] as const).map((lvl) => {
            const count =
              lvl === "all"
                ? entries.length
                : entries.filter((e) => e.jlptLevel === lvl).length;
            return (
              <button
                key={String(lvl)}
                type="button"
                onClick={() => {
                  setLevelFilter(lvl);
                  setDrillIdx(0);
                  setPicked(null);
                  setChecked(false);
                }}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  levelFilter === lvl
                    ? "bg-[#192741] text-white"
                    : "bg-[#FAF8F3] text-[#192741]/75 hover:bg-[#08665B]/10"
                }`}
              >
                {lvl === "all" ? `Semua (${count})` : `N${lvl} (${count})`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Re-Drill Mode */}
      {drillMode && currentDrill ? (
        <div className="rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#192741]/65">
            <span>
              Latih Ulang {drillIdx + 1} / {filtered.length} ·{" "}
              <strong className="text-[#c9563c]">Salah {currentDrill.wrongCount}x</strong>
            </span>
            {masteredThisRun > 0 && (
              <span className="text-[#08665B]">
                Dikuasai sesi ini: {masteredThisRun} (+{masteredThisRun * 15} XP)
              </span>
            )}
          </div>

          {currentDrill.passageJa && (
            <div className="mt-3 max-h-56 overflow-y-auto whitespace-pre-line rounded-2xl border border-[#08665B]/20 bg-[#FAF8F3] p-3.5 text-xs leading-relaxed text-[#192741]">
              {currentDrill.passageJa}
            </div>
          )}

          <div className="mt-4 flex items-start justify-between gap-3">
            <div>
              <span className="rounded-full bg-[#08665B]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#08665B]">
                JLPT N{currentDrill.jlptLevel} · {currentDrill.categoryLabel}
              </span>
              <p className="mt-2.5 text-lg font-bold text-[#192741]">{currentDrill.promptJa}</p>
              {currentDrill.promptSub && (
                <p className="mt-1 text-xs font-semibold text-[#08665B]">
                  {currentDrill.promptSub}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => speakJa(currentDrill.promptJa)}
              className="shrink-0 rounded-xl bg-[#FAF8F3] p-2.5 text-[#08665B] hover:bg-[#08665B] hover:text-white"
              title="Putar audio soal"
            >
              <Volume2 className="h-4 w-4" />
            </button>
          </div>

          <div
            className={`mt-5 grid gap-2.5 ${
              currentDrill.options.some((o) => o.length > 22) ? "grid-cols-1" : "sm:grid-cols-2"
            }`}
          >
            {currentDrill.options.map((opt, idx) => {
              const isPicked = picked === opt;
              let style =
                "border-[#192741]/15 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/60";
              if (checked && opt === currentDrill.correctAnswer) {
                style = "border-[#08665B] bg-[#08665B]/12 text-[#08665B]";
              } else if (checked && isPicked && opt !== currentDrill.correctAnswer) {
                style = "border-[#E77960] bg-[#E77960]/12 text-[#b8462c]";
              }
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={checked}
                  onClick={() => handleDrillPick(opt)}
                  className={`rounded-2xl border-2 px-4 py-3 text-left text-sm font-bold transition ${style}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {checked && (
            <div className="mt-5 space-y-3">
              <div
                className={`flex items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-sm font-bold ${
                  picked === currentDrill.correctAnswer
                    ? "border-[#08665B]/30 bg-[#08665B]/10 text-[#08665B]"
                    : "border-[#E77960]/35 bg-[#E77960]/10 text-[#c9563c]"
                }`}
              >
                <div className="flex items-center gap-2">
                  {picked === currentDrill.correctAnswer ? (
                    <>
                      <CheckCircle2 className="h-5 w-5" />
                      <span>Mantap! Soal ini ditandai dikuasai (+15 XP).</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-5 w-5" />
                      <span>Masih belum tepat. Kunci: {currentDrill.correctAnswer}</span>
                    </>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleDrillNext}
                  className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white hover:bg-[#065249]"
                >
                  Lanjut <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {currentDrill.explanationId && (
                <div className="rounded-xl bg-[#FAF8F3] p-3 text-xs text-[#192741]/85">
                  {currentDrill.explanationId}
                </div>
              )}

              <AiDeepExplainPanel
                compact
                itemKind="bunpou"
                itemKey={`mistake-${currentDrill.id}`}
                title={currentDrill.correctAnswer}
                reading={currentDrill.categoryLabel}
                meaningId={currentDrill.promptJa}
                jlptLevel={currentDrill.jlptLevel}
                extra={`Salah dijawab: ${currentDrill.lastWrongAnswer} | Kunci: ${currentDrill.correctAnswer}`}
              />
            </div>
          )}
        </div>
      ) : (
        /* List View */
        <div className="space-y-3">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-[#192741] px-2 py-0.5 text-[10px] font-bold text-white">
                    N{item.jlptLevel}
                  </span>
                  <span className="rounded-full bg-[#E77960]/15 px-2 py-0.5 text-[10px] font-bold text-[#c9563c]">
                    Salah {item.wrongCount}x
                  </span>
                  <span className="text-[11px] font-semibold text-[#192741]/60">
                    {item.categoryLabel}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => speakJa(item.promptJa)}
                    className="rounded-lg bg-[#FAF8F3] p-1.5 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                    title="Dengarkan soal"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMarkMastered(item.id)}
                    className="rounded-lg border border-[#08665B]/30 bg-[#08665B]/8 px-2.5 py-1 text-[11px] font-bold text-[#08665B] hover:bg-[#08665B] hover:text-white"
                  >
                    Sudah Paham ✓
                  </button>
                </div>
              </div>

              <div className="mt-2 text-sm font-bold text-[#192741]">{item.promptJa}</div>
              {item.promptSub && (
                <div className="mt-0.5 text-xs text-[#192741]/65">{item.promptSub}</div>
              )}

              <div className="mt-2.5 flex flex-wrap gap-3 text-xs">
                <span className="text-[#c9563c]">
                  Jawaban salah terakhir: <strong>{item.lastWrongAnswer}</strong>
                </span>
                <span className="text-[#08665B]">
                  Kunci benar: <strong>{item.correctAnswer}</strong>
                </span>
              </div>

              {item.explanationId && (
                <p className="mt-2 rounded-xl bg-[#FAF8F3] p-2.5 text-xs text-[#192741]/80">
                  {item.explanationId}
                </p>
              )}

              <AiDeepExplainPanel
                compact
                itemKind="bunpou"
                itemKey={`mistake-list-${item.id}`}
                title={item.correctAnswer}
                reading={item.categoryLabel}
                meaningId={item.promptJa}
                jlptLevel={item.jlptLevel}
                extra={`Salah dijawab: ${item.lastWrongAnswer} | Kunci: ${item.correctAnswer}`}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
