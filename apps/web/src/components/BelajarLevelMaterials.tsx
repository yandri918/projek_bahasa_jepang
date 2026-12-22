"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookMarked,
  Layers,
  PenTool,
  Search,
  Volume2,
} from "lucide-react";
import { AiDeepExplainPanel } from "@/components/AiDeepExplainPanel";
import {
  classifyKotobaPos,
  KOTOBA_POS_META,
  type KotobaPosFilter,
} from "@/lib/kotobaClassifier";
import type { GrammarPoint, KanjiEntry, VocabEntry } from "@/types/learning";

type JlptLevel = 5 | 4 | 3 | 2 | 1;
export type MaterialTab = "kotoba" | "bunpou" | "kanji";

interface BelajarLevelMaterialsProps {
  level: JlptLevel;
  activeTab: MaterialTab;
  showFurigana: boolean;
}

const vocabCache = new Map<JlptLevel, VocabEntry[]>();
const bunpouCache = new Map<JlptLevel, GrammarPoint[]>();
const kanjiCache = new Map<JlptLevel, KanjiEntry[]>();

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = 0.9;
  window.speechSynthesis.speak(utter);
}

export function BelajarLevelMaterials({
  level,
  activeTab,
  showFurigana,
}: BelajarLevelMaterialsProps) {
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [posFilter, setPosFilter] = useState<KotobaPosFilter>("all");
  const [visibleCount, setVisibleCount] = useState(30);

  const [vocabItems, setVocabItems] = useState<VocabEntry[]>([]);
  const [bunpouItems, setBunpouItems] = useState<GrammarPoint[]>([]);
  const [kanjiItems, setKanjiItems] = useState<KanjiEntry[]>([]);

  useEffect(() => {
    setSearch("");
    setPosFilter("all");
    setVisibleCount(activeTab === "bunpou" ? 20 : 30);
  }, [level, activeTab]);

  useEffect(() => {
    let active = true;

    async function load() {
      if (activeTab === "kotoba") {
        if (vocabCache.has(level)) {
          setVocabItems(vocabCache.get(level)!);
          return;
        }
        setLoading(true);
        try {
          const res = await fetch(`/data/vocab-n${level}.json`);
          const data = res.ok ? ((await res.json()) as VocabEntry[]) : [];
          if (!active) return;
          vocabCache.set(level, data);
          setVocabItems(data);
        } finally {
          if (active) setLoading(false);
        }
      } else if (activeTab === "bunpou") {
        if (bunpouCache.has(level)) {
          setBunpouItems(bunpouCache.get(level)!);
          return;
        }
        setLoading(true);
        try {
          const res = await fetch(`/data/bunpou-n${level}.json`);
          const data = res.ok ? ((await res.json()) as GrammarPoint[]) : [];
          if (!active) return;
          bunpouCache.set(level, data);
          setBunpouItems(data);
        } finally {
          if (active) setLoading(false);
        }
      } else {
        if (kanjiCache.has(level)) {
          setKanjiItems(kanjiCache.get(level)!);
          return;
        }
        setLoading(true);
        try {
          const res = await fetch(`/data/kanji-n${level}.json`);
          const data = res.ok ? ((await res.json()) as KanjiEntry[]) : [];
          if (!active) return;
          kanjiCache.set(level, data);
          setKanjiItems(data);
        } finally {
          if (active) setLoading(false);
        }
      }
    }

    void load();
    return () => {
      active = false;
    };
  }, [level, activeTab]);

  const posCounts = useMemo(() => {
    const counts = { all: vocabItems.length, noun: 0, verb: 0, adjective: 0, other: 0 };
    for (const v of vocabItems) {
      counts[classifyKotobaPos(v)] += 1;
    }
    return counts;
  }, [vocabItems]);

  const filteredVocab = useMemo(() => {
    const byPos =
      posFilter === "all"
        ? vocabItems
        : vocabItems.filter((v) => classifyKotobaPos(v) === posFilter);
    const q = search.trim().toLowerCase();
    if (!q) return byPos;
    return byPos.filter(
      (v) =>
        v.word.includes(q) ||
        v.reading.includes(q) ||
        v.romaji.toLowerCase().includes(q) ||
        v.meanings_id.some((m) => m.toLowerCase().includes(q)) ||
        v.meanings_en.some((m) => m.toLowerCase().includes(q))
    );
  }, [vocabItems, posFilter, search]);

  const filteredBunpou = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return bunpouItems;
    return bunpouItems.filter(
      (b) =>
        b.pattern.toLowerCase().includes(q) ||
        b.meaning_id.toLowerCase().includes(q) ||
        b.formation.toLowerCase().includes(q) ||
        b.meaning_en.toLowerCase().includes(q)
    );
  }, [bunpouItems, search]);

  const filteredKanji = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return kanjiItems;
    return kanjiItems.filter(
      (k) =>
        k.character.includes(q) ||
        k.meanings_id.some((m) => m.toLowerCase().includes(q)) ||
        k.onyomi.some((o) => o.toLowerCase().includes(q)) ||
        k.kunyomi.some((ku) => ku.toLowerCase().includes(q))
    );
  }, [kanjiItems, search]);

  if (loading) {
    return (
      <div className="rounded-3xl border border-[#192741]/10 bg-white p-10 text-center text-sm text-[#192741]/65 shadow-xs">
        Memuat database lengkap {activeTab.toUpperCase()} JLPT N{level}...
      </div>
    );
  }

  // ===================== KOTOBA TAB =====================
  if (activeTab === "kotoba") {
    const slice = filteredVocab.slice(0, visibleCount);
    return (
      <div className="space-y-4">
        <div className="rounded-3xl border border-[#192741]/10 bg-white p-4 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="flex items-center gap-1.5 text-sm font-extrabold text-[#192741]">
                <Layers className="h-4 w-4 text-[#08665B]" />
                Kotoba Lengkap JLPT N{level} ({filteredVocab.length} kata)
              </h2>
              <p className="text-[11px] text-[#192741]/60">
                Terbagi per kelas kata + audio pelafalan + penjelasan mendalam AI Sensei.
              </p>
            </div>
            <Link
              href={`/kotoba?level=${level}`}
              className="inline-flex items-center gap-1 rounded-xl bg-[#08665B]/10 px-3 py-1.5 text-xs font-bold text-[#08665B] hover:bg-[#08665B] hover:text-white"
            >
              Latih Flashcard FSRS <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { key: "all", label: `Semua (${posCounts.all})` },
                  { key: "noun", label: `Kata Benda (${posCounts.noun})` },
                  { key: "verb", label: `Kata Kerja (${posCounts.verb})` },
                  { key: "adjective", label: `Kata Sifat (${posCounts.adjective})` },
                  { key: "other", label: `Lainnya (${posCounts.other})` },
                ] as const
              ).map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setPosFilter(item.key);
                    setVisibleCount(30);
                  }}
                  className={`rounded-xl px-2.5 py-1.5 text-[11px] font-bold transition ${
                    posFilter === item.key
                      ? "bg-[#192741] text-white"
                      : "bg-[#FAF8F3] text-[#192741]/80 hover:bg-[#08665B]/10"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-60">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#192741]/45" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setVisibleCount(30);
                }}
                placeholder={`Cari kotoba N${level}...`}
                className="w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] py-1.5 pr-3 pl-9 text-xs text-[#192741] outline-none focus:border-[#08665B]"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {slice.map((v) => {
            const meta = KOTOBA_POS_META[classifyKotobaPos(v)];
            return (
              <div
                key={v.external_id}
                className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full bg-[#08665B]/12 px-2 py-0.5 text-[10px] font-bold text-[#08665B]">
                        N{level}
                      </span>
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${meta.badgeClass}`}
                      >
                        {meta.labelId}
                      </span>
                    </div>
                    <div className="mt-1.5 text-lg font-extrabold text-[#192741]">{v.word}</div>
                    {showFurigana && (
                      <div className="text-xs text-[#192741]/60">
                        {v.reading}
                        {v.romaji ? ` · ${v.romaji}` : ""}
                      </div>
                    )}
                    <div className="mt-1 text-sm font-bold text-[#08665B]">
                      {v.meanings_id.join(", ")}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakJa(v.word)}
                    className="shrink-0 rounded-xl bg-[#FAF8F3] p-2 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                    title="Putar audio"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>

                <AiDeepExplainPanel
                  compact
                  itemKind="vocab"
                  itemKey={`belajar-n${level}-${v.external_id}`}
                  title={v.word}
                  reading={v.reading}
                  meaningId={v.meanings_id.join(", ")}
                  jlptLevel={level}
                  extra={`Kelas kata: ${meta.labelId} (${meta.labelJa})`}
                />
              </div>
            );
          })}
        </div>

        {visibleCount < filteredVocab.length && (
          <div className="text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 40)}
              className="rounded-xl border border-[#08665B] px-5 py-2.5 text-xs font-bold text-[#08665B] hover:bg-[#08665B]/10"
            >
              Muat 40 Kosakata Lagi ({filteredVocab.length - visibleCount} tersisa)
            </button>
          </div>
        )}
      </div>
    );
  }

  // ===================== BUNPOU TAB =====================
  if (activeTab === "bunpou") {
    const slice = filteredBunpou.slice(0, visibleCount);
    return (
      <div className="space-y-4">
        <div className="rounded-3xl border border-[#192741]/10 bg-white p-4 shadow-xs">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="flex items-center gap-1.5 text-sm font-extrabold text-[#192741]">
                <BookMarked className="h-4 w-4 text-[#08665B]" />
                Tata Bahasa (Bunpou) Lengkap JLPT N{level} ({filteredBunpou.length} pola)
              </h2>
              <p className="text-[11px] text-[#192741]/60">
                Pola kalimat, rumus pembentukan, contoh audio, dan penjelasan luas AI Sensei.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative w-full sm:w-56">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#192741]/45" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setVisibleCount(20);
                  }}
                  placeholder={`Cari pola N${level}...`}
                  className="w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] py-1.5 pr-3 pl-9 text-xs text-[#192741] outline-none focus:border-[#08665B]"
                />
              </div>
              <Link
                href={`/bunpou?level=${level}`}
                className="shrink-0 rounded-xl bg-[#08665B]/10 px-3 py-1.5 text-xs font-bold text-[#08665B] hover:bg-[#08665B] hover:text-white"
              >
                Mode Penuh
              </Link>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {slice.map((b) => (
            <div
              key={b.external_id}
              className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#08665B]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#08665B]">
                  JLPT N{level} · Bunpou
                </span>
                {b.formation && (
                  <span className="rounded-lg bg-[#FAF8F3] px-2.5 py-0.5 text-[11px] font-semibold text-[#192741]/75">
                    {b.formation}
                  </span>
                )}
              </div>
              <h3 className="mt-2 text-lg font-extrabold text-[#192741]">{b.pattern}</h3>
              <p className="mt-0.5 text-sm font-bold text-[#08665B]">{b.meaning_id}</p>

              {b.examples && b.examples.length > 0 && (
                <div className="mt-3 space-y-2">
                  {b.examples.slice(0, 2).map((ex, i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between gap-2 rounded-2xl bg-[#FAF8F3] p-3 text-xs"
                    >
                      <div>
                        <div className="text-sm font-bold text-[#192741]">{ex.ja}</div>
                        {showFurigana && ex.reading && (
                          <div className="text-[11px] text-[#192741]/60">{ex.reading}</div>
                        )}
                        <div className="mt-0.5 font-semibold text-[#08665B]">{ex.id}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakJa(ex.ja)}
                        className="shrink-0 rounded-lg bg-white p-1.5 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                        title="Putar contoh kalimat"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <AiDeepExplainPanel
                compact
                itemKind="bunpou"
                itemKey={`belajar-bp-n${level}-${b.external_id}`}
                title={b.pattern}
                reading={b.formation}
                meaningId={b.meaning_id}
                jlptLevel={level}
                extra={b.meaning_en ? `EN: ${b.meaning_en}` : undefined}
              />
            </div>
          ))}
        </div>

        {visibleCount < filteredBunpou.length && (
          <div className="text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 25)}
              className="rounded-xl border border-[#08665B] px-5 py-2.5 text-xs font-bold text-[#08665B] hover:bg-[#08665B]/10"
            >
              Muat 25 Pola Bunpou Lagi ({filteredBunpou.length - visibleCount} tersisa)
            </button>
          </div>
        )}
      </div>
    );
  }

  // ===================== KANJI TAB =====================
  const slice = filteredKanji.slice(0, visibleCount);
  return (
    <div className="space-y-4">
      <div className="rounded-3xl border border-[#192741]/10 bg-white p-4 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="flex items-center gap-1.5 text-sm font-extrabold text-[#192741]">
              <PenTool className="h-4 w-4 text-[#08665B]" />
              Kanji Lengkap JLPT N{level} ({filteredKanji.length} huruf)
            </h2>
            <p className="text-[11px] text-[#192741]/60">
              Onyomi, Kunyomi, arti Indonesia, mnemonik, dan penjelasan mendalam AI Sensei.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative w-full sm:w-56">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#192741]/45" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setVisibleCount(30);
                }}
                placeholder={`Cari kanji N${level}...`}
                className="w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] py-1.5 pr-3 pl-9 text-xs text-[#192741] outline-none focus:border-[#08665B]"
              />
            </div>
            <Link
              href={`/kanji?level=${level}`}
              className="shrink-0 rounded-xl bg-[#08665B] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#065249]"
            >
              Kanji Canvas
            </Link>
          </div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {slice.map((k) => (
          <div
            key={k.character}
            className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FAF8F3] text-3xl font-extrabold text-[#192741]">
                {k.character}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="rounded-full bg-[#08665B]/12 px-2 py-0.5 text-[10px] font-bold text-[#08665B]">
                    N{level} · {k.stroke_count} goresan
                  </span>
                  <button
                    type="button"
                    onClick={() => speakJa(k.examples?.[0]?.word || k.character)}
                    className="rounded-lg bg-[#FAF8F3] p-1 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                    title="Putar audio"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="mt-1 truncate text-sm font-extrabold text-[#08665B]">
                  {k.meanings_id.slice(0, 3).join(", ")}
                </div>
                <div className="mt-0.5 truncate text-[11px] text-[#192741]/65">
                  On: {k.onyomi.slice(0, 2).join("・") || "—"} | Kun:{" "}
                  {k.kunyomi.slice(0, 2).join("・") || "—"}
                </div>
              </div>
            </div>

            {k.mnemonic_id && (
              <p className="mt-2.5 line-clamp-2 text-[11.5px] leading-relaxed text-[#192741]/80">
                {k.mnemonic_id}
              </p>
            )}

            <AiDeepExplainPanel
              compact
              itemKind="kanji"
              itemKey={`belajar-kj-n${level}-${k.character}`}
              title={k.character}
              reading={[...k.onyomi.slice(0, 2), ...k.kunyomi.slice(0, 2)].join(" / ")}
              meaningId={k.meanings_id.join(", ")}
              jlptLevel={level}
              extra={`Goresan: ${k.stroke_count}, Radikal: ${k.radical || "-"}`}
            />
          </div>
        ))}
      </div>

      {visibleCount < filteredKanji.length && (
        <div className="text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + 36)}
            className="rounded-xl border border-[#08665B] px-5 py-2.5 text-xs font-bold text-[#08665B] hover:bg-[#08665B]/10"
          >
            Muat 36 Kanji Lagi ({filteredKanji.length - visibleCount} tersisa)
          </button>
        </div>
      )}
    </div>
  );
}
