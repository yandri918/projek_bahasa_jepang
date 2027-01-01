"use client";
import { ReadingPractice } from "@/components/ReadingPractice";

import { useLearning } from "@/components/LearningProvider";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  Layers,
  Lightbulb,
  MessageSquareText,
  PenTool,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from "lucide-react";
import { AiDeepExplainPanel } from "@/components/AiDeepExplainPanel";
import {
  BelajarLevelMaterials,
  type MaterialTab,
} from "@/components/BelajarLevelMaterials";
import { FocusWorkspaceModal } from "@/components/FocusWorkspaceModal";
import { BELAJAR_LEVEL_META, BELAJAR_UNITS } from "@/data/belajarCurriculum";
import { BUNPOU_LEVEL_TOTALS, KANJI_LEVEL_TOTALS, KOTOBA_LEVEL_TOTALS } from "@/data/jlptCounts";
import { recordMistake } from "@/lib/mistakeNotebook";

type JlptLevel = 5 | 4 | 3 | 2 | 1;

const COMPLETED_STORAGE_KEY = "ai_sensei_belajar_completed_units_v1";

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const clean = text.replace(/（\s*）/g, "、").replace(/\(\s*\)/g, "、");
  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = "ja-JP";
  utter.rate = 0.88;
  window.speechSynthesis.speak(utter);
}

export default function BelajarMultiLevelPage() {
  const learning = useLearning();
  const [level, setLevel] = useState<JlptLevel>(5);
  const [activeTab, setActiveTab] = useState<"units" | MaterialTab>("units");
  const [selectedUnitId, setSelectedUnitId] = useState<string>("n5-u1");
  const [unitModalOpen, setUnitModalOpen] = useState(false);
  const [completedUnits, setCompletedUnits] = useState<string[]>([]);

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [showFurigana, setShowFurigana] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const [showCheatSheet, setShowCheatSheet] = useState(true);
  const [quickMode, setQuickMode] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [mistakes, setMistakes] = useState<Record<string,string>>({});

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const levelParam = Number(params.get("level"));
    const tab = params.get("tab");
    if (tab === "kotoba" || tab === "bunpou" || tab === "kanji") setActiveTab(tab);
    if (params.get("mode") === "5min") {
      setQuickMode(true);
      setShowCheatSheet(false);
    }

    let done: string[] = [];
    try {
      const saved = JSON.parse(learning.getItem(COMPLETED_STORAGE_KEY) ?? "[]");
      if (Array.isArray(saved)) {
        done = BELAJAR_UNITS.filter(u => saved.includes(u.id)).map(u => u.id);
        setCompletedUnits(done);
      }
    } catch {
      // Keep explicit lesson links usable even with a damaged local snapshot.
    }
    const inLevel = BELAJAR_UNITS.filter(u => u.jlptLevel === levelParam);
    const pool = inLevel.length ? inLevel : BELAJAR_UNITS;
    const requested = pool.find(u => u.id === params.get("unit"));
    const resume = requested ?? pool.find(u => !done.includes(u.id)) ?? pool[0];
    setLevel(resume.jlptLevel);
    setSelectedUnitId(resume.id);
    if (requested && !tab) {
      requestAnimationFrame(() => document.getElementById("materi-unit")?.scrollIntoView());
    }
  }, []);

  const unitsInLevel = useMemo(
    () => BELAJAR_UNITS.filter((u) => u.jlptLevel === level),
    [level]
  );

  const activeUnit =
    unitsInLevel.find((u) => u.id === selectedUnitId) ?? unitsInLevel[0];
  const activeUnitIdx = unitsInLevel.findIndex((u) => u.id === activeUnit.id);
  const exercise = activeUnit.exercises[index] ?? activeUnit.exercises[0];
  const isCorrect = submitted && selected === exercise.correctAnswer;

  const resetSession = () => {
    setMistakes({});
    setIndex(0);
    setSelected(null);
    setSubmitted(false);
    setShowHint(false);
    setCorrectCount(0);
    setFinished(false);
  };

  const handleSelectLevel = (lvl: JlptLevel) => {
    setLevel(lvl);
    const units = BELAJAR_UNITS.filter(u=>u.jlptLevel===lvl);
    const first = units.find(u=>!completedUnits.includes(u.id)) ?? units[0];
    if (first) setSelectedUnitId(first.id);
    resetSession();
  };

  const handleSelectUnit = (unitId: string) => {
    setUnitModalOpen(true);
    if (unitId === activeUnit.id) return;
    setSelectedUnitId(unitId);
    resetSession();
  };

  const markUnitDone = (unitId: string) => {
    if (completedUnits.includes(unitId)) return;
    const next = [...completedUnits, unitId];
    setCompletedUnits(next);
    try {
      learning.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleSubmit = () => {
    if (!selected || submitted) return;
    setSubmitted(true);
    if (selected === exercise.correctAnswer) {
      setCorrectCount((prev) => prev + 1);
    } else {
      setMistakes(prev=>({...prev,[exercise.id]:selected}));
      recordMistake(learning, {
        id: `belajar:${exercise.id}`,
        source: "belajar",
        jlptLevel: activeUnit.jlptLevel,
        categoryLabel: `${activeUnit.code} · ${activeUnit.titleId}`,
        promptJa: exercise.promptJa,
        promptSub: exercise.promptId,
        options: exercise.options,
        correctAnswer: exercise.correctAnswer,
        lastWrongAnswer: selected,
        explanationId: exercise.explanationId,
      });
    }
  };

  const handleNext = () => {
    if (index + 1 >= activeUnit.exercises.length) {
      setFinished(true);
      const xpEarned = correctCount * 15;
      if (correctCount >= Math.ceil(activeUnit.exercises.length * 0.5)) {
        markUnitDone(activeUnit.id);
      }
      try {
        learning.setItem(
          "ai_sensei_u04_last",
          JSON.stringify({
            unitId: activeUnit.id,
            correct: correctCount,
            total: activeUnit.exercises.length,
            xp: xpEarned,
            at: new Date().toISOString(),
          })
        );
        learning.addXp(xpEarned);
      } catch {
        // ignore storage errors
      }
      return;
    }
    setIndex((prev) => prev + 1);
    setSelected(null);
    setSubmitted(false);
    setShowHint(false);
  };

  const totalExercises = BELAJAR_UNITS.reduce((acc, u) => acc + u.exercises.length, 0);
  const overallPct = Math.round((completedUnits.length / BELAJAR_UNITS.length) * 100);
  const levelMeta = BELAJAR_LEVEL_META[level];
  const nextUnitInLevel = [...unitsInLevel.slice(activeUnitIdx+1),...unitsInLevel.slice(0,activeUnitIdx)]
    .find(u=>!completedUnits.includes(u.id));
  const minimum = Math.ceil(activeUnit.exercises.length * 0.5);
  const passed = correctCount >= minimum;

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-[#08665B] via-[#0e5a63] to-[#192741] p-5 text-white shadow-sm sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold">
                <BookOpen className="h-3.5 w-3.5 text-[#F6C48B]" />
                Pusat Materi Terpadu · JLPT N5 sampai N1
              </div>
              {quickMode && (
                <span className="inline-flex items-center rounded-full bg-[#F6C48B]/25 px-2.5 py-1 text-[11px] font-bold text-[#F6C48B]">
                  Mode Cepat 5 Menit
                </span>
              )}
            </div>
            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Belajar Interaktif Per Level (N5–N1)
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-white/85 sm:text-sm">
              {BELAJAR_UNITS.length} unit latihan tata bahasa &amp; nuansa mendalam dari{" "}
              <strong>N5 hingga N1</strong> ({totalExercises} soal interaktif), lengkap dengan
              rumus, dialog audio, tab <strong>Kosakata, Tata Bahasa, dan Kanji</strong> per level, serta
              poin XP.
            </p>
          </div>

          <div className="w-full rounded-2xl bg-white/12 p-4 backdrop-blur-xs sm:w-64">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>Progres Total Belajar</span>
              <span>{overallPct}%</span>
            </div>
            <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-[#F6C48B] transition-all"
                style={{ width: `${overallPct}%` }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between text-[11px] text-white/80">
              <span>{completedUnits.length} / {BELAJAR_UNITS.length} Unit selesai</span>
              <span>+15 XP / soal</span>
            </div>
          </div>
        </div>
      </section>

      <details className="rounded-2xl border border-[#08665B]/20 bg-white p-4 text-sm text-[#192741]">
        <summary className="cursor-pointer font-bold text-[#08665B]">Panduan istilah bahasa Jepang</summary>
        <dl className="mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["Kosakata", "言葉", "Kotoba"],
            ["Tata bahasa", "文法", "Bunpou"],
            ["Menyimak", "聴解", "Choukai"],
            ["Membaca", "読解", "Dokkai"],
            ["Percakapan", "会話", "Kaiwa"],
            ["Latihan", "練習", "Renshuu"],
            ["Pengulangan", "復習", "Fukushuu"],
            ["Contoh kalimat", "例文", "Reibun"],
            ["Penjelasan", "説明", "Setsumei"],
            ["Urutan goresan", "書き順", "Kakijun"],
            ["Soal", "問題", "Mondai"],
            ["Salam dan sapaan", "挨拶", "Aisatsu"],
          ].map(([meaning, japanese, reading]) => (
            <div key={reading}>
              <dt className="font-semibold">{meaning}</dt>
              <dd><span lang="ja">{japanese}</span> · {reading}</dd>
            </div>
          ))}
          <div>
            <dt className="font-semibold">Onyomi <span lang="ja">（音読み）</span></dt>
            <dd>Dalam <span lang="ja">富士山</span> (Fuji-san), kanji <span lang="ja">山</span> dibaca <strong>san</strong>.</dd>
          </div>
          <div>
            <dt className="font-semibold">Kunyomi <span lang="ja">（訓読み）</span></dt>
            <dd>Saat berdiri sendiri sebagai kata “gunung”, <span lang="ja">山</span> dibaca <strong>yama</strong>.</dd>
          </div>
        </dl>
      </details>

      {/* Level Selector (N5 - N1) */}
      <section className="rounded-3xl border border-[#192741]/10 bg-white p-4 shadow-xs">
        <div className="grid grid-cols-5 gap-2">
          {([5, 4, 3, 2, 1] as const).map((lvl) => {
            const lvlUnits = BELAJAR_UNITS.filter((u) => u.jlptLevel === lvl);
            const lvlDone = lvlUnits.filter((u) => completedUnits.includes(u.id)).length;
            const active = level === lvl;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => handleSelectLevel(lvl)}
                className={`rounded-2xl border px-2 py-2.5 text-center transition ${
                  active
                    ? "border-[#08665B] bg-[#08665B] text-white shadow-xs"
                    : "border-[#192741]/10 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/45"
                }`}
              >
                <div className="text-sm font-extrabold">N{lvl}</div>
                <div
                  className={`mt-0.5 text-[10px] font-semibold ${
                    active ? "text-[#F6C48B]" : "text-[#192741]/60"
                  }`}
                >
                  {lvlDone}/{lvlUnits.length} Unit
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#192741]/10 pt-3">
          <div>
            <div className="text-xs font-extrabold text-[#08665B]">
              {levelMeta.badge} · {levelMeta.title}
            </div>
            <p className="text-xs text-[#192741]/70">{levelMeta.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setShowFurigana((prev) => !prev)}
            className="rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-1.5 text-xs font-bold text-[#192741]"
          >
            Furigana: {showFurigana ? "Aktif" : "Mati"}
          </button>
        </div>

        <ReadingPractice key={level} level={level}/>
        {/* 4 Unified Material Tabs inside Selected Level */}
        <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#192741]/10 pt-3 sm:grid-cols-4">
          {(
            [
              { id: "units", label: `Latihan Unit (${unitsInLevel.length})`, icon: BookOpen },
              { id: "kotoba", label: `Kosakata N${level} (${KOTOBA_LEVEL_TOTALS[level]})`, icon: Layers },
              { id: "bunpou", label: `Tata Bahasa N${level} (${BUNPOU_LEVEL_TOTALS[level]})`, icon: BookMarked },
              { id: "kanji", label: `Kanji N${level} (${KANJI_LEVEL_TOTALS[level]})`, icon: PenTool },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const isAct = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-2xl border px-3 py-2.5 text-xs font-extrabold transition ${
                  isAct
                    ? "border-[#192741] bg-[#192741] text-white shadow-xs"
                    : "border-[#192741]/10 bg-[#FAF8F3] text-[#192741]/80 hover:border-[#08665B]/45"
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Unit Cards within Active Level (shown when Latihan Unit tab active) */}
        {activeTab === "units" && (
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {unitsInLevel.map((u) => {
            const isSelected = u.id === activeUnit.id;
            const isDone = completedUnits.includes(u.id);
            return (
              <button
                key={u.id}
                type="button"
                onClick={() => handleSelectUnit(u.id)}
                className={`rounded-2xl border p-3.5 text-left transition ${
                  isSelected
                    ? "border-[#08665B] bg-[#08665B]/8 shadow-xs"
                    : "border-[#192741]/10 bg-[#FAF8F3] hover:border-[#08665B]/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold text-[#08665B]">{u.code}</span>
                  {isDone ? (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-[#08665B] px-2 py-0.5 text-[10px] font-bold text-white">
                      <CheckCircle2 className="h-3 w-3" /> Selesai
                    </span>
                  ) : (
                    <span className="text-[10px] font-semibold text-[#192741]/55">
                      {u.exercises.length} soal
                    </span>
                  )}
                </div>
                <div className="mt-1 text-xs font-extrabold text-[#192741]">{u.titleId}</div>
                <div className="mt-0.5 truncate text-[11px] text-[#192741]/60">{u.titleJa}</div>
              </button>
            );
          })}
          </div>
        )}
      </section>

      {activeTab !== "units" ? (
        <BelajarLevelMaterials
          level={level}
          activeTab={activeTab}
          showFurigana={showFurigana}
        />
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#08665B]/25 bg-white px-5 py-3.5 shadow-xs">
            <div className="text-xs">
              <span className="font-bold text-[#08665B]">{activeUnit.code}</span>{" "}
              <span className="font-bold text-[#141413]">· {activeUnit.titleId}</span>
              <span className="ml-2 text-[#192741]/60">({activeUnit.exercises.length} soal latihan)</span>
            </div>
            <button
              type="button"
              onClick={() => setUnitModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#065249] active:scale-[0.97]"
            >
              <Sparkles className="h-3.5 w-3.5" /> Buka Unit di Pop-Up Fokus
            </button>
          </div>

          <FocusWorkspaceModal
            open={unitModalOpen}
            onClose={() => setUnitModalOpen(false)}
            title={`${activeUnit.code} · ${activeUnit.titleId}`}
            badge={`JLPT N${activeUnit.jlptLevel} · Mode Fokus Unit`}
            fullHref={`/belajar?level=${activeUnit.jlptLevel}&unit=${activeUnit.id}`}
          >
            <div className="space-y-5">
          {/* Mini-Cheat Sheet (Ringkasan Materi Unit) */}
      <section id="materi-unit" className="scroll-mt-20 rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wide text-[#08665B]">
              {activeUnit.code} · {activeUnit.titleJa}
            </span>
            <h2 className="text-base font-extrabold text-[#192741]">{activeUnit.titleId}</h2>
          </div>
          <button
            type="button"
            onClick={() => setShowCheatSheet((p) => !p)}
            className="inline-flex items-center gap-1 rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-1.5 text-xs font-bold text-[#192741]"
          >
            <Lightbulb className="h-3.5 w-3.5 text-[#E77960]" />
            {showCheatSheet ? "Sembunyikan Ringkasan" : "Lihat Ringkasan Materi"}
          </button>
        </div>

        {showCheatSheet && (
          <div className="mt-3 space-y-3.5">
            <div className="rounded-2xl bg-[#FAF8F3] p-4 text-xs text-[#192741]">
              <p className="font-semibold text-[#192741]/85">{activeUnit.summaryId}</p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-[#192741]/85">
                {activeUnit.keyPoints.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>

            {activeUnit.grammarFormulas && activeUnit.grammarFormulas.length > 0 && (
              <div className="grid gap-2.5 sm:grid-cols-3">
                {activeUnit.grammarFormulas.map((gf, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-[#08665B]/15 bg-[#08665B]/4 p-3.5 text-xs"
                  >
                    <div className="font-extrabold text-[#08665B]">{gf.pattern}</div>
                    <div className="mt-1 rounded-lg bg-white/85 px-2 py-1 font-mono text-[11px] text-[#192741]/80">
                      {gf.formula}
                    </div>
                    <div className="mt-1.5 font-bold text-[#192741]">{gf.meaning}</div>
                    <p className="mt-0.5 leading-relaxed text-[#192741]/70">{gf.nuance}</p>
                  </div>
                ))}
              </div>
            )}

            {activeUnit.miniDialogue && (
              <div className="rounded-2xl border border-[#192741]/10 bg-white p-4">
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#192741]">
                  <MessageSquareText className="h-4 w-4 text-[#08665B]" />
                  Dialog Kontekstual: {activeUnit.miniDialogue.title}
                </div>
                <div className="mt-2.5 space-y-2">
                  {activeUnit.miniDialogue.lines.map((line, i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between gap-2 rounded-xl bg-[#FAF8F3] p-3 text-xs"
                    >
                      <div>
                        <span className="inline-block rounded-md bg-[#192741] px-1.5 py-0.5 text-[10px] font-bold text-white">
                          {line.speaker}
                        </span>
                        <div className="mt-1 text-sm font-bold text-[#192741]">{line.ja}</div>
                        {showFurigana && (
                          <div className="text-[11px] text-[#192741]/60">{line.furigana}</div>
                        )}
                        <div className="mt-0.5 font-medium text-[#08665B]">{line.id}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakJa(line.ja)}
                        title="Dengarkan dialog"
                        className="shrink-0 rounded-lg bg-white p-1.5 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeUnit.commonMistakes && activeUnit.commonMistakes.length > 0 && (
              <div className="rounded-2xl border border-[#E77960]/30 bg-[#E77960]/8 p-3.5 text-xs text-[#192741]">
                <div className="flex items-center gap-1.5 font-extrabold text-[#b8462c]">
                  <AlertTriangle className="h-4 w-4" />
                  Jebakan Umum Pembelajar
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[#192741]/85">
                  {activeUnit.commonMistakes.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>
            )}

            <AiDeepExplainPanel
              compact
              itemKind="bunpou"
              itemKey={`belajar-unit-${activeUnit.id}`}
              title={`${activeUnit.code}: ${activeUnit.titleJa}`}
              reading={activeUnit.titleId}
              meaningId={activeUnit.summaryId}
              jlptLevel={activeUnit.jlptLevel}
              extra={activeUnit.keyPoints.join(" | ")}
            />
          </div>
        )}
      </section>

      {/* Active Drill Workspace */}
      {finished ? (
        <div className="mx-auto max-w-xl rounded-3xl border border-[#192741]/12 bg-white p-7 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#08665B]/12 text-[#08665B]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h2 className="mt-4 text-2xl font-bold text-[#192741]">
            {activeUnit.code} · {passed ? "Tuntas" : "Perlu latihan lagi"}
          </h2>
          <p className="mt-2 text-sm text-[#192741]/75">
            Kamu menjawab benar <strong>{correctCount}</strong> dari{" "}
            <strong>{activeUnit.exercises.length}</strong> soal (
            {Math.round((correctCount / activeUnit.exercises.length) * 100)}%) dan memperoleh{" "}
            <strong className="text-[#08665B]">+{correctCount * 15} XP</strong>.
          </p>

          {!passed && <p className="mt-2 text-sm text-amber-900">Untuk menuntaskan unit ini, jawab minimal {minimum} soal dengan benar dalam satu sesi.</p>}
          {activeUnit.exercises.filter(q=>mistakes[q.id]).map(q=>(
            <article key={q.id} className="mt-3 space-y-1 rounded-xl bg-slate-50 p-4 text-left text-sm">
              <p lang="ja" className="font-bold">{q.promptJa}</p>
              <p>{q.promptId}</p>
              <p>Jawabanmu <strong>{mistakes[q.id]}</strong> · Jawaban benar <strong className="text-teal-800">{q.correctAnswer}</strong></p>
              <p>{q.explanationId}</p>
            </article>
          ))}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link className="self-center text-sm font-bold text-teal-800 underline" href="/progres">Lihat Kanban</Link>
            <button
              type="button"
              onClick={resetSession}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/15 px-4 py-2.5 text-sm font-semibold text-[#192741] hover:bg-[#FAF8F3]"
            >
              <RotateCcw className="h-4 w-4" /> Ulangi Unit
            </button>
            {passed && (nextUnitInLevel ? (
              <button
                type="button"
                onClick={() => handleSelectUnit(nextUnitInLevel.id)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#065249]"
              >
                Lanjut ke {nextUnitInLevel.code} <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <Link
                href={`/simulasi?tab=n${level}_tryout`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#065249]"
              >
                Uji di Simulasi JLPT <ArrowRight className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-2xl space-y-4">
          <div className="flex items-center justify-between text-xs font-bold text-[#192741]/70">
            <span>
              Soal {index + 1} dari {activeUnit.exercises.length}
            </span>
            <span>Skor sementara: {correctCount} benar</span>
          </div>

          <div className="h-2 w-full overflow-hidden rounded-full bg-[#192741]/10">
            <div
              className="h-full rounded-full bg-[#08665B] transition-all"
              style={{ width: `${((index + 1) / activeUnit.exercises.length) * 100}%` }}
            />
          </div>

          <div className="rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                {exercise.isTransfer && (
                  <span className="mb-2 inline-block rounded-full bg-[#E77960]/15 px-3 py-0.5 text-[11px] font-bold text-[#c9563c]">
                    Soal Aplikasi (Konteks Baru)
                  </span>
                )}
                <div className="text-xl font-bold tracking-wide text-[#192741] sm:text-2xl">
                  {exercise.promptJa}
                </div>
                {showFurigana && (
                  <div className="mt-1 text-xs text-[#192741]/60">{exercise.promptFurigana}</div>
                )}
                <div className="mt-2.5 text-sm font-semibold text-[#08665B]">
                  {exercise.promptId}
                </div>
              </div>
              <button
                type="button"
                onClick={() => speakJa(exercise.promptJa)}
                title="Dengarkan kalimat soal"
                className="shrink-0 rounded-xl border border-[#192741]/12 bg-[#FAF8F3] p-2.5 text-[#08665B] hover:border-[#08665B]"
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </div>

            {/* Options Grid */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              {exercise.options.map((opt) => {
                const isPicked = selected === opt;
                let style =
                  "border-[#192741]/15 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/50";
                if (submitted && opt === exercise.correctAnswer) {
                  style = "border-[#08665B] bg-[#08665B]/12 text-[#08665B]";
                } else if (submitted && isPicked && opt !== exercise.correctAnswer) {
                  style = "border-[#E77960] bg-[#E77960]/12 text-[#b8462c]";
                } else if (isPicked) {
                  style = "border-[#08665B] bg-[#08665B] text-white";
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={submitted}
                    onClick={() => setSelected(opt)}
                    className={`rounded-2xl border-2 px-3 py-3.5 text-base font-bold transition sm:text-lg ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {!submitted && (
              <div className="mt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setShowHint((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#192741]/65 hover:text-[#192741]"
                >
                  <HelpCircle className="h-4 w-4" />
                  {showHint ? "Sembunyikan Petunjuk" : "Lihat Petunjuk"}
                </button>
                <button
                  type="button"
                  disabled={!selected}
                  onClick={handleSubmit}
                  className="rounded-xl bg-[#08665B] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#065249] disabled:opacity-40"
                >
                  Periksa Jawaban
                </button>
              </div>
            )}

            {showHint && !submitted && (
              <div className="mt-3 rounded-xl bg-[#FAF8F3] p-3 text-xs leading-relaxed text-[#192741]/80">
                {exercise.hintId}
              </div>
            )}

            {submitted && (
              <div
                className={`mt-5 rounded-2xl border p-4 ${
                  isCorrect
                    ? "border-[#08665B]/30 bg-[#08665B]/8"
                    : "border-[#E77960]/35 bg-[#E77960]/10"
                }`}
              >
                <div className="flex items-center gap-2 font-bold">
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="h-5 w-5 text-[#08665B]" />
                      <span className="text-[#08665B]">Benar! (+15 XP)</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-5 w-5 text-[#c9563c]" />
                      <span className="text-[#c9563c]">
                        Belum tepat. Kunci: {exercise.correctAnswer}
                      </span>
                    </>
                  )}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#192741]">
                  {exercise.explanationId}
                </p>
                <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl bg-white/85 p-3 text-xs text-[#192741]/85">
                  <div>
                    <strong>Pembanding:</strong> {exercise.comparisonJa}
                  </div>
                  <button
                    type="button"
                    onClick={() => speakJa(exercise.comparisonJa)}
                    className="shrink-0 rounded-lg bg-[#FAF8F3] p-1.5 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                    title="Putar kalimat pembanding"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <Link
                    href="/sensei"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#c9563c] hover:underline"
                  >
                    <Sparkles className="h-3.5 w-3.5" /> Tanya AI Sensei lebih lanjut
                  </Link>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#065249]"
                  >
                    {index + 1 >= activeUnit.exercises.length
                      ? "Selesaikan Unit"
                      : "Soal Berikutnya"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
            </div>
          </FocusWorkspaceModal>
        </div>
      )}
    </div>
  );
}
