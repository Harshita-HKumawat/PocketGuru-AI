-- Demo-only: run in Supabase SQL editor. Open RLS for hackathon speed (NOT production).
create table if not exists public.pg_transactions (
  id uuid primary key default gen_random_uuid(),
  clerk_id text not null,
  title text not null,
  amount double precision not null,
  type text not null,
  category text not null,
  date timestamptz not null,
  created_at timestamptz default now()
);

create table if not exists public.pg_goals (
  id uuid primary key default gen_random_uuid(),
  clerk_id text not null,
  title text not null,
  target_amount double precision not null,
  current_amount double precision default 0,
  deadline timestamptz,
  created_at timestamptz default now()
);

alter table public.pg_transactions enable row level security;
alter table public.pg_goals enable row level security;

create policy "hackathon_allow_all_tx" on public.pg_transactions for all using (true) with check (true);
create policy "hackathon_allow_all_goals" on public.pg_goals for all using (true) with check (true);
