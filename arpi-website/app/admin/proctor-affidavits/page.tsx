import { cookies } from 'next/headers'
import { createClient } from '@supabase/supabase-js'
import AuthForm from '../celp-interest/AuthForm'
import ProctorAffidavisList from './ProctorAffidavisList'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Proctor Affidavits — ARPI Admin', robots: { index: false, follow: false } }

export default async function ProctorAffidavitsPage() {
  const store = await cookies()
  const auth = store.get('admin_auth')?.value
  if (!process.env.ADMIN_PASSWORD || auth !== process.env.ADMIN_PASSWORD) return <AuthForm />

  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
  const { data: affidavits, error } = await supabase
    .from('proctor_affidavits')
    .select('id, created_at, student_name, student_email, exam, exam_date, proctor_name, proctor_email, proctor_org, proctor_relationship, attested')
    .order('created_at', { ascending: false })

  if (error) {
    return <div style={{ padding: 40, fontFamily: 'sans-serif', color: '#dc2626' }}>Error loading affidavits: {error.message}</div>
  }

  return <ProctorAffidavisList affidavits={affidavits ?? []} />
}
