"use client";

import React, { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { FocusWorkspaceModal } from "./FocusWorkspaceModal";
import { SamuraiSenseiCompanion } from "./SamuraiSenseiCompanion";

const DASHBOARD_WORKSPACES = {
  belajar: {
    title: "Belajar JLPT N5–N1",
    badge: "Mode Fokus · Unit Kurikulum",
    href: "/belajar",
    Component: dynamic(() => import("@/app/belajar/page"), { ssr: false }),
  },
  kanji: {
    title: "Latihan Menulis Kanji (Canvas)",
    badge: "Mode Fokus · Kakijun & Kanvas",
    href: "/kanji",
    Component: dynamic(() => import("@/app/kanji/page"), { ssr: false }),
  },
  simulasi: {
    title: "Simulasi Bank Soal Resmi JLPT",
    badge: "Mode Fokus · Tryout Resmi",
    href: "/simulasi",
    Component: dynamic(() => import("@/app/simulasi/page"), { ssr: false }),
  },
  bunpou: {
    title: "Tata Bahasa JLPT N5–N1",
    badge: "Mode Fokus · Bank Bunpou",
    href: "/bunpou",
    Component: dynamic(() => import("@/app/bunpou/page"), { ssr: false }),
  },
  "scan-kanji": {
    title: "Pindai Kanji & Foto Teks",
    badge: "Mode Fokus · OCR & AI Sensei",
    href: "/scan-kanji",
    Component: dynamic(() => import("@/app/scan-kanji/page"), { ssr: false }),
  },
  sensei: {
    title: "Tanya AI Sensei (Tutor 1-on-1)",
    badge: "Mode Fokus · AI Sensei",
    href: "/sensei",
    Component: dynamic(() => import("@/app/sensei/page"), { ssr: false }),
  },
} as const;

type DashboardFocusKey = keyof typeof DASHBOARD_WORKSPACES;
import { BUNPOU_TOTAL } from "@/data/jlptCounts";
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Camera,
  CheckCircle2,
  Clock,
  FileCheck2,
  Flame,
  Layers,
  PenTool,
  Sparkles,
  Trophy,
} from "lucide-react";
import { BELAJAR_UNITS } from "@/data/belajarCurriculum";
import { useUser } from "@clerk/nextjs";
import { useLearning } from "./LearningProvider";
import { StudyBoard } from "./StudyBoard";
import { isCardDue } from "@/lib/fsrs";
import { loadMistakes } from "@/lib/mistakeNotebook";

import type { FsrsCardState } from "@/types/learning";

interface KanjiHistoryEntry {
  character: string;
  jlpt_level: number;
  mode: string;
  accuracy: number;
  passed: boolean;
  at: string;
}

interface SimulasiHistoryEntry {
  level: 5 | 4 | 3 | 2 | 1;
  correct: number;
  total: number;
  pct: number;
  passed: boolean;
  at: string;
}

interface LastUnitEntry {
  unitId?: string;
  correct: number;
  total: number;
  xp: number;
  at?: string;
}

function getTimeGreeting(): { ja: string; id: string } {
  const hour = new Date().getHours();
  if (hour >= 4 && hour < 11) return { ja: "おはようございます", id: "Selamat pagi" };
  if (hour >= 11 && hour < 17) return { ja: "こんにちは", id: "Selamat siang" };
  return { ja: "こんばんは", id: "Selamat malam" };
}

function isSameLocalDay(iso?: string): boolean {
  if (!iso) return false;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return false;
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
}

export function HomeDashboardClient() {
  const [greeting, setGreeting] = useState({ ja: "こんにちは", id: "Selamat datang" });
  const [completedUnits, setCompletedUnits] = useState<string[]>([]);
  const [lastUnit, setLastUnit] = useState<LastUnitEntry | null>(null);
  const [fsrsCards, setFsrsCards] = useState<FsrsCardState[]>([]);
  const [kanjiHistory, setKanjiHistory] = useState<KanjiHistoryEntry[]>([]);
  const [simHistory, setSimHistory] = useState<SimulasiHistoryEntry[]>([]);
  const [mistakeCount, setMistakeCount] = useState(0);
  const [focusKey, setFocusKey] = useState<DashboardFocusKey | null>(null);
  const learning=useLearning();
  const {user}=useUser();
  const [xpTotal,setXp]=useState(0);

  useEffect(() => {
    setGreeting(getTimeGreeting());

    try {
      const cuRaw = learning.getItem("ai_sensei_belajar_completed_units_v1");
      if (cuRaw) {
        const parsed = JSON.parse(cuRaw);
        if (Array.isArray(parsed)) setCompletedUnits(parsed.filter((s) => typeof s === "string"));
      }
      const luRaw = learning.getItem("ai_sensei_u04_last");
      if (luRaw) setLastUnit(JSON.parse(luRaw) as LastUnitEntry);

      const fsrsRaw = learning.getItem("ai_sensei_fsrs_vocab_v1");
      if (fsrsRaw) {
        const map = JSON.parse(fsrsRaw) as Record<string, FsrsCardState>;
        setFsrsCards(Object.values(map));
      }

      const khRaw = learning.getItem("ai_sensei_kanji_history");
      if (khRaw) {
        const arr = JSON.parse(khRaw);
        if (Array.isArray(arr)) setKanjiHistory(arr as KanjiHistoryEntry[]);
      }

      const shRaw = learning.getItem("ai_sensei_simulasi_history_v1");
      if (shRaw) {
        const arr = JSON.parse(shRaw);
        if (Array.isArray(arr)) setSimHistory(arr as SimulasiHistoryEntry[]);
      }
      setMistakeCount(loadMistakes(learning).length);
    } catch {
      // ignore storage errors
    }

    setXp(Number(learning.getItem("ai_sensei_xp_v2") ?? 0));
  }, [learning]);

  // Next recommended unit in /belajar
  const nextUnit = useMemo(() => {
    const firstPending = BELAJAR_UNITS.find((u) => !completedUnits.includes(u.id));
    return firstPending ?? BELAJAR_UNITS[0];
  }, [completedUnits]);

  const unitPct = Math.round((completedUnits.length / BELAJAR_UNITS.length) * 100);

  const localDueCards = useMemo(
    () => fsrsCards.filter((c) => isCardDue(c)),
    [fsrsCards]
  );
  const dueCount = localDueCards.length;
  const reviewedVocabCount = fsrsCards.filter((c) => c.reps > 0).length;

  const localPassedKanji = useMemo(
    () => new Set(kanjiHistory.filter((k) => k.passed).map((k) => k.character)).size,
    [kanjiHistory]
  );
  const passedKanjiCount = localPassedKanji;

  const latestSim = simHistory[0] ?? null;

  const doneBelajarToday = isSameLocalDay(lastUnit?.at);
  const doneKanjiToday = kanjiHistory.some((k) => isSameLocalDay(k.at));
  const doneSimToday = simHistory.some((s) => isSameLocalDay(s.at));

  const displayName = user?.firstName;
  const targetLevel = `JLPT N${nextUnit.jlptLevel}`;

  return (
    <div className="space-y-6">
      {/* Dynamic Greeting Hero */}
      <section className="rounded-3xl bg-gradient-to-br from-[#08665B] via-[#0e5a63] to-[#192741] p-6 text-white shadow-sm sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
                <Flame className="h-3.5 w-3.5 text-[#F6C48B]" />
                Sesi Harian Personal ·{" "}
                {targetLevel}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F6C48B]/20 px-2.5 py-1 text-xs font-bold text-[#F6C48B]">
                <Trophy className="h-3.5 w-3.5" /> {xpTotal} XP
              </span>
            </div>

            <p className="mt-3 text-xs font-semibold text-white/75">{greeting.ja}</p>
            <h1 className="mt-0.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
              {greeting.id}
              {displayName ? `, ${displayName}` : ""}! Siap lanjutkan belajar hari ini?
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-white/85">
              Rekomendasi berikutnya untukmu:{" "}
              <strong className="text-[#F6C48B]">
                {nextUnit.code} — {nextUnit.titleId}
              </strong>
              . Semua progres unit, kartu kosakata, latihan menulis kanji, dan hasil latihan soal tersimpan
              otomatis.
            </p>
          </div>

          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-72">
            <SamuraiSenseiCompanion variant="dashboard" />
            <div className="w-full rounded-2xl bg-white/12 p-4 backdrop-blur-xs">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>Progres Kurikulum N5–N1</span>
              <span>{unitPct}%</span>
            </div>
            <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-[#F6C48B] transition-all"
                style={{ width: `${unitPct}%` }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between text-[11px] text-white/80">
              <span>
                {completedUnits.length} / {BELAJAR_UNITS.length} Unit selesai
              </span>
              <Link href="/progres" className="font-bold text-[#F6C48B] hover:underline">
                Detail →
              </Link>
            </div>
          </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2.5">
          <Link
            href={`/belajar?level=${nextUnit.jlptLevel}`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#F6C48B] px-5 py-3 text-sm font-extrabold text-[#192741] shadow-xs transition hover:bg-[#f2b874]"
          >
            Lanjut: {nextUnit.code} <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href={`/belajar?level=${nextUnit.jlptLevel}&mode=5min`}
            className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-3 text-sm font-bold text-white transition hover:bg-white/25"
          >
            <Clock className="h-4 w-4 text-[#F6C48B]" /> Sesi Cepat 5 Menit
          </Link>
          <Link
            href="/simulasi"
            className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-4 py-3 text-sm font-bold text-white transition hover:bg-white/12"
          >
            <FileCheck2 className="h-4 w-4 text-[#F6C48B]" /> Bank Soal JLPT (289)
          </Link>
          {mistakeCount > 0 && (
            <Link
              href="/simulasi?tab=mistakes"
              className="inline-flex items-center gap-2 rounded-xl bg-[#E77960] px-4 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-[#d6664c]"
            >
              Ulangi {mistakeCount} Soal Salah <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </section>

      <StudyBoard compact />
      {/* 4 Real-Time Progress Stat Cards */}
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Link
          href={`/belajar?level=${nextUnit.jlptLevel}`}
          className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs transition hover:border-[#08665B]/50"
        >
          <div className="flex items-center justify-between text-xs font-bold text-[#192741]/60">
            <span>Unit Selesai</span>
            <BookOpen className="h-4 w-4 text-[#08665B]" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-[#192741]">
            {completedUnits.length}
            <span className="text-sm font-semibold text-[#192741]/45">
              /{BELAJAR_UNITS.length}
            </span>
          </div>
          <div className="mt-1 text-[11px] font-semibold text-[#08665B]">
            Kurikulum N5–N1
          </div>
        </Link>

        <Link
          href="/kotoba"
          className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs transition hover:border-[#08665B]/50"
        >
          <div className="flex items-center justify-between text-xs font-bold text-[#192741]/60">
            <span>Kartu untuk Diulang</span>
            <Layers className="h-4 w-4 text-[#E77960]" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-[#192741]">{dueCount}</div>
          <div className="mt-1 text-[11px] font-semibold text-[#192741]/60">
            {reviewedVocabCount > 0
              ? `${reviewedVocabCount} kata pernah diulas`
              : "Mulai ulas Kosakata"}
          </div>
        </Link>

        <Link
          href="/kanji"
          className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs transition hover:border-[#08665B]/50"
        >
          <div className="flex items-center justify-between text-xs font-bold text-[#192741]/60">
            <span>Kanji Dikuasai</span>
            <PenTool className="h-4 w-4 text-[#08665B]" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-[#192741]">{passedKanjiCount}</div>
          <div className="mt-1 text-[11px] font-semibold text-[#192741]/60">
            {kanjiHistory.length > 0
              ? `Terakhir: ${kanjiHistory[0].character} (${kanjiHistory[0].accuracy}%)`
              : "Latih Tulisan Kanji"}
          </div>
        </Link>

        <Link
          href="/simulasi"
          className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-xs transition hover:border-[#08665B]/50"
        >
          <div className="flex items-center justify-between text-xs font-bold text-[#192741]/60">
            <span>Simulasi Terakhir</span>
            <FileCheck2 className="h-4 w-4 text-[#08665B]" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-[#192741]">
            {latestSim ? `${latestSim.pct}%` : "—"}
          </div>
          <div className="mt-1 text-[11px] font-semibold text-[#192741]/60">
            {latestSim
              ? `JLPT N${latestSim.level} · ${latestSim.correct}/${latestSim.total}`
              : "Belum ada riwayat"}
          </div>
        </Link>
      </section>

      {/* Today's Live Checklist */}
      <section className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-extrabold text-[#192741]">Target Latihan Hari Ini</h2>
            <p className="text-xs text-[#192741]/65">
              Centang otomatis terisi begitu kamu menyelesaikan latihan hari ini.
            </p>
          </div>
          <Link
            href="/tes-awal"
            className="rounded-xl border border-[#08665B]/30 px-3 py-1.5 text-xs font-bold text-[#08665B] hover:bg-[#08665B]/8"
          >
            Tes Penempatan Level
          </Link>
        </div>

        <div className="mt-3.5 grid gap-2.5 sm:grid-cols-3">
          {[
            {
              key: "belajar" as const,
              done: doneBelajarToday,
              title: `Selesaikan 1 Unit (${nextUnit.code})`,
              sub: "Latihan tata bahasa, rumus & dialog audio",
              cta: "Buka Unit",
            },
            {
              key: "kanji" as const,
              done: doneKanjiToday,
              title: "Latihan Menulis Kanji",
              sub:
                kanjiHistory.length > 0
                  ? `${kanjiHistory.length} percobaan tercatat`
                  : "Coba mode Tracing & Guided",
              cta: "Buka Canvas",
            },
            {
              key: "simulasi" as const,
              done: doneSimToday,
              title: "Uji Bank Soal Resmi JLPT",
              sub: "289 soal huruf, kosakata, tata bahasa, dan membaca",
              cta: "Mulai Uji",
            },
          ].map((m) => (
            <button
              key={m.title}
              type="button"
              onClick={() => setFocusKey(m.key)}
              className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition active:scale-[0.98] ${
                m.done
                  ? "border-[#08665B]/35 bg-[#08665B]/8"
                  : "border-[#192741]/10 bg-[#FAF8F3] hover:border-[#08665B]/45"
              }`}
            >
              <div>
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    className={`h-4 w-4 shrink-0 ${
                      m.done ? "text-[#08665B]" : "text-[#192741]/25"
                    }`}
                  />
                  <span className="text-xs font-extrabold text-[#192741]">{m.title}</span>
                </div>
                <p className="mt-1 pl-6 text-[11px] text-[#192741]/65">{m.sub}</p>
              </div>
              <div className="mt-3 pl-6 text-[11px] font-bold text-[#08665B]">
                {m.done ? "Selesai hari ini ✓" : `${m.cta} →`}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Core Feature Shortcuts */}
      <section className="grid gap-4 md:grid-cols-3">
        <button
          type="button"
          onClick={() => setFocusKey("bunpou")}
          className="group rounded-2xl border border-[#192741]/10 bg-white p-5 text-left shadow-xs transition hover:border-[#08665B]/45 hover:shadow-md active:scale-[0.98]"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#08665B]/12 text-[#08665B]">
              <BookMarked className="h-5 w-5" />
            </div>
            <span className="rounded-full bg-[#08665B]/10 px-2.5 py-1 text-[11px] font-bold text-[#08665B]">
              {BUNPOU_TOTAL}+ Pola · Pop-Up Fokus
            </span>
          </div>
          <h2 className="mt-3.5 text-base font-bold text-[#192741] group-hover:text-[#08665B]">
            Tata Bahasa N5–N1
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[#192741]/70">
            Rumus sambungan, contoh ber-furigana, pola pembanding, dan koreksi kalimat AI Sensei.
          </p>
        </button>

        <button
          type="button"
          onClick={() => setFocusKey("scan-kanji")}
          className="group rounded-2xl border border-[#192741]/10 bg-white p-5 text-left shadow-xs transition hover:border-[#08665B]/45 hover:shadow-md active:scale-[0.98]"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E77960]/15 text-[#E77960]">
              <Camera className="h-5 w-5" />
            </div>
            <span className="rounded-full bg-[#FAF8F3] px-2.5 py-1 text-[11px] font-semibold text-[#192741]/70">
              Kamera OCR
            </span>
          </div>
          <h2 className="mt-3.5 text-base font-bold text-[#192741] group-hover:text-[#08665B]">
            Pindai Kanji &amp; Foto Teks
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[#192741]/70">
            Arahkan kamera ke papan, kemasan, atau dokumen Jepang untuk baca furigana &amp; arti
            instan.
          </p>
        </button>

        <button
          type="button"
          onClick={() => setFocusKey("sensei")}
          className="group rounded-2xl border border-[#192741]/10 bg-white p-5 text-left shadow-xs transition hover:border-[#08665B]/45 hover:shadow-md active:scale-[0.98]"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#08665B]/12 text-[#08665B]">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="rounded-full bg-[#FAF8F3] px-2.5 py-1 text-[11px] font-semibold text-[#192741]/70">
              Tutor 1-on-1
            </span>
          </div>
          <h2 className="mt-3.5 text-base font-bold text-[#192741] group-hover:text-[#08665B]">
            Tanya AI Sensei
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[#192741]/70">
            Latihan dialog atau tanyakan beda nuansa tata bahasa &amp; kanji dengan rujukan materi.
          </p>
        </button>
      </section>

      {(() => {
        const active = focusKey ? DASHBOARD_WORKSPACES[focusKey] : null;
        const ActiveComp = active?.Component;
        return (
          <FocusWorkspaceModal
            open={Boolean(active)}
            onClose={() => setFocusKey(null)}
            title={active?.title ?? ""}
            badge={active?.badge}
            fullHref={active?.href ?? "/"}
          >
            {ActiveComp ? <ActiveComp /> : null}
          </FocusWorkspaceModal>
        );
      })()}
    </div>
  );
}
