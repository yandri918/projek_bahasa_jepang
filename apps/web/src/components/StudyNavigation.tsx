"use client";

import { useState } from "react";
import { ArrowRight, BookOpen, PenLine, ClipboardCheck, Compass } from "lucide-react";
import Link from "next/link";

type Group = { name: string; items: readonly (readonly [string, string, string])[] };
const practice = ["minna", "Latihan per bab", "Baca contoh, jawab satu soal, lalu periksa penjelasannya."] as const;
const tests = { name: "Ujian", items: [
  ["exam", "Ujian per dua bab", "Tulis jawaban, bandingkan dengan contoh, lalu tandai soal yang perlu diulang."],
  ["fukushuu", "Tes pengulangan", "Kerjakan satu paket untuk mengukur penguasaan beberapa bab sekaligus."],
]} as const;
const chapters = ["chapters", "Materi bab", "Pilih bab untuk mempelajari kosakata, pola kalimat, dan percakapan."] as const;

export const paths = {
  pemula: [
    { name: "Belajar", items: [["kana", "Hiragana & Katakana", "Baru mulai? Kenali bunyi huruf, lalu ikuti contoh cara menulisnya."], chapters] },
    { name: "Latihan", items: [practice, ["choukai", "Menyimak", "Dengarkan percakapan tanpa melihat teks, lalu pilih jawaban."]] }, tests,
  ],
  lanjutan: [
    { name: "Belajar", items: [chapters] },
    { name: "Latihan", items: [practice, ["patterns", "Pola kalimat", "Pilih bentuk yang tepat, lalu baca alasan jawabannya."]] }, tests,
  ],
  jft: [
    { name: "Cek awal", items: [["diagnostic", "Tes diagnostik", "Ikuti tes singkat untuk menemukan bagian yang perlu dilatih."]] },
    { name: "Belajar", items: [
      ["irodori", "Irodori A2", "Mulai dari Irodori 1. Dengarkan ungkapan dan tirukan percakapannya."],
      ["materi", "Strategi ujian", "Pelajari cara menjawab soal di tiap bagian JFT-Basic."],
      ["challenge", "Nihongo Challenge", "Perkuat tata bahasa, membaca, dan kanji dengan latihan N4."],
      ["marugoto", "Kanji Marugoto", "Pelajari kanji dan kosakata berdasarkan tema."],
    ] },
    { name: "Latihan", items: [
      ["adaptive", "Adaptif · 10 soal", "Latih bagian yang masih sulit dalam sesi pendek."],
      ["latihan", "Paket 25 soal", "Pilih bagian ujian dan paket, lalu periksa jawabanmu."],
      ["patterns", "Pola kalimat", "Latih 10 pola dalam kalimat sehari-hari."],
      ["diklat", "Diklat & ekspresi", "Pilih kartu ungkapan, pola kalimat, atau latihan tertulis bertingkat."],
    ] },
    { name: "Simulasi", items: [
      ["trial_irodori", "Uji coba Irodori", "Uji pemahaman materi Irodori sebelum mencoba simulasi penuh."],
      ["cbt", "Simulasi CBT", "Siapkan waktu tanpa gangguan untuk mengerjakan ujian dengan batas waktu."],
    ] },
  ],
} as const satisfies Record<string, readonly Group[]>;

const shortcuts = {
  pemula: [["Kosakata", "/kotoba"], ["Progres", "/progres"], ["Lanjutan", "/lanjutan"], ["JFT-Basic", "/jft-basic"]],
  lanjutan: [["Pemula", "/pemula"], ["Simulasi JLPT", "/simulasi"], ["Karier", "/karier"], ["JFT-Basic", "/jft-basic"]],
  jft: [["Pemula", "/pemula"], ["Lanjutan", "/lanjutan"], ["Progres", "/progres"]],
};

export function StudyNavigation({ path, active, change, count, total, resume, action }: {
  path: keyof typeof paths; active: string; change: (id: string) => void;
  count: number; total: number; resume: () => void; action: string;
}) {
  const groups: readonly Group[] = paths[path];
  const current = groups.find(g => g.items.some(([id]) => id === active)) ?? groups[0];
  const selected = current.items.find(([id]) => id === active) ?? current.items[0];
  const [last, remember] = useState<Record<string,string>>({});
  const jft = path === "jft";
  const icons = jft ? [Compass,BookOpen,PenLine,ClipboardCheck] : [BookOpen,PenLine,ClipboardCheck];
  return (
    <header className="overflow-hidden rounded-3xl border border-slate-200 bg-white text-[#192741] shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#17354a] px-5 py-5 text-white sm:px-7">
        <div className="min-w-0 flex-1 basis-48">
          <p className="text-xs font-semibold text-teal-200">{jft ? "Persiapan ujian · A2" : path === "pemula" ? "Minna no Nihongo I · Bab 1–25" : "Minna no Nihongo II · Bab 26–50"}</p>
          <h1 className="mt-1 text-2xl font-bold">{jft ? "JFT-Basic" : path === "pemula" ? "Pemula" : "Lanjutan"}</h1>
          <div className="mt-2 flex items-center gap-3 text-xs">
            <progress className="h-1.5 w-24 accent-teal-300" value={count} max={total} />
            {count}/{total} bab {jft ? "Irodori " : ""}selesai
          </div>
        </div>
        {(!jft || active !== "diagnostic" || count > 0) && <button type="button" onClick={resume} className="flex items-center gap-2 rounded-xl bg-[#ffda9c] px-4 py-3 text-sm font-bold text-[#192741]">
          {action}<ArrowRight size={16}/>
        </button>}
      </div>
      <nav aria-label="Tahapan belajar" className={`grid border-b border-slate-200 ${jft ? "grid-cols-4" : "grid-cols-3"}`}>
        {groups.map((g,i) => {
          const Icon = icons[i];
          return <button key={g.name} type="button" aria-pressed={g === current}
            onClick={() => {
              if (g === current) return;
              remember({...last, [current.name]: active});
              change(last[g.name] ?? g.items[0][0]);
            }}
            className={`flex flex-col items-center justify-center gap-1 border-b-[3px] px-1 py-3 text-xs font-bold sm:flex-row sm:gap-2 sm:text-sm ${g === current ? "border-teal-700 bg-teal-50 text-teal-900" : "border-transparent text-slate-600 hover:bg-slate-50"}`}>
            <Icon size={17}/>{i+1}. {g.name}
          </button>;
        })}
      </nav>
      <div className="space-y-3 p-4 sm:px-6">
        {current.items.length > 1 && <div className="flex flex-wrap gap-2">
          {current.items.map(([id,label]) => <button type="button" key={id} aria-pressed={active===id}
            onClick={() => { if (id !== active) change(id); }}
            className={`rounded-xl px-3 py-2 text-sm font-semibold ${active===id ? "bg-teal-800 text-white" : "bg-slate-100 hover:bg-slate-200"}`}>{label}</button>)}
        </div>}
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <p className="text-slate-600">{selected[2]}</p>
          <details className="group text-xs text-teal-800">
            <summary className="cursor-pointer py-1 font-semibold">Tautan lain</summary>
            <div className="flex flex-wrap gap-3 py-2 underline">
              <Link href="/sensei">AI Sensei</Link>
              {shortcuts[path].map(([name,url]) => <Link href={url} key={url}>{name}</Link>)}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
