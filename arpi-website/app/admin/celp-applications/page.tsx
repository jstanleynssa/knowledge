import { cookies } from 'next/headers'
import { createClient } from '@supabase/supabase-js'
import AuthForm from '../celp-interest/AuthForm'
import CelpApplicationsList from './CelpApplicationsList'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'CELP® Applications — ARPI Admin', robots: { index: false, follow: false } }

export default async function CelpApplicationsPage() {
  const store = await cookies()
  const auth = store.get('admin_auth')?.value

  if (!process.env.ADMIN_PASSWORD || auth !== process.env.ADMIN_PASSWORD) {
    return <AuthForm />
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  const { data: applications } = await supabase
    .from('celp_applications')
    .select(`
      id, first_name, last_name, email, status,
      formal_application_status, background_check_status,
      created_at, review_ready_at, decision_at,
      celp_assessment_submissions!left(score_total, passed, critical_items_missed, section_flags),
      celp_written_submissions!left(current_occupation, track_interest)
    `)
    .order('created_at', { ascending: false })

  return <CelpApplicationsList applications={applications ?? []} />
}
