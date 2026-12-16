import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { getCelpSupabase } from '@/lib/celp-supabase'
import { signApplicationToken } from '@/lib/celp-tokens'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export const dynamic = 'force-dynamic'

// Kajabi redirects here after payment: ?email=xxx&order_id=yyy
export default async function FeeConfirmPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string; order_id?: string; application_id?: string }>
}) {
  const params = await searchParams
  const email = params.email
  const kajabiOrderId = params.order_id
  const applicationId = params.application_id

  if (!email && !applicationId) {
    // No identifier — show error
    return (
      <>
        <Nav />
        <main style={{ maxWidth: 560, margin: '80px auto', padding: '0 24px', fontFamily: 'var(--font-inter), sans-serif' }}>
          <h1 style={{ fontSize: '1.5rem', color: 'var(--ink)' }}>Payment not confirmed</h1>
          <p style={{ color: 'var(--ink-mid)', lineHeight: 1.7 }}>
            We couldn't locate your application. Please{' '}
            <a href="mailto:admissions@arpinstitute.com" style={{ color: 'var(--green-dark)' }}>
              contact admissions
            </a>{' '}
            with your email address and we'll get you sorted.
          </p>
        </main>
        <Footer />
      </>
    )
  }

  const supabase = getCelpSupabase()

  // Look up the application
  let appId = applicationId
  if (!appId && email) {
    const { data } = await supabase
      .from('celp_applications')
      .select('id, status')
      .eq('email', email)
      .order('created_at', { ascending: false })
      .limit(1)
      .single()
    appId = data?.id
  }

  if (!appId) {
    return (
      <>
        <Nav />
        <main style={{ maxWidth: 560, margin: '80px auto', padding: '0 24px', fontFamily: 'var(--font-inter), sans-serif' }}>
          <h1 style={{ fontSize: '1.5rem', color: 'var(--ink)' }}>Application not found</h1>
          <p style={{ color: 'var(--ink-mid)', lineHeight: 1.7 }}>
            We couldn't match this payment to an application. Please{' '}
            <a href="mailto:admissions@arpinstitute.com" style={{ color: 'var(--green-dark)' }}>
              email admissions
            </a>{' '}
            and include the email you used to apply.
          </p>
        </main>
        <Footer />
      </>
    )
  }

  // Update status to fee_paid
  await supabase
    .from('celp_applications')
    .update({
      status: 'fee_paid',
      fee_paid_at: new Date().toISOString(),
      kajabi_order_id: kajabiOrderId ?? null,
    })
    .eq('id', appId)

  // Initiate Checkr background check (stubbed until API key is available)
  await initiateCheckr(appId, supabase)

  // Issue application token and set cookie
  const token = signApplicationToken(appId)
  const store = await cookies()
  store.set('celp_app_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 72 * 60 * 60, // 72 hours
    path: '/credentials/celp/apply',
  })

  redirect('/credentials/celp/apply/application')
}

async function initiateCheckr(applicationId: string, supabase: ReturnType<typeof getCelpSupabase>) {
  const checkrKey = process.env.CHECKR_API_KEY
  if (!checkrKey) {
    // Stub: mark as initiated with placeholder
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
    // Get applicant data for Checkr
    const { data: app } = await supabase
      .from('celp_applications')
      .select('first_name, last_name, email, phone, dob, address_zip, ssn_encrypted')
      .eq('id', applicationId)
      .single()

    if (!app) return

    const ssn = Buffer.from(app.ssn_encrypted, 'base64').toString('utf8')

    // Create Checkr candidate
    const candidateRes = await fetch('https://api.checkr.com/v1/candidates', {
      method: 'POST',
      headers: {
        'Authorization': 'Basic ' + Buffer.from(checkrKey + ':').toString('base64'),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        first_name: app.first_name,
        last_name: app.last_name,
        email: app.email,
        phone: app.phone,
        dob: app.dob,
        zipcode: app.address_zip,
        ssn,
      }),
    })
    const candidate = await candidateRes.json()
    if (!candidateRes.ok) throw new Error(candidate.error ?? 'Checkr candidate error')

    // Order background check: Complete + credit + aliases
    const reportRes = await fetch('https://api.checkr.com/v1/reports', {
      method: 'POST',
      headers: {
        'Authorization': 'Basic ' + Buffer.from(checkrKey + ':').toString('base64'),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        package: 'checkr_complete',
        candidate_id: candidate.id,
        add_ons: ['credit_report', 'aliases'],
      }),
    })
    const report = await reportRes.json()

    await supabase
      .from('celp_applications')
      .update({
        background_check_status: 'pending',
        background_check_initiated_at: new Date().toISOString(),
        checkr_candidate_id: candidate.id,
        checkr_report_id: report.id,
      })
      .eq('id', applicationId)
  } catch (err) {
    console.error('Checkr initiation error (non-fatal):', err)
    await supabase
      .from('celp_applications')
      .update({ background_check_status: 'initiated', background_check_initiated_at: new Date().toISOString() })
      .eq('id', applicationId)
  }
}
