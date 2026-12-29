import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { Resend } from 'resend'

export const runtime = 'nodejs'

const PDF_URL = 'https://245841934.fs1.hubspotusercontent-na2.net/hubfs/245841934/NSSA-top-10-mistakes.pdf'
const FROM    = 'ARPI <engage@arpinstitute.com>'

function resend()   { return new Resend(process.env.RESEND_API_KEY) }
function supabase() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
}

export async function POST(req: NextRequest) {
  try {
    const { firstName, lastName, email, gclid, utmSource, utmCampaign, utmMedium, utmContent } = await req.json()
    if (!firstName || !email) {
      return NextResponse.json({ ok: false, error: 'Name and email are required.' }, { status: 400 })
    }

    const db = supabase()

    // Upsert — if same email re-downloads, preserve drip progress
    const { error: dbErr } = await db.from('guide_leads').upsert(
      {
        first_name: firstName.trim(),
        last_name:  lastName?.trim() || null,
        email:      email.toLowerCase().trim(),
        gclid:      gclid       || null,
        utm_source: utmSource   || null,
        utm_campaign: utmCampaign || null,
        utm_medium: utmMedium   || null,
        utm_content: utmContent || null,
        campaign:    'nssa-retention',
        next_drip_at: new Date(Date.now() + 3 * 86_400_000).toISOString(),
      },
      { onConflict: 'email', ignoreDuplicates: true }
    )
    if (dbErr) console.error('guide_leads upsert:', dbErr)

    // Confirmation email with download link
    await resend().emails.send({
      from: FROM,
      to: email,
      subject: `Here's your Social Security guide, ${firstName}`,
      text: [
        `Hi ${firstName},`,
        ``,
        `Your guide is ready:`,
        ``,
        `→ Top 10 Social Security Mistakes Advisors Make`,
        PDF_URL,
        ``,
        `One thing worth noting before you dig in: Mistake #4 is the one I see most often — and it's the one that costs clients the most. It's not an obscure edge case. It's a fundamental misunderstanding that shows up in mainstream advice all the time. Worth reading closely.`,
        ``,
        `Each mistake in the guide is built around a real client scenario, so you'll recognize them when you see them.`,
        ``,
        `— The ARPI Team`,
        `engage@arpinstitute.com`,
      ].join('\n'),
    })

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('top-10-mistakes error:', err)
    return NextResponse.json({ ok: false, error: 'Failed to submit. Please try again.' }, { status: 500 })
  }
}
