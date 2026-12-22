export const BACKUP_STORAGE_KEYS = [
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

export function buildProgressBackup(): ProgressBackupPayload {
  const data: Record<string, unknown> = {};
  if (typeof window !== "undefined") {
    for (const key of BACKUP_STORAGE_KEYS) {
      try {
        const raw = window.localStorage.getItem(key);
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

export function restoreProgressBackup(rawJson: string): {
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
    const allowed = new Set<string>(BACKUP_STORAGE_KEYS);
    let restoredKeys = 0;
    for (const [k, v] of Object.entries(parsed.data)) {
      if (!allowed.has(k)) continue;
      window.localStorage.setItem(k, JSON.stringify(v));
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
