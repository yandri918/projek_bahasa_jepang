"use client";

import React, { useRef, useState } from "react";
import { useLearning, useLearningStatus } from "./LearningProvider";
import { CheckCircle2, Download, ShieldCheck, Upload } from "lucide-react";
import { backupKeys, buildProgressBackup, restoreProgressBackup } from "@/lib/progressBackup";

function moduleName(key:string) {
  return key.split(":")[0].replace(/^ai_sensei_/,"").replace(/[_-]v1/g,"").replace(/[_-]/g," ")
    .replace(/\b(jft|ssw|cbt|tg2|im|fsrs|jlpt|n[1-5])\b/g, word=>word.toUpperCase())
    .replace("restaurant","Restoran").replace("done chapter","bab aktif").replace("done","selesai")
    .replace("best","terbaik").replace("history","riwayat");
}

export function ProgressBackupCard({ onRestored }: { onRestored?: () => void }) {
  const learning=useLearning();
  const {state}=useLearningStatus();
  const modules=learning.moduleStatus(backupKeys(learning));
  const [legacy,setLegacy]=useState<string[]>([]);
  const [picked,choose]=useState<string[]>([]);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const handleExport = () => {
    const payload = buildProgressBackup(learning);
    const keyCount = Object.keys(payload.data).length;
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const dateTag = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `ai-sensei-backup-${dateTag}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatus({
      type: "ok",
      text: `Cadangan berisi ${keyCount} catatan progres.`,
    });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      if(!confirm("Pulihkan progres dari file ini ke akun aktif? Data modul terkait akan diperbarui.")) return;
      const res = restoreProgressBackup(learning,text);
      if (!res.ok) {
        setStatus({ type: "err", text: res.error ?? "Gagal memulihkan backup." });
      } else {
        setStatus({
          type: "ok",
          text: `Berhasil memulihkan ${res.restoredKeys} modul progres!`,
        });
        onRestored?.();
      }
    } finally {
      e.target.value = "";
    }
  };

  return (
    <div className="rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2 text-sm font-bold text-[#192741]">
        <ShieldCheck className="h-4 w-4 text-[#08665B]" />
        Backup &amp; Pulihkan Progres Lokal (JSON)
      </div>
      <p className="mt-1 text-xs leading-relaxed text-[#192741]/65">
        Cadangkan progres pelajaran, latihan, kartu, IM Japan, SSW dan JFT. XP, nilai berita, scan dan rapor LPK tidak termasuk.
      </p>
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer font-semibold">Isi cadangan dan status per modul ({modules.length})</summary>
        {!modules.length && <p className="mt-2">Belum ada progres untuk dicadangkan.</p>}
        <ul className="mt-2 divide-y divide-stone-100 text-xs">
          {modules.map(({key,pending,savedAt})=><li key={key} className="flex flex-wrap justify-between gap-2 py-2">
            <span className="capitalize">{moduleName(key)}</span>
            <span>{pending ? "Tertunda" : savedAt ? "Tersimpan di akun" : state==="temporary" ? "Sementara" : "Lokal"}
              {savedAt && " · Konfirmasi terakhir "+new Date(savedAt).toLocaleString("id-ID")}
            </span>
          </li>)}
        </ul>
      </details>

      <div className="mt-4 flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={handleExport}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white hover:bg-[#065249]"
        >
          <Download className="h-3.5 w-3.5" /> Unduh File Backup (.json)
        </button>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-4 py-2 text-xs font-bold text-[#192741] hover:border-[#08665B]"
        >
          <Upload className="h-3.5 w-3.5 text-[#08665B]" /> Pulihkan dari File
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          onChange={handleImportFile}
          className="hidden"
        />
      </div>

      <details className="mt-4 text-sm" onToggle={e=>{
        if(e.currentTarget.open) setLegacy(Object.keys(buildProgressBackup(learning,true).data));
      }}>
        <summary className="cursor-pointer font-semibold">Pindahkan progres lama dari perangkat ini</summary>
        <p className="my-2">Pilih hanya progres Anda sendiri. Data lama tidak memiliki identitas pemilik. Modul yang sudah terisi di akun ini dilewati.</p>
        {!legacy.length && <p>Tidak ada modul lama yang bisa dipindahkan.</p>}
        {legacy.map(k=><label key={k} className="block py-1">
          <input type="checkbox" checked={picked.includes(k)} onChange={()=>choose(p=>p.includes(k)?p.filter(v=>v!==k):[...p,k])}/>
          {" "+moduleName(k)}
        </label>)}
        {!!picked.length && <button type="button" className="mt-2 rounded-xl bg-[#08665B] px-3 py-2 text-white" onClick={()=>{
          if(!confirm("Saya pemilik progres yang dipilih dan ingin menyalinnya ke akun ini."))return;
          const payload=buildProgressBackup(learning,true);
          payload.data=Object.fromEntries(Object.entries(payload.data).filter(([key])=>picked.includes(key)));
          const result=restoreProgressBackup(learning,JSON.stringify(payload));
          choose([]);
          setLegacy(Object.keys(buildProgressBackup(learning,true).data));
          setStatus({type:result.ok?"ok":"err",text:result.ok?result.restoredKeys+" modul disalin. Muat ulang untuk melihat hasilnya.":"Impor gagal."});
        }}>Salin {picked.length} modul ke akun saya</button>}
      </details>
      {status && (
        <div
          className={`mt-3 flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold ${
            status.type === "ok"
              ? "bg-[#08665B]/10 text-[#08665B]"
              : "bg-[#E77960]/12 text-[#c9563c]"
          }`}
        >
          {status.type === "ok" && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />}
          <span>{status.text}</span>
        </div>
      )}
    </div>
  );
}
