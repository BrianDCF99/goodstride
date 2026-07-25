create table if not exists public.waitlist_signups (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  city text not null,
  dog_name text,
  source text not null default 'goodstride-landing-page',
  created_at timestamptz not null default timezone('utc', now()),
  constraint waitlist_email_length check (char_length(email) between 3 and 254),
  constraint waitlist_city_length check (char_length(city) between 1 and 80),
  constraint waitlist_dog_name_length check (
    dog_name is null or char_length(dog_name) <= 60
  )
);

create index if not exists waitlist_signups_city_idx
  on public.waitlist_signups (city);

create index if not exists waitlist_signups_created_at_idx
  on public.waitlist_signups (created_at desc);

alter table public.waitlist_signups enable row level security;

revoke all on table public.waitlist_signups from anon, authenticated;
grant all on table public.waitlist_signups to service_role;

comment on table public.waitlist_signups is
  'Email interest captured by the Goodstride landing page.';

create or replace view public.waitlist_interest_by_city
with (security_invoker = true)
as
select
  city,
  count(*)::bigint as signup_count,
  min(created_at) as first_signup_at,
  max(created_at) as latest_signup_at
from public.waitlist_signups
group by city
order by signup_count desc, city asc;

revoke all on table public.waitlist_interest_by_city from anon, authenticated;
grant select on table public.waitlist_interest_by_city to service_role;
