"use client";

import React, { useState } from "react";
import { Printer, Wand2 } from "lucide-react";
import {
  KK_GENDER_OPTIONS,
  KK_NATIONALITY_OPTIONS,
  KK_OCCUPATION_OPTIONS,
  KK_RELIGION_OPTIONS,
} from "@/data/kkVocabData";
import {
  AktaKelahiranPrintSheet,
  IjazahPrintSheet,
  SuratNikahPrintSheet,
  type BirthCertData,
  type DiplomaCertData,
  type MarriageCertData,
  type TranslatorInfo,
} from "@/components/OfficialDocPrintSheets";

export type OfficialDocKind = "akta" | "nikah" | "ijazah";

const DEGREE_OPTIONS = [
  { id: "SMA / SMK Sederajat", ja: "高等学校卒業（SMA/SMK）" },
  { id: "Diploma III (D3)", ja: "短期大学士・専門士（Diploma III）" },
  { id: "Diploma IV / Sarjana (S1)", ja: "学士（Strata I / Bachelor）" },
  { id: "Magister (S2)", ja: "修士（Strata II / Master）" },
  { id: "Doktor (S3)", ja: "博士（Strata III / Doctor）" },
];

export function OfficialDocGenerator({ kind }: { kind: OfficialDocKind }) {
  const todayIso = new Date().toISOString().slice(0, 10);

  const [translator, setTranslator] = useState<TranslatorInfo>({
    translatorName: "",
    translatorAddress: "",
    translatedDate: todayIso,
  });

  const [birth, setBirth] = useState<BirthCertData>({
    certNo: "",
    issuingOffice: "バンドン市 住民登録・民事記録局",
    childName: "",
    genderJa: "男性",
    birthPlace: "",
    birthDate: "",
    birthOrder: "1",
    fatherName: "",
    motherName: "",
    issuedPlace: "",
    issuedDate: "",
    officerTitle: "住民登録・民事記録局長",
    officerName: "",
    officerNip: "",
  });

  const [marriage, setMarriage] = useState<MarriageCertData>({
    certNo: "",
    issuingOffice: "宗教省 婚姻登録事務所（KUA）",
    marriageDate: "",
    marriagePlace: "",
    husbandName: "",
    husbandBirthPlace: "",
    husbandBirthDate: "",
    husbandNationalityJa: "インドネシア",
    husbandReligionJa: "イスラム教",
    husbandOccupationJa: "会社員",
    husbandAddress: "",
    husbandFather: "",
    husbandMother: "",
    wifeName: "",
    wifeBirthPlace: "",
    wifeBirthDate: "",
    wifeNationalityJa: "インドネシア",
    wifeReligionJa: "イスラム教",
    wifeOccupationJa: "家事",
    wifeAddress: "",
    wifeFather: "",
    wifeMother: "",
    issuedDate: "",
    officerName: "",
    officerNip: "",
  });

  const [diploma, setDiploma] = useState<DiplomaCertData>({
    certNo: "",
    institutionName: "",
    facultyMajor: "",
    degreeJa: "学士（Strata I / Bachelor）",
    studentName: "",
    studentId: "",
    birthPlace: "",
    birthDate: "",
    enrollmentDate: "",
    graduationDate: "",
    issuedPlace: "",
    issuedDate: "",
    signerTitleJa: "学長（Rektor）",
    signerName: "",
  });

  const handleLoadSample = () => {
    setTranslator({
      translatorName: "BUDI SANTOSO",
      translatorAddress: "大阪府大阪市中央区〇〇 1-2-3",
      translatedDate: todayIso,
    });

    if (kind === "akta") {
      setBirth({
        certNo: "3273-LU-15052000-0012",
        issuingOffice: "バンドン市 住民登録・民事記録局（Disdukcapil Kota Bandung）",
        childName: "BUDI SANTOSO",
        genderJa: "男性",
        birthPlace: "BANDUNG",
        birthDate: "2000-05-14",
        birthOrder: "1",
        fatherName: "AGUS SANTOSO",
        motherName: "SITI AMINAH",
        issuedPlace: "BANDUNG",
        issuedDate: "2000-06-02",
        officerTitle: "住民登録・民事記録局長",
        officerName: "DRS. HENDRA WIJAYA, M.SI",
        officerNip: "196805121993031004",
      });
    } else if (kind === "nikah") {
      setMarriage({
        certNo: "0214/045/VI/2023",
        issuingOffice: "宗教省 婚姻登録事務所（KUA Kecamatan Bandung Wetan）",
        marriageDate: "2023-06-18",
        marriagePlace: "BANDUNG",
        husbandName: "BUDI SANTOSO",
        husbandBirthPlace: "BANDUNG",
        husbandBirthDate: "2000-05-14",
        husbandNationalityJa: "インドネシア",
        husbandReligionJa: "イスラム教",
        husbandOccupationJa: "会社員",
        husbandAddress: "JL. MERDEKA NO. 10, BANDUNG",
        husbandFather: "AGUS SANTOSO",
        husbandMother: "SITI AMINAH",
        wifeName: "PUTRI LESTARI",
        wifeBirthPlace: "CIMAHI",
        wifeBirthDate: "2001-09-20",
        wifeNationalityJa: "インドネシア",
        wifeReligionJa: "イスラム教",
        wifeOccupationJa: "会社員",
        wifeAddress: "JL. CIBEUREUM NO. 5, CIMAHI",
        wifeFather: "DEDI KURNIAWAN",
        wifeMother: "YULIANTI",
        issuedDate: "2023-06-18",
        officerName: "H. AHMAD FAUZI, S.AG",
        officerNip: "197204101998031002",
      });
    } else {
      setDiploma({
        certNo: "552012022000841",
        institutionName: "バンドン工科大学（Institut Teknologi Bandung）",
        facultyMajor: "情報工学部 情報工学科（Teknik Informatika）",
        degreeJa: "学士（Strata I / Bachelor）",
        studentName: "BUDI SANTOSO",
        studentId: "13518042",
        birthPlace: "BANDUNG",
        birthDate: "2000-05-14",
        enrollmentDate: "2018-08-20",
        graduationDate: "2022-07-15",
        issuedPlace: "BANDUNG",
        issuedDate: "2022-07-22",
        signerTitleJa: "学長（Rektor）",
        signerName: "PROF. DR. IR. REINI WIRAHADIKUSUMAH",
      });
    }
  };

  const titles: Record<OfficialDocKind, { label: string; jp: string; purpose: string }> = {
    akta: {
      label: "Akta Kelahiran → 出生証明書抄本",
      jp: "出生証明書抄本",
      purpose: "Untuk bukti hubungan keluarga (扶養控除 / tanggungan pajak) & visa keluarga Jepang.",
    },
    nikah: {
      label: "Buku / Akta Nikah → 婚姻証明書",
      jp: "婚姻証明書",
      purpose: "Untuk visa pasangan (家族滞在 / 配偶者) dan klaim tanggungan pasangan di Jepang.",
    },
    ijazah: {
      label: "Ijazah → 卒業証明書",
      jp: "卒業証明書",
      purpose: "Untuk pengajuan Visa Gijinkoku (技人国), SSW, atau melanjutkan studi di Jepang.",
    },
  };

  const info = titles[kind];

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-[#192741]/12 bg-white p-5 shadow-sm print:hidden">
        <div>
          <div className="text-xs font-bold uppercase tracking-wide text-[#08665B]">
            {info.label}
          </div>
          <p className="mt-0.5 text-xs text-[#192741]/70">
            {info.purpose} Dilengkapi kotak <strong>翻訳者証明 (Pernyataan Penerjemah)</strong>{" "}
            sesuai syarat resmi Imigrasi &amp; Kantor Pajak Jepang.
          </p>
        </div>
        <button
          type="button"
          onClick={handleLoadSample}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E77960]/40 bg-[#E77960]/10 px-3.5 py-2 text-xs font-bold text-[#b8462c] hover:bg-[#E77960]/20"
        >
          <Wand2 className="h-3.5 w-3.5" /> Isi Contoh Cepat
        </button>
      </div>

      {/* Split Layout: Form + Live Printable Preview */}
      <div className="grid gap-6 xl:grid-cols-[1fr_1.05fr]">
        {/* LEFT: FORM */}
        <div className="space-y-4 rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm print:hidden">
          {kind === "akta" && (
            <>
              <h2 className="text-sm font-bold text-[#192741]">
                Input Data Akta Kelahiran (出生証明書)
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-xs font-semibold">
                  Nomor Akta Kelahiran (登録番号)
                  <input
                    value={birth.certNo}
                    onChange={(e) => setBirth({ ...birth, certNo: e.target.value })}
                    placeholder="3273-LU-xxxxxxxx-xxxx"
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
                <label className="text-xs font-semibold">
                  Nama Lengkap Anak (氏名)
                  <input
                    value={birth.childName}
                    onChange={(e) => setBirth({ ...birth, childName: e.target.value })}
                    placeholder="BUDI SANTOSO"
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
                <label className="text-xs font-semibold">
                  Jenis Kelamin (性別)
                  <select
                    value={birth.genderJa}
                    onChange={(e) => setBirth({ ...birth, genderJa: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  >
                    {KK_GENDER_OPTIONS.map((o) => (
                      <option key={o.ja} value={o.ja}>
                        {o.id} → {o.ja}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-xs font-semibold">
                  Anak ke- (出生順位)
                  <input
                    value={birth.birthOrder}
                    onChange={(e) => setBirth({ ...birth, birthOrder: e.target.value })}
                    placeholder="1"
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
                <label className="text-xs font-semibold">
                  Tempat Lahir (出生地)
                  <input
                    value={birth.birthPlace}
                    onChange={(e) => setBirth({ ...birth, birthPlace: e.target.value })}
                    placeholder="BANDUNG"
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
                <label className="text-xs font-semibold">
                  Tanggal Lahir (生年月日)
                  <input
                    type="date"
                    value={birth.birthDate}
                    onChange={(e) => setBirth({ ...birth, birthDate: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
                <label className="text-xs font-semibold">
                  Nama Ayah (父の氏名)
                  <input
                    value={birth.fatherName}
                    onChange={(e) => setBirth({ ...birth, fatherName: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
                <label className="text-xs font-semibold">
                  Nama Ibu (母の氏名)
                  <input
                    value={birth.motherName}
                    onChange={(e) => setBirth({ ...birth, motherName: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
                <label className="text-xs font-semibold">
                  Tempat Terbit (発行地)
                  <input
                    value={birth.issuedPlace}
                    onChange={(e) => setBirth({ ...birth, issuedPlace: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
                <label className="text-xs font-semibold">
                  Tanggal Terbit (発行日)
                  <input
                    type="date"
                    value={birth.issuedDate}
                    onChange={(e) => setBirth({ ...birth, issuedDate: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
                <label className="text-xs font-semibold sm:col-span-2">
                  Instansi Penerbit (発行機関)
                  <input
                    value={birth.issuingOffice}
                    onChange={(e) => setBirth({ ...birth, issuingOffice: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
                <label className="text-xs font-semibold">
                  Nama Pejabat Dukcapil
                  <input
                    value={birth.officerName}
                    onChange={(e) => setBirth({ ...birth, officerName: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
                <label className="text-xs font-semibold">
                  NIP Pejabat (公務員番号)
                  <input
                    value={birth.officerNip}
                    onChange={(e) => setBirth({ ...birth, officerNip: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
              </div>
            </>
          )}

          {kind === "nikah" && (
            <>
              <h2 className="text-sm font-bold text-[#192741]">
                Input Data Buku / Akta Nikah (婚姻証明書)
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-xs font-semibold">
                  Nomor Akta Nikah (登録番号)
                  <input
                    value={marriage.certNo}
                    onChange={(e) => setMarriage({ ...marriage, certNo: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
                <label className="text-xs font-semibold">
                  Instansi (KUA / Dukcapil)
                  <input
                    value={marriage.issuingOffice}
                    onChange={(e) => setMarriage({ ...marriage, issuingOffice: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
                <label className="text-xs font-semibold">
                  Tanggal Menikah (婚姻年月日)
                  <input
                    type="date"
                    value={marriage.marriageDate}
                    onChange={(e) => setMarriage({ ...marriage, marriageDate: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
                <label className="text-xs font-semibold">
                  Tempat Menikah (婚姻場所)
                  <input
                    value={marriage.marriagePlace}
                    onChange={(e) => setMarriage({ ...marriage, marriagePlace: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
              </div>

              <div className="rounded-2xl border border-[#08665B]/20 bg-[#FAF8F3] p-3.5">
                <div className="text-xs font-bold text-[#08665B]">Data Suami (夫)</div>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  <input
                    placeholder="Nama Suami"
                    value={marriage.husbandName}
                    onChange={(e) => setMarriage({ ...marriage, husbandName: e.target.value })}
                    className="rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                  />
                  <input
                    placeholder="Tempat Lahir Suami"
                    value={marriage.husbandBirthPlace}
                    onChange={(e) =>
                      setMarriage({ ...marriage, husbandBirthPlace: e.target.value })
                    }
                    className="rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                  />
                  <input
                    type="date"
                    value={marriage.husbandBirthDate}
                    onChange={(e) =>
                      setMarriage({ ...marriage, husbandBirthDate: e.target.value })
                    }
                    className="rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                  />
                  <select
                    value={marriage.husbandReligionJa}
                    onChange={(e) =>
                      setMarriage({ ...marriage, husbandReligionJa: e.target.value })
                    }
                    className="rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                  >
                    {KK_RELIGION_OPTIONS.map((o) => (
                      <option key={o.ja} value={o.ja}>
                        {o.id} → {o.ja}
                      </option>
                    ))}
                  </select>
                  <select
                    value={marriage.husbandOccupationJa}
                    onChange={(e) =>
                      setMarriage({ ...marriage, husbandOccupationJa: e.target.value })
                    }
                    className="rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                  >
                    {KK_OCCUPATION_OPTIONS.map((o) => (
                      <option key={o.ja} value={o.ja}>
                        {o.id} → {o.ja}
                      </option>
                    ))}
                  </select>
                  <select
                    value={marriage.husbandNationalityJa}
                    onChange={(e) =>
                      setMarriage({ ...marriage, husbandNationalityJa: e.target.value })
                    }
                    className="rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                  >
                    {KK_NATIONALITY_OPTIONS.map((o) => (
                      <option key={o.ja} value={o.ja}>
                        {o.id} → {o.ja}
                      </option>
                    ))}
                  </select>
                  <input
                    placeholder="Alamat Suami"
                    value={marriage.husbandAddress}
                    onChange={(e) =>
                      setMarriage({ ...marriage, husbandAddress: e.target.value })
                    }
                    className="rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs sm:col-span-2"
                  />
                  <input
                    placeholder="Nama Ayah Suami"
                    value={marriage.husbandFather}
                    onChange={(e) =>
                      setMarriage({ ...marriage, husbandFather: e.target.value })
                    }
                    className="rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                  />
                  <input
                    placeholder="Nama Ibu Suami"
                    value={marriage.husbandMother}
                    onChange={(e) =>
                      setMarriage({ ...marriage, husbandMother: e.target.value })
                    }
                    className="rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-[#08665B]/20 bg-[#FAF8F3] p-3.5">
                <div className="text-xs font-bold text-[#08665B]">Data Istri (妻)</div>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  <input
                    placeholder="Nama Istri"
                    value={marriage.wifeName}
                    onChange={(e) => setMarriage({ ...marriage, wifeName: e.target.value })}
                    className="rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                  />
                  <input
                    placeholder="Tempat Lahir Istri"
                    value={marriage.wifeBirthPlace}
                    onChange={(e) =>
                      setMarriage({ ...marriage, wifeBirthPlace: e.target.value })
                    }
                    className="rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                  />
                  <input
                    type="date"
                    value={marriage.wifeBirthDate}
                    onChange={(e) =>
                      setMarriage({ ...marriage, wifeBirthDate: e.target.value })
                    }
                    className="rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                  />
                  <select
                    value={marriage.wifeReligionJa}
                    onChange={(e) =>
                      setMarriage({ ...marriage, wifeReligionJa: e.target.value })
                    }
                    className="rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                  >
                    {KK_RELIGION_OPTIONS.map((o) => (
                      <option key={o.ja} value={o.ja}>
                        {o.id} → {o.ja}
                      </option>
                    ))}
                  </select>
                  <select
                    value={marriage.wifeOccupationJa}
                    onChange={(e) =>
                      setMarriage({ ...marriage, wifeOccupationJa: e.target.value })
                    }
                    className="rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                  >
                    {KK_OCCUPATION_OPTIONS.map((o) => (
                      <option key={o.ja} value={o.ja}>
                        {o.id} → {o.ja}
                      </option>
                    ))}
                  </select>
                  <select
                    value={marriage.wifeNationalityJa}
                    onChange={(e) =>
                      setMarriage({ ...marriage, wifeNationalityJa: e.target.value })
                    }
                    className="rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                  >
                    {KK_NATIONALITY_OPTIONS.map((o) => (
                      <option key={o.ja} value={o.ja}>
                        {o.id} → {o.ja}
                      </option>
                    ))}
                  </select>
                  <input
                    placeholder="Alamat Istri"
                    value={marriage.wifeAddress}
                    onChange={(e) =>
                      setMarriage({ ...marriage, wifeAddress: e.target.value })
                    }
                    className="rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs sm:col-span-2"
                  />
                  <input
                    placeholder="Nama Ayah Istri"
                    value={marriage.wifeFather}
                    onChange={(e) => setMarriage({ ...marriage, wifeFather: e.target.value })}
                    className="rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                  />
                  <input
                    placeholder="Nama Ibu Istri"
                    value={marriage.wifeMother}
                    onChange={(e) => setMarriage({ ...marriage, wifeMother: e.target.value })}
                    className="rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-3">
                <label className="text-[11px] font-semibold">
                  Tanggal Terbit
                  <input
                    type="date"
                    value={marriage.issuedDate}
                    onChange={(e) => setMarriage({ ...marriage, issuedDate: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                  />
                </label>
                <label className="text-[11px] font-semibold">
                  Nama Kepala KUA / Pejabat
                  <input
                    value={marriage.officerName}
                    onChange={(e) => setMarriage({ ...marriage, officerName: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                  />
                </label>
                <label className="text-[11px] font-semibold">
                  NIP Pejabat
                  <input
                    value={marriage.officerNip}
                    onChange={(e) => setMarriage({ ...marriage, officerNip: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                  />
                </label>
              </div>
            </>
          )}

          {kind === "ijazah" && (
            <>
              <h2 className="text-sm font-bold text-[#192741]">
                Input Data Ijazah (卒業証明書)
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-xs font-semibold">
                  Nomor Ijazah (証明書番号)
                  <input
                    value={diploma.certNo}
                    onChange={(e) => setDiploma({ ...diploma, certNo: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
                <label className="text-xs font-semibold">
                  Gelar / Jenjang (学位・区分)
                  <select
                    value={diploma.degreeJa}
                    onChange={(e) => setDiploma({ ...diploma, degreeJa: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  >
                    {DEGREE_OPTIONS.map((o) => (
                      <option key={o.ja} value={o.ja}>
                        {o.id} → {o.ja}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-xs font-semibold sm:col-span-2">
                  Nama Universitas / SMK / SMA (教育機関名)
                  <input
                    value={diploma.institutionName}
                    onChange={(e) => setDiploma({ ...diploma, institutionName: e.target.value })}
                    placeholder="Mis. バンドン工科大学（Institut Teknologi Bandung）"
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
                <label className="text-xs font-semibold sm:col-span-2">
                  Fakultas / Jurusan / Prodi (学部・学科・専攻)
                  <input
                    value={diploma.facultyMajor}
                    onChange={(e) => setDiploma({ ...diploma, facultyMajor: e.target.value })}
                    placeholder="Mis. 情報工学部 情報工学科（Teknik Informatika）"
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
                <label className="text-xs font-semibold">
                  Nama Pemegang Ijazah (氏名)
                  <input
                    value={diploma.studentName}
                    onChange={(e) => setDiploma({ ...diploma, studentName: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
                <label className="text-xs font-semibold">
                  NIM / NISN (学籍番号)
                  <input
                    value={diploma.studentId}
                    onChange={(e) => setDiploma({ ...diploma, studentId: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
                <label className="text-xs font-semibold">
                  Tempat Lahir (出生地)
                  <input
                    value={diploma.birthPlace}
                    onChange={(e) => setDiploma({ ...diploma, birthPlace: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
                <label className="text-xs font-semibold">
                  Tanggal Lahir (生年月日)
                  <input
                    type="date"
                    value={diploma.birthDate}
                    onChange={(e) => setDiploma({ ...diploma, birthDate: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
                <label className="text-xs font-semibold">
                  Tanggal Masuk (入学日, opsional)
                  <input
                    type="date"
                    value={diploma.enrollmentDate}
                    onChange={(e) => setDiploma({ ...diploma, enrollmentDate: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
                <label className="text-xs font-semibold">
                  Tanggal Lulus (卒業年月日)
                  <input
                    type="date"
                    value={diploma.graduationDate}
                    onChange={(e) => setDiploma({ ...diploma, graduationDate: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
                <label className="text-xs font-semibold">
                  Tempat &amp; Tanggal Terbit
                  <input
                    value={diploma.issuedPlace}
                    onChange={(e) => setDiploma({ ...diploma, issuedPlace: e.target.value })}
                    placeholder="BANDUNG"
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
                <label className="text-xs font-semibold">
                  Tanggal Terbit Ijazah
                  <input
                    type="date"
                    value={diploma.issuedDate}
                    onChange={(e) => setDiploma({ ...diploma, issuedDate: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
                <label className="text-xs font-semibold">
                  Jabatan Penandatangan
                  <select
                    value={diploma.signerTitleJa}
                    onChange={(e) => setDiploma({ ...diploma, signerTitleJa: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  >
                    <option value="学長（Rektor）">Rektor → 学長</option>
                    <option value="学部長（Dekan）">Dekan → 学部長</option>
                    <option value="校長（Kepala Sekolah）">Kepala Sekolah → 校長</option>
                    <option value="所長（Direktur Politeknik）">Direktur → 所長</option>
                  </select>
                </label>
                <label className="text-xs font-semibold">
                  Nama Rektor / Kepala Sekolah
                  <input
                    value={diploma.signerName}
                    onChange={(e) => setDiploma({ ...diploma, signerName: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                  />
                </label>
              </div>
            </>
          )}

          {/* Shared Translator Declaration Box */}
          <div className="rounded-2xl border border-[#E77960]/30 bg-[#E77960]/8 p-4">
            <div className="text-xs font-bold text-[#b8462c]">
              Data Penerjemah (翻訳者証明 — Wajib untuk Imigrasi &amp; Fuyou Koujo)
            </div>
            <p className="mt-0.5 text-[11px] text-[#192741]/70">
              Boleh diisi nama &amp; alamat Anda sendiri di Jepang atau penerjemah resmi.
            </p>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
              <input
                placeholder="Nama Penerjemah (mis. BUDI SANTOSO)"
                value={translator.translatorName}
                onChange={(e) =>
                  setTranslator({ ...translator, translatorName: e.target.value })
                }
                className="rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
              />
              <input
                type="date"
                value={translator.translatedDate}
                onChange={(e) =>
                  setTranslator({ ...translator, translatedDate: e.target.value })
                }
                className="rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
              />
              <input
                placeholder="Alamat Penerjemah di Jepang / Indonesia"
                value={translator.translatorAddress}
                onChange={(e) =>
                  setTranslator({ ...translator, translatorAddress: e.target.value })
                }
                className="rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs sm:col-span-2"
              />
            </div>
          </div>
        </div>

        {/* RIGHT: LIVE PRINTABLE PREVIEW */}
        <div className="min-w-0 space-y-3 overflow-x-auto">
          <div className="flex items-center justify-between print:hidden">
            <div className="text-xs font-bold uppercase tracking-wide text-[#08665B]">
              Pratinjau Siap Cetak · {info.jp}
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white hover:bg-[#065249]"
            >
              <Printer className="h-3.5 w-3.5" /> Cetak / Simpan PDF (A4)
            </button>
          </div>

          {kind === "akta" && (
            <AktaKelahiranPrintSheet data={birth} translator={translator} />
          )}
          {kind === "nikah" && (
            <SuratNikahPrintSheet data={marriage} translator={translator} />
          )}
          {kind === "ijazah" && (
            <IjazahPrintSheet data={diploma} translator={translator} />
          )}
        </div>
      </div>
    </div>
  );
}
