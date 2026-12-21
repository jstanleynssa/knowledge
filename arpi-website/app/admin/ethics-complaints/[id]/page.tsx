import { cookies } from 'next/headers'
import { createClient } from '@supabase/supabase-js'
import { notFound } from 'next/navigation'
import AuthForm from '../../celp-interest/AuthForm'
import EthicsComplaintDetail from './EthicsComplaintDetail'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Complaint Review — ARPI Ethics Admin', robots: { index: false, follow: false } }

export default async function EthicsComplaintDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const store = await cookies()
  const auth = store.get('admin_auth')?.value
  if (!process.env.ADMIN_PASSWORD || auth !== process.env.ADMIN_PASSWORD) return <AuthForm />

  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
  const { data: complaint } = await supabase.from('arpi_ethics_complaints').select('*').eq('id', id).single()
  if (!complaint) notFound()

  return <EthicsComplaintDetail complaint={complaint} />
}
