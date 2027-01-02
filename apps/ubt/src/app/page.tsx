import React from "react";
import ubtPackages from "@/data/ubtPackages.json";
import type { UbtPackage } from "@/lib/types";
import { UbtCatalogClient } from "@/components/UbtCatalogClient";

export default function HomePage() {
  const packages = ubtPackages as UbtPackage[];
  return <UbtCatalogClient packages={packages} />;
}
