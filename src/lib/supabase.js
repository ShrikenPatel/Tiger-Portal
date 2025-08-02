import { createClient } from '@supabase/supabase-js';

// Get environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Validate environment variables
if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables. Please check your .env file.');
  throw new Error('Missing Supabase configuration');
}

// Export the URL and key separately
export { supabaseUrl, supabaseAnonKey };

// Create a single supabase client for the entire app
let supabaseClient;

const getSupabaseClient = () => {
  if (!supabaseClient && typeof window !== 'undefined') {
    console.log('Creating new Supabase client');
    supabaseClient = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
        storage: window.localStorage,
      },
    });
  }
  return supabaseClient;
};

// Export the client
export const supabase = getSupabaseClient();
