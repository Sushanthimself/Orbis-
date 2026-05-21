/**
 * Supabase Client Configuration
 * 
 * To set up your Supabase project:
 * 1. Go to https://supabase.com and create a project
 * 2. Enable GitHub OAuth in Authentication > Providers
 * 3. Copy your project URL and anon key
 * 4. Replace the placeholders below
 */
import { createClient } from '@supabase/supabase-js';

// TODO: Replace with your Supabase project credentials
const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://your-project.supabase.co';
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'your-anon-key';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

export default supabase;
