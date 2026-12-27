"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useAuth } from "@clerk/nextjs";
import type { PlanTier } from "@/lib/billingPlans";
import { hasTierAccess, normalizePlanTier, type UserEntitlement } from "@/lib/entitlements";

export interface SubscriptionContextValue {
  entitlement: UserEntitlement;
  planLabel: string;
  expiresAt: string | null;
  aiQuota: { used: number; limit: number };
  loading: boolean;
  refresh: () => Promise<void>;
  hasAccess: (requiredTier: PlanTier) => boolean;
}

const DEFAULT_ENTITLEMENT: UserEntitlement = {
  plan: "free",
  isActive: false,
  isAdmin: false,
};

const SubscriptionContext = createContext<SubscriptionContextValue>({
  entitlement: DEFAULT_ENTITLEMENT,
  planLabel: "Gratis",
  expiresAt: null,
  aiQuota: { used: 0, limit: 3 },
  loading: false,
  refresh: async () => {},
  hasAccess: (tier) => tier === "free",
});

export function SubscriptionProvider({ children }: { children: React.ReactNode }) {
  const { isLoaded, isSignedIn, userId } = useAuth();
  const [entitlement, setEntitlement] = useState<UserEntitlement>(DEFAULT_ENTITLEMENT);
  const [planLabel, setPlanLabel] = useState("Gratis");
  const [expiresAt, setExpiresAt] = useState<string | null>(null);
  const [aiQuota, setAiQuota] = useState({ used: 0, limit: 3 });
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!isLoaded) return;
    if (!isSignedIn || !userId) {
      setEntitlement(DEFAULT_ENTITLEMENT);
      setPlanLabel("Gratis");
      setExpiresAt(null);
      setAiQuota({ used: 0, limit: 3 });
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/payments/subscription", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as {
        subscription?: {
          plan?: string;
          planLabel?: string;
          isActive?: boolean;
          isAdmin?: boolean;
          expiresAt?: string | null;
        };
        aiQuota?: { used?: number; limit?: number };
      };
      const sub = data.subscription;
      setEntitlement({
        plan: normalizePlanTier(sub?.plan),
        isActive: Boolean(sub?.isActive),
        isAdmin: Boolean(sub?.isAdmin),
      });
      setPlanLabel(sub?.planLabel || "Gratis");
      setExpiresAt(sub?.expiresAt ?? null);
      if (data.aiQuota) {
        setAiQuota({
          used: data.aiQuota.used ?? 0,
          limit: data.aiQuota.limit ?? 3,
        });
      }
    } catch {
      // Keep previous entitlement state on transient network error
    } finally {
      setLoading(false);
    }
  }, [isLoaded, isSignedIn, userId]);

  useEffect(() => {
    setLoading(true);
    void refresh();
  }, [refresh]);

  const hasAccess = useCallback(
    (requiredTier: PlanTier) => hasTierAccess(entitlement, requiredTier),
    [entitlement]
  );

  return (
    <SubscriptionContext.Provider
      value={{
        entitlement,
        planLabel,
        expiresAt,
        aiQuota,
        loading,
        refresh,
        hasAccess,
      }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscription() {
  return useContext(SubscriptionContext);
}
