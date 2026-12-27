// Run after the existing LPK tables are provisioned. The scoped indexes precede
// removal of legacy single-account uniqueness. All existing rows are preserved.
export const learningSchema = `CREATE TABLE IF NOT EXISTS learning_receipts (
  owner_id TEXT NOT NULL, op_id TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY(owner_id, op_id)
);
CREATE TABLE IF NOT EXISTS lpk_quiz_versions (
  id UUID PRIMARY KEY, clerk_user_id TEXT NOT NULL, clerk_org_id TEXT,
  item_id TEXT NOT NULL, quiz JSONB NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
ALTER TABLE lpk_student_records ADD COLUMN IF NOT EXISTS quiz_version TEXT;
ALTER TABLE lpk_student_records ADD COLUMN IF NOT EXISTS answers JSONB;
CREATE UNIQUE INDEX IF NOT EXISTS lpk_record_scope
  ON lpk_student_records (clerk_user_id, (COALESCE(clerk_org_id,'')), item_id);
CREATE UNIQUE INDEX IF NOT EXISTS lpk_certificate_scope
  ON lpk_certificates (clerk_user_id, (COALESCE(clerk_org_id,'')));
CREATE INDEX IF NOT EXISTS lpk_org_page ON lpk_student_records(clerk_org_id,id DESC);
ALTER TABLE lpk_student_records DROP CONSTRAINT IF EXISTS lpk_student_records_user_item_unique;
ALTER TABLE lpk_certificates DROP CONSTRAINT IF EXISTS lpk_certificates_clerk_user_id_key;`;
