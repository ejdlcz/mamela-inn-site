import { createClient } from '@supabase/supabase-js';
import { site } from './siteConfig.js';

const url = __SUPABASE_URL__;
const key = __SUPABASE_ANON_KEY__;

// Stays in demo mode until the database is ready for website bookings (site.onlineBooking).
export const isDemo = !site.onlineBooking || !url || !key;
export const supabase = isDemo ? null : createClient(url, key, { auth: { persistSession: false } });
