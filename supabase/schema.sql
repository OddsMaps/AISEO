-- ROAR client dashboard schema. Run once in Supabase: SQL Editor > New query > paste > Run.
-- Each client business is a workspace. Users see only the workspaces they belong to (row level security).

create table if not exists public.workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  domain text not null,
  location text,
  created_at timestamptz not null default now()
);

create table if not exists public.workspace_members (
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'viewer' check (role in ('admin', 'viewer')),
  created_at timestamptz not null default now(),
  primary key (workspace_id, user_id)
);

-- One row per scan run (daily). Engine and prompt detail live in jsonb until the scan engine settles.
create table if not exists public.scans (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  scanned_at timestamptz not null default now(),
  score int not null check (score between 0 and 100),
  share_of_voice numeric,
  engines jsonb not null default '[]',
  prompts jsonb not null default '[]',
  competitors jsonb not null default '[]',
  sources jsonb not null default '[]'
);
create index if not exists scans_workspace_time on public.scans (workspace_id, scanned_at desc);

create table if not exists public.actions (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  title text not null,
  area text,
  impact text check (impact in ('High', 'Medium', 'Low')),
  done boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.workspaces enable row level security;
alter table public.workspace_members enable row level security;
alter table public.scans enable row level security;
alter table public.actions enable row level security;

create or replace function public.is_member(ws uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.workspace_members m where m.workspace_id = ws and m.user_id = auth.uid());
$$;

drop policy if exists "members read workspace" on public.workspaces;
create policy "members read workspace" on public.workspaces for select using (public.is_member(id));
drop policy if exists "members read membership" on public.workspace_members;
create policy "members read membership" on public.workspace_members for select using (public.is_member(workspace_id));
drop policy if exists "members read scans" on public.scans;
create policy "members read scans" on public.scans for select using (public.is_member(workspace_id));
drop policy if exists "members read actions" on public.actions;
create policy "members read actions" on public.actions for select using (public.is_member(workspace_id));
-- Writes happen from the server with the service role key (scans, onboarding), so no write policies for clients.
