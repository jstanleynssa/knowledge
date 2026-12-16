import { createClient } from '@supabase/supabase-js'

/** Service-role Supabase client for CELP server-side operations. */
export function getCelpSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

export const CELP_FROM = 'ARPI Admissions <admissions@arpinstitute.com>'
export const CELP_NOTIFY = ['jstanley@arpinstitute.com', 'creidy@arpinstitute.com']
