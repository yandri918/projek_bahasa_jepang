"use client";

import React, { useCallback, useEffect, useState } from "react";
import { CheckCircle2, Clock, CreditCard, RefreshCw, ShieldCheck, Sparkles } from "lucide-react";
import { BILLING_PLANS } from "@/lib/billingPlans";
import { MidtransCheckoutButton } from "@/components/MidtransCheckoutButton";
import { useSubscription } from "@/components/SubscriptionProvider";

export interface SubscriptionSummary {
  plan: string;
  planLabel: string;
  status: string;
  isActive: boolean;
  isAdmin?: boolean;
  expiresAt: string | null;
  provider: string | null;
  orderId?: string | null;
}

interface TransactionItem {
  orderId: string;
  planId: string;
  planTier: string;
  grossAmount: number;
  status: string;
  paymentType: string | null;
  paidAt: string | null;
  createdAt: string;
}

function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

function formatDateId(iso: string | null): string {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

export function SubscriptionBillingCard({
  onSubscriptionLoaded,
}: {
  onSubscriptionLoaded?: (sub: SubscriptionSummary) => void;
}) {
  const { refresh: refreshGlobalSub } = useSubscription();
  const [subscription, setSubscription] = useState<SubscriptionSummary | null>(null);
  const [aiQuota, setAiQuota] = useState<{ used: number; limit: number } | null>(null);
  const [transactions, setTransactions] = useState<TransactionItem[]>([]);
  const [midtransConfigured, setMidtransConfigured] = useState(true);
  const [loading, setLoading] = useState(true);
  const [checkingOrderId, setCheckingOrderId] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<{
    type: "success" | "info" | "error";
    text: string;
  } | null>(null);

  const loadSubscription = useCallback(async () => {
    try {
      const res = await fetch("/api/payments/subscription", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as {
        subscription: SubscriptionSummary;
        aiQuota?: { used: number; limit: number };
        transactions: TransactionItem[];
        midtransConfigured: boolean;
      };
      setSubscription(data.subscription);
      if (data.aiQuota) setAiQuota(data.aiQuota);
      setTransactions(data.transactions || []);
      setMidtransConfigured(Boolean(data.midtransConfigured));
      onSubscriptionLoaded?.(data.subscription);
    } catch {
      // Ignore transient network errors
    } finally {
      setLoading(false);
    }
  }, [onSubscriptionLoaded]);

  useEffect(() => {
    void loadSubscription();
  }, [loadSubscription]);

  // Auto-verify if redirected back from Midtrans finish URL
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const finishOrderId = params.get("order_id");
    if (params.get("payment") === "finish" && finishOrderId) {
      void handleVerifyOrder(finishOrderId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleVerifyOrder(orderId: string) {
    setCheckingOrderId(orderId);
    try {
      const res = await fetch("/api/payments/midtrans/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        status?: string;
        error?: string;
      };
      if (res.ok && data.status === "paid") {
        setStatusMsg({
          type: "success",
          text: `Pembayaran ${orderId} terkonfirmasi lunas! Paket aktif otomatis.`,
        });
      } else if (res.ok) {
        setStatusMsg({
          type: "info",
          text: `Status transaksi ${orderId}: ${data.status || "pending"}.`,
        });
      } else {
        setStatusMsg({
          type: "error",
          text: data.error || "Gagal mengecek status pembayaran.",
        });
      }
      await loadSubscription();
      void refreshGlobalSub();
    } finally {
      setCheckingOrderId(null);
    }
  }

  return (
    <section className="rounded-3xl border border-[#E6DFD8] bg-white p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-base font-bold text-[#141413]">
            <CreditCard className="h-5 w-5 text-[#08665B]" /> Langganan &amp; Pembayaran Midtrans
          </h2>
          <p className="mt-0.5 text-xs text-[#192741]/65">
            Aktif otomatis via QRIS, Virtual Account (BCA/BRI/BNI/Mandiri), GoPay, ShopeePay &amp; OVO.
            {aiQuota && (
              <span className="ml-1.5 font-semibold text-[#08665B]">
                · Kuota AI hari ini: {aiQuota.used}/{aiQuota.limit}
              </span>
            )}
          </p>
        </div>

        {subscription && (
          <div
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold ${
              subscription.isActive
                ? "bg-[#08665B]/12 text-[#08665B]"
                : "bg-[#F5F0E8] text-[#A9583E]"
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            {subscription.planLabel}
            {subscription.isActive && subscription.expiresAt && (
              <span className="font-medium text-[#192741]/70">
                · s/d {formatDateId(subscription.expiresAt)}
              </span>
            )}
          </div>
        )}
      </div>

      {statusMsg && (
        <div
          className={`mt-4 rounded-2xl border px-4 py-3 text-xs font-semibold ${
            statusMsg.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : statusMsg.type === "error"
                ? "border-red-200 bg-red-50 text-red-700"
                : "border-amber-200 bg-amber-50 text-amber-800"
          }`}
        >
          {statusMsg.text}
        </div>
      )}

      {!midtransConfigured && !loading && (
        <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
          Kunci Midtrans belum terdeteksi di server. Pastikan <code>MIDTRANS_SERVER_KEY</code> dan{" "}
          <code>NEXT_PUBLIC_MIDTRANS_CLIENT_KEY</code> sudah terpasang di Railway.
        </div>
      )}

      {/* Plan Cards */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {BILLING_PLANS.map((plan) => {
          const isPopular = plan.id === "siap_kerja_monthly" || plan.id === "siap_kerja_4m";
          return (
            <div
              key={plan.id}
              className={`flex flex-col justify-between rounded-2xl border p-4 ${
                isPopular
                  ? "border-[#CC785C]/60 bg-[#FAF9F5]"
                  : "border-[#E6DFD8] bg-[#FAF9F5]/60"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#141413]">{plan.shortLabel}</span>
                  {isPopular && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#CC785C] px-2 py-0.5 text-[10px] font-bold text-white">
                      <Sparkles className="h-2.5 w-2.5" /> Populer
                    </span>
                  )}
                </div>
                <div className="mt-2 text-lg font-black text-[#08665B]">
                  {formatRupiah(plan.amountIdr)}
                </div>
                <p className="text-[11px] text-[#192741]/60">Masa aktif {plan.periodLabel}</p>
              </div>

              <div className="mt-4">
                <MidtransCheckoutButton
                  planId={plan.id}
                  label={subscription?.isActive ? "Perpanjang / Upgrade" : "Bayar Sekarang"}
                  onStatusMessage={setStatusMsg}
                  onPaymentVerified={() => {
                    void loadSubscription();
                    void refreshGlobalSub();
                  }}
                  className={
                    isPopular
                      ? "inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#CC785C] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#A9583E] disabled:opacity-60"
                      : "inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#08665B] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#065249] disabled:opacity-60"
                  }
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Transaction History */}
      {transactions.length > 0 && (
        <div className="mt-6 border-t border-[#E6DFD8] pt-4">
          <p className="text-xs font-bold text-[#192741]/65 uppercase">Riwayat Transaksi Terakhir</p>
          <div className="mt-2.5 space-y-2">
            {transactions.map((tx) => (
              <div
                key={tx.orderId}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] px-3.5 py-2.5 text-xs"
              >
                <div>
                  <p className="font-bold text-[#141413]">
                    {tx.orderId} · {formatRupiah(tx.grossAmount)}
                  </p>
                  <p className="text-[11px] text-[#192741]/60">
                    {formatDateId(tx.createdAt)}
                    {tx.paymentType ? ` · ${tx.paymentType.toUpperCase()}` : ""}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      tx.status === "paid"
                        ? "bg-emerald-100 text-emerald-800"
                        : tx.status === "pending"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-red-100 text-red-700"
                    }`}
                  >
                    {tx.status === "paid" ? (
                      <CheckCircle2 className="h-3 w-3" />
                    ) : (
                      <Clock className="h-3 w-3" />
                    )}
                    {tx.status.toUpperCase()}
                  </span>

                  {tx.status === "pending" && (
                    <button
                      type="button"
                      disabled={checkingOrderId === tx.orderId}
                      onClick={() => void handleVerifyOrder(tx.orderId)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#08665B]/30 bg-white px-2.5 py-1 text-[11px] font-bold text-[#08665B] hover:bg-[#08665B]/5 disabled:opacity-50"
                    >
                      <RefreshCw
                        className={`h-3 w-3 ${checkingOrderId === tx.orderId ? "animate-spin" : ""}`}
                      />
                      Cek Status
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
