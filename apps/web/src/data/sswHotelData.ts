import { HOTEL_BANK_ALL } from "./sswHotelBank";

export type HotelPackId = "hp1" | "hp2" | "hp3" | "hp4" | "hp5" | "hp6";

export interface HotelMetricRow {
  topic: string;
  standard: string;
  detail: string;
}

export interface HotelQuestion {
  id: string;
  packId: HotelPackId;
  subTopic: string;
  questionJa: string;
  questionId: string;
  options: Array<{ key: "A" | "B" | "C" | "D"; textJa: string; textId: string }>;
  correctKey: "A" | "B" | "C" | "D";
  explanationId: string;
}

export const HOTEL_EXAM_PACKS: Array<{
  id: HotelPackId;
  code: string;
  group: string;
  label: string;
  desc: string;
}> = [
  { id: "hp1", code: "Paket 1", group: "フロント業務", label: "Front Office, Reservasi & Check-in/out", desc: "Reservasi, daftar tamu, paspor asing, pembayaran, kunci & manajemen kamar" },
  { id: "hp2", code: "Paket 2", group: "接客・接遇", label: "Hospitality, Keigo Hotel & Komplain", desc: "Etika 3 sudut ojigi, keigo hotel, antar kamar, tamu khusus & penanganan keluhan" },
  { id: "hp3", code: "Paket 3", group: "客室・施設", label: "Housekeeping, Washitsu & Onsen", desc: "Pembersihan kamar, bed making, barang tertinggal, etika onsen & fasilitas gedung" },
  { id: "hp4", code: "Paket 4", group: "レストラン", label: "Layanan Restoran & Banquet Hotel", desc: "Prasmanan sarapan, kaiseki ryokan, table setting Barat, minuman & alergi" },
  { id: "hp5", code: "Paket 5", group: "企画・広報", label: "Perencanaan, Promosi & KPI Hotel", desc: "Tingkat hunian (稼働率), ADR, RevPAR, paket musiman, OTA & ulasan tamu" },
  { id: "hp6", code: "Paket 6", group: "安全・語彙", label: "Darurat, Hukum Penginapan & Kotoba JP", desc: "Evakuasi kebakaran/gempa, 旅館業法, privasi tamu & istilah Kanji CAIPT" },
];

export const HOTEL_KEY_METRICS: HotelMetricRow[] = [
  { topic: "5 Mata Uji Resmi CAIPT (宿泊業)", standard: "フロント・企画広報・接客・レストラン・安全衛生", detail: "Front Office, Perencanaan & Humas, Pelayanan/Hospitality, Restoran Hotel, serta Keselamatan & Hukum" },
  { topic: "Daftar Tamu Menginap (宿泊者名簿)", standard: "Wajib simpan 3 tahun (旅館業法)", detail: "Mencatat nama, alamat, pekerjaan; khusus tamu asing non-residen wajib fotokopi paspor & catat kewarganegaraan + nomor paspor" },
  { topic: "Rumus Tingkat Hunian (客室稼働率)", standard: "(Kamar Terjual ÷ Kamar Siap Jual) × 100%", detail: "Indikator utama performa penjualan kamar (Occupancy Rate / OCC)" },
  { topic: "ADR & RevPAR", standard: "ADR = Omzet Kamar ÷ Kamar Terjual", detail: "RevPAR = Omzet Kamar ÷ Total Kamar Siap Jual (atau ADR × Tingkat Hunian)" },
  { topic: "Status Kamar (ルームステータス)", standard: "VD · VC · OD · OC · OOO", detail: "Vacant Dirty, Vacant Clean, Occupied Dirty, Occupied Clean, dan Out of Order (rusak/perbaikan)" },
  { topic: "Barang Tertinggal (忘れ物 / 遺失物)", standard: "Catat tanggal, kamar, barang → simpan aman", detail: "Jangan langsung membuang; lapor atasan/front, konfirmasi privasi sebelum menghubungi tamu" },
  { topic: "Etika Masuk Kamar Tamu", standard: "Ketuk 3× + salam → tunggu respons", detail: "Saat membersihkan kamar kosong/occupied, ketuk perlahan 3 kali, ucapkan salam, dan jaga pintu terbuka dengan ganjal saat membersihkan" },
  { topic: "Tipe Kamar & Tarif", standard: "素泊まり · B&B · 一泊二食 (Half Board)", detail: "素泊まり (kamar saja), B&B (kamar + sarapan), 一泊二食 (kamar + makan malam & sarapan khas ryokan)" },
  { topic: "Etika Pemandian Umum (大浴場/温泉)", standard: "Bilas badan dulu · Handuk jangan masuk air", detail: "Tamu wajib mencuci badan sebelum berendam, ikat rambut panjang, tidak memakai baju renang, dan handuk kecil ditaruh di kepala/pinggir" },
  { topic: "Keselamatan Kebakaran & Gempa", standard: "JANGAN pakai lift · Arahkan ke tangga darurat", detail: "Prioritas utama menyelamatkan nyawa tamu, padamkan api awal jika aman, dan pandu lewat 非常口 (pintu darurat)" },
  { topic: "Privasi Tamu (個人情報保護)", standard: "Dilarang menyebut nomor kamar keras-keras", detail: "Saat check-in tunjuk nomor kamar di kartu tanpa mengucapkannya keras; jangan beri info tamu ke pihak luar tanpa izin" },
  { topic: "Standar Kelulusan CAIPT", standard: "Minimal 65% (Ujian Tulis + Praktik)", detail: "Ujian SSW 1 Perhotelan menguji pengetahuan tertulis (CBT) dan skenario pelayanan pelanggan" },
];

export const HOTEL_CBT_QUESTIONS: HotelQuestion[] = HOTEL_BANK_ALL;
