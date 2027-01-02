"use client";

import { useState } from "react";
import packs from "@/data/minnaExams.json";
import { useChallengeProgress } from "./useChallengeProgress";

const button = "rounded-xl border border-teal-700 px-3 py-2 text-sm font-bold text-teal-900 disabled:opacity-40";
const groups = packs.map((pack, p) => pack.sections.flatMap((section, s) =>
  section.rows.map(([prompt, sample], i) => ({
    id: `exam-${p}-${s}-${i}`, prompt, sample, section: s, title: section.title, hint: section.hint,
  }))));

export function MinnaExams({ advanced = false }: { advanced?: boolean }) {
  const { answers, markUnderstanding } = useChallengeProgress("minna_exams");
  const start = advanced ? 12 : 0;
  const [pack, choose] = useState(start);
  const [position, move] = useState<number | null>(null);
  const [review, filter] = useState(false);
  const all = groups[pack];
  const todo = all.filter(q => answers[q.id] === "ulang");
  const list = review && todo.length ? todo : all;
  const first = list.findIndex(q => !answers[q.id]);
  const index = Math.min(position ?? Math.max(0, first), list.length - 1);
  const q = list[index];
  const count = all.filter(item => answers[item.id] === "paham").length;
  function mark(status: "ulang" | "paham") {
    markUnderstanding(q.id, status);
    if (review && status === "paham" && todo.length === 1) {
      filter(false);
      move(null);
    } else if (!review || status === "ulang") {
      move(Math.min(index + 1, list.length - 1));
    }
  }
  return (
    <details className="space-y-4 rounded-3xl border border-teal-800/20 bg-white p-5 text-[#192741]">
      <summary className="cursor-pointer font-extrabold text-teal-900">Minna no Nihongo · Ujian Bab {start * 2 + 1}–{packs.length * 2} · {groups.slice(start).flat().length} latihan</summary>
      <p className="text-sm text-slate-600">Latihan tertulis dari materi LPK Progres Inti Solusi. Jawab sendiri, bandingkan dengan contoh, lalu tandai pemahamanmu.</p>
      <div className="flex flex-wrap gap-2">
        {packs.map((p, i) => i >= start && <button type="button" key={p.title} aria-pressed={i === pack}
          className={button + (i === pack ? " bg-teal-800 !text-white" : "")}
          onClick={() => { choose(i); filter(false); move(null); }}>{p.title} · {groups[i].length}</button>)}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span role="status">{count}/{all.length} dipahami · {all.length-count-todo.length} belum dinilai</span>
        <button type="button" className={button} disabled={!todo.length} onClick={() => { filter(!review); move(0); }}>
          {review ? "Semua soal" : "Ulangi (" + todo.length + ")"}
        </button>
      </div>
      <progress className="h-2 w-full accent-teal-700" aria-label="Soal dipahami" value={count} max={all.length} />
      {!review && <select aria-label="Pilih bagian ujian" className="w-full rounded-xl border p-3 text-sm"
        value={q.section} onChange={e => move(all.findIndex(item => item.section === Number(e.target.value)))}>
        {packs[pack].sections.map((s, i) => <option key={i} value={i}>{i+1}. {s.title} ({s.rows.length})</option>)}
      </select>}
      <select aria-label="Pilih soal ujian" className="w-full rounded-xl border p-3 text-sm" value={index}
        onChange={e => move(Number(e.target.value))}>
        {list.map((item, i) => <option value={i} key={item.id}>
          {answers[item.id] === "paham" ? "✓ " : answers[item.id] ? "↻ " : ""}{all.indexOf(item)+1}. {item.prompt.slice(0,32)}
        </option>)}
      </select>
      <div key={q.id} className="space-y-3 rounded-2xl bg-teal-50 p-4">
        <p className="text-sm font-semibold text-teal-900">Bagian {q.section+1} · {q.title}</p>
        {q.title === "Bab 10 · Denah ruang tamu" && (
          <div role="img" aria-label="Jam di dinding atas sofa biru besar. Kucing di sofa, tanaman di kedua sisi, lukisan di kanan atas, anjing di lantai depan sofa."
            className="mx-auto grid max-w-sm grid-cols-3 items-end rounded-xl bg-amber-50 p-4 text-center text-3xl">
            <span /><span>🕓</span><span>🖼️</span>
            <span>🪴</span><span className="mt-3 rounded-lg border-b-8 border-sky-700 bg-sky-300">🐈</span><span>🪴</span>
            <span className="col-span-3 rounded-b-lg bg-amber-100">🐕</span>
          </div>
        )}
        {q.title === "Bab 23 · Petunjuk arah" && (
          <figure className="rounded-xl bg-white p-3 text-sm">
            <figcaption className="mb-2 font-semibold">Denah latihan · Mulai dari bawah</figcaption>
            <svg viewBox="0 0 320 192" role="img" aria-label="Dari titik awal, bank di seberang jembatan sebelah kiri simpang pertama. Kantor pos di kiri dan museum di kanan simpang kedua.">
              <rect width="320" height="192" rx="10" fill="#f3f1e9" />
              <path d="M79 0V192" stroke="#87ceeb" strokeWidth="19" />
              <path d="M160 0V192 M0 52H320 M0 130H320" stroke="#cbd5e1" strokeWidth="20" />
              <path d="M61 42h36m-36 20h36m-36 58h36m-36 20h36" stroke="#94603c" strokeWidth="4" />
              <path d="M160 182v-30m-7 8 7-8 7 8" stroke="#08665b" strokeWidth="4" fill="none" />
              <g fontSize="12" textAnchor="middle" fill="#192741" fontWeight="bold">
                <text x="119" y="32">郵便局</text><text x="259" y="32">やまと美術館</text>
                <text x="217" y="56">50 m</text><text x="33" y="97">アップル</text>
                <text x="33" y="112">銀行</text><text x="108" y="94" fontSize="10">Jembatan</text>
                <text x="204" y="178">Mulai</text>
              </g>
            </svg>
          </figure>
        )}
        {q.title === "Bab 30 · Menata kamar" && (
          <svg className="mx-auto max-w-md rounded-xl" viewBox="0 0 360 205" role="img"
            aria-label="Kamar dengan meja di tengah, boneka di atas rak buku, kalender di samping poster penyanyi, AC menyala dan jendela tertutup.">
            <path fill="#fff4df" d="M0 0h360v205H0z" />
            <path fill="#e1bd95" d="M0 140h360v65H0z" />
            <g stroke="#72543e" strokeWidth="3" fill="#c3e9fa">
              <path d="M23 46h83v65H23zM64 46v65M23 78h83" />
              <path fill="#bb794c" d="M166 90h65v55h-65zM166 117h65" />
              <path fill="white" d="M248 46h38v46h-38zM296 40h47v58h-47z"/>
            </g>
            <g textAnchor="middle" fontSize="21">
              <text x="198" y="87" fontSize="30">🧸</text>
              <text x="198" y="111">📚📚</text><text x="198" y="139">📚📚</text>
              <text x="267" y="77" fontSize="27">📅</text><text x="319" y="81" fontSize="32">👩‍🎤</text>
            </g>
            <rect x="113" y="12" width="78" height="25" rx="6" fill="white" stroke="#527688" />
            <path d="M120 31h62M132 42q-1 13-12 20M150 42v23M167 42q1 13 12 20" fill="none" stroke="#369ab8" strokeWidth="3"/>
            <text x="154" y="26" textAnchor="middle" fontSize="10" fill="#08665b">AC ON</text>
            <path d="M180 157v32m-25 4 25-5 25 5" stroke="#69452d" strokeWidth="6" fill="none"/>
            <ellipse cx="180" cy="157" rx="57" ry="13" fill="#b47344" stroke="#69452d" strokeWidth="3"/>
          </svg>
        )}
        <p lang="ja" className="text-lg font-bold leading-relaxed">{q.prompt}</p>
        <details className="text-sm"><summary className="cursor-pointer font-semibold">Petunjuk</summary>{q.hint}</details>
        <textarea className="w-full rounded-xl border bg-white p-3" aria-label="Jawaban latihan" rows={2}
          placeholder="Tulis jawaban atau ucapkan langsung…" />
        <p className="text-xs">Teks dihapus saat pindah soal. Hanya tanda pemahaman yang disimpan.</p>
        <details>
          <summary className="cursor-pointer font-bold text-teal-900">Lihat contoh jawaban</summary>
          <p lang={q.title.includes("Terjemahkan") ? "id" : "ja"} className="my-3 text-lg">{q.sample}</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={button} onClick={() => mark("ulang")}>Perlu diulang</button>
            <button type="button" className={button + " bg-teal-800 !text-white"} onClick={() => mark("paham")}>Sudah paham</button>
          </div>
        </details>
      </div>
      <div className="flex items-center justify-between gap-1">
        <button type="button" className={button} disabled={!index} onClick={() => move(index-1)}>Kembali</button>
        <span className="text-sm">{index+1}/{list.length}</span>
        <button type="button" className={button} disabled={index === list.length-1} onClick={() => move(index+1)}>Lanjut</button>
      </div>
    </details>
  );
}
