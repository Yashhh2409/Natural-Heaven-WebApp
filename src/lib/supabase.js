import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase environment variables not set. Please create a .env file from .env.example')
}

console.log("URL:", supabaseUrl);
console.log("Anone URL:", supabaseAnonKey);


export const supabase = createClient(
  supabaseUrl, supabaseAnonKey
)
