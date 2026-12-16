import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { verifyApplicationToken } from '@/lib/celp-tokens'
import { getCelpSupabase, CELP_FROM, CELP_NOTIFY } from '@/lib/celp-supabase'
import { scoreAssessment, SECTION_RANGES } from '@/lib/celp-scoring'

export const runtime = 'nodejs'

export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get('celp_app_token')?.value
    const verified = token ? verifyApplicationToken(token) : null
    if (!verified) return NextResponse.json({ ok: false, error: 'Session expired.' }, { status: 401 })

    const { responses } = await req.json()
    if (!responses || typeof responses !== 'object') {
      return NextResponse.json({ ok: false, error: 'Invalid responses.' }, { status: 400 })
    }

    const supabase = getCelpSupabase()

    // Check submission record and timer
    const { data: submission } = await supabase
      .from('celp_assessment_submissions')
      .select('id, timer_expires_at, submitted_at')
      .eq('application_id', verified.applicationId)
      .order('attempt_number', { ascending: false })
      .limit(1)
      .single()

    if (!submission) return NextResponse.json({ ok: false, error: 'Assessment not started.' }, { status: 400 })
    if (submission.submitted_at) return NextResponse.json({ ok: false, error: 'Already submitted.' }, { status: 409 })

    const timerExpired = submission.timer_expires_at && new Date() > new Date(submission.timer_expires_at)
    const scores = scoreAssessment(responses)

    // Save scores
    await supabase
      .from('celp_assessment_submissions')
      .update({
        responses,
        submitted_at: new Date().toISOString(),
        timer_expired: timerExpired ?? false,
        ...scores,
      })
      .eq('id', submission.id)

    // Mark application as assessment complete
    await supabase
      .from('celp_applications')
      .update({
        formal_application_status: 'scored',
        application_submitted_at: new Date().toISOString(),
        status: 'application_complete',
      })
      .eq('id', verified.applicationId)

    // The DB trigger will flip status → review_pending if BG check is also done.
    // Re-fetch to see if we're review_pending now
    const { data: app } = await supabase
      .from('celp_applications')
      .select('status, first_name, last_name, email, background_check_status')
      .eq('id', verified.applicationId)
      .single()

    // Fetch written submission for notification
    const { data: written } = await supabase
      .from('celp_written_submissions')
      .select('current_occupation, track_interest')
      .eq('application_id', verified.applicationId)
      .single()

    // Email admins
    if (process.env.RESEND_API_KEY && app) {
      const resend = new Resend(process.env.RESEND_API_KEY)
      const criticalNote = scores.critical_items_missed.length > 0
        ? `⚠ Critical items missed: Q${scores.critical_items_missed.join(', Q')} — follow-up required`
        : 'Critical items: All correct'
      const sectionFlagNote = scores.section_flags.length > 0
        ? `⚠ Section flags: ${scores.section_flags.join(', ')}`
        : 'Section scores: No flags'

      const sectionDetail = Object.entries(SECTION_RANGES).map(([s, r]) => {
        const key = `score_section_${s}` as keyof typeof scores
        const score = scores[key] as number
        return `  Section ${s} (${r.label}): ${score}/${r.points}`
      }).join('\n')

      await resend.emails.send({
        from: CELP_FROM,
        to: CELP_NOTIFY,
        subject: `CELP® Application Submitted — ${app.first_name} ${app.last_name}`,
        text: [
          `New CELP® Credential Application`,
          ``,
          `Applicant: ${app.first_name} ${app.last_name} (${app.email})`,
          `Occupation: ${written?.current_occupation ?? 'N/A'}`,
          `Track interest: ${written?.track_interest ?? 'N/A'}`,
          ``,
          `COMPETENCY ASSESSMENT`,
          `Total score: ${scores.score_total}/30 — ${scores.passed ? 'PASS' : 'FAIL'}`,
          sectionDetail,
          criticalNote,
          sectionFlagNote,
          ``,
          `BACKGROUND CHECK: ${app.background_check_status}`,
          `Application status: ${app.status}`,
          ``,
          `Written statements are available in the admin dashboard for review.`,
          ``,
          `https://arpinstitute.com/admin/celp-applications`,
        ].join('\n'),
      })

      // Log email
      await supabase.from('celp_email_log').insert({
        application_id: verified.applicationId,
        recipient_email: CELP_NOTIFY.join(', '),
        email_type: 'admin_assessment_complete',
        subject: `CELP® Application Submitted — ${app.first_name} ${app.last_name}`,
      })
    }

    return NextResponse.json({ ok: true, scores })
  } catch (err) {
    console.error('assessment submit error:', err)
    return NextResponse.json({ ok: false, error: 'Failed to submit assessment.' }, { status: 500 })
  }
}
