import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { Resend } from 'resend'

export const runtime = 'nodejs'

const FROM         = 'ARPI <engage@arpinstitute.com>'
const ENROLL_URL   = 'https://arpinstitute.com/enroll'
const IRMAACP_URL  = 'https://arpinstitute.com/credentials/irmaacp'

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

    const { error: dbErr } = await db.from('guide_leads').upsert(
      {
        first_name:   firstName.trim(),
        last_name:    lastName?.trim() || null,
        email:        email.toLowerCase().trim(),
        gclid:        gclid        || null,
        utm_source:   utmSource    || null,
        utm_campaign: utmCampaign  || null,
        utm_medium:   utmMedium    || null,
        utm_content:  utmContent   || null,
        campaign:     'irmaacp-retention',
        next_drip_at: new Date(Date.now() + 3 * 86_400_000).toISOString(),
      },
      { onConflict: 'email', ignoreDuplicates: true }
    )
    if (dbErr) console.error('guide_leads upsert:', dbErr)

    await resend().emails.send({
      from: FROM,
      to: email,
      subject: `Your IRMAA Alert guide is here, ${firstName}`,
      text: [
        `Hi ${firstName},`,
        ``,
        `Here's your IRMAA Alert guide — the 7 mistakes that cost clients thousands in Medicare premiums:`,
        ``,
        `→ Learn more about IRMAACP™: ${IRMAACP_URL}`,
        ``,
        `Before you dig in, let me flag the three mistakes I see most often:`,
        ``,
        `Mistake #1 — The look-back trap. IRMAA is based on MAGI from two years prior. That means a client turning 65 in 2027 is being judged on 2025 income. If you're not monitoring this 2 years out, you're already behind.`,
        ``,
        `Mistake #2 — The Roth conversion cliff. The IRMAA surcharge brackets are step functions, not slopes. A single dollar of MAGI over a threshold can trigger thousands in surcharges. Advisors who don't know exactly where the cliffs are are running Roth conversions blind.`,
        ``,
        `Mistake #3 — The appeal window. If a client had a qualifying life-changing event (retirement, divorce, death of a spouse, work stoppage), they can appeal their IRMAA surcharge. Most advisors — and most clients — never know this. That's money sitting on the table.`,
        ``,
        `The guide covers all seven. Each one is built around the kind of scenario you'll recognize from your own book.`,
        ``,
        `The IRMAACP™ is the credential built to give you the full framework — not just the mistakes, but the planning variables, the thresholds, the appeal process, and the conversations with clients.`,
        ``,
        `→ Explore IRMAACP™: ${IRMAACP_URL}`,
        `→ Enroll now: ${ENROLL_URL}`,
        ``,
        `— The ARPI Team`,
        `engage@arpinstitute.com`,
      ].join('\n'),
    })

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('irmaa-mistakes-guide error:', err)
    return NextResponse.json({ ok: false, error: 'Failed to submit. Please try again.' }, { status: 500 })
  }
}
