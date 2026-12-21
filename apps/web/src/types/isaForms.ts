export type IsaFormCode =
  | "1-3"
  | "1-5"
  | "1-6"
  | "1-7"
  | "1-8"
  | "1-10"
  | "1-16"
  | "1-17"
  | "1-24"
  | "5-7"
  | "5-8";

export interface IsaFormMeta {
  code: IsaFormCode;
  refJa: string;
  titleJa: string;
  titleId: string;
  shortDesc: string;
}

export const ISA_MISSING_FORMS: IsaFormMeta[] = [
  {
    code: "1-3",
    refJa: "参考様式第1-3号 (+別紙)",
    titleJa: "健康診断個人票・受診者の申告書",
    titleId: "Lembar Pemeriksaan Kesehatan & Laporan Pemohon",
    shortDesc: "Medical checkup (auto BMI, lab, rontgen) + surat pernyataan riwayat medis.",
  },
  {
    code: "1-5",
    refJa: "参考様式第1-5号",
    titleJa: "特定技能雇用契約書",
    titleId: "Perjanjian Kerja Pekerja Berketerampilan Khusus",
    shortDesc: "Kontrak kerja resmi dwibahasa JP–ID antara perusahaan penerima (甲) & pekerja (乙).",
  },
  {
    code: "1-6",
    refJa: "参考様式第1-6号 (+別紙)",
    titleJa: "雇用条件書・賃金の支払",
    titleId: "Syarat Kerja & Rincian Pembayaran Gaji",
    shortDesc: "Periode kerja, jam kerja, cuti, asuransi + lampiran kalkulator gaji bersih.",
  },
  {
    code: "1-7",
    refJa: "参考様式第1-7号",
    titleJa: "事前ガイダンスの確認書",
    titleId: "Surat Konfirmasi Panduan Awal",
    shortDesc: "9 poin panduan pra-keberangkatan (biaya, larangan denda, penjemputan, hunian).",
  },
  {
    code: "1-8",
    refJa: "参考様式第1-8号",
    titleJa: "支払費用の同意書及び明細書",
    titleId: "Persetujuan Pembayaran Biaya & Rincian",
    shortDesc: "Tabel rincian biaya yang dibayar di negara asal (Rp + konversi Yen).",
  },
  {
    code: "1-10",
    refJa: "参考様式第1-10号",
    titleJa: "技能移転に係る申告書",
    titleId: "Surat Pernyataan Transfer Keterampilan",
    shortDesc: "Pernyataan transfer keahlian ke negara asal (khusus eks-magang).",
  },
  {
    code: "1-16",
    refJa: "参考様式第1-16号",
    titleJa: "雇用の経緯に係る説明書",
    titleId: "Penjelasan Detail Rekrutmen Kerja",
    shortDesc: "Keterangan ada/tidaknya agen tenaga kerja domestik Jepang & agen luar negeri.",
  },
  {
    code: "1-17",
    refJa: "参考様式第1-17号",
    titleJa: "1号特定技能外国人支援計画書",
    titleId: "Rencana Bantuan Pekerja TG-1 (9 Poin Bantuan)",
    shortDesc: "Rencana dukungan resmi TSK/perusahaan (penjemputan, hunian, konsultasi, dll.).",
  },
  {
    code: "1-24",
    refJa: "参考様式第1-24号",
    titleJa: "通算在留期間に係る誓約書",
    titleId: "Surat Pernyataan Total Masa Tinggal (5 Tahun)",
    shortDesc: "Pernyataan pulang jika total masa tinggal TG-1 mencapai 5 tahun.",
  },
  {
    code: "5-7",
    refJa: "参考様式第5-7号",
    titleJa: "報酬支払証明書",
    titleId: "Surat Keterangan Pembayaran Gaji",
    shortDesc: "Bukti pembayaran gaji bulanan (total kotor, bersih/tunai, tanggal bayar).",
  },
  {
    code: "5-8",
    refJa: "参考様式第5-8号",
    titleJa: "生活オリエンテーションの確認書",
    titleId: "Surat Konfirmasi Orientasi Kehidupan",
    shortDesc: "Konfirmasi 6 poin orientasi kehidupan di Jepang setelah kedatangan.",
  },
];

export interface IsaSharedProfile {
  visaType: "tg1" | "tg2";
  workerName: string;
  gender: "male" | "female";
  birthDate: string;
  nationalityJa: string;
  nationalityId: string;
  residenceCardNo: string;
  companyNameJa: string;
  companyNameRomaji: string;
  companyAddressJa: string;
  companyAddressRomaji: string;
  companyPhone: string;
  representativeJa: string;
  representativeRomaji: string;
  tskNameJa: string;
  tskNameRomaji: string;
  tskRegNo: string;
  tskAddressJa: string;
  tskPhone: string;
  picNameJa: string;
  picNameRomaji: string;
  picTitleJa: string;
  picTitleId: string;
  docDate: string;
}

export interface Form13Data {
  examDate: string;
  age: string;
  workHistory: string;
  pastMedical: string;
  subjectiveSymptoms: string;
  objectiveSymptoms: string;
  heightCm: string;
  weightKg: string;
  waistCm: string;
  visionRight: string;
  visionLeft: string;
  hearingNormal: boolean;
  bloodPressure: string;
  hemoglobin: string;
  rbc: string;
  got: string;
  gpt: string;
  gammaGtp: string;
  ldl: string;
  hdl: string;
  triglyceride: string;
  bloodSugar: string;
  urineGlucose: string;
  urineProtein: string;
  ecg: string;
  xrayDate: string;
  xrayFinding: string;
  doctorDiagnosis: string;
  remarks: string;
}

export interface Form16Data {
  contractTermType: "fixed" | "indefinite";
  startDate: string;
  endDate: string;
  entryDate: string;
  renewalType: "auto" | "possible" | "none";
  fieldJa: string;
  fieldId: string;
  categoryJa: string;
  categoryId: string;
  supervisoryDutiesJa: string;
  workStart: string;
  workEnd: string;
  dailyHours: string;
  breakMin: string;
  weeklyHours: string;
  monthlyHours: string;
  annualHours: string;
  weeklyDays: string;
  monthlyDays: string;
  annualDays: string;
  overtimeAllowed: boolean;
  holidaysDesc: string;
  annualHolidays: string;
  paidLeaveDays: string;
  baseSalaryYen: number;
  hourlyEquivYen: number;
  allowanceNameJa: string;
  allowanceNameId: string;
  allowanceYen: number;
  taxDeductionYen: number;
  socialInsYen: number;
  empInsYen: number;
  foodYen: number;
  housingYen: number;
  utilityYen: number;
  payCutoff: string;
  payDay: string;
  payMethod: "bank" | "cash";
  resignNoticeDays: string;
  hasKouseiNenkin: boolean;
  hasKenkoHoken: boolean;
  hasKoyoHoken: boolean;
  hasRosaiHoken: boolean;
  hasKokuminNenkin: boolean;
  hasKokuminKenko: boolean;
}

export interface Form17Data {
  sessionDate: string;
  startTime: string;
  endTime: string;
}

export interface FeeRow {
  orgName: string;
  itemName: string;
  payDate: string;
  localAmount: string;
  yenAmount: number;
}

export interface Form18Data {
  rows: FeeRow[];
}

export interface Form110Data {
  skillJa: string;
  skillId: string;
}

export interface Form116Data {
  hasDomesticAgency: boolean;
  domesticAgencyName: string;
  domesticPermitNo: string;
  domesticAddress: string;
  domesticWorkerFee: string;
  domesticEmployerFee: string;
  hasOverseasAgency: boolean;
  overseasAgencyName: string;
  overseasCountry: string;
  overseasAddress: string;
  overseasWorkerFee: string;
}

export interface Form117Data {
  guidanceDate: string;
  arrivalAirportJa: string;
  arrivalAirportId: string;
  pickupMethodJa: string;
  pickupMethodId: string;
  housingAreaOk: boolean;
  roommatesCount: string;
  orientationDate: string;
  consultationPhone: string;
  consultationEmail: string;
  consultationHours: string;
  periodicInterviewMonths: string;
}

export interface Form57Data {
  payMonth: string;
  periodStart: string;
  periodEnd: string;
  grossYen: string;
  netCashYen: string;
  paidDate: string;
}

export interface Form58Data {
  sessionDate: string;
  startTime: string;
  endTime: string;
}

export function fmtJaDate(iso: string): string {
  if (!iso) return "____年 __月 __日";
  const p = iso.split("-");
  if (p.length !== 3) return iso;
  return `${p[0]}年 ${Number(p[1])}月 ${Number(p[2])}日`;
}

export function fmtIdDate(iso: string): string {
  if (!iso) return "Tgl __ Bln __ Thn ____";
  const p = iso.split("-");
  if (p.length !== 3) return iso;
  return `Tgl ${Number(p[2])} Bln ${Number(p[1])} Thn ${p[0]}`;
}

export function calcBmi(heightCm: string, weightKg: string): string {
  const h = Number(heightCm);
  const w = Number(weightKg);
  if (!h || !w || h <= 0) return "—";
  const m = h / 100;
  return (w / (m * m)).toFixed(1);
}
