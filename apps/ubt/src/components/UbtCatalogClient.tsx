"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  History,
  KeyRound,
  Lock,
  LogOut,
  Play,
  Search,
  ShieldCheck,
} from "lucide-react";
import type { UbtPackage, UbtTrack } from "@/lib/types";

export interface CatalogStudentSession {
  classId: string;
  classCode: string;
  className: string;
  senseiName: string;
  studentId: string;
  studentName: string;
  allowedTracks: UbtTrack[];
  unlockedPackages: string[] | null;
  expiresAt: string | null;
}

type FilterMode = "all" | "trial" | "pemula" | "lanjutan" | "jft";

function isPkgUnlocked(pkg: UbtPackage, student: CatalogStudentSession | null): boolean {
  if (pkg.isTrial) return true;
  if (!student) return false;
  if (student.expiresAt && new Date(student.expiresAt).getTime() <= Date.now()) return false;
  if (!student.allowedTracks.includes(pkg.track)) return false;
  if (student.unlockedPackages && !student.unlockedPackages.includes(pkg.id)) return false;
  return true;
}

export function UbtCatalogClient({
  packages,
  initialStudent = null,
}: {
  packages: UbtPackage[];
  initialStudent?: CatalogStudentSession | null;
}) {
  const router = useRouter();
  const classCodeInputRef = useRef<HTMLInputElement | null>(null);
  const [student, setStudent] = useState<CatalogStudentSession | null>(initialStudent);
  const [filter, setFilter] = useState<FilterMode>("all");
  const [query, setQuery] = useState("");
  const [classCode, setClassCode] = useState("");
  const [fullName, setFullName] = useState("");
  const [joinLoading, setJoinLoading] = useState(false);
  const [joinError, setJoinError] = useState("");

  const fullCount = packages.filter((p) => !p.isTrial).length;
  const pemulaCount = packages.filter((p) => p.track === "pemula" && !p.isTrial).length;
  const lanjutanCount = packages.filter((p) => p.track === "lanjutan" && !p.isTrial).length;
  const jftCount = packages.filter((p) => p.track === "jft" && !p.isTrial).length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return packages.filter((p) => {
      if (filter === "trial" && !p.isTrial) return false;
      if (filter === "pemula" && (p.track !== "pemula" || p.isTrial)) return false;
      if (filter === "lanjutan" && (p.track !== "lanjutan" || p.isTrial)) return false;
      if (filter === "jft" && (p.track !== "jft" || p.isTrial)) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q)
      );
    });
  }, [packages, filter, query]);

  const handleJoinClass = async (e: React.FormEvent) => {
    e.preventDefault();
    setJoinError("");
    setJoinLoading(true);
    try {
      const res = await fetch("/api/class/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ classCode, fullName }),
      });
      const data = (await res.json()) as { student?: CatalogStudentSession; error?: string };
      if (!res.ok || !data.student) {
        setJoinError(data.error || "Gagal masuk kelas.");
        return;
      }
      setStudent(data.student);
      router.refresh();
    } catch {
      setJoinError("Gagal terhubung ke server.");
    } finally {
      setJoinLoading(false);
    }
  };

  const handleLeaveClass = async () => {
    await fetch("/api/class/leave", { method: "POST" });
    setStudent(null);
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Header */}
      <header className="border-b border-slate-200 bg-slate-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:py-10 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/20 px-3 py-1 text-xs font-bold text-teal-300">
                <ShieldCheck className="h-3.5 w-3.5" /> Mode UBT Standar Prometric · Pemula &amp; JFT-Basic
              </span>
              <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
                UBT Sensei — Portal Simulasi Ujian &amp; Penilaian Otomatis
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
                Platform ujian khusus latihan soal mode UBT (Ubiquitous-Based Test): layar penuh fokus ujian,
                timer hitung mundur, *auto-save* anti putus, dan skor CEFR otomatis.
              </p>
            </div>

            <div className="w-full max-w-md space-y-2">
              {student ? (
                <div className="rounded-xl border border-teal-500/40 bg-slate-800/90 p-3.5 text-xs space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-bold text-teal-300">
                      <CheckCircle2 className="h-4 w-4" /> Terhubung ke Kelas Sensei
                    </span>
                    <div className="flex items-center gap-1.5">
                      <Link
                        href="/riwayat"
                        className="inline-flex items-center gap-1 rounded-lg bg-teal-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-teal-500"
                      >
                        <History className="h-3 w-3" /> Riwayat Nilai Saya
                      </Link>
                      <button
                        type="button"
                        onClick={handleLeaveClass}
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-700 px-2.5 py-1 text-[11px] font-bold text-slate-200 hover:bg-slate-600"
                      >
                        <LogOut className="h-3 w-3" /> Keluar
                      </button>
                    </div>
                  </div>
                  <div className="text-sm font-extrabold text-white">{student.studentName}</div>
                  <div className="text-slate-300">
                    {student.className} · Sensei {student.senseiName} (
                    <span className="font-mono text-teal-300">{student.classCode}</span>)
                  </div>
                </div>
              ) : (
                <form onSubmit={handleJoinClass} className="space-y-2 rounded-xl bg-slate-800 p-3">
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-300">
                    <span>Masuk Kelas Sensei (Buka 60 Paket)</span>
                    <Link href="/sensei" className="inline-flex items-center gap-1 text-teal-300 hover:underline">
                      <GraduationCap className="h-3.5 w-3.5" /> Portal Sensei →
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <div className="relative">
                      <KeyRound className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
                      <input
                        ref={classCodeInputRef}
                        type="text"
                        required
                        value={classCode}
                        onChange={(e) => setClassCode(e.target.value.toUpperCase())}
                        placeholder="Kode Kelas (BUDI-JFT-01)"
                        className="w-full rounded-lg bg-slate-900 py-1.5 pl-8 pr-2.5 text-xs font-bold uppercase text-white placeholder:text-slate-400 focus:outline-none"
                      />
                    </div>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Nama Lengkap Siswa"
                      className="w-full rounded-lg bg-slate-900 px-3 py-1.5 text-xs text-white placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>
                  {joinError && <p className="text-[11px] font-semibold text-rose-300">{joinError}</p>}
                  <button
                    type="submit"
                    disabled={joinLoading}
                    className="w-full rounded-lg bg-teal-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-teal-500 disabled:opacity-50"
                  >
                    {joinLoading ? "Memverifikasi..." : "Masuk Kelas & Buka Paket"}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Stats Strip */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            <div className="rounded-xl bg-slate-800/80 p-3.5">
              <div className="text-xs text-slate-400">Paket Penuh (50 Soal)</div>
              <div className="mt-1 text-xl font-black text-white">{fullCount} Paket</div>
            </div>
            <div className="rounded-xl bg-slate-800/80 p-3.5">
              <div className="text-xs text-slate-400">Jalur Pemula (N5)</div>
              <div className="mt-1 text-xl font-black text-teal-300">{pemulaCount} Paket</div>
            </div>
            <div className="rounded-xl bg-slate-800/80 p-3.5">
              <div className="text-xs text-slate-400">Jalur Lanjutan (N4)</div>
              <div className="mt-1 text-xl font-black text-teal-300">{lanjutanCount} Paket</div>
            </div>
            <div className="rounded-xl bg-slate-800/80 p-3.5">
              <div className="text-xs text-slate-400">Jalur JFT-Basic</div>
              <div className="mt-1 text-xl font-black text-teal-300">{jftCount} Paket</div>
            </div>
            <div className="rounded-xl bg-slate-800/80 p-3.5">
              <div className="text-xs text-slate-400">Skoring &amp; Pembahasan</div>
              <div className="mt-1 text-xl font-black text-white">0–250 CEFR</div>
            </div>
          </div>
        </div>
      </header>

      {/* Catalog Controls & Grid */}
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {[
              { id: "all" as const, label: `Semua (${packages.length})` },
              { id: "trial" as const, label: `Free Trial (${packages.filter((p) => p.isTrial).length})` },
              { id: "pemula" as const, label: `Pemula (${pemulaCount})` },
              { id: "lanjutan" as const, label: `Lanjutan (${lanjutanCount})` },
              { id: "jft" as const, label: `JFT-Basic (${jftCount})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  filter === tab.id
                    ? "bg-slate-900 text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-teal-600"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari paket (misal #1, trial, pemula)..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 focus:border-teal-600 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((pkg) => {
            const unlocked = isPkgUnlocked(pkg, student);
            return (
              <div
                key={pkg.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-teal-600/50"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          pkg.isTrial
                            ? "bg-emerald-100 text-emerald-800"
                            : pkg.track === "pemula"
                              ? "bg-sky-100 text-sky-800"
                              : "bg-teal-100 text-teal-800"
                        }`}
                      >
                        {pkg.isTrial
                          ? "FREE TRIAL"
                          : pkg.track === "pemula"
                            ? "PEMULA"
                            : pkg.track === "lanjutan"
                              ? "LANJUTAN"
                              : "JFT-BASIC"}
                      </span>
                      {!unlocked && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                          <Lock className="h-3 w-3" /> Terkunci
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-[11px] text-slate-400">{pkg.id}</span>
                  </div>
                  <h2 className="text-base font-extrabold text-slate-900">{pkg.title}</h2>
                  <p className="text-xs text-slate-600">{pkg.subtitle}</p>
                </div>

                <div className="mt-4 space-y-3 border-t border-slate-100 pt-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="h-3.5 w-3.5" /> {pkg.questions.length} Soal
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {pkg.durationMinutes} Menit
                    </span>
                    <span className="inline-flex items-center gap-1 text-teal-700">
                      <Award className="h-3.5 w-3.5" /> Auto-Nilai
                    </span>
                  </div>
                  {unlocked ? (
                    <Link
                      href={`/ujian/${pkg.id}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-teal-700"
                    >
                      <Play className="h-3.5 w-3.5" /> Mulai Ujian UBT
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                        classCodeInputRef.current?.focus();
                      }}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-extrabold text-amber-900 transition hover:bg-amber-100"
                    >
                      <Lock className="h-3.5 w-3.5" /> Buka dengan Kode Kelas
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
