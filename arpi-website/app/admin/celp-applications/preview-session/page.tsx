import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { getCelpSupabase } from '@/lib/celp-supabase'
import { signApplicationToken } from '@/lib/celp-tokens'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'CELP Preview Session', robots: { index: false, follow: false } }

export default async function PreviewSessionPage() {
  // Admin gate
  const store = await cookies()
  const auth = store.get('admin_auth')?.value
  if (!process.env.ADMIN_PASSWORD || auth !== process.env.ADMIN_PASSWORD) {
    redirect('/admin/celp-interest')
  }

  const supabase = getCelpSupabase()

  // Look for an existing preview application, or create one
  const previewEmail = 'preview@arpinstitute.com'

  let { data: app } = await supabase
    .from('celp_applications')
    .select('id')
    .eq('email', previewEmail)
    .order('created_at', { ascending: false })
    .limit(1)
    .single()

  if (!app) {
    const { data: newApp } = await supabase
      .from('celp_applications')
      .insert({
        first_name: 'Preview',
        last_name: 'Session',
        email: previewEmail,
        phone: '5555555555',
        dob: '1980-01-01',
        address_street: '123 Preview St',
        address_city: 'Orlando',
        address_state: 'FL',
        address_zip: '32801',
        ssn_encrypted: 'PREVIEW',
        background_check_consent: true,
        fee_nonrefundable_ack: true,
        status: 'fee_paid',
        fee_paid_at: new Date().toISOString(),
      })
      .select('id')
      .single()
    app = newApp
  } else {
    // Reset to fee_paid so the full form is accessible
    await supabase
      .from('celp_applications')
      .update({ status: 'fee_paid', formal_application_status: 'pending' })
      .eq('id', app.id)
  }

  if (!app) {
    return <div style={{ padding: 40, color: '#dc2626' }}>Failed to create preview session.</div>
  }

  // Issue token and set cookie
  const token = signApplicationToken(app.id)
  store.set('celp_app_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 72 * 60 * 60,
    path: '/credentials/celp/apply',
  })

  redirect('/credentials/celp/apply/application')
}
