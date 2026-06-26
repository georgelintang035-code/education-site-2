-- ============================================================================
-- Teacher Studio — Database setup
-- Run this in your Supabase project: SQL Editor → New query → paste → Run.
-- It creates the tables for accounts, saved resources, folders, and teams,
-- and sets Row-Level Security so each teacher only sees their own data.
-- ============================================================================

-- ── Extensions ──────────────────────────────────────────────────────────────
create extension if not exists "pgcrypto";   -- for gen_random_uuid()

-- ── 1. profiles ─────────────────────────────────────────────────────────────
-- One row per teacher. Linked to Supabase Auth's auth.users table.
create table if not exists public.profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  email        text,
  display_name text,
  school       text,
  plan         text not null default 'free',   -- free | pro | max
  created_at   timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Profiles are viewable by their owner"
  on public.profiles for select using (auth.uid() = id);
create policy "Users can insert their own profile"
  on public.profiles for insert with check (auth.uid() = id);
create policy "Users can update their own profile"
  on public.profiles for update using (auth.uid() = id);

-- Auto-create a profile row whenever a new auth user signs up.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, display_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', new.email));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ── 2. folders ──────────────────────────────────────────────────────────────
create table if not exists public.folders (
  id         uuid primary key default gen_random_uuid(),
  owner_id   uuid not null references public.profiles(id) on delete cascade,
  name       text not null,
  created_at timestamptz not null default now()
);

alter table public.folders enable row level security;

create policy "Folders are owned by their creator"
  on public.folders for all
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

-- ── 3. resources ────────────────────────────────────────────────────────────
-- One row per generated pack (single lesson, lesson series, or activity sheet).
create table if not exists public.resources (
  id            uuid primary key default gen_random_uuid(),
  owner_id      uuid not null references public.profiles(id) on delete cascade,
  title         text not null,
  type          text not null default 'series',   -- lesson | series | activity_sheet
  subject       text,
  year_levels   text[],                            -- e.g. {'Year 3','Year 4'}
  framework     text default 'acara',              -- acara | pyp | myp | none
  topic         text,
  content       jsonb not null,                    -- the full generated pack JSON
  thumbnail_url text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

alter table public.resources enable row level security;

create policy "Resources are owned by their creator"
  on public.resources for all
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

create index if not exists resources_owner_idx on public.resources(owner_id);
create index if not exists resources_type_idx  on public.resources(type);

-- Keep updated_at fresh on edits.
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;

drop trigger if exists resources_touch on public.resources;
create trigger resources_touch
  before update on public.resources
  for each row execute function public.touch_updated_at();

-- ── 4. resource_folders (many-to-many) ──────────────────────────────────────
create table if not exists public.resource_folders (
  resource_id uuid not null references public.resources(id) on delete cascade,
  folder_id   uuid not null references public.folders(id)   on delete cascade,
  primary key (resource_id, folder_id)
);

alter table public.resource_folders enable row level security;

create policy "Links are visible if you own the resource"
  on public.resource_folders for all
  using (
    exists (select 1 from public.resources r
            where r.id = resource_id and r.owner_id = auth.uid())
  )
  with check (
    exists (select 1 from public.resources r
            where r.id = resource_id and r.owner_id = auth.uid())
  );

-- ── 5. teams & team_members (optional — Stage 7) ────────────────────────────
create table if not exists public.teams (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  owner_id   uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.team_members (
  team_id uuid not null references public.teams(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role    text not null default 'member',   -- owner | member
  primary key (team_id, user_id)
);

alter table public.teams enable row level security;
alter table public.team_members enable row level security;

create policy "Team members can see their teams"
  on public.teams for select
  using (
    auth.uid() = owner_id
    or exists (select 1 from public.team_members m
               where m.team_id = id and m.user_id = auth.uid())
  );
create policy "Team owners manage their teams"
  on public.teams for all
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

create policy "Members can see their memberships"
  on public.team_members for select using (auth.uid() = user_id
    or exists (select 1 from public.teams t where t.id = team_id and t.owner_id = auth.uid()));
create policy "Team owners manage memberships"
  on public.team_members for all
  using (exists (select 1 from public.teams t where t.id = team_id and t.owner_id = auth.uid()))
  with check (exists (select 1 from public.teams t where t.id = team_id and t.owner_id = auth.uid()));

-- ============================================================================
-- Done. Next: turn on an Auth provider (Authentication → Providers →
-- Email or Google). New sign-ups will get a profile row automatically.
-- ============================================================================
