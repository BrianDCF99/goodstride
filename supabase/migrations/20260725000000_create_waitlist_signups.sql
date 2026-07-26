create table if not exists public.waitlist_signups (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  dog_name text not null,
  breed text not null,
  dog_age numeric(4, 1),
  source text not null default 'goodstride-landing-page',
  created_at timestamptz not null default timezone('utc', now()),
  constraint waitlist_email_length check (char_length(email) between 3 and 254),
  constraint waitlist_dog_name_length check (
    char_length(dog_name) between 1 and 60
  ),
  constraint waitlist_breed_length check (
    char_length(breed) between 1 and 80
  ),
  constraint waitlist_dog_age_range check (
    dog_age is null or dog_age between 0 and 40
  )
);

create index if not exists waitlist_signups_created_at_idx
  on public.waitlist_signups (created_at desc);

alter table public.waitlist_signups enable row level security;

revoke all on table public.waitlist_signups from anon, authenticated;
grant all on table public.waitlist_signups to service_role;

comment on table public.waitlist_signups is
  'Email interest captured by the Goodstride landing page.';
