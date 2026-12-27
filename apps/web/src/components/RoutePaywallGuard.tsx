"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CheckCircle2, Crown, Loader2, Lock, ShieldCheck } from "lucide-react";
import { getRoutePaywallRule, isPaywallEnabled } from "@/lib/entitlements";
import { getPlanTierLabel } from "@/lib/billingPlans";
import { useSubscription } from "@/components/SubscriptionProvider";
import { MidtransCheckoutButton } from "@/components/MidtransCheckoutButton";

export function RoutePaywallGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { entitlement, planLabel, loading, refresh, hasAccess } = useSubscription();
  const [statusMsg, setStatusMsg] = useState<{
    type: "success" | "info" | "error";
    text: string;
  } | null>(null);

  if (!isPaywallEnabled()) {
    return <>{children}</>;
  }

  const rule = getRoutePaywallRule(pathname);

  // Free routes render immediately with zero delay.
  if (!rule) {
    return <>{children}</>;
  }

  // While checking active subscription on a gated route, show a clean minimal loader.
  if (loading) {
    return (
      <div className="mx-auto flex min-h-[50vh] max-w-2xl items-center justify-center">
        <div className="inline-flex items-center gap-2.5 rounded-2xl border border-[#E6DFD8] bg-white px-5 py-3.5 text-xs font-semibold text-[#192741]/75 shadow-xs">
          <Loader2 className="h-4 w-4 animate-spin text-[#08665B]" />
          Memeriksa akses paket langganan...
        </div>
      </div>
    );
  }

  if (hasAccess(rule.requiredTier)) {
    return <>{children}</>;
  }

  return (
    <div className="mx-auto max-w-2xl py-4 sm:py-8">
      <div className="rounded-3xl border border-[#CC785C]/35 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CC785C]/15 px-3 py-1 text-xs font-bold text-[#A9583E]">
            <Lock className="h-3.5 w-3.5" /> Fitur Khusus {getPlanTierLabel(rule.requiredTier)}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF9F5] px-3 py-1 text-[11px] font-semibold text-[#192741]/70">
            <ShieldCheck className="h-3.5 w-3.5 text-[#08665B]" /> Paketmu saat ini: {planLabel}
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-[#141413]">
          {rule.title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#192741]/75">{rule.subtitle}</p>

        <ul className="mt-5 space-y-2.5 rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-4 text-xs text-[#192741]/85 sm:text-sm">
          {rule.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#08665B]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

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

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <MidtransCheckoutButton
            planId={rule.primaryPlanId}
            label={rule.primaryLabel}
            onStatusMessage={setStatusMsg}
            onPaymentVerified={() => void refresh()}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#CC785C] px-5 py-3.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#A9583E] disabled:opacity-60 sm:text-sm"
          />
          {rule.secondaryPlanId && rule.secondaryLabel && (
            <MidtransCheckoutButton
              planId={rule.secondaryPlanId}
              label={rule.secondaryLabel}
              onStatusMessage={setStatusMsg}
              onPaymentVerified={() => void refresh()}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-[#08665B]/30 bg-[#FAF9F5] px-5 py-3.5 text-xs font-bold text-[#08665B] transition hover:bg-[#08665B]/5 disabled:opacity-60 sm:text-sm"
            />
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E6DFD8] pt-4 text-xs text-[#192741]/65">
          <span className="inline-flex items-center gap-1.5">
            <Crown className="h-3.5 w-3.5 text-[#CC785C]" /> Aktif otomatis via QRIS, VA BCA/BRI/BNI/Mandiri &amp; GoPay
          </span>
          <div className="flex items-center gap-3 font-bold text-[#08665B]">
            <Link href="/harga" className="hover:underline">
              Bandingkan Paket
            </Link>
            <span>·</span>
            <Link href="/akun" className="hover:underline">
              Cek Riwayat di Akun
            </Link>
          </div>
        </div>

        {entitlement.plan !== "free" && entitlement.isActive && (
          <p className="mt-3 text-[11px] text-[#192741]/55">
            Kamu sudah berlangganan <strong>{planLabel}</strong>. Upgrade ke paket lebih tinggi untuk membuka modul ini.
          </p>
        )}
      </div>
    </div>
  );
}
