"use client";

import React from "react";
import { Award, CheckCircle2, Printer, ShieldCheck } from "lucide-react";
import { LPK_HOMEWORK_TASKS, LPK_QUIZ_PACKS } from "@/data/lpkCurriculumData";
import {
  extractCustomHomeworkTitle,
  isCustomHomeworkId,
  type LpkGradeReport,
  type LpkStudentRecord,
} from "@/lib/lpkGrading";

interface Props {
  studentName: string;
  studentEmail: string;
  orgName: string;
  report: LpkGradeReport;
  records: readonly LpkStudentRecord[];
}

export function LpkCertificateView({
  studentName,
  studentEmail,
  orgName,
  report,
  records,
}: Props) {
  const byId = new Map(records.map((r) => [r.itemId, r]));
  const customPrRecords = records.filter(
    (r) => r.itemType === "homework" && isCustomHomeworkId(r.itemId)
  );
  const issueDate = new Date().toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="space-y-6">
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
          className="inline-flex items-center gap-2 rounded-xl bg-[#08665B] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#065249]"
        >
          <Printer className="h-4 w-4" /> Cetak / Simpan PDF Resmi
        </button>
      </div>

      {/* PRINTABLE OFFICIAL DIGITAL CERTIFICATE */}
      <div className="rounded-3xl border-4 border-double border-[#08665B]/45 bg-[#FAF9F5] p-6 shadow-sm sm:p-10 print:border-[#08665B] print:bg-white print:shadow-none">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E6DFD8] pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#08665B] text-xl font-bold text-white">
              先
            </div>
            <div>
              <p className="text-xs font-bold tracking-widest text-[#A9583E] uppercase">
                {orgName} · AI Sensei Academy
              </p>
              <h2 className="text-xl font-black tracking-tight text-[#141413] sm:text-2xl">
                SERTIFIKAT &amp; LAPORAN EVALUASI RESMI
              </h2>
            </div>
          </div>
          <div className="text-right text-xs">
            <p className="font-mono font-bold text-[#08665B]">{report.certificateNumber}</p>
            <p className="text-[#192741]/60">Tanggal Terbit: {issueDate}</p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs font-semibold tracking-wider text-[#192741]/60 uppercase">
            Diberikan Kepada Peserta Program Pelatihan Bahasa Jepang
          </p>
          <p className="mt-2 text-2xl font-black text-[#141413] sm:text-3xl">{studentName}</p>
          {studentEmail && <p className="text-xs text-[#192741]/60">{studentEmail}</p>}

          <div className="mt-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold text-white bg-[#08665B]">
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

        {/* Digital Verification Footer */}
        <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-[#E6DFD8] pt-5 text-xs">
          <div className="flex items-center gap-2 text-[#08665B]">
            <CheckCircle2 className="h-4 w-4" />
            <span>Diverifikasi secara digital oleh sistem AI Sensei · PostgreSQL Cloud</span>
          </div>
          <div className="text-right">
            <p className="font-bold text-[#141413]">Kepala Program / Sensei Penilai</p>
            <p className="mt-4 border-t border-[#192741]/30 pt-1 text-[11px] text-[#192741]/65">
              {orgName} — Verifikasi ID: {report.certificateNumber}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
