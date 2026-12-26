"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Download,
  ExternalLink,
  FileText,
  RotateCcw,
  Search,
  Sparkles,
  Table2,
  UtensilsCrossed,
  Volume2,
  XCircle,
} from "lucide-react";
import {
  RESTAURANT_CBT_QUESTIONS,
  RESTAURANT_CHAPTERS,
  RESTAURANT_EXAM_PACKS,
  RESTAURANT_KEY_METRICS,
  RESTAURANT_OFFICIAL_PDFS,
  RESTAURANT_VOCAB_LIST,
  type RestaurantPackId,
  type RestaurantVocabItem,
} from "@/data/sswRestaurantData";
import { addUserXpCloud } from "@/lib/accountSync";

type RestTab = "materi" | "kosakata" | "cbt";
type RestVocabCat = "all" | RestaurantVocabItem["category"];

const STORAGE_REST_DONE_KEY = "ai_sensei_ssw_restaurant_done_v1";

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const clean = text.replace(/（[^）]*）/g, "").replace(/\([^)]*\)/g, "");
  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = "ja-JP";
  utter.rate = 0.9;
  window.speechSynthesis.speak(utter);
}

const VOCAB_CAT_LABELS: Record<RestVocabCat, string> = {
  all: "Semua (40)",
  bahan: "Bahan & Musim (10)",
  masak: "Memasak & Potong (12)",
  higiene: "Higiene & K3 (9)",
  pelayanan: "Pelayanan / Sekkyaku (9)",
};

export function SswRestaurantWorkspace() {
  const [tab, setTab] = useState<RestTab>("materi");
  const [doneChapters, setDoneChapters] = useState<string[]>([]);

  // Vocab filter
  const [vocabCat, setVocabCat] = useState<RestVocabCat>("all");
  const [vocabQuery, setVocabQuery] = useState("");

  // CBT state
  const [cbtPack, setCbtPack] = useState<RestaurantPackId | "all">("rp1");
  const [examLangMode, setExamLangMode] = useState<"jp_only" | "bilingual">("jp_only");
  const [maratonVisible, setMaratonVisible] = useState(25);
  const [answers, setAnswers] = useState<Record<string, "A" | "B" | "C" | "D">>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_REST_DONE_KEY);
      if (raw) setDoneChapters(JSON.parse(raw) as string[]);
    } catch {
      // ignore
    }
  }, []);

  const toggleChapterDone = (id: string) => {
    setDoneChapters((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_REST_DONE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      if (!exists) void addUserXpCloud(15);
      return next;
    });
  };

  const filteredVocab = useMemo(() => {
    const q = vocabQuery.trim().toLowerCase();
    return RESTAURANT_VOCAB_LIST.filter((v) => {
      if (vocabCat !== "all" && v.category !== vocabCat) return false;
      if (!q) return true;
      return (
        v.ja.includes(q) ||
        v.reading.includes(q) ||
        v.romaji.toLowerCase().includes(q) ||
        v.meaningId.toLowerCase().includes(q) ||
        v.usageId.toLowerCase().includes(q)
      );
    });
  }, [vocabCat, vocabQuery]);

  const filteredQuestions = useMemo(() => {
    if (cbtPack === "all") return RESTAURANT_CBT_QUESTIONS;
    return RESTAURANT_CBT_QUESTIONS.filter((q) => q.packId === cbtPack);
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
            外食業 · Restoran
          </div>
          <div className="text-[11px] text-[#08665B]">Standar Resmi OTAFF &amp; JF</div>
        </div>
        <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs">
          <div className="text-[11px] font-semibold text-[#192741]/60">Progres Materi</div>
          <div className="mt-1 text-base font-extrabold text-[#08665B]">
            {doneChapters.length} / {RESTAURANT_CHAPTERS.length} Bab Inti
          </div>
          <div className="text-[11px] text-[#192741]/60">3 Pilar JF + K3 Dapur</div>
        </div>
        <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs">
          <div className="text-[11px] font-semibold text-[#192741]/60">Kotoba &amp; Bank CBT</div>
          <div className="mt-1 text-base font-extrabold text-[#192741]">
            {RESTAURANT_VOCAB_LIST.length} Istilah · {RESTAURANT_CBT_QUESTIONS.length} Soal
          </div>
          <div className="text-[11px] text-[#192741]/60">24 Paket × 25 Soal (Full JP + ID)</div>
        </div>
        <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs">
          <div className="text-[11px] font-semibold text-[#192741]/60">Skor CBT Aktif</div>
          <div className="mt-1 text-base font-extrabold text-[#192741]">
            {checkedCount > 0
              ? `${scorePct}% (${correctCount}/${filteredQuestions.length})`
              : "Belum dikerjakan"}
          </div>
          <div className="text-[11px] text-[#192741]/60">Standar lulus OTAFF: ≥ 65%</div>
        </div>
      </div>

      {/* Official JF / OTAFF Free PDF Download Bar */}
      <div className="rounded-3xl border border-[#08665B]/20 bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#08665B]/12 text-[#08665B]">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#141413] sm:text-sm">
                Unduh 3 Buku Teks Resmi SSW Restoran (PDF Gratis · JF / OTAFF Jepang)
              </div>
              <p className="mt-0.5 text-[11px] text-[#192741]/65">
                Tautan langsung ke PDF resmi Japan Foodservice Association (日本フードサービス協会) —
                lengkap Edisi Indonesia &amp; Edisi Jepang Asli untuk 3 mata uji.
              </p>
            </div>
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            {RESTAURANT_OFFICIAL_PDFS.map((pdf) => (
              <a
                key={pdf.id}
                href={pdf.url}
                target="_blank"
                rel="noopener noreferrer"
                title={pdf.subtitle}
                className={`inline-flex w-full items-center gap-1.5 rounded-xl px-3 py-2 text-left text-xs font-bold transition sm:w-auto ${
                  pdf.highlight
                    ? "bg-[#08665B] text-white hover:bg-[#065249]"
                    : "border border-[#08665B]/30 bg-[#FAF9F5] text-[#08665B] hover:bg-[#08665B] hover:text-white"
                }`}
              >
                <Download className="h-3.5 w-3.5 shrink-0" /> <span>{pdf.title} ({pdf.sizeLabel})</span>
              </a>
            ))}
            <a
              href="https://otaff.or.jp/tokutei/gaisyoku-1/materials/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#192741]/15 bg-white px-3 py-2 text-xs font-semibold text-[#192741]/80 transition hover:border-[#08665B]/40 hover:text-[#08665B] sm:w-auto"
            >
              <ExternalLink className="h-3.5 w-3.5 shrink-0" /> Portal Resmi OTAFF
            </a>
          </div>
        </div>
      </div>

      {/* 3-Tab Bar */}
      <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto rounded-2xl border border-[#192741]/10 bg-white p-2 shadow-sm sm:flex-wrap sm:p-2.5">
        {(
          [
            { id: "materi", label: "1. Materi 3 Pilar & Tabel Cepat (Bab 1–4)", icon: BookOpen },
            {
              id: "kosakata",
              label: `2. Kotoba Restoran (${RESTAURANT_VOCAB_LIST.length} Istilah JP)`,
              icon: Sparkles,
            },
            {
              id: "cbt",
              label: `3. Bank CBT OTAFF (${RESTAURANT_CBT_QUESTIONS.length} Soal · 24 Paket)`,
              icon: ClipboardCheck,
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

      {/* TAB 1: MATERI */}
      {tab === "materi" && (
        <div className="space-y-4">
          {RESTAURANT_CHAPTERS.map((ch) => {
            const isDone = doneChapters.includes(ch.id);
            return (
              <article
                key={ch.id}
                className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#08665B]/12 px-2.5 py-0.5 text-[11px] font-bold text-[#08665B]">
                        {ch.code}
                      </span>
                      <span className="text-xs font-semibold text-[#192741]/60">
                        {ch.titleJa} ({ch.reading})
                      </span>
                    </div>
                    <h2 className="mt-1.5 text-lg font-bold text-[#192741]">{ch.titleId}</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleChapterDone(ch.id)}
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
                  {ch.summaryId}
                </p>

                <div className="mt-4 space-y-3">
                  {ch.sections.map((sec) => (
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

                <div className="mt-4 rounded-2xl border border-amber-500/25 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-950">
                  <strong>Tips Ujian OTAFF:</strong> {ch.examTipId}
                </div>
              </article>
            );
          })}

          {/* High-Yield Quick Reference Table */}
          <section className="overflow-hidden rounded-3xl border border-[#08665B]/20 bg-white shadow-sm">
            <div className="flex items-center gap-2 bg-[#192741] px-5 py-3.5 text-white">
              <Table2 className="h-4 w-4 text-emerald-300" />
              <h3 className="text-sm font-bold">
                Tabel Hafalan Wajib SSW Restoran (Musim, Ikan, Potong Pisau, Suhu, HACCP &amp; Keigo)
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF8F3] text-[#192741]/75">
                  <tr>
                    <th className="px-4 py-2.5 font-bold">Topik Kunci</th>
                    <th className="px-4 py-2.5 font-bold text-[#08665B]">Standar / Istilah</th>
                    <th className="px-4 py-2.5 font-bold">Keterangan Lapangan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#192741]/10">
                  {RESTAURANT_KEY_METRICS.map((row) => (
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
        </div>
      )}

      {/* TAB 2: KOSAKATA */}
      {tab === "kosakata" && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#192741]/10 bg-white p-3.5 shadow-sm">
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(VOCAB_CAT_LABELS) as RestVocabCat[]).map((cat) => (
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
                    <div className="text-base font-bold text-[#192741]">{v.ja}</div>
                    <div className="text-xs text-[#192741]/60">
                      {v.reading} · {v.romaji}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakJa(v.ja)}
                    className="rounded-xl border border-[#192741]/10 bg-[#FAF8F3] p-2 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                    title="Dengar pelafalan Jepang"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-2 text-sm font-bold text-[#08665B]">{v.meaningId}</div>
                <div className="mt-1.5 rounded-xl bg-[#FAF8F3] px-3 py-2 text-xs text-[#192741]/75">
                  {v.usageId}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 3: BANK CBT OTAFF (PAKET LATIHAN) */}
      {tab === "cbt" && (
        <div className="space-y-4">
          {/* Exam Language Mode Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#08665B]/25 bg-[#FAF9F5] p-3.5">
            <div className="flex items-center gap-2">
              <UtensilsCrossed className="h-4 w-4 shrink-0 text-[#08665B]" />
              <div className="text-xs text-[#192741]">
                <strong>Format Ujian Resmi OTAFF Restoran:</strong> Ujian asli menggunakan{" "}
                <strong>Bahasa Jepang (Kanji + Furigana)</strong>. Gunakan mode{" "}
                <em>Ujian Asli (Full JP)</em> untuk latihan riil atau <em>Mode Belajar (JP + ID)</em>{" "}
                saat menghafal materi.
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

          <p className="my-3 text-sm leading-relaxed text-[#192741]/80">
            Paket 7–24 berisi latihan mandiri. Tiap paket menguji 5 situasi kerja dengan 5 pertanyaan per situasi tentang tindakan dan tujuannya.{" "}
            <a className="font-semibold text-[#08665B] underline" href="https://otaff.or.jp/tokutei/gaisyoku-1/materials/" target="_blank" rel="noreferrer">Materi OTAFF ↗</a>
          </p>
          <div className="grid grid-cols-2 gap-2 sm:gap-2.5 lg:grid-cols-3">
            {RESTAURANT_EXAM_PACKS.map((pk) => {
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
                Mode Maraton ({RESTAURANT_CBT_QUESTIONS.length} Soal)
              </div>
              <div
                className={`mt-0.5 text-[10.5px] font-semibold ${
                  cbtPack === "all" ? "text-white/85" : "text-[#08665B]"
                }`}
              >
                外食業 · 24 Paket Gabungan
              </div>
              <p
                className={`mt-1 text-[10.5px] ${
                  cbtPack === "all" ? "text-white/80" : "text-[#192741]/60"
                }`}
              >
                Latihan menyeluruh seluruh 3 pilar resmi JF/OTAFF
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
