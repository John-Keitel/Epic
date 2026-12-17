-- Picture attachments for posts and replies, stored privately in Supabase Storage.

alter table public.posts
  add column image_paths text[] not null default '{}'::text[],
  add constraint posts_image_paths_limit check (cardinality(image_paths) <= 4);

alter table public.comments
  add column image_paths text[] not null default '{}'::text[],
  add constraint comments_image_paths_limit check (cardinality(image_paths) <= 4);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'post-images',
  'post-images',
  false,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy "post_images_insert_own"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'post-images'
    and (storage.foldername(name))[1] = auth.uid()::text
    and public.is_active_member()
  );

create policy "post_images_select_members"
  on storage.objects
  for select
  to authenticated
  using (
    bucket_id = 'post-images'
    and public.is_active_member()
  );

create policy "post_images_delete_own"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'post-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
