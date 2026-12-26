"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Download,
  ExternalLink,
  FileText,
  RotateCcw,
  Search,
  Sparkles,
  Sprout,
  Volume2,
  XCircle,
} from "lucide-react";
import {
  AGRI_CBT_QUESTIONS,
  AGRI_CHAPTERS,
  AGRI_EXAM_PACKS,
  AGRI_FORMULAS,
  AGRI_OFFICIAL_PDFS,
  AGRI_VOCAB_LIST,
  type AgriPackId,
  type AgriVocabItem,
} from "@/data/sswAgricultureData";
import { addUserXpCloud } from "@/lib/accountSync";

type AgriTab = "materi" | "kosakata" | "cbt";
type AgriVocabCat = "all" | AgriVocabItem["category"];

const STORAGE_AGRI_DONE_KEY = "ai_sensei_ssw_agri_done_v1";

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = 0.9;
  window.speechSynthesis.speak(utter);
}

const VOCAB_CAT_LABELS: Record<AgriVocabCat, string> = {
  all: "Semua (136)",
  kanji: "100 Kanji Pertanian (100)",
  kerja: "Kata Kerja Lapangan (23)",
  sifat: "Warna & Kondisi (10)",
  istilah: "Istilah Dasar (3)",
};

export function SswAgricultureWorkspace() {
  const [tab, setTab] = useState<AgriTab>("materi");
  const [doneChapters, setDoneChapters] = useState<string[]>([]);

  // Vocab filter
  const [vocabCat, setVocabCat] = useState<AgriVocabCat>("all");
  const [vocabQuery, setVocabQuery] = useState("");

  // CBT state
  const [cbtPack, setCbtPack] = useState<AgriPackId | "all">("p1");
  const [maratonVisible, setMaratonVisible] = useState(25);
  const [answers, setAnswers] = useState<Record<string, "A" | "B" | "C" | "D">>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_AGRI_DONE_KEY);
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
        window.localStorage.setItem(STORAGE_AGRI_DONE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      if (!exists) void addUserXpCloud(15);
      return next;
    });
  };

  const filteredVocab = useMemo(() => {
    const q = vocabQuery.trim().toLowerCase();
    return AGRI_VOCAB_LIST.filter((v) => {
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
    if (cbtPack === "all") return AGRI_CBT_QUESTIONS;
    return AGRI_CBT_QUESTIONS.filter((q) => q.packId === cbtPack);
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
            ASAT · 耕種農業
          </div>
          <div className="text-[11px] text-[#08665B]">Pertanian Tanaman (Crop Farming)</div>
        </div>
        <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs">
          <div className="text-[11px] font-semibold text-[#192741]/60">Progres Materi</div>
          <div className="mt-1 text-base font-extrabold text-[#08665B]">
            {doneChapters.length} / {AGRI_CHAPTERS.length} Bab Selesai
          </div>
          <div className="text-[11px] text-[#192741]/60">Termasuk rumus NPK &amp; 1000×</div>
        </div>
        <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs">
          <div className="text-[11px] font-semibold text-[#192741]/60">Kotoba Pertanian</div>
          <div className="mt-1 text-base font-extrabold text-[#192741]">
            {AGRI_VOCAB_LIST.length} Kata Wajib
          </div>
          <div className="text-[11px] text-[#192741]/60">Lengkap audio pelafalan ja-JP</div>
        </div>
        <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs">
          <div className="text-[11px] font-semibold text-[#192741]/60">Skor CBT Aktif</div>
          <div className="mt-1 text-base font-extrabold text-[#192741]">
            {checkedCount > 0
              ? `${scorePct}% (${correctCount}/${filteredQuestions.length})`
              : `${AGRI_CBT_QUESTIONS.length} Soal Siap`}
          </div>
          <div className="text-[11px] text-[#192741]/60">24 Paket (×25) + Maraton 600 Soal</div>
        </div>
      </div>

      {/* Official ASAT NCA PDF Download Bar */}
      <div className="rounded-3xl border border-[#08665B]/20 bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#08665B]/12 text-[#08665B]">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#141413] sm:text-sm">
                Unduh Buku Teks Resmi ASAT Pertanian PDF (Gratis · NCA Jepang)
              </div>
              <p className="mt-0.5 text-[11px] text-[#192741]/65">
                Tautan langsung resmi dari National Chamber of Agriculture (ASAT) — versi Bahasa
                Indonesia untuk Pertanian Tanaman (Crop Farming), Bahasa Jepang Pertanian, dan
                Peternakan.
              </p>
            </div>
          </div>
          <a
            href="https://asat-nca.jp/id/textbook/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/15 bg-[#FAF9F5] px-3 py-1.5 text-[11px] font-bold text-[#192741] transition hover:border-[#08665B] hover:text-[#08665B]"
          >
            <ExternalLink className="h-3.5 w-3.5" /> Portal Resmi ASAT (ID)
          </a>
        </div>

        <div className="mt-3.5 grid gap-2.5 md:grid-cols-3">
          {AGRI_OFFICIAL_PDFS.map((pdf) => (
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
            { id: "materi", label: "1. Materi & Rumus ASAT (4 Bab)", icon: BookOpen },
            { id: "kosakata", label: "2. Kotoba Pertanian (136 Kata · 100 Kanji)", icon: Sprout },
            { id: "cbt", label: "3. Bank CBT ASAT (600 Soal · 24 Paket)", icon: ClipboardCheck },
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

      {/* TAB 1: MATERI & RUMUS */}
      {tab === "materi" && (
        <div className="space-y-5">
          {/* Rumus Hitung Card Grid */}
          <section className="rounded-3xl border border-[#08665B]/20 bg-[#FAF9F5] p-5 shadow-xs">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#141413]">
              <Calculator className="h-4 w-4 text-[#08665B]" />
              4 Rumus Hitung Wajib ASAT (Pupuk NPK, Superfosfat &amp; Pengenceran 1000×)
            </div>
            <div className="mt-3.5 grid gap-3 md:grid-cols-2">
              {AGRI_FORMULAS.map((f) => (
                <div
                  key={f.id}
                  className="rounded-2xl border border-[#E6DFD8] bg-white p-4 shadow-2xs"
                >
                  <div className="text-xs font-extrabold text-[#08665B]">{f.title}</div>
                  <div className="mt-1.5 rounded-xl bg-[#FAF8F3] px-3 py-2 font-mono text-[11px] font-bold text-[#141413]">
                    {f.formula}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#192741]/80">
                    <strong>Contoh:</strong> {f.example}
                  </p>
                  <p className="mt-1 text-[11px] text-[#08665B]">💡 {f.note}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 4 Chapters */}
          <div className="space-y-4">
            {AGRI_CHAPTERS.map((ch) => {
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

                  <div className="mt-4 grid gap-3 md:grid-cols-2">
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
                      <strong>Tips Ujian ASAT:</strong> {ch.examTipId}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: KOTOBA PERTANIAN */}
      {tab === "kosakata" && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E6DFD8] bg-white p-4">
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(VOCAB_CAT_LABELS) as AgriVocabCat[]).map((cat) => (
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
                placeholder="Cari hiragana, romaji, atau arti..."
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
                    onClick={() => speakJa(v.ja.split("/")[0].trim())}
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

      {/* TAB 3: BANK CBT ASAT */}
      {tab === "cbt" && (
        <section className="space-y-4">
          {/* Pack Selector */}
          <div className="rounded-3xl border border-[#E6DFD8] bg-white p-4 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-xs font-extrabold text-[#141413]">
                  Pilih Paket Latihan CBT ASAT Crop Farming (Total {AGRI_CBT_QUESTIONS.length} Soal)
                </div>
                <p className="text-[11px] text-[#192741]/65">
                  Pilih jawaban lalu klik &quot;Cek Jawaban&quot; untuk melihat pembahasan lengkap.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setRevealed({});
                }}
                className="inline-flex items-center gap-1 rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-1.5 text-[11px] font-bold text-[#192741] hover:border-[#08665B]"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset Jawaban
              </button>
            </div>

            <p className="my-3 text-sm leading-relaxed text-[#192741]/80">
              Paket 13–24 berisi latihan mandiri. Tiap paket menguji 5 situasi kerja dengan 5 pertanyaan per situasi tentang tindakan dan tujuannya.{" "}
              <a className="font-semibold text-[#08665B] underline" href="https://asat-nca.jp/asat1/textbook" target="_blank" rel="noreferrer">Materi ASAT ↗</a>
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {AGRI_EXAM_PACKS.map((pk) => {
                const count = AGRI_CBT_QUESTIONS.filter((q) => q.packId === pk.id).length;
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
                <Sparkles className="h-3.5 w-3.5" /> Mode Maraton: Semua {AGRI_CBT_QUESTIONS.length} Soal (24 Paket)
              </button>
              <span className="text-[11px] font-semibold text-[#192741]/60">
                Menampilkan {cbtPack === "all" ? Math.min(maratonVisible, filteredQuestions.length) : filteredQuestions.length} dari {filteredQuestions.length} soal
              </span>
            </div>

            {/* Live Score Bar */}
            {checkedCount > 0 && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#08665B]/10 px-4 py-2.5 text-xs font-bold text-[#08665B]">
                <span className="inline-flex items-center gap-1.5">
                  <Award className="h-4 w-4" />
                  Skor Sementara: {correctCount}/{filteredQuestions.length} benar ({scorePct}%)
                </span>
                <span>
                  {scorePct >= 60 ? "🎉 Memenuhi standar lulus ASAT (≥ 60%)" : "Terus latihan!"}
                </span>
              </div>
            )}
          </div>

          {/* Question List */}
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

                  {q.colorSwatch && (
                    <div className="mt-2.5 flex items-center gap-3">
                      <div
                        className="h-12 w-24 rounded-xl shadow-xs"
                        style={{
                          backgroundColor: q.colorSwatch.hex,
                          border: `2px solid ${q.colorSwatch.borderHex ?? "rgba(20,20,19,0.12)"}`,
                        }}
                        aria-label={q.subTopic}
                      />
                      <span className="text-[11px] font-semibold text-[#192741]/60">
                        Perhatikan warna pada kotak visual di samping
                      </span>
                    </div>
                  )}
                  {q.questionJa && (
                    <div className="mt-2 rounded-xl bg-[#FAF9F5] px-3.5 py-2 text-sm font-bold text-[#141413]">
                      {q.questionJa}
                    </div>
                  )}
                  <p className="mt-2 text-sm font-bold leading-relaxed text-[#141413]">
                    {q.questionId}
                  </p>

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
                          <span className="leading-relaxed">{opt.text}</span>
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
