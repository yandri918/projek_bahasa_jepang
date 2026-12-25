"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen, Database, Search } from "lucide-react";
import { AiDeepExplainPanel } from "@/components/AiDeepExplainPanel";
import { KanjiCanvas } from "@/components/KanjiCanvas";
import { QwenSvgKakijunPlayer } from "@/components/QwenSvgKakijunPlayer";
import { KANJI_LEVEL_TOTALS, KANJI_TOTAL } from "@/data/jlptCounts";
import { KANJI_STARTER_DATA } from "@/data/kanjiStarter";
import { recordKanjiAttemptCloud } from "@/lib/accountSync";
import type { KanjiEntry, KanjiEvalResult, KanjiPracticeMode } from "@/types/learning";

type JlptLevel = 5 | 4 | 3 | 2 | 1;

const LEVEL_TOTALS: Record<JlptLevel, number> = KANJI_LEVEL_TOTALS;

const levelCache = new Map<JlptLevel, KanjiEntry[]>();

export default function KanjiPage() {
  const [level, setLevel] = useState<JlptLevel>(5);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [serverTotal, setServerTotal] = useState<number | null>(null);
  const [kanjiList, setKanjiList] = useState<KanjiEntry[]>(
    KANJI_STARTER_DATA.filter((k) => k.jlpt_level === 5)
  );
  const [selectedChar, setSelectedChar] = useState<string>("日");
  const [loadingLevel, setLoadingLevel] = useState(false);
  const [dataSourceLabel, setDataSourceLabel] = useState<string>("Memuat JLPT N5...");

  useEffect(() => {
    try {
      const lvlParam = Number(new URLSearchParams(window.location.search).get("level"));
      if (lvlParam >= 1 && lvlParam <= 5) {
        setLevel(lvlParam as JlptLevel);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(searchQuery);
      setPage(1);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    setPage(1);
  }, [level]);

  useEffect(() => {
    let active = true;

    async function loadPage() {
      setLoadingLevel(true);
      try {
        const params = new URLSearchParams({
          level: String(level),
          q: debouncedQuery,
          page: String(page),
          limit: "40",
        });
        const apiRes = await fetch(`/api/catalog/kanji?${params.toString()}`);
        if (apiRes.ok) {
          const data = (await apiRes.json()) as {
            source: "postgres" | "fallback";
            total: number;
            cmsCount: number;
            hasMore: boolean;
            items: KanjiEntry[];
          };
          if (!active) return;
          setKanjiList((prev) => {
            if (page === 1) return data.items;
            const seen = new Set(prev.map((k) => k.character));
            return [...prev, ...data.items.filter((k) => !seen.has(k.character))];
          });
          if (page === 1 && data.items.length > 0) {
            setSelectedChar((prev) =>
              data.items.some((k) => k.character === prev) ? prev : data.items[0].character
            );
          }
          setServerTotal(data.total);
          setHasMore(data.hasMore);
          setDataSourceLabel(
            `JLPT N${level} · ${data.total.toLocaleString("id-ID")} kanji (${
              data.source === "postgres" ? "PostgreSQL + Cache" : "Server Cache"
            }${data.cmsCount > 0 ? " · +CMS" : ""})`
          );
          return;
        }

        // Offline fallback: static KanjiVG JSON
        if (levelCache.has(level)) {
          const cached = levelCache.get(level)!;
          if (!active) return;
          setKanjiList(cached);
          setServerTotal(cached.length);
          setHasMore(false);
          setDataSourceLabel(`JLPT N${level} · ${cached.length} kanji (Lokal)`);
          return;
        }

        const res = await fetch(`/data/kanji-n${level}.json`);
        const bundleRows: KanjiEntry[] = res.ok ? ((await res.json()) as KanjiEntry[]) : [];
        const finalRows =
          bundleRows.length > 0
            ? bundleRows
            : KANJI_STARTER_DATA.filter((k) => k.jlpt_level === level);
        if (!active) return;
        levelCache.set(level, finalRows);
        setKanjiList(finalRows);
        setSelectedChar(finalRows[0]?.character ?? "日");
        setServerTotal(finalRows.length);
        setHasMore(false);
        setDataSourceLabel(`JLPT N${level} · ${finalRows.length} kanji (Lokal)`);
      } catch {
        if (!active) return;
        const fallback = KANJI_STARTER_DATA.filter((k) => k.jlpt_level === level);
        setKanjiList(fallback);
        setServerTotal(fallback.length);
        setHasMore(false);
        setDataSourceLabel(`Starter N${level} (${fallback.length} kanji)`);
      } finally {
        if (active) setLoadingLevel(false);
      }
    }

    void loadPage();
    return () => {
      active = false;
    };
  }, [level, debouncedQuery, page]);

  const filteredKanji = kanjiList;
  const visibleKanji = filteredKanji;
  const totalKanjiCount = serverTotal ?? filteredKanji.length;
  const activeKanji =
    filteredKanji.find((k) => k.character === selectedChar) ??
    filteredKanji[0] ??
    KANJI_STARTER_DATA[0];

  const handleAttemptComplete = (
    kanji: KanjiEntry,
    result: KanjiEvalResult,
    mode: KanjiPracticeMode
  ) => {
    try {
      const raw = window.localStorage.getItem("ai_sensei_kanji_history");
      const history = raw ? (JSON.parse(raw) as Array<Record<string, unknown>>) : [];
      const next = [
        {
          character: kanji.character,
          jlpt_level: kanji.jlpt_level,
          mode,
          accuracy: result.overallAccuracy,
          passed: result.isPassed,
          at: new Date().toISOString(),
        },
        ...history,
      ].slice(0, 50);
      window.localStorage.setItem("ai_sensei_kanji_history", JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
    void recordKanjiAttemptCloud({
      character: kanji.character,
      practiceMode: mode,
      strokeCountDrawn: result.drawnStrokes,
      strokeAccuracy: result.overallAccuracy,
      isPassed: result.isPassed,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#192741]">
            Canvas Belajar Kanji ({KANJI_TOTAL.toLocaleString("id-ID")} Kanji · JLPT N5–N1)
          </h1>
          <p className="mt-1 text-sm text-[#192741]/70">
            Seluruh bank Kanji JLPT N5–N1 lengkap dengan urutan goresan KanjiVG &amp; bantuan AI
            Sensei.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/belajar?level=${level}&tab=kanji`}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#08665B]/30 bg-[#08665B]/8 px-3 py-1.5 text-xs font-semibold text-[#08665B] transition hover:bg-[#08665B] hover:text-white"
          >
            <BookOpen className="h-3.5 w-3.5" />
            Pusat Belajar N{level}
          </Link>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#192741]/12 bg-white px-3 py-1.5 text-xs font-medium text-[#192741]/75">
            <Database className="h-3.5 w-3.5 text-[#08665B]" />
            {loadingLevel ? "Memuat..." : dataSourceLabel}
          </div>
        </div>
      </div>

      {/* Level Filter + Search */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#192741]/10 bg-white p-3.5 shadow-sm">
        <div className="flex flex-wrap gap-1.5">
          {([5, 4, 3, 2, 1] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevel(lvl)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                level === lvl
                  ? "bg-[#08665B] text-white"
                  : "bg-[#FAF8F3] text-[#192741]/75 hover:text-[#192741]"
              }`}
            >
              JLPT N{lvl} ({LEVEL_TOTALS[lvl]})
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#192741]/45" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Cari di ${LEVEL_TOTALS[level].toLocaleString("id-ID")} kanji N${level}...`}
            className="w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] py-2 pr-3 pl-9 text-xs text-[#192741] outline-none focus:border-[#08665B]"
          />
        </div>
      </div>

      {/* Qwen-SVG Kakijun Animated Stroke-Order Player (CodeLanguage + CodeVideo) */}
      <QwenSvgKakijunPlayer kanji={activeKanji} />

      {/* Interactive Canvas */}
      <KanjiCanvas kanji={activeKanji} onAttemptComplete={handleAttemptComplete} />

      {/* AI + RAG Deep-Dive Explanation for Active Kanji */}
      <div className="rounded-2xl border border-[#192741]/10 bg-white p-5 shadow-sm">
        <div className="text-sm font-bold text-[#192741]">
          Penjelasan Luas Kanji「{activeKanji.character}」(N{activeKanji.jlpt_level}) · AI + RAG
        </div>
        <p className="mt-0.5 text-xs text-[#192741]/65">
          Dapatkan bedah radikal, cerita mnemonik, kata majemuk (jukugo), kanji mirip, dan 3 contoh
          kalimat lengkap dengan audio Jepang.
        </p>
        <AiDeepExplainPanel
          itemKind="kanji"
          itemKey={activeKanji.character}
          title={activeKanji.character}
          reading={[...activeKanji.onyomi, ...activeKanji.kunyomi].join(" / ")}
          meaningId={activeKanji.meanings_id.join(", ")}
          jlptLevel={activeKanji.jlpt_level}
          extra={`Goresan: ${activeKanji.stroke_count}, Radikal: ${activeKanji.radical || "-"}, Kanji mirip: ${activeKanji.similar_kanji.join(", ") || "-"}`}
        />
      </div>

      {/* Full Kanji Grid Picker */}
      <div className="rounded-2xl border border-[#192741]/10 bg-white p-5 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <div className="text-sm font-bold text-[#192741]">
            Daftar Kanji JLPT N{level} ({totalKanjiCount.toLocaleString("id-ID")} karakter)
          </div>
          <div className="text-xs text-[#192741]/60">
            Menampilkan {visibleKanji.length} dari {totalKanjiCount.toLocaleString("id-ID")}
          </div>
        </div>

        <div className="grid grid-cols-5 gap-2 sm:grid-cols-8 md:grid-cols-10">
          {visibleKanji.map((k) => {
            const isSelected = k.character === activeKanji.character;
            return (
              <button
                key={k.character}
                type="button"
                onClick={() => {
                  setSelectedChar(k.character);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`flex flex-col items-center rounded-xl border p-2 transition ${
                  isSelected
                    ? "border-[#08665B] bg-[#08665B] text-white shadow-xs"
                    : "border-[#192741]/10 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/50"
                }`}
              >
                <span className="text-2xl font-medium">{k.character}</span>
                <span
                  className={`mt-0.5 text-[10px] ${
                    isSelected ? "text-white/85" : "text-[#192741]/55"
                  }`}
                >
                  {k.stroke_count}g
                </span>
              </button>
            );
          })}
        </div>

        {hasMore && (
          <div className="mt-4 text-center">
            <button
              type="button"
              disabled={loadingLevel}
              onClick={() => setPage((prev) => prev + 1)}
              className="rounded-xl border border-[#08665B] px-5 py-2 text-xs font-bold text-[#08665B] hover:bg-[#08665B]/10 disabled:opacity-50"
            >
              {loadingLevel
                ? "Memuat halaman berikutnya..."
                : `Muat 40 Kanji Lagi (${Math.max(0, totalKanjiCount - visibleKanji.length).toLocaleString("id-ID")} tersisa)`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
