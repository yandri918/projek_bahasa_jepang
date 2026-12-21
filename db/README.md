# Database AI Sensei (Supabase / PostgreSQL)

Folder ini berisi migrasi skema database dan skrip *seeder* untuk bank data **JLPT N5–N1** + **urutan goresan KanjiVG** (untuk Canvas Belajar Kanji).

## 1. Menjalankan Migrasi Skema

File migrasi utama: `db/migrations/0001_initial_schema.sql`

Mencakup:
- **Identitas Individu**: `profiles`, `user_goals` (siap diperluas ke LPK/kelas di P2).
- **Bank JLPT N5–N1**: `kanji` (termasuk `svg_paths` KanjiVG), `vocab`, `vocab_kanji`, `grammar_points`.
- **Katalog & Admin Tanpa Coding**: `tracks`, `levels`, `offerings`, `courses`, `units`, `lessons`, `lesson_versions`, `concepts`, `exercises`, `answer_keys` (terisolasi dari klien via RLS).
- **Pembelajaran, Canvas Kanji & FSRS**: `sessions`, `attempts`, `kanji_attempts`, `user_concept_progress`, `review_cards`.
- **AI Sensei & Pipeline SSW**: `conversations`, `messages`, `user_memories`, `usage_events`, `source_documents`, `content_reports`, `audit_events`.

Cara menjalankan di Supabase:
1. Buka **Supabase Dashboard → SQL Editor**.
2. Salin & jalankan seluruh isi `db/migrations/0001_initial_schema.sql` (atau gunakan Supabase CLI `supabase db push`).

## 2. Mengisi Data JLPT N5–N1 + KanjiVG

Skrip `db/seeds/seed_jlpt.mjs` berjalan langsung dengan **Node.js ≥ 18** tanpa perlu instalasi `npm` tambahan.

### Opsi A — Hasilkan file SQL (Aman untuk dicek dulu)
Uji sampel cepat (5 kanji + 5 kosakata N5):
```powershell
node db/seeds/seed_jlpt.mjs --levels 5 --limit 5 --output-sql db/seeds/sample_n5_seed.sql
```

Hasilkan paket lengkap **JLPT N5–N1**:
```powershell
node db/seeds/seed_jlpt.mjs --levels 5,4,3,2,1 --output-sql db/seeds/jlpt_n5_n1_seed.sql
```

Lalu jalankan file `.sql` hasil generate di Supabase SQL Editor atau `psql`.

### Opsi B — Upsert Langsung ke Supabase (via Environment Variables)
Jangan pernah menuliskan kunci rahasia di dalam kode. Gunakan variabel lingkungan:
```powershell
$env:SUPABASE_URL="https://<project-ref>.supabase.co"
$env:SUPABASE_SERVICE_ROLE_KEY="<service-role-key>"
node db/seeds/seed_jlpt.mjs --levels 5,4,3,2,1 --supabase
```

## Lisensi Data Sumber
- **KANJIDIC2 / JMdict** (via `kanjiapi.dev` & `jlpt-vocab-api`): CC BY-SA 4.0 (EDRDG)
- **KanjiVG**: CC BY-SA 3.0 (Ulrich Apel)
