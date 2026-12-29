import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { Resend } from 'resend'

export const runtime = 'nodejs'

const FROM       = 'ARPI <engage@arpinstitute.com>'
const ENROLL_URL = 'https://arpinstitute.com/enroll'
const NSSA_URL   = 'https://arpinstitute.com/credentials/nssa'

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
        campaign:     'nssa-prospecting',
        next_drip_at: new Date(Date.now() + 3 * 86_400_000).toISOString(),
      },
      { onConflict: 'email', ignoreDuplicates: true }
    )
    if (dbErr) console.error('guide_leads upsert:', dbErr)

    await resend().emails.send({
      from: FROM,
      to: email,
      subject: `Here's your SS Advisor Playbook, ${firstName}`,
      text: [
        `Hi ${firstName},`,
        ``,
        `Here's the Social Security Advisor Playbook:`,
        ``,
        `→ The full guide: ${NSSA_URL}`,
        ``,
        `A few things worth flagging from the playbook before you dig in:`,
        ``,
        `1. The first meeting that matters most isn't the one where you pitch your services. It's the one where a pre-retiree asks a Social Security question and you answer it with a framework instead of a guess. That's the moment advisors with the NSSA® own.`,
        ``,
        `2. The displacement conversation. The playbook covers how to open a relationship with a pre-retiree who already has an advisor — using Social Security as the wedge. Most advisors think this is impossible. It's not.`,
        ``,
        `3. The CPA referral channel. CPAs care about one thing for their pre-retiree clients: don't surprise them. An advisor who catches IRMAA traps, coordinates SS with Roth conversions, and can explain the break-even analysis is exactly who CPAs want to refer to.`,
        ``,
        `The NSSA® is the credential that gives you the framework behind all of it. If you've been thinking about formalizing your Social Security expertise, that's what it's built for.`,
        ``,
        `→ Learn more about NSSA®: ${NSSA_URL}`,
        `→ Enroll now: ${ENROLL_URL}`,
        ``,
        `— The ARPI Team`,
        `engage@arpinstitute.com`,
      ].join('\n'),
    })

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('nssa-advisor-playbook error:', err)
    return NextResponse.json({ ok: false, error: 'Failed to submit. Please try again.' }, { status: 500 })
  }
}
