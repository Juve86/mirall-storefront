-- Add optional reviewer_location to customer_impressions and expose it on approved_customer_impressions

alter table public.customer_impressions
  add column if not exists reviewer_location text
  check (reviewer_location is null or char_length(trim(reviewer_location)) <= 120);

-- Grant column-level insert & select privileges for reviewer_location to match existing RLS/column setup
grant insert (reviewer_location) on table public.customer_impressions to anon, authenticated;
grant select (reviewer_location) on table public.customer_impressions to anon, authenticated;

-- Update public view (appending reviewer_location at the end preserves existing column order for CREATE OR REPLACE)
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
  verified_buyer,
  reviewer_location
from public.customer_impressions
where approved = true;

grant select on public.approved_customer_impressions to anon, authenticated;
