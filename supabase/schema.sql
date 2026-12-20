-- BuildMitra Enquiries Table for Supabase (PostgreSQL)
-- Run this SQL in your Supabase Dashboard -> SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  reference_code text unique not null,
  source text not null default 'form' check (source in ('form', 'chatbot', 'contact')),
  service_type text not null check (service_type in ('website', 'app', 'general')),
  category text not null,
  project_name text not null default '',
  description text not null,
  budget text not null default '',
  timeline text not null default '',
  customer_name text not null,
  email text not null default '',
  phone text not null default '',
  status text not null default 'new' check (status in ('new', 'contacted', 'in_progress', 'completed')),
  admin_notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Keep updated_at current on every update
create or replace function public.handle_enquiries_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_enquiries_updated_at on public.enquiries;
create trigger set_enquiries_updated_at
  before update on public.enquiries
  for each row
  execute function public.handle_enquiries_updated_at();

-- Enable Row Level Security (RLS)
-- All reads/writes go securely through Next.js API routes using the service_role key.
alter table public.enquiries enable row level security;

-- Helpful index for admin dashboard sorting & filtering
create index if not exists idx_enquiries_status on public.enquiries(status);
create index if not exists idx_enquiries_created_at on public.enquiries(created_at desc);
