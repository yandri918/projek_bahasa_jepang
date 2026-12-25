import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import {
  getCachedJftIrodoriQuestions,
  getCachedJftPackQuestions,
  getCachedJftPackSummaries,
} from "@/lib/contentCache";
import { checkRateLimit } from "@/lib/rateLimit";

function parsePackNumber(packParam: string | null, packIdParam: string | null): number | null {
  if (packParam) {
    const parsed = Number.parseInt(packParam, 10);
    if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 200) return parsed;
  }
  if (packIdParam) {
    const match = packIdParam.match(/(\d+)$/);
    if (match) {
      const parsed = Number.parseInt(match[1], 10);
      if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 200) return parsed;
    }
  }
  return null;
}

export async function GET(request: Request) {
  const rate = checkRateLimit("questions-jft-get", request, 180, 60_000);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Terlalu banyak permintaan." }, { status: 429 });
  }

  let userId: string | null = null;
  try {
    const session = await auth();
    userId = session.userId;
  } catch {
    userId = null;
  }
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = new URL(request.url);
  const mode = url.searchParams.get("mode");
  const packNum = parsePackNumber(url.searchParams.get("pack"), url.searchParams.get("packId"));

  if (mode === "irodori") {
    const result = await getCachedJftIrodoriQuestions();
    return NextResponse.json(result, {
      headers: { "Cache-Control": "private, max-age=300" },
    });
  }

  if (packNum !== null) {
    const detail = await getCachedJftPackQuestions(packNum);
    return NextResponse.json(detail, {
      headers: { "Cache-Control": "private, max-age=300" },
    });
  }

  const summaries = await getCachedJftPackSummaries();
  return NextResponse.json(summaries, {
    headers: { "Cache-Control": "private, max-age=300" },
  });
}
