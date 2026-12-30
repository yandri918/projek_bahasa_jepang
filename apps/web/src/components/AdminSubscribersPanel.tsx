"use client";

import React, { useCallback, useEffect, useState } from "react";
import { RefreshCw, Search, ShieldCheck, Users, Wallet } from "lucide-react";

interface CustomerRow {
  clerkUserId: string;
  name: string;
  email: string;
  createdAt: string;
  lastSignInAt: string | null;
  plan: "free" | "pro_jlpt" | "siap_kerja" | "lpk";
  status: string;
  provider: string | null;
  expiresAt: string | null;
  isActivePaid: boolean;
  aiUsedToday: number;
}

interface TransactionRow {
  orderId: string;
  clerkUserId: string;
  email: string;
  planId: string;
  planTier: string;
  grossAmount: number;
  status: string;
  paymentType: string | null;
  paidAt: string | null;
  createdAt: string;
}

const PLAN_LABELS: Record<CustomerRow["plan"], string> = {
  free: "Gratis",
  pro_jlpt: "Pro JLPT",
  siap_kerja: "Siap Kerja",
  lpk: "LPK / Sekolah",
};

function formatDateId(iso: string | null): string {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

export function AdminSubscribersPanel() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [summary, setSummary] = useState({ totalUsers: 0, activePaid: 0, totalRevenue: 0 });
  const [customers, setCustomers] = useState<CustomerRow[]>([]);
  const [transactions, setTransactions] = useState<TransactionRow[]>([]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "paid" | "free">("all");
  const [editing, setEditing] = useState<CustomerRow | null>(null);
  const [editPlan, setEditPlan] = useState<CustomerRow["plan"]>("pro_jlpt");
  const [editDays, setEditDays] = useState(30);
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/subscribers", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal memuat data pelanggan.");
      setSummary(data.summary);
      setCustomers(data.customers || []);
      setTransactions(data.transactions || []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Gagal memuat data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const handleSavePlan = async () => {
    if (!editing) return;
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clerkUserId: editing.clerkUserId,
          plan: editPlan,
          durationDays: editDays,
          status: editPlan === "free" ? "inactive" : "active",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal memperbarui paket.");
      setEditing(null);
      await loadData();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Gagal menyimpan.");
    } finally {
      setSaving(false);
    }
  };

  const filtered = customers.filter((c) => {
    if (filter === "paid" && !c.isActivePaid) return false;
    if (filter === "free" && c.isActivePaid) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      c.email.toLowerCase().includes(q) ||
      c.name.toLowerCase().includes(q) ||
      c.clerkUserId.toLowerCase().includes(q)
    );
  });

  return (
    <div className="mt-5 space-y-5">
      {/* Ringkasan */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#E6DFD8] bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-[#192741]/65">
            <Users className="h-4 w-4 text-[#08665B]" /> Total Akun Terdaftar
          </div>
          <div className="mt-1 text-2xl font-black text-[#141413]">{summary.totalUsers}</div>
        </div>
        <div className="rounded-2xl border border-[#E6DFD8] bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-[#192741]/65">
            <ShieldCheck className="h-4 w-4 text-[#08665B]" /> Pelanggan Berbayar Aktif
          </div>
          <div className="mt-1 text-2xl font-black text-[#08665B]">{summary.activePaid}</div>
        </div>
        <div className="rounded-2xl border border-[#E6DFD8] bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-[#192741]/65">
            <Wallet className="h-4 w-4 text-[#CC785C]" /> Total Transaksi Sukses
          </div>
          <div className="mt-1 text-2xl font-black text-[#141413]">
            Rp {summary.totalRevenue.toLocaleString("id-ID")}
          </div>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-900">
          {error}
        </div>
      )}

      {/* Filter & Pencarian */}
      <div className="rounded-2xl border border-[#E6DFD8] bg-white p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#192741]/45" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama atau email pelanggan..."
              className="w-full rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] py-2 pr-3 pl-9 text-xs outline-none focus:border-[#08665B]"
            />
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
            {(
              [
                { id: "all", label: "Semua" },
                { id: "paid", label: "Berbayar Aktif" },
                { id: "free", label: "Gratis" },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`rounded-xl px-3 py-1.5 transition ${
                  filter === f.id
                    ? "bg-[#08665B] text-white"
                    : "bg-[#FAF9F5] text-[#192741]/75 hover:bg-[#EFECE4]"
                }`}
              >
                {f.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => void loadData()}
              className="inline-flex items-center gap-1 rounded-xl border border-[#E6DFD8] px-3 py-1.5 text-[#192741] hover:bg-[#FAF9F5]"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} /> Muat Ulang
            </button>
          </div>
        </div>

        {/* Form Ubah Paket Manual */}
        {editing && (
          <div className="rounded-xl border border-[#08665B]/30 bg-[#FAF9F5] p-4 space-y-3">
            <div className="text-xs font-bold text-[#141413]">
              Atur Paket Manual: <span className="text-[#08665B]">{editing.email}</span>
            </div>
            <div className="flex flex-wrap items-end gap-3 text-xs">
              <div>
                <label className="block font-semibold text-[#192741]/75">Paket</label>
                <select
                  value={editPlan}
                  onChange={(e) => setEditPlan(e.target.value as CustomerRow["plan"])}
                  className="mt-1 rounded-xl border border-[#E6DFD8] bg-white px-3 py-2 font-semibold"
                >
                  <option value="free">Gratis (Nonaktifkan)</option>
                  <option value="pro_jlpt">Pro JLPT</option>
                  <option value="siap_kerja">Siap Kerja (SSW &amp; JFT)</option>
                  <option value="lpk">LPK / Sekolah</option>
                </select>
              </div>
              {editPlan !== "free" && (
                <div>
                  <label className="block font-semibold text-[#192741]/75">Durasi (Hari)</label>
                  <select
                    value={editDays}
                    onChange={(e) => setEditDays(Number(e.target.value))}
                    className="mt-1 rounded-xl border border-[#E6DFD8] bg-white px-3 py-2 font-semibold"
                  >
                    <option value={30}>30 Hari (1 Bulan)</option>
                    <option value={90}>90 Hari (3 Bulan)</option>
                    <option value={120}>120 Hari (4 Bulan)</option>
                    <option value={365}>365 Hari (1 Tahun)</option>
                  </select>
                </div>
              )}
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleSavePlan()}
                className="rounded-xl bg-[#08665B] px-4 py-2 font-bold text-white hover:bg-[#065249] disabled:opacity-60"
              >
                {saving ? "Menyimpan..." : "Simpan Paket"}
              </button>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-xl border border-[#E6DFD8] bg-white px-3 py-2 font-semibold"
              >
                Batal
              </button>
            </div>
          </div>
        )}

        {/* Tabel Pelanggan */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E6DFD8] text-[#192741]/60">
                <th className="py-2 pr-3 font-bold">Pelanggan</th>
                <th className="py-2 px-3 font-bold">Paket</th>
                <th className="py-2 px-3 font-bold">Berlaku s/d</th>
                <th className="py-2 px-3 font-bold">AI Hari Ini</th>
                <th className="py-2 px-3 font-bold">Daftar</th>
                <th className="py-2 pl-3 text-right font-bold">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0ECE4]">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-[#192741]/60">
                    Memuat data pelanggan...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-[#192741]/60">
                    Tidak ada pelanggan yang cocok.
                  </td>
                </tr>
              ) : (
                filtered.map((c) => (
                  <tr key={c.clerkUserId} className="hover:bg-[#FAF9F5]">
                    <td className="py-2.5 pr-3">
                      <div className="font-bold text-[#141413]">{c.name}</div>
                      <div className="text-[11px] text-[#192741]/60">{c.email}</div>
                    </td>
                    <td className="py-2.5 px-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          c.isActivePaid
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-stone-100 text-stone-700"
                        }`}
                      >
                        {PLAN_LABELS[c.plan]}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-[#192741]/75">
                      {c.isActivePaid ? formatDateId(c.expiresAt) : "—"}
                    </td>
                    <td className="py-2.5 px-3 text-[#192741]/75">{c.aiUsedToday}×</td>
                    <td className="py-2.5 px-3 text-[#192741]/75">{formatDateId(c.createdAt)}</td>
                    <td className="py-2.5 pl-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setEditing(c);
                          setEditPlan(c.plan === "free" ? "pro_jlpt" : c.plan);
                          setEditDays(30);
                        }}
                        className="rounded-lg border border-[#E6DFD8] bg-white px-2.5 py-1 font-semibold text-[#192741] hover:border-[#08665B]"
                      >
                        Atur Paket
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Riwayat Transaksi Midtrans */}
      <div className="rounded-2xl border border-[#E6DFD8] bg-white p-4 space-y-3">
        <h3 className="text-sm font-bold text-[#141413]">
          Riwayat Transaksi Midtrans Terbaru ({transactions.length})
        </h3>
        {transactions.length === 0 ? (
          <p className="text-xs text-[#192741]/60">Belum ada transaksi pembayaran tercatat.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#E6DFD8] text-[#192741]/60">
                  <th className="py-2 pr-3 font-bold">Order ID</th>
                  <th className="py-2 px-3 font-bold">Email</th>
                  <th className="py-2 px-3 font-bold">Paket</th>
                  <th className="py-2 px-3 font-bold">Nominal</th>
                  <th className="py-2 px-3 font-bold">Metode</th>
                  <th className="py-2 pl-3 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0ECE4]">
                {transactions.map((t) => (
                  <tr key={t.orderId}>
                    <td className="py-2 pr-3 font-mono text-[11px]">{t.orderId}</td>
                    <td className="py-2 px-3">{t.email}</td>
                    <td className="py-2 px-3">{t.planId}</td>
                    <td className="py-2 px-3 font-semibold">
                      Rp {t.grossAmount.toLocaleString("id-ID")}
                    </td>
                    <td className="py-2 px-3">{t.paymentType || "—"}</td>
                    <td className="py-2 pl-3">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          t.status === "settlement" || t.status === "capture" || t.status === "paid"
                            ? "bg-emerald-100 text-emerald-800"
                            : t.status === "pending"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-red-100 text-red-800"
                        }`}
                      >
                        {t.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
