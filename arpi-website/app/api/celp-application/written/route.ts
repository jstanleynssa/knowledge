import { NextRequest, NextResponse } from 'next/server'
import { verifyApplicationToken } from '@/lib/celp-tokens'
import { getCelpSupabase } from '@/lib/celp-supabase'

export const runtime = 'nodejs'

export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get('celp_app_token')?.value
    const verified = token ? verifyApplicationToken(token) : null
    if (!verified) return NextResponse.json({ ok: false, error: 'Session expired.' }, { status: 401 })

    const { written_q1_text, written_q2_text, attestation_confirmed } = await req.json()

    if (!written_q1_text?.trim() || !written_q2_text?.trim() || !attestation_confirmed) {
      return NextResponse.json({ ok: false, error: 'Both responses and attestation are required.' }, { status: 400 })
    }

    const supabase = getCelpSupabase()

    const { error } = await supabase
      .from('celp_written_submissions')
      .update({
        written_q1_text: written_q1_text.trim(),
        written_q2_text: written_q2_text.trim(),
        attestation_confirmed: true,
        attestation_confirmed_at: new Date().toISOString(),
        submitted_at: new Date().toISOString(),
      })
      .eq('application_id', verified.applicationId)

    if (error) throw error

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('celp written error:', err)
    return NextResponse.json({ ok: false, error: 'Failed to save. Please try again.' }, { status: 500 })
  }
}
