import { NextRequest, NextResponse } from 'next/server'
import { getCelpSupabase } from '@/lib/celp-supabase'
import { signApplicationToken } from '@/lib/celp-tokens'

export const runtime = 'nodejs'

export async function GET(req: NextRequest) {
  // Admin auth check
  const auth = req.cookies.get('admin_auth')?.value
  if (!process.env.ADMIN_PASSWORD || auth !== process.env.ADMIN_PASSWORD) {
    return NextResponse.redirect(new URL('/admin/celp-interest', req.url))
  }

  const supabase = getCelpSupabase()
  const previewEmail = 'preview@arpinstitute.com'

  // Find or create preview application
  const { data: existing } = await supabase
    .from('celp_applications')
    .select('id')
    .eq('email', previewEmail)
    .order('created_at', { ascending: false })
    .limit(1)
    .single()

  let appId: string | null = existing?.id ?? null

  if (!appId) {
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
    appId = newApp?.id ?? null
  } else {
    // Reset to fee_paid so full form is accessible
    await supabase
      .from('celp_applications')
      .update({
        status: 'fee_paid',
        formal_application_status: 'pending',
        application_submitted_at: null,
      })
      .eq('id', appId)

    // Clear any prior assessment/written submissions so form starts fresh
    await supabase.from('celp_assessment_submissions').delete().eq('application_id', appId)
    await supabase.from('celp_written_submissions').delete().eq('application_id', appId)
  }

  if (!appId) {
    return new NextResponse('Failed to create preview session', { status: 500 })
  }

  const token = signApplicationToken(appId)
  const dest = new URL('/credentials/celp/apply/application', req.url)

  const response = NextResponse.redirect(dest)
  response.cookies.set('celp_app_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 72 * 60 * 60,
    path: '/credentials/celp/apply',
  })

  return response
}
