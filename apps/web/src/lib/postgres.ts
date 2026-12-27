import { Pool } from "pg";
import { learningSchema } from "./learningSchema";

declare global {
  // eslint-disable-next-line no-var
  var __aiSenseiPgPool: Pool | undefined;
  // eslint-disable-next-line no-var
  var __aiSenseiPgSchemaReady: Promise<void> | undefined;
}

export function getPostgresPool(): Pool | null {
  const connectionString = process.env.DATABASE_URL?.trim();
  if (!connectionString) return null;

  if (!globalThis.__aiSenseiPgPool) {
    globalThis.__aiSenseiPgPool = new Pool({
      connectionString,
      max: 10,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 5_000,
    });
  }
  return globalThis.__aiSenseiPgPool;
}

/**
 * Ensures the Clerk progress & subscription tables exist in Railway PostgreSQL.
 * Runs idempotently once per server process lifecycle.
 */
export async function ensureClerkProgressSchema(pool: Pool): Promise<void> {
  if (!globalThis.__aiSenseiPgSchemaReady) {
    globalThis.__aiSenseiPgSchemaReady = (async () => {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS clerk_user_progress (
          id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
          clerk_user_id TEXT NOT NULL,
          progress_key TEXT NOT NULL,
          payload JSONB NOT NULL DEFAULT '{}'::jsonb,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          CONSTRAINT clerk_user_progress_user_key_unique UNIQUE (clerk_user_id, progress_key)
        );
      `);
      await pool.query(`
        CREATE TABLE IF NOT EXISTS clerk_subscriptions (
          id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
          clerk_user_id TEXT NOT NULL UNIQUE,
          plan TEXT NOT NULL DEFAULT 'free',
          status TEXT NOT NULL DEFAULT 'inactive',
          provider TEXT,
          provider_order_id TEXT,
          expires_at TIMESTAMPTZ,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
      await pool.query(`
        CREATE TABLE IF NOT EXISTS payment_transactions (
          id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
          order_id TEXT NOT NULL UNIQUE,
          clerk_user_id TEXT NOT NULL,
          plan_id TEXT NOT NULL,
          plan_tier TEXT NOT NULL,
          duration_days INTEGER NOT NULL DEFAULT 30,
          gross_amount INTEGER NOT NULL,
          status TEXT NOT NULL DEFAULT 'pending',
          midtrans_transaction_id TEXT,
          payment_type TEXT,
          snap_token TEXT,
          snap_redirect_url TEXT,
          raw_notification JSONB,
          paid_at TIMESTAMPTZ,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
      await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_payment_transactions_user
        ON payment_transactions (clerk_user_id, created_at DESC);
      `);
      await pool.query(`
        CREATE TABLE IF NOT EXISTS clerk_ai_daily_usage (
          id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
          clerk_user_id TEXT NOT NULL,
          usage_date TEXT NOT NULL,
          used_count INTEGER NOT NULL DEFAULT 0,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          CONSTRAINT clerk_ai_daily_usage_user_date_unique UNIQUE (clerk_user_id, usage_date)
        );
      `);
      await pool.query(`
        CREATE TABLE IF NOT EXISTS lpk_student_records (
          id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
          clerk_user_id TEXT NOT NULL,
          clerk_org_id TEXT,
          student_name TEXT NOT NULL DEFAULT 'Siswa LPK',
          student_email TEXT NOT NULL DEFAULT '',
          item_type TEXT NOT NULL,
          item_id TEXT NOT NULL,
          submission_text TEXT,
          score INTEGER,
          feedback_sensei TEXT,
          graded_by TEXT,
          graded_at TIMESTAMPTZ,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          CONSTRAINT lpk_student_records_user_item_unique UNIQUE (clerk_user_id, item_id)
        );
      `);
      await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_lpk_records_org
        ON lpk_student_records (clerk_org_id);
      `);
      await pool.query(`
        CREATE TABLE IF NOT EXISTS lpk_certificates (
          id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
          clerk_user_id TEXT NOT NULL UNIQUE,
          clerk_org_id TEXT,
          lpk_name TEXT NOT NULL,
          lpk_city TEXT NOT NULL DEFAULT '',
          official_student_name TEXT NOT NULL,
          student_nis TEXT NOT NULL DEFAULT '',
          cohort_label TEXT NOT NULL DEFAULT '',
          certificate_number TEXT NOT NULL,
          director_name TEXT NOT NULL DEFAULT '',
          sensei_name TEXT NOT NULL DEFAULT '',
          issued_date TEXT NOT NULL DEFAULT '',
          published BOOLEAN NOT NULL DEFAULT FALSE,
          issued_by TEXT,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
      await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_lpk_certificates_org
        ON lpk_certificates (clerk_org_id);
      `);
      await pool.query(learningSchema);
      await pool.query(`
        CREATE TABLE IF NOT EXISTS cms_catalog_items (
          id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
          external_id TEXT NOT NULL UNIQUE,
          kind TEXT NOT NULL,
          jlpt_level INTEGER NOT NULL DEFAULT 5,
          title TEXT NOT NULL,
          payload JSONB NOT NULL DEFAULT '{}'::jsonb,
          is_published BOOLEAN NOT NULL DEFAULT TRUE,
          updated_by TEXT,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
      await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_cms_catalog_kind
        ON cms_catalog_items (kind, updated_at DESC);
      `);
      await pool.query(`
        CREATE TABLE IF NOT EXISTS question_bank (
          id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
          external_id TEXT NOT NULL UNIQUE,
          exam_type TEXT NOT NULL,
          section TEXT NOT NULL,
          pack_number INTEGER NOT NULL DEFAULT 1,
          sort_order INTEGER NOT NULL DEFAULT 0,
          payload JSONB NOT NULL DEFAULT '{}'::jsonb,
          is_published BOOLEAN NOT NULL DEFAULT TRUE,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
      await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_question_bank_exam_pack
        ON question_bank (exam_type, pack_number, sort_order)
        WHERE is_published = TRUE;
      `);
      await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_question_bank_exam_section
        ON question_bank (exam_type, section, sort_order)
        WHERE is_published = TRUE;
      `);
      await pool.query(`
        CREATE TABLE IF NOT EXISTS catalog_kotoba (
          id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
          external_id TEXT NOT NULL UNIQUE,
          jlpt_level SMALLINT NOT NULL,
          word TEXT NOT NULL,
          reading TEXT NOT NULL DEFAULT '',
          romaji TEXT NOT NULL DEFAULT '',
          pos_group TEXT NOT NULL DEFAULT 'other',
          search_text TEXT NOT NULL DEFAULT '',
          sort_order INTEGER NOT NULL DEFAULT 0,
          payload JSONB NOT NULL DEFAULT '{}'::jsonb,
          is_published BOOLEAN NOT NULL DEFAULT TRUE,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
      await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_catalog_kotoba_level_pos
        ON catalog_kotoba (jlpt_level, pos_group, sort_order)
        WHERE is_published = TRUE;
      `);
      await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_catalog_kotoba_level_sort
        ON catalog_kotoba (jlpt_level, sort_order)
        WHERE is_published = TRUE;
      `);
      await pool.query(`
        CREATE TABLE IF NOT EXISTS catalog_kanji (
          id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
          character TEXT NOT NULL UNIQUE,
          jlpt_level SMALLINT NOT NULL,
          stroke_count SMALLINT NOT NULL DEFAULT 0,
          search_text TEXT NOT NULL DEFAULT '',
          sort_order INTEGER NOT NULL DEFAULT 0,
          payload JSONB NOT NULL DEFAULT '{}'::jsonb,
          is_published BOOLEAN NOT NULL DEFAULT TRUE,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
      await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_catalog_kanji_level_sort
        ON catalog_kanji (jlpt_level, sort_order)
        WHERE is_published = TRUE;
      `);
    })().catch((err) => {
      globalThis.__aiSenseiPgSchemaReady = undefined;
      throw err;
    });
  }
  await globalThis.__aiSenseiPgSchemaReady;
}
