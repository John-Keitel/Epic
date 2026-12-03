-- The hosted project uses restrictive default privileges for tables created by
-- the postgres role, so migrations must grant the API roles access explicitly.
-- Row Level Security still decides which rows each role can see or change.

grant usage on schema public to anon, authenticated, service_role;

-- Signed-in members can participate; RLS narrows this to their own data.
grant select, insert, update, delete on
  public.spaces,
  public.posts,
  public.comments,
  public.reactions,
  public.notifications,
  public.reports,
  public.moderation_actions,
  public.blocked_members,
  public.terms_acceptance,
  public.audit_events,
  public.space_members
to authenticated;

-- profiles keeps its column-level select grants so optional fields stay hidden.
grant insert, update on public.profiles to authenticated;

-- Public pages may list active spaces.
grant select on public.spaces to anon;

-- Service tooling can read and administer everything.
grant all privileges on all tables in schema public to service_role;
grant all privileges on all sequences in schema public to service_role;

grant execute on all functions in schema public to anon, authenticated, service_role;

-- Keep the same access pattern for tables added later.
alter default privileges for role postgres in schema public
  grant select, insert, update, delete on tables to authenticated;
alter default privileges for role postgres in schema public
  grant all on tables to service_role;
alter default privileges for role postgres in schema public
  grant select on tables to anon;
alter default privileges for role postgres in schema public
  grant execute on functions to anon, authenticated, service_role;
