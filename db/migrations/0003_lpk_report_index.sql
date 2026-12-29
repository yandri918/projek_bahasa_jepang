-- Run outside a transaction after the application has initialized LPK tables.
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_lpk_records_org_id_desc
  ON lpk_student_records (clerk_org_id, id DESC);
