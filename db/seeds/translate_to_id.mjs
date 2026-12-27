#!/usr/bin/env node
/**
 * Batch translates all English meanings & example sentences in
 * apps/web/public/data/{bunpou,kanji,vocab}-n{5..1}.json into Bahasa Indonesia.
 *
 * - Caches translations in db/seeds/.translation_cache_id.json
 * - Guarantees 1-to-1 line alignment (auto-falls back per item if a batch mismatches)
 */

import fs from "node:fs";
import path from "node:path";

const DATA_DIR = path.resolve("apps/web/public/data");
const CACHE_PATH = path.resolve("db/seeds/.translation_cache_id.json");
const TRANSLATE_URL =
  "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=id&dt=t&q=";

const cache = fs.existsSync(CACHE_PATH)
  ? JSON.parse(fs.readFileSync(CACHE_PATH, "utf8"))
  : {};

function saveCache() {
  fs.writeFileSync(CACHE_PATH, JSON.stringify(cache), "utf8");
}

async function fetchTranslateRaw(text, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(TRANSLATE_URL + encodeURIComponent(text), {
        headers: { "User-Agent": "AI-Sensei-Translator/1.1" },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!Array.isArray(data) || !Array.isArray(data[0])) {
        throw new Error("Unexpected response shape");
      }
      return data[0].map((part) => part[0] ?? "").join("");
    } catch (err) {
      if (attempt === retries) throw err;
      await new Promise((r) => setTimeout(r, 400 * attempt));
    }
  }
  return text;
}

async function translateUniqueStrings(uniqueList, concurrency = 4) {
  const missing = uniqueList.filter(
    (s) => s && typeof s === "string" && s.trim().length > 0 && !(s in cache)
  );
  if (missing.length === 0) return;

  // Group into safe batches <= 1600 chars & <= 30 lines
  const batches = [];
  let cur = [];
  let curLen = 0;
  for (const s of missing) {
    const clean = s.replace(/\r?\n/g, " ").trim();
    if (cur.length >= 30 || (cur.length > 0 && curLen + clean.length > 1600)) {
      batches.push(cur);
      cur = [{ orig: s, clean }];
      curLen = clean.length;
    } else {
      cur.push({ orig: s, clean });
      curLen += clean.length + 1;
    }
  }
  if (cur.length > 0) batches.push(cur);

  console.log(`  Translating ${missing.length} unique strings in ${batches.length} batches...`);

  let doneBatches = 0;
  let nextIdx = 0;

  async function worker() {
    while (nextIdx < batches.length) {
      const bIdx = nextIdx++;
      const batch = batches[bIdx];
      const joined = batch.map((x) => x.clean).join("\n");
      try {
        const translated = await fetchTranslateRaw(joined);
        const lines = translated.split(/\r?\n/);
        if (lines.length === batch.length) {
          batch.forEach((item, i) => {
            cache[item.orig] = lines[i].trim() || item.orig;
          });
        } else {
          // Safe per-item fallback to preserve exact 1-to-1 alignment
          for (const item of batch) {
            try {
              const single = await fetchTranslateRaw(item.clean);
              cache[item.orig] = single.trim() || item.orig;
            } catch {
              cache[item.orig] = item.orig;
            }
          }
        }
      } catch {
        for (const item of batch) {
          cache[item.orig] = item.orig;
        }
      }
      doneBatches++;
      if (doneBatches % 25 === 0 || doneBatches === batches.length) {
        saveCache();
        console.log(`    Progress: ${doneBatches}/${batches.length} batches`);
      }
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(concurrency, batches.length) }, () => worker())
  );
  saveCache();
}

async function processBunpou() {
  console.log("\n[1/3] Translating Bunpou (N5–N1)...");
  const files = [5, 4, 3, 2, 1].map((l) => path.join(DATA_DIR, `bunpou-n${l}.json`));
  const datasets = files.map((f) => JSON.parse(fs.readFileSync(f, "utf8")));

  const strings = new Set();
  for (const list of datasets) {
    for (const item of list) {
      if (item.gakushudo || item.n3Bab) continue;
      if (item.meaning_en) strings.add(item.meaning_en);
      if (Array.isArray(item.examples)) {
        for (const ex of item.examples) {
          if (ex.id) strings.add(ex.id);
        }
      }
    }
  }

  await translateUniqueStrings(Array.from(strings));

  datasets.forEach((list, idx) => {
    const level = [5, 4, 3, 2, 1][idx];
    const updated = list.map((item) => {
      if (item.gakushudo || item.n3Bab) return item;
      const meaningId = (item.meaning_en && cache[item.meaning_en]) || item.meaning_id;
      const examples = Array.isArray(item.examples)
        ? item.examples.map((ex) => ({
            ...ex,
            id: (ex.id && cache[ex.id]) || ex.id,
          }))
        : [];
      return {
        ...item,
        meaning_id: meaningId,
        explanation_id: `Pola tata bahasa JLPT N${level} (${item.pattern}): berarti "${meaningId}". Rumus: ${
          item.formation || "lihat contoh kalimat"
        }. Gunakan AI Sensei di bawah untuk latihan membuat kalimat.`,
        examples,
      };
    });
    fs.writeFileSync(files[idx], JSON.stringify(updated), "utf8");
  });
  console.log("  Bunpou N5–N1 translated to Bahasa Indonesia!");
}

async function processKanji() {
  console.log("\n[2/3] Translating Kanji (N5–N1)...");
  const files = [5, 4, 3, 2, 1].map((l) => path.join(DATA_DIR, `kanji-n${l}.json`));
  const datasets = files.map((f) => JSON.parse(fs.readFileSync(f, "utf8")));

  const strings = new Set();
  for (const list of datasets) {
    for (const item of list) {
      const joined = (item.meanings_en || []).join("; ");
      if (joined) strings.add(joined);
    }
  }

  await translateUniqueStrings(Array.from(strings));

  datasets.forEach((list, idx) => {
    const updated = list.map((item) => {
      const joined = (item.meanings_en || []).join("; ");
      const translated = joined ? cache[joined] || joined : "";
      const meaningsId = translated
        .split(/[;,]/)
        .map((s) => s.trim())
        .filter(Boolean);
      return {
        ...item,
        meanings_id: meaningsId.length > 0 ? meaningsId : item.meanings_en,
      };
    });
    fs.writeFileSync(files[idx], JSON.stringify(updated), "utf8");
  });
  console.log("  Kanji N5–N1 translated to Bahasa Indonesia!");
}

async function processVocab() {
  console.log("\n[3/3] Translating Kotoba / Vocab (N5–N1)...");
  const files = [5, 4, 3, 2, 1].map((l) => path.join(DATA_DIR, `vocab-n${l}.json`));
  const datasets = files.map((f) => JSON.parse(fs.readFileSync(f, "utf8")));

  const strings = new Set();
  for (const list of datasets) {
    for (const item of list) {
      const joined = (item.meanings_en || []).join("; ");
      if (joined) strings.add(joined);
      if (item.example_id && item.example_id.trim()) {
        strings.add(item.example_id.trim());
      }
    }
  }

  await translateUniqueStrings(Array.from(strings));

  datasets.forEach((list, idx) => {
    const updated = list.map((item) => {
      const joined = (item.meanings_en || []).join("; ");
      const translated = joined ? cache[joined] || joined : "";
      const meaningsId = translated
        .split(/[;,]/)
        .map((s) => s.trim())
        .filter(Boolean);
      const exKey = item.example_id ? item.example_id.trim() : "";
      const exampleId = exKey ? cache[exKey] || exKey : "";
      return {
        ...item,
        meanings_id: meaningsId.length > 0 ? meaningsId : item.meanings_en,
        example_id: exampleId,
      };
    });
    fs.writeFileSync(files[idx], JSON.stringify(updated), "utf8");
  });
  console.log("  Kotoba / Vocab N5–N1 translated to Bahasa Indonesia!");
}

async function main() {
  await processBunpou();
  await processKanji();
  await processVocab();
  console.log("\nALL DONE! Bunpou, Kanji, and Kotoba N5–N1 are now in Bahasa Indonesia.");
}

main().catch((err) => {
  console.error("Translation failed:", err);
  process.exit(1);
});
