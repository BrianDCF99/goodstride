drop view if exists public.waitlist_interest_by_city;
drop index if exists public.waitlist_signups_city_idx;

alter table public.waitlist_signups
  drop constraint if exists waitlist_city_length,
  add column if not exists breed text,
  add column if not exists dog_age numeric(4, 1),
  drop constraint if exists waitlist_breed_length,
  drop constraint if exists waitlist_dog_age_range;

alter table public.waitlist_signups
  add constraint waitlist_breed_length check (
    breed is null or char_length(breed) between 1 and 80
  ),
  add constraint waitlist_dog_age_range check (
    dog_age is null or dog_age between 0 and 40
  );

alter table public.waitlist_signups
  drop column if exists city;
