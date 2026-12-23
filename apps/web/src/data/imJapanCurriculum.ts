import { IM_CHAPTERS_A } from "@/data/imJapanChaptersA";
import { IM_CHAPTERS_B } from "@/data/imJapanChaptersB";
import type { ImKyoukashoChapter, ImPhaseGroup, ImQuizQuestion } from "@/types/imJapan";

export const IM_JAPAN_CHAPTERS: ImKyoukashoChapter[] = [
  ...IM_CHAPTERS_A,
  ...IM_CHAPTERS_B,
];

export const IM_PHASE_GROUPS: ImPhaseGroup[] = [
  "Tahap 1: Dasar & Asrama (Bab 1–5)",
  "Tahap 2: Aktivitas & Sifat (Bab 6–10)",
  "Tahap 3: Instruksi & Aturan Kerja (Bab 11–15)",
  "Tahap 4: Kewajiban & Pengalaman (Bab 16–20)",
  "Tahap 5: Laporan & Siap Berangkat (Bab 21–25)",
];

export const IM_FUKUSHUU_QUIZ: ImQuizQuestion[] = [
  {
    id: "fuk-1",
    prompt: "Salam yang WAJIB diucapkan saat masuk ruang kantor/pengawas sambil mengetuk pintu adalah...",
    options: ["いってきます", "失礼します (Shitsurei shimasu)", "ごちそうさまでした", "おやすみなさい"],
    answerIndex: 1,
    explanationId: "失礼します (permisi) diucapkan saat masuk/keluar ruangan atasan atau kantor.",
  },
  {
    id: "fuk-2",
    prompt: "Arti rambu K3「立入禁止 (たちいりきんし)」di pabrik adalah...",
    options: ["Pintu darurat", "Dilarang merokok", "Dilarang masuk", "Wajib pakai helm"],
    answerIndex: 2,
    explanationId: "立入禁止 berarti area terlarang / dilarang masuk bagi yang tidak berkepentingan.",
  },
  {
    id: "fuk-3",
    prompt: "Dalam prinsip HORENSO (報告・連絡・相談), arti dari「相談 (そうだん)」adalah...",
    options: ["Melapor hasil selesai", "Menghubungi saat terlambat", "Berkonsultasi saat ragu/ada masalah", "Membersihkan tempat kerja"],
    answerIndex: 2,
    explanationId: "Houkoku = Lapor, Renraku = Kontak/Kabar, Soudan = Konsultasi.",
  },
  {
    id: "fuk-4",
    prompt: "Pilih kalimat yang benar untuk: 'Setelah mematikan daya listrik, bersihkan mesin.'",
    options: [
      "電源を 切るまえに、機械を 掃除します。",
      "電源を 切ってから、機械を 掃除します。",
      "電源を 切っても、機械を 掃除します。",
      "電源を 切らなければ、機械を 掃除します。",
    ],
    answerIndex: 1,
    explanationId: "Vてから menyatakan urutan 'setelah selesai V1, baru V2'.",
  },
  {
    id: "fuk-5",
    prompt: "Apa yang harus kamu ucapkan jika tidak paham instruksi atasan?",
    options: [
      "はい、わかりました (pura-pura paham)",
      "すみません、もう一度お願いします。",
      "お先に失礼します。",
      "いただきます。",
    ],
    answerIndex: 1,
    explanationId: "Jangan pernah pura-pura paham! Minta ulangi dengan sopan: すみません、もう一度お願いします。",
  },
  {
    id: "fuk-6",
    prompt: "Nomor darurat Ambulans & Pemadam Kebakaran di Jepang adalah...",
    options: ["110", "112", "119", "911"],
    answerIndex: 2,
    explanationId: "Di Jepang: Polisi = 110, Ambulans & Pemadam Kebakaran = 119.",
  },
  {
    id: "fuk-7",
    prompt: "Lengkapi: 工場では 安全靴を（　）なければ なりません。",
    options: ["履き", "履く", "履か", "履いて"],
    answerIndex: 2,
    explanationId: "Bentuk-nai dari 履きます (gol. 1) adalah 履かない → 履かなければなりません (harus memakai).",
  },
  {
    id: "fuk-8",
    prompt: "Arti dari「不良品 (ふりょうひん)」di lini produksi adalah...",
    options: ["Produk unggulan", "Produk cacat / reject", "Barang baru datang", "Alat pelindung diri"],
    answerIndex: 1,
    explanationId: "不良品 berarti barang cacat/reject yang harus segera dipisahkan dan dilaporkan.",
  },
  {
    id: "fuk-9",
    prompt: "Dalam 5S Jepang,「整頓 (せいとん)」berarti...",
    options: ["Membuang barang tidak perlu", "Menata rapi di tempat yang ditentukan", "Menyapu lantai", "Apel pagi"],
    answerIndex: 1,
    explanationId: "Seiri = Ringkas, Seiton = Rapi (meletakkan barang pada tempatnya), Seisou = Resik.",
  },
  {
    id: "fuk-10",
    prompt: "Lengkapi kalimat izin: すみません、ここで 休んで（　）いいですか。",
    options: ["は", "も", "が", "を"],
    answerIndex: 1,
    explanationId: "Pola meminta izin adalah Vて + も いいですか.",
  },
  {
    id: "fuk-11",
    prompt: "Satuan hitung untuk 3 unit mesin (機械が 3___ あります) adalah...",
    options: ["3枚 (まい)", "3本 (ほん)", "3台 (だい)", "3人 (にん)"],
    answerIndex: 2,
    explanationId: "〜台 (dai) digunakan untuk menghitung mesin, kendaraan, atau perangkat elektronik.",
  },
  {
    id: "fuk-12",
    prompt: "Kalimat「終わったら、報告して ください」berarti...",
    options: ["Kalau sudah selesai, tolong laporkan", "Jangan melapor dulu", "Sebelum selesai, laporkan", "Meskipun belum selesai, pulanglah"],
    answerIndex: 0,
    explanationId: "Vたら (終わったら) berarti 'kalau / setelah selesai'.",
  },
];
