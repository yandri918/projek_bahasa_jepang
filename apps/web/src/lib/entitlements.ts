import type { PlanTier } from "./billingPlans";

export function isPaywallEnabled(): boolean {
  return process.env.NEXT_PUBLIC_PAYWALL_ENABLED?.trim().toLowerCase() === "true";
}

export const TIER_RANK: Record<PlanTier, number> = {
  free: 0,
  pro_jlpt: 1,
  siap_kerja: 2,
  lpk: 3,
};

export interface UserEntitlement {
  plan: PlanTier;
  isActive: boolean;
  isAdmin: boolean;
}

export interface RoutePaywallRule {
  pathPrefix: string;
  requiredTier: Exclude<PlanTier, "free">;
  title: string;
  subtitle: string;
  highlights: readonly string[];
  primaryPlanId: string;
  primaryLabel: string;
  secondaryPlanId?: string;
  secondaryLabel?: string;
}

export const ROUTE_PAYWALL_RULES: readonly RoutePaywallRule[] = [
  {
    pathPrefix: "/lanjutan",
    requiredTier: "pro_jlpt",
    title: "Paket Lanjutan · Minna no Nihongo II (Bab 26–50)",
    subtitle: "Buka seluruh materi Minna II, perubahan kata kerja, Keigo, dan latihan pengulangan lengkap.",
    highlights: [
      "25 Bab Minna no Nihongo II lengkap dengan penjelasan bahasa Indonesia",
      "Paket Ujian Fukushuu + audio & pembahasan rinci",
      "Termasuk latihan menulis 2.384 kanji, pengulangan 10.031 kosakata, dan simulasi JLPT N5–N1",
    ],
    primaryPlanId: "pro_jlpt_monthly",
    primaryLabel: "Aktifkan Pro JLPT · Rp 99.000/bln",
    secondaryPlanId: "pro_jlpt_quarterly",
    secondaryLabel: "Hemat 3 Bulan · Rp 249.000",
  },
  {
    pathPrefix: "/simulasi",
    requiredTier: "pro_jlpt",
    title: "Simulasi JLPT Sesuai Format Ujian N5–N1 (Skor 180)",
    subtitle: "Latihan ujian JLPT realistis lengkap dengan timer, Lembar Jawab Digital, dan audio Menyimak.",
    highlights: [
      "Tryout lengkap JLPT N5, N4, N3, N2, dan N1 (skala 180 poin)",
      "Latihan menyimak (Choukai) dengan teks percakapan dan pembahasan",
      "Riwayat skor terbaik tersinkron ke cloud lintas perangkat",
    ],
    primaryPlanId: "pro_jlpt_monthly",
    primaryLabel: "Aktifkan Pro JLPT · Rp 99.000/bln",
    secondaryPlanId: "pro_jlpt_quarterly",
    secondaryLabel: "Hemat 3 Bulan · Rp 249.000",
  },
  {
    pathPrefix: "/ssw",
    requiredTier: "siap_kerja",
    title: "Modul SSW / Tokutei Ginou (6 Bidang + TG2)",
    subtitle: "Persiapan ujian keterampilan kerja Jepang paling lengkap berbahasa Jepang berfurigana & Indonesia.",
    highlights: [
      "6 Bidang SSW 1: Kaigo, Pertanian, Peternakan, Pengolahan Makanan, Restoran & Perhotelan",
      "1.000+ soal dalam dua bahasa dengan panduan baca kanji + 3.188 latihan tambahan & 20 kalkulator teknis",
      "Termasuk SSW 2 (TG2) 500 soal, PDF resmi pemerintah Jepang & semua fitur Pro JLPT",
    ],
    primaryPlanId: "siap_kerja_monthly",
    primaryLabel: "Aktifkan Siap Kerja · Rp 149.000/bln",
    secondaryPlanId: "siap_kerja_4m",
    secondaryLabel: "Paket Intensif Persiapan Ujian 4 Bulan · Rp 449.000",
  },
  {
    pathPrefix: "/jft-basic",
    requiredTier: "siap_kerja",
    title: "JFT-Basic A2 & Simulasi Ujian 250 Poin",
    subtitle: "Jalur cepat lulus JFT-Basic A2 sebagai syarat bahasa kerja Tokutei Ginou (SSW).",
    highlights: [
      "Tes Diagnostik → Rekomendasi otomatis ke 36 Bab Irodori A2",
      "Bank 1.000+ soal (40 paket terstruktur) + Latihan Adaptif 16 kompetensi",
      "Simulasi ujian 60 menit dengan latihan menyimak (target 200/250)",
    ],
    primaryPlanId: "siap_kerja_monthly",
    primaryLabel: "Aktifkan Siap Kerja · Rp 149.000/bln",
    secondaryPlanId: "siap_kerja_4m",
    secondaryLabel: "Paket Intensif Persiapan Ujian 4 Bulan · Rp 449.000",
  },
  {
    pathPrefix: "/im-japan",
    requiredTier: "siap_kerja",
    title: "Persiapan Seleksi IM Japan Lengkap",
    subtitle: "Dari Kyoukasho 25 Bab hingga latihan seleksi Matematika, Fisik, Wawancara & Psikotes.",
    highlights: [
      "25 Bab Kyoukasho IM Japan + Aisatsu + K3/5S pabrik + Horenso",
      "Latihan tes Matematika, kebugaran fisik, dan 7 jenis latihan psikotes",
      "Simulasi wawancara bilingual dengan umpan balik AI Sensei",
    ],
    primaryPlanId: "siap_kerja_monthly",
    primaryLabel: "Aktifkan Siap Kerja · Rp 149.000/bln",
    secondaryPlanId: "siap_kerja_4m",
    secondaryLabel: "Paket Intensif Persiapan Ujian 4 Bulan · Rp 449.000",
  },
  {
    pathPrefix: "/karier",
    requiredTier: "siap_kerja",
    title: "Alat Karier Kerja Jepang (Wawancara & Keigo)",
    subtitle: "Latihan mensetsu, penyusunan Rirekisho, dan bahasa sopan dunia kerja Jepang.",
    highlights: [
      "Simulasi wawancara kerja (Mensetsu) & latihan Keigo praktis",
      "Panduan Rirekisho & etika kerja Jepang siap pakai",
      "Termasuk akses penuh SSW 6 bidang, simulasi JFT-Basic dan IM Japan",
    ],
    primaryPlanId: "siap_kerja_monthly",
    primaryLabel: "Aktifkan Siap Kerja · Rp 149.000/bln",
    secondaryPlanId: "siap_kerja_4m",
    secondaryLabel: "Paket Intensif Persiapan Ujian 4 Bulan · Rp 449.000",
  },
  {
    pathPrefix: "/kk-jepang",
    requiredTier: "siap_kerja",
    title: "Generator Dokumen Resmi Visa & Imigrasi Jepang",
    subtitle: "Bantu susun paket dokumen Tokutei Ginou dan perpanjangan visa Jepang secara terstruktur.",
    highlights: [
      "Generator formulir paket dokumen Tokutei Ginou (ISA)",
      "Generator dokumen perpanjangan izin tinggal (TG Renewal)",
      "Termasuk akses penuh SSW 6 bidang, simulasi JFT-Basic dan IM Japan",
    ],
    primaryPlanId: "siap_kerja_monthly",
    primaryLabel: "Aktifkan Siap Kerja · Rp 149.000/bln",
    secondaryPlanId: "siap_kerja_4m",
    secondaryLabel: "Paket Intensif Persiapan Ujian 4 Bulan · Rp 449.000",
  },
  {
    pathPrefix: "/lpk",
    requiredTier: "lpk",
    title: "Beranda Kelas LPK dan Sekolah",
    subtitle: "Kelola hingga 30 siswa per angkatan: tugas, ulangan harian, rapor berbobot, dan sertifikat digital.",
    highlights: [
      "Alur kelas terstruktur Minna I–II (Bab 1–50) → Fokus JFT-Basic A2",
      "Buat PR dan ulangan harian berisi 20 soal untuk dikerjakan online atau dicetak",
      "Input nilai & catatan Sensei, ekspor CSV, dan Sertifikat Digital resmi",
    ],
    primaryPlanId: "lpk_monthly",
    primaryLabel: "Aktifkan Paket LPK · Rp 1.490.000/bln",
  },
] as const;

export function normalizePlanTier(plan: string | null | undefined): PlanTier {
  if (plan === "pro_jlpt" || plan === "siap_kerja" || plan === "lpk") {
    return plan;
  }
  return "free";
}

export function hasTierAccess(
  entitlement: UserEntitlement,
  requiredTier: PlanTier
): boolean {
  if (requiredTier === "free") return true;
  if (entitlement.isAdmin) return true;
  if (!entitlement.isActive) return false;
  return TIER_RANK[entitlement.plan] >= TIER_RANK[requiredTier];
}

export function getRoutePaywallRule(pathname: string | null | undefined): RoutePaywallRule | null {
  if (!pathname) return null;
  return (
    ROUTE_PAYWALL_RULES.find(
      (rule) => pathname === rule.pathPrefix || pathname.startsWith(`${rule.pathPrefix}/`)
    ) ?? null
  );
}

export function getAiDailyLimit(entitlement: UserEntitlement): number {
  if (entitlement.isAdmin) return 500;
  if (!entitlement.isActive) return 3;
  switch (entitlement.plan) {
    case "pro_jlpt":
      return 40;
    case "siap_kerja":
    case "lpk":
      return 150;
    default:
      return 3;
  }
}
