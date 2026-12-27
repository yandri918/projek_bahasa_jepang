"use client";

import { useState } from "react";
import { Activity, CheckCircle2, Footprints, Timer } from "lucide-react";
import { assessFitness, clockTime, profiles, type Target } from "@/lib/imJapanPractice";
import { selectionGuide } from "@/data/imJapanSelection";

const archive = "https://dispora.riau.go.id/file.php?folder=download&name=rekrument+program+pemagangan+ke+jepang.pdf#page=3";
const link = "font-semibold text-[#08665B] underline underline-offset-4";
const formatKm = (meters: number) => (meters / 1000).toLocaleString("id-ID") + " km";

function FitnessLog({ target }: { target: Target }) {
  const [entries, setEntries] = useState(["", "", "", ""]);
  const result = assessFitness(target, entries);
  const distance = formatKm(target.distance);
  const targets = [
    { title: "Lari " + distance, value: "≤ " + clockTime(target.seconds), icon: Footprints, hint: "Daya tahan" },
    { title: "Push-up", value: "≥ " + target.push + " kali", icon: Activity, hint: "Kekuatan tubuh atas" },
    { title: "Sit-up", value: "≥ " + target.sit + " kali", icon: Activity, hint: "Daya tahan otot perut" },
  ];
  return <>
    <div className="grid gap-3 sm:grid-cols-3">
      {targets.map(({title, value, icon: Icon, hint}, i) => {
        const gap = result?.gaps[i];
        return <div key={title} className="rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-4">
          <div className="flex items-center gap-2 font-bold"><Icon aria-hidden className="size-4 text-[#08665B]"/>{title}</div>
          <div className="my-1 text-2xl font-bold tabular-nums">{value}</div>
          <p className="text-xs text-stone-600">{hint}</p>
          {gap !== undefined && <p className={"mt-3 font-bold " + (gap ? "text-[#984A30]" : "text-[#08665B]")}>
            {gap === 0 ? "Target tercapai" : i === 0 ? "Lewat " + clockTime(gap) : "Kurang " + gap + " kali"}
          </p>}
        </div>;
      })}
    </div>
    <p className="flex items-start gap-2 rounded-xl bg-[#EAF4F0] p-3 text-[#09584F]">
      <Timer aria-hidden className="mt-0.5 size-4 shrink-0"/>
      <span>Tempo target <b>{clockTime(target.seconds * 1000 / target.distance)} per km</b>. Dengan kecepatan tetap, satu putaran 400 m ditempuh dalam {clockTime(target.seconds * 400 / target.distance)} (menit:detik).</span>
    </p>
    <fieldset>
      <legend className="font-bold">Hasil latihan Anda</legend>
      <p className="mt-1 text-stone-600">Masukkan waktu setelah menempuh {distance} penuh dan jumlah repetisi yang selesai. Isi 0 untuk detik atau repetisi yang kosong.</p>
      <div className="my-3 grid grid-cols-2 gap-3 md:grid-cols-4">
        {["Lari (menit)", "Lari (detik)", "Push-up (kali)", "Sit-up (kali)"].map((label,i) =>
          <label key={label} className="text-xs font-semibold">{label}
            <input type="text" inputMode="numeric" autoComplete="off" maxLength={i === 1 ? 2 : 3}
              placeholder={i === 1 ? "0–59" : "0–999"}
              value={entries[i]} onChange={e => setEntries(entries.map((v,j) => i === j ? e.target.value : v))}
              className="mt-1 block w-full rounded-xl border border-stone-300 p-3 text-base tabular-nums"/>
          </label>)}
      </div>
      <div role="status" className="font-semibold">
        {result ? <div className="flex items-start gap-2">
          {result.reached === 3 && <CheckCircle2 aria-hidden className="size-5 text-[#08665B]"/>}
          <p>{result.reached} dari 3 target tercapai · Tempo Anda {result.pace} per km</p>
        </div> : entries.every(v => v !== "") ? "Periksa isian. Gunakan bilangan bulat, waktu di atas nol, dan detik dari 0 sampai 59." : "Lengkapi empat kolom untuk membandingkan hasil."}
      </div>
      <p className="mt-2 text-xs text-stone-600">Hasil hanya tampil di sini dan akan hilang jika Anda mengganti target atau meninggalkan panel.</p>
      <button type="button" className={"mt-2 " + link} onClick={() => setEntries(["","","",""])}>Kosongkan hasil</button>
    </fieldset>
  </>;
}

export function ImJapanFitness() {
  const [index,setIndex] = useState(0);
  return <section className="space-y-5 rounded-3xl border border-[#E6DFD8] bg-white p-4 sm:p-6">
    <div>
      <h2 className="text-xl font-bold">Kesamaptaan dan ketahanan fisik</h2>
      <p className="mt-2">Panitia memeriksa kondisi tubuh saat tes kesamaptaan. Pada tes ketahanan fisik, peserta menjalani lari, push-up dan sit-up.</p>
    </div>
    <details className="rounded-2xl bg-[#FAF9F5] p-4">
      <summary className="cursor-pointer font-bold text-[#08665B]">Apa saja yang diperiksa saat tes kesamaptaan?</summary>
      <dl className="mt-3 grid gap-3 sm:grid-cols-2">
        <div><dt className="font-bold">Postur dan ukuran tubuh</dt>
          <dd>Portal mencantumkan tinggi dan berat minimum 158 cm dan 50 kg untuk pria, serta 150 cm dan 40 kg untuk wanita.</dd></div>
        <div><dt className="font-bold">Penglihatan</dt>
          <dd>Panitia memeriksa kondisi mata dan kemampuan membedakan warna.</dd></div>
        <div><dt className="font-bold">Kulit dan tanda pada tubuh</dt>
          <dd>Pemeriksaan mencakup kondisi kulit, tato, tindik dan bekas tindik.</dd></div>
        <div><dt className="font-bold">Riwayat cedera</dt>
          <dd>Periksa ketentuan tentang riwayat patah tulang pada pengumuman panitia.</dd></div>
      </dl>
    </details>
    <label className="block font-semibold">Pilih target
      <select value={index} onChange={e => setIndex(Number(e.target.value))} className="mt-1 block w-full rounded-xl border border-stone-300 bg-white p-3 text-base">
        {profiles.map((p,i) => <option key={p.name} value={i}>{i === 0 ? "Latihan" : p.name} · {formatKm(p.distance)} / {p.seconds/60} menit</option>)}
      </select>
    </label>
    <FitnessLog key={index} target={profiles[index]}/>
    <div className="border-t border-stone-200 pt-4 text-xs leading-relaxed text-stone-600">
      Target 3 km mengacu pada <a className={link} href={archive} target="_blank" rel="noopener noreferrer">arsip seleksi Riau</a>. Saat ini <a className={link} href={selectionGuide} target="_blank" rel="noopener noreferrer">portal IM Japan</a> mencantumkan 2,4 km dalam 12 menit untuk pria dan 1,5 km dalam 11 menit untuk wanita. Ikuti pengumuman gelombang Anda. Hasil latihan ini tidak menentukan kelulusan.
    </div>
  </section>;
}
