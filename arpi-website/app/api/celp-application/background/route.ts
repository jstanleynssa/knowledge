import { NextRequest, NextResponse } from 'next/server'
import { verifyApplicationToken } from '@/lib/celp-tokens'
import { getCelpSupabase } from '@/lib/celp-supabase'

export const runtime = 'nodejs'

export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get('celp_app_token')?.value
    const verified = token ? verifyApplicationToken(token) : null
    if (!verified) return NextResponse.json({ ok: false, error: 'Session expired.' }, { status: 401 })

    const { current_occupation, relevant_background, track_interest } = await req.json()
    if (!current_occupation || !track_interest) {
      return NextResponse.json({ ok: false, error: 'Missing required fields.' }, { status: 400 })
    }

    const supabase = getCelpSupabase()

    // Upsert written_submissions record with background fields
    const { error } = await supabase
      .from('celp_written_submissions')
      .upsert({
        application_id: verified.applicationId,
        current_occupation,
        relevant_background,
        track_interest,
      }, { onConflict: 'application_id' })

    if (error) throw error

    // Advance application status
    await supabase
      .from('celp_applications')
      .update({ status: 'application_in_progress', formal_application_status: 'in_progress' })
      .eq('id', verified.applicationId)
      .eq('status', 'fee_paid')

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('celp background error:', err)
    return NextResponse.json({ ok: false, error: 'Failed to save. Please try again.' }, { status: 500 })
  }
}
