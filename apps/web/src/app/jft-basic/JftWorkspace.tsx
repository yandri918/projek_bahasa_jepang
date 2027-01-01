"use client";
import dynamic from "next/dynamic";
function LoadingPanel() {
  return <p role="status" className="p-4">Memuat materi JFT-Basic…</p>;
}
import { useLearning } from "@/components/LearningProvider";
const JftTutor = dynamic(() => import("@/components/JftTutor").then(m => m.JftTutor), { loading: LoadingPanel });

import React, { useEffect, useMemo, useState } from "react";
import {
  Award,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  ClipboardList,
  Compass,
  Eye,
  GraduationCap,
  Layers,
  Monitor,
  Search,
  Sparkles,
  Volume2,
  XCircle,
} from "lucide-react";
const JftCbtSimulator = dynamic(() => import("@/components/JftCbtSimulator").then(m => m.JftCbtSimulator), { loading: LoadingPanel });
const JftDiagnostic = dynamic(() => import("@/components/JftDiagnostic").then(m => m.JftDiagnostic), { loading: LoadingPanel });
const JftAdaptive = dynamic(() => import("@/components/JftAdaptive").then(m => m.JftAdaptive), { loading: LoadingPanel });
import { useUser } from "@clerk/nextjs";
const JftDiklatPanel = dynamic(() => import("@/components/JftDiklatPanel"), { loading: LoadingPanel });
const JftIrodoriTrialPanel = dynamic(() => import("@/components/JftIrodoriTrialPanel").then(m => m.JftIrodoriTrialPanel), { loading: LoadingPanel });
const JftSession2SummaryPanel = dynamic(() => import("@/components/JftSession2SummaryPanel").then(m => m.JftSession2SummaryPanel), { loading: LoadingPanel });
const MarugotoKanjiPanel = dynamic(() => import("@/components/MarugotoKanjiPanel").then(m => m.MarugotoKanjiPanel), { loading: LoadingPanel });
const NihongoChallengePanel = dynamic(() => import("@/components/NihongoChallengePanel").then(m => m.NihongoChallengePanel), { loading: LoadingPanel });
const QwenSvgSceneGallery = dynamic(() => import("@/components/QwenSvgSceneGallery").then(m => m.QwenSvgSceneGallery), { loading: LoadingPanel });
import { IRODORI_A2_LESSONS } from "@/data/irodoriA2Data";
import type { JftQuestion, JftSectionId } from "@/data/jftBasicData";

const IRODORI_DONE_KEY = "ai_sensei_irodori_done_v1";

function speakJapanese(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = 0.88;
  window.speechSynthesis.speak(utter);
}

export default function JftWorkspace({packCount, questionCount}: {packCount:number; questionCount:number}) {
  const learning = useLearning();
  const [mode, setMode] = useState<"adaptive" | "diagnostic" | "irodori" | "challenge" | "marugoto" | "materi" | "latihan" | "trial_irodori" | "cbt" | "diklat">("irodori");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const tab = new URLSearchParams(window.location.search).get("tab");
    if (
      tab === "adaptive" ||
      tab === "diagnostic" ||
      tab === "irodori" ||
      tab === "challenge" ||
      tab === "marugoto" ||
      tab === "materi" ||
      tab === "latihan" ||
      tab === "trial_irodori" ||
      tab === "cbt" ||
      tab === "diklat"
    ) {
      setMode(tab);
    }
  }, []);
  const {user, isLoaded} = useUser();
  const account = user?.id ?? "guest";
  const [lessonQuestion, setLessonQuestion] = useState("");
  const [bank,setBank] = useState<typeof import("./practice")>();
  const [failed,setFailed] = useState(false);
  const needsBank = mode==="diagnostic" || mode==="materi" || mode==="latihan";
  useEffect(()=>{
    if (!needsBank || bank || failed) return;
    import("./practice").then(setBank).catch(()=>setFailed(true));
  },[needsBank,bank,failed]);
  const related = bank?.byId.get(lessonQuestion)?.competency;
  const JFT_COUPON_TABLE_ITEMS = bank?.JFT_COUPON_TABLE_ITEMS ?? [];
  const JFT_SECTION_GUIDES = bank?.JFT_SECTION_GUIDES ?? [];
  const [focusId, setFocusId] = useState("");
  const [adaptiveSection, setAdaptiveSection] = useState<JftSectionId>();

  // Irodori 36-lesson state
  const [irodoriBook, setIrodoriBook] = useState<"A2-1" | "A2-2">("A2-1");
  const [irodoriQuery, setIrodoriQuery] = useState("");
  const [selectedLessonId, setSelectedLessonId] = useState(IRODORI_A2_LESSONS[0].id);
  const [doneLessons, setDoneLessons] = useState<string[]>([]);
  const [recommendedId, setRecommendedId] = useState<string | null>(null);
  useEffect(() => {
    if (mode === "irodori" && recommendedId === selectedLessonId) {
      document.getElementById("irodori-detail")?.focus();
    }
  }, [mode, recommendedId, selectedLessonId]);

  // JFT 4-section & 25-question pack practice state
  const [section, setSection] = useState<JftSectionId>("moji_goi");
  const [practiceSectionFilter, setPracticeSectionFilter] = useState<"all" | JftSectionId>("all");
  const [selectedPackId, setSelectedPackId] = useState<string>("jft-pack-01");
  const [packQuestionsCache, setPackQuestionsCache] = useState<Record<string, JftQuestion[]>>({});
  const [jftDataSource, setJftDataSource] = useState<"postgres" | "fallback" | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [showScripts, setShowScripts] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (mode !== "latihan") return;
    if (packQuestionsCache[selectedPackId]) return;
    let active = true;
    (async () => {
      try {
        const res = await fetch(
          `/api/questions/jft?packId=${encodeURIComponent(selectedPackId)}`
        );
        if (!res.ok) return;
        const data = (await res.json()) as {
          source?: "postgres" | "fallback";
          questions?: JftQuestion[];
        };
        if (!active || !Array.isArray(data.questions) || data.questions.length === 0) return;
        setPackQuestionsCache((prev) => ({ ...prev, [selectedPackId]: data.questions! }));
        if (data.source) setJftDataSource(data.source);
      } catch {
        // Fallback to local pack transparently
      }
    })();
    return () => {
      active = false;
    };
  }, [mode, selectedPackId, packQuestionsCache]);

  useEffect(() => {
    try {
      const raw = learning.getItem(IRODORI_DONE_KEY);
      if (raw) setDoneLessons(JSON.parse(raw) as string[]);
    } catch {
      // ignore
    }
  }, []);

  const toggleLessonDone = (lessonId: string) => {
    setDoneLessons((prev) => {
      const exists = prev.includes(lessonId);
      const next = exists ? prev.filter((id) => id !== lessonId) : [...prev, lessonId];
      try {
        learning.setItem(IRODORI_DONE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      if (!exists) learning.addXp(10);
      return next;
    });
  };

  const filteredIrodori = useMemo(() => {
    return IRODORI_A2_LESSONS.filter((l) => {
      if (l.book !== irodoriBook) return false;
      if (!irodoriQuery.trim()) return true;
      const q = irodoriQuery.toLowerCase();
      return (
        l.topicId.toLowerCase().includes(q) ||
        l.titleJa.includes(q) ||
        l.titleId.toLowerCase().includes(q) ||
        l.canDo.toLowerCase().includes(q) ||
        l.grammarFocus.some((g) => g.toLowerCase().includes(q))
      );
    });
  }, [irodoriBook, irodoriQuery]);

  const activeLesson =
    filteredIrodori.find((l) => l.id === selectedLessonId) ??
    filteredIrodori[0] ??
    IRODORI_A2_LESSONS[0];

  const activeGuide = JFT_SECTION_GUIDES.find(g => g.id === section) ?? JFT_SECTION_GUIDES[0];
  const allPracticePacks = useMemo(()=>bank?.packs ?? [],[bank]);

  const filteredPracticePacks = useMemo(
    () =>
      practiceSectionFilter === "all"
        ? allPracticePacks
        : allPracticePacks.filter((p) => p.section === practiceSectionFilter),
    [allPracticePacks, practiceSectionFilter]
  );

  const activePracticePack = useMemo(
    () =>
      filteredPracticePacks.find((p) => p.id === selectedPackId) ??
      filteredPracticePacks[0] ??
      allPracticePacks[0],
    [filteredPracticePacks, selectedPackId, allPracticePacks]
  );

  const activePackIdx = filteredPracticePacks.findIndex((p) => p.id === activePracticePack.id);
  const prevPracticePack = activePackIdx > 0 ? filteredPracticePacks[activePackIdx - 1] : null;
  const nextPracticePack =
    activePackIdx >= 0 && activePackIdx < filteredPracticePacks.length - 1
      ? filteredPracticePacks[activePackIdx + 1]
      : null;

  const handleCheckQuestion = (qId: string, correctAnswer: string) => {
    if (!answers[qId] || revealed[qId]) return;
    setRevealed((prev) => ({ ...prev, [qId]: true }));
    if (isLoaded) {
      try { bank?.recordAttempt(learning, account, {id:qId, correct: answers[qId] === correctAnswer}); }
      catch { /* Practice still works without browser storage. */ }
    }
    if (answers[qId] === correctAnswer) {
      learning.addXp(15);
    }
  };

  return (
    <div className="space-y-6">
      {/* Modern Editorial Hero Header */}
      <section className="overflow-hidden rounded-3xl border border-[#E6DFD8] bg-[#FAF9F5] shadow-xs">
        <div className="bg-white p-4 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4 sm:gap-5">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#08665B]/10 px-3 py-1 text-[10.5px] font-bold tracking-wide text-[#08665B] sm:text-[11px]">
                <Compass className="h-3.5 w-3.5 shrink-0" /> PROGRAM PERSIAPAN JFT-BASIC A2 &amp; SSW
              </span>
              <h1 className="mt-2.5 text-xl font-extrabold tracking-tight text-[#141413] sm:text-3xl">
                Pusat Materi, Latihan &amp; Simulasi JFT-Basic A2
              </h1>
              <p className="mt-1.5 text-xs leading-relaxed text-[#192741]/70 sm:text-sm">
                Belajar bertahap dari kurikulum <strong>Irodori A2</strong>,{" "}
                <strong>Kanji Challenge &amp; Marugoto</strong>, rangkuman Sesi 2,{" "}
                <strong>{packCount} paket latihan (per 25 soal)</strong>, hingga{" "}
                <strong>Trial Irodori &amp; Simulasi Ujian</strong>.
              </p>
            </div>

            {/* Compact KPI Summary Strip */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2">
              {[
                { val: `${doneLessons.length}/${IRODORI_A2_LESSONS.length}`, label: "Bab Irodori" },
                { val: "804", label: "Kanji & Kata" },
                { val: `${packCount} Paket`, label: `${questionCount} Soal Latihan` },
                { val: "2", label: "Mode Simulasi" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] px-3.5 py-2 text-center"
                >
                  <div className="text-sm font-black text-[#08665B]">{stat.val}</div>
                  <div className="text-[10px] font-semibold text-[#192741]/60">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Clean 3-Group Navigation Bar */}
        <div className="border-t border-[#E6DFD8] bg-[#FAF9F5] px-3.5 py-3.5 sm:px-7 sm:py-4">
          <div className="grid gap-3 lg:grid-cols-[1.55fr_0.75fr_1fr]">
            {/* Group A: Materi Belajar */}
            <div className="rounded-2xl border border-[#E6DFD8] bg-white p-2.5">
              <p className="mb-1.5 px-1.5 text-[10px] font-bold tracking-wider text-[#192741]/50 uppercase">
                1. Materi &amp; Kurikulum
              </p>
              <div className="flex flex-wrap gap-1">
                {(
                  [
                    { id: "diagnostic", label: "Tes Diagnostik", icon: ClipboardList },
                    { id: "irodori", label: "Irodori A2", icon: BookOpen },
                    { id: "challenge", label: "Nihongo Challenge", icon: Layers },
                    { id: "diklat", label: "Diklat & Ekspresi", icon: BookOpen },
                    { id: "marugoto", label: "494 Marugoto", icon: Sparkles },
                    { id: "materi", label: "Strategi & Sesi 2", icon: Compass },
                  ] as const
                ).map((item) => {
                  const Icon = item.icon;
                  const active = mode === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setMode(item.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                        active
                          ? "bg-[#08665B] text-white shadow-xs"
                          : "text-[#192741]/75 hover:bg-[#FAF9F5] hover:text-[#141413]"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" /> {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Group B: Latihan Per 25 Soal */}
            <div className="rounded-2xl border border-[#E6DFD8] bg-white p-2.5">
              <p className="mb-1.5 px-1.5 text-[10px] font-bold tracking-wider text-[#192741]/50 uppercase">
                2. Bank Latihan
              </p>
              <button type="button" onClick={() => {setAdaptiveSection(undefined); setFocusId(""); setMode("adaptive");}}
                className="mb-2 w-full rounded-xl bg-[#08665B] px-3 py-2 text-xs font-bold text-white">
                Latihan Adaptif · 10 soal
              </button>
              <button
                type="button"
                onClick={() => setMode("latihan")}
                className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                  mode === "latihan"
                    ? "bg-[#08665B] text-white shadow-xs"
                    : "bg-[#FAF9F5] text-[#141413] hover:bg-[#08665B]/10 hover:text-[#08665B]"
                }`}
              >
                <ClipboardList className="h-3.5 w-3.5" />
                {packCount} Paket ({questionCount} Soal)
              </button>
            </div>

            {/* Group C: Ujian & Simulasi */}
            <div className="rounded-2xl border border-[#CC785C]/30 bg-white p-2.5">
              <p className="mb-1.5 px-1.5 text-[10px] font-bold tracking-wider text-[#A9583E] uppercase">
                3. Simulasi Ujian
              </p>
              <div className="flex flex-wrap gap-1">
                <button
                  type="button"
                  onClick={() => setMode("trial_irodori")}
                  className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                    mode === "trial_irodori"
                      ? "bg-[#08665B] text-white shadow-xs"
                      : "bg-[#08665B]/10 text-[#08665B] hover:bg-[#08665B]/18"
                  }`}
                >
                  <Award className="h-3.5 w-3.5" /> Trial Irodori (60)
                </button>
                <button
                  type="button"
                  onClick={() => setMode("cbt")}
                  className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                    mode === "cbt"
                      ? "bg-[#CC785C] text-white shadow-xs"
                      : "bg-[#CC785C]/12 text-[#A9583E] hover:bg-[#CC785C]/20"
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" /> Simulasi Ujian
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {mode === "adaptive" && (isLoaded ?
        <JftAdaptive key={account + (adaptiveSection ?? "all") + focusId} focusId={focusId} account={account} section={adaptiveSection}
          diagnostic={() => setMode("diagnostic")} /> : <p>Memuat profil…</p>)}
      {needsBank && !bank && (failed
        ? <button className="p-4 underline" onClick={()=>setFailed(false)}>Materi gagal dimuat. Coba lagi</button>
        : <LoadingPanel />)}
      {mode === "diagnostic" && bank && (
        <JftDiagnostic doneLessons={doneLessons} adaptive={id => {
          setFocusId("");
          setAdaptiveSection(id);
          setMode("adaptive");
        }} study={(lesson, questionId) => {
          setLessonQuestion(questionId);
          setIrodoriQuery("");
          setIrodoriBook(lesson.book);
          setSelectedLessonId(lesson.id);
          setRecommendedId(lesson.id);
          setMode("irodori");
        }} practice={(id, excluded) => {
          const packs = allPracticePacks.filter(p => p.section === id);
          const pack = packs.find(p => p.questions.every(q => !excluded.includes(q.id))) ?? packs[0];
          setPracticeSectionFilter(id);
          setSelectedPackId(pack.id);
          setMode("latihan");
        }} />
      )}

      {/* MODE 1D: SIMULASI CBT JFT-BASIC (50 ATAU 60 SOAL · 60 MENIT · SKOR 250) */}
      {mode === "cbt" && <JftCbtSimulator />}

      {/* MODE 1E: TRIAL EXAM IRODORI TERPISAH (60 SOAL · 4 BAGIAN · AUDIO TTS) */}
      {mode === "diklat" && <JftDiklatPanel />}
      {mode === "trial_irodori" && <JftIrodoriTrialPanel />}

      {/* MODE 1B: NIHONGO CHALLENGE KANJI N5-N4 (31 BAB · 310 KANJI) */}
      {mode === "challenge" && <NihongoChallengePanel />}

      {/* MODE 1C: MARUGOTO KANJI WORD LIST (494 KATA · A1–B1) */}
      {mode === "marugoto" && <MarugotoKanjiPanel />}

      {/* MODE 1: KURIKULUM IRODORI A2 (36 BAB LENGKAP) */}
      {mode === "irodori" && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#192741]/10 bg-white p-3.5 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setIrodoriBook("A2-1")}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  irodoriBook === "A2-1"
                    ? "bg-[#08665B] text-white"
                    : "bg-[#FAF8F3] text-[#192741]/75 hover:text-[#192741]"
                }`}
              >
                Irodori Elementary 1 / A2-1 (Bab 1–18)
              </button>
              <button
                type="button"
                onClick={() => setIrodoriBook("A2-2")}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  irodoriBook === "A2-2"
                    ? "bg-[#08665B] text-white"
                    : "bg-[#FAF8F3] text-[#192741]/75 hover:text-[#192741]"
                }`}
              >
                Irodori Elementary 2 / A2-2 (Bab 1–18)
              </button>
              <span className="rounded-full bg-[#08665B]/10 px-3 py-1 text-xs font-bold text-[#08665B]">
                Selesai: {doneLessons.length} / {IRODORI_A2_LESSONS.length} Bab
              </span>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#192741]/45" />
              <input
                type="text"
                value={irodoriQuery}
                onChange={(e) => setIrodoriQuery(e.target.value)}
                placeholder="Cari topik, bab, atau pola..."
                className="w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] py-2 pr-3 pl-9 text-xs text-[#192741] outline-none focus:border-[#08665B]"
              />
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
            {/* Left Lesson List */}
            <div className="flex max-h-[76vh] flex-col gap-2 overflow-y-auto pr-1">
              {filteredIrodori.map((lesson) => {
                const isSelected = lesson.id === activeLesson.id;
                const isDone = doneLessons.includes(lesson.id);
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => setSelectedLessonId(lesson.id)}
                    className={`rounded-2xl border p-3.5 text-left transition ${
                      isSelected
                        ? "border-[#08665B] bg-[#08665B] text-white shadow-xs"
                        : "border-[#192741]/12 bg-white text-[#192741] hover:border-[#08665B]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[10px] font-bold">
                      <span
                        className={`rounded-full px-2 py-0.5 ${
                          isSelected
                            ? "bg-white/20 text-white"
                            : "bg-[#FAF8F3] text-[#08665B]"
                        }`}
                      >
                        {lesson.book} · Bab {lesson.lessonNumber}
                      </span>
                      <span className={isSelected ? "text-white/85" : "text-[#192741]/55"}>
                        {isDone ? "✓ Selesai" : lesson.topicId}
                      </span>
                    </div>
                    <div className="mt-1.5 text-sm font-bold">{lesson.titleJa}</div>
                    <div
                      className={`mt-0.5 text-xs ${
                        isSelected ? "text-white/85" : "text-[#192741]/65"
                      }`}
                    >
                      {lesson.titleId}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Lesson Detail */}
            <div id="irodori-detail" tabIndex={-1} className="scroll-mt-24 rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm">
              {recommendedId === activeLesson.id && (
                <button onClick={() => setMode("diagnostic")} className="mb-4 text-sm font-bold text-[#08665B]">
                  ← Kembali ke hasil diagnostik
                </button>
              )}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#08665B]/12 px-3 py-1 text-xs font-bold text-[#08665B]">
                    Irodori {activeLesson.book} · Bab {activeLesson.lessonNumber}
                  </span>
                  <span className="rounded-full bg-[#FAF8F3] px-3 py-1 text-xs font-semibold text-[#192741]/70">
                    Topik: {activeLesson.topicId}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleLessonDone(activeLesson.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    doneLessons.includes(activeLesson.id)
                      ? "bg-[#08665B] text-white"
                      : "border border-[#08665B] text-[#08665B] hover:bg-[#08665B]/10"
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {doneLessons.includes(activeLesson.id)
                    ? "Bab Selesai (+10 XP)"
                    : "Tandai Bab Selesai"}
                </button>
              </div>

              <div className="mt-4 flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold text-[#192741]">{activeLesson.titleJa}</h2>
                  <p className="mt-1 text-sm font-semibold text-[#08665B]">
                    {activeLesson.titleId}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => speakJapanese(activeLesson.titleJa)}
                  className="shrink-0 rounded-xl border border-[#192741]/12 bg-[#FAF8F3] p-2.5 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                  title="Dengar judul bab"
                >
                  <Volume2 className="h-5 w-5" />
                </button>
              </div>

              {/* Can-Do Target */}
              <div className="mt-4 rounded-2xl bg-[#08665B]/5 p-4">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#08665B]">
                  <GraduationCap className="h-4 w-4" /> Target Can-Do (Kompetensi Nyata)
                </div>
                <p className="mt-1 text-sm text-[#192741]/90">{activeLesson.canDo}</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {activeLesson.grammarFocus.map((gf) => (
                    <span
                      key={gf}
                      className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-[#192741] shadow-2xs"
                    >
                      {gf}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Phrases with Audio */}
              <div className="mt-5">
                <div className="text-xs font-bold uppercase tracking-wide text-[#192741]/60">
                  Ungkapan Kunci &amp; Audio Pelafalan
                </div>
                <div className="mt-2.5 space-y-2.5">
                  {activeLesson.keyPhrases.map((p, idx) => (
                    <div
                      key={idx}
                      className="flex items-start justify-between gap-3 rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-4"
                    >
                      <div>
                        <div className="text-base font-bold text-[#192741]">{p.ja}</div>
                        <div className="mt-0.5 text-xs text-[#192741]/60">{p.reading}</div>
                        <div className="mt-1 text-xs font-semibold text-[#08665B]">{p.id}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakJapanese(p.ja)}
                        className="shrink-0 rounded-xl bg-white p-2 text-[#08665B] shadow-2xs hover:bg-[#08665B] hover:text-white"
                        title="Putar audio"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {activeLesson.id === recommendedId && related && (
                <button className="mt-5 rounded-xl bg-[#08665B] px-4 py-3 text-sm font-bold text-white"
                  onClick={() => {
                    setAdaptiveSection(related.section);
                    setFocusId(lessonQuestion);
                    setMode("adaptive");
                  }}>
                  Mulai latihan adaptif · {related.label}
                </button>
              )}

              {/* JFT-Basic Exam Tip */}
              <div className="mt-5 rounded-2xl border border-[#E77960]/30 bg-[#E77960]/8 p-4">
                <div className="text-xs font-bold text-[#b8462c]">
                  Tips Ujian JFT-Basic untuk Bab Ini
                </div>
                <p className="mt-1 text-sm leading-relaxed text-[#192741]/90">
                  {activeLesson.jftTip}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4 Official Section Selector for Mode 2 (4 Bagian JFT) */}
      {mode === "materi" && bank && (
        <div className="grid gap-2 sm:grid-cols-4">
          {JFT_SECTION_GUIDES.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setSection(g.id)}
              className={`rounded-2xl border p-3 text-left transition ${
                section === g.id
                  ? "border-[#08665B] bg-[#08665B] text-white shadow-xs"
                  : "border-[#192741]/12 bg-white text-[#192741] hover:border-[#08665B]/40"
              }`}
            >
              <div className="text-xs font-bold">{g.title}</div>
              <div
                className={`mt-0.5 text-[11px] ${
                  section === g.id ? "text-white/80" : "text-[#192741]/60"
                }`}
              >
                {g.jpTitle}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* MODE 2: STRATEGI 4 BAGIAN JFT */}
      {mode === "materi" && bank && (
        <div className="space-y-5">
        <div className="rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wide text-[#08665B]">
            {activeGuide.jpTitle}
          </div>
          <h2 className="mt-1 text-xl font-bold text-[#192741]">{activeGuide.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#192741]/85">{activeGuide.summary}</p>

          <div className="mt-4 rounded-2xl border border-[#E77960]/30 bg-[#E77960]/8 p-4">
            <div className="text-xs font-bold text-[#b8462c]">Strategi Lulus JFT-Basic</div>
            <p className="mt-1 text-sm leading-relaxed text-[#192741]/90">
              {activeGuide.strategyTip}
            </p>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {activeGuide.expressions.map((ex) => (
              <div
                key={ex.ja}
                className="rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-base font-bold text-[#192741]">{ex.ja}</div>
                    <div className="text-xs text-[#192741]/60">{ex.reading}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakJapanese(ex.ja)}
                    className="rounded-xl bg-white p-2 text-[#08665B] shadow-2xs hover:bg-[#08665B] hover:text-white"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-2 text-sm font-bold text-[#08665B]">{ex.id}</div>
                <p className="mt-1 text-xs leading-relaxed text-[#192741]/70">{ex.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={() => {
                setPracticeSectionFilter(section);
                const firstSecPack = allPracticePacks.find((p) => p.section === section);
                if (firstSecPack) setSelectedPackId(firstSecPack.id);
                setMode("latihan");
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-[#08665B] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#065249]"
            >
              <BookOpenCheck className="h-4 w-4" /> Latih Paket Soal Bagian Ini →
            </button>
          </div>
        </div>

        {/* Rangkuman Lengkap Sesi 2: Tips, 16 Grammar Inti & 12 Expression */}
        <JftSession2SummaryPanel />

        {/* Mini-Scene Situasi Animasi JFT-Basic (Qwen-SVG) */}
        <QwenSvgSceneGallery category="jft" />
        </div>
      )}

      {/* MODE 3: LATIHAN PER 25 SOAL (56 PAKET · 1.400 SOAL) */}
      {mode === "latihan" && bank && (
        <div className="space-y-5">
          {/* Category Filter & Ordered 25-Question Pack Grid */}
          <div className="rounded-3xl border border-[#192741]/12 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-[#141413]">
                  Kumpulan Latihan JFT-Basic — {packCount} Paket Berurutan (Per 25 Soal)
                </h2>
                <p className="text-xs text-[#192741]/70">
                  Total <strong>{questionCount} soal</strong> dibagi rapi per{" "}
                  <strong>25 soal</strong> sesuai bagian resmi agar fokus dan tidak membingungkan.
                </p>
              </div>
              <span className="rounded-full bg-[#08665B]/10 px-3 py-1 text-xs font-bold text-[#08665B]">
                Aktif: {activePracticePack.title} ({activePracticePack.questions.length} Soal)
              </span>
            </div>

            {/* Filter Kategori */}
            <div className="mt-3 flex flex-wrap gap-1.5 text-xs">
              {(
                [
                  { id: "all", label: `Semua (${packCount} Paket · ${questionCount})` },
                  {
                    id: "moji_goi",
                    label: `1. Huruf dan Kosakata (${allPracticePacks.filter((p) => p.section === "moji_goi").length} Paket)`,
                  },
                  {
                    id: "kaiwa",
                    label: `2. Percakapan (${allPracticePacks.filter((p) => p.section === "kaiwa").length} Paket)`,
                  },
                  {
                    id: "choukai",
                    label: `3. Menyimak Audio (${allPracticePacks.filter((p) => p.section === "choukai").length} Paket)`,
                  },
                  {
                    id: "dokkai",
                    label: `4. Membaca (${allPracticePacks.filter((p) => p.section === "dokkai").length} Paket)`,
                  },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setPracticeSectionFilter(f.id);
                    const first =
                      f.id === "all"
                        ? allPracticePacks[0]
                        : allPracticePacks.find((p) => p.section === f.id);
                    if (first) setSelectedPackId(first.id);
                  }}
                  className={`rounded-xl px-3 py-1.5 font-bold transition ${
                    practiceSectionFilter === f.id
                      ? "bg-[#08665B] text-white"
                      : "bg-[#FAF8F3] text-[#192741]/75 hover:text-[#141413]"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Grid Pilihan Paket Berurutan (Paket 01 – Paket 17) */}
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {filteredPracticePacks.map((pack) => {
                const isSelected = pack.id === activePracticePack.id;
                const checkedCount = pack.questions.filter((q) => revealed[q.id]).length;
                const rightCount = pack.questions.filter(
                  (q) => revealed[q.id] && answers[q.id] === q.correctAnswer
                ).length;

                return (
                  <button
                    key={pack.id}
                    type="button"
                    onClick={() => setSelectedPackId(pack.id)}
                    className={`rounded-2xl border p-3 text-left transition ${
                      isSelected
                        ? "border-[#08665B] bg-[#08665B] text-white shadow-xs"
                        : "border-[#E6DFD8] bg-[#FAF9F5] text-[#141413] hover:border-[#08665B]/50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 text-xs font-bold">
                      <span>{pack.title}</span>
                    </div>
                    <div
                      className={`mt-1 flex items-center justify-between text-[11px] ${
                        isSelected ? "text-white/85" : "text-[#192741]/65"
                      }`}
                    >
                      <span>
                        {pack.questions.length} soal · No. {pack.globalStart}–{pack.globalEnd}
                      </span>
                      {checkedCount > 0 && (
                        <span className="font-bold">
                          {rightCount}/{checkedCount} ✓
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Pack Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#08665B]/25 bg-[#FAF9F5] px-5 py-3.5 text-xs">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-bold text-[#141413]">{activePracticePack.title}</p>
                {jftDataSource && (
                  <span className="rounded-full bg-[#08665B]/12 px-2 py-0.5 text-[10px] font-bold text-[#08665B]">
                    {jftDataSource === "postgres" ? "Materi online" : "Salinan materi online"}
                  </span>
                )}
              </div>
              <p className="text-[#192741]/70">
                Bagian: <strong>{activePracticePack.sectionLabel}</strong> · Soal No.{" "}
                {activePracticePack.globalStart}–{activePracticePack.globalEnd} (
                {(packQuestionsCache[activePracticePack.id] ?? activePracticePack.questions).length} soal)
              </p>
            </div>
            <div className="font-bold text-[#08665B]">
              Diperiksa:{" "}
              {(packQuestionsCache[activePracticePack.id] ?? activePracticePack.questions).filter((q) => revealed[q.id]).length} /{" "}
              {(packQuestionsCache[activePracticePack.id] ?? activePracticePack.questions).length} · Benar:{" "}
              {
                (packQuestionsCache[activePracticePack.id] ?? activePracticePack.questions).filter(
                  (q) => revealed[q.id] && answers[q.id] === q.correctAnswer
                ).length
              }
            </div>
          </div>

          {(packQuestionsCache[activePracticePack.id] ?? activePracticePack.questions).map((q, idx) => {
            const picked = answers[q.id];
            const isRevealed = Boolean(revealed[q.id]);
            const isCorrect = isRevealed && picked === q.correctAnswer;

            return (
              <div
                key={q.id}
                className="rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="rounded-full bg-[#08665B]/10 px-3 py-1 font-bold text-[#08665B]">
                    第{activePracticePack.packNumber}セット · 問題 {idx + 1}/
                    {activePracticePack.questions.length} (#{activePracticePack.globalStart + idx})
                    {isRevealed && " · " + q.situation}
                  </span>
                  <span className="text-[#192741]/55">{JFT_SECTION_GUIDES.find(g => g.id === q.section)?.jpTitle}</span>
                </div>

                {q.visualEmoji && (
                  <div className="mt-4 flex items-center gap-4 rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white text-3xl shadow-xs">
                      {q.visualEmoji}
                    </div>
                    <div className="text-xs leading-relaxed text-[#192741]/80">
                      <p className="font-bold text-[#08665B]">イラスト</p>
                      <p className="mt-0.5">{isRevealed ? q.visualCaptionId : q.visualCaptionJa}</p>
                    </div>
                  </div>
                )}

                {q.showCouponTable && (
                  <div className="mt-4 rounded-2xl border border-[#192741]/15 bg-[#FAF8F3] p-3">
                    <p className="mb-2 text-xs font-bold text-[#192741]">
                      スーパーの割引クーポン (①–⑮)
                    </p>
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-5">
                      {JFT_COUPON_TABLE_ITEMS.map((c) => (
                        <div
                          key={c.num}
                          className="rounded-xl border border-[#192741]/10 bg-white p-2 text-[11px]"
                        >
                          <div className="flex items-center justify-between font-bold text-[#08665B]">
                            <span>{c.num}</span>
                            <span className="text-[10px] text-[#192741]/60">{c.period}</span>
                          </div>
                          <p className="mt-0.5 font-bold text-[#192741]">{c.item}</p>
                          <p className="text-[10px] text-[#b8462c] font-semibold">{c.discount}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {q.audioScriptJa && (
                  <div className="mt-4 rounded-2xl border border-[#08665B]/20 bg-[#08665B]/5 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => speakJapanese(q.audioScriptJa!)}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white hover:bg-[#065249]"
                      >
                        <Volume2 className="h-4 w-4" /> 音声を聞く
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setShowScripts((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#192741]/70 hover:text-[#08665B]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        {showScripts[q.id] ? "スクリプトを隠す" : "スクリプトを見る"}
                      </button>
                    </div>
                    {showScripts[q.id] && (
                      <p className="mt-3 rounded-xl bg-white p-3 text-sm leading-relaxed text-[#192741]">
                        {q.audioScriptJa}
                      </p>
                    )}
                  </div>
                )}

                {q.contextJa && (
                  <div className="mt-4 rounded-2xl bg-[#FAF8F3] p-4">
                    <div className="whitespace-pre-line text-base font-bold leading-relaxed text-[#192741]">
                      {q.contextJa}
                    </div>
                    {q.contextReading && (isRevealed || !q.contextReading.includes(q.correctAnswer)) && (
                      <div className="mt-1 text-xs text-[#192741]/60">{q.contextReading}</div>
                    )}
                  </div>
                )}

                <p className="mt-4 text-sm font-semibold text-[#08665B]">{q.promptJa}</p>

                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt) => {
                    const isSelected = picked === opt;
                    let cls =
                      "border-[#192741]/12 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/50";
                    if (isRevealed && opt === q.correctAnswer) {
                      cls = "border-[#08665B] bg-[#08665B]/12 text-[#08665B]";
                    } else if (isRevealed && isSelected && opt !== q.correctAnswer) {
                      cls = "border-[#E77960] bg-[#E77960]/12 text-[#b8462c]";
                    } else if (isSelected) {
                      cls = "border-[#08665B] bg-[#08665B] text-white";
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={isRevealed}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                        className={`rounded-xl border-2 px-4 py-3 text-left text-sm font-bold transition ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {!isRevealed ? (
                  <button
                    type="button"
                    disabled={!picked}
                    onClick={() => handleCheckQuestion(q.id, q.correctAnswer)}
                    className="mt-4 rounded-xl bg-[#08665B] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#065249] disabled:opacity-40"
                  >
                    答えと解説を見る
                  </button>
                ) : (
                  <div
                    className={`mt-4 rounded-2xl border p-4 text-xs leading-relaxed ${
                      isCorrect
                        ? "border-[#08665B]/30 bg-[#08665B]/8"
                        : "border-[#E77960]/35 bg-[#E77960]/10"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-sm font-bold">
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-[#08665B]" />
                          <span className="text-[#08665B]">Benar! (+15 XP)</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4 text-[#c9563c]" />
                          <span className="text-[#c9563c]">
                            Belum tepat · Kunci: {q.correctAnswer}
                          </span>
                        </>
                      )}
                    </div>
                    <p className="mt-2">{q.promptId}</p>
                    <p className="mt-2 text-[#192741]">{q.explanationId}</p>
                    <p className="mt-1.5 text-[#192741]/70">
                      <strong>Catatan:</strong> {q.distractorNote}
                    </p>
                    <JftTutor question={q} picked={picked} />
                  </div>
                )}
              </div>
            );
          })}

          {/* Prev / Next Pack Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              disabled={!prevPracticePack}
              onClick={() => {
                if (!prevPracticePack) return;
                setPracticeSectionFilter("all");
                setSelectedPackId(prevPracticePack.id);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="rounded-xl border border-[#E6DFD8] bg-white px-5 py-2.5 text-xs font-bold text-[#141413] hover:border-[#08665B] disabled:opacity-40"
            >
              ← {prevPracticePack ? prevPracticePack.title : "Paket Pertama"}
            </button>
            <button
              type="button"
              disabled={!nextPracticePack}
              onClick={() => {
                if (!nextPracticePack) return;
                setPracticeSectionFilter("all");
                setSelectedPackId(nextPracticePack.id);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="rounded-xl bg-[#08665B] px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#065249] disabled:opacity-40"
            >
              {nextPracticePack ? `Lanjut: ${nextPracticePack.title} →` : "Semua Paket Selesai ✓"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
