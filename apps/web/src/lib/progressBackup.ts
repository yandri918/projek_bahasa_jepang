import type { LearningStore } from "./learningStore";
export const BACKUP_STORAGE_KEYS = [
  "ai_sensei_im_japan_completed_chapters_v1","im-japan-checklist-v1",
  "ai_sensei_im_japan_math_tryout_best_v1","ai_sensei_im_japan_japanese_tryout_best_v1",
  "ssw-tg2-lessons-v1-agriculture","ssw-tg2-lessons-v1-livestock",
  ...["agri","livestock","food","restaurant","hotel","kaigo_ch1"].flatMap(name=>{
    const key="ai_sensei_ssw_"+name+"_done_v1";
    return [key,key+"-chapter"];
  }),
  "ai_sensei_irodori_done_v1","ai_sensei_kana_mastered_v1","ai_sensei_pemula_completed_v1",
  "ai_sensei_lanjutan_completed_v1","ai_sensei_nihongo_challenge_done_v1","ai_sensei_marugoto_kanji_mastered_v1",
  "ai_sensei_jft_cbt_best_v1","ai_sensei_pemula_fukushuu_best_v1","ai_sensei_study_plan_v1",
  ...[1,2,3,4,5].map(n=>"ai_sensei_jlpt_n"+n+"_tryout_best_v1"),
  "ai_sensei_belajar_completed_units_v1",
  "ai_sensei_u04_last",
  "ai_sensei_mistake_notebook_v1",
  "ai_sensei_fsrs_vocab_v1",
  "ai_sensei_kanji_history",
  "ai_sensei_simulasi_history_v1",
  "ai_sensei_placement_result",
] as const;

export interface ProgressBackupPayload {
  schema: "ai-sensei-backup-v1";
  exportedAt: string;
  data: Record<string, unknown>;
}

export const backupKeys=(store:LearningStore)=>[...BACKUP_STORAGE_KEYS,...["jft-practice-v1:","jft-diagnostic-v1:","jft-cbt-session-v1:"].map(k=>k+store.user)];

export function buildProgressBackup(store:LearningStore, legacy=false): ProgressBackupPayload {
  const data: Record<string, unknown> = {};
  if (typeof window !== "undefined") {
    for (const key of backupKeys(store)) {
      try {
        if(legacy && store.getItem(key)!==null) continue;
        const raw = legacy ? window.localStorage.getItem(key) : store.getItem(key);
        if (raw !== null) {
          data[key] = JSON.parse(raw);
        }
      } catch {
        // skip corrupted key
      }
    }
  }
  return {
    schema: "ai-sensei-backup-v1",
    exportedAt: new Date().toISOString(),
    data,
  };
}

export function restoreProgressBackup(store:LearningStore,rawJson: string): {
  ok: boolean;
  restoredKeys: number;
  error?: string;
} {
  if (typeof window === "undefined") {
    return { ok: false, restoredKeys: 0, error: "Hanya tersedia di browser." };
  }
  try {
    const parsed = JSON.parse(rawJson) as Partial<ProgressBackupPayload>;
    if (
      !parsed ||
      parsed.schema !== "ai-sensei-backup-v1" ||
      typeof parsed.data !== "object" ||
      parsed.data === null
    ) {
      return {
        ok: false,
        restoredKeys: 0,
        error: "Format file backup tidak valid (bukan file backup AI Sensei).",
      };
    }
    const allowed = new Set<string>(backupKeys(store));
    let restoredKeys = 0;
    for (const [k, v] of Object.entries(parsed.data)) {
      if (!allowed.has(k)) continue;
      store.setItem(k, JSON.stringify(v));
      restoredKeys += 1;
    }
    return { ok: true, restoredKeys };
  } catch {
    return {
      ok: false,
      restoredKeys: 0,
      error: "File JSON rusak atau tidak dapat dibaca.",
    };
  }
}
