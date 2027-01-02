import crypto from "node:crypto";
import { auth, currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { resolveUserEntitlement } from "@/lib/aiQuota";
import { TIER_RANK, isPaywallEnabled } from "@/lib/entitlements";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function signSsoToken(payload: object): string {
  const secret = process.env.UBT_SESSION_SECRET?.trim();
  if (!secret) {
    throw new Error("UBT_SESSION_SECRET is not configured");
  }
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", secret).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}

function getPublicOrigin(req: Request): string {
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  const proto = (req.headers.get("x-forwarded-proto") || "https").split(",")[0].trim();
  if (host && !host.startsWith("localhost") && !host.startsWith("127.0.0.1")) {
    return `${proto}://${host.split(",")[0].trim()}`;
  }
  return new URL(req.url).origin;
}

export async function GET(req: Request) {
  const origin = getPublicOrigin(req);
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.redirect(`${origin}/sign-in`);
  }

  const entitlement = await resolveUserEntitlement(userId);
  const eligible =
    !isPaywallEnabled() ||
    entitlement.isAdmin ||
    (entitlement.isActive && TIER_RANK[entitlement.plan] >= TIER_RANK.pro_jlpt);

  if (!eligible) {
    return NextResponse.redirect(`${origin}/harga?upgrade=ubt`);
  }

  const user = await currentUser();
  const email = user?.emailAddresses?.[0]?.emailAddress?.trim().toLowerCase();
  if (!email) {
    return NextResponse.redirect(`${origin}/akun?ubt=no_email`);
  }

  const fullName =
    [user?.firstName, user?.lastName].filter(Boolean).join(" ").trim() ||
    user?.username ||
    email.split("@")[0];

  const token = signSsoToken({
    email,
    fullName,
    plan: entitlement.plan,
    exp: Date.now() + 120_000,
  });

  const ubtBase = (process.env.NEXT_PUBLIC_UBT_URL || "https://ubt.japanesesensei.online").replace(/\/$/, "");
  return NextResponse.redirect(`${ubtBase}/api/sso?token=${encodeURIComponent(token)}`);
}
