import { Pool } from "pg";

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
    })().catch((err) => {
      globalThis.__aiSenseiPgSchemaReady = undefined;
      throw err;
    });
  }
  await globalThis.__aiSenseiPgSchemaReady;
}
