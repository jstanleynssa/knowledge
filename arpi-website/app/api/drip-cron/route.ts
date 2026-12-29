import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { Resend } from 'resend'

export const runtime = 'nodejs'

const FROM        = 'ARPI <engage@arpinstitute.com>'
const ENROLL_URL  = 'https://arpinstitute.com/enroll'
const NSSA_URL    = 'https://arpinstitute.com/credentials/nssa'
const IRMAACP_URL = 'https://arpinstitute.com/credentials/irmaacp'

function resend()   { return new Resend(process.env.RESEND_API_KEY) }
function supabase() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
}

type Step = { subject: string; body: (n: string) => string; nextDays: number | null }

// ─── Campaign 1: NSSA Retention (10 SS Mistakes) ────────────────────────────
const NSSA_RETENTION: Step[] = [
  {
    subject: 'The Social Security mistake that costs clients $50,000',
    nextDays: 4,
    body: n => [
      `Hi ${n},`,
      ``,
      `A few days ago you downloaded our guide on Social Security mistakes. I wanted to flag one in particular.`,
      ``,
      `Mistake #3: filing based on the client's own age rather than the household strategy.`,
      ``,
      `For married couples, the claiming decision isn't about one spouse in isolation — it's about optimizing the household. The difference between getting it right and getting it wrong can be $50,000 or more in lifetime benefits.`,
      ``,
      `Most advisors know Social Security exists. Very few have a framework for optimizing it. That's exactly what the NSSA® was built to address — 6 modules, real case studies, taught in part by a 35-year SSA veteran.`,
      ``,
      `→ ${NSSA_URL}`,
      ``,
      `— The ARPI Team`,
      `engage@arpinstitute.com`,
    ].join('\n'),
  },
  {
    subject: 'What 5,000+ advisors already know about Social Security',
    nextDays: 7,
    body: n => [
      `Hi ${n},`,
      ``,
      `The guide you downloaded covers what most advisors get wrong. The NSSA® covers what to do instead.`,
      ``,
      `It's the difference between recognizing a mistake and having a framework for the right answer — one you can walk a client through, document, and stand behind.`,
      ``,
      `Here's what the credential includes:`,
      `→ 6 CE hours (Insurance, CFP, or CPE)`,
      `→ 6 modules — from fundamentals to advanced strategies`,
      `→ Spousal, survivor, and disability coordination`,
      `→ A 35-year SSA veteran on faculty`,
      `→ Lifetime access with annually updated content`,
      ``,
      `5,000+ advisors have earned it. The ones who have it don't go back to guessing.`,
      ``,
      `Enroll: ${ENROLL_URL}`,
      `Single credential: $1,390 · NSSA® + IRMAACP™ bundle: $1,995`,
      ``,
      `— The ARPI Team`,
      `engage@arpinstitute.com`,
    ].join('\n'),
  },
  {
    subject: 'A direct question about your Social Security training',
    nextDays: 7,
    body: n => [
      `Hi ${n},`,
      ``,
      `I'll be direct: do you have a formal framework for Social Security planning, or are you working from general knowledge?`,
      ``,
      `For most advisors, it's the second one — not because they're not good at their jobs, but because there's almost no formal training available. The NSSA® exists specifically to fill that gap.`,
      ``,
      `→ Enroll in NSSA® — $1,390 all-in`,
      `→ Enroll in NSSA® + IRMAACP™ Bundle — $1,995 (saves $785)`,
      ``,
      `Both include the exam, certification, and first-year membership. No upsell after checkout.`,
      ``,
      `${ENROLL_URL}`,
      ``,
      `— The ARPI Team`,
      `engage@arpinstitute.com`,
    ].join('\n'),
  },
  {
    subject: 'Last note from me',
    nextDays: null,
    body: n => [
      `Hi ${n},`,
      ``,
      `I've sent a few emails since you downloaded the guide. This is the last one.`,
      ``,
      `If Social Security planning isn't a focus right now, that's fine. Keep the guide — it's a useful reference whenever you need it.`,
      ``,
      `If you do want to formalize your expertise, the NSSA® will still be here: ${NSSA_URL}`,
      ``,
      `One thing worth knowing: the clients who ask the most Social Security questions are usually planning to retire in the next 3–5 years — your highest-value relationships. The advisors who can answer those questions confidently are the ones who keep them.`,
      ``,
      `Take care.`,
      ``,
      `— The ARPI Team`,
      `engage@arpinstitute.com`,
    ].join('\n'),
  },
]

// ─── Campaign 2: NSSA Prospecting (SS Advisor Playbook) ─────────────────────
const NSSA_PROSPECTING: Step[] = [
  {
    subject: 'The first meeting where Social Security comes up',
    nextDays: 4,
    body: n => [
      `Hi ${n},`,
      ``,
      `A few days ago you downloaded the SS Advisor Playbook. I wanted to pull out one piece before you dig into the full thing.`,
      ``,
      `Section 2 covers the Social Security conversation in a first meeting. Here's the core idea:`,
      ``,
      `Pre-retirees don't lead with "tell me your investment philosophy." They lead with questions they're already worried about — and the most common one right now is Social Security. When's the right time to file? Should my spouse file first? Can I still work?`,
      ``,
      `The advisor who answers that question with a framework instead of a guess owns the meeting. The advisor who says "it depends, we'd need to look at that" and moves on loses it.`,
      ``,
      `The NSSA® gives you the framework — not just the answer, but how to explain it, document it, and stand behind it.`,
      ``,
      `→ ${NSSA_URL}`,
      ``,
      `— The ARPI Team`,
      `engage@arpinstitute.com`,
    ].join('\n'),
  },
  {
    subject: 'How NSSA-certified advisors win CPA referrals',
    nextDays: 7,
    body: n => [
      `Hi ${n},`,
      ``,
      `The playbook has a full section on building a CPA referral channel around Social Security. Here's the short version:`,
      ``,
      `CPAs don't refer to advisors who say "I focus on investments." They refer to advisors who can solve a specific problem their clients have — and Social Security is one CPAs can't solve themselves.`,
      ``,
      `The SS optimization conversation — household strategy, Roth conversion timing, the earnings test, survivor benefits — sits squarely in what CPAs want handled for their pre-retiree clients. An advisor who can walk into a CPA's office and have that conversation at a framework level gets referrals. Most advisors can't get there.`,
      ``,
      `The NSSA® is the credential that gets you there: 6 modules, CE credit, taught in part by a 35-year SSA veteran.`,
      ``,
      `→ Enroll in NSSA® — $1,390`,
      `→ NSSA® + IRMAACP™ Bundle — $1,995 (saves $785)`,
      `${ENROLL_URL}`,
      ``,
      `— The ARPI Team`,
      `engage@arpinstitute.com`,
    ].join('\n'),
  },
  {
    subject: 'A direct question about your competitive positioning',
    nextDays: 7,
    body: n => [
      `Hi ${n},`,
      ``,
      `Direct question: how do you differentiate yourself from other advisors to a pre-retiree who's interviewing multiple people?`,
      ``,
      `The honest answer for most advisors is: not easily. Investment philosophy, fee structure, and years of experience are table stakes. Everyone says similar things.`,
      ``,
      `Social Security optimization is a differentiator that's specific, verifiable, and directly relevant to what pre-retirees are worried about. The NSSA® credential makes it visible — it shows up in your bio, your marketing, and your introductions.`,
      ``,
      `→ Enroll in NSSA®: ${NSSA_URL}`,
      `→ Enroll now: ${ENROLL_URL}`,
      ``,
      `— The ARPI Team`,
      `engage@arpinstitute.com`,
    ].join('\n'),
  },
  {
    subject: 'Last note from me',
    nextDays: null,
    body: n => [
      `Hi ${n},`,
      ``,
      `This is the last email in this sequence. I'll keep it short.`,
      ``,
      `If Social Security isn't a focus right now, keep the playbook — it's a useful reference when it becomes one.`,
      ``,
      `If you're ready to formalize your expertise, the NSSA® is still at ${NSSA_URL}.`,
      ``,
      `One thing that's true regardless of timing: the advisors who get the most pre-retiree referrals aren't the ones with the best investment track record. They're the ones who can have the Social Security conversation competently. It's a narrow bar that most advisors haven't cleared.`,
      ``,
      `Take care.`,
      ``,
      `— The ARPI Team`,
      `engage@arpinstitute.com`,
    ].join('\n'),
  },
]

// ─── Campaign 3: IRMAACP Retention (7 IRMAA Mistakes) ───────────────────────
const IRMAACP_RETENTION: Step[] = [
  {
    subject: 'The Roth conversion that triggered 3 years of IRMAA surcharges',
    nextDays: 4,
    body: n => [
      `Hi ${n},`,
      ``,
      `A few days ago you downloaded the IRMAA Alert guide. I wanted to flag the mistake I see most often in advisor practices.`,
      ``,
      `Mistake #2 from the guide: Roth conversions without IRMAA awareness.`,
      ``,
      `Here's how it plays out. An advisor recommends a Roth conversion in year one of a client's retirement — perfectly reasonable from a tax diversification standpoint. But the conversion pushes MAGI over an IRMAA threshold. Because of the two-year look-back, the client pays elevated Medicare premiums for the next two years. If the conversion was large enough, it may push them over a cliff into the next bracket.`,
      ``,
      `An IRMAA-aware Roth conversion strategy sizes the conversion to stay inside the bracket, not just below the top marginal rate. Most advisors aren't doing this. The ones who are keep clients.`,
      ``,
      `The IRMAACP™ gives you the full framework: thresholds, brackets, look-back rules, appeal process, and how to integrate IRMAA into every income planning conversation.`,
      ``,
      `→ ${IRMAACP_URL}`,
      ``,
      `— The ARPI Team`,
      `engage@arpinstitute.com`,
    ].join('\n'),
  },
  {
    subject: 'What IRMAA-certified advisors catch that others miss',
    nextDays: 7,
    body: n => [
      `Hi ${n},`,
      ``,
      `The guide covers 7 mistakes. Here's a brief look at three more that IRMAACP™-certified advisors catch routinely:`,
      ``,
      `The look-back trap: IRMAA is based on MAGI from two years prior. That means a client turning 65 in 2027 is being judged on 2025 income. If you're not monitoring this 24-30 months out, you're already behind.`,
      ``,
      `The capital gains cliff: A client sells a rental property or liquidates a large taxable position. If that event pushes MAGI over an IRMAA threshold, the Medicare surcharge applies for the following two years. This is entirely preventable with timing awareness.`,
      ``,
      `The appeal window: If a client had a qualifying life-changing event (retirement, divorce, death of a spouse, reduced income), they can appeal their IRMAA surcharge using SSA Form SSA-44. Most advisors — and most clients — never know this. That's money sitting on the table.`,
      ``,
      `The IRMAACP™ covers all of this in depth: 4 CE hours, full exam, lifetime access with annual updates.`,
      ``,
      `→ Enroll in IRMAACP™ — $1,390`,
      `→ NSSA® + IRMAACP™ Bundle — $1,995 (saves $785)`,
      `${ENROLL_URL}`,
      ``,
      `— The ARPI Team`,
      `engage@arpinstitute.com`,
    ].join('\n'),
  },
  {
    subject: 'A direct question about your Roth conversion process',
    nextDays: 7,
    body: n => [
      `Hi ${n},`,
      ``,
      `Direct question: when you recommend a Roth conversion, do you check the IRMAA thresholds before sizing it?`,
      ``,
      `If the answer is yes, the IRMAACP™ will deepen your framework and give you a credential to prove it.`,
      ``,
      `If the answer is no — or "sometimes" — the IRMAACP™ is exactly what changes that. It's not a theoretical exercise. It's a practical planning framework that shows up in real conversations with real clients who have real Medicare bills.`,
      ``,
      `→ Enroll in IRMAACP™: ${IRMAACP_URL}`,
      `→ Enroll now: ${ENROLL_URL}`,
      ``,
      `— The ARPI Team`,
      `engage@arpinstitute.com`,
    ].join('\n'),
  },
  {
    subject: 'Last note from me',
    nextDays: null,
    body: n => [
      `Hi ${n},`,
      ``,
      `Last email in this sequence. I'll keep it short.`,
      ``,
      `If IRMAA isn't a priority right now, keep the guide — the thresholds and mistake list are useful reference material.`,
      ``,
      `If you're ready to close the gap, the IRMAACP™ is at ${IRMAACP_URL}.`,
      ``,
      `One thing worth leaving you with: IRMAA surcharges are not a niche problem. Every client approaching 63 with income above ~$106K (individual) is in the zone. That's a significant portion of most advisory books. The advisors who catch this keep those clients. The ones who miss it lose them — usually without ever knowing why.`,
      ``,
      `Take care.`,
      ``,
      `— The ARPI Team`,
      `engage@arpinstitute.com`,
    ].join('\n'),
  },
]

// ─── Campaign 4: IRMAACP Prospecting (5-Year IRMAA Window) ──────────────────
const IRMAACP_PROSPECTING: Step[] = [
  {
    subject: 'The CPA who started referring after one IRMAA conversation',
    nextDays: 4,
    body: n => [
      `Hi ${n},`,
      ``,
      `A few days ago you downloaded The 5-Year IRMAA Window guide. I wanted to share the scenario the guide is built around.`,
      ``,
      `An advisor calls a CPA to introduce himself. The CPA is polite but not interested. The advisor asks one question before they hang up: "Do any of your clients approaching 65 have income above $106,000?" The CPA pauses. "Yes, a few." The advisor says: "I want to show you something about IRMAA — it may be costing some of them money you don't know about."`,
      ``,
      `That CPA took the meeting. Within 90 days, he'd referred three clients.`,
      ``,
      `The reason it worked: the advisor had a specific, credible answer to a problem the CPA cared about — and a credential (IRMAACP™) to prove he wasn't just winging it.`,
      ``,
      `→ ${IRMAACP_URL}`,
      ``,
      `— The ARPI Team`,
      `engage@arpinstitute.com`,
    ].join('\n'),
  },
  {
    subject: "Who's in the 5-year window right now",
    nextDays: 7,
    body: n => [
      `Hi ${n},`,
      ``,
      `The guide covers how to identify clients currently in the IRMAA window. Here's the short version:`,
      ``,
      `Any client who is 60–64 is in the window. IRMAA will apply to their Medicare premiums starting at 65, based on income from two years prior. That means:`,
      ``,
      `→ A 63-year-old's 2027 decisions affect 2029 Medicare premiums`,
      `→ A 62-year-old's 2027 decisions affect 2028 Medicare premiums`,
      `→ A 60-year-old is building the foundation right now`,
      ``,
      `Segment your book. Find clients aged 60–64 with income over $103,000 (individual) or $206,000 (married). Those are your IRMAA conversations for Q1.`,
      ``,
      `The IRMAACP™ gives you the framework to have those conversations — the thresholds, the cliff zones, the planning levers, the CPA referral language.`,
      ``,
      `→ Enroll in IRMAACP™ — $1,390`,
      `→ NSSA® + IRMAACP™ Bundle — $1,995 (saves $785)`,
      `${ENROLL_URL}`,
      ``,
      `— The ARPI Team`,
      `engage@arpinstitute.com`,
    ].join('\n'),
  },
  {
    subject: 'A direct question about your pre-retiree pipeline',
    nextDays: 7,
    body: n => [
      `Hi ${n},`,
      ``,
      `Direct question: how are you systematically getting in front of clients aged 60–64 with significant income?`,
      ``,
      `For most advisors, it's referrals from existing clients — which is slow and unpredictable. IRMAA changes that because it gives you two systematic channels: CPA referrals (income-based clients who need IRMAA awareness) and existing-book conversations (you already have the relationship, you just need the reason to initiate a planning review).`,
      ``,
      `Both channels open with IRMAA expertise. The IRMAACP™ gives you that expertise and the credential to position it.`,
      ``,
      `→ Explore IRMAACP™: ${IRMAACP_URL}`,
      `→ Enroll now: ${ENROLL_URL}`,
      ``,
      `— The ARPI Team`,
      `engage@arpinstitute.com`,
    ].join('\n'),
  },
  {
    subject: 'Last note from me',
    nextDays: null,
    body: n => [
      `Hi ${n},`,
      ``,
      `Last email from me on this topic.`,
      ``,
      `If the 5-year window isn't the right focus right now, keep the guide — the segmentation framework and CPA conversation scripts are useful whenever the timing is right.`,
      ``,
      `If you're ready to build the IRMAA channel, the IRMAACP™ is at ${IRMAACP_URL}.`,
      ``,
      `One thing that's true whether you get the credential or not: the 5-year window closes. Every year that passes without an IRMAA-aware planning conversation is a year where someone else is having it — or no one is, and your client finds out when the Medicare bill arrives.`,
      ``,
      `Take care.`,
      ``,
      `— The ARPI Team`,
      `engage@arpinstitute.com`,
    ].join('\n'),
  },
]

// ─── Sequence map ────────────────────────────────────────────────────────────
const STEPS_MAP: Record<string, Step[]> = {
  'nssa-retention':     NSSA_RETENTION,
  'nssa-prospecting':   NSSA_PROSPECTING,
  'irmaacp-retention':  IRMAACP_RETENTION,
  'irmaacp-prospecting': IRMAACP_PROSPECTING,
}

// ─── Cron handler ────────────────────────────────────────────────────────────
export async function GET(req: NextRequest) {
  const auth = req.headers.get('authorization')
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const db = supabase()
  const r  = resend()

  const { data: leads, error } = await db
    .from('guide_leads')
    .select('id, email, first_name, drip_step, campaign')
    .lte('next_drip_at', new Date().toISOString())
    .eq('drip_paused', false)
    .eq('purchased', false)
    .lt('drip_step', 4)
    .limit(200)

  if (error) {
    console.error('drip-cron fetch:', error)
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 })
  }

  let sent = 0
  for (const lead of (leads ?? [])) {
    // Default NULL campaign (pre-migration leads) to nssa-retention
    const campaignKey = lead.campaign ?? 'nssa-retention'
    const steps = STEPS_MAP[campaignKey] ?? NSSA_RETENTION
    const step  = steps[lead.drip_step]
    if (!step) continue

    try {
      await r.emails.send({
        from: FROM,
        to: lead.email,
        subject: step.subject,
        text: step.body(lead.first_name),
      })
      const done = step.nextDays === null
      await db.from('guide_leads').update({
        drip_step:    lead.drip_step + 1,
        drip_paused:  done,
        next_drip_at: done ? null : new Date(Date.now() + step.nextDays! * 86_400_000).toISOString(),
      }).eq('id', lead.id)
      sent++
    } catch (e) {
      console.error(`drip-cron send error (${lead.email}):`, e)
    }
  }

  return NextResponse.json({ ok: true, sent, total: leads?.length ?? 0 })
}
