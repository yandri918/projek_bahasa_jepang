"use client";

import React, { useMemo, useState } from "react";
import {
  Award,
  BedDouble,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  Table2,
  Volume2,
  XCircle,
} from "lucide-react";
import {
  HOTEL_CBT_QUESTIONS,
  HOTEL_EXAM_PACKS,
  HOTEL_KEY_METRICS,
  type HotelPackId,
} from "@/data/sswHotelData";
import { addUserXpCloud } from "@/lib/accountSync";

type HotelTab = "cbt" | "ringkasan";

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const clean = text.replace(/（[^）]*）/g, "").replace(/\([^)]*\)/g, "");
  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = "ja-JP";
  utter.rate = 0.9;
  window.speechSynthesis.speak(utter);
}

export function SswHotelWorkspace() {
  const [tab, setTab] = useState<HotelTab>("cbt");
  const [cbtPack, setCbtPack] = useState<HotelPackId | "all">("hp1");
  const [examLangMode, setExamLangMode] = useState<"jp_only" | "bilingual">("jp_only");
  const [maratonVisible, setMaratonVisible] = useState(25);
  const [answers, setAnswers] = useState<Record<string, "A" | "B" | "C" | "D">>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const filteredQuestions = useMemo(() => {
    if (cbtPack === "all") return HOTEL_CBT_QUESTIONS;
    return HOTEL_CBT_QUESTIONS.filter((q) => q.packId === cbtPack);
  }, [cbtPack]);

  const checkedCount = filteredQuestions.filter((q) => revealed[q.id]).length;
  const correctCount = filteredQuestions.filter(
    (q) => revealed[q.id] && answers[q.id] === q.correctKey
  ).length;
  const scorePct =
    checkedCount > 0 ? Math.round((correctCount / filteredQuestions.length) * 100) : 0;

  return (
    <div className="space-y-5">
      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs">
          <div className="text-[11px] font-semibold text-[#192741]/60">Bidang SSW Aktif</div>
          <div className="mt-1 text-base font-extrabold text-[#192741]">
            宿泊業 · Perhotelan
          </div>
          <div className="text-[11px] text-[#08665B]">Standar Resmi CAIPT Jepang</div>
        </div>
        <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs">
          <div className="text-[11px] font-semibold text-[#192741]/60">Cakupan Ujian</div>
          <div className="mt-1 text-base font-extrabold text-[#08665B]">5 Bidang Resmi</div>
          <div className="text-[11px] text-[#192741]/60">Front · Humas · Sekkyaku · F&amp;B · K3</div>
        </div>
        <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs">
          <div className="text-[11px] font-semibold text-[#192741]/60">Bank CBT CAIPT</div>
          <div className="mt-1 text-base font-extrabold text-[#192741]">
            {HOTEL_CBT_QUESTIONS.length} Soal CBT
          </div>
          <div className="text-[11px] text-[#192741]/60">6 Paket × 25 Soal (Full JP + ID)</div>
        </div>
        <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs">
          <div className="text-[11px] font-semibold text-[#192741]/60">Skor CBT Aktif</div>
          <div className="mt-1 text-base font-extrabold text-[#192741]">
            {checkedCount > 0
              ? `${scorePct}% (${correctCount}/${filteredQuestions.length})`
              : "Belum dikerjakan"}
          </div>
          <div className="text-[11px] text-[#192741]/60">Standar lulus CAIPT: ≥ 65%</div>
        </div>
      </div>

      {/* 2-Tab Bar */}
      <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto rounded-2xl border border-[#192741]/10 bg-white p-2 shadow-sm sm:flex-wrap sm:p-2.5">
        {(
          [
            {
              id: "cbt",
              label: `1. Bank CBT CAIPT (${HOTEL_CBT_QUESTIONS.length} Soal · 6 Paket)`,
              icon: ClipboardCheck,
            },
            {
              id: "ringkasan",
              label: "2. Tabel Standar & Rumus Hotel (12 Poin)",
              icon: Table2,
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

      {/* TAB 2: QUICK REFERENCE TABLE */}
      {tab === "ringkasan" && (
        <section className="overflow-hidden rounded-3xl border border-[#08665B]/20 bg-white shadow-sm">
          <div className="flex items-center gap-2 bg-[#192741] px-5 py-3.5 text-white">
            <Table2 className="h-4 w-4 text-emerald-300" />
            <h3 className="text-sm font-bold">
              Tabel Hafalan Wajib SSW Perhotelan (CAIPT · Front, KPI, Hukum &amp; Darurat)
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF8F3] text-[#192741]/75">
                <tr>
                  <th className="px-4 py-2.5 font-bold">Topik Kunci</th>
                  <th className="px-4 py-2.5 font-bold text-[#08665B]">Standar / Rumus</th>
                  <th className="px-4 py-2.5 font-bold">Keterangan Operasional</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#192741]/10">
                {HOTEL_KEY_METRICS.map((row) => (
                  <tr key={row.topic} className="hover:bg-[#FAF9F5]">
                    <td className="px-4 py-2.5 font-bold text-[#192741]">{row.topic}</td>
                    <td className="px-4 py-2.5 font-semibold text-[#08665B]">{row.standard}</td>
                    <td className="px-4 py-2.5 text-[#192741]/80">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB 1: BANK CBT CAIPT (6 PAKET · 150 SOAL) */}
      {tab === "cbt" && (
        <div className="space-y-4">
          {/* Exam Language Mode Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#08665B]/25 bg-[#FAF9F5] p-3.5">
            <div className="flex items-center gap-2">
              <BedDouble className="h-4 w-4 shrink-0 text-[#08665B]" />
              <div className="text-xs text-[#192741]">
                <strong>Format Ujian Resmi CAIPT Perhotelan:</strong> Latihan soal CBT berbahasa{" "}
                <strong>Jepang (Kanji + Furigana)</strong> dengan opsi terjemahan Indonesia.
              </div>
            </div>
            <div className="grid w-full shrink-0 grid-cols-2 gap-1.5 rounded-xl border border-[#192741]/15 bg-white p-1 sm:flex sm:w-auto sm:items-center">
              <button
                type="button"
                onClick={() => setExamLangMode("jp_only")}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  examLangMode === "jp_only"
                    ? "bg-[#08665B] text-white"
                    : "text-[#192741]/70 hover:text-[#192741]"
                }`}
              >
                🇯🇵 Mode Ujian Asli (Full JP)
              </button>
              <button
                type="button"
                onClick={() => setExamLangMode("bilingual")}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  examLangMode === "bilingual"
                    ? "bg-[#192741] text-white"
                    : "text-[#192741]/70 hover:text-[#192741]"
                }`}
              >
                🇯🇵+🇮🇩 Mode Belajar (JP + ID)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:gap-2.5 lg:grid-cols-3">
            {HOTEL_EXAM_PACKS.map((pk) => {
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
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-bold">{pk.code}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        isSel ? "bg-white/20 text-white" : "bg-[#FAF8F3] text-[#08665B]"
                      }`}
                    >
                      {pk.group}
                    </span>
                  </div>
                  <div
                    className={`mt-1 text-xs font-bold ${
                      isSel ? "text-white" : "text-[#192741]"
                    }`}
                  >
                    {pk.label}
                  </div>
                  <p
                    className={`mt-1 line-clamp-2 text-[10.5px] ${
                      isSel ? "text-white/80" : "text-[#192741]/60"
                    }`}
                  >
                    {pk.desc}
                  </p>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setCbtPack("all");
                setMaratonVisible(25);
              }}
              className={`rounded-2xl border p-3.5 text-left transition ${
                cbtPack === "all"
                  ? "border-[#192741] bg-[#192741] text-white shadow-xs"
                  : "border-[#E6DFD8] bg-[#FAF9F5] text-[#141413] hover:border-[#192741]/50"
              }`}
            >
              <div className="text-xs font-bold">
                Mode Maraton ({HOTEL_CBT_QUESTIONS.length} Soal)
              </div>
              <div
                className={`mt-0.5 text-[10.5px] font-semibold ${
                  cbtPack === "all" ? "text-white/85" : "text-[#08665B]"
                }`}
              >
                宿泊業 · 6 Paket Gabungan
              </div>
              <p
                className={`mt-1 text-[10.5px] ${
                  cbtPack === "all" ? "text-white/80" : "text-[#192741]/60"
                }`}
              >
                Latihan menyeluruh seluruh 5 bidang resmi CAIPT
              </p>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#192741]/10 bg-white p-3.5 shadow-sm">
            <div className="flex items-center gap-2 text-xs text-[#192741]/75">
              <Award className="h-4 w-4 text-[#08665B]" />
              <span>
                Menampilkan <strong>{filteredQuestions.length} soal</strong> · Diperiksa:{" "}
                <strong>
                  {checkedCount}/{filteredQuestions.length}
                </strong>{" "}
                · Benar:{" "}
                <strong className="text-[#08665B]">
                  {correctCount} ({scorePct}%)
                </strong>
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setRevealed({});
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-[#192741]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#192741]/75 hover:border-[#08665B] hover:text-[#08665B]"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Jawaban
            </button>
          </div>

          {filteredQuestions
            .slice(0, cbtPack === "all" ? maratonVisible : filteredQuestions.length)
            .map((q, idx) => {
              const selected = answers[q.id];
              const isRev = Boolean(revealed[q.id]);
              const isCorrect = selected === q.correctKey;

              return (
                <article
                  key={q.id}
                  className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#192741] px-2.5 py-0.5 text-[11px] font-bold text-white">
                        Soal #{idx + 1}
                      </span>
                      <span className="rounded-full bg-[#08665B]/12 px-2.5 py-0.5 text-[11px] font-bold text-[#08665B]">
                        {q.subTopic}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakJa(q.questionJa)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#192741]/12 bg-[#FAF8F3] px-2.5 py-1 text-[11px] font-semibold text-[#08665B] hover:bg-[#08665B] hover:text-white"
                    >
                      <Volume2 className="h-3.5 w-3.5" /> Dengar JP
                    </button>
                  </div>

                  <p className="mt-3 text-sm font-bold leading-relaxed text-[#192741] sm:text-base">
                    {q.questionJa}
                  </p>
                  {(examLangMode === "bilingual" || isRev) && (
                    <p className="mt-1 text-xs leading-relaxed text-[#192741]/70">{q.questionId}</p>
                  )}

                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt) => {
                      const picked = selected === opt.key;
                      let cls =
                        "border-[#192741]/12 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/50";
                      if (isRev) {
                        if (opt.key === q.correctKey) {
                          cls = "border-emerald-600 bg-emerald-50 text-emerald-950";
                        } else if (picked) {
                          cls = "border-rose-500 bg-rose-50 text-rose-950";
                        }
                      } else if (picked) {
                        cls = "border-[#08665B] bg-[#08665B]/10 text-[#192741]";
                      }

                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => {
                            if (isRev) return;
                            setAnswers((prev) => ({ ...prev, [q.id]: opt.key }));
                          }}
                          className={`rounded-2xl border p-3 text-left transition ${cls}`}
                        >
                          <div className="flex items-start gap-2">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[11px] font-bold text-[#192741] shadow-2xs">
                              {opt.key}
                            </span>
                            <div>
                              <div className="text-xs font-bold leading-snug">{opt.textJa}</div>
                              {(examLangMode === "bilingual" || isRev) && (
                                <div className="mt-0.5 text-[11px] text-[#192741]/65">
                                  {opt.textId}
                                </div>
                              )}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    {!isRev ? (
                      <button
                        type="button"
                        disabled={!selected}
                        onClick={() => {
                          setRevealed((prev) => ({ ...prev, [q.id]: true }));
                          if (selected === q.correctKey) void addUserXpCloud(10);
                        }}
                        className="rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#065249] disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        Periksa Jawaban
                      </button>
                    ) : (
                      <div
                        className={`flex w-full items-start gap-2 rounded-2xl p-3.5 text-xs leading-relaxed ${
                          isCorrect
                            ? "border border-emerald-500/30 bg-emerald-50 text-emerald-950"
                            : "border border-rose-500/30 bg-rose-50 text-rose-950"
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
                              ? "Benar! (+10 XP)"
                              : `Kurang tepat. Jawaban benar: ${q.correctKey}`}
                          </div>
                          <p className="mt-0.5">{q.explanationId}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}

          {cbtPack === "all" && maratonVisible < filteredQuestions.length && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setMaratonVisible((prev) => prev + 25)}
                className="rounded-2xl bg-[#192741] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#08665B]"
              >
                Tampilkan 25 Soal Berikutnya ({maratonVisible} / {filteredQuestions.length})
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
