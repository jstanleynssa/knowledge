import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { Resend } from 'resend'

export const runtime = 'nodejs'

const FROM        = 'ARPI <engage@arpinstitute.com>'
const ENROLL_URL  = 'https://arpinstitute.com/enroll'
const IRMAACP_URL = 'https://arpinstitute.com/credentials/irmaacp'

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
        campaign:     'irmaacp-prospecting',
        next_drip_at: new Date(Date.now() + 3 * 86_400_000).toISOString(),
      },
      { onConflict: 'email', ignoreDuplicates: true }
    )
    if (dbErr) console.error('guide_leads upsert:', dbErr)

    await resend().emails.send({
      from: FROM,
      to: email,
      subject: `Your 5-Year IRMAA Window guide is here, ${firstName}`,
      text: [
        `Hi ${firstName},`,
        ``,
        `Here's your guide — The 5-Year IRMAA Window: A Financial Advisor's Guide to Medicare-Aware Planning and Pre-Retiree Growth.`,
        ``,
        `→ Learn more about IRMAACP™: ${IRMAACP_URL}`,
        ``,
        `A few things worth flagging from the guide:`,
        ``,
        `1. The 5-year window is a business development window, not just a planning window. Every client who is 60-64 right now is making income decisions that affect their Medicare costs for years. That's your entry point — not "would you like a Medicare review" but "let me show you what's happening with your MAGI right now."`,
        ``,
        `2. The CPA referral angle. CPAs deal with the income side of their clients' lives every day. IRMAA lives exactly at the intersection of income planning and Medicare costs — which is exactly where CPAs want to refer out. An advisor who can walk into a CPA's office and explain the IRMAA thresholds, the look-back rule, and the cliff zones will get referrals. Most advisors can't do that.`,
        ``,
        `3. How to identify who's in the window. The guide walks through how to segment your existing book — clients aged 60-64, clients approaching high-MAGI years, clients with pending Roth conversions or asset sales. These are the conversations to start in Q1.`,
        ``,
        `The IRMAACP™ gives you the full framework — not just what IRMAA is, but how to integrate it into every planning conversation and every CPA referral relationship.`,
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
    console.error('irmaa-5-year-window error:', err)
    return NextResponse.json({ ok: false, error: 'Failed to submit. Please try again.' }, { status: 500 })
  }
}
