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
  ShieldCheck,
  Sparkles,
  Table2,
  Volume2,
  XCircle,
} from "lucide-react";
import {
  FOOD_CBT_QUESTIONS,
  FOOD_CHAPTERS,
  FOOD_EXAM_PACKS,
  FOOD_KEY_METRICS,
  FOOD_OFFICIAL_PDFS,
  FOOD_VOCAB_LIST,
  type FoodPackId,
  type FoodVocabItem,
} from "@/data/sswFoodData";
import { addUserXpCloud } from "@/lib/accountSync";

type FoodTab = "materi" | "kosakata" | "cbt";
type FoodVocabCat = "all" | FoodVocabItem["category"];

const STORAGE_FOOD_DONE_KEY = "ai_sensei_ssw_food_done_v1";

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  // Remove furigana inside full-width parentheses so TTS doesn't read kanji twice
  const clean = text.replace(/（[^）]*）/g, "").replace(/\([^)]*\)/g, "");
  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = "ja-JP";
  utter.rate = 0.9;
  window.speechSynthesis.speak(utter);
}

const VOCAB_CAT_LABELS: Record<FoodVocabCat, string> = {
  all: "Semua (40)",
  higiene: "Higiene & Suhu (15)",
  haccp: "HACCP, Alergen & Mutu (11)",
  k3: "K3 & Kecelakaan Kerja (8)",
  pabrik: "Pabrik & 5S (6)",
};

export function SswFoodWorkspace() {
  const [tab, setTab] = useState<FoodTab>("materi");
  const [doneChapters, setDoneChapters] = useState<string[]>([]);

  // Vocab filter
  const [vocabCat, setVocabCat] = useState<FoodVocabCat>("all");
  const [vocabQuery, setVocabQuery] = useState("");

  // CBT state
  const [cbtPack, setCbtPack] = useState<FoodPackId | "all">("fp1");
  const [examLangMode, setExamLangMode] = useState<"jp_only" | "bilingual">("jp_only");
  const [maratonVisible, setMaratonVisible] = useState(25);
  const [answers, setAnswers] = useState<Record<string, "A" | "B" | "C" | "D">>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_FOOD_DONE_KEY);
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
        window.localStorage.setItem(STORAGE_FOOD_DONE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      if (!exists) void addUserXpCloud(15);
      return next;
    });
  };

  const filteredVocab = useMemo(() => {
    const q = vocabQuery.trim().toLowerCase();
    return FOOD_VOCAB_LIST.filter((v) => {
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
    if (cbtPack === "all") return FOOD_CBT_QUESTIONS;
    return FOOD_CBT_QUESTIONS.filter((q) => q.packId === cbtPack);
  }, [cbtPack]);

  const checkedCount = filteredQuestions.filter((q) => revealed[q.id]).length;
  const correctCount = filteredQuestions.filter(
    (q) => revealed[q.id] && answers[q.id] === q.correctKey
  ).length;
  const scorePct =
    checkedCount > 0 ? Math.round((correctCount / filteredQuestions.length) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs">
          <div className="text-[11px] font-semibold text-[#192741]/60">Bidang Aktif</div>
          <div className="mt-1 text-base font-extrabold text-[#192741]">
            OTAFF · 飲食料品製造業
          </div>
          <div className="text-[11px] text-[#08665B]">Pengolahan Makanan &amp; Minuman</div>
        </div>
        <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs">
          <div className="text-[11px] font-semibold text-[#192741]/60">Progres Materi</div>
          <div className="mt-1 text-base font-extrabold text-[#08665B]">
            {doneChapters.length} / {FOOD_CHAPTERS.length} Bab Selesai
          </div>
          <div className="text-[11px] text-[#192741]/60">HACCP, 5S, Alergen &amp; K3 Pabrik</div>
        </div>
        <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs">
          <div className="text-[11px] font-semibold text-[#192741]/60">Kotoba Pabrik</div>
          <div className="mt-1 text-base font-extrabold text-[#192741]">
            {FOOD_VOCAB_LIST.length} Kanji Wajib
          </div>
          <div className="text-[11px] text-[#192741]/60">Furigana + audio pelafalan ja-JP</div>
        </div>
        <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs">
          <div className="text-[11px] font-semibold text-[#192741]/60">Skor CBT Aktif</div>
          <div className="mt-1 text-base font-extrabold text-[#192741]">
            {checkedCount > 0
              ? `${scorePct}% (${correctCount}/${filteredQuestions.length})`
              : `${FOOD_CBT_QUESTIONS.length} Soal Siap`}
          </div>
          <div className="text-[11px] text-[#192741]/60">24 Paket (×25) · Standar lulus ≥ 65%</div>
        </div>
      </div>

      {/* Official OTAFF 2026 PDF Download Bar */}
      <div className="rounded-3xl border border-[#08665B]/20 bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#08665B]/12 text-[#08665B]">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#141413] sm:text-sm">
                Unduh Buku Teks Resmi OTAFF Pengolahan Makanan PDF (Gratis · Edisi 2026)
              </div>
              <p className="mt-0.5 text-[11px] text-[#192741]/65">
                Tautan langsung resmi dari OTAFF Jepang (一般社団法人外国人食品産業技能評価機構)
                — versi Bahasa Indonesia &amp; Jepang Ver 5.1 terbaru.
              </p>
            </div>
          </div>
          <a
            href="https://otaff.or.jp/tokutei/id/insyoku-1/materials/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/15 bg-[#FAF9F5] px-3 py-1.5 text-[11px] font-bold text-[#192741] transition hover:border-[#08665B] hover:text-[#08665B]"
          >
            <ExternalLink className="h-3.5 w-3.5" /> Portal Resmi OTAFF (ID)
          </a>
        </div>

        <div className="mt-3.5 grid gap-2.5 md:grid-cols-2">
          {FOOD_OFFICIAL_PDFS.map((pdf) => (
            <a
              key={pdf.id}
              href={pdf.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-between gap-3 rounded-2xl border p-3 transition ${
                pdf.highlight
                  ? "border-[#08665B]/35 bg-[#08665B]/5 hover:bg-[#08665B]/10"
                  : "border-[#E6DFD8] bg-[#FAF9F5]/70 hover:border-[#08665B]/35"
              }`}
            >
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#141413]">{pdf.title}</div>
                <div className="mt-0.5 text-[11px] text-[#192741]/65">{pdf.subtitle}</div>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                <span className="inline-flex items-center gap-1 rounded-lg bg-[#08665B] px-2.5 py-1 text-[10px] font-bold text-white">
                  <Download className="h-3 w-3" /> PDF
                </span>
                <span className="text-[10px] font-semibold text-[#192741]/55">{pdf.sizeLabel}</span>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:pb-0">
        {(
          [
            { id: "materi", label: "1. Materi & Standar Suhu OTAFF (4 Bab)", icon: BookOpen },
            { id: "kosakata", label: "2. Kotoba Pabrik Makanan (40 Kanji)", icon: ShieldCheck },
            { id: "cbt", label: "3. Bank CBT OTAFF (600 Soal · 24 Paket)", icon: ClipboardCheck },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-bold transition ${
                active
                  ? "bg-[#08665B] text-white shadow-xs"
                  : "border border-[#E6DFD8] bg-white text-[#192741] hover:border-[#08665B]/40"
              }`}
            >
              <Icon className="h-3.5 w-3.5" /> {item.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: MATERI & STANDAR SUHU */}
      {tab === "materi" && (
        <div className="space-y-5">
          {/* Key Metrics Table */}
          <section className="rounded-3xl border border-[#08665B]/20 bg-[#FAF9F5] p-5 shadow-xs">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#141413]">
              <Table2 className="h-4 w-4 text-[#08665B]" />
              Standar Suhu, Konsentrasi &amp; Prinsip Wajib Ujian OTAFF
            </div>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E6DFD8] text-[11px] font-bold text-[#192741]/65">
                    <th className="py-2 pr-3">Topik Uji</th>
                    <th className="py-2 pr-3">Standar Wajib OTAFF</th>
                    <th className="py-2">Keterangan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6DFD8]/70">
                  {FOOD_KEY_METRICS.map((row, idx) => (
                    <tr key={idx} className="bg-white/60">
                      <td className="py-2.5 pr-3 font-bold text-[#141413]">{row.topic}</td>
                      <td className="py-2.5 pr-3 font-extrabold text-[#08665B]">{row.standard}</td>
                      <td className="py-2.5 text-[#192741]/75">{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 4 Chapters */}
          <div className="space-y-4">
            {FOOD_CHAPTERS.map((ch) => {
              const isDone = doneChapters.includes(ch.id);
              return (
                <article
                  key={ch.id}
                  className="rounded-3xl border border-[#E6DFD8] bg-white p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#08665B]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#08665B]">
                        {ch.code} · {ch.titleJa}
                      </span>
                      <h2 className="mt-1.5 text-base font-extrabold text-[#141413]">
                        {ch.titleId}
                      </h2>
                      <p className="mt-0.5 text-xs text-[#192741]/70">{ch.summaryId}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleChapterDone(ch.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                        isDone
                          ? "bg-emerald-600 text-white"
                          : "border border-[#E6DFD8] bg-[#FAF9F5] text-[#192741] hover:border-[#08665B]"
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {isDone ? "Selesai (+15 XP)" : "Tandai Selesai"}
                    </button>
                  </div>

                  <div className="mt-4 grid gap-3 md:grid-cols-3">
                    {ch.sections.map((sec) => (
                      <div
                        key={sec.heading}
                        className="rounded-2xl border border-[#E6DFD8]/80 bg-[#FAF9F5]/60 p-4"
                      >
                        <h3 className="text-xs font-extrabold text-[#141413]">{sec.heading}</h3>
                        <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#192741]/80">
                          {sec.points.map((pt, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#08665B]" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3.5 flex items-start gap-2 rounded-2xl bg-amber-50/80 px-3.5 py-2.5 text-xs text-amber-950">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                    <span>
                      <strong>Tips Ujian OTAFF:</strong> {ch.examTipId}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: KOTOBA PABRIK MAKANAN */}
      {tab === "kosakata" && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E6DFD8] bg-white p-4">
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(VOCAB_CAT_LABELS) as FoodVocabCat[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setVocabCat(cat)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                    vocabCat === cat
                      ? "bg-[#08665B] text-white"
                      : "bg-[#FAF9F5] text-[#192741]/75 hover:bg-[#08665B]/10"
                  }`}
                >
                  {VOCAB_CAT_LABELS[cat]}
                </button>
              ))}
            </div>
            <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#192741]/45" />
              <input
                type="text"
                value={vocabQuery}
                onChange={(e) => setVocabQuery(e.target.value)}
                placeholder="Cari kanji, furigana, romaji, atau arti..."
                className="w-full rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] py-1.5 pr-3 pl-8 text-xs text-[#141413] outline-none focus:border-[#08665B]"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredVocab.map((v) => (
              <div
                key={v.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E6DFD8] bg-white p-4 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-base font-extrabold text-[#141413]">{v.ja}</div>
                    {v.reading !== v.ja && (
                      <div className="text-[11px] font-medium text-[#192741]/60">{v.reading}</div>
                    )}
                    <div className="text-[11px] font-semibold text-[#08665B]">{v.romaji}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakJa(v.ja.split("・")[0].trim())}
                    title="Putar audio bahasa Jepang"
                    className="rounded-lg border border-[#E6DFD8] bg-[#FAF9F5] p-1.5 text-[#08665B] transition hover:bg-[#08665B] hover:text-white"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="mt-2.5 text-xs font-bold text-[#192741]">{v.meaningId}</div>
                <div className="mt-1 text-[11px] text-[#192741]/65">{v.usageId}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 3: BANK CBT OTAFF */}
      {tab === "cbt" && (
        <section className="space-y-4">
          <div className="rounded-3xl border border-[#E6DFD8] bg-white p-4 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-xs font-extrabold text-[#141413]">
                  Pilih Paket Latihan CBT OTAFF Pengolahan Makanan (Total {FOOD_CBT_QUESTIONS.length}{" "}
                  Soal · Bahasa Jepang + Furigana)
                </div>
                <p className="text-[11px] text-[#192741]/65">
                  Sesuai ujian resmi OTAFF yang berbahasa Jepang berfurigana. Kamu bisa aktifkan
                  terjemahan Indonesia kapan saja lewat tombol mode di bawah.
                </p>
              </div>
              <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
                <div className="grid w-full grid-cols-2 rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] p-0.5 text-[11px] font-bold sm:inline-flex sm:w-auto">
                  <button
                    type="button"
                    onClick={() => setExamLangMode("jp_only")}
                    className={`rounded-lg px-2.5 py-1 transition ${
                      examLangMode === "jp_only"
                        ? "bg-[#08665B] text-white shadow-2xs"
                        : "text-[#192741]/70 hover:text-[#141413]"
                    }`}
                  >
                    🇯🇵 Ujian Asli OTAFF (Full JP)
                  </button>
                  <button
                    type="button"
                    onClick={() => setExamLangMode("bilingual")}
                    className={`rounded-lg px-2.5 py-1 transition ${
                      examLangMode === "bilingual"
                        ? "bg-[#08665B] text-white shadow-2xs"
                        : "text-[#192741]/70 hover:text-[#141413]"
                    }`}
                  >
                    🇯🇵+🇮🇩 Mode Belajar (JP + ID)
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAnswers({});
                    setRevealed({});
                  }}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-1.5 text-[11px] font-bold text-[#192741] hover:border-[#08665B]"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Reset
                </button>
              </div>
            </div>

            <p className="my-3 text-sm leading-relaxed text-[#192741]/80">
              Paket 7–24 berisi latihan mandiri. Tiap paket menguji 5 situasi kerja dengan 5 pertanyaan per situasi tentang tindakan dan tujuannya.{" "}
              <a className="font-semibold text-[#08665B] underline" href="https://otaff.or.jp/tokutei/insyoku-1/materials/" target="_blank" rel="noreferrer">Materi OTAFF ↗</a>
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-3">
              {FOOD_EXAM_PACKS.map((pk) => {
                const count = FOOD_CBT_QUESTIONS.filter((q) => q.packId === pk.id).length;
                const active = cbtPack === pk.id;
                return (
                  <button
                    key={pk.id}
                    type="button"
                    onClick={() => setCbtPack(pk.id)}
                    className={`rounded-2xl border p-3 text-left transition ${
                      active
                        ? "border-[#08665B] bg-[#08665B] text-white"
                        : "border-[#E6DFD8] bg-[#FAF9F5]/60 text-[#141413] hover:border-[#08665B]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 text-[10px] font-bold opacity-80">
                      <span>
                        {pk.code} · {count} Soal
                      </span>
                      <span className="truncate opacity-80">{pk.group}</span>
                    </div>
                    <div className="mt-0.5 text-xs font-extrabold">{pk.label}</div>
                  </button>
                );
              })}
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setCbtPack("all");
                  setMaratonVisible(25);
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-extrabold transition ${
                  cbtPack === "all"
                    ? "border-[#08665B] bg-[#08665B] text-white"
                    : "border-[#08665B]/30 bg-[#08665B]/5 text-[#08665B] hover:bg-[#08665B]/10"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" /> Mode Maraton: Semua {FOOD_CBT_QUESTIONS.length}{" "}
                Soal (24 Paket)
              </button>
              <span className="text-[11px] font-semibold text-[#192741]/60">
                Menampilkan{" "}
                {cbtPack === "all"
                  ? Math.min(maratonVisible, filteredQuestions.length)
                  : filteredQuestions.length}{" "}
                dari {filteredQuestions.length} soal
              </span>
            </div>

            {checkedCount > 0 && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#08665B]/10 px-4 py-2.5 text-xs font-bold text-[#08665B]">
                <span className="inline-flex items-center gap-1.5">
                  <Award className="h-4 w-4" />
                  Skor Sementara: {correctCount}/{filteredQuestions.length} benar ({scorePct}%)
                </span>
                <span>
                  {scorePct >= 65 ? "🎉 Memenuhi standar lulus OTAFF (≥ 65%)" : "Terus latihan!"}
                </span>
              </div>
            )}
          </div>

          <div className="space-y-3.5">
            {(cbtPack === "all"
              ? filteredQuestions.slice(0, maratonVisible)
              : filteredQuestions
            ).map((q, idx) => {
              const selected = answers[q.id];
              const isRevealed = Boolean(revealed[q.id]);
              const isCorrect = selected === q.correctKey;

              return (
                <div
                  key={q.id}
                  className="rounded-3xl border border-[#E6DFD8] bg-white p-5 shadow-2xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#FAF9F5] px-2.5 py-0.5 text-[11px] font-bold text-[#08665B]">
                      Soal #{idx + 1} · {q.subTopic}
                    </span>
                    {q.questionJa && (
                      <button
                        type="button"
                        onClick={() => speakJa(q.questionJa!)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#E6DFD8] bg-[#FAF9F5] px-2.5 py-1 text-[11px] font-bold text-[#08665B] hover:bg-[#08665B] hover:text-white"
                      >
                        <Volume2 className="h-3 w-3" /> Dengarkan JP
                      </button>
                    )}
                  </div>

                  <div className="mt-2.5 rounded-2xl bg-[#FAF9F5] px-4 py-3 text-sm font-bold leading-relaxed whitespace-pre-line text-[#141413]">
                    {q.questionJa}
                  </div>
                  {(examLangMode === "bilingual" || isRevealed) && (
                    <p className="mt-2 text-xs font-semibold leading-relaxed text-[#192741]/75">
                      🇮🇩 {q.questionId}
                    </p>
                  )}

                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt) => {
                      const isPicked = selected === opt.key;
                      const isAnswer = opt.key === q.correctKey;
                      let cls =
                        "border-[#E6DFD8] bg-white text-[#141413] hover:border-[#08665B]/50";
                      if (isRevealed) {
                        if (isAnswer) {
                          cls = "border-emerald-500 bg-emerald-50 text-emerald-950 font-bold";
                        } else if (isPicked && !isAnswer) {
                          cls = "border-rose-400 bg-rose-50 text-rose-950";
                        }
                      } else if (isPicked) {
                        cls = "border-[#08665B] bg-[#08665B]/10 text-[#08665B] font-bold";
                      }
                      const showIdOpt =
                        (examLangMode === "bilingual" || isRevealed) && opt.textId !== opt.textJa;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          disabled={isRevealed}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.key }))}
                          className={`flex items-start gap-2.5 rounded-2xl border p-3 text-left text-xs transition ${cls}`}
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current text-[10px] font-extrabold">
                            {opt.key}
                          </span>
                          <span className="leading-relaxed">
                            <span className="block font-semibold">{opt.textJa}</span>
                            {showIdOpt && (
                              <span className="mt-0.5 block text-[11px] font-normal opacity-75">
                                {opt.textId}
                              </span>
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    {!isRevealed ? (
                      <button
                        type="button"
                        disabled={!selected}
                        onClick={() => {
                          setRevealed((prev) => ({ ...prev, [q.id]: true }));
                          if (selected === q.correctKey) void addUserXpCloud(5);
                        }}
                        className="rounded-xl bg-[#08665B] px-4 py-1.5 text-xs font-bold text-white transition hover:bg-[#065249] disabled:opacity-40"
                      >
                        Cek Jawaban
                      </button>
                    ) : (
                      <div
                        className={`flex w-full items-start gap-2 rounded-2xl p-3 text-xs ${
                          isCorrect
                            ? "bg-emerald-50 text-emerald-950"
                            : "bg-rose-50 text-rose-950"
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        ) : (
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                        )}
                        <div>
                          <div className="font-extrabold">
                            {isCorrect
                              ? "Benar! (+5 XP)"
                              : `Kurang tepat — Kunci jawaban: ${q.correctKey}`}
                          </div>
                          <p className="mt-0.5 leading-relaxed opacity-90">{q.explanationId}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {cbtPack === "all" && maratonVisible < filteredQuestions.length && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setMaratonVisible((prev) => prev + 25)}
                className="rounded-xl border border-[#08665B] bg-white px-5 py-2.5 text-xs font-extrabold text-[#08665B] transition hover:bg-[#08665B] hover:text-white"
              >
                Tampilkan 25 Soal Berikutnya ({maratonVisible} / {filteredQuestions.length})
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
