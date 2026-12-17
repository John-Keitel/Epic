-- Member-scheduled gatherings that appear on /gatherings and the landing page.

create table public.gatherings (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 120),
  details text check (char_length(details) <= 2000),
  location text check (char_length(location) <= 120),
  starts_at timestamptz not null,
  is_removed boolean not null default false,
  removed_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index gatherings_starts_at_idx on public.gatherings (starts_at);
create index gatherings_author_idx on public.gatherings (author_id);

create trigger gatherings_touch before update on public.gatherings
  for each row execute function public.touch_updated_at();

alter table public.gatherings enable row level security;

-- The landing page is public, so upcoming gatherings are readable by visitors.
create policy "gatherings_select" on public.gatherings
  for select to anon, authenticated
  using (not is_removed);

create policy "gatherings_insert" on public.gatherings
  for insert to authenticated
  with check (
    author_id = auth.uid()
    and public.is_active_member()
  );

create policy "gatherings_update" on public.gatherings
  for update to authenticated
  using (author_id = auth.uid() or public.is_staff())
  with check (author_id = auth.uid() or public.is_staff());

create policy "gatherings_delete" on public.gatherings
  for delete to authenticated
  using (author_id = auth.uid() or public.is_staff());

grant select on public.gatherings to anon;
grant select, insert, update, delete on public.gatherings to authenticated;
grant all privileges on public.gatherings to service_role;
