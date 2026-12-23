"use client";

import React, { useState } from "react";
import { Eye, EyeOff, Printer } from "lucide-react";
import type { LpkQuizPack } from "@/data/lpkCurriculumData";

interface Props {
  orgName: string;
  quiz: LpkQuizPack;
  packCode?: string;
  sourceLabel?: string;
}

export function LpkPrintableExamView({ orgName, quiz, packCode, sourceLabel }: Props) {
  const [includeAnswerKey, setIncludeAnswerKey] = useState(false);

  return (
    <div className="space-y-4">
      {/* Toolbar (hidden on print) */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-4 print:hidden">
        <div>
          <p className="text-sm font-bold text-[#141413]">
            Lembar Soal Kertas Siap Cetak PDF — {quiz.title}
          </p>
          <p className="text-xs text-[#192741]/70">
            Cetak atau simpan PDF untuk ujian kelas tatap muka. Setelah dikoreksi, masukkan nilainya
            di tab <strong>3. Penilaian &amp; Input Nilai Manual</strong>.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIncludeAnswerKey((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
              includeAnswerKey
                ? "border-[#CC785C] bg-[#CC785C]/12 text-[#A9583E]"
                : "border-[#192741]/15 bg-white text-[#141413]"
            }`}
          >
            {includeAnswerKey ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {includeAnswerKey ? "Sembunyikan Kunci (Untuk Siswa)" : "Tampilkan Kunci (Khusus Sensei)"}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white hover:bg-[#065249]"
          >
            <Printer className="h-4 w-4" /> Cetak / Simpan PDF A4
          </button>
        </div>
      </div>

      {/* PRINTABLE A4 EXAM PAPER */}
      <div className="rounded-3xl border border-[#192741]/20 bg-white p-6 shadow-xs sm:p-8 print:rounded-none print:border-0 print:p-0 print:shadow-none">
        {/* Kop Lembar Ujian */}
        <div className="border-b-2 border-[#141413] pb-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#A9583E] uppercase print:text-black">
                {orgName} · Program Minna no Nihongo → JFT-Basic A2
              </p>
              <h2 className="mt-1 text-xl font-black text-[#141413]">{quiz.title}</h2>
              <p className="text-xs text-[#192741]/70">
                Cakupan: {quiz.chapterRange} · Jumlah: {quiz.questions.length} Soal · KKM:{" "}
                {quiz.passingScore}/100
                {packCode ? ` · Kode Paket: ${packCode}` : ""}
                {sourceLabel ? ` (${sourceLabel})` : ""}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 rounded-xl border border-[#141413]/30 px-3 py-2 text-xs">
              <span>Nama: ___________________</span>
              <span>Tanggal: ______________</span>
              <span>Angkatan: _______________</span>
              <span>Nilai: ______ / 100</span>
            </div>
          </div>
        </div>

        <p className="mt-4 text-xs font-semibold text-[#192741]/80">
          Petunjuk: Lingkari atau silang satu jawaban yang paling tepat (A, B, C, atau D).
        </p>

        {/* Questions List */}
        <div className="mt-4 space-y-4">
          {quiz.questions.map((q, idx) => (
            <div key={q.id} className="break-inside-avoid border-b border-[#E6DFD8] pb-3.5 last:border-0">
              <p className="whitespace-pre-line text-sm font-bold text-[#141413]">
                {idx + 1}. {q.promptJa}
              </p>
              <p className="mt-0.5 text-xs text-[#192741]/75">{q.promptId}</p>
              <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-[#141413]">
                {q.options.map((opt, oIdx) => (
                  <div key={opt} className="flex items-start gap-1.5">
                    <span className="font-bold">{String.fromCharCode(65 + oIdx)}.</span>
                    <span>{opt}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Optional Answer Key Section (Sensei Only) */}
        {includeAnswerKey && (
          <div className="mt-8 break-before-page rounded-2xl border-2 border-dashed border-[#08665B] bg-[#FAF9F5] p-5 print:bg-white">
            <h3 className="text-sm font-black text-[#08665B] uppercase">
              Kunci Jawaban &amp; Pembahasan (Pegangan Sensei) — {quiz.title}
              {packCode ? ` [${packCode}]` : ""}
            </h3>
            <div className="mt-3 space-y-2 text-xs">
              {quiz.questions.map((q, idx) => (
                <div key={q.id} className="flex flex-wrap gap-2 border-b border-[#E6DFD8] pb-1.5 last:border-0">
                  <span className="font-bold text-[#141413]">
                    No. {idx + 1}: {String.fromCharCode(65 + q.correctIndex)} ({q.options[q.correctIndex]})
                  </span>
                  <span className="text-[#192741]/75">— {q.explanationId}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
