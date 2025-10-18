import { createClient, SupabaseClient } from '@supabase/supabase-js'

// Get environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

// Validate environment variables
if (!supabaseUrl) {
  console.warn('Missing NEXT_PUBLIC_SUPABASE_URL environment variable')
}

if (!supabaseAnonKey) {
  console.warn('Missing NEXT_PUBLIC_SUPABASE_ANON_KEY environment variable')
}

// Validate URL format
if (supabaseUrl && supabaseUrl !== 'your_supabase_project_url' && !supabaseUrl.startsWith('http')) {
  console.warn('Invalid NEXT_PUBLIC_SUPABASE_URL: Must be a valid HTTP or HTTPS URL')
}

// Create Supabase client only if we have valid credentials
let supabase: SupabaseClient | null = null;

if (supabaseUrl && supabaseAnonKey && 
    supabaseUrl !== 'your_supabase_project_url' && 
    supabaseAnonKey !== 'your_supabase_anon_key' &&
    supabaseUrl.startsWith('http')) {
  supabase = createClient(supabaseUrl, supabaseAnonKey)
  console.log('Supabase client initialized successfully')
} else {
  console.warn('Supabase client not initialized due to invalid configuration')
}

// Function to get a fresh Supabase client instance
export function getSupabaseClient(): SupabaseClient | null {
  if (supabase) {
    return supabase;
  }
  
  // Try to reinitialize if it failed before
  if (supabaseUrl && supabaseAnonKey && 
      supabaseUrl !== 'your_supabase_project_url' && 
      supabaseAnonKey !== 'your_supabase_anon_key' &&
      supabaseUrl.startsWith('http')) {
    try {
      const newClient = createClient(supabaseUrl, supabaseAnonKey);
      console.log('Supabase client reinitialized successfully');
      return newClient;
    } catch (error) {
      console.error('Failed to reinitialize Supabase client:', error);
      return null;
    }
  }
  
  console.warn('Cannot create Supabase client due to invalid configuration');
  return null;
}

export { supabase }