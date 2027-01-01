"use client";
import { contrasts } from "@/data/grammarContrasts";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Database,
  Search,
  Send,
  Sparkles,
  XCircle,
} from "lucide-react";
import { AiDeepExplainPanel } from "@/components/AiDeepExplainPanel";
import { BUNPOU_LEVEL_TOTALS, BUNPOU_TOTAL } from "@/data/jlptCounts";
import { filterBunpou, mergeBunpou } from "@/lib/bunpouCatalog";
import { BUNPOU_STARTER_DATA } from "@/data/bunpouStarter";
import { getSupabaseClient } from "@/lib/supabase";
import type { GrammarExample, GrammarPoint, SenseiStructuredResponse } from "@/types/learning";

type JlptLevel = 5 | 4 | 3 | 2 | 1;

interface SupabaseGrammarRow {
  id: number;
  external_id: string;
  jlpt_level: number;
  pattern: string;
  formation: string | null;
  politeness_level: GrammarPoint["politeness_level"];
  meaning_id: string;
  meaning_en: string;
  explanation_id: string;
  examples: GrammarExample[] | null;
  confused_with: string[] | null;
}

const POLITENESS_LABEL: Record<GrammarPoint["politeness_level"], string> = {
  casual: "Kasual",
  neutral: "Netral",
  polite: "Sopan (Teineigo)",
  keigo: "Keigo / Bisnis",
  written: "Bahasa Tulis / Formal",
};

const BASE_LEVEL_TOTALS: Record<JlptLevel, number> = BUNPOU_LEVEL_TOTALS;

const bunpouCache = new Map<JlptLevel, GrammarPoint[]>();

export default function BunpouPage() {
  const [bookOnly, setBookOnly] = useState(false);
  const [level, setLevel] = useState<JlptLevel>(5);
  const [searchQuery, setSearchQuery] = useState("");
  const [grammarList, setGrammarList] = useState<GrammarPoint[]>(
    BUNPOU_STARTER_DATA.filter((g) => g.jlpt_level === 5)
  );
  const [selectedId, setSelectedId] = useState<string>(BUNPOU_STARTER_DATA[0].external_id);
  const [mobileShowDetail, setMobileShowDetail] = useState(false);
  const [showFurigana, setShowFurigana] = useState(true);
  const [loadingLevel, setLoadingLevel] = useState(false);
  const [dataSourceLabel, setDataSourceLabel] = useState<string>("Memuat JLPT N5...");

  // Quick quiz state
  const [quizChoice, setQuizChoice] = useState<string | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // AI Sensei sentence practice state
  const [studentSentence, setStudentSentence] = useState("");
  const [senseiLoading, setSenseiLoading] = useState(false);
  const [senseiReply, setSenseiReply] = useState<SenseiStructuredResponse | null>(null);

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

    async function loadLevel(targetLevel: JlptLevel) {
      if (bunpouCache.has(targetLevel)) {
        const cached = bunpouCache.get(targetLevel)!;
        setLoadingLevel(false);
        setGrammarList(cached);
        setSelectedId((prev) =>
          cached.some((g) => g.external_id === prev) ? prev : cached[0]?.external_id ?? ""
        );
        setDataSourceLabel(`JLPT N${targetLevel} · ${cached.length} pola bunpou`);
        return;
      }

      setLoadingLevel(true);
      try {
        const starterByExt = new Map(BUNPOU_STARTER_DATA.map((g) => [g.external_id, g]));

        // 1. Load curated Indonesian Bunpou from Supabase
        const sbList: GrammarPoint[] = [];
        const sb = getSupabaseClient();
        if (sb) {
          const { data } = await sb
            .from("grammar_points")
            .select(
              "id, external_id, jlpt_level, pattern, formation, politeness_level, meaning_id, meaning_en, explanation_id, examples, confused_with"
            )
            .eq("jlpt_level", targetLevel)
            .eq("is_published", true)
            .order("id", { ascending: true })
            .limit(500);

          if (data) {
            for (const row of data as SupabaseGrammarRow[]) {
              const starter = starterByExt.get(row.external_id);
              sbList.push({
                id: row.id,
                external_id: row.external_id,
                jlpt_level: targetLevel,
                pattern: row.pattern,
                formation: row.formation ?? "",
                politeness_level: row.politeness_level ?? "neutral",
                meaning_id: row.meaning_id,
                meaning_en: row.meaning_en,
                explanation_id: row.explanation_id,
                examples: Array.isArray(row.examples) ? row.examples : [],
                confused_with: row.confused_with ?? [],
                quickQuiz: starter?.quickQuiz,
              });
            }
          }
        }

        // 1b. Load published custom Bunpou from Admin CMS (Railway PostgreSQL)
        const cmsList: GrammarPoint[] = [];
        try {
          const cmsRes = await fetch(
            `/api/catalog/published?kind=bunpou&level=${targetLevel}`,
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
              const pattern = String(p.pattern ?? "").trim();
              const meaningId = String(p.meaning_id ?? "").trim();
              if (!pattern || !meaningId) continue;
              const rawPol = String(p.politeness_level ?? "polite");
              const politeness: GrammarPoint["politeness_level"] =
                rawPol === "casual" ||
                rawPol === "neutral" ||
                rawPol === "polite" ||
                rawPol === "keigo" ||
                rawPol === "written"
                  ? rawPol
                  : "polite";
              cmsList.push({
                id: 900000 + idx,
                external_id: row.external_id,
                jlpt_level: targetLevel,
                pattern,
                formation: String(p.formation ?? "").trim(),
                politeness_level: politeness,
                meaning_id: meaningId,
                meaning_en: String(p.meaning_en ?? "").trim(),
                explanation_id: String(p.explanation_id ?? "").trim(),
                examples: Array.isArray(p.examples) ? (p.examples as GrammarExample[]) : [],
                confused_with: Array.isArray(p.confused_with)
                  ? p.confused_with.map(String)
                  : [],
              });
            }
          }
        } catch {
          // ignore CMS fetch fallback
        }

        // 2. Load local lessons, including the N2 book index.
        const res = await fetch(`/data/bunpou-n${targetLevel}.json`);
        const openList: GrammarPoint[] = res.ok ? ((await res.json()) as GrammarPoint[]) : [];

        const combined = mergeBunpou(cmsList, sbList, openList);

        if (!active) return;
        const finalRows =
          combined.length > 0
            ? combined
            : BUNPOU_STARTER_DATA.filter((g) => g.jlpt_level === targetLevel);

        bunpouCache.set(targetLevel, finalRows);
        setGrammarList(finalRows);
        setSelectedId(finalRows[0]?.external_id ?? "");
        setDataSourceLabel(
          `JLPT N${targetLevel} · ${finalRows.length} pola bunpou`
        );
      } catch {
        if (!active) return;
        const fallback = BUNPOU_STARTER_DATA.filter((g) => g.jlpt_level === targetLevel);
        setGrammarList(fallback);
        setSelectedId(fallback[0]?.external_id ?? "");
        setDataSourceLabel(`Starter N${targetLevel} (${fallback.length} pola)`);
      } finally {
        if (active) setLoadingLevel(false);
      }
    }

    loadLevel(level);
    return () => {
      active = false;
    };
  }, [level]);

  const bookCount = grammarList.filter(g => level === 2 ? Boolean(g.gakushudo) : level === 3 ? Boolean(g.n3Bab) : false).length;
  const filteredList = useMemo(
    () => filterBunpou(grammarList, searchQuery, bookOnly),
    [grammarList, searchQuery, bookOnly]
  );

  const activeGrammar =
    filteredList.find((g) => g.external_id === selectedId) ??
    filteredList[0] ??
    BUNPOU_STARTER_DATA[0];

  const contrast = contrasts.find(([a,b])=>a===activeGrammar.pattern || b===activeGrammar.pattern);
  const activeIndex = filteredList.findIndex(
    (g) => g.external_id === activeGrammar.external_id
  );

  const handleSelectGrammar = (extId: string) => {
    setSelectedId(extId);
    setMobileShowDetail(true);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    setQuizChoice(null);
    setQuizSubmitted(false);
    setStudentSentence("");
    setSenseiReply(null);
  }, [activeGrammar.external_id]);

  const handleCheckSentenceWithSensei = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentSentence.trim() || senseiLoading) return;
    setSenseiLoading(true);
    try {
      const res = await fetch("/api/sensei", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Koreksi kalimat saya menggunakan pola ${activeGrammar.pattern}: "${studentSentence.trim()}"`,
          contextType: "bunpou_help",
          bunpouContext: {
            externalId: activeGrammar.external_id,
            pattern: activeGrammar.pattern,
            jlptLevel: activeGrammar.jlpt_level,
            formation: activeGrammar.formation,
            meaningId: activeGrammar.meaning_id,
            confusedWith: activeGrammar.confused_with,
            studentSentence: studentSentence.trim(),
          },
        }),
      });
      const data = (await res.json()) as SenseiStructuredResponse;
      setSenseiReply(data);
    } catch {
      setSenseiReply({
        feedback_id: `err-${Date.now()}`,
        corrected_ja: studentSentence.trim(),
        reason_id: `Pastikan sambungannya mengikuti rumus: ${activeGrammar.formation}.`,
        source_ids: [`BUNPOU-N${activeGrammar.jlpt_level}-${activeGrammar.external_id}`],
        next_exercise_id: null,
        confidence: 0.85,
        mode: "editorial_fallback",
      });
    } finally {
      setSenseiLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold text-[#192741]">
            <BookMarked className="h-6 w-6 text-[#08665B]" />
            Tata Bahasa (文法・Bunpou) ({BUNPOU_TOTAL}+ Pola · JLPT N5–N1)
          </h1>
          <p className="mt-1 text-sm text-[#192741]/70">
            Katalog tata bahasa lengkap JLPT N5–N1 dengan rumus sambungan, contoh ber-furigana,
            dan latihan kalimat bersama AI Sensei.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/jft-basic?tab=challenge"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E77960]/40 bg-[#E77960]/12 px-3 py-1.5 text-xs font-semibold text-[#c9563c] transition hover:bg-[#E77960] hover:text-white"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Nihongo Challenge N4 (32 Bab)
          </Link>
          <Link
            href={`/belajar?level=${level}&tab=bunpou`}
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
            <Database className="h-3.5 w-3.5 shrink-0 text-[#08665B]" />
            <span className="truncate">{loadingLevel ? "Memuat..." : dataSourceLabel}</span>
          </div>
        </div>
      </div>

      {/* Filter & Search */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#192741]/10 bg-white p-3.5 shadow-sm">
        <div className="flex flex-wrap gap-1.5">
          {([5, 4, 3, 2, 1] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                setLevel(lvl);
                setBookOnly(false);
                setSearchQuery("");
                setMobileShowDetail(false);
              }}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition sm:px-3 ${
                level === lvl
                  ? "bg-[#08665B] text-white"
                  : "bg-[#FAF8F3] text-[#192741]/75 hover:text-[#192741]"
              }`}
            >
              N{lvl} ({bunpouCache.get(lvl)?.length ?? `${BASE_LEVEL_TOTALS[lvl]}+`})
            </button>
          ))}
          {(level === 2 || level === 3) && bookCount > 0 && (
            <button
              type="button"
              aria-pressed={bookOnly}
              onClick={() => {
                setBookOnly(!bookOnly);
                setSelectedId("");
                setSearchQuery("");
                setMobileShowDetail(false);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${bookOnly
                ? "bg-[#08665B] text-white" : "bg-[#FAF8F3] text-[#08665B]"}`}
            >
              {level === 2 ? `Urutan Gakushudo (${bookCount})` : `Urutan Bab 1–12 (${bookCount})`}
            </button>
          )}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#192741]/45" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setMobileShowDetail(false);
            }}
            placeholder={
              level === 2
                ? "Cari pola, arti, atau nomor buku"
                : level === 3
                  ? "Cari pola, arti, #nomor, atau bab 1-12"
                  : `Cari di ${grammarList.length} pola N${level}...`
            }
            className="w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] py-2 pr-3 pl-9 text-xs text-[#192741] outline-none focus:border-[#08665B]"
          />
        </div>
      </div>

      {/* Mobile Sticky Back / Prev / Next Bar when viewing detail */}
      {mobileShowDetail && (
        <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#08665B]/25 bg-white p-2.5 shadow-xs lg:hidden">
          <button
            type="button"
            onClick={() => setMobileShowDetail(false)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#FAF8F3] px-3 py-1.5 text-xs font-bold text-[#08665B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Daftar Pola ({filteredList.length})
          </button>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={activeIndex <= 0}
              onClick={() =>
                activeIndex > 0 && handleSelectGrammar(filteredList[activeIndex - 1].external_id)
              }
              className="rounded-lg border border-[#192741]/15 p-1.5 text-[#192741] disabled:opacity-35"
              aria-label="Pola sebelumnya"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="px-1.5 text-[11px] font-semibold text-[#192741]/70">
              {activeIndex >= 0 ? activeIndex + 1 : 1}/{filteredList.length}
            </span>
            <button
              type="button"
              disabled={activeIndex < 0 || activeIndex >= filteredList.length - 1}
              onClick={() =>
                activeIndex >= 0 &&
                activeIndex < filteredList.length - 1 &&
                handleSelectGrammar(filteredList[activeIndex + 1].external_id)
              }
              className="rounded-lg border border-[#192741]/15 p-1.5 text-[#192741] disabled:opacity-35"
              aria-label="Pola berikutnya"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Split View (Master-Detail on mobile, Side-by-side on desktop) */}
      <div className="grid gap-6 lg:grid-cols-[310px_1fr]">
        {/* Left Scrollable List */}
        <div
          className={`flex-col gap-2 pr-1 lg:flex lg:max-h-[76vh] lg:overflow-y-auto ${
            mobileShowDetail ? "hidden" : "flex"
          }`}
        >
          {filteredList.length === 0 && !loadingLevel && (
            <p role="status" className="p-3 text-sm">Pola tidak ditemukan. Coba kata kunci lain.</p>
          )}
          {filteredList.map((g) => {
            const isSelected = g.external_id === activeGrammar.external_id;
            const isCuratedId = !g.external_id.startsWith("openjlpt-");
            return (
              <button
                key={g.external_id}
                type="button"
                onClick={() => handleSelectGrammar(g.external_id)}
                className={`rounded-2xl border p-3.5 text-left transition ${
                  isSelected
                    ? "border-[#08665B] bg-[#08665B] text-white shadow-xs"
                    : "border-[#192741]/12 bg-white text-[#192741] hover:border-[#08665B]/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : isCuratedId
                          ? "bg-[#08665B]/12 text-[#08665B]"
                          : "bg-[#FAF8F3] text-[#192741]/70"
                    }`}
                  >
                    N{g.jlpt_level} {g.gakushudo ? `· Gakushudo #${g.gakushudo.number}` : g.n3Bab ? `· Bab ${g.n3Bab.bab} #${g.n3Bab.number}` : isCuratedId ? "· ID Kurasi" : ""}
                  </span>
                  <span
                    className={`text-[10px] ${
                      isSelected ? "text-white/80" : "text-[#192741]/55"
                    }`}
                  >
                    {POLITENESS_LABEL[g.politeness_level]}
                  </span>
                </div>
                <div className="mt-1.5 text-sm font-bold">{g.pattern}</div>
                <div
                  className={`mt-0.5 line-clamp-1 text-xs ${
                    isSelected ? "text-white/85" : "text-[#192741]/65"
                  }`}
                >
                  {g.meaning_id}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Detail Card */}
        {filteredList.length > 0 && (
        <div className={`min-w-0 space-y-5 lg:block ${mobileShowDetail ? "block" : "hidden"}`}>
          <div className="rounded-3xl border border-[#192741]/12 bg-white p-4 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#08665B]/12 px-3 py-0.5 text-xs font-bold text-[#08665B]">
                JLPT N{activeGrammar.jlpt_level}
              </span>
              {activeGrammar.gakushudo && (
                <span className="text-xs font-medium text-[#08665B]">
                  Gakushudo #{activeGrammar.gakushudo.number} · PDF hlm. {activeGrammar.gakushudo.page}
                </span>
              )}
              {activeGrammar.n3Bab && (
                <span className="text-xs font-medium text-[#08665B]">
                  Modul N3 Bab {activeGrammar.n3Bab.bab} (#{activeGrammar.n3Bab.number}) · PDF hlm. {activeGrammar.n3Bab.page}
                </span>
              )}
              <span className="rounded-full bg-[#FAF8F3] px-3 py-0.5 text-xs font-medium text-[#192741]/70">
                {POLITENESS_LABEL[activeGrammar.politeness_level]}
              </span>
            </div>

            <h2 className="mt-3 break-words text-xl font-bold text-[#192741] sm:text-2xl">
              {activeGrammar.pattern}
            </h2>
            <p className="mt-1 break-words text-sm font-semibold text-[#08665B]">
              Arti: {activeGrammar.meaning_id}
            </p>

            {/* Rumus Sambungan */}
            {activeGrammar.formation && (
              <div className="mt-4 rounded-xl border border-[#08665B]/20 bg-[#08665B]/5 p-3.5">
                <div className="text-[11px] font-bold uppercase tracking-wide text-[#08665B]">
                  Rumus Sambungan
                </div>
                <div className="mt-1 break-words text-sm font-semibold text-[#192741]">
                  {activeGrammar.formation}
                </div>
              </div>
            )}

            {/* Penjelasan */}
            {contrast ? <section className="mt-4 space-y-3 rounded-2xl bg-teal-50 p-4 text-sm leading-relaxed">
              <h3 className="font-bold text-teal-900">Bedakan dua pola ini</h3>
              {[0,1].map(i=><div key={i} className="rounded-xl bg-white p-3">
                <strong>{contrast[i].split("（")[0]}</strong>
                <p>{contrast[i+2]}</p>
              </div>)}
              <p><strong>Hindari kekeliruan</strong> · {contrast[4]}</p>
              <details><summary className="cursor-pointer font-bold">Penjelasan tambahan</summary>{activeGrammar.explanation_id}</details>
            </section> : <p className="mt-4 text-sm leading-relaxed text-[#192741]/90">
              {activeGrammar.explanation_id}
            </p>}

            {/* Contoh Kalimat */}
            {activeGrammar.examples.length > 0 && (
              <div className="mt-5">
                <div className="text-xs font-bold uppercase tracking-wide text-[#192741]/60">
                  Contoh Kalimat
                </div>
                <div className="mt-2 space-y-2.5">
                  {activeGrammar.examples.map((ex, i) => (
                    <div
                      key={i}
                      className="rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-3.5"
                    >
                      <div className="text-base font-bold text-[#192741]">{ex.ja}</div>
                      {showFurigana && ex.reading && (
                        <div className="mt-0.5 text-xs text-[#192741]/60">{ex.reading}</div>
                      )}
                      <div className="mt-1 text-xs font-medium text-[#08665B]">{ex.id}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Pola Sering Tertukar */}
            {activeGrammar.confused_with.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-1.5 text-xs">
                <span className="font-semibold text-[#192741]/65">Sering tertukar dengan:</span>
                {activeGrammar.confused_with.map((cw) => (
                  <span
                    key={cw}
                    className="rounded-lg border border-[#E77960]/30 bg-[#E77960]/8 px-2.5 py-1 font-medium text-[#b8462c]"
                  >
                    {cw}
                  </span>
                ))}
              </div>
            )}

            {/* AI Sensei Deep-Dive Explanation for Active Bunpou */}
            <AiDeepExplainPanel
              itemKind="bunpou"
              itemKey={activeGrammar.external_id}
              title={activeGrammar.pattern}
              reading={activeGrammar.formation}
              meaningId={activeGrammar.meaning_id}
              jlptLevel={activeGrammar.jlpt_level}
              extra={`Kesopanan: ${POLITENESS_LABEL[activeGrammar.politeness_level]}, Sering tertukar dengan: ${activeGrammar.confused_with.join(", ") || "-"}`}
            />
          </div>

          {/* Mini Quick Quiz */}
          {activeGrammar.quickQuiz && (
            <div className="rounded-2xl border border-[#192741]/12 bg-white p-5 shadow-sm">
              <div className="text-xs font-bold uppercase tracking-wide text-[#08665B]">
                Kuis Cepat 1 Soal
              </div>
              <div className="mt-2 text-lg font-bold text-[#192741]">
                {activeGrammar.quickQuiz.promptJa}
              </div>
              <div className="mt-0.5 text-xs text-[#192741]/65">
                {activeGrammar.quickQuiz.promptId}
              </div>

              <div className="mt-4 grid gap-2 sm:grid-cols-3">
                {activeGrammar.quickQuiz.options.map((opt) => {
                  const isPicked = quizChoice === opt;
                  let cls =
                    "border-[#192741]/15 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/50";
                  if (quizSubmitted && opt === activeGrammar.quickQuiz?.correctAnswer) {
                    cls = "border-[#08665B] bg-[#08665B]/12 text-[#08665B]";
                  } else if (
                    quizSubmitted &&
                    isPicked &&
                    opt !== activeGrammar.quickQuiz?.correctAnswer
                  ) {
                    cls = "border-[#E77960] bg-[#E77960]/12 text-[#b8462c]";
                  } else if (isPicked) {
                    cls = "border-[#08665B] bg-[#08665B] text-white";
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={quizSubmitted}
                      onClick={() => setQuizChoice(opt)}
                      className={`rounded-xl border-2 px-3 py-2.5 text-sm font-bold transition ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {!quizSubmitted ? (
                <button
                  type="button"
                  disabled={!quizChoice}
                  onClick={() => setQuizSubmitted(true)}
                  className="mt-3 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#065249] disabled:opacity-40"
                >
                  Periksa Jawaban
                </button>
              ) : (
                <div className="mt-3 rounded-xl bg-[#FAF8F3] p-3 text-xs leading-relaxed text-[#192741]">
                  <div className="flex items-center gap-1.5 font-bold">
                    {quizChoice === activeGrammar.quickQuiz.correctAnswer ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-[#08665B]" />
                        <span className="text-[#08665B]">Benar!</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4 text-[#c9563c]" />
                        <span className="text-[#c9563c]">
                          Belum tepat (Kunci: {activeGrammar.quickQuiz.correctAnswer})
                        </span>
                      </>
                    )}
                  </div>
                  <p className="mt-1">{activeGrammar.quickQuiz.explanationId}</p>
                </div>
              )}
            </div>
          )}

          {/* AI Sensei Sentence Practice */}
          <div className="rounded-2xl border border-[#E77960]/25 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-bold text-[#192741]">
              <Sparkles className="h-4 w-4 text-[#E77960]" />
              Latih Buat Kalimat dengan AI Sensei
            </div>
            <p className="mt-1 text-xs text-[#192741]/70">
              Coba buat 1 kalimat bahasa Jepang memakai pola{" "}
              <strong>{activeGrammar.pattern}</strong>, lalu biarkan AI Sensei mengoreksinya.
            </p>
            <form
              onSubmit={handleCheckSentenceWithSensei}
              className="mt-3 flex flex-col gap-2 sm:flex-row"
            >
              <input
                type="text"
                value={studentSentence}
                onChange={(e) => setStudentSentence(e.target.value)}
                placeholder="Tulis kalimatmu di sini..."
                className="min-w-0 flex-1 rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#192741] outline-none focus:border-[#08665B]"
              />
              <button
                type="submit"
                disabled={senseiLoading || !studentSentence.trim()}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#065249] disabled:opacity-40"
              >
                <Send className="h-3.5 w-3.5" />
                {senseiLoading ? "Mengecek..." : "Koreksi"}
              </button>
            </form>

            {senseiReply && (
              <div className="mt-3 rounded-xl bg-[#FAF8F3] p-3.5 text-sm">
                {senseiReply.corrected_ja && (
                  <div className="font-bold text-[#192741]">{senseiReply.corrected_ja}</div>
                )}
                <p className="mt-1 text-xs leading-relaxed text-[#192741]/85">
                  {senseiReply.reason_id}
                </p>
                <div className="mt-1.5 text-[11px] text-[#192741]/55">
                  Rujukan: {senseiReply.source_ids.join(", ")}
                </div>
              </div>
            )}
          </div>
        </div>
        )}
      </div>
    </div>
  );
}
