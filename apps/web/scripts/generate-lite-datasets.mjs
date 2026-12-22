import fs from "fs";
import path from "path";

const dataDir = path.resolve(process.cwd(), "public", "data");
const levels = [5, 4, 3, 2, 1];

let totalBefore = 0;
let totalAfter = 0;

for (const level of levels) {
  const srcPath = path.join(dataDir, `kanji-n${level}.json`);
  const outPath = path.join(dataDir, `kanji-n${level}-lite.json`);
  if (!fs.existsSync(srcPath)) continue;

  const raw = fs.readFileSync(srcPath, "utf8");
  const entries = JSON.parse(raw);
  const liteEntries = entries.map((entry) => ({
    ...entry,
    svg_paths: [],
  }));

  const outJson = JSON.stringify(liteEntries);
  fs.writeFileSync(outPath, outJson, "utf8");

  const beforeKb = Buffer.byteLength(raw, "utf8") / 1024;
  const afterKb = Buffer.byteLength(outJson, "utf8") / 1024;
  const savedPct = Math.round(((beforeKb - afterKb) / beforeKb) * 100);

  totalBefore += beforeKb;
  totalAfter += afterKb;

  console.log(
    `kanji-n${level}-lite.json: ${beforeKb.toFixed(1)} KB -> ${afterKb.toFixed(1)} KB (-${savedPct}%)`
  );
}

const totalSavedPct =
  totalBefore > 0 ? Math.round(((totalBefore - totalAfter) / totalBefore) * 100) : 0;
console.log(
  `TOTAL Kanji Lite: ${totalBefore.toFixed(1)} KB -> ${totalAfter.toFixed(1)} KB (-${totalSavedPct}%)`
);
