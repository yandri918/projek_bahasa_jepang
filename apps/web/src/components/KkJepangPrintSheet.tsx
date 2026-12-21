"use client";

import React from "react";

export interface KkMember {
  fullName: string;
  nik: string;
  genderJa: string;
  birthPlace: string;
  birthDate: string; // YYYY-MM-DD
  religionJa: string;
  educationJa: string;
  occupationJa: string;
  maritalJa: string;
  relationJa: string;
  nationalityJa: string;
  passportNo: string;
  kitasNo: string;
  fatherName: string;
  motherName: string;
}

export interface KkHeaderData {
  blankoNo: string;
  kkNumber: string;
  headName: string;
  address: string;
  rtRw: string;
  desaKelurahan: string;
  kecamatan: string;
  kabupatenKota: string;
  kodePos: string;
  provinsi: string;
  issuedDate: string; // YYYY-MM-DD
  headSignName: string;
  officerName: string;
  officerNip: string;
}

interface KkJepangPrintSheetProps {
  header: KkHeaderData;
  members: KkMember[];
}

function splitDateParts(iso: string): { y: string; m: string; d: string } | null {
  if (!iso) return null;
  const parts = iso.split("-");
  if (parts.length !== 3) return null;
  return {
    y: `${parts[0]}年`,
    m: `${Number(parts[1])}月`,
    d: `${Number(parts[2])}日`,
  };
}

function cell(v: string): string {
  return v && v.trim() ? v.trim() : "-";
}

export function KkJepangPrintSheet({ header, members }: KkJepangPrintSheetProps) {
  // Always pad to 10 rows just like official Kartu Keluarga / Excel Print sheet
  const rows: (KkMember | null)[] = Array.from({ length: 10 }, (_, idx) => {
    const m = members[idx];
    if (!m) return null;
    const hasAny =
      m.fullName.trim() ||
      m.nik.trim() ||
      m.birthPlace.trim() ||
      m.birthDate.trim() ||
      m.fatherName.trim() ||
      m.motherName.trim();
    return hasAny ? m : null;
  });

  const issuedParts = splitDateParts(header.issuedDate);

  return (
    <div className="overflow-x-auto">
      <style>{`
        @media print {
          @page {
            size: A4 landscape;
            margin: 8mm;
          }
        }
      `}</style>

      <div className="min-w-[920px] rounded-2xl border-2 border-[#192741] bg-white p-5 text-[10px] leading-tight text-[#192741] shadow-sm print:min-w-0 print:rounded-none print:border print:p-3 print:shadow-none">
        {/* Top Row: Title + K. Serial */}
        <div className="relative flex items-start justify-center pb-1">
          <div className="text-center">
            <div className="text-xl font-bold tracking-[0.25em]">戸籍謄本</div>
            <div className="mt-0.5 text-xs font-semibold">
              番号. {header.kkNumber || "________________"}
            </div>
          </div>
          <div className="absolute right-0 top-0 text-xs font-bold">
            K. {header.blankoNo || "__________"}
          </div>
        </div>

        {/* Header Metadata (Left 4 rows / Right 4 rows matching Print sheet rows 4-7) */}
        <div className="mt-2 grid grid-cols-2 gap-x-8 text-[10.5px]">
          <div className="space-y-0.5">
            <div className="grid grid-cols-[95px_10px_1fr]">
              <span className="font-semibold">家長名</span>
              <span>:</span>
              <span className="font-bold">{header.headName || ""}</span>
            </div>
            <div className="grid grid-cols-[95px_10px_1fr]">
              <span className="font-semibold">住所</span>
              <span>:</span>
              <span>{header.address || ""}</span>
            </div>
            <div className="grid grid-cols-[95px_10px_1fr]">
              <span className="font-semibold">隣組・民組番号</span>
              <span>:</span>
              <span>{header.rtRw || ""}</span>
            </div>
            <div className="grid grid-cols-[95px_10px_1fr]">
              <span className="font-semibold">村</span>
              <span>:</span>
              <span>{header.desaKelurahan || ""}</span>
            </div>
          </div>

          <div className="space-y-0.5">
            <div className="grid grid-cols-[75px_10px_1fr]">
              <span className="font-semibold">郡</span>
              <span>:</span>
              <span>{header.kecamatan || ""}</span>
            </div>
            <div className="grid grid-cols-[75px_10px_1fr]">
              <span className="font-semibold">市</span>
              <span>:</span>
              <span>{header.kabupatenKota || ""}</span>
            </div>
            <div className="grid grid-cols-[75px_10px_1fr]">
              <span className="font-semibold">郵便番号</span>
              <span>:</span>
              <span>{header.kodePos || ""}</span>
            </div>
            <div className="grid grid-cols-[75px_10px_1fr]">
              <span className="font-semibold">州</span>
              <span>:</span>
              <span>{header.provinsi || ""}</span>
            </div>
          </div>
        </div>

        {/* TABLE 1: Columns (1) to (8) */}
        <table className="mt-2.5 w-full border-collapse border border-[#192741] text-center">
          <thead>
            <tr className="bg-white font-bold">
              <th className="w-[26px] border border-[#192741] px-1 py-1">番</th>
              <th className="w-[21%] border border-[#192741] px-1 py-1">姓名</th>
              <th className="w-[15%] border border-[#192741] px-1 py-1">人口登録番号</th>
              <th className="w-[6%] border border-[#192741] px-1 py-1">性別</th>
              <th className="w-[11%] border border-[#192741] px-1 py-1">出身地</th>
              <th colSpan={3} className="w-[14%] border border-[#192741] px-1 py-1">
                生年月日
              </th>
              <th className="w-[9%] border border-[#192741] px-1 py-1">宗教</th>
              <th className="w-[10%] border border-[#192741] px-1 py-1">学歴</th>
              <th className="w-[10%] border border-[#192741] px-1 py-1">職業</th>
            </tr>
            <tr className="bg-[#D9D9D9] text-[9px] font-semibold">
              <th className="border border-[#192741] py-0.5" />
              <th className="border border-[#192741] py-0.5">(1)</th>
              <th className="border border-[#192741] py-0.5">(2)</th>
              <th className="border border-[#192741] py-0.5">(3)</th>
              <th className="border border-[#192741] py-0.5">(4)</th>
              <th colSpan={3} className="border border-[#192741] py-0.5">
                (5)
              </th>
              <th className="border border-[#192741] py-0.5">(6)</th>
              <th className="border border-[#192741] py-0.5">(7)</th>
              <th className="border border-[#192741] py-0.5">(8)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((m, idx) => {
              const bd = m ? splitDateParts(m.birthDate) : null;
              return (
                <tr key={idx} className="h-[20px]">
                  <td className="border border-[#192741] px-1">{idx + 1}</td>
                  <td className="border border-[#192741] px-1.5 text-left font-medium">
                    {m ? cell(m.fullName) : "-"}
                  </td>
                  <td className="border border-[#192741] px-1 font-mono text-[9.5px]">
                    {m ? cell(m.nik) : "-"}
                  </td>
                  <td className="border border-[#192741] px-1">
                    {m ? cell(m.genderJa) : "-"}
                  </td>
                  <td className="border border-[#192741] px-1">
                    {m ? cell(m.birthPlace) : "-"}
                  </td>
                  <td className="w-[44px] border border-[#192741] px-0.5">
                    {bd ? bd.y : ""}
                  </td>
                  <td className="w-[30px] border border-[#192741] px-0.5">
                    {bd ? bd.m : "-"}
                  </td>
                  <td className="w-[30px] border border-[#192741] px-0.5">
                    {bd ? bd.d : ""}
                  </td>
                  <td className="border border-[#192741] px-1">
                    {m ? cell(m.religionJa) : "-"}
                  </td>
                  <td className="border border-[#192741] px-1">
                    {m ? cell(m.educationJa) : "-"}
                  </td>
                  <td className="border border-[#192741] px-1">
                    {m ? cell(m.occupationJa) : "-"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* TABLE 2: Columns (9) to (15) */}
        <table className="mt-2.5 w-full border-collapse border border-[#192741] text-center">
          <thead>
            <tr className="bg-white font-bold">
              <th rowSpan={2} className="w-[26px] border border-[#192741] px-1 py-1">
                番
              </th>
              <th rowSpan={2} className="w-[9%] border border-[#192741] px-1 py-1">
                現状
              </th>
              <th rowSpan={2} className="w-[11%] border border-[#192741] px-1 py-1">
                家族関係
              </th>
              <th rowSpan={2} className="w-[11%] border border-[#192741] px-1 py-1">
                国籍
              </th>
              <th colSpan={2} className="border border-[#192741] px-1 py-0.5">
                入国文書
              </th>
              <th colSpan={2} className="border border-[#192741] px-1 py-0.5">
                両親の名
              </th>
            </tr>
            <tr className="bg-white font-bold">
              <th className="w-[14%] border border-[#192741] px-1 py-0.5">パスポート番号</th>
              <th className="w-[15%] border border-[#192741] px-1 py-0.5">
                在留資格認定書番号
              </th>
              <th className="w-[18%] border border-[#192741] px-1 py-0.5">父</th>
              <th className="w-[18%] border border-[#192741] px-1 py-0.5">母</th>
            </tr>
            <tr className="bg-[#D9D9D9] text-[9px] font-semibold">
              <th className="border border-[#192741] py-0.5" />
              <th className="border border-[#192741] py-0.5">(9)</th>
              <th className="border border-[#192741] py-0.5">(10)</th>
              <th className="border border-[#192741] py-0.5">(11)</th>
              <th className="border border-[#192741] py-0.5">(12)</th>
              <th className="border border-[#192741] py-0.5">(13)</th>
              <th className="border border-[#192741] py-0.5">(14)</th>
              <th className="border border-[#192741] py-0.5">(15)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((m, idx) => (
              <tr key={idx} className="h-[20px]">
                <td className="border border-[#192741] px-1">{idx + 1}</td>
                <td className="border border-[#192741] px-1">
                  {m ? cell(m.maritalJa) : "-"}
                </td>
                <td className="border border-[#192741] px-1">
                  {m ? cell(m.relationJa) : "-"}
                </td>
                <td className="border border-[#192741] px-1">
                  {m ? cell(m.nationalityJa) : "-"}
                </td>
                <td className="border border-[#192741] px-1">
                  {m ? cell(m.passportNo) : "-"}
                </td>
                <td className="border border-[#192741] px-1">
                  {m ? cell(m.kitasNo) : "-"}
                </td>
                <td className="border border-[#192741] px-1.5 text-left">
                  {m ? cell(m.fatherName) : "-"}
                </td>
                <td className="border border-[#192741] px-1.5 text-left">
                  {m ? cell(m.motherName) : "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* FOOTER: Issued Date & 4 Copies | Kepala Keluarga | Dukcapil Officer */}
        <div className="mt-3 grid grid-cols-[1.1fr_1fr_1.2fr] items-start gap-4 text-[10px]">
          {/* Left: 発行日 + 第1〜4枚目 */}
          <div className="space-y-0.5">
            <div className="grid grid-cols-[56px_10px_1fr]">
              <span className="font-semibold">発行日</span>
              <span>:</span>
              <span>
                {issuedParts
                  ? `${issuedParts.y} ${issuedParts.m} ${issuedParts.d}`
                  : "____年 __月 __日"}
              </span>
            </div>
            <div className="grid grid-cols-[56px_10px_1fr]">
              <span>第1枚目</span>
              <span>:</span>
              <span>家長用</span>
            </div>
            <div className="grid grid-cols-[56px_10px_1fr]">
              <span>第2枚目</span>
              <span>:</span>
              <span>隣組長用</span>
            </div>
            <div className="grid grid-cols-[56px_10px_1fr]">
              <span>第3枚目</span>
              <span>:</span>
              <span>村長用</span>
            </div>
            <div className="grid grid-cols-[56px_10px_1fr]">
              <span>第4枚目</span>
              <span>:</span>
              <span>郡長用</span>
            </div>
          </div>

          {/* Center: 家長 */}
          <div className="text-center">
            <div className="font-bold">家長</div>
            <div className="mt-2 text-[#192741]/60">（署名）</div>
            <div className="mt-5 border-b border-[#192741] pb-0.5 font-bold">
              {header.headSignName || header.headName || "\u00A0"}
            </div>
            <div className="mt-0.5 text-[9.5px]">指印又は署名</div>
          </div>

          {/* Right: 民事登録事務官 */}
          <div className="text-center">
            <div className="font-bold">民事登録事務官</div>
            <div className="mt-2 text-[#192741]/60">（署名）（公印）</div>
            <div className="mt-5 border-b border-[#192741] pb-0.5 font-bold">
              {header.officerName || "\u00A0"}
            </div>
            <div className="mt-0.5 text-[9.5px]">
              公務員番号：{header.officerNip || "__________________"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
