import { cookies } from 'next/headers'
import { createClient } from '@supabase/supabase-js'
import { notFound } from 'next/navigation'
import AuthForm from '../../celp-interest/AuthForm'
import CelpApplicationDetail from './CelpApplicationDetail'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Application Review — CELP® Admin', robots: { index: false, follow: false } }

export default async function CelpApplicationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const store = await cookies()
  const auth = store.get('admin_auth')?.value
  if (!process.env.ADMIN_PASSWORD || auth !== process.env.ADMIN_PASSWORD) {
    return <AuthForm />
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  const { data: app } = await supabase
    .from('celp_applications')
    .select('*')
    .eq('id', id)
    .single()

  if (!app) notFound()

  const { data: written } = await supabase
    .from('celp_written_submissions')
    .select('*')
    .eq('application_id', id)
    .single()

  const { data: assessment } = await supabase
    .from('celp_assessment_submissions')
    .select('*')
    .eq('application_id', id)
    .order('attempt_number', { ascending: false })
    .limit(1)
    .single()

  const { data: decisions } = await supabase
    .from('celp_decisions')
    .select('*')
    .eq('application_id', id)
    .order('created_at', { ascending: false })

  const { data: bgEvents } = await supabase
    .from('celp_background_check_events')
    .select('received_at, event_type, status')
    .eq('application_id', id)
    .order('received_at', { ascending: false })
    .limit(5)

  return (
    <CelpApplicationDetail
      app={app}
      written={written}
      assessment={assessment}
      decisions={decisions ?? []}
      bgEvents={bgEvents ?? []}
    />
  )
}
