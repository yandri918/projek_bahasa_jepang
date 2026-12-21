-- ============================================================================
-- AI Sensei — Initial PostgreSQL / Supabase Schema (v1.1 - Individual Focus)
-- Covers:
--   1. Identity & Individual Learning Goals (P2-ready for future LPK/orgs)
--   2. JLPT N5–N1 Reference Bank (Kanji + KanjiVG strokes, Vocab, Grammar)
--   3. Modular Catalog & No-Code Admin CMS (JLPT, JFT, SSW 1–2)
--   4. Sessions, Idempotent Attempts, Kanji Canvas Attempts & FSRS Cards
--   5. AI Sensei Conversations, Long-Term Memory, Budget Guard & SSW PDF Sources
--   6. Row Level Security (RLS) & Foreign Key Indexes
-- ============================================================================

create extension if not exists pgcrypto;
create extension if not exists pg_trgm;

create schema if not exists private;

-- ============================================================================
-- 1. IDENTITY & INDIVIDUAL PROFILES
-- ============================================================================

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '',
  role text not null default 'student'
    check (role in ('student', 'editor', 'reviewer', 'operator')),
  timezone text not null default 'Asia/Jakarta',
  daily_minutes smallint not null default 15
    check (daily_minutes in (5, 10, 15, 30, 45, 60)),
  xp_total integer not null default 0 check (xp_total >= 0),
  streak_days integer not null default 0 check (streak_days >= 0),
  last_active_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_goals (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  goal_type text not null check (goal_type in ('general', 'jlpt', 'jft', 'ssw')),
  target_level text not null default 'N5',
  target_ssw_field text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists user_goals_user_id_idx on public.user_goals (user_id);

-- Helper function for RLS role checks (non-exposed private schema)
create or replace function private.has_staff_role(allowed_roles text[])
returns boolean
language sql
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role = any (allowed_roles)
  );
$$;

revoke execute on function private.has_staff_role(text[]) from public, anon, authenticated, service_role;

-- ============================================================================
-- 2. JLPT N5–N1 REFERENCE BANK (KANJI + KANJIVG, VOCAB, GRAMMAR)
-- ============================================================================

create table if not exists public.kanji (
  id bigint generated always as identity primary key,
  character text not null unique,
  jlpt_level smallint not null check (jlpt_level between 1 and 5),
  grade smallint,
  stroke_count smallint not null check (stroke_count > 0),
  radical text,
  components text[] not null default '{}',
  onyomi text[] not null default '{}',
  kunyomi text[] not null default '{}',
  meanings_en text[] not null default '{}',
  meanings_id text[] not null default '{}',
  mnemonic_id text,
  similar_kanji text[] not null default '{}',
  -- Ordered KanjiVG stroke path data: [{"order": 1, "d": "M...", "type": "..."}]
  svg_viewbox text not null default '0 0 109 109',
  svg_paths jsonb not null default '[]'::jsonb,
  frequency_rank integer,
  source text not null default 'KANJIDIC2+KanjiVG',
  license text not null default 'CC BY-SA 3.0',
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists kanji_jlpt_level_idx on public.kanji (jlpt_level, stroke_count);
create index if not exists kanji_radical_idx on public.kanji (radical);
create index if not exists kanji_meanings_id_gin_idx on public.kanji using gin (meanings_id);

create table if not exists public.vocab (
  id bigint generated always as identity primary key,
  external_id text not null unique,
  jlpt_level smallint not null check (jlpt_level between 1 and 5),
  word text not null,
  reading text not null,
  romaji text,
  part_of_speech text[] not null default '{}',
  meanings_en text[] not null default '{}',
  meanings_id text[] not null default '{}',
  example_ja text,
  example_reading text,
  example_id text,
  audio_url text,
  source text not null default 'OpenJLPT/JMdict',
  license text not null default 'CC BY-SA 4.0',
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists vocab_jlpt_level_idx on public.vocab (jlpt_level);
create index if not exists vocab_word_trgm_idx on public.vocab using gin (word gin_trgm_ops);
create index if not exists vocab_reading_trgm_idx on public.vocab using gin (reading gin_trgm_ops);

create table if not exists public.vocab_kanji (
  vocab_id bigint not null references public.vocab (id) on delete cascade,
  kanji_id bigint not null references public.kanji (id) on delete cascade,
  primary key (vocab_id, kanji_id)
);

create index if not exists vocab_kanji_kanji_id_idx on public.vocab_kanji (kanji_id);

create table if not exists public.grammar_points (
  id bigint generated always as identity primary key,
  external_id text not null unique,
  jlpt_level smallint not null check (jlpt_level between 1 and 5),
  pattern text not null,
  formation text,
  politeness_level text not null default 'neutral'
    check (politeness_level in ('casual', 'neutral', 'polite', 'keigo', 'written')),
  meaning_en text not null default '',
  meaning_id text not null default '',
  explanation_id text not null default '',
  -- [{"ja": "...", "reading": "...", "id": "...", "en": "..."}]
  examples jsonb not null default '[]'::jsonb,
  confused_with text[] not null default '{}',
  source text not null default 'OpenJLPT',
  license text not null default 'CC BY-SA 4.0',
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists grammar_points_jlpt_level_idx on public.grammar_points (jlpt_level);
create index if not exists grammar_points_pattern_trgm_idx on public.grammar_points using gin (pattern gin_trgm_ops);

-- ============================================================================
-- 3. MODULAR CATALOG & NO-CODE ADMIN CMS (JLPT, JFT, SSW 1–2)
-- ============================================================================

create table if not exists public.tracks (
  id bigint generated always as identity primary key,
  code text not null unique check (code in ('jlpt', 'jft', 'ssw')),
  name text not null,
  description_id text not null default ''
);

create table if not exists public.levels (
  id bigint generated always as identity primary key,
  track_id bigint not null references public.tracks (id) on delete cascade,
  code text not null unique,
  name text not null,
  sort_order smallint not null default 0
);

create index if not exists levels_track_id_idx on public.levels (track_id);

create table if not exists public.offerings (
  id bigint generated always as identity primary key,
  level_id bigint not null references public.levels (id) on delete cascade,
  ssw_field text,
  official_url text,
  verified_at timestamptz,
  verified_by uuid references public.profiles (id) on delete set null,
  verification_status text not null default 'unverified'
    check (verification_status in ('unverified', 'verified', 'needs_review')),
  created_at timestamptz not null default now()
);

create index if not exists offerings_level_id_idx on public.offerings (level_id);
create index if not exists offerings_verified_by_idx on public.offerings (verified_by);

create table if not exists public.courses (
  id bigint generated always as identity primary key,
  offering_id bigint not null references public.offerings (id) on delete restrict,
  slug text not null unique,
  title text not null,
  description_id text not null default '',
  access_tier text not null default 'free'
    check (access_tier in ('free', 'premium', 'ssw1', 'pro', 'all_access')),
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists courses_offering_id_idx on public.courses (offering_id);

create table if not exists public.units (
  id bigint generated always as identity primary key,
  course_id bigint not null references public.courses (id) on delete cascade,
  code text not null,
  title text not null,
  communicative_goal text not null default '',
  sort_order smallint not null default 0,
  unique (course_id, code)
);

create index if not exists units_course_id_idx on public.units (course_id, sort_order);

create table if not exists public.lessons (
  id bigint generated always as identity primary key,
  unit_id bigint not null references public.units (id) on delete cascade,
  slug text not null unique,
  title text not null,
  sort_order smallint not null default 0
);

create index if not exists lessons_unit_id_idx on public.lessons (unit_id, sort_order);

create table if not exists public.lesson_versions (
  id bigint generated always as identity primary key,
  lesson_id bigint not null references public.lessons (id) on delete cascade,
  version_number integer not null check (version_number > 0),
  status text not null default 'draft'
    check (status in ('draft', 'in_review', 'approved', 'published', 'withdrawn')),
  blocks jsonb not null default '[]'::jsonb,
  source_citation text not null default '',
  license_info text not null default '',
  author_id uuid references public.profiles (id) on delete set null,
  reviewer_id uuid references public.profiles (id) on delete set null,
  published_at timestamptz,
  withdrawn_at timestamptz,
  withdrawn_reason text,
  created_at timestamptz not null default now(),
  unique (lesson_id, version_number),
  -- Author cannot self-approve their own draft
  check (reviewer_id is null or author_id is null or reviewer_id <> author_id)
);

create index if not exists lesson_versions_lesson_id_idx on public.lesson_versions (lesson_id, status);
create index if not exists lesson_versions_author_id_idx on public.lesson_versions (author_id);
create index if not exists lesson_versions_reviewer_id_idx on public.lesson_versions (reviewer_id);

create table if not exists public.concepts (
  id bigint generated always as identity primary key,
  code text not null unique,
  jlpt_level smallint check (jlpt_level between 1 and 5),
  title text not null,
  description_id text not null default ''
);

create table if not exists public.exercises (
  id bigint generated always as identity primary key,
  lesson_version_id bigint not null references public.lesson_versions (id) on delete cascade,
  external_id text not null,
  exercise_type text not null
    check (exercise_type in ('single_choice', 'multi_choice', 'fill_blank', 'kanji_write', 'dialog_prompt', 'rubric_task')),
  pool text not null default 'practice'
    check (pool in ('placement', 'practice', 'post_test', 'delayed_test')),
  prompt_ja text not null default '',
  prompt_id text not null default '',
  options jsonb not null default '[]'::jsonb,
  hint_id text,
  difficulty smallint not null default 1 check (difficulty between 1 and 5),
  points smallint not null default 10 check (points >= 0),
  sort_order smallint not null default 0,
  unique (lesson_version_id, external_id)
);

create index if not exists exercises_lesson_version_id_idx on public.exercises (lesson_version_id, pool, sort_order);

create table if not exists public.exercise_concepts (
  exercise_id bigint not null references public.exercises (id) on delete cascade,
  concept_id bigint not null references public.concepts (id) on delete cascade,
  primary key (exercise_id, concept_id)
);

create index if not exists exercise_concepts_concept_id_idx on public.exercise_concepts (concept_id);

-- Answer keys are isolated from client payloads and protected by RLS
create table if not exists public.answer_keys (
  exercise_id bigint primary key references public.exercises (id) on delete cascade,
  correct_answer jsonb not null,
  accepted_variants jsonb not null default '[]'::jsonb,
  explanation_id text not null default '',
  comparison_example_ja text,
  rubric jsonb
);

-- ============================================================================
-- 4. LEARNING SESSIONS, ATTEMPTS, KANJI CANVAS & FSRS
-- ============================================================================

create table if not exists public.sessions (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  lesson_version_id bigint references public.lesson_versions (id) on delete set null,
  session_mode text not null
    check (session_mode in ('5min', '15min', 'kanji_canvas', 'placement', 'post_test', 'delayed_test')),
  status text not null default 'in_progress'
    check (status in ('in_progress', 'completed', 'abandoned')),
  started_at timestamptz not null default now(),
  completed_at timestamptz
);

create index if not exists sessions_user_id_idx on public.sessions (user_id, started_at desc);
create index if not exists sessions_lesson_version_id_idx on public.sessions (lesson_version_id);

create table if not exists public.attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  session_id bigint not null references public.sessions (id) on delete cascade,
  exercise_id bigint not null references public.exercises (id) on delete restrict,
  client_event_id uuid not null,
  answer jsonb not null,
  hint_used boolean not null default false,
  is_correct boolean not null,
  score numeric(5,2) not null default 0,
  xp_delta integer not null default 0 check (xp_delta >= 0),
  created_at timestamptz not null default now(),
  unique (user_id, client_event_id)
);

create index if not exists attempts_user_id_idx on public.attempts (user_id, created_at desc);
create index if not exists attempts_session_id_idx on public.attempts (session_id);
create index if not exists attempts_exercise_id_idx on public.attempts (exercise_id);

create table if not exists public.kanji_attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  kanji_id bigint not null references public.kanji (id) on delete restrict,
  session_id bigint references public.sessions (id) on delete set null,
  client_event_id uuid not null,
  practice_mode text not null check (practice_mode in ('tracing', 'guided', 'recall')),
  stroke_count_drawn smallint not null check (stroke_count_drawn >= 0),
  stroke_accuracy numeric(5,2) not null check (stroke_accuracy between 0 and 100),
  -- Per-stroke evaluation summary from local KanjiVG matcher
  stroke_feedback jsonb not null default '[]'::jsonb,
  ai_feedback text,
  is_passed boolean not null,
  duration_ms integer check (duration_ms >= 0),
  created_at timestamptz not null default now(),
  unique (user_id, client_event_id)
);

create index if not exists kanji_attempts_user_id_idx on public.kanji_attempts (user_id, created_at desc);
create index if not exists kanji_attempts_kanji_id_idx on public.kanji_attempts (kanji_id);
create index if not exists kanji_attempts_session_id_idx on public.kanji_attempts (session_id);

create table if not exists public.user_concept_progress (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  concept_id bigint not null references public.concepts (id) on delete cascade,
  mastery_status text not null default 'learning'
    check (mastery_status in ('not_started', 'learning', 'emerging_mastery', 'mastered', 'needs_review')),
  correct_unassisted_count smallint not null default 0,
  distinct_sessions_count smallint not null default 0,
  delayed_check_due_at timestamptz,
  last_practiced_at timestamptz,
  updated_at timestamptz not null default now(),
  unique (user_id, concept_id)
);

create index if not exists user_concept_progress_concept_id_idx on public.user_concept_progress (concept_id);

create table if not exists public.review_cards (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  card_type text not null
    check (card_type in ('kanji_read', 'kanji_write', 'vocab', 'grammar', 'concept')),
  ref_id bigint not null,
  -- FSRS algorithm parameters
  stability numeric(10,4) not null default 0,
  difficulty numeric(10,4) not null default 5,
  elapsed_days integer not null default 0,
  scheduled_days integer not null default 0,
  reps integer not null default 0,
  lapses integer not null default 0,
  state smallint not null default 0 check (state between 0 and 3),
  due_at timestamptz not null default now(),
  last_review_at timestamptz,
  created_at timestamptz not null default now(),
  unique (user_id, card_type, ref_id)
);

create index if not exists review_cards_due_idx on public.review_cards (user_id, due_at);

-- ============================================================================
-- 5. AI SENSEI, MEMORY, BUDGET GUARD & SSW PDF PIPELINE
-- ============================================================================

create table if not exists public.conversations (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  lesson_id bigint references public.lessons (id) on delete set null,
  kanji_id bigint references public.kanji (id) on delete set null,
  context_type text not null default 'tutor'
    check (context_type in ('tutor', 'dialog', 'kanji_help')),
  created_at timestamptz not null default now()
);

create index if not exists conversations_user_id_idx on public.conversations (user_id, created_at desc);
create index if not exists conversations_lesson_id_idx on public.conversations (lesson_id);
create index if not exists conversations_kanji_id_idx on public.conversations (kanji_id);

create table if not exists public.messages (
  id bigint generated always as identity primary key,
  conversation_id bigint not null references public.conversations (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  request_id uuid not null,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  structured_payload jsonb,
  source_ids text[] not null default '{}',
  created_at timestamptz not null default now(),
  unique (user_id, request_id, role)
);

create index if not exists messages_conversation_id_idx on public.messages (conversation_id, created_at asc);
create index if not exists messages_user_id_idx on public.messages (user_id);

create table if not exists public.user_memories (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  memory_type text not null check (memory_type in ('concept_weakness', 'kanji_confusion', 'preference')),
  ref_key text not null,
  summary_id text not null,
  evidence_attempt_ids bigint[] not null default '{}',
  error_count smallint not null default 0,
  resolved_correct_count smallint not null default 0,
  confidence numeric(4,3) not null default 0.500 check (confidence between 0 and 1),
  is_active boolean not null default true,
  updated_at timestamptz not null default now(),
  unique (user_id, memory_type, ref_key)
);

create index if not exists user_memories_user_active_idx on public.user_memories (user_id) where is_active = true;

create table if not exists public.usage_events (
  id bigint generated always as identity primary key,
  user_id uuid references public.profiles (id) on delete set null,
  request_id uuid not null,
  call_index smallint not null default 1 check (call_index > 0),
  provider text not null,
  model text not null,
  input_tokens integer not null default 0 check (input_tokens >= 0),
  output_tokens integer not null default 0 check (output_tokens >= 0),
  cost_idr numeric(12,2) not null default 0 check (cost_idr >= 0),
  latency_ms integer check (latency_ms >= 0),
  created_at timestamptz not null default now(),
  unique (request_id, call_index)
);

create index if not exists usage_events_created_at_idx on public.usage_events (created_at desc);
create index if not exists usage_events_user_id_idx on public.usage_events (user_id);

-- P1: SSW PDF Source Pipeline
create table if not exists public.source_documents (
  id bigint generated always as identity primary key,
  title text not null,
  publisher text not null default '',
  edition text not null default '',
  language text not null default 'ja',
  file_hash text not null unique,
  storage_path text not null,
  license_proof text not null default '',
  ssw_level text check (ssw_level in ('SSW-1', 'SSW-2', 'JLPT', 'JFT')),
  ssw_field text,
  status text not null default 'uploaded'
    check (status in ('uploaded', 'processing', 'needs_classification', 'ready', 'failed', 'superseded')),
  uploaded_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists source_documents_uploaded_by_idx on public.source_documents (uploaded_by);

create table if not exists public.content_reports (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  target_type text not null check (target_type in ('exercise', 'kanji', 'vocab', 'grammar', 'ai_message')),
  target_id bigint not null,
  reason text not null,
  status text not null default 'received'
    check (status in ('received', 'reviewing', 'fixed', 'closed')),
  resolution_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists content_reports_user_id_idx on public.content_reports (user_id);
create index if not exists content_reports_status_idx on public.content_reports (status);

create table if not exists public.audit_events (
  id bigint generated always as identity primary key,
  actor_id uuid references public.profiles (id) on delete set null,
  action text not null,
  target_table text not null,
  target_id text not null,
  reason text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists audit_events_actor_id_idx on public.audit_events (actor_id);
create index if not exists audit_events_created_at_idx on public.audit_events (created_at desc);

-- ============================================================================
-- 6. ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

-- Enable RLS on every table in public schema
alter table public.profiles enable row level security;
alter table public.user_goals enable row level security;
alter table public.kanji enable row level security;
alter table public.vocab enable row level security;
alter table public.vocab_kanji enable row level security;
alter table public.grammar_points enable row level security;
alter table public.tracks enable row level security;
alter table public.levels enable row level security;
alter table public.offerings enable row level security;
alter table public.courses enable row level security;
alter table public.units enable row level security;
alter table public.lessons enable row level security;
alter table public.lesson_versions enable row level security;
alter table public.concepts enable row level security;
alter table public.exercises enable row level security;
alter table public.exercise_concepts enable row level security;
alter table public.answer_keys enable row level security;
alter table public.sessions enable row level security;
alter table public.attempts enable row level security;
alter table public.kanji_attempts enable row level security;
alter table public.user_concept_progress enable row level security;
alter table public.review_cards enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.user_memories enable row level security;
alter table public.usage_events enable row level security;
alter table public.source_documents enable row level security;
alter table public.content_reports enable row level security;
alter table public.audit_events enable row level security;

-- User-owned tables: strictly scoped to (select auth.uid())
create policy profiles_select_own on public.profiles
  for select to authenticated using (id = (select auth.uid()));
create policy profiles_update_own on public.profiles
  for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

create policy user_goals_all_own on public.user_goals
  for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

create policy sessions_all_own on public.sessions
  for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

create policy attempts_select_own on public.attempts
  for select to authenticated using (user_id = (select auth.uid()));

create policy kanji_attempts_all_own on public.kanji_attempts
  for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

create policy user_concept_progress_select_own on public.user_concept_progress
  for select to authenticated using (user_id = (select auth.uid()));

create policy review_cards_all_own on public.review_cards
  for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

create policy conversations_all_own on public.conversations
  for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

create policy messages_select_own on public.messages
  for select to authenticated using (user_id = (select auth.uid()));

create policy user_memories_all_own on public.user_memories
  for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

create policy content_reports_select_insert_own on public.content_reports
  for select to authenticated using (user_id = (select auth.uid()));
create policy content_reports_insert_own on public.content_reports
  for insert to authenticated with check (user_id = (select auth.uid()));

-- Published JLPT reference & catalog tables: readable by authenticated users
create policy kanji_read_published on public.kanji
  for select to authenticated using (is_published = true);

create policy vocab_read_published on public.vocab
  for select to authenticated using (is_published = true);

create policy vocab_kanji_read_all on public.vocab_kanji
  for select to authenticated using (true);

create policy grammar_points_read_published on public.grammar_points
  for select to authenticated using (is_published = true);

create policy tracks_read_all on public.tracks
  for select to authenticated using (true);

create policy levels_read_all on public.levels
  for select to authenticated using (true);

create policy offerings_read_verified on public.offerings
  for select to authenticated using (verification_status = 'verified' or ssw_field is null);

create policy courses_read_published on public.courses
  for select to authenticated using (is_published = true);

create policy units_read_all on public.units
  for select to authenticated using (true);

create policy lessons_read_all on public.lessons
  for select to authenticated using (true);

create policy lesson_versions_read_published on public.lesson_versions
  for select to authenticated using (status = 'published');

create policy concepts_read_all on public.concepts
  for select to authenticated using (true);

create policy exercises_read_published on public.exercises
  for select to authenticated using (
    exists (
      select 1 from public.lesson_versions lv
      where lv.id = exercises.lesson_version_id
        and lv.status = 'published'
    )
  );

create policy exercise_concepts_read_all on public.exercise_concepts
  for select to authenticated using (true);

-- NOTE:
-- public.answer_keys, public.usage_events, public.source_documents, and
-- public.audit_events intentionally have NO authenticated/anon SELECT policies.
-- They are accessed exclusively via the FastAPI backend using service_role
-- after explicit server-side authorization checks.

-- ============================================================================
-- 7. SEED BASE TRACKS & JLPT/JFT/SSW LEVELS
-- ============================================================================

insert into public.tracks (code, name, description_id) values
  ('jlpt', 'JLPT', 'Jalur persiapan ujian kemampuan bahasa Jepang N5 hingga N1'),
  ('jft', 'JFT-Basic', 'Jalur bahasa Jepang praktis untuk kehidupan sehari-hari'),
  ('ssw', 'SSW (Tokutei Ginou)', 'Jalur kompetensi kerja di Jepang SSW 1 dan SSW 2 per bidang')
on conflict (code) do nothing;

insert into public.levels (track_id, code, name, sort_order)
select t.id, v.code, v.name, v.sort_order
from public.tracks t
join (values
  ('jlpt', 'N5', 'JLPT N5 (Dasar)', 1),
  ('jlpt', 'N4', 'JLPT N4 (Pra-Menengah)', 2),
  ('jlpt', 'N3', 'JLPT N3 (Menengah)', 3),
  ('jlpt', 'N2', 'JLPT N2 (Menengah Atas)', 4),
  ('jlpt', 'N1', 'JLPT N1 (Mahir)', 5),
  ('jft',  'JFT-A2', 'JFT-Basic A2', 1),
  ('ssw',  'SSW-1', 'Tokutei Ginou 1', 1),
  ('ssw',  'SSW-2', 'Tokutei Ginou 2', 2)
) as v(track_code, code, name, sort_order) on t.code = v.track_code
on conflict (code) do nothing;
