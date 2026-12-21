import { cookies } from 'next/headers'
import { createClient } from '@supabase/supabase-js'
import AuthForm from '../celp-interest/AuthForm'
import ContactSubmissionsList from './ContactSubmissionsList'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Contact Submissions — ARPI Admin', robots: { index: false, follow: false } }

export default async function ContactSubmissionsPage() {
  const store = await cookies()
  const auth = store.get('admin_auth')?.value
  if (!process.env.ADMIN_PASSWORD || auth !== process.env.ADMIN_PASSWORD) return <AuthForm />

  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
  const { data: submissions, error } = await supabase
    .from('contact_submissions')
    .select('id, name, email, subject, message, created_at')
    .order('created_at', { ascending: false })

  if (error) {
    return <div style={{ padding: 40, fontFamily: 'sans-serif', color: '#dc2626' }}>Error loading submissions: {error.message}</div>
  }

  return <ContactSubmissionsList submissions={submissions ?? []} />
}
