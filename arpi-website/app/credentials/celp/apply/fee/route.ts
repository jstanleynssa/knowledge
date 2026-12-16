import { NextRequest, NextResponse } from 'next/server'
import { getCelpSupabase } from '@/lib/celp-supabase'
import { signApplicationToken } from '@/lib/celp-tokens'

export const runtime = 'nodejs'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const email = searchParams.get('email')
  const kajabiOrderId = searchParams.get('order_id')
  const applicationId = searchParams.get('application_id')

  const errorUrl = new URL('/credentials/celp/apply', req.url)

  if (!email && !applicationId) {
    errorUrl.searchParams.set('fee_error', '1')
    return NextResponse.redirect(errorUrl)
  }

  const supabase = getCelpSupabase()

  let appId = applicationId
  if (!appId && email) {
    const { data } = await supabase
      .from('celp_applications')
      .select('id, status')
      .eq('email', email)
      .order('created_at', { ascending: false })
      .limit(1)
      .single()
    appId = data?.id ?? null
  }

  if (!appId) {
    errorUrl.searchParams.set('fee_error', 'notfound')
    return NextResponse.redirect(errorUrl)
  }

  // Update status
  await supabase
    .from('celp_applications')
    .update({
      status: 'fee_paid',
      fee_paid_at: new Date().toISOString(),
      kajabi_order_id: kajabiOrderId ?? null,
    })
    .eq('id', appId)

  // Initiate Checkr (stubbed until API key is available)
  await initiateCheckr(appId, supabase)

  // Issue token and set cookie, then redirect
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

async function initiateCheckr(applicationId: string, supabase: ReturnType<typeof getCelpSupabase>) {
  const checkrKey = process.env.CHECKR_API_KEY
  if (!checkrKey) {
    await supabase
      .from('celp_applications')
      .update({
        background_check_status: 'initiated',
        background_check_initiated_at: new Date().toISOString(),
        checkr_candidate_id: 'PENDING_API_KEY',
      })
      .eq('id', applicationId)
    return
  }
  try {
    const { data: app } = await supabase
      .from('celp_applications')
      .select('first_name, last_name, email, phone, dob, address_zip, ssn_encrypted')
      .eq('id', applicationId)
      .single()
    if (!app) return
    const ssn = Buffer.from(app.ssn_encrypted, 'base64').toString('utf8')
    const candidateRes = await fetch('https://api.checkr.com/v1/candidates', {
      method: 'POST',
      headers: { 'Authorization': 'Basic ' + Buffer.from(checkrKey + ':').toString('base64'), 'Content-Type': 'application/json' },
      body: JSON.stringify({ first_name: app.first_name, last_name: app.last_name, email: app.email, phone: app.phone, dob: app.dob, zipcode: app.address_zip, ssn }),
    })
    const candidate = await candidateRes.json()
    if (!candidateRes.ok) throw new Error(candidate.error ?? 'Checkr error')
    const reportRes = await fetch('https://api.checkr.com/v1/reports', {
      method: 'POST',
      headers: { 'Authorization': 'Basic ' + Buffer.from(checkrKey + ':').toString('base64'), 'Content-Type': 'application/json' },
      body: JSON.stringify({ package: 'checkr_complete', candidate_id: candidate.id, add_ons: ['credit_report', 'aliases'] }),
    })
    const report = await reportRes.json()
    await supabase.from('celp_applications').update({ background_check_status: 'pending', background_check_initiated_at: new Date().toISOString(), checkr_candidate_id: candidate.id, checkr_report_id: report.id }).eq('id', applicationId)
  } catch (err) {
    console.error('Checkr error (non-fatal):', err)
    await supabase.from('celp_applications').update({ background_check_status: 'initiated', background_check_initiated_at: new Date().toISOString() }).eq('id', applicationId)
  }
}
