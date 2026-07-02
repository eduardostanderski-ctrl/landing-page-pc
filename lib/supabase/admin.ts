import { createClient } from '@supabase/supabase-js'

/**
 * Admin client for server-side operations that don't require user authentication.
 * Uses the service role key which bypasses RLS.
 * IMPORTANT: Only use this for trusted server-side operations.
 */
export function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    }
  )
}
