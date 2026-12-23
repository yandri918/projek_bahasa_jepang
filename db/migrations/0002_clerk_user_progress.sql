-- Migration 0002: Per-account Clerk progress storage & future-ready subscription table
-- Run this in Supabase Dashboard -> SQL Editor

create table if not exists public.clerk_user_progress (
  id bigint generated always as identity primary key,
  clerk_user_id text not null,
  progress_key text not null,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint clerk_user_progress_user_key_unique unique (clerk_user_id, progress_key)
);

-- RLS enabled with no public/anon policies: accessed strictly via server-side API
-- (/api/user/progress) after verifying Clerk session with auth().
alter table public.clerk_user_progress enable row level security;

-- Future-ready subscription table for Midtrans / Xendit Indonesian payments
create table if not exists public.clerk_subscriptions (
  id bigint generated always as identity primary key,
  clerk_user_id text not null unique,
  plan text not null default 'free',
  status text not null default 'inactive',
  provider text,
  provider_order_id text,
  expires_at timestamptz,
  updated_at timestamptz not null default now()
);

alter table public.clerk_subscriptions enable row level security;
