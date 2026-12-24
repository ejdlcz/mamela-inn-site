import { createClient } from '@supabase/supabase-js';

const url = __SUPABASE_URL__;
const key = __SUPABASE_ANON_KEY__;

export const isDemo = !url || !key;
export const supabase = isDemo ? null : createClient(url, key, { auth: { persistSession: false } });
