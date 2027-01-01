"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Headphones } from "lucide-react";
import { useLearning } from "@/components/LearningProvider";
import packs from "@/data/choukaiGratis.json";

const storageKey = "ai_sensei_choukai_gratis_v1";
const button = "rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold enabled:hover:border-teal-700 disabled:opacity-40";
const selected = " bg-teal-800 text-white";

export default function ChoukaiGratis() {
  const learning = useLearning();
  const [pack, setPack] = useState(0);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [temporary, setTemporary] = useState(false);
  useEffect(() => {
    try {
      const stored = JSON.parse(learning.getItem(storageKey) || "{}");
      setAnswers(stored && typeof stored === "object" ? stored : {});
    } catch { setTemporary(true); }
  }, [learning]);

  const { n, items, form } = packs[pack];
  const item = items[index];
  const id = (i: number) => n + "-" + i;
  const done = items.filter((_, i) => answers[id(i)] != null).length;
  function choose(choice: number) {
    const next = { ...answers, [id(index)]: choice };
    setAnswers(next);
    try { learning.setItem(storageKey, JSON.stringify(next)); }
    catch { setTemporary(true); }
  }

  return (
    <section className="mx-auto max-w-3xl space-y-5 p-4 text-[#192741] sm:p-7">
      <Link className="text-sm font-semibold text-teal-800" href="/pemula?tab=choukai">← Kembali ke contoh Pemula</Link>
      <h1 className="text-2xl font-extrabold">Latihan Choukai gratis · 聴解</h1>
      <p className="text-sm">Buka rekaman di Google Drive, lalu kembali untuk memilih jawaban. Kamu bisa mengubah pilihan. Progres menunjukkan jumlah soal yang dijawab. Sumber tidak menyediakan kunci jawaban.</p>
      <nav aria-label="Paket Choukai" className="flex flex-wrap gap-2">
        {packs.map((p, i) => <button type="button" key={p.n} aria-pressed={i === pack}
          className={button + (i === pack ? selected : "")}
          onClick={() => { setPack(i); setIndex(0); }}>Paket {p.n} · {p.items.length} soal</button>)}
      </nav>
      <article className="space-y-5 rounded-3xl border border-slate-200 bg-white p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold">
          <span>Bagian {item.part} · Nomor {item.num}</span>
          <span aria-live="polite">{done} dari {items.length} dijawab</span>
        </div>
        <progress aria-label="Progres paket" max={items.length} value={done} className="h-2 w-full accent-teal-700" />
        <h2 lang={/[ぁ-ん]/.test(item.prompt) ? "ja" : "id"} className="text-xl font-bold leading-relaxed">{item.prompt}</h2>
        <a href={"https://drive.google.com/file/d/" + item.audio + "/view"} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-teal-800 px-5 py-3 font-bold text-white hover:bg-teal-900">
          <Headphones size={18} /> Buka audio ↗
        </a>
        {items[index - 1]?.audio === item.audio && <p className="text-sm">Gunakan rekaman yang sama dengan soal sebelumnya.</p>}
        {item.img && <Image src={item.img} alt={"Pilihan bergambar nomor " + item.num} width={680} height={320} unoptimized className="mx-auto h-auto w-full max-w-xl" />}
        {item.missing && <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-950">
          Gambar belum tersedia di sini. Lihat bagian {item.part} nomor {item.num} di{" "}
          <a className="font-bold underline" href={form} target="_blank" rel="noopener noreferrer">formulir sumber ↗</a> atau lewati soal ini.
        </p>}
        <div className="grid gap-2">
          {item.choices.map((choice, i) => <button type="button" lang="ja" key={i} aria-pressed={answers[id(index)] === i}
            className={button + " text-left !text-base" + (answers[id(index)] === i ? selected : "")}
            onClick={() => choose(i)}>{choice}</button>)}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button type="button" className={button} disabled={!index} onClick={() => setIndex(index - 1)}>← Kembali</button>
          <select aria-label="Pilih soal" className={button} value={index} onChange={e => setIndex(Number(e.target.value))}>
            {items.map((_, i) => <option key={i} value={i}>{answers[id(i)] != null ? "✓ " : ""}Soal {i + 1}</option>)}
          </select>
          <button type="button" className={button} disabled={index === items.length - 1} onClick={() => setIndex(index + 1)}>Lanjut →</button>
        </div>
        {temporary && <p role="alert">Pilihan hanya tersimpan selama halaman terbuka.</p>}
      </article>
      <p className="text-xs text-slate-600">Materi Ganbate Store · Hanya untuk akses gratis. Dilarang menjual materi ini.</p>
    </section>
  );
}
