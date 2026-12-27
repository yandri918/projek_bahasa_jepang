"use client";

import { useEffect, useState } from "react";
import { useLearning } from "./LearningProvider";
import { checklist, nationalSchedule, phases, regionalArchive, regionalGuide, selectionGuide } from "@/data/imJapanSelection";

const storageKey = "im-japan-checklist-v1";
const itemIds = checklist.flatMap(group => group.items.map(([id]) => id));
const panel = "space-y-4 rounded-3xl border border-[#E6DFD8] bg-white p-4 sm:p-6";
const link = "font-semibold text-[#08665B] underline underline-offset-4";
const tabs = ["Alur seleksi", "Checklist persyaratan", "Jadwal & lokasi"];

function Source({href, children}: { href:string; children:string }) {
  return <a className={link} href={href} target="_blank" rel="noopener noreferrer">{children} ↗</a>;
}

function ScheduleStatus() {
  const [status, setStatus] = useState<{count:number;checkedAt:number} | null>();
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/im-japan/schedule", {signal:controller.signal, cache:"no-store"})
      .then(async res => {
        if (!res.ok) return null;
        const data = await res.json();
        return Number.isInteger(data.count) && Number.isFinite(data.checkedAt) ? data : null;
      })
      .then(data => { if (!controller.signal.aborted) setStatus(data); })
      .catch(() => { if (!controller.signal.aborted) setStatus(null); });
    return () => controller.abort();
  }, []);
  return <aside className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#EAF5F1] p-4 text-[#154C44]">
    <div aria-live="polite">
      <h3 className="font-bold">{status === undefined ? "Memeriksa jadwal pusat…" :
        status === null ? "Jadwal pusat belum bisa diperiksa" : status.count === 0 ?
        "Belum ada jadwal aktif di portal IM Japan" : status.count+" jadwal aktif di portal IM Japan"}</h3>
      <p className="mt-1 text-xs">{status ? "Pemeriksaan terakhir "+new Date(status.checkedAt).toLocaleString("id-ID",{
        dateStyle:"long",timeStyle:"short",timeZone:"Asia/Jakarta",
      })+" WIB. Cek lokasi dan kuota di portal." : "Buka portal untuk melihat pengumuman terbaru."}</p>
    </div>
    <a className="rounded-xl bg-[#08665B] px-4 py-2.5 font-bold text-white" href={nationalSchedule} target="_blank" rel="noopener noreferrer">
      Cek jadwal resmi ↗
    </a>
  </aside>;
}

function RegionalSchedule() {
  const [query,setQuery] = useState("");
  const [province,setProvince] = useState("");
  const results = regionalArchive.filter(row => (!province || province === row.province) &&
    [row.city,row.province,row.organizer,row.place].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  return <section className={panel}>
    <h2 className="text-xl font-bold">Arsip seleksi daerah 2026</h2>
    <p>Semua tanggal di bawah sudah berlalu. Gunakan arsip untuk mengenali panitia dan urutan tes. Lokasi gelombang baru bisa berubah.</p>
    <div className="grid gap-3 sm:grid-cols-2">
      <label className="font-semibold">Provinsi dalam arsip
        <select value={province} onChange={e=>setProvince(e.target.value)} className="mt-1 block w-full rounded-xl border bg-white p-3">
          <option value="">Semua provinsi</option>
          {Array.from(new Set(regionalArchive.map(row=>row.province))).sort().map(name=><option key={name}>{name}</option>)}
        </select>
      </label>
      <label className="font-semibold">Cari kota, tempat atau panitia
        <input type="search" className="mt-1 block w-full rounded-xl border p-3" placeholder="Misalnya Toroh atau Padang" value={query} onChange={e=>setQuery(e.target.value)}/>
      </label>
    </div>
    <p role="status" className="text-xs text-stone-600">{results.length} dari {regionalArchive.length} pengumuman arsip · Diperiksa 27 Desember 2026</p>
    {!results.length && <p>Daerah ini belum tercakup dalam arsip. Hubungi Disnaker provinsi domisili untuk menanyakan gelombang berikutnya.</p>}
    <div className="grid gap-3 lg:grid-cols-2">
      {results.map(row=><article key={row.url} className="flex flex-col gap-2 rounded-2xl border border-[#E6DFD8] p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-bold">{row.city} <span className="block text-xs font-normal">{row.province}</span></h3>
          <span className="rounded-full bg-stone-100 px-3 py-1 text-xs">Selesai</span>
        </div>
        <strong className="text-[#08665B]">{row.event}</strong>
        {row.registration && <p>Pendaftaran {row.registration}</p>}
        <p>{row.place}</p>
        <p className="mb-2 text-xs leading-relaxed text-stone-600">{row.note}</p>
        <div className="mt-auto"><Source href={row.url}>{row.organizer}</Source></div>
      </article>)}
    </div>
    <Source href={regionalGuide}>Cara mengecek jadwal lewat Disnaker provinsi</Source>
  </section>;
}

function Requirements() {
  const learning = useLearning();
  const [done,setDone] = useState<string[]>([]);
  const [temporary,setTemporary] = useState(false);
  useEffect(()=>{
    try {
      const stored = JSON.parse(learning.getItem(storageKey) ?? "[]");
      if (Array.isArray(stored)) setDone(itemIds.filter(id => stored.includes(id)));
    } catch { setTemporary(true); }
  },[]);
  function toggle(id:string) {
    const next = done.includes(id) ? done.filter(key=>key!==id) : [...done,id];
    setDone(next);
    try { learning.setItem(storageKey,JSON.stringify(next)); }
    catch { setTemporary(true); }
  }
  return <section className={panel}>
    <h2 className="text-xl font-bold">Periksa persyaratan gelombang Anda</h2>
    <p>Centang setelah Anda menyiapkan berkas atau memastikan bahwa syarat tersebut tidak berlaku. Keputusan kelulusan ada pada panitia.</p>
    <details className="rounded-xl bg-[#FAF9F5] p-4" open>
      <summary className="cursor-pointer font-bold">Usia, pendidikan dan standar tes fisik</summary>
      <div className="mt-3 space-y-3">
        <p><strong>Contoh Karanganyar 2026.</strong> Gelombang pria ini menetapkan usia 18–26 tahun untuk SMK teknik atau bangunan, dan 18 tahun 6 bulan–26 tahun untuk lulusan lain saat tes. Jalur nonteknik meminta bukti pelatihan teknik atau bangunan minimal 160 JP atau pengalaman terkait minimal 6 bulan. <Source href={regionalArchive.find(row=>row.city==="Karanganyar")!.url}>Pengumuman BLK</Source></p>
        <p><strong>Pedoman pusat.</strong> Panitia juga menilai kondisi mata, buta warna, riwayat patah tulang, tato dan tindik. Cocokkan ketentuan dengan kategori yang dibuka.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div><strong>Pria</strong><p>Minimal 158 cm dan 50 kg. Lari 2,4 km maksimal 12 menit, 35 push-up dan 25 sit-up.</p></div>
          <div><strong>Wanita</strong><p>Minimal 150 cm dan 40 kg. Lari 1,5 km maksimal 11 menit, 20 push-up dan 15 sit-up.</p></div>
        </div>
        <Source href={selectionGuide}>Standar tes IM Japan</Source>
      </div>
    </details>
    <div>
      <strong>{done.length} dari {itemIds.length} poin diperiksa</strong>
      <progress aria-label="Progres persiapan" className="block my-2 h-2 w-full accent-[#08665B]" max={itemIds.length} value={done.length}/>
      <p className="text-xs text-stone-600">{temporary ? "Penyimpanan tidak tersedia. Centang hanya berlaku selama panel terbuka." : "Progres mengikuti akun belajar. Anda tidak perlu mengunggah dokumen di sini."}</p>
    </div>
    <div className="grid gap-4 lg:grid-cols-2">
      {checklist.map(group=><fieldset key={group.title} className="min-w-0 rounded-2xl border p-4">
        <legend className="px-1 font-bold text-[#08665B]">{group.title}</legend>
        {group.items.map(([id,label])=><label key={id} className="flex cursor-pointer items-start gap-3 py-2">
          <input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-[#08665B]" checked={done.includes(id)} onChange={()=>toggle(id)}/>
          {label}
        </label>)}
      </fieldset>)}
    </div>
    <Source href={regionalArchive.find(row=>row.organizer==="BPVP Padang")!.url}>Contoh daftar berkas BPVP Padang</Source>
  </section>;
}

export function ImJapanSelection({onStudy,onPractice}:{
  onStudy:()=>void;
  onPractice:(subject:import("@/lib/imJapanPractice").Subject)=>void;
}) {
  const [tab,setTab] = useState(0);
  return <div className="space-y-4 text-sm leading-relaxed text-[#3D3D3A]">
    <ScheduleStatus/>
    <div className="flex flex-wrap gap-2">
      {tabs.map((label,i)=><button key={label} type="button" aria-pressed={tab===i} onClick={()=>setTab(i)}
        className={"rounded-xl border px-4 py-2 font-semibold "+(tab===i ? "border-[#08665B] bg-[#08665B] text-white" : "bg-white hover:bg-stone-50")}>{label}</button>)}
    </div>
    {tab===0 && <section className={panel}>
      <h2 className="text-xl font-bold">Dari pendaftaran daerah sampai keberangkatan</h2>
      <p>Seleksi menggunakan sistem gugur. Ikuti panggilan panitia untuk melanjutkan ke tahap berikutnya.</p>
      <ol className="divide-y divide-stone-200">
        {phases.map(([title,description],i)=><li key={title} className="flex gap-3 py-4">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#F5F0E8] font-bold text-[#924830]">{i+1}</span>
          <div><h3 className="font-bold">{title}</h3><p className="mt-1">{description}</p>
            {i===0 && <button type="button" className={link} onClick={()=>setTab(2)}>Lihat jadwal dan lokasi</button>}
            {i===1 && <button type="button" className={link} onClick={()=>setTab(1)}>Buka checklist</button>}
            {i===3 && <button type="button" className={link} onClick={()=>onPractice("math")}>Coba soal matematika</button>}
            {i===4 && <button type="button" className={link} onClick={()=>onPractice("fitness")}>Cek target latihan fisik</button>}
            {i===5 && <div className="flex flex-wrap gap-x-4">
              <button type="button" className={link} onClick={()=>onPractice("interview")}>Latihan wawancara</button>
              <button type="button" className={link} onClick={()=>onPractice("psych")}>Psikotes tambahan</button>
            </div>}
            {i===6 && <div className="flex flex-wrap gap-x-4">
              <button type="button" className={link} onClick={()=>onPractice("japanese")}>Coba soal bahasa Jepang</button>
              <button type="button" className={link} onClick={onStudy}>Buka Kyoukasho</button>
            </div>}
          </div>
        </li>)}
      </ol>
      <Source href={selectionGuide}>Baca 17 langkah lengkap di portal IM Japan</Source>
    </section>}
    {tab===1 && <Requirements/>}
    {tab===2 && <RegionalSchedule/>}
  </div>;
}
