/**
 * Supabase Server Configuration
 * 
 * This file sets up the Supabase client for server-side usage only.
 * It should only be imported in server components, API routes, and server actions.
 */

import { createClient } from '@supabase/supabase-js'
import { cookies } from 'next/headers'
import { Database } from './supabase'

// Server-side Supabase client (for use in API routes and server components)
export const createServerSupabase = () => {
  const cookieStore = cookies()
  
  return createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
        detectSessionInUrl: false,
      },
      global: {
        headers: {
          Cookie: cookieStore.toString(),
        },
      },
    }
  )
}
