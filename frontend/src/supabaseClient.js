import { createClient } from '@supabase/supabase-js';

const supabaseUrl     = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || supabaseUrl === 'YOUR_SUPABASE_URL') {
  console.error(
    '%c⚠ Supabase not configured!\n' +
    'Open frontend/.env and fill in VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.',
    'color: #e50914; font-size: 14px; font-weight: bold;'
  );
}

// Use dummy values if env is missing so the app renders without crashing
const url = (supabaseUrl && supabaseUrl !== 'YOUR_SUPABASE_URL')
  ? supabaseUrl
  : 'https://placeholder.supabase.co';

const key = (supabaseAnonKey && supabaseAnonKey !== 'YOUR_SUPABASE_ANON_KEY')
  ? supabaseAnonKey
  : 'placeholder-key';

export const supabase = createClient(url, key);
export const isConfigured = url !== 'https://placeholder.supabase.co';
