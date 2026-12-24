-- READ FIRST: this changes permissions on your PMS tables. Back up and test on a copy.
-- If your PMS uses the anon key, or uses logged-in users with no RLS policies yet,
-- enabling RLS will lock it out. Add policies for the PMS before running this.
-- Check existing policies: select * from pg_policies where tablename in ('rooms','bookings');
begin;

alter table public.rooms enable row level security;
alter table public.bookings enable row level security;

revoke all on public.rooms from anon;
grant select (id, name, description, price_per_night, max_guests, amenities, image_url, is_active)
  on public.rooms to anon;

revoke all on public.bookings from anon;  -- no reading, updating or deleting
grant insert (room_id, guest_name, guest_email, guest_phone, check_in, check_out,
  guests_count, total_amount, status, notes) on public.bookings to anon;

drop policy if exists "web read active rooms" on public.rooms;
create policy "web read active rooms" on public.rooms
  for select to anon using (is_active = true);

drop policy if exists "web insert pending bookings" on public.bookings;
create policy "web insert pending bookings" on public.bookings
  for insert to anon with check (status = 'pending');

-- Booked dates only, never guest details. Adjust statuses to match your PMS.
create or replace function public.get_booked_ranges(p_room_id text)
returns table (check_in date, check_out date)
language sql security definer set search_path = public as $$
  select b.check_in::date, b.check_out::date from bookings b
  where b.room_id::text = p_room_id
    and b.status::text in ('pending', 'confirmed', 'checked_in')
    and b.check_out::date > (now() at time zone 'Asia/Manila')::date;
$$;
revoke all on function public.get_booked_ranges(text) from public;
grant execute on function public.get_booked_ranges(text) to anon;

-- Server-side checks for website bookings (browser values can be faked).
create or replace function public.check_web_booking()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  r rooms%rowtype;
  flat_fee numeric := 200;  -- keep equal to the fees total in siteConfig.js
begin
  if coalesce(auth.role(), '') <> 'anon' then return new; end if;  -- leave PMS staff alone

  -- Lock per room so two guests cannot take the same dates at once.
  perform pg_advisory_xact_lock(hashtext(new.room_id::text));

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
  if exists (select 1 from get_booked_ranges(new.room_id::text) g
             where new.check_in::date < g.check_out and new.check_out::date > g.check_in) then
    raise exception 'Dates already booked';
  end if;

  new.total_amount := r.price_per_night * (new.check_out::date - new.check_in::date) + flat_fee;
  return new;
end $$;

drop trigger if exists check_web_booking on public.bookings;
create trigger check_web_booking before insert on public.bookings
  for each row execute function public.check_web_booking();

commit;
