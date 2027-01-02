import { NextResponse } from "next/server";
import { SENSEI_COOKIE } from "@/lib/session";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(SENSEI_COOKIE);
  return res;
}
