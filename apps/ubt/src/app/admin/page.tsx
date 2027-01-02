"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, KeyRound, PlusCircle, ShieldCheck } from "lucide-react";
import type { UbtTrack } from "@/lib/types";

interface AdminClassRow {
  id: string;
  name: string;
  sensei_name: string;
  class_code: string;
  max_students: number;
  allowed_tracks: UbtTrack[];
  is_active: boolean;
  expires_at: string | null;
  student_count: number;
  attempt_count: number;
}

export default function AdminClassesPage() {
  const [adminKey, setAdminKey] = useState("");
  const [classes, setClasses] = useState<AdminClassRow[] | null>(null);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [senseiName, setSenseiName] = useState("");
  const [classCode, setClassCode] = useState("");
  const [pin, setPin] = useState("");
  const [maxStudents, setMaxStudents] = useState(30);
  const [daysValid, setDaysValid] = useState(90);
  const [tracks, setTracks] = useState<UbtTrack[]>(["pemula", "lanjutan", "jft"]);
  const [creating, setCreating] = useState(false);

  const loadClasses = async (keyOverride?: string) => {
    setError("");
    const res = await fetch("/api/admin/classes", {
      headers: { "x-admin-key": keyOverride ?? adminKey },
    });
    const data = (await res.json()) as { classes?: AdminClassRow[]; error?: string };
    if (!res.ok) {
      setError(data.error || "Gagal memuat kelas.");
      setClasses(null);
      return;
    }
    setClasses(data.classes ?? []);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setCreating(true);
    try {
      const res = await fetch("/api/admin/classes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": adminKey,
        },
        body: JSON.stringify({
          name,
          senseiName,
          classCode,
          pin,
          maxStudents,
          daysValid,
          allowedTracks: tracks,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Gagal membuat kelas.");
        return;
      }
      setName("");
      setSenseiName("");
      setClassCode("");
      setPin("");
      await loadClasses();
    } finally {
      setCreating(false);
    }
  };

  const handleToggleActive = async (cls: AdminClassRow) => {
    await fetch("/api/admin/classes", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-key": adminKey,
      },
      body: JSON.stringify({ classId: cls.id, isActive: !cls.is_active }),
    });
    await loadClasses();
  };

  const toggleTrack = (t: UbtTrack) => {
    setTracks((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-slate-900">Admin Kelas Sensei UBT</h1>
            <p className="text-xs text-slate-500">Buat kode kelas, kuota siswa, dan PIN portal sensei.</p>
          </div>
          <Link href="/" className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-teal-700">
            <ArrowLeft className="h-3.5 w-3.5" /> Katalog UBT
          </Link>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void loadClasses();
          }}
          className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-4"
        >
          <div className="relative flex-1 min-w-[220px]">
            <KeyRound className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="password"
              required
              value={adminKey}
              onChange={(e) => setAdminKey(e.target.value)}
              placeholder="Masukkan UBT_ADMIN_KEY (dari Railway Variables)"
              className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-xs focus:border-teal-600 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700"
          >
            Buka Panel Admin
          </button>
        </form>

        {error && <p className="rounded-xl bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700">{error}</p>}

        {classes !== null && (
          <>
            <form onSubmit={handleCreate} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
              <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                <PlusCircle className="h-4 w-4 text-teal-700" /> Buat Kelas Sensei Baru
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama Kelas (JFT Batch 12)"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  required
                  value={senseiName}
                  onChange={(e) => setSenseiName(e.target.value)}
                  placeholder="Nama Sensei (Budi Sensei)"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  required
                  value={classCode}
                  onChange={(e) => setClassCode(e.target.value.toUpperCase())}
                  placeholder="Kode Kelas (BUDI-JFT-12)"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold uppercase"
                />
                <input
                  type="text"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="PIN Sensei (min 4 digit)"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
                <input
                  type="number"
                  min={1}
                  max={500}
                  value={maxStudents}
                  onChange={(e) => setMaxStudents(Number(e.target.value))}
                  placeholder="Kuota Siswa"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
                <input
                  type="number"
                  min={1}
                  max={730}
                  value={daysValid}
                  onChange={(e) => setDaysValid(Number(e.target.value))}
                  placeholder="Masa Aktif (hari)"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-bold text-slate-600">Jalur:</span>
                  {(["pemula", "lanjutan", "jft"] as UbtTrack[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => toggleTrack(t)}
                      className={`rounded-lg px-2.5 py-1 font-bold uppercase ${
                        tracks.includes(t)
                          ? "bg-teal-600 text-white"
                          : "border border-slate-200 text-slate-500"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <button
                  type="submit"
                  disabled={creating}
                  className="rounded-xl bg-teal-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-teal-500 disabled:opacity-50"
                >
                  {creating ? "Menyimpan..." : "Simpan Kelas Baru"}
                </button>
              </div>
            </form>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                <ShieldCheck className="h-4 w-4 text-teal-700" /> Daftar Kelas Aktif ({classes.length})
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 text-slate-500">
                    <tr>
                      <th className="py-2 pr-3">Kode</th>
                      <th className="py-2 pr-3">Kelas &amp; Sensei</th>
                      <th className="py-2 pr-3">Siswa</th>
                      <th className="py-2 pr-3">Ujian</th>
                      <th className="py-2 pr-3">Berlaku s/d</th>
                      <th className="py-2">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {classes.map((c) => (
                      <tr key={c.id}>
                        <td className="py-2.5 pr-3 font-mono font-bold text-teal-700">{c.class_code}</td>
                        <td className="py-2.5 pr-3">
                          <div className="font-bold text-slate-900">{c.name}</div>
                          <div className="text-[11px] text-slate-500">{c.sensei_name}</div>
                        </td>
                        <td className="py-2.5 pr-3">
                          {c.student_count} / {c.max_students}
                        </td>
                        <td className="py-2.5 pr-3">{c.attempt_count}</td>
                        <td className="py-2.5 pr-3">
                          {c.expires_at ? new Date(c.expires_at).toLocaleDateString("id-ID") : "-"}
                        </td>
                        <td className="py-2.5">
                          <button
                            type="button"
                            onClick={() => void handleToggleActive(c)}
                            className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                              c.is_active
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-rose-100 text-rose-700"
                            }`}
                          >
                            {c.is_active ? "Aktif (Klik Nonaktifkan)" : "Nonaktif"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
