import { cookies } from 'next/headers'
import { createClient } from '@supabase/supabase-js'
import AuthForm from '../celp-interest/AuthForm'
import EthicsComplaintsList from './EthicsComplaintsList'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Ethics Complaints — ARPI Admin', robots: { index: false, follow: false } }

export default async function EthicsComplaintsPage() {
  const store = await cookies()
  const auth = store.get('admin_auth')?.value
  if (!process.env.ADMIN_PASSWORD || auth !== process.env.ADMIN_PASSWORD) return <AuthForm />

  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
  const { data: complaints } = await supabase
    .from('arpi_ethics_complaints')
    .select('id, created_at, is_anonymous, complainant_name, complainant_email, subject_name, subject_designation, alleged_violations, status, decision_date')
    .order('created_at', { ascending: false })

  return <EthicsComplaintsList complaints={complaints ?? []} />
}
