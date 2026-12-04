-- Run this script once in Supabase Dashboard -> SQL Editor
-- 1) Create table for public CV / Portfolio JSON
create table if not exists public.portfolio_data (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- 2) Enable Row Level Security
alter table public.portfolio_data enable row level security;

-- 3) Public read access (so all visitors see your CV and photo)
drop policy if exists "Public can read portfolio data" on public.portfolio_data;
create policy "Public can read portfolio data"
  on public.portfolio_data
  for select
  to anon, authenticated
  using (true);

-- 4) Admin-only write access (only nassphn@gmail.com)
drop policy if exists "Admin can insert portfolio data" on public.portfolio_data;
create policy "Admin can insert portfolio data"
  on public.portfolio_data
  for insert
  to authenticated
  with check (lower(auth.jwt() ->> 'email') = 'nassphn@gmail.com');

drop policy if exists "Admin can update portfolio data" on public.portfolio_data;
create policy "Admin can update portfolio data"
  on public.portfolio_data
  for update
  to authenticated
  using (lower(auth.jwt() ->> 'email') = 'nassphn@gmail.com')
  with check (lower(auth.jwt() ->> 'email') = 'nassphn@gmail.com');

drop policy if exists "Admin can delete portfolio data" on public.portfolio_data;
create policy "Admin can delete portfolio data"
  on public.portfolio_data
  for delete
  to authenticated
  using (lower(auth.jwt() ->> 'email') = 'nassphn@gmail.com');

-- 5) Public storage bucket for profile photo
insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can view portfolio media" on storage.objects;
create policy "Public can view portfolio media"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'portfolio-media');

drop policy if exists "Admin can upload portfolio media" on storage.objects;
create policy "Admin can upload portfolio media"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'portfolio-media'
    and lower(auth.jwt() ->> 'email') = 'nassphn@gmail.com'
  );

drop policy if exists "Admin can update portfolio media" on storage.objects;
create policy "Admin can update portfolio media"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'portfolio-media'
    and lower(auth.jwt() ->> 'email') = 'nassphn@gmail.com'
  );

drop policy if exists "Admin can delete portfolio media" on storage.objects;
create policy "Admin can delete portfolio media"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'portfolio-media'
    and lower(auth.jwt() ->> 'email') = 'nassphn@gmail.com'
  );
