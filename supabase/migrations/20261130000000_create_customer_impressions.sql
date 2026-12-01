-- MIRALL Customer Impressions
-- Creates the customer_impressions table, indexes, RLS policies, column-level
-- privileges, and the public approved_customer_impressions view (omitting reviewer_email).

create table if not exists public.customer_impressions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  product_handle text not null check (char_length(trim(product_handle)) > 0),
  reviewer_name text not null check (char_length(trim(reviewer_name)) between 1 and 120),
  reviewer_email text not null check (
    char_length(trim(reviewer_email)) between 3 and 254
    and position('@' in reviewer_email) > 1
  ),
  rating int2 not null check (rating >= 1 and rating <= 5),
  longevity text check (longevity is null or char_length(trim(longevity)) <= 80),
  sillage text check (sillage is null or char_length(trim(sillage)) <= 80),
  impression_title text check (impression_title is null or char_length(trim(impression_title)) <= 160),
  impression_body text not null check (char_length(trim(impression_body)) between 1 and 4000),
  verified_buyer boolean not null default false,
  approved boolean not null default false
);

-- Indexes for product lookup and approved chronological listing
create index if not exists idx_customer_impressions_product_handle
  on public.customer_impressions (product_handle);

create index if not exists idx_customer_impressions_approved_handle_created
  on public.customer_impressions (product_handle, created_at desc)
  where approved = true;

-- Enable Row Level Security
alter table public.customer_impressions enable row level security;

-- Drop existing policies if re-running migration
drop policy if exists "Anon can read approved impressions" on public.customer_impressions;
drop policy if exists "Anon can submit unapproved unverified impressions" on public.customer_impressions;

-- Allow public readers to SELECT only approved rows
create policy "Anon can read approved impressions"
  on public.customer_impressions
  for select
  to anon, authenticated
  using (approved = true);

-- Allow public visitors to INSERT only unapproved, unverified rows for moderation
create policy "Anon can submit unapproved unverified impressions"
  on public.customer_impressions
  for insert
  to anon, authenticated
  with check (approved = false and verified_buyer = false);

-- Enforce column-level privileges so reviewer_email can NEVER be read via public SELECT
-- while still allowing public INSERT (including reviewer_email) and view queries.
revoke all on table public.customer_impressions from anon, authenticated;

grant insert (
  product_handle,
  reviewer_name,
  reviewer_email,
  rating,
  longevity,
  sillage,
  impression_title,
  impression_body,
  verified_buyer,
  approved
) on table public.customer_impressions to anon, authenticated;

grant select (
  id,
  created_at,
  product_handle,
  reviewer_name,
  rating,
  longevity,
  sillage,
  impression_title,
  impression_body,
  verified_buyer,
  approved
) on table public.customer_impressions to anon, authenticated;

-- Public view omitting reviewer_email (uses security_invoker so RLS is always enforced)
create or replace view public.approved_customer_impressions
with (security_invoker = true) as
select
  id,
  created_at,
  product_handle,
  reviewer_name,
  rating,
  longevity,
  sillage,
  impression_title,
  impression_body,
  verified_buyer
from public.customer_impressions
where approved = true;

grant select on public.approved_customer_impressions to anon, authenticated;
