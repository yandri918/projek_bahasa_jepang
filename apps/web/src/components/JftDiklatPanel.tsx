"use client";

import { useState } from "react";
import Image from "next/image";
import packs from "@/data/jftPersiapan.json";
import simulations from "@/data/jftSimulasi.json";
import basicSets from "@/data/jftDasar.json";
import intermediateSets from "@/data/jftIntermediate.json";
import sheets from "@/data/jftDiklat.json";
import hyougenIrodori from "@/data/jftHyougenIrodori.json";
import questions from "@/data/jftEkspresi.json";

function expressionSection(title: string, rows: string[][]) {
  const items = rows.map(([prompt, correct, second, third, note], index) => {
    const choices = [second, third];
    choices.splice((index * 7 + prompt.length) % 3, 0, correct);
    return { prompt, correct, choices, note, image: null };
  });
  return { title, items, source: "ekspresi.pdf · Himawari Project 2022" };
}

const sections = [
  expressionSection("Tata bahasa", questions.slice(0, 24)),
  expressionSection("Ungkapan", questions.slice(24, 35)),
  expressionSection("Latihan ujian", questions.slice(35)),
  ...basicSets.map((items, index) => ({
    title: "Level Dasar " + (index + 1),
    items,
    source: "Soal JFT Basic Level Dasar " + (index + 1) +
      ([2, 5, 6, 7, 8, 9, 10].includes(index + 1) ? " (bagian tertulis, kunci diadaptasi dari PDF)" : " (kunci disusun berdasarkan konteks soal)"),
  })),
  ...intermediateSets.map((items, index) => ({
    title: "Intermediate " + (index + 1),
    items,
    source: "Soal JFT Basic Level Intermediate " + (index + 1) + " (bagian tertulis, bacaan diringkas)",
  })),
  ...simulations.map((items, index) => ({
    title: "Simulasi " + (index + 2) + " · Tertulis",
    items,
    source: "Simulasi JFT Basic " + (index + 2) + " (tanpa bagian menyimak)",
  })),
  { title: "Volume 3", items: packs[0], source: "Persiapan JFT Basic Volume 3" },
  { title: "Volume 4", items: packs[2], source: "Persiapan JFT Basic Volume 4" },
  { title: "Volume 5", items: packs[3], source: "Persiapan JFT Basic Volume 5" },
  { title: "Volume 6", items: packs[4], source: "Persiapan JFT Basic Volume 6" },
  { title: "Volume 7", items: packs[5], source: "Persiapan JFT Basic Volume 7" },
  { title: "Volume 8", items: packs[6], source: "Persiapan JFT Basic Volume 8" },
  { title: "Volume 9", items: packs[7], source: "Persiapan JFT Basic Volume 9" },
  { title: "Volume 10", items: packs[8], source: "Persiapan JFT Basic Volume 10" },
  { title: "Volume 11", items: packs[9], source: "Persiapan JFT Basic Volume 11" },
  { title: "Volume 12", items: packs[10], source: "Persiapan JFT Basic Volume 12" },
  { title: "Volume 13", items: packs[11], source: "Persiapan JFT Basic Volume 13" },
  { title: "Volume 14", items: packs[12], source: "Persiapan JFT Basic Volume 14" },
  { title: "Volume 15", items: packs[13], source: "Persiapan JFT Basic Volume 15" },
  { title: "Volume 16", items: packs[14], source: "Persiapan JFT Basic Volume 16" },
  { title: "Volume 17", items: packs[15], source: "Persiapan JFT Basic Volume 17" },
  { title: "Volume 18", items: packs[16], source: "Persiapan JFT Basic Volume 18" },
  { title: "Volume 19", items: packs[17], source: "Persiapan JFT Basic Volume 19" },
  { title: "Volume 20 · Tertulis", items: packs[18], source: "Persiapan JFT Basic Volume 20 (tanpa bagian menyimak)" },
  { title: "Tobimas", items: packs[1], source: "Persiapan JFT Basic Tobimas" },
];
const button = "rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold hover:border-teal-600 disabled:opacity-50";
const selected = " bg-[#192741] text-white";

export default function JftDiklatPanel() {
  const [tab, setTab] = useState(0);
  const cardTabs = [
    { label: "Kanji Diklat", count: sheets.flat().length },
    { label: "Hyougen Irodori", count: hyougenIrodori.length },
  ];
  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 text-[#192741] sm:p-6">
      <h2 className="text-xl font-bold">Diklat &amp; Ekspresi</h2>
      <div className="flex flex-wrap gap-2">
        {[
          ...cardTabs.map((t) => `${t.label} · ${t.count}`),
          ...sections.map((s) => `${s.title} · ${s.items.length}`),
        ].map((text, i) => (
          <button type="button" key={text} aria-pressed={tab === i} className={button + (tab === i ? selected : "")} onClick={() => setTab(i)}>
            {text}
          </button>
        ))}
      </div>
      {tab === 0 ? (
        <CardGrid
          key="diklat"
          groups={sheets}
          searchLabel="Cari kanji, bacaan atau arti"
          hideHint="Buka kartu untuk melihat bacaan dan arti."
          footer="JFT Kanji Diklat · Beberapa kata diulang untuk tinjauan. Bacaan dan arti dilengkapi untuk belajar mandiri."
          accentFirst
        />
      ) : tab === 1 ? (
        <CardGrid
          key="hyougen-irodori"
          groups={[hyougenIrodori]}
          searchLabel="Cari ekspresi, arti atau kegunaan"
          hideHint="Buka kartu untuk melihat arti dan kegunaan."
          footer="Hyougen Irodori · 226 ungkapan praktis sehari-hari dan tempat kerja beserta arti dan kegunaannya."
        />
      ) : (
        <Quiz key={tab} {...sections[tab - 2]} />
      )}
    </section>
  );
}

function CardGrid({
  groups,
  searchLabel,
  hideHint,
  footer,
  accentFirst = false,
}: {
  groups: string[][][];
  searchLabel: string;
  hideHint: string;
  footer: string;
  accentFirst?: boolean;
}) {
  const [group, setGroup] = useState(0);
  const [query, setQuery] = useState("");
  const [hide, setHide] = useState(false);
  const rows = (group ? groups[group - 1] : groups.flat()).filter((row) =>
    row.some((value) => value.toLowerCase().includes(query.trim().toLowerCase()))
  );
  return (
    <>
      <div className="flex flex-wrap items-center gap-3 text-sm">
        {groups.length > 1 && (
          <select aria-label="Lembar diklat" className={button} value={group} onChange={(e) => setGroup(Number(e.target.value))}>
            <option value={0}>Semua lembar</option>
            {groups.map((sheet, i) => (
              <option key={i} value={i + 1}>
                Lembar {i + 1} ({sheet.length})
              </option>
            ))}
          </select>
        )}
        <input type="search" aria-label={searchLabel} placeholder={searchLabel} value={query} onChange={(e) => setQuery(e.target.value)} className="min-w-0 flex-1 basis-56 rounded-xl border border-slate-200 px-4 py-2" />
        <label><input type="checkbox" checked={hide} onChange={(e) => setHide(e.target.checked)} /> Sembunyikan jawaban</label>
      </div>
      <p className="text-sm">{rows.length ? rows.length + " kartu" : "Tidak ada kartu yang cocok."} {hide && hideHint}</p>
      <div className="grid max-h-[60vh] gap-3 overflow-y-auto sm:grid-cols-2 lg:grid-cols-3">
        {rows.map(([primary, secondary, detail], i) => (
          <details key={[group, primary, secondary, i, hide].join("-")} open={!hide} className="rounded-xl bg-slate-50 p-4">
            <summary className="cursor-pointer text-xl font-bold" lang="ja">{primary}</summary>
            <p lang={accentFirst ? "ja" : undefined} className="mt-2 font-medium text-teal-800">{secondary}</p>
            <p className="mt-1 text-sm text-slate-700">{detail}</p>
          </details>
        ))}
      </div>
      <p className="text-xs text-slate-600">{footer}</p>
    </>
  );
}

type QuizItem = (typeof packs)[number][number] & { passage?: string };

function Quiz({ items, source }: { items: QuizItem[]; source: string }) {
  const [answers, setAnswers] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const score = answers.filter((answer, i) => answer === items[i].correct).length;
  const { prompt, correct, choices, note, image, passage } = items[index];
  const answer = answers[index];
  return (
    <div className="space-y-4">
      <p className="text-sm">Soal {index + 1} dari {items.length} · Benar {score} dari {answers.length} dijawab</p>
      <p className="text-sm text-slate-600">
        {passage ? "Baca teks berikut, lalu pilih jawaban yang sesuai." :
          image ? (index >= 15 ? prompt : "Pilih kosakata yang sesuai dengan gambar.") : prompt.includes("【")
          ? "Pilih cara membaca kata di dalam tanda 【 】."
          : "Pilih jawaban yang paling sesuai untuk melengkapi kalimat."}
      </p>
      {passage && (
        <p lang="ja" className="whitespace-pre-line rounded-xl border-l-4 border-teal-600 bg-teal-50 p-4 text-lg leading-loose">
          {passage.replace(/／/g, "\n")}
        </p>
      )}
      {image ? (
        <Image src={image} alt={prompt} width={240} height={200} unoptimized className="mx-auto h-48 w-full object-contain" />
      ) : (
        <p lang="ja" className="whitespace-pre-line rounded-xl bg-slate-50 p-5 text-xl leading-loose">{prompt.replace(/／/g, "\n").replace("＿", answer ? correct : "（　）")}</p>
      )}
      <div className="flex flex-wrap gap-2">
        {choices.map(choice => (
          <button type="button" lang="ja" key={choice} aria-disabled={!!answer} className={button + (answer === choice ? selected : "")}
            onClick={() => { if (!answer) setAnswers([...answers, choice]); }}>{choice}</button>
        ))}
      </div>
      <div aria-live="polite">
        {answer && <div className="space-y-3">
          <p className="font-semibold">{answer === correct ? "Benar!" : "Belum tepat. Jawaban yang benar adalah " + correct + "."}</p>
          <p>{note}</p>
          {index + 1 < items.length ?
            <button type="button" className={button + selected} onClick={() => setIndex(index + 1)}>Soal berikutnya</button> :
            <button type="button" className={button + selected} onClick={() => { setIndex(0); setAnswers([]); }}>Ulangi latihan · {score}/{items.length}</button>}
        </div>}
      </div>
      <p className="text-xs text-slate-600">Diadaptasi dari {source}. Skor berlaku selama bagian ini terbuka.</p>
    </div>
  );
}
