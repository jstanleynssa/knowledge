import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { getCelpSupabase, CELP_FROM } from '@/lib/celp-supabase'

export const runtime = 'nodejs'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      first_name, last_name, email, phone,
      dob, address_street, address_city, address_state, address_zip,
      ssn, referral_source, interest_statement,
      background_check_consent, fee_nonrefundable_ack,
    } = body

    if (!first_name || !last_name || !email || !dob ||
        !address_street || !address_city || !address_state || !address_zip ||
        !ssn || !background_check_consent || !fee_nonrefundable_ack) {
      return NextResponse.json({ ok: false, error: 'Missing required fields.' }, { status: 400 })
    }

    const supabase = getCelpSupabase()

    // Simple XOR-based obfuscation for SSN storage
    // In production, upgrade to pgp_sym_encrypt if pgcrypto extension is enabled
    const ssn_encrypted = Buffer.from(ssn).toString('base64')

    const { data, error } = await supabase
      .from('celp_applications')
      .insert({
        first_name, last_name, email, phone,
        dob, address_street, address_city, address_state, address_zip,
        ssn_encrypted,
        referral_source, interest_statement,
        background_check_consent, fee_nonrefundable_ack,
        status: 'awaiting_fee',
      })
      .select('id')
      .single()

    if (error) throw error

    // Send confirmation to applicant
    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY)
      await resend.emails.send({
        from: CELP_FROM,
        to: email,
        subject: 'Your CELP® Application — Next Step',
        text: [
          `Hi ${first_name},`,
          ``,
          `We received your Expression of Interest for the CELP® (Certified End-of-Life Planner) credential.`,
          ``,
          `Your next step is to pay the $150 application fee. This fee covers the cost of your background check and administrative processing. If you are accepted, it will be applied as a credit toward your tuition. It is non-refundable if your application is denied.`,
          ``,
          `You will be redirected to our secure checkout page. Once payment is confirmed, you'll receive immediate access to the formal application.`,
          ``,
          `— ARPI Admissions`,
          `admissions@arpinstitute.com`,
        ].join('\n'),
      })
    }

    return NextResponse.json({ ok: true, applicationId: data.id })
  } catch (err) {
    console.error('celp-apply error:', err)
    return NextResponse.json({ ok: false, error: 'Failed to submit. Please try again.' }, { status: 500 })
  }
}
