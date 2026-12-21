import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export const runtime = 'nodejs'

function getSupabase() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  // Admin auth via cookie
  const auth = req.cookies.get('admin_auth')?.value
  if (!process.env.ADMIN_PASSWORD || auth !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { status, internal_notes, panel_finding, sanction_imposed, decision_notes } = await req.json()

    const supabase = getSupabase()
    const update: Record<string, unknown> = {}
    if (status !== undefined) update.status = status
    if (internal_notes !== undefined) update.internal_notes = internal_notes
    if (panel_finding !== undefined) update.panel_finding = panel_finding
    if (sanction_imposed !== undefined) update.sanction_imposed = sanction_imposed || null
    if (decision_notes !== undefined) update.decision_notes = decision_notes

    // Set decision_date if moving to a final status
    const finalStatuses = ['dismissed', 'dismissed_screening', 'informal_resolution', 'sanctioned', 'closed']
    if (status && finalStatuses.includes(status)) {
      update.decision_date = new Date().toISOString()
    }

    const { error } = await supabase.from('arpi_ethics_complaints').update(update).eq('id', id)
    if (error) throw error

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('ethics complaint PATCH error:', err)
    return NextResponse.json({ ok: false, error: 'Failed to update.' }, { status: 500 })
  }
}
