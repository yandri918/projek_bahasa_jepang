"use client";

import React, { useState } from "react";
import { CreditCard, Loader2 } from "lucide-react";

declare global {
  interface Window {
    snap?: {
      pay: (
        token: string,
        callbacks?: {
          onSuccess?: (result: { order_id?: string }) => void;
          onPending?: (result: { order_id?: string }) => void;
          onError?: (result: { status_message?: string }) => void;
          onClose?: () => void;
        }
      ) => void;
    };
  }
}

async function ensureSnapScriptLoaded(scriptUrl: string, clientKey: string): Promise<void> {
  if (typeof window === "undefined") return;
  if (window.snap) return;

  const existing = document.querySelector<HTMLScriptElement>(
    'script[data-ai-sensei-midtrans="true"]'
  );
  if (existing) {
    if (existing.dataset.loaded === "true" && window.snap) return;
    await new Promise<void>((resolve, reject) => {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("Gagal memuat skrip Midtrans.")), {
        once: true,
      });
    });
    return;
  }

  await new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = scriptUrl;
    script.async = true;
    script.setAttribute("data-client-key", clientKey);
    script.setAttribute("data-ai-sensei-midtrans", "true");
    script.onload = () => {
      script.dataset.loaded = "true";
      resolve();
    };
    script.onerror = () => reject(new Error("Gagal memuat popup pembayaran Midtrans."));
    document.head.appendChild(script);
  });
}

interface MidtransCheckoutButtonProps {
  planId: string;
  label: string;
  className?: string;
  onStatusMessage?: (msg: { type: "success" | "info" | "error"; text: string }) => void;
  onPaymentVerified?: () => void;
}

export function MidtransCheckoutButton({
  planId,
  label,
  className,
  onStatusMessage,
  onPaymentVerified,
}: MidtransCheckoutButtonProps) {
  const [loading, setLoading] = useState(false);

  async function verifyOrder(orderId: string) {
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
        onStatusMessage?.({
          type: "success",
          text: `Pembayaran berhasil (${orderId})! Paket langgananmu sudah aktif otomatis.`,
        });
      } else {
        onStatusMessage?.({
          type: "info",
          text: `Pesanan ${orderId} tercatat (${data.status || "pending"}). Status akan aktif otomatis setelah pembayaran diterima.`,
        });
      }
      onPaymentVerified?.();
    } catch {
      onPaymentVerified?.();
    }
  }

  async function handleCheckout() {
    if (loading) return;
    setLoading(true);
    try {
      const res = await fetch("/api/payments/midtrans/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planId }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        orderId?: string;
        snapToken?: string;
        redirectUrl?: string;
        clientKey?: string;
        snapScriptUrl?: string;
        error?: string;
      };

      if (!res.ok || !data.snapToken || !data.orderId) {
        onStatusMessage?.({
          type: "error",
          text: data.error || "Gagal memulai pembayaran Midtrans.",
        });
        return;
      }

      const orderId = data.orderId;

      if (data.snapScriptUrl && data.clientKey) {
        try {
          await ensureSnapScriptLoaded(data.snapScriptUrl, data.clientKey);
        } catch {
          if (data.redirectUrl) {
            window.location.href = data.redirectUrl;
            return;
          }
          throw new Error("Gagal membuka halaman pembayaran Midtrans.");
        }
      }

      if (window.snap) {
        window.snap.pay(data.snapToken, {
          onSuccess: () => {
            void verifyOrder(orderId);
          },
          onPending: () => {
            onStatusMessage?.({
              type: "info",
              text: `Menunggu pembayaran untuk pesanan ${orderId}. Selesaikan QRIS/VA lalu klik "Cek Status" di halaman Akun.`,
            });
            onPaymentVerified?.();
          },
          onError: (err) => {
            onStatusMessage?.({
              type: "error",
              text: err?.status_message || "Pembayaran gagal diproses. Silakan coba lagi.",
            });
            onPaymentVerified?.();
          },
          onClose: () => {
            onPaymentVerified?.();
          },
        });
      } else if (data.redirectUrl) {
        window.location.href = data.redirectUrl;
      }
    } catch (err) {
      onStatusMessage?.({
        type: "error",
        text: err instanceof Error ? err.message : "Terjadi kesalahan saat memulai pembayaran.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={() => void handleCheckout()}
      disabled={loading}
      className={
        className ||
        "inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#08665B] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#065249] disabled:opacity-60"
      }
    >
      {loading ? (
        <>
          <Loader2 className="h-3.5 w-3.5 animate-spin" /> Membuka Midtrans...
        </>
      ) : (
        <>
          <CreditCard className="h-3.5 w-3.5" /> {label}
        </>
      )}
    </button>
  );
}
