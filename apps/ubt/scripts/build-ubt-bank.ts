import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import type { UbtPackage, UbtQuestion, UbtSection, UbtTrack } from "../src/lib/types";

const WEB_ROOT = path.resolve(__dirname, "../../web");
const WEB_DATA = path.join(WEB_ROOT, "src/data");
const WEB_PUB_DATA = path.join(WEB_ROOT, "public/data");
const UBT_PUBLIC = path.resolve(__dirname, "../public");
const OUT_FILE = path.resolve(__dirname, "../src/data/ubtPackages.json");

const imp = (p: string) => import(pathToFileURL(p).href);
const readJson = (p: string) => JSON.parse(fs.readFileSync(p, "utf8"));

const seenKeys = new Set<string>();

function normKey(promptJa: string, choices: string[], context = ""): string {
  const norm = (s: string) => s.normalize("NFKC").toLowerCase().replace(/\s+/g, "");
  return `${norm(promptJa)}||${norm(context)}||${choices.map(norm).sort().join("|")}`;
}

function normalizeSection(raw: unknown): UbtSection {
  const s = String(raw ?? "").toLowerCase();
  if (s.includes("choukai") || s.includes("listen")) return "choukai";
  if (s.includes("dokkai") || s.includes("read") || s.includes("yomu")) return "dokkai";
  if (s.includes("kaiwa") || s.includes("hyogen") || s.includes("bunpo") || s.includes("grammar")) return "kaiwa";
  return "moji_goi";
}

function toQ(
  id: string,
  section: UbtSection,
  promptJa: string,
  choices: string[],
  correctAnswer: string,
  explanationId: string,
  source: string,
  extra?: Partial<UbtQuestion>
): UbtQuestion | null {
  const cleanChoices = Array.from(new Set(choices.map((c) => String(c ?? "").trim()).filter(Boolean)));
  const cleanCorrect = String(correctAnswer ?? "").trim();
  const cleanPrompt = String(promptJa ?? "").trim();
  if (!cleanPrompt || cleanChoices.length < 2 || !cleanChoices.includes(cleanCorrect)) return null;

  if (extra?.image) {
    const imgPath = path.join(UBT_PUBLIC, extra.image.replace(/^\//, ""));
    if (!fs.existsSync(imgPath) || fs.statSync(imgPath).size === 0) return null;
  }

  const key = normKey(cleanPrompt, cleanChoices, extra?.passageJa ?? extra?.audioText ?? extra?.image ?? "");
  if (seenKeys.has(key)) return null;
  seenKeys.add(key);

  let resolvedAudioUrl = extra?.audioUrl;
  if (!resolvedAudioUrl && (section === "choukai" || extra?.audioText)) {
    const localMp3 = path.join(UBT_PUBLIC, "audio", "choukai", `${id}.mp3`);
    if (fs.existsSync(localMp3) && fs.statSync(localMp3).size > 0) {
      resolvedAudioUrl = `/audio/choukai/${id}.mp3`;
    }
  }

  return {
    id,
    section,
    promptJa: cleanPrompt,
    choices: cleanChoices,
    correctAnswer: cleanCorrect,
    explanationId: String(explanationId || "Pelajari kembali pola dan kosakata pada soal ini.").trim(),
    source,
    ...extra,
    ...(resolvedAudioUrl ? { audioUrl: resolvedAudioUrl } : {}),
  };
}

function extractGenericArray(arr: any[], prefix: string, defaultSec: UbtSection, source: string): UbtQuestion[] {
  const out: UbtQuestion[] = [];
  arr.forEach((item, idx) => {
    const promptJa =
      item.promptJa ??
      item.prompt ??
      item.questionJa ??
      item.question ??
      item.promptId ??
      item.stimulusId ??
      "";
    const choices: string[] = item.options ?? item.choices ?? [];
    let correct = item.correctAnswer ?? item.correct ?? item.answer ?? "";
    const idxKey = typeof item.answerIndex === "number" ? item.answerIndex : item.correctIndex;
    if (typeof idxKey === "number" && choices[idxKey]) {
      correct = choices[idxKey];
    }
    const scriptAudio = Array.isArray(item.scriptLines)
      ? item.scriptLines.map((l: any) => l.ja).filter(Boolean).join(" ")
      : undefined;
    const sec = item.section ? normalizeSection(item.section) : defaultSec;
    const q = toQ(`${prefix}-${idx + 1}`, sec, promptJa, choices, correct, item.explanationId ?? item.note ?? item.why ?? "", source, {
      promptId: item.promptId && promptJa !== item.promptId ? item.promptId : item.meaningId,
      passageJa: item.passageJa ?? item.passage,
      audioText: item.audioText ?? item.audioScriptJa ?? item.scriptJa ?? scriptAudio,
      audioUrl: item.audioUrl,
      image: item.image,
    });
    if (q) out.push(q);
  });
  return out;
}

function distributeBalanced(pool: UbtQuestion[], bucketCount: number): UbtQuestion[] {
  if (bucketCount <= 1) return pool;
  // Separate into buckets by skill/media so every package gets images, listening, reading, and vocab/grammar
  const imgs = pool.filter((q) => Boolean(q.image));
  const audio = pool.filter((q) => !q.image && (q.section === "choukai" || Boolean(q.audioText)));
  const dokkai = pool.filter((q) => !q.image && q.section !== "choukai" && !q.audioText && q.section === "dokkai");
  const rest = pool.filter((q) => !q.image && q.section !== "choukai" && !q.audioText && q.section !== "dokkai");

  const buckets: UbtQuestion[][] = Array.from({ length: bucketCount }, () => []);
  const deal = (list: UbtQuestion[]) => {
    list.forEach((q, i) => {
      buckets[i % bucketCount].push(q);
    });
  };
  deal(imgs);
  deal(dokkai);
  deal(rest);
  deal(audio);
  return buckets.flat();
}

function chunkPackages(
  pool: UbtQuestion[],
  track: UbtTrack,
  label: string,
  durationMinutes: number,
  trialTitle: string
): UbtPackage[] {
  const pkgs: UbtPackage[] = [];
  const fullCount = Math.floor(pool.length / 50);
  const rem = pool.slice(fullCount * 50);
  const mainPool = distributeBalanced(pool.slice(0, fullCount * 50), fullCount);

  if (rem.length >= 10) {
    // Ensure trial also gets a few image questions if available by swapping from mainPool if trial has 0 images
    const trialQs = [...rem];
    if (!trialQs.some((q) => q.image)) {
      const imgIdx = mainPool.findIndex((q) => q.image);
      if (imgIdx !== -1) {
        const swapOut = trialQs[0];
        trialQs[0] = mainPool[imgIdx];
        mainPool[imgIdx] = swapOut;
      }
    }
    pkgs.push({
      id: `trial-${track}`,
      track,
      isTrial: true,
      number: 0,
      title: `${trialTitle} (${trialQs.length} Soal)`,
      subtitle: `Paket uji gratis mode UBT jalur ${label}.`,
      durationMinutes: Math.max(15, Math.round((trialQs.length / 50) * durationMinutes)),
      questions: trialQs,
    });
  }

  for (let i = 0; i < fullCount; i++) {
    pkgs.push({
      id: `${track}-paket-${String(i + 1).padStart(2, "0")}`,
      track,
      isTrial: false,
      number: i + 1,
      title: `Paket UBT ${label} #${i + 1}`,
      subtitle: `50 soal terkurasi jalur ${label} dengan skoring otomatis.`,
      durationMinutes,
      questions: mainPool.slice(i * 50, (i + 1) * 50),
    });
  }
  return pkgs;
}

async function main() {
  const pemulaPool: UbtQuestion[] = [];
  const lanjutanPool: UbtQuestion[] = [];
  const jftPool: UbtQuestion[] = [];

  // 1. PEMULA (N5 & Minna Buku I) — skip choukaiGratis (no local answer keys)
  const minnaPrac = readJson(path.join(WEB_DATA, "minnaPractice.json"));
  minnaPrac.forEach((m: any, i: number) => {
    const isBook2 = Number(m.chapter) > 25;
    const q = toQ(
      `minna-${i + 1}`,
      isBook2 ? "lanjutan" : "pemula",
      `${m.topic ? `[Bab ${m.chapter} · ${m.topic}] ` : ""}${m.prompt}`,
      m.options ?? [],
      m.correct,
      m.why ?? "",
      `Minna Bab ${m.chapter}`,
      { promptId: m.translation }
    );
    if (q) (isBook2 ? lanjutanPool : pemulaPool).push(q);
  });

  const bankN5 = readJson(path.join(WEB_PUB_DATA, "bank-soal-n5.json"));
  pemulaPool.push(...extractGenericArray(bankN5, "pemula-n5", "pemula", "Bank Soal N5"));

  const pf1 = await imp(path.join(WEB_DATA, "pemulaFukushuuData.ts"));
  pf1.PEMULA_FUKUSHUU_EXAMS.forEach((ex: any, ei: number) => {
    pemulaPool.push(...extractGenericArray(ex.questions, `pemula-fk1-${ei + 1}`, "pemula", `Pemula Fukushuu 1-${ei + 1}`));
  });

  const pA = await imp(path.join(WEB_DATA, "pemulaChaptersA.ts"));
  const pB = await imp(path.join(WEB_DATA, "pemulaChaptersB.ts"));
  [...pA.PEMULA_CHAPTERS_A, ...pB.PEMULA_CHAPTERS_B].forEach((ch: any, ci: number) => {
    const qs = ch.quiz ?? ch.exercises ?? ch.questions ?? [];
    pemulaPool.push(...extractGenericArray(qs, `pemula-ch-${ci + 1}`, "pemula", `Pemula Bab ${ci + 1}`));
  });

  // choukaiData.ts: keep ONLY N5 (Pemula) and N4 (Lanjutan), drop N1-N3!
  const choukaiMod = await imp(path.join(WEB_DATA, "choukaiData.ts"));
  const choukaiN5 = choukaiMod.CHOUKAI_QUESTIONS.filter((q: any) => q.jlptLevel === 5);
  const choukaiN4 = choukaiMod.CHOUKAI_QUESTIONS.filter((q: any) => q.jlptLevel === 4);
  pemulaPool.push(...extractGenericArray(choukaiN5, "pemula-choukai-n5", "choukai", "Choukai N5"));
  lanjutanPool.push(...extractGenericArray(choukaiN4, "lanjutan-choukai-n4", "choukai", "Choukai N4"));

  // 2. LANJUTAN (Minna Buku II, Fukushuu II, Nihongo Challenge N4)
  const pf2 = await imp(path.join(WEB_DATA, "pemulaFukushuu2Data.ts"));
  pf2.PEMULA_FUKUSHUU_BOOK2_EXAMS.forEach((ex: any, ei: number) => {
    lanjutanPool.push(...extractGenericArray(ex.questions, `lanjutan-fk2-${ei + 1}`, "lanjutan", `Minna II Fukushuu ${ei + 1}`));
  });

  const ncBunpo = readJson(path.join(WEB_DATA, "nihongoChallengeBunpoN4.json"));
  ncBunpo.forEach((l: any) => {
    lanjutanPool.push(...extractGenericArray(l.quiz, `nc-bunpo-${l.lessonNumber}`, "kaiwa", `Nihongo Challenge Bunpo Bab ${l.lessonNumber}`));
  });
  const ncYomu = readJson(path.join(WEB_DATA, "nihongoChallengeYomuN4.json"));
  ncYomu.forEach((l: any) => {
    const qs = l.questions.map((q: any) => ({ ...q, passageJa: l.passageJa }));
    lanjutanPool.push(...extractGenericArray(qs, `nc-yomu-${l.lessonNumber}`, "dokkai", `Nihongo Challenge Yomu Bab ${l.lessonNumber}`));
  });
  const ncFukushuu = readJson(path.join(WEB_DATA, "nihongoChallengeFukushuuN4.json"));
  ncFukushuu.forEach((t: any) => {
    lanjutanPool.push(...extractGenericArray(t.questions, `nc-fukushuu-${t.testNumber}`, "kaiwa", `Nihongo Challenge Uji Ulang ${t.testNumber}`));
  });
  const ncSpecial = readJson(path.join(WEB_DATA, "nihongoChallengeSpecialN4.json"));
  lanjutanPool.push(...extractGenericArray(ncSpecial.jidoushiTadoushi.quiz, "nc-special-j", "kaiwa", "Nihongo Challenge Transitif/Intransitif"));
  lanjutanPool.push(...extractGenericArray(ncSpecial.conjunctions.quiz, "nc-special-c", "kaiwa", "Nihongo Challenge Kata Hubung"));
  ncSpecial.textGrammar.forEach((tg: any) => {
    const qs = tg.questions.map((q: any) => ({ ...q, passageJa: tg.passageJa }));
    lanjutanPool.push(...extractGenericArray(qs, `nc-special-tg-${tg.number}`, "dokkai", `Nihongo Challenge Tata Bahasa Teks ${tg.number}`));
  });
  const ncFinal = readJson(path.join(WEB_DATA, "nihongoChallengeFinalTestN4.json"));
  ncFinal.sections.forEach((sec: any) => {
    lanjutanPool.push(...extractGenericArray(sec.questions, `nc-final-${sec.part}`, "kaiwa", `Nihongo Challenge Tes Akhir ${sec.part}`));
  });

  // 3. JFT-BASIC (jftBasicData already merges Core/PDF/Daily/Plus + add Irodori & JFT JSONs with dedup)
  const jftBasic = await imp(path.join(WEB_DATA, "jftBasicData.ts"));
  jftPool.push(...extractGenericArray(jftBasic.JFT_PRACTICE_QUESTIONS, "jft-core", "moji_goi", "JFT Basic Core"));

  const jftIrodori = await imp(path.join(WEB_DATA, "jftIrodoriTrialExam.ts"));
  jftPool.push(...extractGenericArray(jftIrodori.JFT_IRODORI_TRIAL_EXAM, "jft-irodori", "moji_goi", "Irodori Trial Exam"));

  for (const [fname, label] of [
    ["jftDasar.json", "JFT Dasar"],
    ["jftIntermediate.json", "JFT Intermediate"],
    ["jftSimulasi.json", "JFT Simulasi"],
    ["jftPersiapan.json", "JFT Persiapan"],
  ] as const) {
    const sets = readJson(path.join(WEB_DATA, fname));
    sets.forEach((pack: any[], pi: number) => {
      jftPool.push(...extractGenericArray(pack, `jft-${fname}-${pi + 1}`, "moji_goi", `${label} ${pi + 1}`));
    });
  }

  const ekspresi = readJson(path.join(WEB_DATA, "jftEkspresi.json"));
  ekspresi.forEach((row: string[], idx: number) => {
    const [prompt, correct, second, third, note] = row;
    const choices = [second, third];
    choices.splice((idx * 7 + prompt.length) % 3, 0, correct);
    const q = toQ(`jft-ekspresi-${idx + 1}`, "kaiwa", prompt, choices, correct, note, "JFT Ekspresi");
    if (q) jftPool.push(q);
  });

  const packages: UbtPackage[] = [
    ...chunkPackages(pemulaPool, "pemula", "Pemula", 45, "Free Trial Pemula"),
    ...chunkPackages(lanjutanPool, "lanjutan", "Lanjutan N4", 50, "Free Trial Lanjutan"),
    ...chunkPackages(jftPool, "jft", "JFT-Basic", 60, "Free Trial JFT-Basic"),
  ];

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(packages));

  console.log("Pemula unique:", pemulaPool.length);
  console.log("Lanjutan unique:", lanjutanPool.length);
  console.log("JFT unique:", jftPool.length);
  console.log("Total unique:", pemulaPool.length + lanjutanPool.length + jftPool.length);
  console.log("Packages:", packages.map((p) => `${p.id}(${p.questions.length})`).length);
}

main();
