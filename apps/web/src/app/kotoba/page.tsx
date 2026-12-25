"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  Database,
  Layers,
  RotateCcw,
  Search,
  Volume2,
} from "lucide-react";
import { AiDeepExplainPanel } from "@/components/AiDeepExplainPanel";
import { KOTOBA_LEVEL_TOTALS, KOTOBA_TOTAL } from "@/data/jlptCounts";
import { KOTOBA_STARTER_DATA } from "@/data/kotobaStarter";
import { recordFsrsCardCloud } from "@/lib/accountSync";
import {
  createNewFsrsCard,
  formatIntervalLabel,
  isCardDue,
  scheduleFsrsCard,
} from "@/lib/fsrs";
import {
  classifyKotobaPos,
  KOTOBA_POS_META,
  type KotobaPosFilter,
} from "@/lib/kotobaClassifier";
import { getSupabaseClient } from "@/lib/supabase";
import type { FsrsCardState, FsrsRating, VocabEntry } from "@/types/learning";

type JlptLevel = 5 | 4 | 3 | 2 | 1;
type ActiveTab = "review" | "bank";

interface SupabaseVocabRow {
  id: number;
  external_id: string;
  jlpt_level: number;
  word: string;
  reading: string;
  romaji: string | null;
  part_of_speech: string[] | null;
  meanings_id: string[] | null;
  meanings_en: string[] | null;
  example_ja: string | null;
  example_reading: string | null;
  example_id: string | null;
}

const LEVEL_TOTALS: Record<JlptLevel, number> = KOTOBA_LEVEL_TOTALS;

const STORAGE_KEY = "ai_sensei_fsrs_vocab_v1";
const vocabCache = new Map<JlptLevel, VocabEntry[]>();

function speakJapanese(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = 0.92;
  window.speechSynthesis.speak(utter);
}

export default function KotobaPage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("review");
  const [level, setLevel] = useState<JlptLevel>(5);
  const [posFilter, setPosFilter] = useState<KotobaPosFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(40);
  const [showFurigana, setShowFurigana] = useState(true);
  const [flipped, setFlipped] = useState(false);

  const [vocabList, setVocabList] = useState<VocabEntry[]>(
    KOTOBA_STARTER_DATA.filter((v) => v.jlpt_level === 5)
  );
  const [loadingLevel, setLoadingLevel] = useState(false);
  const [dataSourceLabel, setDataSourceLabel] = useState("Memuat JLPT N5...");
  const [cardMap, setCardMap] = useState<Record<string, FsrsCardState>>({});
  const [reviewedToday, setReviewedToday] = useState(0);

  useEffect(() => {
    try {
      const lvlParam = Number(new URLSearchParams(window.location.search).get("level"));
      if (lvlParam >= 1 && lvlParam <= 5) {
        setLevel(lvlParam as JlptLevel);
      }
    } catch {
      // ignore
    }
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setCardMap(JSON.parse(raw) as Record<string, FsrsCardState>);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    let active = true;
    setVisibleCount(40);
    setFlipped(false);

    async function loadLevel(targetLevel: JlptLevel) {
      if (vocabCache.has(targetLevel)) {
        const cached = vocabCache.get(targetLevel)!;
        setVocabList(cached);
        setDataSourceLabel(`JLPT N${targetLevel} · ${cached.length} kosakata`);
        return;
      }

      setLoadingLevel(true);
      try {
        const res = await fetch(`/data/vocab-n${targetLevel}.json`);
        const bundleRows: VocabEntry[] = res.ok ? ((await res.json()) as VocabEntry[]) : [];

        // Also fetch curated Indonesian vocab from Supabase for this level
        const sbRows: VocabEntry[] = [];
        const sb = getSupabaseClient();
        if (sb) {
          const { data } = await sb
            .from("vocab")
            .select(
              "id, external_id, jlpt_level, word, reading, romaji, part_of_speech, meanings_id, meanings_en, example_ja, example_reading, example_id"
            )
            .eq("jlpt_level", targetLevel)
            .eq("is_published", true)
            .limit(200);

          if (data) {
            for (const row of data as SupabaseVocabRow[]) {
              sbRows.push({
                id: row.id,
                external_id: row.external_id,
                jlpt_level: targetLevel,
                word: row.word,
                reading: row.reading,
                romaji: row.romaji ?? "",
                part_of_speech: row.part_of_speech ?? [],
                meanings_id:
                  row.meanings_id && row.meanings_id.length > 0
                    ? row.meanings_id
                    : row.meanings_en ?? [],
                meanings_en: row.meanings_en ?? [],
                example_ja: row.example_ja ?? "",
                example_reading: row.example_reading ?? "",
                example_id: row.example_id ?? "",
              });
            }
          }
        }

        // Fetch published custom Kotoba from Admin CMS (Railway PostgreSQL)
        const cmsRows: VocabEntry[] = [];
        try {
          const cmsRes = await fetch(
            `/api/catalog/published?kind=kotoba&level=${targetLevel}`,
            { cache: "no-store" }
          );
          if (cmsRes.ok) {
            const cmsJson = (await cmsRes.json()) as {
              items?: Array<{
                external_id: string;
                jlpt_level: number;
                payload?: Record<string, unknown>;
              }>;
            };
            for (const [idx, row] of (cmsJson.items ?? []).entries()) {
              const p = row.payload ?? {};
              const word = String(p.word ?? "").trim();
              if (!word) continue;
              const reading = String(p.reading ?? word).trim();
              const meaningsId = Array.isArray(p.meanings_id)
                ? p.meanings_id.map((m) => String(m).trim()).filter(Boolean)
                : String(p.meanings_id ?? "")
                    .split(/[;,]/)
                    .map((m) => m.trim())
                    .filter(Boolean);
              if (meaningsId.length === 0) continue;
              cmsRows.push({
                id: 900000 + idx,
                external_id: row.external_id,
                jlpt_level: targetLevel,
                word,
                reading,
                romaji: String(p.romaji ?? "").trim(),
                part_of_speech: Array.isArray(p.part_of_speech)
                  ? p.part_of_speech.map(String)
                  : [],
                meanings_id: meaningsId,
                meanings_en: [],
                example_ja: String(p.example_ja ?? "").trim(),
                example_reading: String(p.example_reading ?? "").trim(),
                example_id: String(p.example_id ?? "").trim(),
              });
            }
          }
        } catch {
          // ignore CMS fetch fallback
        }

        const seenWords = new Set<string>();
        const combined: VocabEntry[] = [];

        // Put published Admin CMS entries first, then curated Supabase, then full JLPT bank
        for (const r of [...cmsRows, ...sbRows]) {
          const key = `${r.word}|${r.reading}`;
          if (!seenWords.has(key)) {
            seenWords.add(key);
            combined.push(r);
          }
        }
        // Then full JLPT N5-N1 dataset
        for (const r of bundleRows) {
          const key = `${r.word}|${r.reading}`;
          if (!seenWords.has(key)) {
            seenWords.add(key);
            combined.push(r);
          }
        }

        if (!active) return;
        const finalRows =
          combined.length > 0
            ? combined
            : KOTOBA_STARTER_DATA.filter((v) => v.jlpt_level === targetLevel);

        vocabCache.set(targetLevel, finalRows);
        setVocabList(finalRows);
        setDataSourceLabel(
          `JLPT N${targetLevel} · ${finalRows.length} kosakata (${
            cmsRows.length > 0
              ? `+${cmsRows.length} Admin CMS · Full Bank`
              : sbRows.length > 0
                ? "Supabase + Full Bank"
                : "Full Bank"
          })`
        );
      } catch {
        if (!active) return;
        const fallback = KOTOBA_STARTER_DATA.filter((v) => v.jlpt_level === targetLevel);
        setVocabList(fallback);
        setDataSourceLabel(`Starter N${targetLevel} (${fallback.length} kosakata)`);
      } finally {
        if (active) setLoadingLevel(false);
      }
    }

    loadLevel(level);
    return () => {
      active = false;
    };
  }, [level]);

  const getCardState = useCallback(
    (externalId: string): FsrsCardState => {
      return cardMap[externalId] ?? createNewFsrsCard(externalId);
    },
    [cardMap]
  );

  const posCounts = useMemo(() => {
    const counts = { all: vocabList.length, noun: 0, verb: 0, adjective: 0, other: 0 };
    for (const v of vocabList) {
      counts[classifyKotobaPos(v)] += 1;
    }
    return counts;
  }, [vocabList]);

  const filteredVocab = useMemo(() => {
    const byPos =
      posFilter === "all"
        ? vocabList
        : vocabList.filter((v) => classifyKotobaPos(v) === posFilter);

    if (!searchQuery.trim()) return byPos;
    const q = searchQuery.toLowerCase();
    return byPos.filter(
      (v) =>
        v.word.includes(q) ||
        v.reading.includes(q) ||
        v.romaji.toLowerCase().includes(q) ||
        v.meanings_id.some((m) => m.toLowerCase().includes(q)) ||
        v.meanings_en.some((m) => m.toLowerCase().includes(q))
    );
  }, [vocabList, posFilter, searchQuery]);

  const dueQueue = useMemo(() => {
    const now = new Date();
    return filteredVocab.filter((v) => isCardDue(getCardState(v.external_id), now));
  }, [filteredVocab, getCardState]);

  const currentVocab = dueQueue[0] ?? null;
  const currentCard = currentVocab ? getCardState(currentVocab.external_id) : null;
  const visibleBank = filteredVocab.slice(0, visibleCount);

  const handleRate = (rating: FsrsRating) => {
    if (!currentVocab || !currentCard) return;
    const updated = scheduleFsrsCard(currentCard, rating);
    const nextMap = {
      ...cardMap,
      [currentVocab.external_id]: updated,
    };
    setCardMap(nextMap);
    setReviewedToday((prev) => prev + 1);
    setFlipped(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextMap));
    } catch {
      // ignore
    }
    void recordFsrsCardCloud(currentVocab.external_id, updated);
  };

  const handleResetDemoQueue = () => {
    setCardMap({});
    setReviewedToday(0);
    setFlipped(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold text-[#192741]">
            <Layers className="h-6 w-6 text-[#08665B]" />
            Kotoba ({KOTOBA_TOTAL.toLocaleString("id-ID")} Kosakata · JLPT N5–N1) &amp; FSRS
          </h1>
          <p className="mt-1 text-sm text-[#192741]/70">
            Ulas kartu kosakata dengan algoritma FSRS dan audio pelafalan Jepang.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/belajar?level=${level}&tab=kotoba`}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#08665B]/30 bg-[#08665B]/8 px-3 py-1.5 text-xs font-semibold text-[#08665B] transition hover:bg-[#08665B] hover:text-white"
          >
            <BookOpen className="h-3.5 w-3.5" />
            Pusat Belajar N{level}
          </Link>
          <button
            type="button"
            onClick={() => setShowFurigana((prev) => !prev)}
            className="rounded-full border border-[#192741]/12 bg-white px-3 py-1.5 text-xs font-semibold text-[#192741]"
          >
            Furigana: {showFurigana ? "Aktif" : "Mati"}
          </button>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#192741]/12 bg-white px-3 py-1.5 text-xs font-medium text-[#192741]/75">
            <Database className="h-3.5 w-3.5 text-[#08665B]" />
            {loadingLevel ? "Memuat..." : dataSourceLabel}
          </div>
        </div>
      </div>

      {/* Mode Tabs + Level Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#192741]/10 bg-white p-3.5 shadow-sm">
        <div className="flex gap-1.5 rounded-xl bg-[#FAF8F3] p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setActiveTab("review")}
            className={`rounded-lg px-3.5 py-2 transition ${
              activeTab === "review"
                ? "bg-[#08665B] text-white shadow-xs"
                : "text-[#192741]/70 hover:text-[#192741]"
            }`}
          >
            Kartu Ulasan FSRS ({dueQueue.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("bank")}
            className={`rounded-lg px-3.5 py-2 transition ${
              activeTab === "bank"
                ? "bg-[#08665B] text-white shadow-xs"
                : "text-[#192741]/70 hover:text-[#192741]"
            }`}
          >
            Bank Kosakata ({filteredVocab.length})
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {([5, 4, 3, 2, 1] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                setLevel(lvl);
                setPosFilter("all");
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                level === lvl
                  ? "bg-[#08665B] text-white"
                  : "bg-[#FAF8F3] text-[#192741]/75 hover:text-[#192741]"
              }`}
            >
              N{lvl} ({LEVEL_TOTALS[lvl]})
            </button>
          ))}
        </div>

        {/* Kelas Kata (POS) Filter per Level */}
        <div className="w-full border-t border-[#192741]/10 pt-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-[11px] font-bold uppercase tracking-wide text-[#192741]/55">
              Kelas Kata N{level}:
            </span>
            {(
              [
                { key: "all", label: `Semua (${posCounts.all})` },
                { key: "noun", label: `Kata Benda · 名詞 (${posCounts.noun})` },
                { key: "verb", label: `Kata Kerja · 動詞 (${posCounts.verb})` },
                { key: "adjective", label: `Kata Sifat · 形容詞 (${posCounts.adjective})` },
                { key: "other", label: `Keterangan & Lainnya (${posCounts.other})` },
              ] as const
            ).map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  setPosFilter(item.key);
                  setVisibleCount(40);
                  setFlipped(false);
                }}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  posFilter === item.key
                    ? "bg-[#192741] text-white shadow-xs"
                    : "bg-[#FAF8F3] text-[#192741]/80 hover:bg-[#08665B]/10"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* TAB 1: FSRS FLASHCARD REVIEW */}
      {activeTab === "review" && (
        <div className="mx-auto max-w-xl">
          {currentVocab && currentCard ? (
            <div className="rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center justify-between text-xs">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-[#08665B]/12 px-3 py-1 font-bold text-[#08665B]">
                    JLPT N{currentVocab.jlpt_level}
                  </span>
                  {(() => {
                    const meta = KOTOBA_POS_META[classifyKotobaPos(currentVocab)];
                    return (
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${meta.badgeClass}`}
                      >
                        {meta.labelId} ({meta.labelJa})
                      </span>
                    );
                  })()}
                </div>
                <span className="text-[#192741]/60">
                  Jatuh tempo: <strong>{dueQueue.length}</strong> · Diulas:{" "}
                  <strong>{reviewedToday}</strong>
                </span>
              </div>

              <div className="my-8 text-center">
                <div className="text-4xl font-bold tracking-wide text-[#192741] sm:text-5xl">
                  {currentVocab.word}
                </div>
                {showFurigana && (
                  <div className="mt-2 text-base font-medium text-[#192741]/65">
                    {currentVocab.reading}
                    {currentVocab.romaji ? ` · ${currentVocab.romaji}` : ""}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => speakJapanese(currentVocab.word)}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#192741]/15 bg-[#FAF8F3] px-3.5 py-1.5 text-xs font-semibold text-[#192741] hover:border-[#08665B]"
                >
                  <Volume2 className="h-4 w-4 text-[#08665B]" /> Dengar Pelafalan
                </button>
              </div>

              {!flipped ? (
                <button
                  type="button"
                  onClick={() => setFlipped(true)}
                  className="w-full rounded-2xl bg-[#08665B] py-3.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#065249]"
                >
                  Tampilkan Arti &amp; Contoh
                </button>
              ) : (
                <div className="space-y-5 border-t border-[#192741]/10 pt-5">
                  <div className="text-center">
                    <div className="text-xl font-bold text-[#08665B]">
                      {currentVocab.meanings_id.join(", ")}
                    </div>
                    {currentVocab.part_of_speech.length > 0 && (
                      <div className="mt-1 text-xs text-[#192741]/55">
                        {currentVocab.part_of_speech.join(" · ")}
                      </div>
                    )}
                  </div>

                  {currentVocab.example_ja && (
                    <div className="rounded-2xl bg-[#FAF8F3] p-4 text-sm">
                      <div className="flex items-start justify-between gap-2">
                        <div className="font-bold text-[#192741]">{currentVocab.example_ja}</div>
                        <button
                          type="button"
                          onClick={() => speakJapanese(currentVocab.example_ja)}
                          className="shrink-0 rounded-lg p-1 text-[#08665B] hover:bg-white"
                          title="Dengar contoh kalimat"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </div>
                      {showFurigana && currentVocab.example_reading && (
                        <div className="mt-0.5 text-xs text-[#192741]/60">
                          {currentVocab.example_reading}
                        </div>
                      )}
                      {currentVocab.example_id && (
                        <div className="mt-1.5 text-xs font-medium text-[#08665B]">
                          {currentVocab.example_id}
                        </div>
                      )}
                    </div>
                  )}

                  <AiDeepExplainPanel
                    itemKind="vocab"
                    itemKey={currentVocab.external_id}
                    title={currentVocab.word}
                    reading={currentVocab.reading}
                    meaningId={currentVocab.meanings_id.join(", ")}
                    jlptLevel={currentVocab.jlpt_level}
                    extra={
                      currentVocab.part_of_speech.length > 0
                        ? `Kelas kata: ${currentVocab.part_of_speech.join(", ")}`
                        : undefined
                    }
                  />

                  <div>
                    <div className="mb-2 text-center text-xs font-medium text-[#192741]/60">
                      Seberapa mudah kamu mengingat kata ini? (Jadwal FSRS)
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {(
                        [
                          { rating: 1, label: "Ulangi", cls: "border-[#E77960]/40 bg-[#E77960]/12 text-[#b8462c]" },
                          { rating: 2, label: "Sulit", cls: "border-amber-500/35 bg-amber-50 text-amber-800" },
                          { rating: 3, label: "Baik", cls: "border-[#08665B]/35 bg-[#08665B]/10 text-[#08665B]" },
                          { rating: 4, label: "Mudah", cls: "border-sky-500/35 bg-sky-50 text-sky-800" },
                        ] as const
                      ).map((btn) => (
                        <button
                          key={btn.rating}
                          type="button"
                          onClick={() => handleRate(btn.rating)}
                          className={`flex flex-col items-center rounded-xl border px-2 py-2.5 transition hover:opacity-90 ${btn.cls}`}
                        >
                          <span className="text-xs font-bold">{btn.label}</span>
                          <span className="mt-0.5 text-[10px] opacity-80">
                            {formatIntervalLabel(currentCard, btn.rating)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-3xl border border-[#192741]/12 bg-white p-8 text-center shadow-sm">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#08665B]/12 text-[#08665B]">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-[#192741]">
                Semua kartu jatuh tempo selesai diulas!
              </h2>
              <button
                type="button"
                onClick={handleResetDemoQueue}
                className="mt-5 inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/15 px-4 py-2.5 text-xs font-semibold text-[#192741] hover:bg-[#FAF8F3]"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset Jadwal Ulasan Lokal
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: VOCABULARY BANK */}
      {activeTab === "bank" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#192741]/45" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(40);
                }}
                placeholder={`Cari di ${vocabList.length} kosakata N${level}...`}
                className="w-full rounded-xl border border-[#192741]/15 bg-white py-2 pr-3 pl-9 text-sm text-[#192741] outline-none focus:border-[#08665B]"
              />
            </div>
            <div className="text-xs text-[#192741]/60">
              Menampilkan {visibleBank.length} dari {filteredVocab.length} kosakata
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {visibleBank.map((v) => {
              const st = getCardState(v.external_id);
              const due = isCardDue(st);
              return (
                <div
                  key={v.external_id}
                  className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-full bg-[#08665B]/12 px-2 py-0.5 text-[10px] font-bold text-[#08665B]">
                          N{v.jlpt_level}
                        </span>
                        {(() => {
                          const meta = KOTOBA_POS_META[classifyKotobaPos(v)];
                          return (
                            <span
                              className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${meta.badgeClass}`}
                            >
                              {meta.labelId}
                            </span>
                          );
                        })()}
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            st.reps === 0
                              ? "bg-[#FAF8F3] text-[#192741]/60"
                              : due
                                ? "bg-[#E77960]/15 text-[#c9563c]"
                                : "bg-[#08665B]/10 text-[#08665B]"
                          }`}
                        >
                          {st.reps === 0
                            ? "Baru"
                            : due
                              ? "Jatuh tempo"
                              : `Ulas ${st.scheduled_days}h lagi`}
                        </span>
                      </div>
                      <div className="mt-1.5 text-xl font-bold text-[#192741]">{v.word}</div>
                      {showFurigana && (
                        <div className="text-xs text-[#192741]/60">
                          {v.reading}
                          {v.romaji ? ` · ${v.romaji}` : ""}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => speakJapanese(v.word)}
                      className="rounded-xl border border-[#192741]/12 bg-[#FAF8F3] p-2 text-[#08665B] hover:border-[#08665B]"
                      title="Dengar pelafalan"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-2.5 text-sm font-semibold text-[#08665B]">
                    {v.meanings_id.join(", ")}
                  </div>
                  {v.example_ja && (
                    <div className="mt-2 rounded-xl bg-[#FAF8F3] p-2.5 text-xs text-[#192741]/85">
                      <div className="font-semibold">{v.example_ja}</div>
                      {v.example_id && <div className="mt-0.5 text-[#192741]/65">{v.example_id}</div>}
                    </div>
                  )}

                  <AiDeepExplainPanel
                    compact
                    itemKind="vocab"
                    itemKey={v.external_id}
                    title={v.word}
                    reading={v.reading}
                    meaningId={v.meanings_id.join(", ")}
                    jlptLevel={v.jlpt_level}
                  />
                </div>
              );
            })}
          </div>

          {visibleCount < filteredVocab.length && (
            <div className="text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 60)}
                className="rounded-xl border border-[#08665B] px-5 py-2.5 text-xs font-bold text-[#08665B] hover:bg-[#08665B]/10"
              >
                Muat 60 Kosakata Lagi ({filteredVocab.length - visibleCount} tersisa)
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
