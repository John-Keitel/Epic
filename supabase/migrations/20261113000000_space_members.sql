-- Space membership — lets members follow the rooms they care about, the same
-- way you join a subreddit or follow a page.

create table public.space_members (
  space_id uuid not null references public.spaces (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (space_id, user_id)
);

create index space_members_user_idx on public.space_members (user_id);
create index space_members_space_idx on public.space_members (space_id, created_at desc);

alter table public.space_members enable row level security;

create policy "space_members_select" on public.space_members
  for select to authenticated
  using (public.is_active_member() or public.is_staff());

create policy "space_members_insert" on public.space_members
  for insert to authenticated
  with check (user_id = auth.uid() and public.is_active_member());

create policy "space_members_delete" on public.space_members
  for delete to authenticated
  using (user_id = auth.uid());

-- Treat everyone who has already posted in a space as a founding member.
insert into public.space_members (space_id, user_id)
select distinct space_id, author_id
from public.posts
where is_removed = false
on conflict do nothing;
