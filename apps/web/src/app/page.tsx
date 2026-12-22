import Link from "next/link";
import { ArrowRight, BookMarked, Clock, Flame, PenTool, Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <div className="space-y-6">
      {/* Greeting Hero */}
      <section className="rounded-3xl border border-[#192741]/10 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#08665B]/10 px-3 py-1 text-xs font-semibold text-[#08665B]">
              <Flame className="h-3.5 w-3.5 text-[#E77960]" /> Sesi Harian Personal · JLPT N5–N1
            </span>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#192741] sm:text-3xl">
              Selamat datang! Lanjutkan belajar Jepang per level hari ini.
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#192741]/75">
              Semua materi Unit, Kotoba, Bunpou, dan Kanji kini terpadu per level (N5–N1) di Pusat
              Belajar. Progres tersimpan otomatis dan terhubung ke jadwal FSRS serta AI Sensei.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/belajar"
            className="inline-flex items-center gap-2 rounded-xl bg-[#08665B] px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#065249]"
          >
            Buka Pusat Belajar N5–N1 <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/belajar?mode=5min"
            className="inline-flex items-center gap-2 rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-5 py-3 text-sm font-semibold text-[#192741] transition hover:border-[#08665B]/40"
          >
            <Clock className="h-4 w-4 text-[#E77960]" /> Sesi Cepat 5 Menit
          </Link>
          <Link
            href="/tes-awal"
            className="inline-flex items-center gap-2 rounded-xl border border-[#08665B]/30 bg-white px-5 py-3 text-sm font-semibold text-[#08665B] transition hover:bg-[#08665B]/8"
          >
            Tes Awal (12 Soal)
          </Link>
        </div>
      </section>

      {/* Feature Cards Grid */}
      <section className="grid gap-4 md:grid-cols-3">
        <Link
          href="/bunpou"
          className="group rounded-2xl border border-[#192741]/10 bg-white p-5 shadow-sm transition hover:border-[#08665B]/40"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#08665B]/12 text-[#08665B]">
              <BookMarked className="h-5 w-5" />
            </div>
            <span className="rounded-full bg-[#FAF8F3] px-2.5 py-1 text-xs font-semibold text-[#192741]/70">
              JLPT N5–N1
            </span>
          </div>
          <h2 className="mt-4 text-lg font-bold text-[#192741] group-hover:text-[#08665B]">
            Bunpou (Tata Bahasa)
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#192741]/70">
            Rumus sambungan, contoh kalimat ber-furigana, pola pembanding, kuis cepat, dan koreksi
            kalimat oleh AI Sensei.
          </p>
          <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#08665B]">
            Buka Bunpou <ArrowRight className="h-3.5 w-3.5" />
          </div>
        </Link>
        <Link
          href="/kanji"
          className="group rounded-2xl border border-[#192741]/10 bg-white p-5 shadow-sm transition hover:border-[#08665B]/40"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E77960]/15 text-[#E77960]">
              <PenTool className="h-5 w-5" />
            </div>
            <span className="rounded-full bg-[#FAF8F3] px-2.5 py-1 text-xs font-semibold text-[#192741]/70">
              JLPT N5–N1
            </span>
          </div>
          <h2 className="mt-4 text-lg font-bold text-[#192741] group-hover:text-[#08665B]">
            Canvas Belajar Kanji + Bantuan AI
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#192741]/70">
            Latih menulis kanji dengan mode Tracing, Guided, dan Recall. Evaluasi urutan goresan
            KanjiVG berjalan instan di browser (0 biaya AI) + mnemonik dari AI Sensei.
          </p>
          <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#08665B]">
            Buka Kanji Canvas <ArrowRight className="h-3.5 w-3.5" />
          </div>
        </Link>

        <Link
          href="/sensei"
          className="group rounded-2xl border border-[#192741]/10 bg-white p-5 shadow-sm transition hover:border-[#08665B]/40"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#08665B]/12 text-[#08665B]">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="rounded-full bg-[#FAF8F3] px-2.5 py-1 text-xs font-semibold text-[#192741]/70">
              1-on-1 Tutor
            </span>
          </div>
          <h2 className="mt-4 text-lg font-bold text-[#192741] group-hover:text-[#08665B]">
            Tanya AI Sensei
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#192741]/70">
            Latihan dialog pendek atau tanyakan perbedaan pola kalimat dan kanji yang sering
            tertukar. Setiap koreksi dilengkapi penjelasan bahasa Indonesia dan rujukan materi.
          </p>
          <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#08665B]">
            Mulai Percakapan <ArrowRight className="h-3.5 w-3.5" />
          </div>
        </Link>
      </section>

      {/* Due Review Preview */}
      <section className="rounded-2xl border border-[#192741]/10 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#192741]">Kartu Jatuh Tempo (FSRS)</h2>
          <Link
            href="/kotoba"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#08665B] hover:underline"
          >
            Mulai Ulas Kotoba <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
          {[
            { ja: "図書館で読みます", sub: "Lokasi kegiatan (で)", tag: "U04 · N5" },
            { ja: "学校に行きます", sub: "Tujuan pergi (に)", tag: "U04 · N5" },
            { ja: "待 (まつ)", sub: "Menunggu · 9 goresan", tag: "Kanji · N4" },
          ].map((card) => (
            <div
              key={card.ja}
              className="rounded-xl border border-[#192741]/10 bg-[#FAF8F3] p-3.5"
            >
              <div className="text-[11px] font-semibold text-[#08665B]">{card.tag}</div>
              <div className="mt-1 text-base font-bold text-[#192741]">{card.ja}</div>
              <div className="mt-0.5 text-xs text-[#192741]/65">{card.sub}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
