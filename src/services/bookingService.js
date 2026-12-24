import { supabase, isDemo } from '../config/supabaseClient.js';
import { db } from '../config/siteConfig.js';
import { addDays, todayISO } from '../utils/dateHelpers.js';

// Returns [{ checkIn, checkOut }] only. No guest details.
export async function getBookedRanges(roomId) {
  if (isDemo) return [{ checkIn: addDays(todayISO(), 10), checkOut: addDays(todayISO(), 12) }];
  const { data, error } = await supabase
    .from(db.availabilityView)
    .select('check_in,check_out')
    .eq('room_id', roomId)
    .order('check_in');
  if (error) throw error;
  return data.map((r) => ({ checkIn: r.check_in, checkOut: r.check_out }));
}

export async function createBooking(booking) {
  if (isDemo) return;
  const { table, columns } = db.bookings;
  const row = {};
  for (const [field, column] of Object.entries(columns)) row[column] = booking[field];
  row[columns.status] = 'pending';
  // No .select(): the public is not allowed to read bookings.
  const { error } = await supabase.from(table).insert(row);
  if (error) throw error;
}
