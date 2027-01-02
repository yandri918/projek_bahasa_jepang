import React from "react";
import ubtPackages from "@/data/ubtPackages.json";
import type { UbtPackage } from "@/lib/types";
import { getActiveStudentSession } from "@/lib/serverAuth";
import { UbtCatalogClient } from "@/components/UbtCatalogClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const packages = ubtPackages as UbtPackage[];
  const student = await getActiveStudentSession();
  return <UbtCatalogClient packages={packages} initialStudent={student} />;
}
