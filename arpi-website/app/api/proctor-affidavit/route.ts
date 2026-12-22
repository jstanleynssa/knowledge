import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { Resend } from 'resend'

export const runtime = 'nodejs'

function getSupabase() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      student_name, student_email, exam, exam_date,
      proctor_name, proctor_email, proctor_org, proctor_relationship, attests,
    } = body

    if (!student_name || !student_email || !exam || !exam_date || !proctor_name || !proctor_email || !proctor_relationship) {
      return NextResponse.json({ ok: false, error: 'All required fields must be completed.' }, { status: 400 })
    }
    if (!attests) {
      return NextResponse.json({ ok: false, error: 'Attestation checkbox must be checked.' }, { status: 400 })
    }

    const supabase = getSupabase()
    const { error: dbError } = await supabase.from('proctor_affidavits').insert({
      student_name: student_name.trim(),
      student_email: student_email.toLowerCase().trim(),
      exam,
      exam_date,
      proctor_name: proctor_name.trim(),
      proctor_email: proctor_email.toLowerCase().trim(),
      proctor_org: proctor_org?.trim() || null,
      proctor_relationship,
      attested: true,
    })

    if (dbError) {
      console.error('proctor_affidavits insert error:', dbError)
      return NextResponse.json({ ok: false, error: 'Could not save affidavit. Please try again.' }, { status: 500 })
    }

    // Notify ARPI team
    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY)
      await resend.emails.send({
        from: 'ARPI <noreply@updates.arpinstitute.com>',
        to: 'engage@arpinstitute.com',
        subject: `[Proctor Affidavit] ${student_name} — ${exam}`,
        html: `
          <div style="font-family:system-ui,sans-serif;max-width:500px;margin:0 auto;padding:2rem;">
            <h2 style="color:#2a6b54;margin-bottom:1rem;">New Proctor Affidavit Submitted</h2>
            <table style="width:100%;border-collapse:collapse;font-size:0.9rem;">
              <tr><td style="padding:8px 0;color:#6b7280;width:40%;">Candidate</td><td style="padding:8px 0;font-weight:600;">${student_name}</td></tr>
              <tr><td style="padding:8px 0;color:#6b7280;">Candidate Email</td><td style="padding:8px 0;">${student_email}</td></tr>
              <tr><td style="padding:8px 0;color:#6b7280;">Exam</td><td style="padding:8px 0;">${exam}</td></tr>
              <tr><td style="padding:8px 0;color:#6b7280;">Exam Date</td><td style="padding:8px 0;">${exam_date}</td></tr>
              <tr><td style="padding:8px 0;color:#6b7280;">Proctor Name</td><td style="padding:8px 0;font-weight:600;">${proctor_name}</td></tr>
              <tr><td style="padding:8px 0;color:#6b7280;">Proctor Email</td><td style="padding:8px 0;">${proctor_email}</td></tr>
              <tr><td style="padding:8px 0;color:#6b7280;">Proctor Org</td><td style="padding:8px 0;">${proctor_org || '—'}</td></tr>
              <tr><td style="padding:8px 0;color:#6b7280;">Relationship</td><td style="padding:8px 0;">${proctor_relationship}</td></tr>
            </table>
          </div>
        `,
      }).catch(e => console.error('Resend notify error:', e))
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('proctor affidavit error:', err)
    return NextResponse.json({ ok: false, error: 'Submission failed. Please try again.' }, { status: 500 })
  }
}
