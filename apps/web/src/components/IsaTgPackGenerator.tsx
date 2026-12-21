"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, FileText, Plus, Printer, Trash2, Wand2 } from "lucide-react";
import {
  ISA_MISSING_FORMS,
  type Form110Data,
  type Form116Data,
  type Form117Data,
  type Form13Data,
  type Form16Data,
  type Form17Data,
  type Form18Data,
  type Form57Data,
  type Form58Data,
  type IsaFormCode,
  type IsaSharedProfile,
} from "@/types/isaForms";
import {
  PrintForm13,
  PrintForm15,
  PrintForm16,
  PrintForm17,
} from "@/components/isa/IsaPrintBatchA";
import {
  PrintForm110,
  PrintForm116,
  PrintForm117,
  PrintForm124,
  PrintForm18,
  PrintForm57,
  PrintForm58,
} from "@/components/isa/IsaPrintBatchB";

const TODAY = new Date().toISOString().slice(0, 10);

export function IsaTgPackGenerator() {
  const [activeForm, setActiveForm] = useState<IsaFormCode>("1-3");

  const [profile, setProfile] = useState<IsaSharedProfile>({
    visaType: "tg1",
    workerName: "",
    gender: "male",
    birthDate: "",
    nationalityJa: "インドネシア",
    nationalityId: "Indonesia",
    residenceCardNo: "",
    companyNameJa: "",
    companyNameRomaji: "",
    companyAddressJa: "",
    companyAddressRomaji: "",
    companyPhone: "",
    representativeJa: "",
    representativeRomaji: "",
    tskNameJa: "",
    tskNameRomaji: "",
    tskRegNo: "",
    tskAddressJa: "",
    tskPhone: "",
    picNameJa: "",
    picNameRomaji: "",
    picTitleJa: "担当者",
    picTitleId: "PIC Bantuan",
    docDate: TODAY,
  });

  const [f13, setF13] = useState<Form13Data>({
    examDate: TODAY,
    age: "",
    workHistory: "",
    pastMedical: "なし",
    subjectiveSymptoms: "なし",
    objectiveSymptoms: "なし",
    heightCm: "168",
    weightKg: "62",
    waistCm: "78",
    visionRight: "1.0",
    visionLeft: "1.0",
    hearingNormal: true,
    bloodPressure: "120 / 80",
    hemoglobin: "14.5",
    rbc: "480",
    got: "22",
    gpt: "24",
    gammaGtp: "28",
    ldl: "105",
    hdl: "55",
    triglyceride: "95",
    bloodSugar: "90",
    urineGlucose: "(-)",
    urineProtein: "(-)",
    ecg: "異常なし",
    xrayDate: TODAY,
    xrayFinding: "異常なし (Normal / Non-TBC)",
    doctorDiagnosis: "異常なし (Sehat untuk bekerja di Jepang)",
    remarks: "",
  });

  const [f16, setF16] = useState<Form16Data>({
    contractTermType: "fixed",
    startDate: TODAY,
    endDate: "",
    entryDate: TODAY,
    renewalType: "auto",
    fieldJa: "耕種農業全般",
    fieldId: "Pertanian",
    categoryJa: "畑作・野菜",
    categoryId: "Ladang / Sayuran",
    supervisoryDutiesJa: "複数作業員への作業指示・工程管理・安全衛生指導",
    workStart: "08:00",
    workEnd: "16:30",
    dailyHours: "7.0",
    breakMin: "90",
    weeklyHours: "40",
    monthlyHours: "160",
    annualHours: "1920",
    weeklyDays: "5",
    monthlyDays: "20",
    annualDays: "240",
    overtimeAllowed: true,
    holidaysDesc: "毎週日曜日、国民の祝日",
    annualHolidays: "125",
    paidLeaveDays: "10",
    baseSalaryYen: 180000,
    hourlyEquivYen: 1125,
    allowanceNameJa: "皆勤手当",
    allowanceNameId: "Tunjangan tidak pernah absen",
    allowanceYen: 5000,
    taxDeductionYen: 8000,
    socialInsYen: 25000,
    empInsYen: 1000,
    foodYen: 0,
    housingYen: 15000,
    utilityYen: 5000,
    payCutoff: "毎月末日",
    payDay: "翌月末日",
    payMethod: "bank",
    resignNoticeDays: "30",
    hasKouseiNenkin: true,
    hasKenkoHoken: true,
    hasKoyoHoken: true,
    hasRosaiHoken: true,
    hasKokuminNenkin: false,
    hasKokuminKenko: false,
  });

  const [f17, setF17] = useState<Form17Data>({
    sessionDate: TODAY,
    startTime: "09:00",
    endTime: "12:00",
  });

  const [f18, setF18] = useState<Form18Data>({
    rows: [
      {
        orgName: "",
        itemName: "コンサルティング料 / Biaya Proses",
        payDate: TODAY,
        localAmount: "Rp 12.500.000",
        yenAmount: 120000,
      },
    ],
  });

  const [f110, setF110] = useState<Form110Data>({
    skillJa: "耕種農業（野菜栽培・管理）",
    skillId: "Pertanian (Budidaya dan Manajemen Sayuran)",
  });

  const [f116, setF116] = useState<Form116Data>({
    hasDomesticAgency: false,
    domesticAgencyName: "",
    domesticPermitNo: "",
    domesticAddress: "",
    domesticWorkerFee: "0円",
    domesticEmployerFee: "",
    hasOverseasAgency: false,
    overseasAgencyName: "",
    overseasCountry: "インドネシア (Indonesia)",
    overseasAddress: "",
    overseasWorkerFee: "",
  });

  const [f117, setF117] = useState<Form117Data>({
    guidanceDate: TODAY,
    arrivalAirportJa: "東京羽田空港",
    arrivalAirportId: "Bandara Tokyo Haneda",
    pickupMethodJa: "社用車",
    pickupMethodId: "Mobil Perusahaan",
    housingAreaOk: true,
    roommatesCount: "2",
    orientationDate: TODAY,
    consultationPhone: "080-xxxx-xxxx",
    consultationEmail: "support@example.jp",
    consultationHours: "月〜日 8:00〜19:00",
    periodicInterviewMonths: "1月・4月・7月・10月",
  });

  const [f57, setF57] = useState<Form57Data>({
    payMonth: "11",
    periodStart: "11月1日",
    periodEnd: "11月30日",
    grossYen: "185000",
    netCashYen: "131000",
    paidDate: TODAY,
  });

  const [f58, setF58] = useState<Form58Data>({
    sessionDate: TODAY,
    startTime: "09:00",
    endTime: "17:00",
  });

  const handleLoadSample = () => {
    setProfile((prev) => ({
      ...prev,
      workerName: "BUDI SANTOSO",
      gender: "male",
      birthDate: "1998-05-14",
      nationalityJa: "インドネシア",
      nationalityId: "Indonesia",
      residenceCardNo: "AB12345678CD",
      companyNameJa: "株式会社 さくら農園",
      companyNameRomaji: "SAKURA FARM CO., LTD.",
      companyAddressJa: "茨城県古河市〇〇 1234番地",
      companyAddressRomaji: "1234 Ibaraki-ken Koga-shi",
      companyPhone: "0280-00-1234",
      representativeJa: "田中 太郎",
      representativeRomaji: "TANAKA TARO",
      tskNameJa: "株式会社 さくらサポート",
      tskNameRomaji: "SAKURA SUPPORT INC.",
      tskRegNo: "20登-000123",
      tskAddressJa: "静岡県袋井市〇〇 2-1-12",
      tskPhone: "0538-00-5678",
      picNameJa: "佐藤 健",
      picNameRomaji: "SATO KEN",
      picTitleJa: "支援担当者（部長）",
      picTitleId: "Kepala Bagian Bantuan",
      docDate: TODAY,
    }));
    setF13((prev) => ({
      ...prev,
      age: "28",
      workHistory: "自営業 / Wiraswasta",
    }));
    setF16((prev) => ({
      ...prev,
      startDate: "2026-04-01",
      endDate: "2027-03-31",
      entryDate: "2026-04-01",
    }));
    setF18({
      rows: [
        {
          orgName: "LPK SAKURA NUSANTARA",
          itemName: "コンサルティング料 / Biaya Pelatihan & Proses",
          payDate: "2026-02-15",
          localAmount: "Rp 12.500.000",
          yenAmount: 120000,
        },
      ],
    });
  };

  const currentMeta = ISA_MISSING_FORMS.find((f) => f.code === activeForm) ?? ISA_MISSING_FORMS[0];

  return (
    <div className="space-y-6">
      {/* Shared Profile Card (Fills all 11 ISA forms automatically!) */}
      <div className="rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm print:hidden">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#08665B]">
              <FileText className="h-4 w-4" /> Data Bersama — Otomatis Mengisi Semua 11 Formulir ISA
            </div>
            <p className="mt-1 text-xs text-[#192741]/70">
              Cukup isi data Pemohon, Perusahaan Penerima (受入機関), dan TSK (登録支援機関) satu
              kali di sini.{" "}
              <span className="inline-flex items-center gap-1 font-semibold text-[#08665B]">
                <CheckCircle2 className="h-3.5 w-3.5" /> 参考様式第1-1号 (CV TG) sudah tersedia di{" "}
                <Link href="/karier" className="underline">
                  menu Karier
                </Link>
              </span>
              .
            </p>
          </div>
          <button
            type="button"
            onClick={handleLoadSample}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E77960]/40 bg-[#E77960]/10 px-3.5 py-2 text-xs font-bold text-[#b8462c] hover:bg-[#E77960]/20"
          >
            <Wand2 className="h-3.5 w-3.5" /> Isi Contoh Cepat (11 Form)
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-[#08665B]/20 bg-[#FAF8F3] p-3">
          <span className="text-xs font-bold text-[#08665B]">
            Jenis Visa Kontrak Kerja (1-5 &amp; 1-6):
          </span>
          <button
            type="button"
            onClick={() => {
              setProfile((prev) => ({ ...prev, visaType: "tg1" }));
              setF16((prev) => ({ ...prev, contractTermType: "fixed" }));
            }}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
              profile.visaType === "tg1"
                ? "bg-[#08665B] text-white"
                : "bg-white text-[#192741]/75 hover:text-[#192741]"
            }`}
          >
            特定技能1号 (TG-1)
          </button>
          <button
            type="button"
            onClick={() => setProfile((prev) => ({ ...prev, visaType: "tg2" }))}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
              profile.visaType === "tg2"
                ? "bg-[#08665B] text-white"
                : "bg-white text-[#192741]/75 hover:text-[#192741]"
            }`}
          >
            特定技能2号 (TG-2 · Bisa Kontrak Tetap / Pengawas)
          </button>
        </div>

        <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          <label className="text-[11px] font-semibold">
            Nama Pemohon (Paspor)
            <input
              value={profile.workerName}
              onChange={(e) => setProfile({ ...profile, workerName: e.target.value })}
              placeholder="BUDI SANTOSO"
              className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
            />
          </label>
          <label className="text-[11px] font-semibold">
            Jenis Kelamin
            <select
              value={profile.gender}
              onChange={(e) =>
                setProfile({ ...profile, gender: e.target.value as "male" | "female" })
              }
              className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
            >
              <option value="male">男 (Laki-laki)</option>
              <option value="female">女 (Perempuan)</option>
            </select>
          </label>
          <label className="text-[11px] font-semibold">
            Tanggal Lahir
            <input
              type="date"
              value={profile.birthDate}
              onChange={(e) => setProfile({ ...profile, birthDate: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
            />
          </label>
          <label className="text-[11px] font-semibold">
            Tanggal Dokumen (作成日)
            <input
              type="date"
              value={profile.docDate}
              onChange={(e) => setProfile({ ...profile, docDate: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
            />
          </label>
          <label className="text-[11px] font-semibold">
            Nama Perusahaan (Jepang)
            <input
              value={profile.companyNameJa}
              onChange={(e) => setProfile({ ...profile, companyNameJa: e.target.value })}
              placeholder="株式会社 さくら農園"
              className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
            />
          </label>
          <label className="text-[11px] font-semibold">
            Nama Perusahaan (Romaji)
            <input
              value={profile.companyNameRomaji}
              onChange={(e) => setProfile({ ...profile, companyNameRomaji: e.target.value })}
              placeholder="SAKURA FARM CO., LTD."
              className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
            />
          </label>
          <label className="text-[11px] font-semibold">
            Alamat Perusahaan (Jepang)
            <input
              value={profile.companyAddressJa}
              onChange={(e) => setProfile({ ...profile, companyAddressJa: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
            />
          </label>
          <label className="text-[11px] font-semibold">
            Direktur / Perwakilan (代表者)
            <input
              value={profile.representativeJa}
              onChange={(e) => setProfile({ ...profile, representativeJa: e.target.value })}
              placeholder="田中 太郎"
              className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
            />
          </label>
          <label className="text-[11px] font-semibold">
            Nama TSK (登録支援機関)
            <input
              value={profile.tskNameJa}
              onChange={(e) => setProfile({ ...profile, tskNameJa: e.target.value })}
              placeholder="株式会社 さくらサポート"
              className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
            />
          </label>
          <label className="text-[11px] font-semibold">
            No. Registrasi TSK (登録番号)
            <input
              value={profile.tskRegNo}
              onChange={(e) => setProfile({ ...profile, tskRegNo: e.target.value })}
              placeholder="20登-000123"
              className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
            />
          </label>
          <label className="text-[11px] font-semibold">
            PIC / Penanggung Jawab (担当者)
            <input
              value={profile.picNameJa}
              onChange={(e) => setProfile({ ...profile, picNameJa: e.target.value })}
              placeholder="佐藤 健"
              className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
            />
          </label>
          <label className="text-[11px] font-semibold">
            No. Zairyu Card (untuk Form 5-7)
            <input
              value={profile.residenceCardNo}
              onChange={(e) => setProfile({ ...profile, residenceCardNo: e.target.value })}
              placeholder="Opsional (jika sudah di Jepang)"
              className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
            />
          </label>
        </div>
      </div>

      {/* 11-Form Selector Grid */}
      <div className="rounded-3xl border border-[#192741]/12 bg-white p-5 shadow-sm print:hidden">
        <div className="text-xs font-bold uppercase tracking-wide text-[#08665B]">
          Pilih Formulir Resmi Imigrasi Jepang (11 Format Referensi SSW)
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {ISA_MISSING_FORMS.map((f) => (
            <button
              key={f.code}
              type="button"
              onClick={() => setActiveForm(f.code)}
              className={`rounded-2xl border p-3 text-left transition ${
                activeForm === f.code
                  ? "border-[#08665B] bg-[#08665B] text-white shadow-xs"
                  : "border-[#192741]/12 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/50"
              }`}
            >
              <div
                className={`text-[10px] font-bold ${
                  activeForm === f.code ? "text-white/85" : "text-[#08665B]"
                }`}
              >
                {f.refJa}
              </div>
              <div className="mt-0.5 text-xs font-bold">{f.titleId}</div>
              <div
                className={`mt-0.5 text-[10px] ${
                  activeForm === f.code ? "text-white/80" : "text-[#192741]/60"
                }`}
              >
                {f.titleJa}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Split: Form-Specific Inputs + Live Official Print Sheet */}
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.15fr]">
        {/* LEFT: SPECIFIC INPUTS */}
        <div className="space-y-4 rounded-3xl border border-[#192741]/12 bg-white p-5 shadow-sm print:hidden">
          <div>
            <div className="text-[11px] font-bold text-[#08665B]">{currentMeta.refJa}</div>
            <h3 className="text-sm font-bold text-[#192741]">{currentMeta.titleId}</h3>
            <p className="mt-0.5 text-[11px] text-[#192741]/65">{currentMeta.shortDesc}</p>
          </div>

          {activeForm === "1-3" && (
            <div className="grid gap-2.5 sm:grid-cols-2">
              <label className="text-[11px] font-semibold">
                Tanggal MCU (検診日)
                <input
                  type="date"
                  value={f13.examDate}
                  onChange={(e) => setF13({ ...f13, examDate: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Usia (年齢)
                <input
                  value={f13.age}
                  onChange={(e) => setF13({ ...f13, age: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Tinggi (cm)
                <input
                  value={f13.heightCm}
                  onChange={(e) => setF13({ ...f13, heightCm: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Berat (kg) — BMI otomatis
                <input
                  value={f13.weightKg}
                  onChange={(e) => setF13({ ...f13, weightKg: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Tekanan Darah (mmHg)
                <input
                  value={f13.bloodPressure}
                  onChange={(e) => setF13({ ...f13, bloodPressure: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Riwayat Kerja (業務歴)
                <input
                  value={f13.workHistory}
                  onChange={(e) => setF13({ ...f13, workHistory: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Temuan Rontgen TBC
                <input
                  value={f13.xrayFinding}
                  onChange={(e) => setF13({ ...f13, xrayFinding: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Diagnosis Dokter
                <input
                  value={f13.doctorDiagnosis}
                  onChange={(e) => setF13({ ...f13, doctorDiagnosis: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
            </div>
          )}

          {(activeForm === "1-5" || activeForm === "1-24") && (
            <p className="rounded-xl bg-[#FAF8F3] p-3 text-xs text-[#192741]/75">
              Formulir ini otomatis terisi penuh dari <strong>Data Bersama</strong> di atas (Nama
              Pemohon, Nama Perusahaan, Direktur, dan Tanggal Dokumen). Anda bisa langsung mencetak
              atau menyimpannya ke PDF!
            </p>
          )}

          {activeForm === "1-6" && (
            <div className="grid gap-2.5 sm:grid-cols-2">
              <label className="text-[11px] font-semibold sm:col-span-2">
                Jenis Masa Kontrak (雇用契約期間)
                <select
                  value={f16.contractTermType}
                  onChange={(e) =>
                    setF16({
                      ...f16,
                      contractTermType: e.target.value as "fixed" | "indefinite",
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                >
                  <option value="fixed">有期雇用 (Kontrak Berjangka — 1〜3 Tahun)</option>
                  <option value="indefinite">
                    無期雇用 (Kontrak Tetap / Tanpa Batas Waktu — Umum di TG-2)
                  </option>
                </select>
              </label>
              {profile.visaType === "tg2" && (
                <label className="text-[11px] font-semibold sm:col-span-2">
                  Tugas Pengawas / Manajemen TG-2 (熟練技能・管理業務)
                  <input
                    value={f16.supervisoryDutiesJa}
                    onChange={(e) => setF16({ ...f16, supervisoryDutiesJa: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                  />
                </label>
              )}
              <label className="text-[11px] font-semibold">
                Mulai Kontrak
                <input
                  type="date"
                  value={f16.startDate}
                  onChange={(e) => setF16({ ...f16, startDate: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Akhir Kontrak
                <input
                  type="date"
                  value={f16.endDate}
                  onChange={(e) => setF16({ ...f16, endDate: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Bidang (JP)
                <input
                  value={f16.fieldJa}
                  onChange={(e) => setF16({ ...f16, fieldJa: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Kategori (JP)
                <input
                  value={f16.categoryJa}
                  onChange={(e) => setF16({ ...f16, categoryJa: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Gaji Pokok / Bulan (Yen)
                <input
                  type="number"
                  value={f16.baseSalaryYen}
                  onChange={(e) => setF16({ ...f16, baseSalaryYen: Number(e.target.value) })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Tunjangan (Yen)
                <input
                  type="number"
                  value={f16.allowanceYen}
                  onChange={(e) => setF16({ ...f16, allowanceYen: Number(e.target.value) })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Potongan Pajak (Yen)
                <input
                  type="number"
                  value={f16.taxDeductionYen}
                  onChange={(e) => setF16({ ...f16, taxDeductionYen: Number(e.target.value) })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Potongan Asuransi Sosial (Yen)
                <input
                  type="number"
                  value={f16.socialInsYen}
                  onChange={(e) => setF16({ ...f16, socialInsYen: Number(e.target.value) })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Potongan Asrama / Hunian (Yen)
                <input
                  type="number"
                  value={f16.housingYen}
                  onChange={(e) => setF16({ ...f16, housingYen: Number(e.target.value) })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Potongan Listrik/Air/Gas (Yen)
                <input
                  type="number"
                  value={f16.utilityYen}
                  onChange={(e) => setF16({ ...f16, utilityYen: Number(e.target.value) })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
            </div>
          )}

          {activeForm === "1-7" && (
            <div className="grid gap-2.5 sm:grid-cols-3">
              <label className="text-[11px] font-semibold">
                Tanggal Panduan
                <input
                  type="date"
                  value={f17.sessionDate}
                  onChange={(e) => setF17({ ...f17, sessionDate: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Jam Mulai
                <input
                  value={f17.startTime}
                  onChange={(e) => setF17({ ...f17, startTime: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Jam Selesai
                <input
                  value={f17.endTime}
                  onChange={(e) => setF17({ ...f17, endTime: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2 py-1.5 text-xs"
                />
              </label>
            </div>
          )}

          {activeForm === "1-8" && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold">Rincian Biaya (Maks. 5 Baris)</span>
                {f18.rows.length < 5 && (
                  <button
                    type="button"
                    onClick={() =>
                      setF18({
                        rows: [
                          ...f18.rows,
                          { orgName: "", itemName: "", payDate: TODAY, localAmount: "", yenAmount: 0 },
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#08665B]"
                  >
                    <Plus className="h-3.5 w-3.5" /> Tambah Baris
                  </button>
                )}
              </div>
              {f18.rows.map((r, i) => (
                <div key={i} className="grid gap-1.5 rounded-xl bg-[#FAF8F3] p-2.5 sm:grid-cols-2">
                  <input
                    placeholder="Nama LPK / Organisasi"
                    value={r.orgName}
                    onChange={(e) =>
                      setF18({
                        rows: f18.rows.map((row, idx) =>
                          idx === i ? { ...row, orgName: e.target.value } : row
                        ),
                      })
                    }
                    className="rounded-lg border border-[#192741]/15 bg-white px-2 py-1 text-xs"
                  />
                  <input
                    placeholder="Item (mis. Biaya Konsultasi)"
                    value={r.itemName}
                    onChange={(e) =>
                      setF18({
                        rows: f18.rows.map((row, idx) =>
                          idx === i ? { ...row, itemName: e.target.value } : row
                        ),
                      })
                    }
                    className="rounded-lg border border-[#192741]/15 bg-white px-2 py-1 text-xs"
                  />
                  <input
                    placeholder="Nominal Rp (mis. Rp 12.500.000)"
                    value={r.localAmount}
                    onChange={(e) =>
                      setF18({
                        rows: f18.rows.map((row, idx) =>
                          idx === i ? { ...row, localAmount: e.target.value } : row
                        ),
                      })
                    }
                    className="rounded-lg border border-[#192741]/15 bg-white px-2 py-1 text-xs"
                  />
                  <div className="flex gap-1.5">
                    <input
                      type="number"
                      placeholder="Konversi Yen"
                      value={r.yenAmount}
                      onChange={(e) =>
                        setF18({
                          rows: f18.rows.map((row, idx) =>
                            idx === i ? { ...row, yenAmount: Number(e.target.value) } : row
                          ),
                        })
                      }
                      className="w-full rounded-lg border border-[#192741]/15 bg-white px-2 py-1 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setF18({ rows: f18.rows.filter((_, idx) => idx !== i) })
                      }
                      className="px-1.5 text-[#c9563c]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeForm === "1-10" && (
            <div className="space-y-2.5">
              <label className="block text-[11px] font-semibold">
                Bidang Keterampilan Magang (Bahasa Jepang)
                <input
                  value={f110.skillJa}
                  onChange={(e) => setF110({ ...f110, skillJa: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="block text-[11px] font-semibold">
                Bidang Keterampilan Magang (Bahasa Indonesia)
                <input
                  value={f110.skillId}
                  onChange={(e) => setF110({ ...f110, skillId: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
            </div>
          )}

          {activeForm === "1-16" && (
            <div className="space-y-3 text-xs">
              <label className="flex items-center gap-2 font-semibold">
                <input
                  type="checkbox"
                  checked={f116.hasDomesticAgency}
                  onChange={(e) => setF116({ ...f116, hasDomesticAgency: e.target.checked })}
                />
                Ada Agen Tenaga Kerja di Jepang (国内職業紹介事業者)
              </label>
              {f116.hasDomesticAgency && (
                <div className="grid gap-2 sm:grid-cols-2">
                  <input
                    placeholder="Nama Agen Jepang"
                    value={f116.domesticAgencyName}
                    onChange={(e) => setF116({ ...f116, domesticAgencyName: e.target.value })}
                    className="rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                  />
                  <input
                    placeholder="Nomor Izin (許可番号)"
                    value={f116.domesticPermitNo}
                    onChange={(e) => setF116({ ...f116, domesticPermitNo: e.target.value })}
                    className="rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                  />
                </div>
              )}
              <label className="flex items-center gap-2 font-semibold">
                <input
                  type="checkbox"
                  checked={f116.hasOverseasAgency}
                  onChange={(e) => setF116({ ...f116, hasOverseasAgency: e.target.checked })}
                />
                Ada Agen Perantara di Luar Jepang / LPK (国外取次機関)
              </label>
              {f116.hasOverseasAgency && (
                <div className="grid gap-2 sm:grid-cols-2">
                  <input
                    placeholder="Nama LPK / Agen Indonesia"
                    value={f116.overseasAgencyName}
                    onChange={(e) => setF116({ ...f116, overseasAgencyName: e.target.value })}
                    className="rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                  />
                  <input
                    placeholder="Biaya yang dibayar pekerja"
                    value={f116.overseasWorkerFee}
                    onChange={(e) => setF116({ ...f116, overseasWorkerFee: e.target.value })}
                    className="rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                  />
                </div>
              )}
            </div>
          )}

          {activeForm === "1-17" && (
            <div className="grid gap-2.5 sm:grid-cols-2">
              <label className="text-[11px] font-semibold">
                Bandara Kedatangan (JP)
                <input
                  value={f117.arrivalAirportJa}
                  onChange={(e) => setF117({ ...f117, arrivalAirportJa: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Jumlah Penghuni Asrama
                <input
                  value={f117.roommatesCount}
                  onChange={(e) => setF117({ ...f117, roommatesCount: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                No. Telp Konsultasi PIC
                <input
                  value={f117.consultationPhone}
                  onChange={(e) => setF117({ ...f117, consultationPhone: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Email Konsultasi PIC
                <input
                  value={f117.consultationEmail}
                  onChange={(e) => setF117({ ...f117, consultationEmail: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
            </div>
          )}

          {activeForm === "5-7" && (
            <div className="grid gap-2.5 sm:grid-cols-2">
              <label className="text-[11px] font-semibold">
                Bulan Gaji (mis. 11)
                <input
                  value={f57.payMonth}
                  onChange={(e) => setF57({ ...f57, payMonth: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Tanggal Pembayaran
                <input
                  type="date"
                  value={f57.paidDate}
                  onChange={(e) => setF57({ ...f57, paidDate: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Gaji Kotor (Yen)
                <input
                  type="number"
                  value={f57.grossYen}
                  onChange={(e) => setF57({ ...f57, grossYen: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Gaji Bersih / Tunai (Yen)
                <input
                  type="number"
                  value={f57.netCashYen}
                  onChange={(e) => setF57({ ...f57, netCashYen: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
            </div>
          )}

          {activeForm === "5-8" && (
            <div className="grid gap-2.5 sm:grid-cols-3">
              <label className="text-[11px] font-semibold">
                Tanggal Orientasi
                <input
                  type="date"
                  value={f58.sessionDate}
                  onChange={(e) => setF58({ ...f58, sessionDate: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Jam Mulai
                <input
                  value={f58.startTime}
                  onChange={(e) => setF58({ ...f58, startTime: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Jam Selesai
                <input
                  value={f58.endTime}
                  onChange={(e) => setF58({ ...f58, endTime: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2 py-1.5 text-xs"
                />
              </label>
            </div>
          )}
        </div>

        {/* RIGHT: LIVE OFFICIAL ISA PRINT PREVIEW */}
        <div className="min-w-0 space-y-3 overflow-x-auto">
          <div className="flex items-center justify-between print:hidden">
            <div className="text-xs font-bold uppercase tracking-wide text-[#08665B]">
              Pratinjau Resmi · {currentMeta.refJa}
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white hover:bg-[#065249]"
            >
              <Printer className="h-3.5 w-3.5" /> Cetak / Simpan PDF (A4)
            </button>
          </div>

          <style>{`@media print { @page { size: A4 portrait; margin: 10mm; } }`}</style>

          {activeForm === "1-3" && <PrintForm13 p={profile} d={f13} />}
          {activeForm === "1-5" && <PrintForm15 p={profile} />}
          {activeForm === "1-6" && <PrintForm16 p={profile} d={f16} />}
          {activeForm === "1-7" && <PrintForm17 p={profile} d={f17} />}
          {activeForm === "1-8" && <PrintForm18 p={profile} d={f18} />}
          {activeForm === "1-10" && <PrintForm110 p={profile} d={f110} />}
          {activeForm === "1-16" && <PrintForm116 p={profile} d={f116} />}
          {activeForm === "1-17" && <PrintForm117 p={profile} d={f117} />}
          {activeForm === "1-24" && <PrintForm124 p={profile} />}
          {activeForm === "5-7" && <PrintForm57 p={profile} d={f57} />}
          {activeForm === "5-8" && <PrintForm58 p={profile} d={f58} />}
        </div>
      </div>
    </div>
  );
}
