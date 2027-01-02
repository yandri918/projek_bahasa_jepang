import React from "react";
import { notFound } from "next/navigation";
import ubtPackages from "@/data/ubtPackages.json";
import type { UbtPackage } from "@/lib/types";
import { UbtExamRunner } from "@/components/UbtExamRunner";

export function generateStaticParams() {
  return (ubtPackages as UbtPackage[]).map((p) => ({ packageId: p.id }));
}

export default async function UjianPage({
  params,
}: {
  params: Promise<{ packageId: string }>;
}) {
  const { packageId } = await params;
  const pkg = (ubtPackages as UbtPackage[]).find((p) => p.id === packageId);
  if (!pkg) notFound();
  return <UbtExamRunner pkg={pkg} />;
}
