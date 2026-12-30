"use client";

import { useLearning } from "@/components/LearningProvider";
import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  RotateCcw,
  Sparkles,
  Star,
  Volume2,
  XCircle,
} from "lucide-react";
import { AiDeepExplainPanel } from "@/components/AiDeepExplainPanel";
import { recordMistake } from "@/lib/mistakeNotebook";

type JlptLevel = 5 | 4 | 3 | 2 | 1;
export type BankSoalSection = "moji" | "goi" | "bunpou" | "star" | "dokkai";

export interface BankSoalItem {
  id: string;
  jlptLevel: JlptLevel;
  examSession: string;
  section: BankSoalSection;
  mondaiLabel: string;
  number: number;
  passageJa?: string;
  promptJa: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  correctAnswer: string;
}

const SESSION_META: Record<JlptLevel, { session: string; count: number }> = {
  5: { session: "Desember 2022", count: 41 },
  4: { session: "Juli 2023", count: 52 },
  3: { session: "Juli 2023", count: 72 },
  2: { session: "Juli 2023", count: 64 },
  1: { session: "Juli 2023", count: 60 },
};

const SECTION_LABELS: Record<"all" | BankSoalSection, string> = {
  all: "Semua Bagian",
  moji: "Huruf (Kanji)",
  goi: "Kosakata (Goi)",
  bunpou: "Tata Bahasa (Bunpou)",
  star: "Bintang ★",
  dokkai: "Membaca (Dokkai)",
};

const bankCache = new Map<JlptLevel, BankSoalItem[]>();

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const clean = text.replace(/[（）()＿_★【】]/g, " ");
  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = "ja-JP";
  utter.rate = 0.9;
  window.speechSynthesis.speak(utter);
}

export function BankSoalResmiWorkspace() {
  const learning = useLearning();
  const [level, setLevel] = useState<JlptLevel>(5);
  const [section, setSection] = useState<"all" | BankSoalSection>("all");
  const [mode, setMode] = useState<"practice" | "exam">("practice");
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<BankSoalItem[]>([]);

  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(1200);

  useEffect(() => {
    let active = true;
    async function load() {
      if (bankCache.has(level)) {
        setItems(bankCache.get(level)!);
        return;
      }
      setLoading(true);
      try {
        const res = await fetch(`/data/bank-soal-n${level}.json`);
        const data = res.ok ? ((await res.json()) as BankSoalItem[]) : [];
        if (!active) return;
        bankCache.set(level, data);
        setItems(data);
      } finally {
        if (active) setLoading(false);
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, [level]);

  const filtered = useMemo(
    () => (section === "all" ? items : items.filter((q) => q.section === section)),
    [items, section]
  );

  const sectionCounts = useMemo(() => {
    const c = { all: items.length, moji: 0, goi: 0, bunpou: 0, star: 0, dokkai: 0 };
    for (const it of items) c[it.section] += 1;
    return c;
  }, [items]);

  const resetProgress = (nextMode?: "practice" | "exam") => {
    setIdx(0);
    setAnswers({});
    setCheckedMap({});
    setExamSubmitted(false);
    setSecondsLeft(Math.max(300, filtered.length * 45));
    if (nextMode) setMode(nextMode);
  };

  useEffect(() => {
    setIdx(0);
    setAnswers({});
    setCheckedMap({});
    setExamSubmitted(false);
    setSecondsLeft(Math.max(300, filtered.length * 45));
  }, [level, section, filtered.length]);

  useEffect(() => {
    if (mode !== "exam" || examSubmitted || filtered.length === 0) return;
    if (secondsLeft <= 0) {
      setExamSubmitted(true);
      return;
    }
    const t = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [mode, examSubmitted, secondsLeft, filtered.length]);

  const current = filtered[idx];
  const answeredCount = Object.keys(answers).length;
  const correctCount = useMemo(
    () => filtered.filter((q) => answers[q.id] === q.correctIndex).length,
    [filtered, answers]
  );

  const handleSelectOption = (q: BankSoalItem, optIdx: number) => {
    if (mode === "practice" && checkedMap[q.id]) return;
    if (mode === "exam" && examSubmitted) return;
    setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
    if (mode === "practice") {
      setCheckedMap((prev) => ({ ...prev, [q.id]: true }));
      if (optIdx === q.correctIndex) {
        learning.addXp(10);
      } else {
        recordMistake(learning, {
          id: `bank:${q.id}`,
          source: "bank_soal",
          jlptLevel: q.jlptLevel,
          categoryLabel: `${q.examSession} · ${q.mondaiLabel}`,
          promptJa: q.promptJa,
          passageJa: q.passageJa,
          options: q.options,
          correctAnswer: q.correctAnswer,
          lastWrongAnswer: q.options[optIdx],
        });
      }
    }
  };

  const handleFinishExam = () => {
    setExamSubmitted(true);
    for (const q of filtered) {
      const picked = answers[q.id];
      if (picked !== undefined && picked !== q.correctIndex) {
        recordMistake(learning, {
          id: `bank:${q.id}`,
          source: "bank_soal",
          jlptLevel: q.jlptLevel,
          categoryLabel: `${q.examSession} · ${q.mondaiLabel}`,
          promptJa: q.promptJa,
          passageJa: q.passageJa,
          options: q.options,
          correctAnswer: q.correctAnswer,
          lastWrongAnswer: q.options[picked],
        });
      }
    }
    if (correctCount > 0) {
      learning.addXp(correctCount * 10);
    }
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  return (
    <div className="space-y-5">
      {/* Level & Mode Selector */}
      <div className="space-y-4 rounded-3xl border border-[#192741]/12 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#08665B]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#08665B]">
              <BookOpen className="h-3.5 w-3.5" />
              Bank Soal Resmi JLPT · 289 Soal Terverifikasi (2022–2023)
            </div>
            <h2 className="mt-1.5 text-lg font-extrabold text-[#192741]">
              Arsip Soal Asli JLPT N5–N1 (Huruf · Kosakata · Tata Bahasa · Bintang ★ · Membaca)
            </h2>
          </div>

          <a
            href="https://drive.google.com/drive/folders/1eAYzIH8G0JseWY_PZZjfkdxViQKQPRdE"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-1.5 text-xs font-bold text-[#192741] hover:border-[#08665B]"
          >
            Arsip PDF Drive <ExternalLink className="h-3.5 w-3.5 text-[#08665B]" />
          </a>
        </div>

        {/* 5 Level Buttons */}
        <div className="grid grid-cols-5 gap-2">
          {([5, 4, 3, 2, 1] as const).map((lvl) => {
            const active = level === lvl;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevel(lvl)}
                className={`rounded-2xl border px-2 py-2.5 text-center transition ${
                  active
                    ? "border-[#08665B] bg-[#08665B] text-white shadow-xs"
                    : "border-[#192741]/12 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/50"
                }`}
              >
                <div className="text-sm font-extrabold">N{lvl}</div>
                <div
                  className={`mt-0.5 text-[10px] font-semibold ${
                    active ? "text-[#F6C48B]" : "text-[#192741]/60"
                  }`}
                >
                  {SESSION_META[lvl].count} soal
                </div>
              </button>
            );
          })}
        </div>

        {/* Section Filter + Mode Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#192741]/10 pt-3">
          <div className="flex flex-wrap gap-1.5">
            {(["all", "moji", "goi", "bunpou", "star", "dokkai"] as const).map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setSection(sec)}
                className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  section === sec
                    ? "bg-[#192741] text-white"
                    : "bg-[#FAF8F3] text-[#192741]/75 hover:bg-[#08665B]/10"
                }`}
              >
                {sec === "star" && <Star className="h-3 w-3 text-[#F6C48B]" />}
                {SECTION_LABELS[sec]} ({sectionCounts[sec]})
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 rounded-xl bg-[#FAF8F3] p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => resetProgress("practice")}
              className={`rounded-lg px-3 py-1.5 transition ${
                mode === "practice" ? "bg-[#08665B] text-white" : "text-[#192741]/70"
              }`}
            >
              Latihan Langsung
            </button>
            <button
              type="button"
              onClick={() => resetProgress("exam")}
              className={`rounded-lg px-3 py-1.5 transition ${
                mode === "exam" ? "bg-[#08665B] text-white" : "text-[#192741]/70"
              }`}
            >
              Mode Ujian Timer
            </button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      {loading || !current ? (
        <div className="rounded-3xl border border-[#192741]/10 bg-white p-10 text-center text-sm text-[#192741]/65">
          Memuat Bank Soal JLPT N{level}...
        </div>
      ) : mode === "exam" && examSubmitted ? (
        <div className="space-y-4">
          <div className="rounded-3xl border border-[#192741]/12 bg-white p-6 text-center shadow-xs">
            <div className="text-xs font-bold uppercase tracking-wide text-[#08665B]">
              Hasil Ujian · {current.examSession}
            </div>
            <div className="mt-2 text-3xl font-extrabold text-[#192741]">
              {correctCount} / {filtered.length} Benar (
              {Math.round((correctCount / filtered.length) * 100)}%)
            </div>
            <p className="mt-1 text-xs text-[#192741]/70">
              Kamu memperoleh <strong className="text-[#08665B]">+{correctCount * 10} XP</strong>.
              Tinjau kunci jawaban di bawah ini.
            </p>
            <button
              type="button"
              onClick={() => resetProgress("exam")}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#065249]"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Ulangi Paket Ini
            </button>
          </div>

          <div className="space-y-3">
            {filtered.map((q, i) => {
              const picked = answers[q.id];
              const isOk = picked === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className={`rounded-2xl border p-4 ${
                    isOk
                      ? "border-[#08665B]/25 bg-white"
                      : "border-[#E77960]/40 bg-[#E77960]/6"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[#08665B]">
                      #{i + 1} · {q.mondaiLabel}
                    </span>
                    <span className={isOk ? "text-[#08665B]" : "text-[#c9563c]"}>
                      {isOk ? "Benar" : `Salah · Kunci: ${q.correctAnswer}`}
                    </span>
                  </div>
                  <div className="mt-1.5 text-sm font-bold text-[#192741]">{q.promptJa}</div>
                  {!isOk && (
                    <div className="mt-1 text-xs text-[#192741]/75">
                      Jawabanmu: {picked !== undefined ? q.options[picked] : "(tidak dijawab)"} ·
                      Kunci: <strong className="text-[#08665B]">{q.correctAnswer}</strong>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#192741]/10 bg-white px-4 py-2.5 text-xs font-bold text-[#192741]/75">
            <span>
              {current.examSession} · Soal {idx + 1} / {filtered.length}
            </span>
            <div className="flex items-center gap-3">
              <span>
                Terjawab: {answeredCount}/{filtered.length}
              </span>
              {mode === "practice" ? (
                <span className="text-[#08665B]">Benar: {correctCount}</span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-lg bg-[#FAF8F3] px-2.5 py-1 text-[#08665B]">
                  <Clock className="h-3.5 w-3.5" /> {formatTimer(secondsLeft)}
                </span>
              )}
            </div>
          </div>

          {/* Active Question Card */}
          <div className="rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-xs">
            {current.passageJa && (
              <div className="mb-5 rounded-2xl border border-[#08665B]/20 bg-[#FAF8F3] p-4">
                <div className="flex items-center justify-between gap-2 border-b border-[#192741]/10 pb-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#08665B]">
                    Teks Bacaan (Dokkai / Wacana)
                  </span>
                  <button
                    type="button"
                    onClick={() => speakJa(current.passageJa || "")}
                    title="Dengarkan teks bacaan"
                    className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-[#08665B] hover:bg-[#08665B] hover:text-white"
                  >
                    <Volume2 className="h-3.5 w-3.5" /> Baca Teks
                  </button>
                </div>
                <div className="mt-2.5 max-h-72 overflow-y-auto whitespace-pre-line pr-1 text-sm leading-relaxed text-[#192741]">
                  {current.passageJa}
                </div>
              </div>
            )}

            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#08665B]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#08665B]">
                  {current.mondaiLabel} · No. {current.number}
                </span>
                <p className="mt-3 text-lg font-bold leading-relaxed text-[#192741] sm:text-xl">
                  {current.promptJa}
                </p>
                {current.section === "star" && (
                  <p className="mt-1 text-xs text-[#192741]/65">
                    Susun ke-4 pilihan menjadi kalimat yang benar, lalu pilih bagian yang masuk ke
                    posisi <strong>★</strong>.
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => speakJa(current.promptJa)}
                title="Dengarkan kalimat soal"
                className="shrink-0 rounded-xl border border-[#192741]/12 bg-[#FAF8F3] p-2.5 text-[#08665B] hover:border-[#08665B]"
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </div>

            <div
              className={`mt-5 grid gap-2.5 ${
                current.options.some((o) => o.length > 22) ? "grid-cols-1" : "sm:grid-cols-2"
              }`}
            >
              {current.options.map((opt, optIdx) => {
                const picked = answers[current.id] === optIdx;
                const revealed = mode === "practice" && checkedMap[current.id];
                let style =
                  "border-[#192741]/15 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/60";
                if (revealed && optIdx === current.correctIndex) {
                  style = "border-[#08665B] bg-[#08665B]/12 text-[#08665B]";
                } else if (revealed && picked && optIdx !== current.correctIndex) {
                  style = "border-[#E77960] bg-[#E77960]/12 text-[#b8462c]";
                } else if (picked) {
                  style = "border-[#08665B] bg-[#08665B] text-white";
                }
                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() => handleSelectOption(current, optIdx)}
                    className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left text-sm font-bold transition sm:text-base ${style}`}
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-black/8 text-xs font-extrabold">
                      {optIdx + 1}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* Instant Feedback + AI Sensei Explain in Practice Mode */}
            {mode === "practice" && checkedMap[current.id] && (
              <div className="mt-5 space-y-3">
                <div
                  className={`flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm font-bold ${
                    answers[current.id] === current.correctIndex
                      ? "border-[#08665B]/30 bg-[#08665B]/10 text-[#08665B]"
                      : "border-[#E77960]/35 bg-[#E77960]/10 text-[#c9563c]"
                  }`}
                >
                  {answers[current.id] === current.correctIndex ? (
                    <>
                      <CheckCircle2 className="h-5 w-5 shrink-0" />
                      <span>Tepat! (+10 XP) — Kunci: {current.correctAnswer}</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-5 w-5 shrink-0" />
                      <span>
                        Belum tepat. Kunci jawaban benar:{" "}
                        <strong>
                          ({current.correctIndex + 1}) {current.correctAnswer}
                        </strong>
                      </span>
                    </>
                  )}
                </div>

                <AiDeepExplainPanel
                  compact
                  itemKind={current.section === "bunpou" || current.section === "star" ? "bunpou" : "vocab"}
                  itemKey={`bank-${current.id}`}
                  title={current.correctAnswer}
                  reading={current.mondaiLabel}
                  meaningId={`Soal ${current.examSession}: ${current.promptJa}`}
                  jlptLevel={current.jlptLevel}
                  extra={`Pilihan: ${current.options.join(" / ")} | Kunci: ${current.correctAnswer}`}
                />
              </div>
            )}

            {/* Navigation Footer */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#192741]/10 pt-4">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => setIdx((p) => Math.max(0, p - 1))}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/15 px-4 py-2 text-xs font-bold text-[#192741] hover:bg-[#FAF8F3] disabled:opacity-40"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Sebelumnya
              </button>

              <div className="flex items-center gap-2">
                {mode === "exam" && (
                  <button
                    type="button"
                    onClick={handleFinishExam}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#E77960] px-4 py-2 text-xs font-bold text-white hover:bg-[#d6664c]"
                  >
                    <Sparkles className="h-3.5 w-3.5" /> Selesaikan &amp; Nilai
                  </button>
                )}
                <button
                  type="button"
                  disabled={idx + 1 >= filtered.length}
                  onClick={() => setIdx((p) => Math.min(filtered.length - 1, p + 1))}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white hover:bg-[#065249] disabled:opacity-40"
                >
                  Berikutnya <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Compact Question Jump Grid */}
          <div className="rounded-2xl border border-[#192741]/10 bg-white p-4">
            <div className="mb-2 text-[11px] font-bold text-[#192741]/60">
              Navigasi Nomor Soal ({filtered.length} soal)
            </div>
            <div className="flex flex-wrap gap-1.5">
              {filtered.map((q, i) => {
                const answered = answers[q.id] !== undefined;
                const isCur = i === idx;
                const isRevealedOk =
                  mode === "practice" && checkedMap[q.id] && answers[q.id] === q.correctIndex;
                const isRevealedErr =
                  mode === "practice" && checkedMap[q.id] && answers[q.id] !== q.correctIndex;
                let cls = "bg-[#FAF8F3] text-[#192741]/75 border-[#192741]/10";
                if (isRevealedOk) cls = "bg-[#08665B]/15 text-[#08665B] border-[#08665B]/40";
                else if (isRevealedErr) cls = "bg-[#E77960]/15 text-[#c9563c] border-[#E77960]/40";
                else if (answered) cls = "bg-[#192741] text-white border-[#192741]";
                if (isCur) cls += " ring-2 ring-[#08665B] ring-offset-1";
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setIdx(i)}
                    className={`h-8 w-8 rounded-lg border text-xs font-bold transition ${cls}`}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
