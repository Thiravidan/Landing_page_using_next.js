/**
 * OAuth Callback Route
 * 
 * This route handles OAuth callbacks from providers like Google and GitHub.
 * It processes the authentication response and redirects users appropriately.
 */

import { createServerSupabase } from '@/lib/supabase-server'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = searchParams.get('next') ?? '/'

  if (code) {
    const supabase = createServerSupabase()
    
    try {
      // Exchange the code for a session
      const { data, error } = await supabase.auth.exchangeCodeForSession(code)
      
      if (error) {
        console.error('OAuth callback error:', error)
        return NextResponse.redirect(`${origin}/auth/auth-code-error`)
      }

      // If successful, redirect to the intended page
      return NextResponse.redirect(`${origin}${next}`)
    } catch (error) {
      console.error('OAuth callback error:', error)
      return NextResponse.redirect(`${origin}/auth/auth-code-error`)
    }
  }

  // If no code, redirect to home
  return NextResponse.redirect(`${origin}/`)
}
