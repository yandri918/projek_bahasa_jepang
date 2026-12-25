"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { BookOpen, Database, Search } from "lucide-react";
import { AiDeepExplainPanel } from "@/components/AiDeepExplainPanel";
import { KanjiCanvas } from "@/components/KanjiCanvas";
import { QwenSvgKakijunPlayer } from "@/components/QwenSvgKakijunPlayer";
import { KANJI_LEVEL_TOTALS, KANJI_TOTAL } from "@/data/jlptCounts";
import { KANJI_STARTER_DATA } from "@/data/kanjiStarter";
import { recordKanjiAttemptCloud } from "@/lib/accountSync";
import { getSupabaseClient } from "@/lib/supabase";
import type { KanjiEntry, KanjiEvalResult, KanjiPracticeMode, SvgStrokePath } from "@/types/learning";

type JlptLevel = 5 | 4 | 3 | 2 | 1;

interface SupabaseKanjiRow {
  id: number;
  character: string;
  jlpt_level: number;
  stroke_count: number;
  radical: string | null;
  components: string[] | null;
  onyomi: string[] | null;
  kunyomi: string[] | null;
  meanings_id: string[] | null;
  meanings_en: string[] | null;
  mnemonic_id: string | null;
  similar_kanji: string[] | null;
  svg_paths: SvgStrokePath[] | null;
}

const LEVEL_TOTALS: Record<JlptLevel, number> = KANJI_LEVEL_TOTALS;

const levelCache = new Map<JlptLevel, KanjiEntry[]>();

export default function KanjiPage() {
  const [level, setLevel] = useState<JlptLevel>(5);
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(40);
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
    let active = true;
    setVisibleCount(40);

    async function loadLevel(targetLevel: JlptLevel) {
      if (levelCache.has(targetLevel)) {
        const cached = levelCache.get(targetLevel)!;
        setKanjiList(cached);
        setSelectedChar((prev) =>
          cached.some((k) => k.character === prev) ? prev : cached[0]?.character ?? "日"
        );
        setDataSourceLabel(`JLPT N${targetLevel} · ${cached.length} kanji (KanjiVG)`);
        return;
      }

      setLoadingLevel(true);
      try {
        // 1. Load complete offline-ready JLPT N5-N1 KanjiVG bundle
        const res = await fetch(`/data/kanji-n${targetLevel}.json`);
        const bundleRows: KanjiEntry[] = res.ok ? ((await res.json()) as KanjiEntry[]) : [];

        // 2. Overlay curated Indonesian starter entries & live Supabase curations
        const starterMap = new Map(
          KANJI_STARTER_DATA.filter((k) => k.jlpt_level === targetLevel).map((k) => [
            k.character,
            k,
          ])
        );

        const sbMap = new Map<string, SupabaseKanjiRow>();
        const sb = getSupabaseClient();
        if (sb) {
          const { data } = await sb
            .from("kanji")
            .select(
              "id, character, jlpt_level, stroke_count, radical, components, onyomi, kunyomi, meanings_id, meanings_en, mnemonic_id, similar_kanji, svg_paths"
            )
            .eq("jlpt_level", targetLevel)
            .eq("is_published", true)
            .limit(1500);
          if (data) {
            for (const row of data as SupabaseKanjiRow[]) {
              sbMap.set(row.character, row);
            }
          }
        }

        // 2b. Overlay published Admin CMS Kanji curations from Railway PostgreSQL
        const cmsKanjiMap = new Map<
          string,
          { meanings_id: string[]; mnemonic_id: string; similar_kanji: string[] }
        >();
        try {
          const cmsRes = await fetch("/api/catalog/published?kind=kanji", { cache: "no-store" });
          if (cmsRes.ok) {
            const cmsJson = (await cmsRes.json()) as {
              items?: Array<{ payload?: Record<string, unknown> }>;
            };
            for (const row of cmsJson.items ?? []) {
              const p = row.payload ?? {};
              const ch = String(p.character ?? "").trim();
              if (!ch) continue;
              const meaningsId = String(p.meanings_id ?? "")
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean);
              const similarKanji = String(p.similar_kanji ?? "")
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean);
              cmsKanjiMap.set(ch, {
                meanings_id: meaningsId,
                mnemonic_id: String(p.mnemonic_id ?? "").trim(),
                similar_kanji: similarKanji,
              });
            }
          }
        } catch {
          // ignore CMS fetch fallback
        }

        const merged: KanjiEntry[] = bundleRows.map((item) => {
          const starter = starterMap.get(item.character);
          const sbRow = sbMap.get(item.character);
          const cmsRow = cmsKanjiMap.get(item.character);
          return {
            ...item,
            meanings_id:
              cmsRow?.meanings_id && cmsRow.meanings_id.length > 0
                ? cmsRow.meanings_id
                : sbRow?.meanings_id && sbRow.meanings_id.length > 0
                  ? sbRow.meanings_id
                  : starter?.meanings_id ??
                    (item.meanings_id && item.meanings_id.length > 0
                      ? item.meanings_id
                      : item.meanings_en),
            mnemonic_id:
              cmsRow?.mnemonic_id ||
              sbRow?.mnemonic_id ||
              starter?.mnemonic_id ||
              `Kanji JLPT N${targetLevel} (${item.stroke_count} goresan${
                item.radical ? `, radikal ${item.radical}` : ""
              }). Klik 'Tanya Sensei' untuk dibuatkan cerita mnemonik bahasa Indonesia.`,
            similar_kanji:
              cmsRow?.similar_kanji && cmsRow.similar_kanji.length > 0
                ? cmsRow.similar_kanji
                : sbRow?.similar_kanji && sbRow.similar_kanji.length > 0
                  ? sbRow.similar_kanji
                  : starter?.similar_kanji ?? [],
            examples: starter?.examples ?? [],
          };
        });

        // Ensure CMS & starter items appear first so curated Indonesian examples are immediately visible
        merged.sort((a, b) => {
          const aCurated = cmsKanjiMap.has(a.character) ? 0 : starterMap.has(a.character) ? 1 : 2;
          const bCurated = cmsKanjiMap.has(b.character) ? 0 : starterMap.has(b.character) ? 1 : 2;
          if (aCurated !== bCurated) return aCurated - bCurated;
          return a.stroke_count - b.stroke_count;
        });

        if (!active) return;
        const finalRows =
          merged.length > 0
            ? merged
            : KANJI_STARTER_DATA.filter((k) => k.jlpt_level === targetLevel);

        levelCache.set(targetLevel, finalRows);
        setKanjiList(finalRows);
        setSelectedChar(finalRows[0]?.character ?? "日");
        setDataSourceLabel(
          `JLPT N${targetLevel} · ${finalRows.length} kanji (${
            cmsKanjiMap.size > 0
              ? `Admin CMS + KanjiVG`
              : sbMap.size > 0
                ? "Supabase + KanjiVG"
                : "KanjiVG Lengkap"
          })`
        );
      } catch {
        if (!active) return;
        const fallback = KANJI_STARTER_DATA.filter((k) => k.jlpt_level === targetLevel);
        setKanjiList(fallback);
        setDataSourceLabel(`Starter N${targetLevel} (${fallback.length} kanji)`);
      } finally {
        if (active) setLoadingLevel(false);
      }
    }

    loadLevel(level);
    return () => {
      active = false;
    };
  }, [level]);

  const filteredKanji = useMemo(() => {
    if (!searchQuery.trim()) return kanjiList;
    const q = searchQuery.toLowerCase();
    return kanjiList.filter(
      (k) =>
        k.character.includes(q) ||
        k.meanings_id.some((m) => m.toLowerCase().includes(q)) ||
        k.meanings_en.some((m) => m.toLowerCase().includes(q)) ||
        k.onyomi.some((r) => r.includes(q)) ||
        k.kunyomi.some((r) => r.includes(q))
    );
  }, [kanjiList, searchQuery]);

  const visibleKanji = filteredKanji.slice(0, visibleCount);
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
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setVisibleCount(40);
            }}
            placeholder={`Cari di ${kanjiList.length} kanji N${level}...`}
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
            Daftar Kanji JLPT N{level} ({filteredKanji.length} karakter)
          </div>
          <div className="text-xs text-[#192741]/60">
            Menampilkan {visibleKanji.length} dari {filteredKanji.length}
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

        {visibleCount < filteredKanji.length && (
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + 60)}
              className="rounded-xl border border-[#08665B] px-5 py-2 text-xs font-bold text-[#08665B] hover:bg-[#08665B]/10"
            >
              Muat 60 Kanji Lagi ({filteredKanji.length - visibleCount} tersisa)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
