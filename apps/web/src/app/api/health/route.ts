import { NextResponse } from "next/server";

const STARTED_AT = Date.now();

export async function GET() {
  const uptimeSec = Math.floor((Date.now() - STARTED_AT) / 1000);
  const geminiConfigured = Boolean(process.env.GEMINI_API_KEY?.trim());
  const midtransConfigured = Boolean(
    process.env.MIDTRANS_SERVER_KEY?.trim() &&
      process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY?.trim()
  );
  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
      (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ||
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim())
  );

  return NextResponse.json(
    {
      status: "ok",
      service: "ai-sensei-web",
      uptimeSec,
      timestamp: new Date().toISOString(),
      checks: {
        geminiConfigured,
        midtransConfigured,
        supabaseConfigured,
      },
    },
    {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    }
  );
}
