import fs from "node:fs";
import path from "node:path";
import type { UbtPackage } from "../src/lib/types";

const packagesPath = path.resolve(process.cwd(), "src/data/ubtPackages.json");
const outCsvPath = path.resolve(process.cwd(), "../../docs/audit-ubt-2027-01-02/choukai-audio-list.csv");

const packages = JSON.parse(fs.readFileSync(packagesPath, "utf8")) as UbtPackage[];

const esc = (val: unknown): string => `"${String(val ?? "").replace(/"/g, '""')}"`;

const header = [
  "no",
  "packageId",
  "track",
  "isTrial",
  "questionId",
  "targetMp3File",
  "hasMp3Now",
  "source",
  "promptJa",
  "audioText",
].join(",");

const rows: string[] = [header];
let no = 0;
let trialCount = 0;

for (const pkg of packages) {
  for (const q of pkg.questions) {
    if (q.section !== "choukai" && !q.audioText) continue;
    no++;
    if (pkg.isTrial) trialCount++;
    const targetRel = `apps/ubt/public/audio/choukai/${q.id}.mp3`;
    const targetAbs = path.resolve(process.cwd(), `public/audio/choukai/${q.id}.mp3`);
    const hasMp3Now = fs.existsSync(targetAbs) && fs.statSync(targetAbs).size > 0;
    rows.push(
      [
        no,
        pkg.id,
        pkg.track,
        pkg.isTrial,
        q.id,
        targetRel,
        hasMp3Now,
        q.source,
        q.promptJa,
        q.audioText ?? q.promptJa,
      ]
        .map(esc)
        .join(",")
    );
  }
}

fs.writeFileSync(outCsvPath, `\uFEFF${rows.join("\r\n")}`, "utf8");
console.log({ exported: no, trialCount, outCsvPath });
