import { unstable_cache } from "next/cache";
import { readScheduleCount } from "@/lib/imJapanSchedule";

const checkPortal = unstable_cache(async () => {
  const response = await fetch("https://imjapan.id/", {
    cache: "no-store", signal: AbortSignal.timeout(6500),
  });
  if (!response.ok) throw new Error("IM Japan portal unavailable");
  const count = readScheduleCount(await response.text());
  if (count === null) throw new Error("Unrecognized IM Japan schedule");
  return { count, checkedAt: Date.now() };
}, ["im-japan-schedule-v1"], { revalidate: 1800 });

export async function GET() {
  try {
    const snapshot = await checkPortal();
    if (Date.now() - snapshot.checkedAt <= 3600000) return Response.json(snapshot);
  } catch {
    // Keep the regional archive and direct portal link usable during outages.
  }
  return Response.json({ count: null }, { status: 503 });
}
