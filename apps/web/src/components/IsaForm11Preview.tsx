"use client";

import React from "react";

export interface HistoryRow {
  period: string;
  detail: string;
}

export interface PastInternRow {
  period: string;
  status: string;
  organization: string;
  supervisingOrg: string;
}

interface IsaForm11PreviewProps {
  fullName: string;
  kanjiName: string;
  gender: string;
  birthDate: string;
  nationality: string;
  fluentLanguages: string;
  address: string;
  phone: string;
  eduRows: HistoryRow[];
  workRows: HistoryRow[];
  langCert: string;
  skillCert: string;
  otherLicenses: string;
  pastInternRows: PastInternRow[];
}

function formatDateJa(isoDate: string): string {
  if (!isoDate) return "____年 ____月 ____日";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  return `${parts[0]}年 ${Number(parts[1])}月 ${Number(parts[2])}日`;
}

export function IsaForm11Preview({
  fullName,
  kanjiName,
  gender,
  birthDate,
  nationality,
  fluentLanguages,
  address,
  phone,
  eduRows,
  workRows,
  langCert,
  skillCert,
  otherLicenses,
  pastInternRows,
}: IsaForm11PreviewProps) {
  const today = new Date();
  const todayJa = `${today.getFullYear()}年 ${today.getMonth() + 1}月 ${today.getDate()}日`;

  const isMale = gender.includes("男性");
  const isFemale = gender.includes("女性");

  const combinedHistory: { period: string; detail: string; kind: string }[] = [
    ...eduRows
      .filter((r) => r.detail.trim())
      .map((r) => ({ ...r, kind: "学歴" })),
    ...workRows
      .filter((r) => r.detail.trim())
      .map((r) => ({ ...r, kind: "職歴" })),
  ];

  const licenses = [langCert, skillCert, otherLicenses]
    .map((s) => s.trim())
    .filter(Boolean);

  const validInternRows = pastInternRows.filter(
    (r) =>
      r.period.trim() ||
      r.status.trim() ||
      r.organization.trim() ||
      r.supervisingOrg.trim()
  );

  return (
    <div className="rounded-2xl border-2 border-[#192741] bg-white p-6 text-[11px] text-[#192741] shadow-sm print:rounded-none print:border print:p-4 print:shadow-none">
      {/* Official Form Code Header */}
      <div className="flex items-start justify-between border-b-2 border-[#192741] pb-2">
        <div>
          <div className="text-[10px] font-semibold text-[#192741]/70">
            参考様式第１－１号（出入国在留管理庁 特定技能申請用）
          </div>
          <div className="mt-0.5 text-base font-bold tracking-wider">
            特定技能外国人の履歴書
          </div>
          <div className="text-[10px] font-medium text-[#192741]/70">
            Curriculum Vitae Pekerja Asing Berketerampilan Khusus (Format Referensi 1-1)
          </div>
        </div>
        <div className="text-right text-[10px] text-[#192741]/75">
          <div>出入国在留管理庁 準拠</div>
          <div>JP / ID Dwibahasa</div>
        </div>
      </div>

      {/* ①–⑥ Core Identity Table */}
      <table className="mt-3 w-full border-collapse">
        <tbody>
          <tr>
            <th className="w-[30%] border border-[#192741]/60 bg-[#FAF8F3] px-2.5 py-1.5 text-left align-top font-bold">
              ① 氏名
              <div className="text-[9px] font-normal text-[#192741]/65">
                Nama (sesuai paspor)
              </div>
            </th>
            <td className="border border-[#192741]/60 px-2.5 py-1.5">
              <div className="flex flex-col gap-1">
                <div>
                  <span className="text-[10px] text-[#192741]/65">英字 (Alfabet): </span>
                  <span className="text-sm font-bold tracking-wide">
                    {fullName || "（パスポート表記のローマ字を入力）"}
                  </span>
                </div>
                <div className="border-t border-dashed border-[#192741]/25 pt-1">
                  <span className="text-[10px] text-[#192741]/65">漢字 (Kanji, bila ada): </span>
                  <span>{kanjiName.trim() || "—"}</span>
                </div>
              </div>
            </td>
          </tr>

          <tr>
            <th className="border border-[#192741]/60 bg-[#FAF8F3] px-2.5 py-1.5 text-left font-bold">
              ② 性別
              <div className="text-[9px] font-normal text-[#192741]/65">Jenis kelamin</div>
            </th>
            <td className="border border-[#192741]/60 px-2.5 py-1.5">
              <span className={isMale ? "font-bold underline" : "text-[#192741]/55"}>
                {isMale ? "☑" : "☐"} 男 (Laki-laki)
              </span>
              <span className="mx-3">/</span>
              <span className={isFemale ? "font-bold underline" : "text-[#192741]/55"}>
                {isFemale ? "☑" : "☐"} 女 (Perempuan)
              </span>
            </td>
          </tr>

          <tr>
            <th className="border border-[#192741]/60 bg-[#FAF8F3] px-2.5 py-1.5 text-left font-bold">
              ③ 生年月日
              <div className="text-[9px] font-normal text-[#192741]/65">Tanggal lahir</div>
            </th>
            <td className="border border-[#192741]/60 px-2.5 py-1.5">
              {formatDateJa(birthDate)}
            </td>
          </tr>

          <tr>
            <th className="border border-[#192741]/60 bg-[#FAF8F3] px-2.5 py-1.5 text-left font-bold">
              ④ 国籍・地域
              <div className="text-[9px] font-normal text-[#192741]/65">
                Warga negara / Wilayah
              </div>
            </th>
            <td className="border border-[#192741]/60 px-2.5 py-1.5">
              {nationality || "インドネシア / INDONESIA"}
            </td>
          </tr>

          <tr>
            <th className="border border-[#192741]/60 bg-[#FAF8F3] px-2.5 py-1.5 text-left font-bold">
              ⑤ 十分に理解できる言語
              <div className="text-[9px] font-normal text-[#192741]/65">
                Bahasa yang dikuasai dengan baik
              </div>
            </th>
            <td className="border border-[#192741]/60 px-2.5 py-1.5">
              {fluentLanguages || "インドネシア語、日本語"}
            </td>
          </tr>

          <tr>
            <th className="border border-[#192741]/60 bg-[#FAF8F3] px-2.5 py-1.5 text-left align-top font-bold">
              ⑥ 本国又は居住国における住所・電話番号
              <div className="text-[9px] font-normal text-[#192741]/65">
                Alamat &amp; telepon di negara asal / tempat tinggal
              </div>
            </th>
            <td className="border border-[#192741]/60 px-2.5 py-1.5">
              <div>住所 (Alamat): {address || "—"}</div>
              <div className="mt-0.5">電話番号 (Telp): {phone || "—"}</div>
            </td>
          </tr>
        </tbody>
      </table>

      {/* ⑦ Education & Work History */}
      <div className="mt-3">
        <div className="font-bold">
          ⑦ 学歴・職歴{" "}
          <span className="text-[10px] font-normal text-[#192741]/65">
            (Latar belakang pendidikan terakhir &amp; riwayat pekerjaan utama)
          </span>
        </div>
        <table className="mt-1 w-full border-collapse">
          <thead>
            <tr className="bg-[#FAF8F3]">
              <th className="w-[26%] border border-[#192741]/60 px-2 py-1 text-left">
                年・月 (Tahun/Bulan)
              </th>
              <th className="w-[12%] border border-[#192741]/60 px-2 py-1 text-left">
                区分
              </th>
              <th className="border border-[#192741]/60 px-2 py-1 text-left">
                最終学歴・主たる職歴 (Pendidikan / Pekerjaan)
              </th>
            </tr>
          </thead>
          <tbody>
            {combinedHistory.length > 0 ? (
              combinedHistory.map((row, idx) => (
                <tr key={idx}>
                  <td className="border border-[#192741]/60 px-2 py-1 font-medium">
                    {row.period || "—"}
                  </td>
                  <td className="border border-[#192741]/60 px-2 py-1 text-center">
                    {row.kind}
                  </td>
                  <td className="border border-[#192741]/60 px-2 py-1">{row.detail}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={3}
                  className="border border-[#192741]/60 px-2 py-2 text-center text-[#192741]/55"
                >
                  （学歴・職歴を入力してください）
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ⑧ Qualifications & Licenses */}
      <div className="mt-3">
        <div className="font-bold">
          ⑧ 資格・免許{" "}
          <span className="text-[10px] font-normal text-[#192741]/65">
            (Kualifikasi &amp; Lisensi: JFT-Basic / JLPT / Ujian Keterampilan SSW)
          </span>
        </div>
        <div className="mt-1 rounded border border-[#192741]/60 px-2.5 py-2">
          {licenses.length > 0 ? (
            <ul className="list-disc space-y-0.5 pl-4">
              {licenses.map((lic, idx) => (
                <li key={idx}>{lic}</li>
              ))}
            </ul>
          ) : (
            <span className="text-[#192741]/55">なし (Tidak ada)</span>
          )}
        </div>
      </div>

      {/* ⑨ Past Technical Intern Residence History in Japan */}
      <div className="mt-3">
        <div className="font-bold">
          ⑨ 過去に技能実習生として本邦に在留していた場合は、その在留歴
          <div className="text-[9px] font-normal text-[#192741]/65">
            Jika pernah tinggal di Jepang sebagai pekerja magang (Ginou Jisshuu), tuliskan riwayat berikut
          </div>
        </div>
        <table className="mt-1 w-full border-collapse">
          <thead>
            <tr className="bg-[#FAF8F3]">
              <th className="w-[22%] border border-[#192741]/60 px-2 py-1 text-left">
                年・月
                <div className="text-[9px] font-normal">Periode</div>
              </th>
              <th className="w-[22%] border border-[#192741]/60 px-2 py-1 text-left">
                在留資格
                <div className="text-[9px] font-normal">Izin Tinggal</div>
              </th>
              <th className="w-[28%] border border-[#192741]/60 px-2 py-1 text-left">
                所属機関等
                <div className="text-[9px] font-normal">Perusahaan Penerima</div>
              </th>
              <th className="w-[28%] border border-[#192741]/60 px-2 py-1 text-left">
                監理団体
                <div className="text-[9px] font-normal">Kumiai / Pengawas</div>
              </th>
            </tr>
          </thead>
          <tbody>
            {validInternRows.length > 0 ? (
              validInternRows.map((row, idx) => (
                <tr key={idx}>
                  <td className="border border-[#192741]/60 px-2 py-1">{row.period || "—"}</td>
                  <td className="border border-[#192741]/60 px-2 py-1">{row.status || "—"}</td>
                  <td className="border border-[#192741]/60 px-2 py-1">
                    {row.organization || "—"}
                  </td>
                  <td className="border border-[#192741]/60 px-2 py-1">
                    {row.supervisingOrg || "—"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={4}
                  className="border border-[#192741]/60 px-2 py-1.5 text-center text-[#192741]/65"
                >
                  該当なし（Belum pernah tinggal di Jepang sebagai pemagang / Ginou Jisshuu）
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Official Declaration & Signature Footer */}
      <div className="mt-4 border-t-2 border-[#192741] pt-3">
        <p className="font-semibold">
          上記の記載内容は、事実と相違ありません。
        </p>
        <p className="text-[10px] text-[#192741]/70">
          Saya dengan ini menyatakan bahwa pernyataan yang tertulis di atas adalah benar sesuai fakta.
        </p>

        <div className="mt-3 grid grid-cols-2 gap-4">
          <div>
            <div className="text-[10px] text-[#192741]/65">
              作成年月日 (Disusun tanggal)
            </div>
            <div className="mt-1 border-b border-[#192741]/60 pb-1 font-medium">
              {todayJa}
            </div>
          </div>
          <div>
            <div className="text-[10px] text-[#192741]/65">
              特定技能外国人の署名 (Tanda tangan pemohon)
            </div>
            <div className="mt-1 h-7 border-b border-[#192741]/60" />
          </div>
        </div>
      </div>
    </div>
  );
}
