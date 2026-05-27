-- FocusGym AI - Database Schema
-- Run this SQL in your Supabase SQL Editor

create table if not exists rutinas (
  id bigint generated always as identity primary key,
  ejercicio text not null,
  series int not null,
  repeticiones int not null,
  objetivo text not null,
  created_at timestamp default now()
);

-- Enable Row Level Security
alter table rutinas enable row level security;

-- Allow anonymous read access
create policy "Allow anonymous select"
  on rutinas for select
  to anon
  using (true);

-- Allow anonymous insert
create policy "Allow anonymous insert"
  on rutinas for insert
  to anon
  with check (true);

-- Allow anonymous delete
create policy "Allow anonymous delete"
  on rutinas for delete
  to anon
  using (true);
