"use client";

import React from "react";

export interface TranslatorInfo {
  translatorName: string;
  translatorAddress: string;
  translatedDate: string; // YYYY-MM-DD
}

export interface BirthCertData {
  certNo: string;
  issuingOffice: string;
  childName: string;
  genderJa: string;
  birthPlace: string;
  birthDate: string;
  birthOrder: string;
  fatherName: string;
  motherName: string;
  issuedPlace: string;
  issuedDate: string;
  officerTitle: string;
  officerName: string;
  officerNip: string;
}

export interface MarriageCertData {
  certNo: string;
  issuingOffice: string;
  marriageDate: string;
  marriagePlace: string;
  husbandName: string;
  husbandBirthPlace: string;
  husbandBirthDate: string;
  husbandNationalityJa: string;
  husbandReligionJa: string;
  husbandOccupationJa: string;
  husbandAddress: string;
  husbandFather: string;
  husbandMother: string;
  wifeName: string;
  wifeBirthPlace: string;
  wifeBirthDate: string;
  wifeNationalityJa: string;
  wifeReligionJa: string;
  wifeOccupationJa: string;
  wifeAddress: string;
  wifeFather: string;
  wifeMother: string;
  issuedDate: string;
  officerName: string;
  officerNip: string;
}

export interface DiplomaCertData {
  certNo: string;
  institutionName: string;
  facultyMajor: string;
  degreeJa: string;
  studentName: string;
  studentId: string;
  birthPlace: string;
  birthDate: string;
  enrollmentDate: string;
  graduationDate: string;
  issuedPlace: string;
  issuedDate: string;
  signerTitleJa: string;
  signerName: string;
}

export function formatJaDate(iso: string): string {
  if (!iso) return "____年 __月 __日";
  const parts = iso.split("-");
  if (parts.length !== 3) return iso;
  return `${parts[0]}年 ${Number(parts[1])}月 ${Number(parts[2])}日`;
}

function TranslatorCertFooter({ translator }: { translator: TranslatorInfo }) {
  return (
    <div className="mt-5 rounded-lg border border-[#192741]/70 bg-[#FAF8F3]/60 p-3 text-[10.5px] print:bg-white">
      <div className="font-bold">翻訳者証明（Pernyataan Penerjemah — Standar Imigrasi &amp; Pajak Jepang）</div>
      <p className="mt-1">
        上記の翻訳は、インドネシア語原本の内容と相違ないことを証明いたします。
      </p>
      <div className="mt-2.5 grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <div>翻訳年月日：{formatJaDate(translator.translatedDate)}</div>
          <div>翻訳者住所：{translator.translatorAddress || "—"}</div>
        </div>
        <div className="flex flex-col justify-end">
          <div>
            翻訳者氏名：{translator.translatorName || "______________________"}
          </div>
          <div className="mt-2 border-b border-[#192741]/60 pb-0.5 text-right text-[9.5px] text-[#192741]/60">
            （署名 / 押印）
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   1. AKTA KELAHIRAN -> 出生証明書 (Shussei Shoumeisho)
   ============================================================================ */
export function AktaKelahiranPrintSheet({
  data,
  translator,
}: {
  data: BirthCertData;
  translator: TranslatorInfo;
}) {
  return (
    <div className="rounded-2xl border-2 border-[#192741] bg-white p-7 text-xs text-[#192741] shadow-sm print:rounded-none print:border print:p-6 print:shadow-none">
      <style>{`@media print { @page { size: A4 portrait; margin: 12mm; } }`}</style>

      <div className="border-b-2 border-[#192741] pb-3 text-center">
        <div className="text-[11px] font-semibold tracking-wider">
          インドネシア共和国 住民登録局
        </div>
        <div className="mt-1 text-xl font-bold tracking-[0.2em]">出生証明書抄本</div>
        <div className="mt-0.5 text-[10px] text-[#192741]/70">
          （日本語訳 ／ Kutipan Akta Kelahiran）
        </div>
        <div className="mt-1.5 text-[11px] font-semibold">
          登録番号：{data.certNo || "______________________"}
        </div>
      </div>

      <p className="mt-4 leading-relaxed">
        インドネシア共和国住民登録台帳に基づき、下記の通り出生の事実を証明する。
      </p>

      <table className="mt-3 w-full border-collapse border border-[#192741]">
        <tbody>
          <tr>
            <th className="w-[32%] border border-[#192741] bg-[#FAF8F3] px-3 py-2 text-left font-bold">
              氏名（Nama Lengkap）
            </th>
            <td className="border border-[#192741] px-3 py-2 text-sm font-bold">
              {data.childName || "—"}
            </td>
          </tr>
          <tr>
            <th className="border border-[#192741] bg-[#FAF8F3] px-3 py-2 text-left font-bold">
              性別（Jenis Kelamin）
            </th>
            <td className="border border-[#192741] px-3 py-2">{data.genderJa || "—"}</td>
          </tr>
          <tr>
            <th className="border border-[#192741] bg-[#FAF8F3] px-3 py-2 text-left font-bold">
              出生地（Tempat Lahir）
            </th>
            <td className="border border-[#192741] px-3 py-2">{data.birthPlace || "—"}</td>
          </tr>
          <tr>
            <th className="border border-[#192741] bg-[#FAF8F3] px-3 py-2 text-left font-bold">
              生年月日（Tanggal Lahir）
            </th>
            <td className="border border-[#192741] px-3 py-2">
              {formatJaDate(data.birthDate)}
            </td>
          </tr>
          <tr>
            <th className="border border-[#192741] bg-[#FAF8F3] px-3 py-2 text-left font-bold">
              出生順位（Anak ke-）
            </th>
            <td className="border border-[#192741] px-3 py-2">
              {data.birthOrder ? `第 ${data.birthOrder} 子` : "—"}
            </td>
          </tr>
          <tr>
            <th className="border border-[#192741] bg-[#FAF8F3] px-3 py-2 text-left font-bold">
              父の氏名（Nama Ayah）
            </th>
            <td className="border border-[#192741] px-3 py-2">{data.fatherName || "—"}</td>
          </tr>
          <tr>
            <th className="border border-[#192741] bg-[#FAF8F3] px-3 py-2 text-left font-bold">
              母の氏名（Nama Ibu）
            </th>
            <td className="border border-[#192741] px-3 py-2">{data.motherName || "—"}</td>
          </tr>
        </tbody>
      </table>

      {/* Issuing Authority Signature */}
      <div className="mt-6 flex justify-end">
        <div className="w-72 text-center text-[11px]">
          <div>
            発行地・発行日：{data.issuedPlace || "____"} ／ {formatJaDate(data.issuedDate)}
          </div>
          <div className="mt-1 font-bold">
            {data.issuingOffice || "住民登録・民事記録局"}
          </div>
          <div>{data.officerTitle || "民事登録事務官"}</div>
          <div className="mt-3 text-[#192741]/60">（署名）（公印）</div>
          <div className="mt-5 border-b border-[#192741] pb-0.5 font-bold">
            {data.officerName || "\u00A0"}
          </div>
          <div className="mt-0.5 text-[10px]">
            公務員番号（NIP）：{data.officerNip || "__________________"}
          </div>
        </div>
      </div>

      <TranslatorCertFooter translator={translator} />
    </div>
  );
}

/* ============================================================================
   2. SURAT / BUKU NIKAH -> 婚姻証明書 (Kon'in Shoumeisho)
   ============================================================================ */
export function SuratNikahPrintSheet({
  data,
  translator,
}: {
  data: MarriageCertData;
  translator: TranslatorInfo;
}) {
  return (
    <div className="rounded-2xl border-2 border-[#192741] bg-white p-7 text-[11px] text-[#192741] shadow-sm print:rounded-none print:border print:p-5 print:shadow-none">
      <style>{`@media print { @page { size: A4 portrait; margin: 10mm; } }`}</style>

      <div className="border-b-2 border-[#192741] pb-2.5 text-center">
        <div className="text-[11px] font-semibold tracking-wider">
          インドネシア共和国 {data.issuingOffice || "宗教省 婚姻登録事務所（KUA）"}
        </div>
        <div className="mt-1 text-xl font-bold tracking-[0.2em]">婚姻証明書</div>
        <div className="mt-0.5 text-[10px] text-[#192741]/70">
          （日本語訳 ／ Kutipan Akta Nikah・Buku Nikah）
        </div>
        <div className="mt-1 font-semibold">
          登録番号：{data.certNo || "______________________"}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3 rounded border border-[#192741]/50 bg-[#FAF8F3] px-3 py-2">
        <div>
          <span className="font-bold">婚姻年月日：</span>
          {formatJaDate(data.marriageDate)}
        </div>
        <div>
          <span className="font-bold">婚姻場所：</span>
          {data.marriagePlace || "—"}
        </div>
      </div>

      {/* Husband & Wife Side-by-side Table */}
      <table className="mt-3 w-full border-collapse border border-[#192741]">
        <thead>
          <tr className="bg-[#FAF8F3] font-bold">
            <th className="w-[22%] border border-[#192741] px-2 py-1.5 text-left">項目</th>
            <th className="w-[39%] border border-[#192741] px-2 py-1.5 text-left">
              夫（Suami）
            </th>
            <th className="w-[39%] border border-[#192741] px-2 py-1.5 text-left">
              妻（Istri）
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left">氏名</th>
            <td className="border border-[#192741] px-2 py-1.5 font-bold">
              {data.husbandName || "—"}
            </td>
            <td className="border border-[#192741] px-2 py-1.5 font-bold">
              {data.wifeName || "—"}
            </td>
          </tr>
          <tr>
            <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left">
              出生地・生年月日
            </th>
            <td className="border border-[#192741] px-2 py-1.5">
              {data.husbandBirthPlace || "—"} ／ {formatJaDate(data.husbandBirthDate)}
            </td>
            <td className="border border-[#192741] px-2 py-1.5">
              {data.wifeBirthPlace || "—"} ／ {formatJaDate(data.wifeBirthDate)}
            </td>
          </tr>
          <tr>
            <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left">
              国籍・宗教
            </th>
            <td className="border border-[#192741] px-2 py-1.5">
              {data.husbandNationalityJa} ／ {data.husbandReligionJa}
            </td>
            <td className="border border-[#192741] px-2 py-1.5">
              {data.wifeNationalityJa} ／ {data.wifeReligionJa}
            </td>
          </tr>
          <tr>
            <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left">職業</th>
            <td className="border border-[#192741] px-2 py-1.5">
              {data.husbandOccupationJa || "—"}
            </td>
            <td className="border border-[#192741] px-2 py-1.5">
              {data.wifeOccupationJa || "—"}
            </td>
          </tr>
          <tr>
            <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left">住所</th>
            <td className="border border-[#192741] px-2 py-1.5">
              {data.husbandAddress || "—"}
            </td>
            <td className="border border-[#192741] px-2 py-1.5">
              {data.wifeAddress || "—"}
            </td>
          </tr>
          <tr>
            <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left">
              父の氏名
            </th>
            <td className="border border-[#192741] px-2 py-1.5">
              {data.husbandFather || "—"}
            </td>
            <td className="border border-[#192741] px-2 py-1.5">
              {data.wifeFather || "—"}
            </td>
          </tr>
          <tr>
            <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left">
              母の氏名
            </th>
            <td className="border border-[#192741] px-2 py-1.5">
              {data.husbandMother || "—"}
            </td>
            <td className="border border-[#192741] px-2 py-1.5">
              {data.wifeMother || "—"}
            </td>
          </tr>
        </tbody>
      </table>

      <div className="mt-5 flex justify-end">
        <div className="w-72 text-center">
          <div>発行日：{formatJaDate(data.issuedDate)}</div>
          <div className="mt-0.5 font-bold">
            {data.issuingOffice || "婚姻登録事務所長（Kepala KUA）"}
          </div>
          <div className="mt-2.5 text-[#192741]/60">（署名）（公印）</div>
          <div className="mt-4 border-b border-[#192741] pb-0.5 font-bold">
            {data.officerName || "\u00A0"}
          </div>
          <div className="mt-0.5 text-[10px]">
            公務員番号（NIP）：{data.officerNip || "__________________"}
          </div>
        </div>
      </div>

      <TranslatorCertFooter translator={translator} />
    </div>
  );
}

/* ============================================================================
   3. IJAZAH -> 卒業証明書 (Sotsugyou Shoumeisho)
   ============================================================================ */
export function IjazahPrintSheet({
  data,
  translator,
}: {
  data: DiplomaCertData;
  translator: TranslatorInfo;
}) {
  return (
    <div className="rounded-2xl border-2 border-[#192741] bg-white p-7 text-xs text-[#192741] shadow-sm print:rounded-none print:border print:p-6 print:shadow-none">
      <style>{`@media print { @page { size: A4 portrait; margin: 12mm; } }`}</style>

      <div className="border-b-2 border-[#192741] pb-3 text-center">
        <div className="text-xs font-semibold tracking-wider">
          {data.institutionName || "（教育機関名 / Nama Universitas atau Sekolah）"}
        </div>
        <div className="mt-1 text-xl font-bold tracking-[0.25em]">卒業証明書</div>
        <div className="mt-0.5 text-[10px] text-[#192741]/70">
          （日本語訳 ／ Ijazah・Certificate of Graduation）
        </div>
        <div className="mt-1.5 text-[11px] font-semibold">
          証明書番号：{data.certNo || "______________________"}
        </div>
      </div>

      <table className="mt-4 w-full border-collapse border border-[#192741]">
        <tbody>
          <tr>
            <th className="w-[32%] border border-[#192741] bg-[#FAF8F3] px-3 py-2 text-left font-bold">
              氏名（Nama）
            </th>
            <td className="border border-[#192741] px-3 py-2 text-sm font-bold">
              {data.studentName || "—"}
            </td>
          </tr>
          <tr>
            <th className="border border-[#192741] bg-[#FAF8F3] px-3 py-2 text-left font-bold">
              学籍番号（NIM / NISN）
            </th>
            <td className="border border-[#192741] px-3 py-2">{data.studentId || "—"}</td>
          </tr>
          <tr>
            <th className="border border-[#192741] bg-[#FAF8F3] px-3 py-2 text-left font-bold">
              出生地・生年月日
            </th>
            <td className="border border-[#192741] px-3 py-2">
              {data.birthPlace || "—"} ／ {formatJaDate(data.birthDate)}
            </td>
          </tr>
          <tr>
            <th className="border border-[#192741] bg-[#FAF8F3] px-3 py-2 text-left font-bold">
              教育機関名（学校・大学名）
            </th>
            <td className="border border-[#192741] px-3 py-2 font-semibold">
              {data.institutionName || "—"}
            </td>
          </tr>
          <tr>
            <th className="border border-[#192741] bg-[#FAF8F3] px-3 py-2 text-left font-bold">
              学部・学科・専攻（Jurusan）
            </th>
            <td className="border border-[#192741] px-3 py-2">{data.facultyMajor || "—"}</td>
          </tr>
          <tr>
            <th className="border border-[#192741] bg-[#FAF8F3] px-3 py-2 text-left font-bold">
              学位・卒業区分（Gelar）
            </th>
            <td className="border border-[#192741] px-3 py-2 font-semibold">
              {data.degreeJa || "—"}
            </td>
          </tr>
          {data.enrollmentDate && (
            <tr>
              <th className="border border-[#192741] bg-[#FAF8F3] px-3 py-2 text-left font-bold">
                入学年月日（Tanggal Masuk）
              </th>
              <td className="border border-[#192741] px-3 py-2">
                {formatJaDate(data.enrollmentDate)}
              </td>
            </tr>
          )}
          <tr>
            <th className="border border-[#192741] bg-[#FAF8F3] px-3 py-2 text-left font-bold">
              卒業年月日（Tanggal Lulus）
            </th>
            <td className="border border-[#192741] px-3 py-2 font-bold">
              {formatJaDate(data.graduationDate)}
            </td>
          </tr>
        </tbody>
      </table>

      <p className="mt-4 leading-relaxed">
        上記の者は、所定の全課程を修了し、本機関を卒業したことを証明する。
      </p>

      <div className="mt-5 flex justify-end">
        <div className="w-72 text-center text-[11px]">
          <div>
            {data.issuedPlace || "____"} ／ {formatJaDate(data.issuedDate)}
          </div>
          <div className="mt-1 font-bold">{data.signerTitleJa || "学長（Rektor）"}</div>
          <div className="mt-3 text-[#192741]/60">（署名）（公印）</div>
          <div className="mt-5 border-b border-[#192741] pb-0.5 font-bold">
            {data.signerName || "\u00A0"}
          </div>
        </div>
      </div>

      <TranslatorCertFooter translator={translator} />
    </div>
  );
}
