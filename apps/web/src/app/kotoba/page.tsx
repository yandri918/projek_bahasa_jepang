"use client";
import { reviewQueue, withContext } from "@/lib/vocabPractice";

import { useLearning } from "@/components/LearningProvider";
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
import type { FsrsCardState, FsrsRating, VocabEntry } from "@/types/learning";

type JlptLevel = 5 | 4 | 3 | 2 | 1;
type ActiveTab = "review" | "bank";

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
  const learning = useLearning();
  const [activeTab, setActiveTab] = useState<ActiveTab>("review");
  const [level, setLevel] = useState<JlptLevel>(5);
  const [posFilter, setPosFilter] = useState<KotobaPosFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [serverTotal, setServerTotal] = useState<number | null>(null);
  const [serverPosCounts, setServerPosCounts] = useState<Record<KotobaPosFilter, number> | null>(
    null
  );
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
      const raw = learning.getItem(STORAGE_KEY);
      if (raw) {
        setCardMap(JSON.parse(raw) as Record<string, FsrsCardState>);
      }
    } catch {
      // ignore storage errors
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
    setFlipped(false);
  }, [level, posFilter]);

  useEffect(() => {
    let active = true;

    async function loadPage() {
      setLoadingLevel(true);
      try {
        const params = new URLSearchParams({
          level: String(level),
          pos: posFilter,
          q: debouncedQuery,
          page: String(page),
          limit: "40",
        });
        const apiRes = await fetch(`/api/catalog/kotoba?${params.toString()}`);
        if (apiRes.ok) {
          const data = (await apiRes.json()) as {
            source: "postgres" | "fallback";
            total: number;
            cmsCount: number;
            hasMore: boolean;
            posCounts: Record<KotobaPosFilter, number>;
            items: VocabEntry[];
          };
          if (!active) return;
          setVocabList((prev) => {
            if (page === 1) return data.items;
            const seen = new Set(prev.map((v) => v.external_id));
            return [...prev, ...data.items.filter((v) => !seen.has(v.external_id))];
          });
          setServerTotal(data.total);
          setHasMore(data.hasMore);
          setServerPosCounts(data.posCounts);
          setDataSourceLabel(
            `JLPT N${level} · ${data.total.toLocaleString("id-ID")} kosakata (${
              data.source === "postgres" ? "Materi online" : "Salinan materi online"
            }${data.cmsCount > 0 ? ` · +${data.cmsCount} CMS` : ""})`
          );
          return;
        }

        // Offline / fallback path: static JSON
        if (vocabCache.has(level)) {
          const cached = vocabCache.get(level)!;
          if (!active) return;
          setVocabList(cached);
          setServerTotal(cached.length);
          setHasMore(false);
          setServerPosCounts(null);
          setDataSourceLabel(`JLPT N${level} · ${cached.length} kosakata (Lokal)`);
          return;
        }

        const res = await fetch(`/data/vocab-n${level}.json`);
        const bundleRows: VocabEntry[] = res.ok ? ((await res.json()) as VocabEntry[]) : [];
        const finalRows =
          bundleRows.length > 0
            ? bundleRows
            : KOTOBA_STARTER_DATA.filter((v) => v.jlpt_level === level);
        if (!active) return;
        vocabCache.set(level, finalRows);
        setVocabList(finalRows);
        setServerTotal(finalRows.length);
        setHasMore(false);
        setServerPosCounts(null);
        setDataSourceLabel(`JLPT N${level} · ${finalRows.length} kosakata (Lokal)`);
      } catch {
        if (!active) return;
        const fallback = KOTOBA_STARTER_DATA.filter((v) => v.jlpt_level === level);
        setVocabList(fallback);
        setServerTotal(fallback.length);
        setHasMore(false);
        setServerPosCounts(null);
        setDataSourceLabel(`Starter N${level} (${fallback.length} kosakata)`);
      } finally {
        if (active) setLoadingLevel(false);
      }
    }

    void loadPage();
    return () => {
      active = false;
    };
  }, [level, posFilter, debouncedQuery, page]);

  const getCardState = useCallback(
    (externalId: string): FsrsCardState => {
      return cardMap[externalId] ?? createNewFsrsCard(externalId);
    },
    [cardMap]
  );

  const posCounts = useMemo(() => {
    if (serverPosCounts) return serverPosCounts;
    const counts = { all: vocabList.length, noun: 0, verb: 0, adjective: 0, other: 0 };
    for (const v of vocabList) {
      counts[classifyKotobaPos(v)] += 1;
    }
    return counts;
  }, [vocabList, serverPosCounts]);

  const filteredVocab = useMemo(()=>vocabList.map(withContext),[vocabList]);
  const [bundle,setBundle]=useState<VocabEntry[]>([]);
  const hasReviews=Object.keys(cardMap).length>0;
  useEffect(()=>{
    if(!hasReviews) return;
    const controller=new AbortController();
    fetch("/data/vocab-n"+level+".json",{signal:controller.signal})
      .then(r=>r.ok?r.json():[]).then(setBundle).catch(()=>{});
    return ()=>controller.abort();
  },[level,hasReviews]);
  const reviewWords=useMemo(()=>{
    if(debouncedQuery || posFilter!=="all") return filteredVocab;
    const visible=new Set(filteredVocab.map(v=>v.external_id));
    const prior=bundle.filter(v=>v.jlpt_level===level && cardMap[v.external_id]?.reps && !visible.has(v.external_id));
    return [...filteredVocab,...prior.map(withContext)];
  },[filteredVocab,level,bundle,cardMap,debouncedQuery,posFilter]);
  const [tick,setTick]=useState(0);
  useEffect(()=>{
    const id=window.setInterval(()=>setTick(n=>n+1),15000);
    return ()=>window.clearInterval(id);
  },[]);

  const dueQueue = useMemo(() => {
    return reviewQueue(reviewWords,cardMap,Date.now());
  }, [reviewWords, cardMap,tick]);

  const currentVocab = dueQueue[0] ?? null;
  const currentCard = currentVocab ? getCardState(currentVocab.external_id) : null;
  useEffect(()=>setFlipped(false),[currentVocab?.external_id]);
  const context = currentVocab?.word.length > 1 && currentVocab.example_ja?.includes(currentVocab.word)
    ? currentVocab.example_ja.replaceAll(currentVocab.word,"（　）") : "";
  const visibleBank = filteredVocab;
  const totalFilteredCount = serverTotal ?? filteredVocab.length;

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
      learning.setItem(STORAGE_KEY, JSON.stringify(nextMap));
    } catch {
      // ignore
    }

  };

  const handleResetDemoQueue = () => {
    if(!window.confirm("Hapus seluruh jadwal ulasan kosakata di semua level?")) return;
    setCardMap({});
    setReviewedToday(0);
    setFlipped(false);
    try {
      learning.removeItem(STORAGE_KEY);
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
            Kosakata (言葉・Kotoba) · {KOTOBA_TOTAL.toLocaleString("id-ID")} kata · JLPT N5–N1
          </h1>
          <p className="mt-1 text-sm text-[#192741]/70">
            Dengarkan pelafalan setiap kata. Jadwal pengulangan menyesuaikan seberapa mudah kamu mengingatnya.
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
            Kartu untuk Diulang ({dueQueue.length})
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
                  setPage(1);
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
                  {currentCard.reps ? "Ulasan terjadwal" : "Kata baru"} · Diulas:{" "}
                  <strong>{reviewedToday}</strong>
                </span>
              </div>

              <div className="my-8 text-center">
                {!flipped && context && <div className="mb-4 rounded-xl bg-teal-50 p-3 text-sm">
                  <p>Coba ucapkan kalimat ini dengan kata di bawah.</p>
                  <p lang="ja" className="mt-1 text-lg font-bold">{context}</p>
                </div>}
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
                      Seberapa mudah kamu mengingat kata ini?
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
                {hasMore?"Kartu di bagian ini selesai":"Semua kartu yang jatuh tempo di pilihan ini selesai diulas!"}
              </h2>
              {hasMore && <button className="mt-3 rounded-xl bg-teal-800 p-3 text-white" disabled={loadingLevel}
                onClick={()=>setPage(p=>p+1)}>Lanjut ke kartu berikutnya</button>}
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
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Cari di ${LEVEL_TOTALS[level].toLocaleString("id-ID")} kosakata N${level}...`}
                className="w-full rounded-xl border border-[#192741]/15 bg-white py-2 pr-3 pl-9 text-sm text-[#192741] outline-none focus:border-[#08665B]"
              />
            </div>
            <div className="text-xs text-[#192741]/60">
              Menampilkan {visibleBank.length} dari {totalFilteredCount.toLocaleString("id-ID")} kosakata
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

          {hasMore && (
            <div className="text-center">
              <button
                type="button"
                disabled={loadingLevel}
                onClick={() => setPage((prev) => prev + 1)}
                className="rounded-xl border border-[#08665B] px-5 py-2.5 text-xs font-bold text-[#08665B] hover:bg-[#08665B]/10 disabled:opacity-50"
              >
                {loadingLevel
                  ? "Memuat halaman berikutnya..."
                  : `Muat 40 Kosakata Lagi (${Math.max(0, totalFilteredCount - visibleBank.length).toLocaleString("id-ID")} tersisa)`}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
