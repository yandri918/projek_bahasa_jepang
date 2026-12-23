"use client";

import React from "react";
import { useAuth } from "@clerk/nextjs";
import { HomeDashboardClient } from "@/components/HomeDashboardClient";
import { PublicLandingPage } from "@/components/PublicLandingPage";

export function HomeGateClient() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded || !isSignedIn) {
    return <PublicLandingPage />;
  }

  return <HomeDashboardClient />;
}
