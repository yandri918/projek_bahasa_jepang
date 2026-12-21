"use client";

import React from "react";
import {
  calcBmi,
  fmtIdDate,
  fmtJaDate,
  type Form13Data,
  type Form16Data,
  type Form17Data,
  type IsaSharedProfile,
} from "@/types/isaForms";

const SHEET_CLS =
  "rounded-2xl border-2 border-[#192741] bg-white p-6 text-[10.5px] leading-snug text-[#192741] shadow-sm print:rounded-none print:border print:p-4 print:shadow-none";

/* ============================================================================
   参考様式第1-3号 (+別紙): 健康診断個人票 & 受診者の申告書
   ============================================================================ */
export function PrintForm13({
  p,
  d,
}: {
  p: IsaSharedProfile;
  d: Form13Data;
}) {
  const bmi = calcBmi(d.heightCm, d.weightKg);

  return (
    <div className="space-y-4">
      <div className={SHEET_CLS}>
        <div className="flex justify-between text-[10px]">
          <div>
            <div>参考様式第１－３号</div>
            <div>Format Referensi 1-3</div>
          </div>
          <div className="text-right font-semibold">出入国在留管理庁 特定技能申請用</div>
        </div>
        <div className="mt-1 text-center">
          <div className="text-base font-bold tracking-[0.2em]">健康診断個人票</div>
          <div className="text-[11px]">Lembar Pemeriksaan Kesehatan Pribadi</div>
        </div>

        <table className="mt-3 w-full border-collapse border border-[#192741]">
          <tbody>
            <tr>
              <th className="w-[16%] border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                氏名 / NAMA
              </th>
              <td className="w-[34%] border border-[#192741] px-2 py-1 font-bold">
                {p.workerName || "—"}
              </td>
              <th className="w-[18%] border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                生年月日 / Tgl Lahir
              </th>
              <td className="w-[16%] border border-[#192741] px-2 py-1">
                {fmtJaDate(p.birthDate)}
              </td>
              <th className="w-[16%] border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                検診日: {fmtJaDate(d.examDate)}
              </th>
            </tr>
            <tr>
              <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                業務歴 / Riwayat Kerja
              </th>
              <td className="border border-[#192741] px-2 py-1">{d.workHistory || "—"}</td>
              <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                性別 / Jenis Kelamin
              </th>
              <td className="border border-[#192741] px-2 py-1">
                {p.gender === "male" ? "☑ 男 / ☐ 女" : "☐ 男 / ☑ 女"}
              </td>
              <td className="border border-[#192741] px-2 py-1">
                年齢 / Usia: <strong>{d.age || "—"}</strong> 歳
              </td>
            </tr>
          </tbody>
        </table>

        {/* Measurements & Lab Results */}
        <table className="mt-2 w-full border-collapse border border-[#192741]">
          <tbody>
            <tr>
              <th className="w-[24%] border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                既往歴 / Riwayat Penyakit
              </th>
              <td className="w-[26%] border border-[#192741] px-2 py-1">
                {d.pastMedical || "なし (Tidak ada)"}
              </td>
              <th className="w-[28%] border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                血圧 / Tekanan Darah (mmHg)
              </th>
              <td className="w-[22%] border border-[#192741] px-2 py-1">
                {d.bloodPressure || "—"}
              </td>
            </tr>
            <tr>
              <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                自覚症状 / Gejala Subjektif
              </th>
              <td className="border border-[#192741] px-2 py-1">
                {d.subjectiveSymptoms || "なし"}
              </td>
              <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                貧血検査 / Hemoglobin &amp; RBC
              </th>
              <td className="border border-[#192741] px-2 py-1">
                Hb: {d.hemoglobin || "—"} g/dL · RBC: {d.rbc || "—"}
              </td>
            </tr>
            <tr>
              <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                他覚症状 / Gejala Objektif
              </th>
              <td className="border border-[#192741] px-2 py-1">
                {d.objectiveSymptoms || "なし"}
              </td>
              <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                肝機能 / Fungsi Hati (IU/L)
              </th>
              <td className="border border-[#192741] px-2 py-1">
                GOT:{d.got || "-"} / GPT:{d.gpt || "-"} / γ-GTP:{d.gammaGtp || "-"}
              </td>
            </tr>
            <tr>
              <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                身長 / 体重 / BMI / 腹囲
              </th>
              <td className="border border-[#192741] px-2 py-1">
                {d.heightCm || "-"} cm / {d.weightKg || "-"} kg / BMI:{" "}
                <strong>{bmi}</strong> / 腹囲 {d.waistCm || "-"} cm
              </td>
              <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                血中脂質 / Lipid (mg/dL)
              </th>
              <td className="border border-[#192741] px-2 py-1">
                LDL:{d.ldl || "-"} / HDL:{d.hdl || "-"} / TG:{d.triglyceride || "-"}
              </td>
            </tr>
            <tr>
              <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                視力 / Daya Pandang
              </th>
              <td className="border border-[#192741] px-2 py-1">
                右(Kanan): {d.visionRight || "—"} ／ 左(Kiri): {d.visionLeft || "—"}
              </td>
              <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                血糖・尿 / Gula Darah &amp; Urine
              </th>
              <td className="border border-[#192741] px-2 py-1">
                血糖:{d.bloodSugar || "-"} · 糖:{d.urineGlucose || "-"} · 蛋白:
                {d.urineProtein || "-"}
              </td>
            </tr>
            <tr>
              <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                聴力 / Pendengaran (1000/4000Hz)
              </th>
              <td className="border border-[#192741] px-2 py-1">
                {d.hearingNormal
                  ? "☑ 1 所見なし (Normal)"
                  : "☑ 2 所見あり (Gangguan)"}
              </td>
              <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                心電図 / Elektrokardiograf
              </th>
              <td className="border border-[#192741] px-2 py-1">{d.ecg || "異常なし"}</td>
            </tr>
            <tr>
              <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                結核等 / Rontgen Dada (TBC)
              </th>
              <td className="border border-[#192741] px-2 py-1">
                撮影日: {fmtJaDate(d.xrayDate)} · 所見: {d.xrayFinding || "異常なし"}
              </td>
              <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                医師の診断 / Diagnosis Dokter
              </th>
              <td className="border border-[#192741] px-2 py-1 font-bold">
                {d.doctorDiagnosis || "異常なし (Tidak ada kelainan)"}
              </td>
            </tr>
          </tbody>
        </table>

        <p className="mt-3 text-[10px]">
          前記の者は、本邦において安定・継続的に就労活動を行うことについて、上に示す感染症に感染しておらず、また、健康上の支障はありません。
          <br />
          <span className="text-[#192741]/70">
            Orang yang disebutkan di atas tidak terinfeksi penyakit menular di atas dan tidak ada
            gangguan kesehatan untuk melakukan aktivitas kerja secara stabil dan berkelanjutan di
            Jepang.
          </span>
        </p>
        <div className="mt-4 flex justify-between">
          <div>作成年月日 (Tanggal pembuatan): {fmtJaDate(p.docDate)}</div>
          <div>（医師）署名 / Tanda tangan Dokter: ______________________</div>
        </div>
      </div>

      {/* 別紙: 受診者の申告書 */}
      <div className={`${SHEET_CLS} print:break-before-page`}>
        <div className="text-[10px]">
          <div>参考様式第１－３号（別紙）</div>
          <div>Format Referensi 1-3 Lampiran</div>
        </div>
        <div className="mt-2 text-center">
          <div className="text-base font-bold tracking-[0.2em]">受診者の申告書</div>
          <div className="text-xs">Laporan Penerima Pemeriksaan</div>
        </div>
        <div className="my-8 space-y-2 text-center">
          <p className="text-sm font-semibold">
            私は、通院歴、入院歴、手術歴、投薬歴の全てを医師に申告した上で、医師の診断を受けました。
          </p>
          <p className="text-xs text-[#192741]/75">
            Saya telah menerima pemeriksaan kesehatan oleh dokter dengan melaporkan semua riwayat
            rawat inap, rawat jalan, operasi, dan asupan obat kepada dokter.
          </p>
        </div>
        <div className="mt-6 flex flex-col items-end gap-2">
          <div>作成年月日 (Tanggal pembuatan): {fmtJaDate(p.docDate)}</div>
          <div>
            申請人の署名 (Tanda tangan pemohon):{" "}
            <strong className="border-b border-[#192741] px-4 pb-0.5">
              {p.workerName || "____________________"}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   参考様式第1-5号: 特定技能雇用契約書
   ============================================================================ */
export function PrintForm15({ p }: { p: IsaSharedProfile }) {
  const isTg2 = p.visaType === "tg2";
  return (
    <div className={SHEET_CLS}>
      <div className="flex justify-between text-[10px]">
        <div>
          <div>参考様式第１－５号</div>
          <div>Format Referensi 1-5</div>
        </div>
        <div className="rounded bg-[#08665B]/10 px-2 py-0.5 font-bold text-[#08665B]">
          {isTg2 ? "特定技能2号（TG-2）用" : "特定技能1号（TG-1）用"}
        </div>
      </div>
      <div className="mt-2 text-center">
        <div className="text-base font-bold tracking-[0.2em]">
          特定技能雇用契約書（{isTg2 ? "特定技能2号" : "特定技能1号"}）
        </div>
        <div className="text-xs">
          Perjanjian Kerja Pekerja Berketerampilan Khusus{" "}
          {isTg2 ? "2 (TG-2 / Level Terampil & Pengawas)" : "1 (TG-1)"}
        </div>
      </div>

      <div className="mt-4 space-y-3 text-[10.5px] leading-relaxed">
        <p>
          特定技能所属機関{" "}
          <strong className="underline">{p.companyNameJa || "（会社名）"}</strong>（以下「甲」という。）と
          <br />
          <span className="text-[#192741]/75">
            Organisasi afiliasi pekerja berketerampilan khusus{" "}
            <strong>{p.companyNameRomaji || "________"}</strong> (selanjutnya disebut &quot;Pihak
            Pertama&quot;) dan
          </span>
        </p>
        <p>
          特定技能外国人（候補者を含む。）{" "}
          <strong className="underline">{p.workerName || "（氏名）"}</strong>（以下「乙」という。）は、
          <br />
          <span className="text-[#192741]/75">
            Pekerja berketerampilan khusus (termasuk calon pekerja){" "}
            <strong>{p.workerName || "________"}</strong> (selanjutnya disebut &quot;Pihak
            Kedua&quot;)
          </span>
        </p>
        <p>
          別添の雇用条件書に記載された内容に従い、特定技能雇用契約を締結する。
          <br />
          <span className="text-[#192741]/75">
            dengan ini mengikat diri dalam perjanjian kerja pekerja berketerampilan khusus sesuai
            isi yang tercantum dalam syarat kerja terlampir.
          </span>
        </p>
        <p>
          {isTg2 ? (
            <>
              本雇用契約は、乙が、在留資格<strong>「特定技能2号」</strong>
              の許可を受けて、特定産業分野であって法務大臣が指定するものに属する法務省令で定める
              <strong>熟練した技能を要する業務</strong>
              に従事する活動を開始する時点をもって効力を生じるものとする。
            </>
          ) : (
            <>
              本雇用契約は、乙が、在留資格<strong>「特定技能1号」</strong>
              により本邦に入国（又は在留資格変更・更新）して、特定産業分野であって法務大臣が指定するものに属する法務省令で定める技能を要する業務に従事する活動を開始する時点をもって効力を生じるものとする。
            </>
          )}
          <br />
          <span className="text-[#192741]/75">
            {isTg2
              ? 'Perjanjian kerja ini berlaku saat Pihak Kedua memperoleh izin tinggal "Pekerja Berketerampilan Khusus 2 (TG-2)" dan mulai menjalankan pekerjaan yang memerlukan keterampilan mahir/pengawasan sesuai bidang industri yang ditetapkan Kementerian Hukum (tanpa batas kumulatif 5 tahun).'
              : 'Perjanjian kerja ini berlaku saat Pihak Kedua masuk ke Jepang atau memperoleh izin tinggal "Pekerja Berketerampilan Khusus 1 (TG-1)" dan mulai menjalankan aktivitas kerja sesuai bidang industri tertentu.'}
          </span>
        </p>
        <p>
          雇用条件書に記載の雇用契約期間（雇用契約の始期と終期）は、乙の入国日が入国予定日と相違した場合には、実際の入国日に伴って変更されるものとする。
          <br />
          <span className="text-[#192741]/75">
            Periode perjanjian kerja yang tercantum dalam syarat kerja harus diubah sesuai tanggal
            masuk aktual bila tanggal masuk Pihak Kedua berbeda dengan tanggal rencana masuk.
          </span>
        </p>
        <p>
          なお、雇用契約を更新することなく雇用契約期間を満了した場合、及び乙が何らかの事由で在留資格を喪失した時点で雇用契約は終了するものとする。
          <br />
          <span className="text-[#192741]/75">
            Perjanjian kerja berakhir pada saat perjanjian kerja tidak diperbarui dan periode
            berakhir, atau bila Pihak Kedua kehilangan izin tinggal karena suatu alasan.
          </span>
        </p>
        <p>
          本雇用契約書及び雇用条件書は2部作成し、甲乙それぞれが保有するものとする。
          <br />
          <span className="text-[#192741]/75">
            Perjanjian kerja dan syarat kerja ini dibuat dalam 2 rangkap dan masing-masing disimpan
            oleh Pihak Pertama dan Pihak Kedua.
          </span>
        </p>
      </div>

      <div className="mt-6 text-right">
        <div>{fmtJaDate(p.docDate)} 締結</div>
        <div className="text-[10px] text-[#192741]/70">
          Pengikatan dilakukan tanggal: {fmtIdDate(p.docDate)}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-6">
        <div>
          <div className="border-b border-[#192741] pb-1">
            甲 <strong>{p.representativeJa || p.companyNameJa || "________________"}</strong>{" "}
            <span className="float-right">㊞</span>
          </div>
          <div className="mt-1 text-[9.5px] text-[#192741]/75">
            Pihak Pertama: {p.representativeRomaji || p.companyNameRomaji || "—"} (ttd.)
          </div>
        </div>
        <div>
          <div className="border-b border-[#192741] pb-1">
            乙 <strong>{p.workerName || "________________"}</strong>
          </div>
          <div className="mt-1 text-[9.5px] text-[#192741]/75">
            Pihak Kedua (Tanda tangan pekerja asing berketerampilan khusus)
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   参考様式第1-6号 (+別紙): 雇用条件書 & 賃金の支払
   ============================================================================ */
export function PrintForm16({
  p,
  d,
}: {
  p: IsaSharedProfile;
  d: Form16Data;
}) {
  const gross = Number(d.baseSalaryYen || 0) + Number(d.allowanceYen || 0);
  const totalDeduct =
    Number(d.taxDeductionYen || 0) +
    Number(d.socialInsYen || 0) +
    Number(d.empInsYen || 0) +
    Number(d.foodYen || 0) +
    Number(d.housingYen || 0) +
    Number(d.utilityYen || 0);
  const net = gross - totalDeduct;

  return (
    <div className="space-y-4">
      <div className={SHEET_CLS}>
        <div className="flex justify-between text-[10px]">
          <div>
            <div>参考様式第１－６号</div>
            <div>Format Referensi 1-6</div>
          </div>
          <div className="rounded bg-[#08665B]/10 px-2 py-0.5 font-bold text-[#08665B]">
            {p.visaType === "tg2" ? "特定技能2号（TG-2）" : "特定技能1号（TG-1）"}
          </div>
        </div>
        <div className="mt-1 text-center">
          <div className="text-base font-bold tracking-[0.25em]">
            雇用条件書（{p.visaType === "tg2" ? "特定技能2号" : "特定技能1号"}）
          </div>
          <div className="text-xs">Syarat Kerja</div>
        </div>

        <div className="mt-3 flex justify-between border border-[#192741] p-2.5">
          <div>
            <div className="text-sm font-bold">{p.workerName || "________"} 殿</div>
            <div className="text-[10px] text-[#192741]/70">
              Kepada Yth. {p.workerName || "________"}
            </div>
          </div>
          <div className="text-right text-[10px]">
            <div>{fmtJaDate(p.docDate)}</div>
            <div className="font-bold">
              {p.companyNameJa} ({p.companyNameRomaji})
            </div>
            <div>{p.companyAddressJa}</div>
            <div>TEL: {p.companyPhone} ／ 代表: {p.representativeJa}</div>
          </div>
        </div>

        <table className="mt-2 w-full border-collapse border border-[#192741]">
          <tbody>
            <tr>
              <th className="w-[26%] border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left align-top">
                I. 雇用契約期間
                <div className="text-[9px] font-normal">Periode Perjanjian Kerja</div>
              </th>
              <td className="border border-[#192741] px-2 py-1.5">
                {d.contractTermType === "indefinite" ? (
                  <div>
                    <strong>☑ 期間の定めなし（無期雇用 / Kontrak Tetap — mulai {fmtJaDate(d.startDate)}）</strong>
                  </div>
                ) : (
                  <>
                    <div>
                      期間: <strong>{fmtJaDate(d.startDate)} 〜 {fmtJaDate(d.endDate)}</strong> ／
                      入国・開始予定日: {fmtJaDate(d.entryDate)}
                    </div>
                    <div className="mt-1">
                      更新 (Pembaruan):{" "}
                      {d.renewalType === "auto"
                        ? "☑ 自動的に更新する (Diperbarui otomatis)"
                        : d.renewalType === "possible"
                          ? "☑ 更新する場合があり得る (Dapat diperbarui)"
                          : "☑ 契約の更新はしない (Tidak diperbarui)"}
                    </div>
                  </>
                )}
              </td>
            </tr>
            <tr>
              <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left align-top">
                II. 就業の場所
                <div className="text-[9px] font-normal">Tempat Kerja</div>
              </th>
              <td className="border border-[#192741] px-2 py-1.5">
                ☑ 直接雇用 (Perekrutan langsung) — {p.companyNameJa} ({p.companyAddressJa})
              </td>
            </tr>
            <tr>
              <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left align-top">
                III. 従事すべき業務の内容
                <div className="text-[9px] font-normal">Konten Pekerjaan</div>
              </th>
              <td className="border border-[#192741] px-2 py-1.5">
                1. 分野 (Bidang): <strong>{d.fieldJa}</strong> ({d.fieldId})<br />
                2. 業務区分 (Kategori): <strong>{d.categoryJa}</strong> ({d.categoryId})
                {p.visaType === "tg2" && d.supervisoryDutiesJa && (
                  <>
                    <br />
                    3. 熟練技能・管理業務 (Tugas Pengawas TG-2):{" "}
                    <strong>{d.supervisoryDutiesJa}</strong>
                  </>
                )}
              </td>
            </tr>
            <tr>
              <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left align-top">
                IV. 労働時間等
                <div className="text-[9px] font-normal">Jam Kerja, dll.</div>
              </th>
              <td className="border border-[#192741] px-2 py-1.5">
                始業 {d.workStart} 〜 終業 {d.workEnd}（所定 {d.dailyHours}時間 ／ 休憩{" "}
                {d.breakMin}分）<br />
                所定労働時間: 週 {d.weeklyHours}h · 月 {d.monthlyHours}h · 年 {d.annualHours}h ／
                労働日数: 週 {d.weeklyDays}日 · 月 {d.monthlyDays}日 · 年 {d.annualDays}日<br />
                時間外労働 (Lembur): {d.overtimeAllowed ? "☑ 有 (Ada)" : "☑ 無 (Tidak)"}
              </td>
            </tr>
            <tr>
              <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left align-top">
                V–VI. 休日・休暇
                <div className="text-[9px] font-normal">Hari Libur &amp; Cuti</div>
              </th>
              <td className="border border-[#192741] px-2 py-1.5">
                定例日: {d.holidaysDesc}（年間休日 {d.annualHolidays}日）<br />
                年次有給休暇 (Cuti berbayar 6 bulan kerja): <strong>{d.paidLeaveDays}日</strong>
              </td>
            </tr>
            <tr>
              <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left align-top">
                VII. 賃金
                <div className="text-[9px] font-normal">Gaji &amp; Pembayaran</div>
              </th>
              <td className="border border-[#192741] px-2 py-1.5">
                基本賃金 (Gaji Pokok): <strong>月給 {d.baseSalaryYen.toLocaleString()} 円</strong>{" "}
                ／ 諸手当: {d.allowanceNameJa} ({d.allowanceYen.toLocaleString()} 円)<br />
                割増率: 時間外 25% · 法定休日 35% · 深夜 25%<br />
                締切日: {d.payCutoff} ／ 支払日: {d.payDay} ／ 方法:{" "}
                {d.payMethod === "bank" ? "☑ 口座振込 (Transfer bank)" : "☑ 通貨払 (Tunai)"}
              </td>
            </tr>
            <tr>
              <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left align-top">
                VIII–IX. 退職・社会保険
                <div className="text-[9px] font-normal">Pengunduran Diri &amp; Asuransi</div>
              </th>
              <td className="border border-[#192741] px-2 py-1.5">
                自己都合退職 (Pemberitahuan resign): {d.resignNoticeDays}日前までに届出<br />
                社会保険:{" "}
                {[
                  d.hasKouseiNenkin && "☑ 厚生年金",
                  d.hasKenkoHoken && "☑ 健康保険",
                  d.hasKoyoHoken && "☑ 雇用保険",
                  d.hasRosaiHoken && "☑ 労災保険",
                  d.hasKokuminNenkin && "☑ 国民年金",
                  d.hasKokuminKenko && "☑ 国民健康保険",
                ]
                  .filter(Boolean)
                  .join("  ")}
              </td>
            </tr>
          </tbody>
        </table>

        <div className="mt-3 border border-[#192741] p-2">
          受取人（署名）/ Penerima (tanda tangan): <strong>{p.workerName || "—"}</strong>
        </div>
      </div>

      {/* 別紙: 賃金の支払 */}
      <div className={`${SHEET_CLS} print:break-before-page`}>
        <div className="text-[10px]">
          <div>参考様式第１－６号 別紙</div>
          <div>Format Referensi 1-6 Lampiran</div>
        </div>
        <div className="mt-1 text-center">
          <div className="text-base font-bold tracking-[0.2em]">賃金の支払</div>
          <div className="text-xs">Pembayaran Gaji</div>
        </div>

        <div className="mt-4 space-y-2.5">
          <div>
            <strong>1. 基本賃金 (Gaji Pokok):</strong> ☑ 月給{" "}
            <strong>{d.baseSalaryYen.toLocaleString()} 円</strong>（1時間当たり{" "}
            {d.hourlyEquivYen.toLocaleString()} 円）
          </div>
          <div>
            <strong>2. 諸手当 (Tunjangan):</strong> {d.allowanceNameJa} ({d.allowanceNameId}):{" "}
            <strong>{d.allowanceYen.toLocaleString()} 円</strong>
          </div>
          <div className="border-y border-[#192741] py-1.5 font-bold">
            3. 1か月当たりの支払概算額 (1+2) / Perkiraan Gaji Kotor Bulanan:{" "}
            <span className="float-right">約 {gross.toLocaleString()} 円</span>
          </div>
          <div>
            <strong>4. 賃金支払時に控除する項目 (Potongan Gaji):</strong>
            <div className="mt-1 grid grid-cols-2 gap-x-6 gap-y-0.5 pl-3">
              <div>(a) 税金 (Pajak): 約 {d.taxDeductionYen.toLocaleString()} 円</div>
              <div>(b) 社会保険料 (Asuransi Sosial): 約 {d.socialInsYen.toLocaleString()} 円</div>
              <div>(c) 雇用保険料 (Asuransi Kerja): 約 {d.empInsYen.toLocaleString()} 円</div>
              <div>(d) 食費 (Biaya Makan): 約 {d.foodYen.toLocaleString()} 円</div>
              <div>(e) 居住費 (Tempat Tinggal): 約 {d.housingYen.toLocaleString()} 円</div>
              <div>(f) 水道光熱費 (Utilitas): 約 {d.utilityYen.toLocaleString()} 円</div>
            </div>
            <div className="mt-1.5 text-right font-bold">
              控除する金額 (Total Potongan): 約 {totalDeduct.toLocaleString()} 円
            </div>
          </div>
          <div className="rounded bg-[#FAF8F3] p-2.5 text-sm font-bold">
            5. 手取り支給額 (3−4) / Pendapatan Bersih:{" "}
            <span className="float-right text-[#08665B]">約 {net.toLocaleString()} 円</span>
          </div>
          <div className="text-[9.5px] text-[#192741]/65">
            ※欠勤等がない場合であって、時間外労働の割増賃金等は除く。
            (Dengan catatan tidak ada absen kerja dan tidak termasuk upah lembur.)
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   参考様式第1-7号: 事前ガイダンスの確認書
   ============================================================================ */
export function PrintForm17({
  p,
  d,
}: {
  p: IsaSharedProfile;
  d: Form17Data;
}) {
  const items = [
    ["1. 私が従事する業務の内容、報酬の額その他の労働条件に関する事項", "Hal-hal terkait isi pekerjaan, nominal honor, dan syarat kerja lain"],
    ["2. 私が日本において行うことができる活動の内容", "Isi aktivitas yang dapat dilakukan di Jepang oleh saya"],
    ["3. 私の入国に当たっての手続に関する事項", "Hal-hal terkait prosedur masuknya saya ke Jepang"],
    ["4. 保証金の徴収・違約金契約等を締結しておらず、締結させないこと", "Larangan pembayaran uang jaminan/deposit atau perjanjian denda tidak adil"],
    ["5. 自国等の機関に支払う費用の額及び内訳を十分理解し合意していること", "Memahami dan menyetujui nominal serta rincian biaya ke lembaga negara asal"],
    ["6. 支援に要する費用を直接又は間接に負担させないこと", "Tidak membebani biaya bantuan secara langsung maupun tidak langsung"],
    ["7. 入国する港又は飛行場において送迎を行うこと", "Penjemputan di bandara/pelabuhan saat kedatangan di Jepang"],
    ["8. 適切な住居の確保に係る支援がされること", "Bantuan terkait pemastian tempat tinggal yang sesuai"],
    ["9. 職業生活・日常生活・社会生活に関する相談又は苦情の申出体制があること", "Sistem konsultasi dan keluhan kehidupan kerja dan sehari-hari"],
  ];

  return (
    <div className={SHEET_CLS}>
      <div className="text-[10px]">
        <div>参考様式第１－７号</div>
        <div>Format Referensi 1-7</div>
      </div>
      <div className="mt-1 text-center">
        <div className="text-base font-bold tracking-[0.2em]">事前ガイダンスの確認書</div>
        <div className="text-xs">Surat Konfirmasi Panduan Awal</div>
      </div>

      <div className="mt-3 space-y-1.5">
        {items.map(([ja, id], i) => (
          <div key={i} className="border-b border-[#192741]/15 pb-1">
            <div className="font-medium">{ja}</div>
            <div className="text-[9.5px] text-[#192741]/70">{id}</div>
          </div>
        ))}
      </div>

      <div className="mt-4 space-y-1.5 rounded border border-[#192741]/50 bg-[#FAF8F3] p-3">
        <div>
          実施日時 (Waktu pelaksanaan):{" "}
          <strong>
            {fmtJaDate(d.sessionDate)} {d.startTime} から {d.endTime} まで
          </strong>
        </div>
        <div>
          特定技能所属機関（又は登録支援機関）:{" "}
          <strong>
            {p.tskNameJa || p.companyNameJa} ({p.tskNameRomaji || p.companyNameRomaji})
          </strong>
        </div>
        <div>
          説明者の氏名 (Nama pemberi penjelasan):{" "}
          <strong>
            {p.picNameJa} ({p.picNameRomaji})
          </strong>{" "}
          ㊞
        </div>
      </div>

      <p className="mt-3 leading-relaxed">
        から説明を受け、内容を十分に理解しました。また、4について、私及び私の配偶者等は、保証金等の支払や違約金等に係る契約を現にしておらず、また、将来にわたりしません。
        <br />
        <span className="text-[9.5px] text-[#192741]/75">
          Saya telah menerima penjelasan tersebut dan memahami dengan baik isinya, serta tidak
          menjalin perjanjian uang jaminan atau denda di masa sekarang maupun masa depan.
        </span>
      </p>

      <div className="mt-5 flex justify-between">
        <div>
          特定技能外国人の署名 (Tanda tangan):{" "}
          <strong className="border-b border-[#192741] px-3 pb-0.5">
            {p.workerName || "________________"}
          </strong>
        </div>
        <div>{fmtJaDate(p.docDate)}</div>
      </div>
    </div>
  );
}
