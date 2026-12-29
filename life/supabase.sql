-- Espace partagé Israella Life / Daniel Life
create table if not exists public.space_items (
  id uuid primary key default gen_random_uuid(),
  space text not null,
  type text not null,          -- 'note' (mur) ou 'rdv' (rendez-vous)
  kind text,                   -- mot, pensee, rappel, verset
  author text not null,        -- 'I' (Israella) ou 'D' (Daniel)
  text text not null,
  date date,
  created_at timestamptz not null default now()
);
alter table public.space_items enable row level security;
create policy "lecture espace" on public.space_items for select using (space = 'israella-daniel');
create policy "ajout espace" on public.space_items for insert with check (space = 'israella-daniel');
create policy "suppression espace" on public.space_items for delete using (space = 'israella-daniel');
