import { NextRequest, NextResponse } from 'next/server'
import { createHmac } from 'crypto'
import { Resend } from 'resend'
import { getCelpSupabase, CELP_FROM, CELP_NOTIFY } from '@/lib/celp-supabase'

export const runtime = 'nodejs'

function verifySignature(payload: string, signature: string, secret: string): boolean {
  const expected = createHmac('sha256', secret).update(payload).digest('hex')
  return expected === signature
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text()
    const webhookSecret = process.env.CHECKR_WEBHOOK_SECRET

    if (webhookSecret) {
      const sig = req.headers.get('x-checkr-signature') ?? ''
      if (!verifySignature(rawBody, sig, webhookSecret)) {
        return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
      }
    }

    const payload = JSON.parse(rawBody)
    const { type: eventType, data } = payload
    const reportId = data?.object?.id ?? data?.id
    const status = data?.object?.status ?? data?.status

    const supabase = getCelpSupabase()

    // Find the application by report ID
    const { data: app } = await supabase
      .from('celp_applications')
      .select('id, first_name, last_name, email, status, formal_application_status')
      .eq('checkr_report_id', reportId)
      .single()

    if (!app) {
      console.warn('Checkr webhook: no application found for report', reportId)
      return NextResponse.json({ ok: true })
    }

    // Log the event
    await supabase.from('celp_background_check_events').insert({
      application_id: app.id,
      event_type: eventType,
      checkr_report_id: reportId,
      status,
      raw_payload: payload,
      processed: true,
    })

    // Map Checkr status to our status
    const bgStatus = status === 'clear' ? 'clear'
      : status === 'consider' ? 'consider'
      : status === 'suspended' ? 'suspended'
      : status === 'canceled' ? 'canceled'
      : 'pending'

    await supabase
      .from('celp_applications')
      .update({
        background_check_status: bgStatus,
        background_check_completed_at: new Date().toISOString(),
      })
      .eq('id', app.id)

    // Notify admins immediately if result needs attention
    if ((bgStatus === 'consider' || bgStatus === 'suspended') && process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY)
      await resend.emails.send({
        from: CELP_FROM,
        to: CELP_NOTIFY,
        subject: `⚠ CELP® Background Check Flag — ${app.first_name} ${app.last_name}`,
        text: [
          `Background check result requires review.`,
          ``,
          `Applicant: ${app.first_name} ${app.last_name} (${app.email})`,
          `Checkr report ID: ${reportId}`,
          `Result: ${bgStatus.toUpperCase()}`,
          ``,
          `https://arpinstitute.com/admin/celp-applications`,
        ].join('\n'),
      })
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Checkr webhook error:', err)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
