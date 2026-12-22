import type { VocabEntry } from "@/types/learning";

export type KotobaPosKey = "noun" | "verb" | "adjective" | "other";
export type KotobaPosFilter = "all" | KotobaPosKey;

export interface KotobaPosMeta {
  key: KotobaPosKey;
  labelId: string;
  labelJa: string;
  badgeClass: string;
}

export const KOTOBA_POS_META: Record<KotobaPosKey, KotobaPosMeta> = {
  noun: {
    key: "noun",
    labelId: "Kata Benda",
    labelJa: "名詞",
    badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
  },
  verb: {
    key: "verb",
    labelId: "Kata Kerja",
    labelJa: "動詞",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
  adjective: {
    key: "adjective",
    labelId: "Kata Sifat",
    labelJa: "形容詞",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
  },
  other: {
    key: "other",
    labelId: "Keterangan & Lainnya",
    labelJa: "副詞・他",
    badgeClass: "bg-purple-50 text-purple-800 border-purple-200",
  },
};

const ADJ_EN_RE =
  /^(to be )?(big|small|hot|cold|warm|cool|new|old|good|bad|high|low|tall|short|long|wide|narrow|fast|slow|early|late|easy|difficult|hard|soft|heavy|light|bright|dark|clean|dirty|quiet|noisy|busy|free|famous|convenient|inconvenient|safe|dangerous|healthy|happy|sad|angry|sweet|spicy|salty|sour|bitter|delicious|tasty|expensive|cheap|strong|weak|young|rich|poor|kind|gentle|strict|polite|rude|cute|pretty|beautiful|handsome|interesting|fun|boring|important|necessary|useful|useless|possible|impossible|correct|wrong|different|same|special|ordinary|simple|complex|strange|scary|sleepy|tired|lonely|embarrassing|painful|itchy|round|square|thick|thin|deep|shallow|near|far|many|few|red|blue|white|black|yellow|green|brown)\b/i;

const ADV_EN_RE =
  /^(very|quite|really|always|often|sometimes|usually|never|already|still|yet|soon|immediately|slowly|quickly|together|alone|especially|probably|certainly|definitely|almost|about|approximately|finally|gradually|suddenly|actually|however|therefore|moreover|besides|also|even|only|just|please|thank|hello|goodbye|excuse me|sorry|yes|no|well)\b/i;

const NOUN_I_EXCEPTIONS =
  /(合い|戦い|祝い|違い|払い|手伝い|思い|願い|笑い|見舞い|使い|扱い|迷い|匂い|臭い|勢い|境|はい|いいえ)$/;

/**
 * Mengklasifikasikan entri kosakata JLPT (N5–N1) menjadi:
 * Kata Benda (noun), Kata Kerja (verb), Kata Sifat (adjective), atau Keterangan/Lainnya (other).
 */
export function classifyKotobaPos(entry: VocabEntry): KotobaPosKey {
  // 1. Hormati tag eksplisit dari Supabase/JSON jika tersedia
  const rawPos = (entry.part_of_speech ?? []).join(" ").toLowerCase();
  if (rawPos) {
    if (rawPos.includes("verb") || rawPos.includes("kerja") || rawPos.includes("動詞")) {
      return "verb";
    }
    if (rawPos.includes("adj") || rawPos.includes("sifat") || rawPos.includes("形容")) {
      return "adjective";
    }
    if (rawPos.includes("noun") || rawPos.includes("benda") || rawPos.includes("名詞")) {
      return "noun";
    }
    if (
      rawPos.includes("adv") ||
      rawPos.includes("expr") ||
      rawPos.includes("part") ||
      rawPos.includes("conj") ||
      rawPos.includes("keterangan")
    ) {
      return "other";
    }
  }

  const w = (entry.word || "").trim();
  const r = (entry.reading || "").trim();
  const enList = (entry.meanings_en ?? []).map((s) => s.trim().toLowerCase());
  const idList = (entry.meanings_id ?? []).map((s) => s.trim().toLowerCase());
  const firstEn = enList[0] ?? "";
  const firstId = idList[0] ?? "";

  // 2. Deteksi Kata Kerja (動詞)
  const isEnVerb = enList.some((e) => /^to\s+[a-z]/.test(e));
  const isIdVerb = /^untuk\s+(me|ber|ter)/.test(firstId);
  if (isEnVerb || isIdVerb || /する$/.test(w) || /する$/.test(r) || /ます$/.test(w)) {
    return "verb";
  }

  // 3. Deteksi Kata Sifat-い (い形容詞)
  if (
    /い$/.test(w) &&
    /い$/.test(r) &&
    !NOUN_I_EXCEPTIONS.test(w) &&
    !/^(a |an |the )/.test(firstEn)
  ) {
    return "adjective";
  }

  // 4. Deteksi Kata Sifat-な (な形容詞)
  if (
    /(的|な)$/.test(w) ||
    (ADJ_EN_RE.test(firstEn) &&
      !/^(a |an |the )/.test(firstEn) &&
      !/(ness|tion|ment|ity)$/.test(firstEn))
  ) {
    return "adjective";
  }

  // 5. Deteksi Kata Keterangan / Ungkapan / Partikel
  if (ADV_EN_RE.test(firstEn) || /^[〜~]/.test(w) || /[!?]$/.test(firstEn)) {
    return "other";
  }

  // 6. Default: Kata Benda (名詞)
  return "noun";
}
