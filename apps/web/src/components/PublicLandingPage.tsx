"use client";

import React, { useState } from "react";
import { BUNPOU_TOTAL } from "@/data/jlptCounts";
import Link from "next/link";
import { Show, SignInButton, SignUpButton } from "@clerk/nextjs";
import { MidtransCheckoutButton } from "@/components/MidtransCheckoutButton";
import { SamuraiSenseiCompanion } from "@/components/SamuraiSenseiCompanion";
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
import { Music, Pause, Play } from "lucide-react";

function AnimeHero({ children }: { children: React.ReactNode }) {
  const video = React.useRef<HTMLVideoElement>(null);
  const music = React.useRef<HTMLAudioElement>(null);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicError, setMusicError] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  React.useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const player = video.current;
    if (!motion.matches) void player?.play().catch(() => {});
    const stop = () => { if (motion.matches) player?.pause(); };
    motion.addEventListener("change", stop);
    return () => motion.removeEventListener("change", stop);
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#FAF9F5]">
      <div className="absolute inset-0 bg-cover bg-top lg:bg-center" style={{ backgroundImage: "url(/ai-sensei-anime.jpg)" }}>
        <video ref={video} autoPlay muted loop playsInline preload="auto" aria-hidden="true"
          poster="/ai-sensei-anime.jpg" src="/ai-sensei-anime.mp4"
          className="absolute inset-0 size-full object-cover object-top lg:object-center"
          onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
          onError={() => setFailed(true)} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-[#FAF9F5]/55 via-40% to-[#FAF9F5] to-72% lg:bg-[linear-gradient(90deg,rgba(250,249,245,0.88),rgba(250,249,245,0.72)_42%,transparent_72%)]" />
        <audio ref={music} src="/audio/mirai-e.mp3" loop preload="none"
          onPlaying={() => setMusicPlaying(true)} onPause={() => setMusicPlaying(false)} />
        <button type="button" aria-pressed={musicPlaying}
          aria-label={musicPlaying ? "Jeda lagu Mirai E oleh Kiroro" : "Putar lagu Mirai E oleh Kiroro"}
          className="absolute right-3 top-3 z-10 flex min-h-9 min-w-9 justify-center sm:right-4 sm:top-4 items-center gap-2 rounded-full bg-black/55 px-3 py-1.5 sm:px-4 text-xs font-semibold text-white backdrop-blur-sm hover:bg-black/75"
          onClick={async () => {
            const audio = music.current;
            if (!audio) return;
            if (!audio.paused) return audio.pause();
            setMusicError(false);
            audio.volume = 0.4;
            try {
              await audio.play();
            } catch {
              setMusicError(true);
            }
          }}>
          {musicPlaying ? <Pause size={15} /> : <Music size={15} />}
          <span className={musicError ? "pr-1" : "hidden sm:inline"}>{musicError ? "Coba putar lagi" : "Mirai E · Kiroro"}</span>
        </button>
        {!failed && (
          <button type="button" aria-label={playing ? "Jeda video" : "Putar video"}
            className="absolute right-3 bottom-3 sm:right-4 sm:bottom-4 z-10 grid size-8 place-items-center rounded-full bg-black/35 text-white/85 backdrop-blur-sm hover:bg-black/60"
            onClick={() => playing ? video.current?.pause() : void video.current?.play().catch(() => {})}>
            {playing ? <Pause size={14} /> : <Play size={14} />}
          </button>
        )}
      </div>
      <div className="relative mx-auto max-w-7xl px-5 pt-44 pb-8 sm:pt-52 sm:pb-10 sm:px-8 lg:py-16">
        <div className="max-w-2xl lg:w-[52%]">{children}</div>
      </div>
    </section>
  );
}

const PRICING_PLANS = [
  {
    name: "Gratis",
    badge: "Coba Dulu",
    price: "Rp 0",
    period: "selamanya",
    desc: "Cocok untuk mencoba kualitas materi, Hiragana/Katakana, dan tes penempatan awal.",
    features: [
      "Belajar hiragana, katakana, dan menulis kanji N5",
      "Bab 1–5 untuk pemula dan 1 paket latihan ulang",
      "Tes kemampuan awal dan latihan membaca berita NHK",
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
      `Latihan menulis 2.384 kanji dan ${BUNPOU_TOTAL} pola tata bahasa`,
      "Hafalkan 8.999 kosakata dengan jadwal pengulangan yang menyesuaikan kemajuanmu",
      "Minna I & II (bab 1–50) dan 8 paket latihan ulang",
      "Simulasi JLPT Sesuai Format Ujian N5–N1 dengan lembar jawaban digital (maksimal 180 poin)",
      "289 bank soal, catatan kesalahan, dan progres yang tersimpan otomatis",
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
    period: "/ bulan (Paket Intensif Persiapan Ujian 4 Bulan Rp 449rb)",
    desc: "Khusus calon pekerja Tokutei Ginou (SSW) & peserta IM Japan yang target lulus cepat.",
    features: [
      "Semua fitur Pro JLPT (N5–N1) + AI Sensei 150× / hari",
      "6 bidang SSW 1 dan 2 (TG2), lebih dari 1.000 soal dalam dua bahasa, dan 20 kalkulator",
      "1.400 soal JFT-Basic A2 dan simulasi ujian hingga 250 poin",
      "36 Bab Irodori A2 · 310 Kanji Challenge · 494 Marugoto",
      "Kyoukasho IM Japan (25 Bab + Seleksi Fisik/Matematika/Psikotes)",
      "Alat Karier & Generator Dokumen Resmi Jepang",
    ],
    cta: "Daftar Paket Siap Kerja",
    checkoutPlanId: "siap_kerja_monthly",
    altCheckoutPlanId: "siap_kerja_4m",
    altCheckoutLabel: "Paket Intensif Persiapan Ujian 4 Bulan · Rp 449rb",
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
      "Kelola siswa per LPK dan pantau latihan simulasi JFT-Basic",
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
    q: "Apakah simulasi JFT-Basic dan JLPT mencakup latihan menyimak?",
    a: "Ya. Dengarkan rekaman bahasa Jepang saat mengerjakan soal. Setelah selesai, kamu bisa membaca teks percakapan di bagian pembahasan.",
  },
  {
    q: "Apakah bisa diakses dari HP Android maupun Laptop?",
    a: "Bisa. Progres belajarmu tersimpan otomatis di akunmu. Masuk dengan akun yang sama untuk melanjutkan belajar di HP atau laptop.",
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
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-1 px-3 py-2 sm:gap-4 sm:px-6 sm:py-3.5">
          <Link href="/" className="flex items-center gap-1.5 whitespace-nowrap sm:gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#08665B] text-lg font-bold text-white shadow-xs">
              先
            </div>
            <div>
              <div className="text-base font-bold tracking-tight text-[#141413]">AI Sensei</div>
              <div className="hidden text-[11px] font-medium text-[#192741]/60 sm:block">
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
                className="rounded-xl border border-[#192741]/15 bg-white px-2 py-2 sm:px-3.5 text-xs font-bold text-[#141413] transition hover:border-[#08665B]/40"
              >
                Masuk
              </button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button
                type="button"
                className="rounded-xl bg-[#08665B] px-2 sm:px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#065249]"
              >
                Daftar Gratis
              </button>
            </SignUpButton>
          </div>
        </div>
      </header>

      {!pricingOnly && (
        <AnimeHero>
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CC785C]/15 px-3.5 py-1 text-xs font-bold text-[#A9583E] backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" /> <span><span className="hidden sm:inline">Platform </span>Belajar Bahasa Jepang<span className="hidden sm:inline"> Lengkap</span> · Berbahasa Indonesia</span>
            </span>
            <h1 className="mt-3 text-[clamp(1.5rem,7vw,1.875rem)] leading-tight sm:mt-4 font-extrabold tracking-tight text-[#141413] opacity-90 drop-shadow-xs sm:text-5xl">
              Belajar dari Nol sampai Lulus{" "}
              <span className="text-[#08665B]">JLPT N5–N1</span>,{" "}
              <span className="text-[#CC785C]"><span className="max-sm:whitespace-nowrap">JFT-Basic</span> SSW</span> &amp;{" "}
              <span className="text-[#08665B]">IM Japan</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#192741]/85 sm:text-base">
              Belajar menulis kanji di layar HP, dengarkan percakapan bahasa Jepang, dan coba simulasi ujian.
              Kalau ada yang belum kamu pahami, tanyakan langsung kepada AI Sensei.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-6">
              <SignUpButton mode="modal">
                <button
                  type="button"
                  className="inline-flex w-full justify-center sm:w-auto items-center gap-2 rounded-2xl bg-[#08665B] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#065249]"
                >
                  Daftar Gratis Sekarang →
                </button>
              </SignUpButton>
              <Link
                href="/#harga"
                className="inline-flex w-full justify-center sm:w-auto items-center gap-2 rounded-2xl border border-white/65 bg-white/55 px-5 py-3.5 text-sm font-bold text-[#141413] shadow-xs backdrop-blur-sm transition hover:border-[#CC785C] hover:bg-white/75"
              >
                Lihat Paket &amp; Harga
              </Link>
            </div>

            {/* Verified Stats Strip */}
            <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { val: "2.384", label: "Kanji dan urutan goresan" },
                { val: "8.999", label: "Kosakata dengan audio" },
                { val: "1.400 Soal", label: "Latihan JFT-Basic" },
                { val: "6 Bidang", label: "Persiapan Ujian SSW 1 & TG2" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-white/60 bg-white/55 p-3 shadow-xs backdrop-blur-sm"
                >
                  <div className="text-base font-black text-[#08665B] sm:text-lg">{s.val}</div>
                  <div className="mt-0.5 text-[10.5px] font-semibold text-[#192741]/75">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimeHero>
      )}

      <main className="mx-auto max-w-6xl space-y-16 px-4 py-10 sm:px-6 sm:py-14">
        {!pricingOnly && (
          <>

            {/* 3 JALUR BELAJAR */}
            <section id="jalur" className="space-y-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-xl">
                  <p className="text-xs font-bold tracking-wider text-[#A9583E] uppercase">
                    3 Jalur Terstruktur
                  </p>
                  <h2 className="mt-1 text-2xl font-bold text-[#141413]">
                    Pilih Jalur Sesuai Targetmu ke Jepang
                  </h2>
                </div>
                <div className="w-full max-w-md shrink-0">
                  <SamuraiSenseiCompanion variant="landing" />
                </div>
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
                    pembahasan lengkap, dan <strong>simulasi ujian 60 menit dengan lembar jawaban digital dan estimasi skor</strong>.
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
                    25 bab dasar, 16 sapaan sehari-hari, 24 kosakata keselamatan kerja{" "}
                    <strong>K3 &amp; 5S pabrik</strong>, 8 latihan melapor, memberi kabar, dan berkonsultasi di tempat kerja, dan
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
                    Minna I–II (bab 1–50), 8 paket latihan ulang berisi 160 soal, {BUNPOU_TOTAL} pola tata bahasa, 289
                    Bank Soal, serta <strong>Simulasi JLPT Sesuai Format Ujian N5–N1 (Skor 180)</strong>.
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
                    title: "Simulasi ujian dengan batas waktu",
                    desc: "Isi lembar jawaban digital dan tandai soal yang masih membuatmu ragu. Estimasi skor simulasi mencapai 250 poin untuk JFT-Basic dan 180 poin untuk JLPT. Skor latihan ini bukan hasil ujian resmi.",
                  },
                  {
                    icon: Volume2,
                    title: "Latihan menyimak dengan teks percakapan",
                    desc: "Dengarkan percakapan tanpa melihat teks saat ujian. Setelah selesai, baca teksnya untuk memeriksa bagian yang terlewat.",
                  },
                  {
                    icon: PenTool,
                    title: "Belajar menulis kanji langsung di layar HP",
                    desc: "Ikuti urutan goresan untuk menulis 2.384 kanji di HP atau tablet. Kamu juga bisa memindai kanji dari foto.",
                  },
                  {
                    icon: Cpu,
                    title: "AI Sensei (Tutor 24 Jam)",
                    desc: "Tanya pola kalimat, bedah perbedaan kosakata, dan latihan percakapan kerja Jepang kapan saja.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Pelajari kembali kesalahanmu",
                    desc: "Soal yang kamu jawab salah otomatis masuk ke daftar latihan ulang. Progres dan skor terbaikmu tersimpan di akun yang sama di semua perangkat.",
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

            {/* TENTANG PENDIRI */}
            <section
              id="tentang-pendiri"
              className="rounded-3xl border border-[#E6DFD8] bg-white p-6 shadow-xs sm:p-8"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-xl space-y-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#08665B]/12 px-3 py-1 text-xs font-bold text-[#08665B]">
                    <Award className="h-3.5 w-3.5" /> Dibangun oleh Praktisi Langsung di Jepang
                  </span>
                  <h2 className="text-2xl font-bold text-[#141413] sm:text-3xl">
                    Andriyanto
                  </h2>
                  <p className="text-xs font-bold text-[#A9583E]">
                    Alumni IM Japan · Pemegang Tokutei Ginou 2 (Aichi, Jepang) · Applied AI &amp; Software Engineer
                  </p>
                  <p className="text-sm leading-relaxed text-[#192741]/80">
                    Berawal dari program magang industri <strong>IM Japan (3 tahun)</strong> hingga
                    menembus <strong>Tokutei Ginou 2 (TG2)</strong> di Tahara, Aichi, Jepang,
                    platform ini lahir dari pengalaman nyata menghadapi sulitnya belajar kanji,
                    JFT-Basic, dan ujian SSW sambil bekerja penuh waktu.
                  </p>
                  <p className="text-xs leading-relaxed text-[#192741]/70">
                    Dirancang agar pembelajar Indonesia dan LPK memiliki sistem belajar terarah,
                    terukur, dan modern — bukan sekadar kumpulan teori.
                  </p>
                </div>

                <div className="grid flex-1 gap-3 sm:grid-cols-2">
                  {[
                    {
                      icon: Plane,
                      title: "Alumni IM Japan & Tokutei Ginou 2",
                      desc: "3 tahun magang di Jepang dan saat ini berkarier sebagai pemegang TG2 di Aichi, Jepang.",
                    },
                    {
                      icon: Cpu,
                      title: "B.Sc. Computer Engineering",
                      desc: "Lulusan Teknik Komputer (Utel University) dengan fokus arsitektur web dan penjaminan kualitas sistem.",
                    },
                    {
                      icon: GraduationCap,
                      title: "S1 Ekonomi Pembangunan (UT)",
                      desc: "Lulusan Ekonomi Pembangunan (Universitas Terbuka) dengan fokus pada ekosistem digital yang terjangkau.",
                    },
                    {
                      icon: Sparkles,
                      title: "Praktisi Applied AI",
                      desc: "Berpengalaman mengevaluasi dan membangun sistem AI terapan (AgriSensa & KikuLog) untuk kebutuhan belajar dan kerja nyata.",
                    },
                  ].map((cred) => {
                    const CredIcon = cred.icon;
                    return (
                      <div
                        key={cred.title}
                        className="rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-4"
                      >
                        <CredIcon className="h-4 w-4 text-[#08665B]" />
                        <h3 className="mt-2 text-xs font-bold text-[#141413]">{cred.title}</h3>
                        <p className="mt-1 text-[11px] leading-relaxed text-[#192741]/70">
                          {cred.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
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
