import { NextResponse } from "next/server";
import { getActiveSenseiSession, getActiveStudentSession } from "@/lib/serverAuth";

export async function GET() {
  const [student, sensei] = await Promise.all([
    getActiveStudentSession(),
    getActiveSenseiSession(),
  ]);
  return NextResponse.json({ student, sensei });
}
