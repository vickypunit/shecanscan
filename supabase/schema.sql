-- Run this once in Supabase Dashboard -> SQL Editor

create table if not exists public.bookings (
  id           uuid primary key default gen_random_uuid(),
  reference    text not null unique,
  booking_date date not null,
  slot_time    time not null,
  name         text not null,
  phone        text not null,
  email        text,
  screening    text not null,
  status       text not null default 'confirmed' check (status in ('confirmed', 'cancelled')),
  created_at   timestamptz not null default now()
);

-- THE double-booking guard: one confirmed booking per date + time.
-- Cancelled bookings don't block, so a cancelled slot becomes free again.
create unique index if not exists bookings_one_active_slot
  on public.bookings (booking_date, slot_time)
  where status = 'confirmed';

create index if not exists bookings_phone_idx on public.bookings (phone);

-- Nobody can read/write the table from the browser. Only the Edge Function (service role) writes.
alter table public.bookings enable row level security;

-- Public, privacy-safe: returns ONLY the booked times of a date (no names/phones).
create or replace function public.get_booked_slots(p_date date)
returns text[]
language sql
security definer
set search_path = public
stable
as $$
  select coalesce(array_agg(to_char(slot_time, 'HH24:MI')), '{}')
  from public.bookings
  where booking_date = p_date and status = 'confirmed';
$$;

revoke all on function public.get_booked_slots(date) from public;
grant execute on function public.get_booked_slots(date) to anon, authenticated;
