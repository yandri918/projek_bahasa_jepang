import type { JftQuestion, JftSectionId } from "@/data/jftBasicData";

export interface JftPracticePack {
  id: string;
  packNumber: number;
  section: JftSectionId;
  sectionIndex: number;
  title: string;
  shortTitle: string;
  sectionLabel: string;
  globalStart: number;
  globalEnd: number;
  questions: JftQuestion[];
}

const SECTION_ORDER: ReadonlyArray<{
  id: JftSectionId;
  label: string;
  shortLabel: string;
}> = [
  { id: "moji_goi", label: "Huruf & Kosakata (Moji・Goi)", shortLabel: "Moji & Goi" },
  { id: "kaiwa", label: "Percakapan & Ungkapan (Kaiwa)", shortLabel: "Kaiwa & Ungkapan" },
  { id: "choukai", label: "Mendengar Audio (Choukai)", shortLabel: "Choukai Audio" },
  { id: "dokkai", label: "Pemahaman Bacaan (Dokkai)", shortLabel: "Dokkai Bacaan" },
];

/**
 * Organizes all JFT-Basic practice questions into neat, sequential packs of up to `packSize` (default 25)
 * grouped cleanly by official section so every pack matches its title and count 100%.
 */
export function buildJftPracticePacks(
  questions: readonly JftQuestion[],
  packSize = 25
): JftPracticePack[] {
  const packs: JftPracticePack[] = [];
  let packNumber = 1;
  let globalCursor = 1;

  // Append the expansion after all original packs to preserve progress IDs.
  const batches = [false,true].flatMap(life=>SECTION_ORDER.map(sec=>({
    sec,secQuestions:questions.filter(q=>q.section===sec.id && q.id.startsWith("jft-life-")===life),
  })));
  for (const {sec,secQuestions} of batches) {
    let secChunkIdx = packs.filter(p=>p.section===sec.id).length+1;

    for (let i = 0; i < secQuestions.length; i += packSize) {
      const slice = secQuestions.slice(i, i + packSize);
      const globalStart = globalCursor;
      const globalEnd = globalCursor + slice.length - 1;
      const numPad = String(packNumber).padStart(2, "0");

      packs.push({
        id: `jft-pack-${numPad}`,
        packNumber,
        section: sec.id,
        sectionIndex: secChunkIdx,
        title: `Paket ${numPad} · ${sec.shortLabel} #${secChunkIdx}`,
        shortTitle: `Paket ${numPad}`,
        sectionLabel: sec.label,
        globalStart,
        globalEnd,
        questions: slice,
      });

      globalCursor += slice.length;
      packNumber += 1;
      secChunkIdx += 1;
    }
  }

  return packs;
}
