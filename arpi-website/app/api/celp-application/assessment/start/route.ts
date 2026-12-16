import { NextRequest, NextResponse } from 'next/server'
import { verifyApplicationToken } from '@/lib/celp-tokens'
import { getCelpSupabase } from '@/lib/celp-supabase'
import { TIMER_MINUTES } from '@/lib/celp-scoring'

export const runtime = 'nodejs'

export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get('celp_app_token')?.value
    const verified = token ? verifyApplicationToken(token) : null
    if (!verified) return NextResponse.json({ ok: false, error: 'Session expired.' }, { status: 401 })

    const supabase = getCelpSupabase()

    // Check if assessment already started
    const { data: existing } = await supabase
      .from('celp_assessment_submissions')
      .select('id, timer_started_at, timer_expires_at, submitted_at')
      .eq('application_id', verified.applicationId)
      .order('attempt_number', { ascending: false })
      .limit(1)
      .single()

    if (existing?.submitted_at) {
      return NextResponse.json({ ok: false, error: 'Assessment already submitted.' }, { status: 409 })
    }

    if (existing?.timer_started_at) {
      // Resume existing session
      return NextResponse.json({ ok: true, timerExpiresAt: existing.timer_expires_at, resumed: true })
    }

    // Start fresh
    const timerStartedAt = new Date()
    const timerExpiresAt = new Date(timerStartedAt.getTime() + TIMER_MINUTES * 60 * 1000)

    await supabase.from('celp_assessment_submissions').insert({
      application_id: verified.applicationId,
      timer_started_at: timerStartedAt.toISOString(),
      timer_expires_at: timerExpiresAt.toISOString(),
      honor_affirmed: true,
      honor_affirmed_at: timerStartedAt.toISOString(),
    })

    return NextResponse.json({ ok: true, timerExpiresAt: timerExpiresAt.toISOString(), resumed: false })
  } catch (err) {
    console.error('assessment start error:', err)
    return NextResponse.json({ ok: false, error: 'Failed to start assessment.' }, { status: 500 })
  }
}
