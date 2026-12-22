import fs from "node:fs";
import path from "node:path";

const dataDir = path.resolve(process.cwd(), "public", "data");
const levels = [5, 4, 3, 2, 1];
let errors = 0;

function fail(msg) {
  console.error("FAIL:", msg);
  errors += 1;
}

// 1. Verify all 5 Bank Soal JSON files
let totalBank = 0;
for (const lvl of levels) {
  const file = path.join(dataDir, `bank-soal-n${lvl}.json`);
  if (!fs.existsSync(file)) {
    fail(`Missing ${file}`);
    continue;
  }
  const items = JSON.parse(fs.readFileSync(file, "utf8"));
  if (!Array.isArray(items) || items.length < 30) {
    fail(`bank-soal-n${lvl}.json has unexpected count: ${items?.length}`);
  }
  for (const it of items) {
    if (!it.id || !it.promptJa || !Array.isArray(it.options) || it.options.length !== 4) {
      fail(`Malformed item in N${lvl}: ${it?.id}`);
    }
    if (it.correctIndex < 0 || it.correctIndex > 3 || it.options[it.correctIndex] !== it.correctAnswer) {
      fail(`Answer key mismatch in N${lvl}: ${it?.id}`);
    }
    if (it.section === "dokkai" && !it.passageJa) {
      fail(`Dokkai item missing passageJa in N${lvl}: ${it?.id}`);
    }
  }
  totalBank += items.length;
}

// 2. Verify all core curriculum bundles (vocab, bunpou, kanji)
let totalVocab = 0;
let totalBunpou = 0;
let totalKanji = 0;
for (const lvl of levels) {
  for (const kind of ["vocab", "bunpou", "kanji"]) {
    const file = path.join(dataDir, `${kind}-n${lvl}.json`);
    if (!fs.existsSync(file)) {
      fail(`Missing ${kind}-n${lvl}.json`);
      continue;
    }
    const arr = JSON.parse(fs.readFileSync(file, "utf8"));
    if (!Array.isArray(arr) || arr.length === 0) {
      fail(`Empty or invalid ${kind}-n${lvl}.json`);
    }
    if (kind === "vocab") totalVocab += arr.length;
    if (kind === "bunpou") totalBunpou += arr.length;
    if (kind === "kanji") totalKanji += arr.length;
  }
}

console.log(
  `RELIABILITY CHECK: BankSoal=${totalBank} | Vocab=${totalVocab} | Bunpou=${totalBunpou} | Kanji=${totalKanji} | Errors=${errors}`
);
if (errors > 0) process.exit(1);
