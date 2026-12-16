import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { Resend } from 'resend'
import { getCelpSupabase, CELP_FROM } from '@/lib/celp-supabase'

export const runtime = 'nodejs'

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  // Admin auth check
  const store = await cookies()
  const auth = store.get('admin_auth')?.value
  if (!process.env.ADMIN_PASSWORD || auth !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 })
  }

  const { id: applicationId } = await params

  try {
    const { decision, notes, denial_email_body, enrollment_link } = await req.json()

    if (!['approved', 'clarification_requested', 'denied'].includes(decision)) {
      return NextResponse.json({ ok: false, error: 'Invalid decision.' }, { status: 400 })
    }

    const supabase = getCelpSupabase()

    const { data: app } = await supabase
      .from('celp_applications')
      .select('first_name, last_name, email, status')
      .eq('id', applicationId)
      .single()

    if (!app) return NextResponse.json({ ok: false, error: 'Application not found.' }, { status: 404 })

    // Log decision
    await supabase.from('celp_decisions').insert({
      application_id: applicationId,
      decision,
      notes: notes ?? null,
      denial_email_body: decision === 'denied' ? denial_email_body : null,
      enrollment_link: decision === 'approved' ? enrollment_link : null,
    })

    // Update application status
    await supabase
      .from('celp_applications')
      .update({
        status: decision,
        decision_at: new Date().toISOString(),
        kajabi_enrollment_link: decision === 'approved' ? enrollment_link : undefined,
      })
      .eq('id', applicationId)

    const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null
    const firstName = app.first_name

    if (decision === 'approved' && resend) {
      await resend.emails.send({
        from: CELP_FROM,
        to: app.email,
        subject: `Congratulations — You've Been Accepted to CELP®`,
        text: [
          `Dear ${firstName},`,
          ``,
          `We are delighted to inform you that your application to the CELP® (Certified End-of-Life Planner) credential program has been accepted.`,
          ``,
          `Your $150 application fee has been applied as a credit toward your tuition.`,
          ``,
          `To complete your enrollment, please use the link below:`,
          enrollment_link ?? '[Enrollment link will be provided separately]',
          ``,
          `We look forward to welcoming you to the inaugural CELP® cohort.`,
          ``,
          `Warm regards,`,
          `ARPI Admissions`,
          `Advanced Retirement Planning Institute`,
          `admissions@arpinstitute.com`,
        ].join('\n'),
      })
      await supabase.from('celp_email_log').insert({
        application_id: applicationId, recipient_email: app.email,
        email_type: 'applicant_approval', subject: `Congratulations — You've Been Accepted to CELP®`,
      })
    }

    if (decision === 'clarification_requested' && resend) {
      await resend.emails.send({
        from: CELP_FROM,
        to: app.email,
        subject: `Your CELP® Application — Admissions Call`,
        text: [
          `Dear ${firstName},`,
          ``,
          `Thank you for submitting your CELP® application. Our admissions team has reviewed your materials and would like to schedule a brief call to discuss your application further.`,
          ``,
          `Please reply to this email to arrange a convenient time, or reach us at:`,
          `admissions@arpinstitute.com`,
          ``,
          notes ? `Note from our admissions team: ${notes}` : '',
          ``,
          `We look forward to speaking with you.`,
          ``,
          `ARPI Admissions`,
        ].filter(Boolean).join('\n'),
      })
      await supabase.from('celp_email_log').insert({
        application_id: applicationId, recipient_email: app.email,
        email_type: 'applicant_clarification', subject: `Your CELP® Application — Admissions Call`,
      })
    }

    if (decision === 'denied' && resend && denial_email_body) {
      await resend.emails.send({
        from: CELP_FROM,
        to: app.email,
        subject: `Your CELP® Application`,
        text: denial_email_body,
      })
      await supabase.from('celp_email_log').insert({
        application_id: applicationId, recipient_email: app.email,
        email_type: 'applicant_denial', subject: `Your CELP® Application`,
        body_snapshot: denial_email_body,
      })
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('celp decide error:', err)
    return NextResponse.json({ ok: false, error: 'Failed to record decision.' }, { status: 500 })
  }
}
