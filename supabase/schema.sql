-- VaultPlay schema for Supabase project RAzy. Run once in SQL editor / Management API.
create table if not exists public.vaultplay_playlists (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid(),
  name text not null check (char_length(name) between 1 and 80),
  created_at timestamptz not null default now()
);
create table if not exists public.vaultplay_videos (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid(),
  playlist_id uuid references public.vaultplay_playlists(id) on delete set null,
  title text not null check (char_length(title) between 1 and 120),
  storage_path text not null,
  size_bytes bigint not null default 0,
  mime_type text,
  created_at timestamptz not null default now()
);
alter table public.vaultplay_playlists enable row level security;
alter table public.vaultplay_videos enable row level security;
drop policy if exists "own playlists" on public.vaultplay_playlists;
create policy "own playlists" on public.vaultplay_playlists
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
drop policy if exists "own videos" on public.vaultplay_videos;
create policy "own videos" on public.vaultplay_videos
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
insert into storage.buckets (id, name, public)
values ('vaultplay-videos', 'vaultplay-videos', false)
on conflict (id) do nothing;
drop policy if exists "own files read" on storage.objects;
create policy "own files read" on storage.objects for select
  using (bucket_id = 'vaultplay-videos' and auth.uid()::text = (storage.foldername(name))[1]);
drop policy if exists "own files write" on storage.objects;
create policy "own files write" on storage.objects for insert
  with check (bucket_id = 'vaultplay-videos' and auth.uid()::text = (storage.foldername(name))[1]);
drop policy if exists "own files delete" on storage.objects;
create policy "own files delete" on storage.objects for delete
  using (bucket_id = 'vaultplay-videos' and auth.uid()::text = (storage.foldername(name))[1]);
