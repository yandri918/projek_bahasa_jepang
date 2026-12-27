"use client";

import React, { useEffect, useState } from "react";
import { Award, Building2, CheckCircle2, Lock, Printer, Save, ShieldCheck } from "lucide-react";
import { LPK_HOMEWORK_TASKS, LPK_QUIZ_PACKS } from "@/data/lpkCurriculumData";
import {
  extractCustomHomeworkTitle,
  isCustomHomeworkId,
  type LpkCertificateRecord,
  type LpkGradeReport,
  type LpkStudentRecord,
} from "@/lib/lpkGrading";

export interface LpkCertificateFormPayload {
  targetUserId: string;
  lpkName: string;
  lpkCity: string;
  officialStudentName: string;
  studentNis: string;
  cohortLabel: string;
  certificateNumber: string;
  directorName: string;
  senseiName: string;
  issuedDate: string;
  published: boolean;
}

interface OrgStudentOption {
  clerkUserId: string;
  studentName: string;
  studentEmail: string;
}

interface Props {
  targetUserId: string;
  studentEmail: string;
  defaultOrgName: string;
  canPublish?: boolean;
  report: LpkGradeReport;
  records: readonly LpkStudentRecord[];
  certificate: LpkCertificateRecord | null;
  canManageCertificate: boolean;
  orgStudents: readonly OrgStudentOption[];
  onSelectTargetUserId: (userId: string) => void;
  onSaveCertificate: (payload: LpkCertificateFormPayload) => Promise<void>;
  savingCertificate: boolean;
}

export function LpkCertificateView({
  targetUserId,
  studentEmail,
  defaultOrgName,
  canPublish=false,
  report,
  records,
  certificate,
  canManageCertificate,
  orgStudents,
  onSelectTargetUserId,
  onSaveCertificate,
  savingCertificate,
}: Props) {
  const byId = new Map(records.map((r) => [r.itemId, r]));
  const customPrRecords = records.filter(
    (r) => r.itemType === "homework" && isCustomHomeworkId(r.itemId)
  );
  const defaultDate = new Date().toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const [lpkName, setLpkName] = useState(certificate?.lpkName || defaultOrgName);
  const [lpkCity, setLpkCity] = useState(certificate?.lpkCity || "");
  const [officialStudentName, setOfficialStudentName] = useState(
    certificate?.officialStudentName || ""
  );
  const [studentNis, setStudentNis] = useState(certificate?.studentNis || "");
  const [cohortLabel, setCohortLabel] = useState(
    certificate?.cohortLabel || `Program Minna I–II → JFT-Basic A2 · ${new Date().getFullYear()}`
  );
  const [certificateNumber, setCertificateNumber] = useState(
    certificate?.certificateNumber || report.certificateNumber
  );
  const [directorName, setDirectorName] = useState(certificate?.directorName || "");
  const [senseiName, setSenseiName] = useState(certificate?.senseiName || "");
  const [issuedDate, setIssuedDate] = useState(certificate?.issuedDate || defaultDate);
  const [published, setPublished] = useState<boolean>(certificate?.published ?? false);

  useEffect(() => {
    setLpkName(certificate?.lpkName || defaultOrgName);
    setLpkCity(certificate?.lpkCity || "");
    setOfficialStudentName(certificate?.officialStudentName || "");
    setStudentNis(certificate?.studentNis || "");
    setCohortLabel(
      certificate?.cohortLabel || `Program Minna I–II → JFT-Basic A2 · ${new Date().getFullYear()}`
    );
    setCertificateNumber(certificate?.certificateNumber || report.certificateNumber);
    setDirectorName(certificate?.directorName || "");
    setSenseiName(certificate?.senseiName || "");
    setIssuedDate(certificate?.issuedDate || defaultDate);
    setPublished(canPublish && (certificate?.published ?? false));
  }, [canPublish, certificate, defaultOrgName, report.certificateNumber, defaultDate]);

  const displayLpkName = (canManageCertificate ? lpkName : certificate?.lpkName) || defaultOrgName;
  const displayLpkCity = (canManageCertificate ? lpkCity : certificate?.lpkCity) || "";
  const displayStudentName =
    (canManageCertificate ? officialStudentName : certificate?.officialStudentName)?.trim() || "";
  const displayNis = (canManageCertificate ? studentNis : certificate?.studentNis) || "";
  const displayCohort = (canManageCertificate ? cohortLabel : certificate?.cohortLabel) || "";
  const displayCertNo =
    (canManageCertificate ? certificateNumber : certificate?.certificateNumber) ||
    report.certificateNumber;
  const displayDirector =
    (canManageCertificate ? directorName : certificate?.directorName) || "Pimpinan LPK / Kepala Program";
  const displaySensei =
    (canManageCertificate ? senseiName : certificate?.senseiName) || "Sensei Penilai";
  const displayIssuedDate =
    (canManageCertificate ? issuedDate : certificate?.issuedDate) || defaultDate;
  const isOfficiallyPublished = Boolean(certificate?.published);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSaveCertificate({
      targetUserId,
      lpkName: lpkName.trim() || defaultOrgName,
      lpkCity: lpkCity.trim(),
      officialStudentName: officialStudentName.trim(),
      studentNis: studentNis.trim(),
      cohortLabel: cohortLabel.trim(),
      certificateNumber: certificateNumber.trim() || report.certificateNumber,
      directorName: directorName.trim(),
      senseiName: senseiName.trim(),
      issuedDate: issuedDate.trim() || defaultDate,
      published:canPublish && published,
    });
  };

  return (
    <div className="space-y-6">
      {/* PANEL KHUSUS ADMIN / SENSEI LPK: ISI NAMA & TERBITKAN SERTIFIKAT */}
      {canManageCertificate ? (
        <form
          onSubmit={(e) => void handleSubmit(e)}
          className="rounded-3xl border border-[#08665B]/30 bg-[#FAF9F5] p-5 shadow-xs print:hidden"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#08665B]/12 px-3 py-0.5 text-[11px] font-bold text-[#08665B]">
                <Building2 className="h-3.5 w-3.5" /> Panel Penerbitan Resmi (Khusus Admin / Sensei LPK)
              </span>
              <h3 className="mt-2 text-base font-bold text-[#141413]">
                Isi Data Sertifikat &amp; Nama Resmi Peserta
              </h3>
              <p className="mt-0.5 text-xs text-[#192741]/70">
                Nama peserta pada sertifikat diisi oleh pihak <strong>LPK</strong> (sesuai KTP/Paspor),
                bukan nama username siswa. Setelah diterbitkan, siswa hanya dapat melihat &amp; mencetak PDF.
              </p>
            </div>

            {orgStudents.length > 1 && (
              <div className="min-w-[220px]">
                <label className="block text-[11px] font-bold text-[#192741]/70">
                  Pilih Akun Siswa LPK
                </label>
                <select
                  value={targetUserId}
                  onChange={(e) => onSelectTargetUserId(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-white px-3 py-2 text-xs font-semibold text-[#141413]"
                >
                  {orgStudents.map((st) => (
                    <option key={st.clerkUserId} value={st.clerkUserId}>
                      {st.studentName} ({st.studentEmail || st.clerkUserId.slice(0, 8)})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="block text-[11px] font-bold text-[#192741]/70">
                Nama Resmi LPK *
              </label>
              <input
                type="text"
                required
                value={lpkName}
                onChange={(e) => setLpkName(e.target.value)}
                placeholder="Mis. LPK Sakura Mandiri Indonesia"
                className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-white px-3 py-2 text-xs font-semibold text-[#141413]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#192741]/70">
                Kota / Lokasi LPK
              </label>
              <input
                type="text"
                value={lpkCity}
                onChange={(e) => setLpkCity(e.target.value)}
                placeholder="Mis. Bekasi, Jawa Barat"
                className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-white px-3 py-2 text-xs text-[#141413]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#A9583E]">
                Nama Lengkap Resmi Peserta (Sesuai KTP/Paspor) *
              </label>
              <input
                type="text"
                required
                value={officialStudentName}
                onChange={(e) => setOfficialStudentName(e.target.value)}
                placeholder="Mis. AHMAD FAUZI RAMADHAN"
                className="mt-1 w-full rounded-xl border border-[#CC785C]/50 bg-white px-3 py-2 text-xs font-bold text-[#141413]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#192741]/70">
                NIS / Nomor Induk Peserta
              </label>
              <input
                type="text"
                value={studentNis}
                onChange={(e) => setStudentNis(e.target.value)}
                placeholder="Mis. LPK-2026-042"
                className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-white px-3 py-2 text-xs text-[#141413]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#192741]/70">
                Angkatan / Program
              </label>
              <input
                type="text"
                value={cohortLabel}
                onChange={(e) => setCohortLabel(e.target.value)}
                placeholder="Mis. Angkatan XII · Minna I–II → JFT-Basic A2"
                className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-white px-3 py-2 text-xs text-[#141413]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#192741]/70">
                Nomor Sertifikat Resmi *
              </label>
              <input
                type="text"
                required
                value={certificateNumber}
                onChange={(e) => setCertificateNumber(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-white px-3 py-2 font-mono text-xs font-bold text-[#08665B]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#192741]/70">
                Nama Pimpinan LPK / Kepala Program
              </label>
              <input
                type="text"
                value={directorName}
                onChange={(e) => setDirectorName(e.target.value)}
                placeholder="Mis. Budi Santoso, S.Pd."
                className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-white px-3 py-2 text-xs text-[#141413]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#192741]/70">
                Nama Sensei Penilai
              </label>
              <input
                type="text"
                value={senseiName}
                onChange={(e) => setSenseiName(e.target.value)}
                placeholder="Mis. Tanaka / Yandri Sensei"
                className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-white px-3 py-2 text-xs text-[#141413]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#192741]/70">
                Tanggal Terbit Sertifikat
              </label>
              <input
                type="text"
                value={issuedDate}
                onChange={(e) => setIssuedDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#E6DFD8] bg-white px-3 py-2 text-xs text-[#141413]"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6DFD8] pt-3.5">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-[#141413]">
              <input
                type="checkbox"
                disabled={!canPublish}
                checked={canPublish && published}
                onChange={(e) => setPublished(e.target.checked)}
                className="h-4 w-4 accent-[#08665B]"
              />
              {canPublish ? "Terbitkan sertifikat resmi" : "Hanya pengajar organisasi yang dapat menerbitkan sertifikat."}
            </label>

            <button
              type="submit"
              disabled={savingCertificate}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#065249] disabled:opacity-50"
            >
              <Save className="h-3.5 w-3.5" />
              {savingCertificate
                ? "Menyimpan..."
                : published
                  ? "Simpan & Terbitkan Sertifikat"
                  : "Simpan Draft Sertifikat"}
            </button>
          </div>
        </form>
      ) : (
        <div className="flex items-start gap-2.5 rounded-2xl border border-[#CC785C]/30 bg-[#FAF9F5] p-4 text-xs print:hidden">
          <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#A9583E]" />
          <div>
            <p className="font-bold text-[#141413]">
              {isOfficiallyPublished
                ? "Sertifikat Resmi Telah Diterbitkan oleh Pihak LPK"
                : "Menunggu Pengisian Nama & Penerbitan Resmi oleh Pihak LPK"}
            </p>
            <p className="mt-0.5 text-[#192741]/75">
              {isOfficiallyPublished
                ? "Nama peserta, nomor sertifikat, dan penandatangan telah diverifikasi oleh Admin/Sensei LPK. Anda dapat mencetak atau menyimpan PDF resmi di bawah ini."
                : "Nama resmi peserta pada sertifikat hanya dapat diisi & diterbitkan oleh Admin/Sensei LPK agar sesuai data KTP/Paspor. Saat ini Anda melihat pratinjau Rapor Progres."}
            </p>
          </div>
        </div>
      )}

      {/* Action Bar (hidden when printing) */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E6DFD8] bg-white p-4 print:hidden">
        <div>
          <p className="text-sm font-bold text-[#141413]">
            Rapor Resmi &amp; Sertifikat Digital Angkatan LPK
          </p>
          <p className="text-xs text-[#192741]/70">
            Klik tombol cetak untuk menyimpan sebagai <strong>PDF resmi</strong> atau mencetak ke kertas A4.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          disabled={!canManageCertificate && !isOfficiallyPublished}
          className="inline-flex items-center gap-2 rounded-xl bg-[#08665B] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#065249] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <Printer className="h-4 w-4" />
          {!canManageCertificate && !isOfficiallyPublished
            ? "Menunggu Penerbitan LPK"
            : "Cetak / Simpan PDF Resmi"}
        </button>
      </div>

      {/* PRINTABLE OFFICIAL DIGITAL CERTIFICATE */}
      <div className="rounded-3xl border-4 border-double border-[#08665B]/45 bg-[#FAF9F5] p-6 shadow-sm sm:p-10 print:border-[#08665B] print:bg-white print:shadow-none">
        {!isOfficiallyPublished && (
          <div className="mb-4 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-center text-[11px] font-bold text-amber-900">
            PRATINJAU DRAFT — BELUM DITERBITKAN SECARA RESMI OLEH PIHAK LPK
          </div>
        )}

        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E6DFD8] pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#08665B] text-xl font-bold text-white">
              先
            </div>
            <div>
              <p className="text-xs font-bold tracking-widest text-[#A9583E] uppercase">
                {displayLpkName}
                {displayLpkCity ? ` · ${displayLpkCity}` : ""}
              </p>
              <h2 className="text-xl font-black tracking-tight text-[#141413] sm:text-2xl">
                SERTIFIKAT &amp; LAPORAN EVALUASI RESMI
              </h2>
              {displayCohort && (
                <p className="text-[11px] font-semibold text-[#192741]/65">{displayCohort}</p>
              )}
            </div>
          </div>
          <div className="text-right text-xs">
            <p className="font-mono font-bold text-[#08665B]">{displayCertNo}</p>
            <p className="text-[#192741]/60">Tanggal Terbit: {displayIssuedDate}</p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs font-semibold tracking-wider text-[#192741]/60 uppercase">
            Diberikan Kepada Peserta Program Pelatihan Bahasa Jepang
          </p>
          <p className="mt-2 text-2xl font-black text-[#141413] sm:text-3xl">
            {displayStudentName || "[Nama Resmi Peserta — Diisi oleh LPK]"}
          </p>
          <p className="mt-1 text-xs text-[#192741]/65">
            {[
              displayNis ? `NIS: ${displayNis}` : null,
              studentEmail ? studentEmail : null,
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#08665B] px-4 py-1.5 text-xs font-bold text-white">
            {report.passed ? (
              <>
                <Award className="h-4 w-4 text-[#F6C48B]" /> LULUS STANDAR LPK · PREDIKAT {report.letterGrade} ({report.predicateLabel})
              </>
            ) : (
              <>
                <ShieldCheck className="h-4 w-4" /> LAPORAN PROGRES SEMENTARA · NILAI {report.weightedFinalScore}/100 ({report.predicateLabel})
              </>
            )}
          </div>
        </div>

        {/* Weighted Summary Grid */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-[#E6DFD8] bg-white p-3.5 text-center">
            <p className="text-[11px] font-bold text-[#192741]/60">Rata-rata PR (25%)</p>
            <p className="mt-1 text-xl font-black text-[#141413]">{report.prAverage}</p>
            <p className="text-[10px] text-[#08665B]">
              {report.prGradedCount}/{report.prTotalCount} dinilai
            </p>
          </div>
          <div className="rounded-2xl border border-[#E6DFD8] bg-white p-3.5 text-center">
            <p className="text-[11px] font-bold text-[#192741]/60">Ulangan Harian (35%)</p>
            <p className="mt-1 text-xl font-black text-[#141413]">{report.uhAverage}</p>
            <p className="text-[10px] text-[#08665B]">
              {report.uhCompletedCount}/{report.uhTotalCount} selesai
            </p>
          </div>
          <div className="rounded-2xl border border-[#E6DFD8] bg-white p-3.5 text-center">
            <p className="text-[11px] font-bold text-[#192741]/60">Ujian Akhir (40%)</p>
            <p className="mt-1 text-xl font-black text-[#141413]">
              {report.finalExamScore !== null ? report.finalExamScore : "—"}
            </p>
            <p className="text-[10px] text-[#08665B]">Min. lulus 70</p>
          </div>
          <div className="rounded-2xl border border-[#08665B]/30 bg-[#08665B]/8 p-3.5 text-center">
            <p className="text-[11px] font-bold text-[#08665B]">NILAI AKHIR</p>
            <p className="mt-1 text-2xl font-black text-[#08665B]">{report.weightedFinalScore}</p>
            <p className="text-[10px] font-bold text-[#08665B]">Predikat {report.letterGrade}</p>
          </div>
        </div>

        {/* Detailed Transcript Table */}
        <div className="mt-6 overflow-x-auto rounded-2xl border border-[#E6DFD8] bg-white p-4">
          <h3 className="mb-3 text-xs font-bold tracking-wider text-[#141413] uppercase">
            Transkrip Nilai &amp; Catatan Feedback Sensei
          </h3>
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#E6DFD8] text-[#A9583E]">
                <th className="py-2 pr-3">Komponen Evaluasi</th>
                <th className="py-2 pr-3">Cakupan</th>
                <th className="py-2 pr-3">Nilai</th>
                <th className="py-2">Feedback Sensei / Status</th>
              </tr>
            </thead>
            <tbody>
              {LPK_HOMEWORK_TASKS.map((hw) => {
                const rec = byId.get(hw.id);
                return (
                  <tr key={hw.id} className="border-b border-[#E6DFD8]/70">
                    <td className="py-2 pr-3 font-bold text-[#141413]">{hw.title}</td>
                    <td className="py-2 pr-3 text-[#192741]/70">{hw.chapterRange}</td>
                    <td className="py-2 pr-3 font-bold text-[#08665B]">
                      {rec?.score !== null && rec?.score !== undefined ? `${rec.score}/100` : "—"}
                    </td>
                    <td className="py-2 text-[#192741]/80">
                      {rec?.feedbackSensei ||
                        (rec?.submissionText ? "Sudah dikumpulkan · Menunggu nilai Sensei" : "Belum dikumpulkan")}
                    </td>
                  </tr>
                );
              })}
              {customPrRecords.map((rec) => (
                <tr key={rec.itemId} className="border-b border-[#E6DFD8]/70 bg-[#FAF9F5]/60">
                  <td className="py-2 pr-3 font-bold text-[#141413]">
                    {extractCustomHomeworkTitle(rec)}{" "}
                    <span className="ml-1 rounded bg-[#CC785C]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#A9583E]">
                      PR Manual
                    </span>
                  </td>
                  <td className="py-2 pr-3 text-[#192741]/70">PR di Luar Alur</td>
                  <td className="py-2 pr-3 font-bold text-[#08665B]">
                    {rec.score !== null && rec.score !== undefined ? `${rec.score}/100` : "—"}
                  </td>
                  <td className="py-2 text-[#192741]/80">
                    {rec.feedbackSensei || "Terkumpul · Menunggu nilai Sensei"}
                  </td>
                </tr>
              ))}
              {LPK_QUIZ_PACKS.map((qz) => {
                const rec = byId.get(qz.id);
                return (
                  <tr key={qz.id} className="border-b border-[#E6DFD8]/70 last:border-0">
                    <td className="py-2 pr-3 font-bold text-[#141413]">{qz.title}</td>
                    <td className="py-2 pr-3 text-[#192741]/70">{qz.chapterRange}</td>
                    <td className="py-2 pr-3 font-bold text-[#08665B]">
                      {rec?.score !== null && rec?.score !== undefined ? `${rec.score}/100` : "—"}
                    </td>
                    <td className="py-2 text-[#192741]/80">
                      {rec?.feedbackSensei ||
                        (rec?.score !== null && rec?.score !== undefined
                          ? rec.score >= qz.passingScore
                            ? "Tuntas otomatis"
                            : "Disarankan mengulang"
                          : "Belum dikerjakan")}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Dual Signature & Digital Verification Footer */}
        <div className="mt-6 border-t border-[#E6DFD8] pt-5 text-xs">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="text-center">
              <p className="text-[#192741]/65">
                {displayLpkCity ? `${displayLpkCity}, ${displayIssuedDate}` : displayIssuedDate}
              </p>
              <p className="font-bold text-[#141413]">Pimpinan LPK / Kepala Program</p>
              <p className="mx-auto mt-10 max-w-[220px] border-t border-[#192741]/35 pt-1 font-bold text-[#141413]">
                {displayDirector}
              </p>
              <p className="text-[11px] text-[#192741]/60">{displayLpkName}</p>
            </div>
            <div className="text-center">
              <p className="text-[#192741]/65">Evaluasi &amp; Pembimbingan</p>
              <p className="font-bold text-[#141413]">Sensei Penilai</p>
              <p className="mx-auto mt-10 max-w-[220px] border-t border-[#192741]/35 pt-1 font-bold text-[#141413]">
                {displaySensei}
              </p>
              <p className="text-[11px] text-[#192741]/60">No. {displayCertNo}</p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E6DFD8]/70 pt-3 text-[11px] text-[#08665B]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Diverifikasi secara digital oleh {displayLpkName} · AI Sensei Cloud
            </span>
            <span className="font-mono text-[#192741]/60">ID: {displayCertNo}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
