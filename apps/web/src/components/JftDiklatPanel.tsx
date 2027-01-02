"use client";

import { useState } from "react";
import { Quiz, button } from "./StudyQuiz";
import { Volume2 } from "lucide-react";
import packs from "@/data/jftPersiapan.json";
import simulations from "@/data/jftSimulasi.json";
import basicSets from "@/data/jftDasar.json";
import intermediateSets from "@/data/jftIntermediate.json";
import sheets from "@/data/jftDiklat.json";
import hyougenIrodori from "@/data/jftHyougenIrodori.json";
import polaKalimat from "@/data/jftPolaKalimat.json";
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
  { title: "Volume 19", label: "Narabimas · Vol. 19", items: packs[17], source: "Persiapan JFT Narabimas (Volume 19)" },
  { title: "Volume 20 · Tertulis", label: "Simulasi 1 · Tertulis (Vol. 20)", items: packs[18], source: "Simulasi JFT Basic 1 (Volume 20, tanpa bagian menyimak)" },
  { title: "Tobimas", items: packs[1], source: "Persiapan JFT Basic Tobimas" },
];



type CategoryId = "diklat" | "hyougen" | "pola" | "ekspresi" | "dasar" | "intermediate" | "persiapan";

const CATEGORIES: { id: CategoryId; label: string; desc: string }[] = [
  { id: "diklat", label: "Kanji Diklat", desc: `${sheets.flat().length} kartu` },
  { id: "hyougen", label: "Hyougen Irodori", desc: `${hyougenIrodori.length} ungkapan` },
  { id: "pola", label: "Pola Kalimat JFT", desc: `${polaKalimat.length} pola` },
  { id: "ekspresi", label: "Ekspresi & Tata Bahasa", desc: "3 modul" },
  { id: "dasar", label: "Level Dasar", desc: "10 paket" },
  { id: "intermediate", label: "Intermediate", desc: "10 paket" },
  { id: "persiapan", label: "Persiapan & Simulasi", desc: "22 paket" },
];

function getSectionIndices(category: CategoryId): number[] {
  if (category === "ekspresi") return [0, 1, 2];
  if (category === "dasar") return Array.from({ length: 10 }, (_, i) => 3 + i);
  if (category === "intermediate") return Array.from({ length: 10 }, (_, i) => 13 + i);
  if (category === "persiapan") return Array.from({ length: sections.length - 23 }, (_, i) => 23 + i);
  return [];
}

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text.replace(/～/g, ""));
  utter.lang = "ja-JP";
  utter.rate = 0.9;
  window.speechSynthesis.speak(utter);
}

export default function JftDiklatPanel() {
  const [category, setCategory] = useState<CategoryId>("diklat");
  const [sectionIndex, setSectionIndex] = useState(0);

  const subIndices = getSectionIndices(category);
  const activeSectionIdx = subIndices.includes(sectionIndex) ? sectionIndex : (subIndices[0] ?? 0);

  const handleCategoryChange = (next: CategoryId) => {
    setCategory(next);
    const nextIndices = getSectionIndices(next);
    if (nextIndices.length > 0) setSectionIndex(nextIndices[0]);
  };

  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 text-[#192741] shadow-sm sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Diklat &amp; Ekspresi</h2>
          <p className="mt-0.5 text-sm text-slate-600">
            Pilih kategori materi, kartu ungkapan Irodori, atau paket latihan tertulis JFT-Basic.
          </p>
        </div>
      </div>

      {/* Kategori Utama */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
        {CATEGORIES.map((cat) => {
          const active = category === cat.id;
          return (
            <button
              type="button"
              key={cat.id}
              aria-pressed={active}
              onClick={() => handleCategoryChange(cat.id)}
              className={`flex flex-col items-start rounded-xl border px-3.5 py-2.5 text-left transition ${
                active
                  ? "border-[#192741] bg-[#192741] text-white shadow-sm"
                  : "border-slate-200 bg-slate-50/70 text-[#192741] hover:border-teal-600 hover:bg-white"
              }`}
            >
              <span className="text-sm font-bold leading-snug">{cat.label}</span>
              <span className={`mt-0.5 text-xs ${active ? "text-slate-300" : "text-slate-500"}`}>
                {cat.desc}
              </span>
            </button>
          );
        })}
      </div>

      {/* Sub-paket untuk kategori latihan */}
      {subIndices.length > 0 && (
        <label className="block text-sm font-bold">
          Pilih paket latihan ({subIndices.length})
          <select className="mt-2 block w-full rounded-lg border bg-white p-3" value={activeSectionIdx}
            onChange={e => setSectionIndex(Number(e.target.value))}>
            {subIndices.map(idx => {
              const s = sections[idx];
              return <option key={idx} value={idx}>{"label" in s ? s.label : s.title} · {s.items.length} soal</option>;
            })}
          </select>
        </label>
      )}

      {category === "diklat" ? (
        <CardGrid
          key="diklat"
          groups={sheets}
          searchLabel="Cari kanji, bacaan atau arti"
          hideHint="Buka kartu untuk melihat bacaan dan arti."
          footer="JFT Kanji Diklat · Beberapa kata diulang untuk tinjauan. Bacaan dan arti dilengkapi untuk belajar mandiri."
          accentFirst
        />
      ) : category === "hyougen" ? (
        <CardGrid
          key="hyougen-irodori"
          groups={[hyougenIrodori]}
          searchLabel="Cari ekspresi, arti atau kegunaan"
          hideHint="Buka kartu untuk melihat arti dan kegunaan."
          footer="Hyougen Irodori · 226 ungkapan praktis sehari-hari dan tempat kerja beserta arti dan kegunaannya."
        />
      ) : category === "pola" ? (
        <PolaKalimatGrid />
      ) : (
        <Quiz key={activeSectionIdx} {...sections[activeSectionIdx]} />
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
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 text-sm">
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
        <input
          type="search"
          aria-label={searchLabel}
          placeholder={searchLabel}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="min-w-0 flex-1 basis-56 rounded-xl border border-slate-200 bg-white px-4 py-2 focus:border-teal-600 focus:outline-none"
        />
        <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
          <input type="checkbox" checked={hide} onChange={(e) => setHide(e.target.checked)} className="accent-teal-700" />
          Sembunyikan jawaban
        </label>
      </div>
      <p className="text-sm font-medium text-slate-600">
        {rows.length ? `${rows.length} kartu ditampilkan` : "Tidak ada kartu yang cocok."} {hide && hideHint}
      </p>
      <div className="grid max-h-[60vh] gap-3 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map(([primary, secondary, detail], i) => (
          <details
            key={[group, primary, secondary, i, hide].join("-")}
            open={!hide}
            className="group rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 transition hover:border-teal-600/40 hover:bg-white"
          >
            <summary className="flex cursor-pointer list-none items-start justify-between gap-2">
              <span className="text-lg font-bold leading-snug text-[#192741]" lang="ja">
                <span className="mr-1.5 text-xs font-semibold text-slate-400">#{i + 1}</span>
                {primary}
              </span>
              <button
                type="button"
                aria-label={`Putar suara ${primary}`}
                onClick={(e) => {
                  e.preventDefault();
                  speakJa(primary);
                }}
                className="shrink-0 rounded-lg border border-slate-200 bg-white p-1.5 text-slate-500 transition hover:border-teal-600 hover:text-teal-700"
                title="Dengarkan pelafalan"
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </summary>
            <div className="mt-2.5 border-t border-slate-200/70 pt-2.5">
              <p lang={accentFirst ? "ja" : undefined} className="text-sm font-semibold text-teal-800">
                {secondary}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{detail}</p>
            </div>
          </details>
        ))}
      </div>
      <p className="text-xs text-slate-500">{footer}</p>
    </div>
  );
}

const POLA_GROUPS = Array.from(new Set(polaKalimat.map((p) => p.group)));

function PolaKalimatGrid() {
  const [group, setGroup] = useState("all");
  const [query, setQuery] = useState("");
  const [hide, setHide] = useState(false);

  const q = query.trim().toLowerCase();
  const rows = polaKalimat.filter((item) => {
    if (group !== "all" && item.group !== group) return false;
    if (!q) return true;
    return (
      item.pattern.toLowerCase().includes(q) ||
      item.meaning.toLowerCase().includes(q) ||
      item.examples.some((ex) => ex.ja.toLowerCase().includes(q) || ex.id.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 text-sm">
        <select
          aria-label="Kelompok pola kalimat"
          className={button}
          value={group}
          onChange={(e) => setGroup(e.target.value)}
        >
          <option value="all">Semua kelompok ({polaKalimat.length})</option>
          {POLA_GROUPS.map((g) => (
            <option key={g} value={g}>
              {g} ({polaKalimat.filter((p) => p.group === g).length})
            </option>
          ))}
        </select>
        <input
          type="search"
          aria-label="Cari pola kalimat, arti atau contoh"
          placeholder="Cari pola kalimat, arti atau contoh"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="min-w-0 flex-1 basis-56 rounded-xl border border-slate-200 bg-white px-4 py-2 focus:border-teal-600 focus:outline-none"
        />
        <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
          <input type="checkbox" checked={hide} onChange={(e) => setHide(e.target.checked)} className="accent-teal-700" />
          Sembunyikan arti &amp; contoh
        </label>
      </div>
      <p className="text-sm font-medium text-slate-600">
        {rows.length ? `${rows.length} pola kalimat ditampilkan` : "Tidak ada pola kalimat yang cocok."}{" "}
        {hide && "Buka kartu untuk melihat arti dan contoh kalimat."}
      </p>
      <div className="grid max-h-[60vh] gap-3 overflow-y-auto pr-1 sm:grid-cols-2">
        {rows.map((item, i) => (
          <details
            key={[item.group, item.pattern, i, hide].join("-")}
            open={!hide}
            className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 transition hover:border-teal-600/40 hover:bg-white"
          >
            <summary className="flex cursor-pointer list-none items-start justify-between gap-2">
              <div>
                <span className="inline-block rounded-md bg-teal-50 px-2 py-0.5 text-[11px] font-semibold text-teal-800">
                  {item.group}
                </span>
                <p className="mt-1 text-lg font-bold leading-snug text-[#192741]" lang="ja">
                  {item.pattern}
                </p>
              </div>
              {item.examples[0] && (
                <button
                  type="button"
                  aria-label={`Putar contoh ${item.pattern}`}
                  onClick={(e) => {
                    e.preventDefault();
                    speakJa(item.examples[0].ja);
                  }}
                  className="shrink-0 rounded-lg border border-slate-200 bg-white p-1.5 text-slate-500 transition hover:border-teal-600 hover:text-teal-700"
                  title="Dengarkan contoh kalimat"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              )}
            </summary>
            <div className="mt-2.5 space-y-2 border-t border-slate-200/70 pt-2.5">
              <p className="text-sm font-semibold text-teal-800">Arti: {item.meaning}</p>
              {item.notes.length > 0 && (
                <p className="text-xs text-slate-500">{item.notes.join(" · ")}</p>
              )}
              <div className="space-y-1.5">
                {item.examples.map((ex, idx) => (
                  <div key={idx} className="rounded-lg bg-white p-2.5 text-xs border border-slate-100">
                    <p lang="ja" className="font-medium text-[#192741]">{ex.ja}</p>
                    <p className="mt-0.5 text-slate-600">{ex.id}</p>
                  </div>
                ))}
              </div>
            </div>
          </details>
        ))}
      </div>
      <p className="text-xs text-slate-500">
        Pola Kalimat JFT 1 · Ringkasan pola kalimat bentuk kamus, ない, た, て, ます, dan bentuk biasa beserta contoh.
      </p>
    </div>
  );
}
