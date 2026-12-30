"use client";

import { useLearning } from "@/components/LearningProvider";
import { SswCalculator } from "./SswCalculator";

import React, { useEffect, useMemo, useState } from "react";
import {
  Award,
  BedDouble,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  PhoneCall,
  RotateCcw,
  Table2,
  Volume2,
  XCircle,
} from "lucide-react";
import {
  HOTEL_CAIPT_TRAPS,
  HOTEL_CBT_QUESTIONS,
  HOTEL_EXAM_PACKS,
  HOTEL_JTA_GLOSSARY,
  HOTEL_JTA_MANUAL_PARTS,
  HOTEL_KEY_METRICS,
  type HotelPackId,
} from "@/data/sswHotelData";
import { SswChapterStepper } from "@/components/SswChapterStepper";

type HotelTab = "cbt" | "ringkasan" | "manual";

const STORAGE_HOTEL_DONE_KEY = "ai_sensei_ssw_hotel_done_v1";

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
  const learning = useLearning();
  const [tab, setTab] = useState<HotelTab>("cbt");
  const [doneParts, setDoneParts] = useState<string[]>([]);
  const [cbtPack, setCbtPack] = useState<HotelPackId | "all">("hp1");
  const [examLangMode, setExamLangMode] = useState<"jp_only" | "bilingual">("jp_only");
  const [maratonVisible, setMaratonVisible] = useState(25);
  const [answers, setAnswers] = useState<Record<string, "A" | "B" | "C" | "D">>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = learning.getItem(STORAGE_HOTEL_DONE_KEY);
      if (raw) setDoneParts(JSON.parse(raw) as string[]);
    } catch {
      // ignore
    }
  }, []);

  const togglePartDone = (id: string) => {
    setDoneParts((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        learning.setItem(STORAGE_HOTEL_DONE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      if (!exists) learning.addXp(15);
      return next;
    });
  };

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
          <div className="text-[11px] font-semibold text-[#192741]/60">Simulasi Ujian CAIPT</div>
          <div className="mt-1 text-base font-extrabold text-[#192741]">
            {HOTEL_CBT_QUESTIONS.length} Soal ujian berbasis komputer
          </div>
          <div className="text-[11px] text-[#192741]/60">{HOTEL_EXAM_PACKS.length} Paket × 25 Soal (JP + ID)</div>
        </div>
        <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs">
          <div className="text-[11px] font-semibold text-[#192741]/60">Skor latihan saat ini</div>
          <div className="mt-1 text-base font-extrabold text-[#192741]">
            {checkedCount > 0
              ? `${scorePct}% (${correctCount}/${filteredQuestions.length})`
              : "Belum dikerjakan"}
          </div>
          <div className="text-[11px] text-[#192741]/60">Standar lulus CAIPT: ≥ 65%</div>
        </div>
      </div>

      {/* 3-Tab Bar */}
      <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto rounded-2xl border border-[#192741]/10 bg-white p-2 shadow-sm sm:flex-wrap sm:p-2.5">
        {(
          [
            {
              id: "cbt",
              label: `1. Simulasi Ujian Perhotelan (${HOTEL_CBT_QUESTIONS.length} Soal · ${HOTEL_EXAM_PACKS.length} Paket)`,
              icon: ClipboardCheck,
            },
            {
              id: "ringkasan",
              label: "2. Standar, Ukuran Bed & Jebakan ○/× CAIPT",
              icon: Table2,
            },
            {
              id: "manual",
              label: "3. Manual Hidup, Kerja & Karier (観光庁)",
              icon: BookOpen,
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

      {/* TAB 3: MANUAL RESMI JAPAN TOURISM AGENCY (観光庁) */}
      {tab === "manual" && (
        <div className="space-y-4">
          <div className="rounded-3xl border border-[#08665B]/25 bg-[#FAF9F5] p-4 shadow-xs sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#08665B]/12 px-3 py-1 text-[11px] font-bold text-[#08665B]">
                  <BookOpen className="h-3.5 w-3.5" /> Badan Pariwisata Jepang (観光庁 · JTA)
                </span>
                <h3 className="mt-2 text-base font-extrabold text-[#141413] sm:text-lg">
                  Manual Hidup, Kerja, Karier &amp; Darurat di Industri Penginapan Jepang
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#192741]/75">
                  Ringkasan terstruktur dari buku manual resmi <em>Japan Tourism Agency</em> (4
                  Bagian lengkap) untuk bekal praktis sebelum dan selama bekerja di hotel/ryokan
                  Jepang.
                </p>
              </div>
              <a
                href="https://www.mlit.go.jp/kankocho/page06_000018.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#08665B] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#065249] sm:w-auto"
              >
                <ExternalLink className="h-3.5 w-3.5 shrink-0" /> Portal Resmi 観光庁 (MLIT)
              </a>
            </div>

            {/* Emergency Numbers Strip */}
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                { label: "Ambulans & Kebakaran", val: "119", note: "救急 / 火事" },
                { label: "Polisi Jepang", val: "110", note: "事故 / 事件" },
                { label: "Medis Asing (AMDA)", val: "03-6233-9266", note: "Sen–Jum 10–15" },
                { label: "Imigrasi (B. Indonesia)", val: "03-3202-5535", note: "Layanan Selasa" },
              ].map((em) => (
                <div
                  key={em.label}
                  className="rounded-2xl border border-[#E6DFD8] bg-white p-3 text-left"
                >
                  <div className="flex items-center gap-1 text-[10.5px] font-bold text-[#192741]/60">
                    <PhoneCall className="h-3 w-3 text-[#08665B]" /> {em.label}
                  </div>
                  <div className="mt-0.5 text-sm font-black text-[#08665B]">{em.val}</div>
                  <div className="text-[10px] text-[#192741]/55">{em.note}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Parts of JTA Manual — TG2-style Step-by-Step Flow */}
          <SswChapterStepper
            progressKey={STORAGE_HOTEL_DONE_KEY}
            chapters={HOTEL_JTA_MANUAL_PARTS.map((part, idx) => {
              const packMap = ["hp1", "hp2", "hp5", "hp6"] as const;
              const targetPack = packMap[idx] ?? "hp1";
              return {
                id: part.id,
                code: part.partLabel,
                titleId: part.titleId,
                titleJa: part.titleJa,
                summaryId: part.summaryId,
                sections: part.sections,
                practiceLabel: `Latihan Ujian Terkait (${part.partLabel})`,
                onPractice: () => {
                  setCbtPack(targetPack);
                  setTab("cbt");
                },
              };
            })}
            doneIds={doneParts}
            onToggleDone={togglePartDone}
            onSpeakJa={speakJa}
          />

          {/* Official JTA Glossary */}
          <section className="rounded-3xl border border-[#192741]/10 bg-white p-4 shadow-sm sm:p-6">
            <h3 className="text-base font-bold text-[#192741]">
              Glosarium Istilah Resmi Hidup &amp; Kerja Jepang ({HOTEL_JTA_GLOSSARY.length} Istilah
              · Audio JP)
            </h3>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {HOTEL_JTA_GLOSSARY.map((item) => (
                <div
                  key={item.ja}
                  className="rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-bold text-[#192741]">{item.ja}</div>
                      <div className="text-[11px] font-semibold text-[#08665B]">
                        {item.reading} · {item.meaningId}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakJa(item.ja)}
                      className="rounded-lg bg-white p-1.5 text-[#08665B] shadow-2xs hover:bg-[#08665B] hover:text-white"
                      title="Dengar pelafalan Jepang"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="mt-1.5 text-xs text-[#192741]/75">{item.noteId}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: QUICK REFERENCE TABLE + CAIPT TRUE/FALSE TRAPS */}
      {tab === "ringkasan" && (
        <div className="space-y-4">
          <SswCalculator options={["hotel"]} />
          <section className="overflow-hidden rounded-3xl border border-[#08665B]/20 bg-white shadow-sm">
            <div className="flex items-center gap-2 bg-[#192741] px-5 py-3.5 text-white">
              <Table2 className="h-4 w-4 text-emerald-300" />
              <h3 className="text-sm font-bold">
                Tabel Hafalan Wajib SSW Perhotelan (CAIPT · Ukuran Bed, Kamiza, KPI, Hukum &amp; Darurat)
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

          <section className="rounded-3xl border border-[#192741]/10 bg-white p-4 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="inline-flex rounded-full bg-amber-100 px-2.5 py-0.5 text-[10.5px] font-bold text-amber-900">
                  Jebakan Ujian Resmi CAIPT · Benar (○) vs Salah (×)
                </span>
                <h3 className="mt-1.5 text-base font-bold text-[#192741]">
                  {HOTEL_CAIPT_TRAPS.length} Pernyataan Jebakan Paling Sering Keluar di Ujian Hotel
                </h3>
              </div>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {HOTEL_CAIPT_TRAPS.map((trap, i) => (
                <div
                  key={trap.statementJa}
                  className={`rounded-2xl border p-3.5 text-xs ${
                    trap.isTrue
                      ? "border-emerald-500/25 bg-emerald-50/50"
                      : "border-rose-500/25 bg-rose-50/50"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                        trap.isTrue ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"
                      }`}
                    >
                      #{i + 1} · {trap.isTrue ? "○ BENAR" : "× SALAH"}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakJa(trap.statementJa)}
                      className="rounded-lg bg-white p-1.5 text-[#08665B] shadow-2xs hover:bg-[#08665B] hover:text-white"
                      title="Dengar kalimat Jepang"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="mt-2 font-bold text-[#192741]">{trap.statementJa}</p>
                  <p className="mt-0.5 text-[#192741]/70">{trap.statementId}</p>
                  <p className="mt-2 rounded-xl bg-white/85 px-2.5 py-2 leading-relaxed text-[#192741]/85">
                    {trap.reasonId}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Latihan Ujian Hotel */}
      {tab === "cbt" && (
        <div className="space-y-4">
          {/* Exam Language Mode Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#08665B]/25 bg-[#FAF9F5] p-3.5">
            <div className="flex items-center gap-2">
              <BedDouble className="h-4 w-4 shrink-0 text-[#08665B]" />
              <div className="text-xs text-[#192741]">
                <strong>Format Ujian Resmi CAIPT Perhotelan:</strong> Latihan soal ujian berbasis komputer berbahasa{" "}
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
                宿泊業 · {HOTEL_EXAM_PACKS.length} Paket Gabungan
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
                          if (selected === q.correctKey) learning.addXp(10);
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
                          {q.sourcePage && <a className="mt-2 inline-block underline" target="_blank" rel="noreferrer"
                            href={`https://www.zenryoren.jp/wp/wp-content/uploads/2025/09/インドネシア語テキスト翻訳.pdf#page=${q.sourcePage.split("–")[0]}`}>
                            Acuan topik · Zenryoren Indonesia hlm. {q.sourcePage} ↗
                          </a>}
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
