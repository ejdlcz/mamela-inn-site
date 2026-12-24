-- READ FIRST: this changes permissions on your PMS tables. Back up and test on a copy.
-- If your PMS uses the anon key, or uses logged-in users with no RLS policies yet,
-- enabling RLS will lock it out. Add policies for the PMS before running this.
-- Check existing policies: select * from pg_policies where tablename in ('rooms','bookings');
begin;

alter table public.rooms enable row level security;
alter table public.bookings enable row level security;

-- Public access: read active rooms, insert pending bookings. Nothing else.
revoke all on public.rooms from anon;
grant select (id, name, description, price_per_night, max_guests, amenities, image_url, is_active)
  on public.rooms to anon;
revoke all on public.bookings from anon;
grant insert (room_id, guest_name, guest_email, guest_phone, check_in, check_out,
  guests_count, total_amount, status, notes) on public.bookings to anon;

drop policy if exists "web read active rooms" on public.rooms;
create policy "web read active rooms" on public.rooms
  for select to anon using (is_active = true);
drop policy if exists "web insert pending bookings" on public.bookings;
create policy "web insert pending bookings" on public.bookings
  for insert to anon with check (status = 'pending');

-- Occupied dates only. The view runs with its owner's rights on purpose, so visitors
-- need no access to bookings. Supabase may flag it as a "security definer view".
drop function if exists public.get_booked_ranges(text);  -- replaced by the view
create or replace view public.room_availability with (security_barrier = true) as
  select room_id, check_in::date as check_in, check_out::date as check_out
  from public.bookings
  where status::text in ('pending', 'confirmed', 'checked_in')
    and check_out::date > (now() at time zone 'Asia/Manila')::date;
revoke all on public.room_availability from public, anon, authenticated;
grant select on public.room_availability to anon, authenticated;

-- Blocks double bookings (web and PMS) and validates and prices website bookings.
create or replace function public.check_web_booking()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  r rooms%rowtype;
  flat_fee numeric := 200;  -- keep equal to the fees total in siteConfig.js
  is_web boolean := coalesce(auth.role(), '') = 'anon';
  unchanged boolean := false;
begin
  if is_web then
    select * into r from rooms where id = new.room_id and is_active;
    if not found then raise exception 'Room unavailable'; end if;
    if new.check_in is null or new.check_out is null
       or new.check_in::date < (now() at time zone 'Asia/Manila')::date
       or new.check_out::date <= new.check_in::date
       or new.check_out::date - new.check_in::date > 30 then
      raise exception 'Invalid dates';
    end if;
    if new.guests_count is null or new.guests_count < 1 or new.guests_count > r.max_guests then
      raise exception 'Invalid guest count';
    end if;
    if coalesce(trim(new.guest_name), '') = '' or coalesce(trim(new.guest_phone), '') = ''
       or coalesce(new.guest_email, '') not like '%_@_%' then
      raise exception 'Missing contact details';
    end if;
    new.total_amount := r.price_per_night * (new.check_out::date - new.check_in::date) + flat_fee;
  end if;

  -- Let the PMS update an existing stay (e.g. check in) without re-testing the same dates.
  if tg_op = 'UPDATE' then
    unchanged := new.room_id = old.room_id and new.check_in = old.check_in
      and new.check_out = old.check_out
      and old.status::text in ('pending', 'confirmed', 'checked_in');
  end if;

  if not unchanged and new.status::text in ('pending', 'confirmed', 'checked_in') then
    -- Lock per room so two guests cannot take the same dates at once.
    perform pg_advisory_xact_lock(hashtext(new.room_id::text));
    if exists (select 1 from bookings b
               where b.room_id = new.room_id and b.id is distinct from new.id
                 and b.status::text in ('pending', 'confirmed', 'checked_in')
                 and new.check_in::date < b.check_out::date
                 and new.check_out::date > b.check_in::date) then
      raise exception 'Dates already booked';
    end if;
  end if;
  return new;
end $$;

drop trigger if exists check_web_booking on public.bookings;
create trigger check_web_booking
  before insert or update of room_id, check_in, check_out, status on public.bookings
  for each row execute function public.check_web_booking();

commit;
