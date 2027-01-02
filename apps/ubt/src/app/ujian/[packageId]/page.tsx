import React from "react";
import { notFound } from "next/navigation";
import ubtPackages from "@/data/ubtPackages.json";
import type { UbtPackage } from "@/lib/types";
import { getActiveStudentSession } from "@/lib/serverAuth";
import { canAccessPackage } from "@/lib/session";
import { ClassAccessGate } from "@/components/ClassAccessGate";
import { UbtExamRunner } from "@/components/UbtExamRunner";

export const dynamic = "force-dynamic";

export default async function UjianPage({
  params,
}: {
  params: Promise<{ packageId: string }>;
}) {
  const { packageId } = await params;
  const pkg = (ubtPackages as UbtPackage[]).find((p) => p.id === packageId);
  if (!pkg) notFound();

  const student = await getActiveStudentSession();
  if (!canAccessPackage(pkg, student)) {
    return <ClassAccessGate packageTitle={pkg.title} packageId={pkg.id} />;
  }

  return <UbtExamRunner pkg={pkg} studentSession={student} />;
}
