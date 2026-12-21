import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { createClient } from '@supabase/supabase-js'

export const runtime = 'nodejs'

function getSupabase() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      is_anonymous, complainant_name, complainant_email, complainant_phone, complainant_relation,
      subject_name, subject_designation, subject_employer, subject_location,
      alleged_violations, description, incident_date_approx, supporting_docs_note,
      attestation_confirmed,
    } = body

    if (!subject_name || !description || !attestation_confirmed) {
      return NextResponse.json({ ok: false, error: 'Missing required fields.' }, { status: 400 })
    }
    if (!is_anonymous && !complainant_email) {
      return NextResponse.json({ ok: false, error: 'Email is required for non-anonymous complaints.' }, { status: 400 })
    }

    const supabase = getSupabase()
    const { data, error } = await supabase
      .from('arpi_ethics_complaints')
      .insert({
        is_anonymous: !!is_anonymous,
        complainant_name: is_anonymous ? null : complainant_name,
        complainant_email: is_anonymous ? null : complainant_email,
        complainant_phone: is_anonymous ? null : complainant_phone,
        complainant_relation,
        subject_name, subject_designation, subject_employer, subject_location,
        alleged_violations, description, incident_date_approx, supporting_docs_note,
        attestation_confirmed: true,
        status: 'received',
      })
      .select('id')
      .single()

    if (error) throw error

    // Send confirmation to complainant
    if (!is_anonymous && complainant_email && process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY)
      await resend.emails.send({
        from: 'ARPI Ethics <ethics@arpinstitute.com>',
        to: complainant_email,
        subject: 'Your ARPI Ethics Complaint — Received',
        text: [
          `Dear ${complainant_name ?? 'Complainant'},`,
          ``,
          `We have received your ethics complaint regarding ${subject_name}. Your complaint reference number is:`,
          ``,
          `  ${data.id}`,
          ``,
          `We will review your complaint and send you a written acknowledgment within 5 business days. Please reference the number above in any future correspondence.`,
          ``,
          `If you have additional information or documentation to submit, please email us at ethics@arpinstitute.com and include your reference number.`,
          ``,
          `Advanced Retirement Planning Institute`,
          `ethics@arpinstitute.com`,
        ].join('\n'),
      })
    }

    // Notify admin
    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY)
      await resend.emails.send({
        from: 'ARPI Ethics <ethics@arpinstitute.com>',
        to: ['jstanley@arpinstitute.com', 'creidy@arpinstitute.com'],
        subject: `New Ethics Complaint — ${subject_name}`,
        text: [
          `New ethics complaint received.`,
          ``,
          `Reference: ${data.id}`,
          `Subject: ${subject_name} (${subject_designation ?? 'designation unknown'})`,
          `Filed by: ${is_anonymous ? 'Anonymous' : (complainant_name ?? complainant_email ?? 'Unknown')}`,
          `Relation: ${complainant_relation ?? 'Not specified'}`,
          ``,
          `https://arpinstitute.com/admin/ethics-complaints`,
        ].join('\n'),
      })
    }

    return NextResponse.json({ ok: true, id: data.id })
  } catch (err) {
    console.error('ethics complaint error:', err)
    return NextResponse.json({ ok: false, error: 'Failed to submit complaint.' }, { status: 500 })
  }
}
