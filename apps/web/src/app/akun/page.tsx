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
import {
  SubscriptionBillingCard,
  type SubscriptionSummary,
} from "@/components/SubscriptionBillingCard";
import { useSubscription } from "@/components/SubscriptionProvider";
import { isPaywallEnabled } from "@/lib/entitlements";
import { useLearning, useLearningStatus } from "@/components/LearningProvider";
import type { GroupRecommendation } from "@/data/placementTest";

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

function readNumKey(learning:ReturnType<typeof useLearning>,key: string): number | null {
  try {
    const raw = learning.getItem(key);
    if (!raw) return null;
    const n = Number(raw);
    return Number.isFinite(n) && n > 0 ? n : null;
  } catch {
    return null;
  }
}

export default function AkunPage() {
  const learning=useLearning();
  const { user, isLoaded } = useUser();
  const { entitlement } = useSubscription();
  const [placementLocal, setPlacementLocal] = useState<GroupRecommendation[] | null>(null);
  const [activeSub, setActiveSub] = useState<SubscriptionSummary | null>(null);
  const {state:cloudStatus,label}=useLearningStatus();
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
      const kRaw = learning.getItem("ai_sensei_kanji_history");
      const kArr = kRaw ? (JSON.parse(kRaw) as Array<{ character: string; passed: boolean }>) : [];
      const fRaw = learning.getItem("ai_sensei_fsrs_vocab_v1");
      const fObj = fRaw ? (JSON.parse(fRaw) as Record<string, unknown>) : {};
      const pRaw = learning.getItem("ai_sensei_placement_result");
      if (pRaw) {
        const pObj = JSON.parse(pRaw) as { evaluated?: GroupRecommendation[] };
        if (pObj.evaluated) setPlacementLocal(pObj.evaluated);
      }

      const fukRaw = learning.getItem("ai_sensei_pemula_fukushuu_best_v1");
      const fukObj = fukRaw ? (JSON.parse(fukRaw) as Record<string, number>) : {};
      const imRaw = learning.getItem("ai_sensei_im_japan_completed_chapters_v1");
      const imArr = imRaw ? (JSON.parse(imRaw) as number[]) : [];

      const localSnapshot: LocalScoreboard = {
        kanjiAttempts: kArr.length,
        kanjiPassed: new Set(kArr.filter((k) => k.passed).map((k) => k.character)).size,
        fsrsCards: Object.keys(fObj).length,
        jftCbtBest: readNumKey(learning,"ai_sensei_jft_cbt_best_v1"),
        n5Best: readNumKey(learning,"ai_sensei_jlpt_n5_tryout_best_v1"),
        n4Best: readNumKey(learning,"ai_sensei_jlpt_n4_tryout_best_v1"),
        n3Best: readNumKey(learning,"ai_sensei_jlpt_n3_tryout_best_v1"),
        n2Best: readNumKey(learning,"ai_sensei_jlpt_n2_tryout_best_v1"),
        n1Best: readNumKey(learning,"ai_sensei_jlpt_n1_tryout_best_v1"),
        fukushuuDone: Object.keys(fukObj).length,
        imJapanDone: Array.isArray(imArr) ? imArr.length : 0,
      };
      setStats(localSnapshot);
    } catch { /* Abaikan data perangkat yang tidak terbaca. */ }
  }, [learning,cloudStatus]);

  const paywallEnabled = isPaywallEnabled();
  const isOwnerAdmin = Boolean(activeSub?.isAdmin || entitlement.isAdmin);
  const planTier = isOwnerAdmin
    ? "Admin / Owner (Akses Penuh)"
    : !paywallEnabled
      ? "Gratis (Akses Penuh)"
      : activeSub?.isActive
        ? activeSub.planLabel
        : typeof user?.publicMetadata?.plan === "string"
          ? user.publicMetadata.plan
          : "Gratis";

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
                Kelola profil, status akses, dan ringkasan progres belajarmu.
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
                  <p className="mt-0.5 text-[11px] text-[#192741]/60">
                    {isOwnerAdmin
                      ? "Akses penuh seluruh fitur & Panel Owner."
                      : !paywallEnabled
                        ? "Seluruh fitur belajar terbuka untukmu."
                        : activeSub?.isActive && activeSub.expiresAt
                          ? `Aktif s/d ${new Date(activeSub.expiresAt).toLocaleDateString("id-ID")}`
                          : "Upgrade otomatis via QRIS / VA Midtrans di bawah"}
                  </p>
                  {isOwnerAdmin && (
                    <Link
                      href="/admin"
                      className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#08665B] hover:underline"
                    >
                      Buka Panel Owner →
                    </Link>
                  )}
                  {(!paywallEnabled || isOwnerAdmin || (activeSub?.isActive && planTier !== "free")) && (
                    <a
                      href="/api/ubt/sso"
                      className="mt-2 ml-3 inline-flex items-center gap-1 rounded-lg bg-[#08665B] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#065249]"
                    >
                      Buka Portal UBT →
                    </a>
                  )}
                </div>
                <div className="rounded-2xl border border-[#E6DFD8] bg-white p-4">
                  <p className="text-[11px] font-bold text-[#192741]/55 uppercase">Penyimpanan Progres</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-[#141413]">
                    {cloudStatus === "saved" && <CheckCircle2 className="h-4 w-4 text-[#08665B]" />}
                    {label}
                  </p>
                  <p className="text-[11px] text-[#192741]/60">
                    {cloudStatus === "saved"
                      ? "Progres tersimpan otomatis dan bisa dibuka di perangkat lain dengan akun yang sama"
                      : "Periksa status sinkronisasi di bagian atas halaman."}
                  </p>
                </div>
              </div>
            </Show>
          </>
        )}
      </div>

      {/* Langganan & Pembayaran Midtrans (aktif saat paywall dinyalakan) */}
      {paywallEnabled && (
        <Show when="signed-in">
          <SubscriptionBillingCard onSubscriptionLoaded={setActiveSub} />
        </Show>
      )}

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
              <Compass className="h-3.5 w-3.5" /> Skor Simulasi Terbaik · JFT-Basic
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
              <ClipboardCheck className="h-3.5 w-3.5" /> Pengulangan Minna I–II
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
              <PenTool className="h-3.5 w-3.5" /> Kanji &amp; Kosakata
            </div>
            <p className="mt-1.5 text-xl font-black text-[#141413]">
              {stats.kanjiPassed} Kanji · {stats.fsrsCards} kartu hafalan
            </p>
            <p className="text-[11px] text-[#192741]/60">{stats.kanjiAttempts} latihan kanvas</p>
          </Link>
        </div>

        {/* Tryout JLPT N5-N1 Row */}
        <div className="mt-4">
          <p className="mb-2 text-xs font-bold text-[#192741]/65 uppercase">
            Estimasi Skor Terbaik Simulasi JLPT (maks. 180 poin)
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
              <Layers className="h-3.5 w-3.5 text-[#08665B]" /> Hasil Tes Kemampuan Awal Terakhir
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

      {/* Pengaturan Lanjutan: Backup / Restore JSON */}
      <details className="rounded-3xl border border-[#E6DFD8] bg-white p-5 shadow-xs">
        <summary className="cursor-pointer list-none text-xs font-bold text-[#192741]/75 hover:text-[#08665B]">
          Pengaturan Lanjutan · Cadangkan &amp; Pulihkan Progres (JSON)
        </summary>
        <div className="mt-4">
          <ProgressBackupCard />
        </div>
      </details>
    </div>
  );
}
