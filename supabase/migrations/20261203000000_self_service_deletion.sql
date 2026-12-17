create or replace function public.guard_post_flags()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_staff() then
    if new.is_removed <> old.is_removed then
      raise exception 'Only moderators can change moderation flags';
    end if;
    if new.removed_by is distinct from old.removed_by
       and not (
         new.removed_by is null
         and coalesce(old.removed_by = auth.uid(), false)
       ) then
      raise exception 'Only moderators can change moderation flags';
    end if;
  end if;
  return new;
end;
$$;

create or replace function public.guard_comment_flags()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_staff() then
    if new.is_removed <> old.is_removed then
      raise exception 'Only moderators can change moderation flags';
    end if;
    if new.removed_by is distinct from old.removed_by
       and not (
         new.removed_by is null
         and coalesce(old.removed_by = auth.uid(), false)
       ) then
      raise exception 'Only moderators can change moderation flags';
    end if;
  end if;
  return new;
end;
$$;

create or replace function public.delete_own_account()
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'Not authenticated';
  end if;

  update public.posts set removed_by = null where removed_by = uid;
  update public.comments set removed_by = null where removed_by = uid;
  update public.reports set handled_by = null where handled_by = uid;

  delete from auth.users where id = uid;
end;
$$;

revoke all on function public.delete_own_account() from public;
revoke all on function public.delete_own_account() from anon;
grant execute on function public.delete_own_account() to authenticated;
