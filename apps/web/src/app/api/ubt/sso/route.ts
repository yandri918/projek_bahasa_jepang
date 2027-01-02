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

export async function GET(req: Request) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.redirect(new URL("/sign-in", req.url));
  }

  const entitlement = await resolveUserEntitlement(userId);
  const eligible =
    !isPaywallEnabled() ||
    entitlement.isAdmin ||
    (entitlement.isActive && TIER_RANK[entitlement.plan] >= TIER_RANK.pro_jlpt);

  if (!eligible) {
    return NextResponse.redirect(new URL("/harga?upgrade=ubt", req.url));
  }

  const user = await currentUser();
  const email = user?.emailAddresses?.[0]?.emailAddress?.trim().toLowerCase();
  if (!email) {
    return NextResponse.redirect(new URL("/akun?ubt=no_email", req.url));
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
