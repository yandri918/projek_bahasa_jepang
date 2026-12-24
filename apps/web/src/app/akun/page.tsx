"use client";

import { JFT_SIMULATION_TARGET } from "@/lib/jftCbtScoring";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Show,
  SignInButton,
  SignOutButton,
  SignUpButton,
  UserButton,
  useUser,
} from "@clerk/nextjs";
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Layers,
  LogIn,
  LogOut,
  PenTool,
  Plane,
  ShieldCheck,
  Sparkles,
  UserCircle2,
} from "lucide-react";
import { ProgressBackupCard } from "@/components/ProgressBackupCard";
import type { GroupRecommendation } from "@/data/placementTest";
import {
  loadAllCloudProgress,
  mergeNumericBestScore,
  mergeScoreMap,
} from "@/lib/progressCloudSync";

interface LocalScoreboard {
  kanjiAttempts: number;
  kanjiPassed: number;
  fsrsCards: number;
  jftCbtBest: number | null;
  n5Best: number | null;
  n4Best: number | null;
  n3Best: number | null;
  n2Best: number | null;
  n1Best: number | null;
  fukushuuDone: number;
  imJapanDone: number;
}

function readNumKey(key: string): number | null {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const n = Number(raw);
    return Number.isFinite(n) && n > 0 ? n : null;
  } catch {
    return null;
  }
}

export default function AkunPage() {
  const { user, isLoaded } = useUser();
  const [placementLocal, setPlacementLocal] = useState<GroupRecommendation[] | null>(null);
  const [cloudStatus, setCloudStatus] = useState<"checking" | "synced" | "local_only">("checking");
  const [stats, setStats] = useState<LocalScoreboard>({
    kanjiAttempts: 0,
    kanjiPassed: 0,
    fsrsCards: 0,
    jftCbtBest: null,
    n5Best: null,
    n4Best: null,
    n3Best: null,
    n2Best: null,
    n1Best: null,
    fukushuuDone: 0,
    imJapanDone: 0,
  });

  useEffect(() => {
    try {
      const kRaw = window.localStorage.getItem("ai_sensei_kanji_history");
      const kArr = kRaw ? (JSON.parse(kRaw) as Array<{ character: string; passed: boolean }>) : [];
      const fRaw = window.localStorage.getItem("ai_sensei_fsrs_vocab_v1");
      const fObj = fRaw ? (JSON.parse(fRaw) as Record<string, unknown>) : {};
      const pRaw = window.localStorage.getItem("ai_sensei_placement_result");
      if (pRaw) {
        const pObj = JSON.parse(pRaw) as { evaluated?: GroupRecommendation[] };
        if (pObj.evaluated) setPlacementLocal(pObj.evaluated);
      }

      const fukRaw = window.localStorage.getItem("ai_sensei_pemula_fukushuu_best_v1");
      const fukObj = fukRaw ? (JSON.parse(fukRaw) as Record<string, number>) : {};
      const imRaw = window.localStorage.getItem("ai_sensei_im_japan_completed_chapters_v1");
      const imArr = imRaw ? (JSON.parse(imRaw) as number[]) : [];

      const localSnapshot: LocalScoreboard = {
        kanjiAttempts: kArr.length,
        kanjiPassed: new Set(kArr.filter((k) => k.passed).map((k) => k.character)).size,
        fsrsCards: Object.keys(fObj).length,
        jftCbtBest: readNumKey("ai_sensei_jft_cbt_best_v1"),
        n5Best: readNumKey("ai_sensei_jlpt_n5_tryout_best_v1"),
        n4Best: readNumKey("ai_sensei_jlpt_n4_tryout_best_v1"),
        n3Best: readNumKey("ai_sensei_jlpt_n3_tryout_best_v1"),
        n2Best: readNumKey("ai_sensei_jlpt_n2_tryout_best_v1"),
        n1Best: readNumKey("ai_sensei_jlpt_n1_tryout_best_v1"),
        fukushuuDone: Object.keys(fukObj).length,
        imJapanDone: Array.isArray(imArr) ? imArr.length : 0,
      };
      setStats(localSnapshot);

      let cancelled = false;
      void loadAllCloudProgress().then((res) => {
        if (cancelled) return;
        setCloudStatus(res.synced ? "synced" : "local_only");
        if (!res.synced) return;

        const pickBest = (key: string, localVal: number | null) => {
          const item = res.items[key] as { bestScore?: number } | undefined;
          const cloudVal = typeof item?.bestScore === "number" ? item.bestScore : null;
          return mergeNumericBestScore(localVal, cloudVal);
        };

        const cloudFuk = (res.items["ai_sensei_pemula_fukushuu_best_v1"] ?? {}) as Record<
          string,
          number
        >;
        const mergedFuk = mergeScoreMap(fukObj, cloudFuk);

        const cloudIm = res.items["ai_sensei_im_japan_completed_chapters_v1"] as
          | { completedChapters?: number[] }
          | undefined;
        const mergedIm = Array.from(
          new Set([
            ...(Array.isArray(imArr) ? imArr : []),
            ...(Array.isArray(cloudIm?.completedChapters) ? cloudIm.completedChapters : []),
          ])
        );

        setStats((prev) => ({
          ...prev,
          jftCbtBest: pickBest("ai_sensei_jft_cbt_best_v1", prev.jftCbtBest),
          n5Best: pickBest("ai_sensei_jlpt_n5_tryout_best_v1", prev.n5Best),
          n4Best: pickBest("ai_sensei_jlpt_n4_tryout_best_v1", prev.n4Best),
          n3Best: pickBest("ai_sensei_jlpt_n3_tryout_best_v1", prev.n3Best),
          n2Best: pickBest("ai_sensei_jlpt_n2_tryout_best_v1", prev.n2Best),
          n1Best: pickBest("ai_sensei_jlpt_n1_tryout_best_v1", prev.n1Best),
          fukushuuDone: Object.keys(mergedFuk).length,
          imJapanDone: mergedIm.length,
        }));
      });
      return () => {
        cancelled = true;
      };
    } catch {
      setCloudStatus("local_only");
    }
  }, []);

  const planTier =
    typeof user?.publicMetadata?.plan === "string" ? user.publicMetadata.plan : "Gratis";

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div className="rounded-3xl border border-[#E6DFD8] bg-[#FAF9F5] p-6 shadow-xs sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#08665B] text-white">
              <UserCircle2 className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#141413]">Akun &amp; Rapor Belajar</h1>
              <p className="text-xs text-[#192741]/70">
                Autentikasi aman berbasis <strong>Clerk</strong> · Siap integrasi langganan lokal (Midtrans / QRIS).
              </p>
            </div>
          </div>

          <Show when="signed-in">
            <div className="flex items-center gap-3">
              <UserButton showName />
              <SignOutButton>
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/15 bg-white px-3 py-2 text-xs font-bold text-[#192741] hover:bg-red-50 hover:text-red-700"
                >
                  <LogOut className="h-3.5 w-3.5" /> Keluar
                </button>
              </SignOutButton>
            </div>
          </Show>
        </div>

        {/* Auth Status Card */}
        {!isLoaded ? (
          <div className="mt-5 rounded-2xl border border-[#E6DFD8] bg-white p-5 text-xs text-[#192741]/60">
            Memuat status sesi Clerk...
          </div>
        ) : (
          <>
            <Show when="signed-out">
              <div className="mt-5 rounded-2xl border border-[#08665B]/20 bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="max-w-xl">
                    <p className="text-sm font-bold text-[#141413]">
                      Masuk atau Daftar dengan Clerk
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#192741]/70">
                      Login cepat memakai Google, Email, atau kode OTP. Progres belajar tetap
                      tersimpan di perangkatmu dan siap disinkronkan dengan akun pribadimu.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <SignInButton mode="modal">
                      <button
                        type="button"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#08665B] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#065249]"
                      >
                        <LogIn className="h-4 w-4" /> Masuk Sekarang
                      </button>
                    </SignInButton>
                    <SignUpButton mode="modal">
                      <button
                        type="button"
                        className="inline-flex items-center gap-2 rounded-xl border border-[#08665B]/30 bg-[#FAF9F5] px-4 py-2.5 text-xs font-bold text-[#08665B] hover:bg-[#08665B]/5"
                      >
                        <Sparkles className="h-4 w-4" /> Buat Akun Baru
                      </button>
                    </SignUpButton>
                  </div>
                </div>
              </div>
            </Show>

            <Show when="signed-in">
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#E6DFD8] bg-white p-4">
                  <p className="text-[11px] font-bold text-[#192741]/55 uppercase">Pengguna</p>
                  <p className="mt-1 text-sm font-bold text-[#141413]">
                    {user?.fullName || user?.username || "Pelajar AI Sensei"}
                  </p>
                  <p className="truncate text-xs text-[#192741]/65">
                    {user?.primaryEmailAddress?.emailAddress}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E6DFD8] bg-white p-4">
                  <p className="text-[11px] font-bold text-[#192741]/55 uppercase">Status Paket</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-[#08665B]">
                    <ShieldCheck className="h-4 w-4" /> {planTier.toUpperCase()}
                  </p>
                  <p className="text-[11px] text-[#192741]/60">
                    Siap upgrade Pro via QRIS / VA Midtrans
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E6DFD8] bg-white p-4">
                  <p className="text-[11px] font-bold text-[#192741]/55 uppercase">Penyimpanan Progres</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-[#141413]">
                    <CheckCircle2 className="h-4 w-4 text-[#08665B]" />
                    {cloudStatus === "synced"
                      ? "Cloud Sync Aktif (PostgreSQL)"
                      : cloudStatus === "checking"
                        ? "Memeriksa Cloud..."
                        : "Lokal (Siap Cloud Sync)"}
                  </p>
                  <p className="text-[11px] text-[#192741]/60">
                    {cloudStatus === "synced"
                      ? "Tersimpan otomatis di Railway PostgreSQL lintas perangkat"
                      : "Aktif otomatis saat DATABASE_URL terhubung di server"}
                  </p>
                </div>
              </div>
            </Show>
          </>
        )}
      </div>

      {/* Rapor Skor Terpadu */}
      <section className="rounded-3xl border border-[#E6DFD8] bg-white p-6 shadow-xs">
        <h2 className="flex items-center gap-2 text-base font-bold text-[#141413]">
          <Award className="h-5 w-5 text-[#CC785C]" /> Rapor Skor &amp; Progres Modul
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/jft-basic"
            className="rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-4 transition hover:border-[#08665B]/40"
          >
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#A9583E]">
              <Compass className="h-3.5 w-3.5" /> Skor Simulasi Terbaik · JFT-Basic CBT
            </div>
            <p className="mt-1.5 text-xl font-black text-[#141413]">
              {stats.jftCbtBest !== null ? `${stats.jftCbtBest} / 250` : "Belum ujian"}
            </p>
            <p className="text-[11px] text-[#192741]/60">Target internal ≥ {JFT_SIMULATION_TARGET}/250</p>
          </Link>

          <Link
            href="/pemula"
            className="rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-4 transition hover:border-[#08665B]/40"
          >
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#08665B]">
              <ClipboardCheck className="h-3.5 w-3.5" /> Fukushuu Minna I–II
            </div>
            <p className="mt-1.5 text-xl font-black text-[#141413]">{stats.fukushuuDone} / 8 Paket</p>
            <p className="text-[11px] text-[#192741]/60">Bab 1–50 (160 soal)</p>
          </Link>

          <Link
            href="/im-japan"
            className="rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-4 transition hover:border-[#08665B]/40"
          >
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#08665B]">
              <Plane className="h-3.5 w-3.5" /> Kyoukasho IM Japan
            </div>
            <p className="mt-1.5 text-xl font-black text-[#141413]">{stats.imJapanDone} / 25 Bab</p>
            <p className="text-[11px] text-[#192741]/60">Pra-keberangkatan + K3</p>
          </Link>

          <Link
            href="/kanji"
            className="rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-4 transition hover:border-[#08665B]/40"
          >
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#08665B]">
              <PenTool className="h-3.5 w-3.5" /> Kanji &amp; Kotoba
            </div>
            <p className="mt-1.5 text-xl font-black text-[#141413]">
              {stats.kanjiPassed} Kanji · {stats.fsrsCards} FSRS
            </p>
            <p className="text-[11px] text-[#192741]/60">{stats.kanjiAttempts} latihan kanvas</p>
          </Link>
        </div>

        {/* Tryout JLPT N5-N1 Row */}
        <div className="mt-4">
          <p className="mb-2 text-xs font-bold text-[#192741]/65 uppercase">
            Skor Terbaik Tryout Resmi JLPT (180 Poin)
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {(
              [
                { lvl: "N5", tab: "n5_tryout", score: stats.n5Best, pass: 80 },
                { lvl: "N4", tab: "n4_tryout", score: stats.n4Best, pass: 90 },
                { lvl: "N3", tab: "n3_tryout", score: stats.n3Best, pass: 95 },
                { lvl: "N2", tab: "n2_tryout", score: stats.n2Best, pass: 90 },
                { lvl: "N1", tab: "n1_tryout", score: stats.n1Best, pass: 100 },
              ] as const
            ).map((item) => (
              <Link
                key={item.lvl}
                href={`/simulasi?tab=${item.tab}`}
                className="rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] p-3 text-center transition hover:border-[#CC785C]"
              >
                <div className="text-xs font-bold text-[#A9583E]">JLPT {item.lvl}</div>
                <div className="mt-1 text-base font-black text-[#141413]">
                  {item.score !== null ? `${item.score}/180` : "—"}
                </div>
                <div className="text-[10px] text-[#192741]/55">Lulus ≥ {item.pass}</div>
              </Link>
            ))}
          </div>
        </div>

        {placementLocal && placementLocal.length > 0 && (
          <div className="mt-4 rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-4">
            <p className="flex items-center gap-1.5 text-xs font-bold text-[#141413]">
              <Layers className="h-3.5 w-3.5 text-[#08665B]" /> Hasil Placement Test Terakhir
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {placementLocal.map((rec) => (
                <span
                  key={rec.group}
                  className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#192741]"
                >
                  {rec.label}: {rec.correct}/{rec.total} ({rec.tier})
                </span>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* JSON Backup / Restore */}
      <ProgressBackupCard />
    </div>
  );
}
