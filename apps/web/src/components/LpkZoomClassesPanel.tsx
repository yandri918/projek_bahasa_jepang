"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ExternalLink,
  Lock,
  PlusCircle,
  Trash2,
  UserPlus,
  Users,
  Video,
} from "lucide-react";

interface LiveClassItem {
  id: number;
  title: string;
  tutorName: string;
  cohortCode: string;
  scheduledAt: string;
  durationMinutes: number;
  zoomUrl: string;
  zoomPasscode: string;
  description: string;
  joined?: boolean;
  attendanceCount?: number;
}

interface LiveMemberItem {
  id: number;
  cohortCode: string;
  studentEmail: string;
  studentName: string;
}

export function LpkZoomClassesPanel() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [isManager, setIsManager] = useState(false);
  const [affiliatedCohorts, setAffiliatedCohorts] = useState<string[]>([]);
  const [classes, setClasses] = useState<LiveClassItem[]>([]);
  const [members, setMembers] = useState<LiveMemberItem[]>([]);

  // Form buat jadwal kelas Zoom (Owner/Tutor)
  const [title, setTitle] = useState("");
  const [tutorName, setTutorName] = useState("");
  const [cohortCode, setCohortCode] = useState("BINAAN-1");
  const [scheduledAt, setScheduledAt] = useState("");
  const [durationMinutes, setDurationMinutes] = useState(60);
  const [zoomUrl, setZoomUrl] = useState("");
  const [zoomPasscode, setZoomPasscode] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Form tambah siswa binaan
  const [memberEmail, setMemberEmail] = useState("");
  const [memberName, setMemberName] = useState("");
  const [memberCohort, setMemberCohort] = useState("BINAAN-1");

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/lpk/live-classes", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal memuat kelas online.");
      setIsManager(Boolean(data.isManager));
      setAffiliatedCohorts(data.affiliatedCohorts || []);
      setClasses(data.classes || []);
      setMembers(data.members || []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Gagal memuat data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const handleJoinClass = async (item: LiveClassItem) => {
    setError(null);
    try {
      const res = await fetch("/api/lpk/live-classes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "join", classId: item.id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal membuka kelas.");
      window.open(data.zoomUrl || item.zoomUrl, "_blank", "noopener,noreferrer");
      await loadData();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Gagal bergabung ke Zoom.");
    }
  };

  const handleCreateClass = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setInfoMsg(null);
    try {
      const res = await fetch("/api/lpk/live-classes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create_class",
          title,
          tutorName,
          cohortCode,
          scheduledAt: new Date(scheduledAt).toISOString(),
          durationMinutes,
          zoomUrl,
          zoomPasscode,
          description,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal membuat jadwal.");
      setTitle("");
      setZoomUrl("");
      setZoomPasscode("");
      setDescription("");
      setInfoMsg("Jadwal kelas Zoom berhasil ditambahkan.");
      await loadData();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Gagal menyimpan jadwal.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setInfoMsg(null);
    try {
      const res = await fetch("/api/lpk/live-classes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "add_member",
          studentEmail: memberEmail,
          studentName: memberName,
          cohortCode: memberCohort,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal mendaftarkan siswa binaan.");
      setMemberEmail("");
      setMemberName("");
      setInfoMsg("Siswa binaan berhasil didaftarkan.");
      await loadData();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Gagal menambahkan siswa.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteClass = async (classId: number) => {
    await fetch("/api/lpk/live-classes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "delete_class", classId }),
    });
    await loadData();
  };

  const handleRemoveMember = async (memberId: number) => {
    await fetch("/api/lpk/live-classes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "remove_member", memberId }),
    });
    await loadData();
  };

  return (
    <div className="space-y-6">
      {/* Pilihan Metode Belajar */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#E6DFD8] bg-white p-5">
          <div className="flex items-center gap-2 text-xs font-bold text-[#08665B]">
            <BookOpen className="h-4 w-4" /> Metode 1 · Belajar Mandiri
          </div>
          <h3 className="mt-1.5 text-base font-extrabold text-[#141413]">
            Modul Terstruktur &amp; AI Sensei
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#192741]/70">
            Belajar fleksibel kapan saja lewat materi Minna I–II, bank soal JFT-Basic &amp; SSW,
            latihan kanvas kanji, dan tanya AI Sensei.
          </p>
        </div>

        <div className="rounded-2xl border border-[#08665B]/35 bg-[#FAF9F5] p-5">
          <div className="flex items-center gap-2 text-xs font-bold text-[#A9583E]">
            <Video className="h-4 w-4" /> Metode 2 · Kelas Interaktif (Zoom)
          </div>
          <h3 className="mt-1.5 text-base font-extrabold text-[#141413]">
            Live Tutoring Khusus Siswa Binaan
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#192741]/70">
            Pendampingan tatap muka online bersama tutor melalui Zoom Meeting khusus untuk siswa
            binaan yang terafiliasi.
          </p>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-900">
          {error}
        </div>
      )}
      {infoMsg && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-900">
          {infoMsg}
        </div>
      )}

      {/* Jadwal Kelas Zoom */}
      <div className="rounded-2xl border border-[#E6DFD8] bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="flex items-center gap-2 text-sm font-bold text-[#141413]">
              <CalendarClock className="h-4 w-4 text-[#08665B]" /> Jadwal Kelas Zoom Siswa Binaan
            </h3>
            {affiliatedCohorts.length > 0 && (
              <p className="mt-0.5 text-xs text-[#08665B] font-semibold">
                Kelompok Binaan Terafiliasi: {affiliatedCohorts.join(", ")}
              </p>
            )}
          </div>
        </div>

        {loading ? (
          <p className="text-xs text-[#192741]/60">Memuat jadwal kelas online...</p>
        ) : !isManager && affiliatedCohorts.length === 0 ? (
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-950 space-y-1.5">
            <div className="flex items-center gap-1.5 font-bold">
              <Lock className="h-4 w-4 text-amber-700" /> Khusus Siswa Binaan Terafiliasi
            </div>
            <p className="leading-relaxed">
              Email akun Anda belum terdaftar dalam kelompok binaan kelas Zoom. Jika Anda adalah
              siswa binaan LPK/mitra kami, hubungi Sensei atau admin agar email Anda didaftarkan ke
              kelompok kelas.
            </p>
          </div>
        ) : classes.length === 0 ? (
          <p className="text-xs text-[#192741]/60">Belum ada jadwal kelas Zoom aktif saat ini.</p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {classes.map((c) => (
              <div
                key={c.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-4 space-y-3"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-full bg-[#08665B]/12 px-2.5 py-0.5 text-[10.5px] font-bold text-[#08665B]">
                      {c.cohortCode}
                    </span>
                    {isManager && (
                      <button
                        type="button"
                        onClick={() => void handleDeleteClass(c.id)}
                        className="text-red-600 hover:text-red-800"
                        title="Hapus jadwal"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  <h4 className="mt-2 text-sm font-extrabold text-[#141413]">{c.title}</h4>
                  <p className="mt-0.5 text-xs font-semibold text-[#A9583E]">
                    Tutor: {c.tutorName}
                  </p>
                  <p className="mt-1 text-xs text-[#192741]/75">
                    {new Date(c.scheduledAt).toLocaleString("id-ID", {
                      weekday: "short",
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}{" "}
                    · {c.durationMinutes} menit
                  </p>
                  {c.description && (
                    <p className="mt-1.5 text-xs text-[#192741]/65">{c.description}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E6DFD8] pt-3">
                  <div className="text-[11px] text-[#192741]/70">
                    {c.zoomPasscode ? (
                      <span>
                        Passcode: <strong className="font-mono">{c.zoomPasscode}</strong>
                      </span>
                    ) : (
                      <span>Tanpa passcode</span>
                    )}
                    {isManager && (
                      <span className="ml-2 text-[#08665B] font-semibold">
                        · {c.attendanceCount ?? 0} hadir
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleJoinClass(c)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#065249]"
                  >
                    {c.joined && <CheckCircle2 className="h-3.5 w-3.5" />}
                    Gabung Zoom <ExternalLink className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Panel Kelola Owner / Tutor (hanya muncul untuk Admin/Owner/OrgAdmin) */}
      {isManager && (
        <div className="grid gap-5 lg:grid-cols-2">
          <form
            onSubmit={handleCreateClass}
            className="rounded-2xl border border-[#E6DFD8] bg-white p-5 space-y-3 text-xs"
          >
            <h3 className="flex items-center gap-2 text-sm font-bold text-[#141413]">
              <PlusCircle className="h-4 w-4 text-[#08665B]" /> Buat Jadwal Kelas Zoom
            </h3>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Judul Kelas (mis. JFT-Basic Batch 1)"
                className="rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 outline-none focus:border-[#08665B] sm:col-span-2"
              />
              <input
                required
                value={tutorName}
                onChange={(e) => setTutorName(e.target.value)}
                placeholder="Nama Tutor / Sensei"
                className="rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 outline-none focus:border-[#08665B]"
              />
              <input
                required
                value={cohortCode}
                onChange={(e) => setCohortCode(e.target.value)}
                placeholder="Kode Binaan (mis. BINAAN-1)"
                className="rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 uppercase outline-none focus:border-[#08665B]"
              />
              <input
                required
                type="datetime-local"
                value={scheduledAt}
                onChange={(e) => setScheduledAt(e.target.value)}
                className="rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 outline-none focus:border-[#08665B]"
              />
              <input
                type="number"
                min={15}
                max={360}
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Number(e.target.value))}
                placeholder="Durasi (menit)"
                className="rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 outline-none focus:border-[#08665B]"
              />
              <input
                required
                type="url"
                value={zoomUrl}
                onChange={(e) => setZoomUrl(e.target.value)}
                placeholder="Link Zoom (https://zoom.us/j/...)"
                className="rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 outline-none focus:border-[#08665B] sm:col-span-2"
              />
              <input
                value={zoomPasscode}
                onChange={(e) => setZoomPasscode(e.target.value)}
                placeholder="Passcode Zoom (opsional)"
                className="rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 outline-none focus:border-[#08665B]"
              />
              <input
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Topik singkat (opsional)"
                className="rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 outline-none focus:border-[#08665B]"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-xl bg-[#08665B] px-4 py-2 font-bold text-white hover:bg-[#065249] disabled:opacity-60"
            >
              Simpan Jadwal Zoom
            </button>
          </form>

          <div className="rounded-2xl border border-[#E6DFD8] bg-white p-5 space-y-3 text-xs">
            <h3 className="flex items-center gap-2 text-sm font-bold text-[#141413]">
              <UserPlus className="h-4 w-4 text-[#08665B]" /> Daftarkan Siswa Binaan Terafiliasi
            </h3>
            <form onSubmit={handleAddMember} className="grid gap-2.5 sm:grid-cols-3">
              <input
                required
                type="email"
                value={memberEmail}
                onChange={(e) => setMemberEmail(e.target.value)}
                placeholder="Email siswa..."
                className="rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 outline-none focus:border-[#08665B] sm:col-span-2"
              />
              <input
                required
                value={memberCohort}
                onChange={(e) => setMemberCohort(e.target.value)}
                placeholder="Kode Binaan"
                className="rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 uppercase outline-none focus:border-[#08665B]"
              />
              <input
                value={memberName}
                onChange={(e) => setMemberName(e.target.value)}
                placeholder="Nama siswa (opsional)"
                className="rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3 py-2 outline-none focus:border-[#08665B] sm:col-span-2"
              />
              <button
                type="submit"
                disabled={submitting}
                className="rounded-xl bg-[#192741] px-4 py-2 font-bold text-white hover:bg-[#08665B] disabled:opacity-60"
              >
                + Tambah
              </button>
            </form>

            <div className="border-t border-[#E6DFD8] pt-3">
              <div className="mb-2 flex items-center gap-1.5 font-bold text-[#192741]/70">
                <Users className="h-3.5 w-3.5" /> Siswa Terdaftar ({members.length})
              </div>
              {members.length === 0 ? (
                <p className="text-[#192741]/60">Belum ada siswa binaan terdaftar.</p>
              ) : (
                <div className="max-h-48 space-y-1.5 overflow-y-auto pr-1">
                  {members.map((m) => (
                    <div
                      key={m.id}
                      className="flex items-center justify-between rounded-xl bg-[#FAF9F5] px-3 py-2"
                    >
                      <div className="min-w-0">
                        <span className="font-bold text-[#141413]">
                          {m.studentName || m.studentEmail}
                        </span>
                        <span className="ml-1.5 text-[11px] text-[#192741]/60">
                          ({m.studentEmail}) · {m.cohortCode}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleRemoveMember(m.id)}
                        className="text-red-600 hover:text-red-800"
                        title="Hapus siswa"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
