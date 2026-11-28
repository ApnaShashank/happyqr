-- HappyQR Supabase Postgres Schema
-- Run this in your Supabase project SQL Editor

create extension if not exists pgcrypto;

-- 1. Users table
create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  name text,
  password_hash text,
  plan text not null default 'free' check (plan in ('free', 'pro')),
  is_blocked boolean not null default false,
  created_at timestamptz not null default now(),
  last_active_at timestamptz not null default now()
);

create index if not exists idx_users_email on public.users(email);
create index if not exists idx_users_created_at on public.users(created_at desc);

-- 2. Events table (generations, downloads, uploads, auth)
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  anon_id text,
  type text not null check (
    type in (
      'page_view',
      'generate_single',
      'generate_bulk',
      'generate_poster',
      'download_png',
      'download_svg',
      'download_pdf',
      'upload_file',
      'signup',
      'login'
    )
  ),
  qr_type text,
  meta jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_events_created_at on public.events(created_at desc);
create index if not exists idx_events_type on public.events(type);
create index if not exists idx_events_user_id on public.events(user_id);
create index if not exists idx_events_anon_id on public.events(anon_id);

-- 3. Settings table (dynamic limits + feature flags)
create table if not exists public.settings (
  key text primary key,
  value jsonb not null
);

insert into public.settings (key, value)
values
  (
    'limits',
    '{
      "anon": { "single": 3, "bulk": 0, "poster": 0, "uploads": 0 },
      "free": { "single": 10, "bulk": 5, "poster": 2, "uploads": 3 },
      "pro":  { "single": 100, "bulk": 100, "poster": 10, "uploads": 25 }
    }'::jsonb
  ),
  (
    'features',
    '{
      "bulk_enabled": true,
      "poster_enabled": true,
      "uploads_enabled": true,
      "signups_enabled": true
    }'::jsonb
  )
on conflict (key) do nothing;

-- 4. Contact messages table
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_contact_messages_created_at on public.contact_messages(created_at desc);
