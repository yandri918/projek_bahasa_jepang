export type PlanTier = "free" | "pro_jlpt" | "siap_kerja" | "lpk";

export interface BillingPlan {
  id: string;
  tier: Exclude<PlanTier, "free">;
  name: string;
  shortLabel: string;
  amountIdr: number;
  durationDays: number;
  periodLabel: string;
}

export const BILLING_PLANS: readonly BillingPlan[] = [
  {
    id: "pro_jlpt_monthly",
    tier: "pro_jlpt",
    name: "Pro JLPT (Pemula – N1) · 1 Bulan",
    shortLabel: "Pro JLPT 1 Bln",
    amountIdr: 99_000,
    durationDays: 30,
    periodLabel: "30 hari",
  },
  {
    id: "pro_jlpt_quarterly",
    tier: "pro_jlpt",
    name: "Pro JLPT (Pemula – N1) · 3 Bulan",
    shortLabel: "Pro JLPT 3 Bln (Hemat)",
    amountIdr: 249_000,
    durationDays: 90,
    periodLabel: "90 hari",
  },
  {
    id: "siap_kerja_monthly",
    tier: "siap_kerja",
    name: "Siap Kerja Jepang (SSW & IM Japan) · 1 Bulan",
    shortLabel: "Siap Kerja 1 Bln",
    amountIdr: 149_000,
    durationDays: 30,
    periodLabel: "30 hari",
  },
  {
    id: "siap_kerja_4m",
    tier: "siap_kerja",
    name: "Paket Intensif Persiapan Ujian (4 Bulan)",
    shortLabel: "Siap Kerja 4 Bln (Hemat)",
    amountIdr: 449_000,
    durationDays: 120,
    periodLabel: "120 hari",
  },
  {
    id: "lpk_monthly",
    tier: "lpk",
    name: "Paket LPK / Sekolah (hingga 30 siswa) · 1 Bulan",
    shortLabel: "Paket LPK 1 Bln",
    amountIdr: 1_490_000,
    durationDays: 30,
    periodLabel: "30 hari",
  },
] as const;

export function getBillingPlanById(planId: string): BillingPlan | null {
  return BILLING_PLANS.find((p) => p.id === planId) ?? null;
}

export function getPlanTierLabel(tier: string): string {
  switch (tier) {
    case "pro_jlpt":
      return "Pro JLPT (N5–N1)";
    case "siap_kerja":
      return "Siap Kerja Jepang (SSW & IM Japan)";
    case "lpk":
      return "Paket LPK / Sekolah (B2B)";
    default:
      return "Gratis";
  }
}
