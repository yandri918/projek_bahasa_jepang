"use client";

import React, { useState } from "react";
import { BUNPOU_TOTAL } from "@/data/jlptCounts";
import Link from "next/link";
import { Show, SignInButton, SignUpButton } from "@clerk/nextjs";
import { MidtransCheckoutButton } from "@/components/MidtransCheckoutButton";
import { isPaywallEnabled } from "@/lib/entitlements";
import {
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  Compass,
  Cpu,
  FileCheck2,
  GraduationCap,
  PenTool,
  Plane,
  ShieldCheck,
  Sparkles,
  Volume2,
} from "lucide-react";
import { QwenSvgHeroIllustration } from "@/components/QwenSvgHeroIllustration";

const PRICING_PLANS = [
  {
    name: "Gratis",
    badge: "Coba Dulu",
    price: "Rp 0",
    period: "selamanya",
    desc: "Cocok untuk mencoba kualitas materi, Hiragana/Katakana, dan tes penempatan awal.",
    features: [
      "Hiragana & Katakana + Kanji Canvas N5",
      "Kurikulum Pemula Bab 1–5 + 1 Paket Fukushuu",
      "Placement Test & Berita NHK Reader",
      "Sampel soal JFT-Basic & 3× AI Sensei / hari",
    ],
    cta: "Mulai Gratis",
    checkoutPlanId: null,
    altCheckoutPlanId: null,
    altCheckoutLabel: null,
    highlight: false,
  },
  {
    name: "Pro JLPT (Pemula – N1)",
    badge: "Pemula & Pelajar JLPT",
    price: "Rp 99.000",
    period: "/ bulan (atau Rp 249rb / 3 bln)",
    desc: "Paket lengkap untuk pemula otodidak & mahasiswa yang mengejar sertifikat JLPT N5–N1.",
    features: [
      `2.384 Kanji Canvas · 10.031 Kotoba FSRS · ${BUNPOU_TOTAL} Bunpou`,
      "Minna I & II lengkap (Bab 1–50 · 8 Paket Fukushuu)",
      "Tryout Resmi JLPT N5, N4, N3, N2, N1 (Skor 180 + LJD)",
      "289 Bank Soal + Mistake Notebook + Cloud Sync",
      "AI Sensei & Scan Kanji hingga 40× / hari",
    ],
    cta: "Daftar & Pilih Pro JLPT",
    checkoutPlanId: "pro_jlpt_monthly",
    altCheckoutPlanId: "pro_jlpt_quarterly",
    altCheckoutLabel: "Hemat 3 Bln · Rp 249rb",
    highlight: false,
  },
  {
    name: "Siap Kerja Jepang",
    badge: "Paling Populer · SSW & IM Japan",
    price: "Rp 149.000",
    period: "/ bulan (Paket Lulus 4 Bln Rp 449rb)",
    desc: "Khusus calon pekerja Tokutei Ginou (SSW) & peserta IM Japan yang target lulus cepat.",
    features: [
      "Semua fitur Pro JLPT (N5–N1) + AI Sensei 150× / hari",
      "6 Bidang SSW 1 + SSW 2 (TG2) · 1.000+ Soal CBT Bilingual & 20 Kalkulator",
      "Bank 1.400 Soal JFT-Basic A2 + Simulasi CBT 250 Poin",
      "36 Bab Irodori A2 · 310 Kanji Challenge · 494 Marugoto",
      "Kyoukasho IM Japan (25 Bab + Seleksi Fisik/Matematika/Psikotes)",
      "Alat Karier & Generator Dokumen Resmi Jepang",
    ],
    cta: "Daftar Paket Siap Kerja",
    checkoutPlanId: "siap_kerja_monthly",
    altCheckoutPlanId: "siap_kerja_4m",
    altCheckoutLabel: "Paket Lulus 4 Bln · Rp 449rb",
    highlight: true,
  },
  {
    name: "Paket LPK / Sekolah",
    badge: "B2B · Multi-Siswa",
    price: "Rp 1.490.000",
    period: "/ bulan (hingga 30 siswa)",
    desc: "Untuk LPK pengirim magang/SSW, kursus bahasa Jepang, dan SMK/Kampus.",
    features: [
      "Alur Belajar Minna no Nihongo I & II (Bab 1–50) → Fokus JFT-Basic A2",
      "PR Siswa (Minna & Can-Do JFT) + Penilaian & Feedback Personal Sensei",
      "3 Ulangan Harian Minna I–II + Ujian Akhir Fokus JFT-Basic otomatis",
      "Rapor Resmi & Sertifikat Digital Siap Cetak PDF + Ekspor CSV",
      "Manajemen multi-siswa per LPK (Clerk Org) & Simulasi CBT 250 Poin",
    ],
    cta: "Daftar Akun LPK",
    checkoutPlanId: "lpk_monthly",
    altCheckoutPlanId: null,
    altCheckoutLabel: null,
    highlight: false,
  },
] as const;

const FAQ_ITEMS = [
  {
    q: "Apakah saya harus langsung bayar setelah mendaftar?",
    a: "Tidak. Kamu bisa membuat akun gratis terlebih dahulu untuk mencoba platform dan melihat struktur materinya sebelum memutuskan upgrade.",
  },
  {
    q: "Apakah materi JFT-Basic & Tryout JLPT dilengkapi audio Choukai?",
    a: "Ya! Simulasi CBT JFT-Basic (50 atau 60 soal · Skor Simulasi) dan seluruh Tryout JLPT N5–N1 (Skor 180) dilengkapi audio Choukai ja-JP dan transkrip pada layar pembahasan.",
  },
  {
    q: "Apakah bisa diakses dari HP Android maupun Laptop?",
    a: "Bisa. Tampilan responsif untuk HP & desktop, dan progres belajarmu tersinkron otomatis ke database PostgreSQL per akun.",
  },
  {
    q: "Metode pembayaran apa saja yang didukung untuk paket berbayar?",
    a: "Disiapkan untuk pembayaran lokal Indonesia: QRIS, Virtual Account (BCA, BRI, BNI, Mandiri), GoPay, OVO, DANA, dan ShopeePay.",
  },
] as const;

export function PublicLandingPage({ pricingOnly = false }: { pricingOnly?: boolean }) {
  const [checkoutNotice, setCheckoutNotice] = useState<{
    type: "success" | "info" | "error";
    text: string;
  } | null>(null);

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#141413]">
      {/* Public Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#E6DFD8] bg-[#FAF9F5]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#08665B] text-lg font-bold text-white shadow-xs">
              先
            </div>
            <div>
              <div className="text-base font-bold tracking-tight text-[#141413]">AI Sensei</div>
              <div className="text-[11px] font-medium text-[#192741]/60">
                JLPT N5–N1 · JFT-Basic · IM Japan
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-xs font-bold text-[#192741]/75 md:flex">
            <Link href="/#jalur" className="hover:text-[#08665B]">
              Jalur Belajar
            </Link>
            <Link href="/#fitur" className="hover:text-[#08665B]">
              Keunggulan
            </Link>
            <Link href="/harga" className="hover:text-[#08665B]">
              Harga Paket
            </Link>
            <Link href="/#faq" className="hover:text-[#08665B]">
              FAQ
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <SignInButton mode="modal">
              <button
                type="button"
                className="rounded-xl border border-[#192741]/15 bg-white px-3.5 py-2 text-xs font-bold text-[#141413] transition hover:border-[#08665B]/40"
              >
                Masuk
              </button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button
                type="button"
                className="rounded-xl bg-[#08665B] px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#065249]"
              >
                Daftar Gratis
              </button>
            </SignUpButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-16 px-4 py-10 sm:px-6 sm:py-14">
        {!pricingOnly && (
          <>
            {/* HERO */}
            <section className="rounded-3xl border border-[#E6DFD8] bg-white p-6 shadow-xs sm:p-10">
              <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CC785C]/15 px-3.5 py-1 text-xs font-bold text-[#A9583E]">
                    <Sparkles className="h-3.5 w-3.5" /> Platform Belajar Bahasa Jepang Lengkap · Berbahasa Indonesia
                  </span>
                  <h1 className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-[#141413] sm:text-5xl">
                    Belajar dari Nol sampai Lulus{" "}
                    <span className="text-[#08665B]">JLPT N5–N1</span>,{" "}
                    <span className="text-[#CC785C]">JFT-Basic SSW</span> &amp;{" "}
                    <span className="text-[#08665B]">IM Japan</span>
                  </h1>
                  <p className="mt-4 text-sm leading-relaxed text-[#192741]/75 sm:text-base">
                    Semua kurikulum, bank soal interaktif, Simulasi CBT 250 poin, Tryout Resmi JLPT
                    180 poin, Kanji Canvas, audio Choukai, hingga AI Sensei dalam satu aplikasi web
                    cepat — siap diakses dari HP maupun Laptop.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <SignUpButton mode="modal">
                      <button
                        type="button"
                        className="inline-flex items-center gap-2 rounded-2xl bg-[#08665B] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#065249]"
                      >
                        Daftar Gratis Sekarang →
                      </button>
                    </SignUpButton>
                    <Link
                      href="/#harga"
                      className="inline-flex items-center gap-2 rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] px-5 py-3.5 text-sm font-bold text-[#141413] transition hover:border-[#CC785C]"
                    >
                      Lihat Paket &amp; Harga
                    </Link>
                  </div>
                </div>

                {/* Qwen-SVG Animated Interactive Hero Illustration */}
                <QwenSvgHeroIllustration />
              </div>

              {/* Verified Stats Strip */}
              <div className="mt-8 grid grid-cols-2 gap-3 border-t border-[#E6DFD8] pt-6 sm:grid-cols-4">
                {[
                  { val: "2.384", label: "Kanji N5–N1 + Kakijun SVG" },
                  { val: "10.031", label: "Kosakata FSRS + Audio" },
                  { val: "1.400 Soal", label: "Bank JFT-Basic + CBT 250pt" },
                  { val: "5 Level", label: "Tryout Resmi JLPT N5–N1" },
                ].map((s) => (
                  <div key={s.label} className="rounded-2xl bg-[#FAF9F5] p-3.5">
                    <div className="text-lg font-black text-[#08665B] sm:text-xl">{s.val}</div>
                    <div className="mt-0.5 text-[11px] font-semibold text-[#192741]/70">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 3 JALUR BELAJAR */}
            <section id="jalur" className="space-y-5">
              <div className="max-w-2xl">
                <p className="text-xs font-bold tracking-wider text-[#A9583E] uppercase">
                  3 Jalur Terstruktur
                </p>
                <h2 className="mt-1 text-2xl font-bold text-[#141413]">
                  Pilih Jalur Sesuai Targetmu ke Jepang
                </h2>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-3xl border border-[#E6DFD8] bg-white p-6 shadow-xs">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#CC785C]/15 text-[#A9583E]">
                    <Compass className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#141413]">
                    1. Jalur SSW / JFT-Basic A2
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#192741]/75">
                    36 Bab Irodori A2, 310 Kanji Nihongo Challenge, 494 Kata Marugoto, 1.400 soal
                    pembahasan lengkap, dan <strong>Simulasi CBT 60 Menit (Skor Simulasi + LJD)</strong>.
                  </p>
                </div>

                <div className="rounded-3xl border border-[#E6DFD8] bg-white p-6 shadow-xs">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#08665B]/12 text-[#08665B]">
                    <Plane className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#141413]">
                    2. Jalur IM Japan (Pra-Keberangkatan)
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#192741]/75">
                    Kyoukasho 25 Bab dasar, 16 Aisatsu harian, 24 kosakata keselamatan kerja{" "}
                    <strong>K3 &amp; 5S pabrik</strong>, 8 skenario <strong>Horenso</strong>, dan
                    kuis evaluasi.
                  </p>
                </div>

                <div className="rounded-3xl border border-[#E6DFD8] bg-white p-6 shadow-xs">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#08665B]/12 text-[#08665B]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#141413]">
                    3. Jalur JLPT N5 sampai N1
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#192741]/75">
                    Kurikulum Minna I–II (Bab 1–50 · 8 Paket Fukushuu 160 soal), {BUNPOU_TOTAL} Bunpou, 289
                    Bank Soal, serta <strong>Tryout Resmi JLPT N5, N4, N3, N2, N1 (Skor 180)</strong>.
                  </p>
                </div>
              </div>
            </section>

            {/* KEUNGGULAN */}
            <section id="fitur" className="space-y-5">
              <div className="max-w-2xl">
                <p className="text-xs font-bold tracking-wider text-[#A9583E] uppercase">
                  Kenapa AI Sensei?
                </p>
                <h2 className="mt-1 text-2xl font-bold text-[#141413]">
                  Lebih Lengkap &amp; Interaktif daripada Sekadar Ebook PDF
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    icon: FileCheck2,
                    title: "Simulasi CBT & LJD Realistis",
                    desc: "Timer mundur, Lembar Jawab Digital 1–60, tombol Ragu-ragu, dan rumus skor resmi (250 untuk JFT, 180 untuk JLPT).",
                  },
                  {
                    icon: Volume2,
                    title: "Audio Choukai ja-JP + Transkrip",
                    desc: "Latihan menyimak nyata dengan skrip tersembunyi selama ujian dan terbuka otomatis pada layar pembahasan.",
                  },
                  {
                    icon: PenTool,
                    title: "Kanji Canvas & Scan Kamera",
                    desc: "Latihan menulis guratan 2.384 Kanji langsung di layar HP/tablet plus fitur scan kanji dari foto.",
                  },
                  {
                    icon: Cpu,
                    title: "AI Sensei (Tutor 24 Jam)",
                    desc: "Tanya pola kalimat, bedah perbedaan kosakata, dan latihan percakapan kerja Jepang kapan saja.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Cloud Sync PostgreSQL + Mistake Notebook",
                    desc: "Soal yang salah otomatis dicatat untuk diulang, dan skor terbaikmu sinkron antara HP & laptop.",
                  },
                  {
                    icon: Building2,
                    title: "Siap untuk LPK & Sekolah (B2B)",
                    desc: "Mendukung ruang organisasi khusus LPK agar sensei bisa memantau kesiapan puluhan siswa per angkatan.",
                  },
                ].map((f) => {
                  const Icon = f.icon;
                  return (
                    <div
                      key={f.title}
                      className="rounded-2xl border border-[#E6DFD8] bg-white p-5 shadow-xs"
                    >
                      <Icon className="h-5 w-5 text-[#08665B]" />
                      <h3 className="mt-3 text-sm font-bold text-[#141413]">{f.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#192741]/70">{f.desc}</p>
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {/* PRICING SECTION */}
        <section id="harga" className="space-y-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-[#A9583E] uppercase">
              Paket &amp; Harga Transparan
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#141413] sm:text-3xl">
              Mulai Gratis, Upgrade Saat Siap Ujian
            </h2>
            <p className="mt-1.5 text-sm text-[#192741]/70">
              Dirancang ramah pelajar Indonesia — mendukung pembayaran prabayar lokal (QRIS,
              Virtual Account BCA/BRI/BNI/Mandiri, GoPay, OVO, ShopeePay).
            </p>
          </div>

          {checkoutNotice && (
            <div
              className={`rounded-2xl border px-4 py-3 text-xs font-semibold ${
                checkoutNotice.type === "success"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : checkoutNotice.type === "error"
                    ? "border-red-200 bg-red-50 text-red-700"
                    : "border-amber-200 bg-amber-50 text-amber-800"
              }`}
            >
              {checkoutNotice.text}{" "}
              <Link href="/akun" className="underline">
                Lihat status di Akun →
              </Link>
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col justify-between rounded-3xl border p-5 shadow-xs ${
                  plan.highlight
                    ? "border-[#CC785C] bg-white ring-2 ring-[#CC785C]/25"
                    : "border-[#E6DFD8] bg-white"
                }`}
              >
                <div>
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      plan.highlight
                        ? "bg-[#CC785C] text-white"
                        : "bg-[#F5F0E8] text-[#A9583E]"
                    }`}
                  >
                    {plan.badge}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-[#141413]">{plan.name}</h3>
                  <div className="mt-2">
                    <span className="text-2xl font-black text-[#141413]">{plan.price}</span>
                    <span className="block text-[11px] font-medium text-[#192741]/60">
                      {plan.period}
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#192741]/70">{plan.desc}</p>

                  <ul className="mt-4 space-y-2 border-t border-[#E6DFD8] pt-4 text-xs text-[#192741]/85">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#08665B]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 space-y-2">
                  {plan.checkoutPlanId && isPaywallEnabled() ? (
                    <>
                      <Show when="signed-in">
                        <MidtransCheckoutButton
                          planId={plan.checkoutPlanId}
                          label={`Bayar ${plan.price}`}
                          onStatusMessage={setCheckoutNotice}
                          className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-white transition disabled:opacity-60 ${
                            plan.highlight
                              ? "bg-[#CC785C] hover:bg-[#A9583E]"
                              : "bg-[#08665B] hover:bg-[#065249]"
                          }`}
                        />
                        {plan.altCheckoutPlanId && plan.altCheckoutLabel && (
                          <MidtransCheckoutButton
                            planId={plan.altCheckoutPlanId}
                            label={plan.altCheckoutLabel}
                            onStatusMessage={setCheckoutNotice}
                            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#08665B]/30 bg-[#FAF9F5] px-3 py-2 text-[11px] font-bold text-[#08665B] transition hover:bg-[#08665B]/5 disabled:opacity-60"
                          />
                        )}
                      </Show>
                      <Show when="signed-out">
                        <SignUpButton mode="modal">
                          <button
                            type="button"
                            className={`w-full rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                              plan.highlight
                                ? "bg-[#CC785C] text-white hover:bg-[#A9583E]"
                                : "bg-[#08665B] text-white hover:bg-[#065249]"
                            }`}
                          >
                            {plan.cta}
                          </button>
                        </SignUpButton>
                      </Show>
                    </>
                  ) : (
                    <>
                      <Show when="signed-in">
                        <Link
                          href="/belajar"
                          className="block w-full rounded-xl bg-[#08665B] px-4 py-2.5 text-center text-xs font-bold text-white transition hover:bg-[#065249]"
                        >
                          Lanjut Belajar →
                        </Link>
                      </Show>
                      <Show when="signed-out">
                        <SignUpButton mode="modal">
                          <button
                            type="button"
                            className="w-full rounded-xl bg-[#08665B] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#065249]"
                          >
                            {plan.cta}
                          </button>
                        </SignUpButton>
                      </Show>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="space-y-4">
          <h2 className="text-xl font-bold text-[#141413]">Pertanyaan yang Sering Diajukan</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {FAQ_ITEMS.map((item) => (
              <div
                key={item.q}
                className="rounded-2xl border border-[#E6DFD8] bg-white p-5 shadow-xs"
              >
                <p className="text-sm font-bold text-[#141413]">{item.q}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#192741]/75">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="rounded-3xl bg-[#08665B] p-7 text-center text-white shadow-sm sm:p-10">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
            <Award className="h-6 w-6 text-[#F6C48B]" />
          </div>
          <h2 className="mt-4 text-2xl font-extrabold">Siap Mulai Belajar Hari Ini?</h2>
          <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-white/85 sm:text-sm">
            Buat akun gratis dalam 30 detik memakai Google atau Email — langsung buka dashboard
            belajar bahasa Jepang pribadimu.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <SignUpButton mode="modal">
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-bold text-[#08665B] shadow-xs transition hover:bg-[#FAF9F5]"
              >
                <BookOpen className="h-4 w-4" /> Buat Akun Gratis
              </button>
            </SignUpButton>
            <SignInButton mode="modal">
              <button
                type="button"
                className="rounded-2xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/20"
              >
                Sudah Punya Akun? Masuk
              </button>
            </SignInButton>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E6DFD8] py-6 text-center text-xs text-[#192741]/55">
        <p>
          © {new Date().getFullYear()} AI Sensei — Platform Belajar Bahasa Jepang (JLPT N5–N1 ·
          JFT-Basic · SSW · IM Japan).
        </p>
        <div className="mt-2 flex items-center justify-center gap-4 font-semibold text-[#08665B]">
          <Link href="/syarat-ketentuan" className="hover:underline">
            Syarat &amp; Ketentuan
          </Link>
          <span>·</span>
          <Link href="/kebijakan-privasi" className="hover:underline">
            Kebijakan Privasi
          </Link>
        </div>
      </footer>
    </div>
  );
}
