import { Pool } from "pg";

declare global {
  // eslint-disable-next-line no-var
  var __ubtPool: Pool | undefined;
  // eslint-disable-next-line no-var
  var __ubtSchemaPromise: Promise<void> | undefined;
}

export function getPool(): Pool | null {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) return null;

  if (!globalThis.__ubtPool) {
    const isLocal = url.includes("localhost") || url.includes("127.0.0.1");
    globalThis.__ubtPool = new Pool({
      connectionString: url,
      max: 10,
      ssl: isLocal ? false : { rejectUnauthorized: false },
    });
  }
  return globalThis.__ubtPool;
}

export async function ensureUbtSchema(): Promise<Pool | null> {
  const pool = getPool();
  if (!pool) return null;

  if (!globalThis.__ubtSchemaPromise) {
    globalThis.__ubtSchemaPromise = (async () => {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS ubt_classes (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          sensei_name TEXT NOT NULL,
          class_code TEXT NOT NULL UNIQUE,
          sensei_pin_hash TEXT NOT NULL,
          max_students INTEGER NOT NULL DEFAULT 30,
          allowed_tracks JSONB NOT NULL DEFAULT '["pemula","lanjutan","jft"]'::jsonb,
          unlocked_packages JSONB,
          is_active BOOLEAN NOT NULL DEFAULT true,
          expires_at TIMESTAMPTZ,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS ubt_students (
          id TEXT PRIMARY KEY,
          class_id TEXT NOT NULL REFERENCES ubt_classes(id) ON DELETE CASCADE,
          full_name TEXT NOT NULL,
          normalized_name TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          UNIQUE (class_id, normalized_name)
        );

        CREATE TABLE IF NOT EXISTS ubt_attempts (
          id TEXT PRIMARY KEY,
          class_id TEXT NOT NULL REFERENCES ubt_classes(id) ON DELETE CASCADE,
          student_id TEXT NOT NULL REFERENCES ubt_students(id) ON DELETE CASCADE,
          package_id TEXT NOT NULL,
          track TEXT NOT NULL,
          duration_sec INTEGER NOT NULL DEFAULT 0,
          answered_count INTEGER NOT NULL,
          correct_count INTEGER NOT NULL,
          total_questions INTEGER NOT NULL,
          percentage INTEGER NOT NULL,
          scaled_score_250 INTEGER NOT NULL,
          cefr_band TEXT NOT NULL,
          section_breakdown JSONB NOT NULL,
          weak_question_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
          tab_switches INTEGER NOT NULL DEFAULT 0,
          submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        ALTER TABLE ubt_attempts
          ADD COLUMN IF NOT EXISTS tab_switches INTEGER NOT NULL DEFAULT 0;

        CREATE INDEX IF NOT EXISTS idx_ubt_attempts_class_submitted
          ON ubt_attempts (class_id, submitted_at DESC);
        CREATE INDEX IF NOT EXISTS idx_ubt_attempts_student
          ON ubt_attempts (student_id, submitted_at DESC);
      `);
    })().catch((err) => {
      globalThis.__ubtSchemaPromise = undefined;
      throw err;
    });
  }

  await globalThis.__ubtSchemaPromise;
  return pool;
}
