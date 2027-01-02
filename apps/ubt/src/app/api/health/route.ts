import { NextResponse } from "next/server";
import { ensureUbtSchema } from "@/lib/db";

export async function GET() {
  try {
    const pool = await ensureUbtSchema();
    if (!pool) {
      return NextResponse.json({ ok: true, db: "not_configured" });
    }
    await pool.query("SELECT 1");
    return NextResponse.json({ ok: true, db: "connected" });
  } catch (err) {
    console.error("Health check error:", err);
    return NextResponse.json({ ok: false, error: "Database unavailable" }, { status: 500 });
  }
}
