'use client'
import { useState } from 'react'
import Link from 'next/link'

const GREEN = '#2a6b54'
const GREEN_LIGHT = '#d9ede5'

const SECTION_LABELS: Record<number, string> = {
  1: 'Boundaries, Consent, Confidentiality & Referral',
  2: 'Organizing Information & Following Instructions',
  3: 'Reading & Scenario Comprehension',
  4: 'Professional Communication & Role Awareness',
}
const SECTION_MAX: Record<number, number> = { 1: 12, 2: 8, 3: 6, 4: 4 }
const CRITICAL_ITEMS = [2, 3, 5, 8, 11]

function fmt(iso: string | null) {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York' })
}

type TabId = 'applicant' | 'written' | 'assessment' | 'background' | 'decision'

const BOILERPLATE_DENIAL = (firstName: string) => `Dear ${firstName},

Thank you for taking the time to apply to the CELP® (Certified End-of-Life Planner) credential program. After carefully reviewing your application, we are unable to offer you admission at this time.

We encourage you to continue developing your skills and experience in end-of-life planning and to consider reapplying in the future.

If you have questions about this decision, please contact us at admissions@arpinstitute.com.

Warm regards,
ARPI Admissions
Advanced Retirement Planning Institute
admissions@arpinstitute.com`

export default function CelpApplicationDetail({ app, written, assessment, decisions, bgEvents }: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  app: Record<string, any>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  written: Record<string, any> | null
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  assessment: Record<string, any> | null
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  decisions: Record<string, any>[]
  bgEvents: Array<{ received_at: string; event_type: string; status: string | null }>

}) {
  const [tab, setTab] = useState<TabId>('applicant')
  const [decision, setDecision] = useState('')
  const [notes, setNotes] = useState('')
  const [enrollmentLink, setEnrollmentLink] = useState('')
  const [denialBody, setDenialBody] = useState(BOILERPLATE_DENIAL(app.first_name as string))
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null)

  const firstName = app.first_name as string
  const lastName = app.last_name as string
  const email = app.email as string
  const status = app.status as string
  const bgStatus = app.background_check_status as string
  const canDecide = status === 'review_pending' || status === 'clarification_requested'

  async function submitDecision() {
    if (!decision) return
    if (decision === 'denied' && !denialBody.trim()) { alert('Denial email body is required.'); return }
    setSubmitting(true)
    setResult(null)
    try {
      const res = await fetch(`/api/celp-admin/${app.id}/decide`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          decision,
          notes: notes || null,
          enrollment_link: decision === 'approved' ? enrollmentLink : undefined,
          denial_email_body: decision === 'denied' ? denialBody : undefined,
        }),
      })
      const data = await res.json()
      setResult({ ok: data.ok, message: data.ok ? 'Decision recorded and email sent.' : (data.error ?? 'Error.') })
    } finally {
      setSubmitting(false)
    }
  }

  const scoreTotal = assessment?.score_total as number | null
  const passed = assessment?.passed as boolean | null
  const criticalMissed = (assessment?.critical_items_missed as number[] | null) ?? []
  const sectionFlags = (assessment?.section_flags as string[] | null) ?? []

  const TABS: { id: TabId; label: string }[] = [
    { id: 'applicant', label: 'Applicant' },
    { id: 'written', label: 'Written Statements' },
    { id: 'assessment', label: 'Assessment' },
    { id: 'background', label: 'Background Check' },
    { id: 'decision', label: 'Decision' },
  ]

  const field = (label: string, value: string | number | null | undefined) => (
    <div style={{ marginBottom: 16 }}>
      <div style={{ fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#6b7280', marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: '0.92rem', color: '#111' }}>{value as string || '—'}</div>
    </div>
  )

  return (
    <div style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif', minHeight: '100vh', background: '#f8f9fa' }}>
      {/* Header */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '20px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <Link href="/admin/celp-applications" style={{ fontSize: '0.82rem', color: GREEN, textDecoration: 'none' }}>← Applications</Link>
          <h1 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#111', margin: '8px 0 4px' }}>{firstName} {lastName}</h1>
          <p style={{ fontSize: '0.84rem', color: '#6b7280', margin: 0 }}>{email} · Applied {fmt(app.created_at as string)}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.78rem', color: '#6b7280', marginBottom: 4 }}>Status</div>
          <div style={{ fontWeight: 700, color: status === 'review_pending' ? '#dc2626' : status === 'approved' ? GREEN : '#374151', fontSize: '0.95rem', textTransform: 'capitalize' }}>
            {status.replace(/_/g, ' ')}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '0 40px', display: 'flex', gap: 0 }}>
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            style={{ padding: '14px 20px', border: 'none', background: 'transparent', cursor: 'pointer',
              borderBottom: tab === t.id ? `3px solid ${GREEN}` : '3px solid transparent',
              fontWeight: tab === t.id ? 700 : 400, color: tab === t.id ? GREEN : '#6b7280',
              fontSize: '0.88rem', whiteSpace: 'nowrap' }}>
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ maxWidth: 820, margin: '32px auto', padding: '0 40px' }}>

        {/* APPLICANT TAB */}
        {tab === 'applicant' && (
          <div style={{ background: '#fff', borderRadius: 8, padding: '32px 36px', boxShadow: '0 1px 6px rgba(0,0,0,0.06)' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 24px', color: '#111' }}>Personal Information</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 40px' }}>
              {field('Full Name', `${firstName} ${lastName}`)}
              {field('Email', email)}
              {field('Phone', app.phone as string)}
              {field('Date of Birth', app.dob as string)}
              {field('Address', `${app.address_street}, ${app.address_city}, ${app.address_state} ${app.address_zip}`)}
              {field('Referral Source', app.referral_source as string)}
            </div>
            {app.interest_statement && (
              <div style={{ marginTop: 16 }}>
                {field('Interest Statement', app.interest_statement as string)}
              </div>
            )}
            <div style={{ borderTop: '1px solid #f3f4f6', marginTop: 24, paddingTop: 20 }}>
              <h3 style={{ fontSize: '0.88rem', fontWeight: 700, margin: '0 0 16px', color: '#374151' }}>Professional Background</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 40px' }}>
                {field('Current Occupation', written?.current_occupation as string)}
                {field('Track Interest', (written?.track_interest as string)?.replace(/_/g, ' '))}
              </div>
              {written?.relevant_background && field('Relevant Background', written.relevant_background as string)}
            </div>
          </div>
        )}

        {/* WRITTEN STATEMENTS TAB */}
        {tab === 'written' && (
          <div style={{ background: '#fff', borderRadius: 8, padding: '32px 36px', boxShadow: '0 1px 6px rgba(0,0,0,0.06)' }}>
            {!written ? (
              <p style={{ color: '#6b7280' }}>Written statements not yet submitted.</p>
            ) : (
              <>
                <div style={{ marginBottom: 36 }}>
                  <div style={{ background: GREEN_LIGHT, borderRadius: 6, padding: '10px 14px', marginBottom: 16, fontSize: '0.8rem', color: GREEN }}>
                    <strong>Look for:</strong> Respect for the other person's choices, steadiness, appropriate help-seeking, and reflection — not a hero narrative.
                  </div>
                  <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#111', margin: '0 0 12px' }}>
                    1. Describe a time you supported someone through a difficult decision, loss, or major life change.
                  </h3>
                  <div style={{ fontSize: '0.92rem', color: '#374151', lineHeight: 1.75, whiteSpace: 'pre-wrap', background: '#f9fafb', padding: '16px 20px', borderRadius: 6 }}>
                    {written.written_q1_text as string || '—'}
                  </div>
                </div>
                <div>
                  <div style={{ background: GREEN_LIGHT, borderRadius: 6, padding: '10px 14px', marginBottom: 16, fontSize: '0.8rem', color: GREEN }}>
                    <strong>Look for:</strong> Self-awareness and a concrete plan — not "I don't anticipate any challenges."
                  </div>
                  <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#111', margin: '0 0 12px' }}>
                    2. What is the biggest challenge you expect while completing CELP® and launching your practice, and what is your plan for it?
                  </h3>
                  <div style={{ fontSize: '0.92rem', color: '#374151', lineHeight: 1.75, whiteSpace: 'pre-wrap', background: '#f9fafb', padding: '16px 20px', borderRadius: 6 }}>
                    {written.written_q2_text as string || '—'}
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* ASSESSMENT TAB */}
        {tab === 'assessment' && (
          <div style={{ background: '#fff', borderRadius: 8, padding: '32px 36px', boxShadow: '0 1px 6px rgba(0,0,0,0.06)' }}>
            {scoreTotal == null ? (
              <p style={{ color: '#6b7280' }}>Assessment not yet submitted.</p>
            ) : (
              <>
                <div style={{ display: 'flex', gap: 24, marginBottom: 28, flexWrap: 'wrap' }}>
                  <div style={{ background: passed ? '#ecfdf5' : '#fef2f2', border: `1px solid ${passed ? '#6ee7b7' : '#fca5a5'}`, borderRadius: 8, padding: '20px 28px', textAlign: 'center', minWidth: 140 }}>
                    <div style={{ fontSize: '2rem', fontWeight: 800, color: passed ? GREEN : '#dc2626' }}>{scoreTotal}/30</div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: passed ? GREEN : '#dc2626', marginTop: 4 }}>{passed ? 'PASS' : 'FAIL'}</div>
                  </div>
                  {criticalMissed.length > 0 && (
                    <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 8, padding: '16px 20px' }}>
                      <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#dc2626', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.04em' }}>⚠ Critical Items Missed</div>
                      <div style={{ fontSize: '0.9rem', color: '#374151' }}>Q{criticalMissed.join(', Q')}</div>
                      <div style={{ fontSize: '0.78rem', color: '#6b7280', marginTop: 4 }}>Follow-up conversation required</div>
                    </div>
                  )}
                </div>

                <h3 style={{ fontSize: '0.88rem', fontWeight: 700, color: '#374151', margin: '0 0 16px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Section Scores</h3>
                {assessment && [1, 2, 3, 4].map(s => {
                  const score = assessment[`score_section_${s}`] as number | null
                  const max = SECTION_MAX[s]
                  const pct = score != null ? Math.round((score / max) * 100) : 0
                  const flagged = sectionFlags.includes(`Section ${s}`)
                  return (
                    <div key={s} style={{ marginBottom: 14 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: 4 }}>
                        <span style={{ color: '#374151', fontWeight: flagged ? 700 : 400 }}>
                          Section {s}: {SECTION_LABELS[s]}
                          {flagged && <span style={{ color: '#dc2626', marginLeft: 8 }}>⚠ below 50%</span>}
                        </span>
                        <span style={{ fontWeight: 700, color: flagged ? '#dc2626' : '#111' }}>{score ?? '—'}/{max}</span>
                      </div>
                      <div style={{ background: '#f3f4f6', borderRadius: 4, height: 8, overflow: 'hidden' }}>
                        <div style={{ background: flagged ? '#dc2626' : GREEN, height: '100%', width: `${pct}%`, borderRadius: 4 }} />
                      </div>
                    </div>
                  )
                })}

                <div style={{ marginTop: 20, fontSize: '0.8rem', color: '#6b7280' }}>
                  Submitted: {fmt(assessment ? assessment.submitted_at as string : null)}
                  {assessment?.timer_expired ? <span style={{ color: '#dc2626', marginLeft: 12 }}>⚠ Timer expired</span> : null}
                </div>
              </>
            )}
          </div>
        )}

        {/* BACKGROUND CHECK TAB */}
        {tab === 'background' && (
          <div style={{ background: '#fff', borderRadius: 8, padding: '32px 36px', boxShadow: '0 1px 6px rgba(0,0,0,0.06)' }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 24 }}>
              <div style={{
                fontSize: '1.1rem', fontWeight: 800, color: bgStatus === 'clear' ? GREEN : bgStatus === 'consider' ? '#dc2626' : '#6b7280',
                background: bgStatus === 'clear' ? '#ecfdf5' : bgStatus === 'consider' ? '#fef2f2' : '#f3f4f6',
                padding: '12px 20px', borderRadius: 8, textTransform: 'capitalize'
              }}>
                {bgStatus.replace(/_/g, ' ')}
              </div>
              {app.checkr_candidate_id && <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>Checkr Candidate: {app.checkr_candidate_id as string}</div>}
            </div>
            {bgEvents.length > 0 && (
              <>
                <h3 style={{ fontSize: '0.84rem', fontWeight: 700, color: '#374151', margin: '0 0 12px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Events</h3>
                {bgEvents.map((ev, i) => (
                  <div key={i} style={{ display: 'flex', gap: 16, padding: '10px 0', borderBottom: '1px solid #f3f4f6', fontSize: '0.84rem' }}>
                    <span style={{ color: '#6b7280', minWidth: 160 }}>{fmt(ev.received_at)}</span>
                    <span style={{ color: '#374151' }}>{ev.event_type}</span>
                    {ev.status && <span style={{ color: ev.status === 'clear' ? GREEN : '#dc2626', fontWeight: 600 }}>{ev.status}</span>}
                  </div>
                ))}
              </>
            )}
          </div>
        )}

        {/* DECISION TAB */}
        {tab === 'decision' && (
          <div>
            {/* Prior decisions */}
            {decisions.length > 0 && (
              <div style={{ background: '#fff', borderRadius: 8, padding: '24px 28px', boxShadow: '0 1px 6px rgba(0,0,0,0.06)', marginBottom: 24 }}>
                <h3 style={{ fontSize: '0.84rem', fontWeight: 700, color: '#374151', margin: '0 0 16px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Decision History</h3>
                {decisions.map((d, i) => (
                  <div key={i} style={{ padding: '12px 0', borderBottom: '1px solid #f3f4f6', fontSize: '0.88rem' }}>
                    <span style={{ fontWeight: 700, textTransform: 'capitalize', color: d.decision === 'approved' ? GREEN : d.decision === 'denied' ? '#dc2626' : '#374151' }}>
                      {(d.decision as string).replace(/_/g, ' ')}
                    </span>
                    <span style={{ color: '#6b7280', marginLeft: 12 }}>{fmt(d.created_at as string)}</span>
                    {d.notes && <div style={{ color: '#374151', marginTop: 6 }}>{d.notes as string}</div>}
                  </div>
                ))}
              </div>
            )}

            {/* Decision form */}
            <div style={{ background: '#fff', borderRadius: 8, padding: '32px 36px', boxShadow: '0 1px 6px rgba(0,0,0,0.06)' }}>
              <h2 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 20px', color: '#111' }}>
                {canDecide ? 'Make a Decision' : 'Application not yet ready for decision'}
              </h2>

              {!canDecide && (
                <p style={{ color: '#6b7280', fontSize: '0.88rem' }}>
                  Decision is available once both the application and background check are complete.
                  Current status: <strong>{status.replace(/_/g, ' ')}</strong>
                </p>
              )}

              {canDecide && (
                <>
                  <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
                    {[
                      { value: 'approved', label: '✓ Approve', color: GREEN, bg: '#ecfdf5', border: '#6ee7b7' },
                      { value: 'clarification_requested', label: '📞 Request Clarification', color: '#d97706', bg: '#fffbeb', border: '#fde68a' },
                      { value: 'denied', label: '✗ Deny', color: '#dc2626', bg: '#fef2f2', border: '#fca5a5' },
                    ].map(opt => (
                      <button key={opt.value} onClick={() => setDecision(opt.value)}
                        style={{ flex: 1, padding: '14px 12px', border: `2px solid ${decision === opt.value ? opt.color : '#e5e7eb'}`,
                          borderRadius: 8, background: decision === opt.value ? opt.bg : '#fff',
                          color: decision === opt.value ? opt.color : '#374151',
                          fontWeight: decision === opt.value ? 700 : 500, cursor: 'pointer', fontSize: '0.88rem' }}>
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {decision === 'approved' && (
                    <div style={{ marginBottom: 20 }}>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#374151', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                        Kajabi Enrollment Link
                      </label>
                      <input
                        value={enrollmentLink}
                        onChange={e => setEnrollmentLink(e.target.value)}
                        placeholder="https://academy.arpinstitute.com/offers/..."
                        style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: 6, fontSize: '0.9rem', fontFamily: 'inherit', boxSizing: 'border-box' }}
                      />
                    </div>
                  )}

                  {decision === 'denied' && (
                    <div style={{ marginBottom: 20 }}>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#374151', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                        Denial Email — Review and Edit Before Sending
                      </label>
                      <textarea
                        value={denialBody}
                        onChange={e => setDenialBody(e.target.value)}
                        rows={12}
                        style={{ width: '100%', padding: '12px 14px', border: '1px solid #d1d5db', borderRadius: 6, fontSize: '0.88rem', fontFamily: 'inherit', resize: 'vertical', boxSizing: 'border-box' }}
                      />
                    </div>
                  )}

                  <div style={{ marginBottom: 24 }}>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#374151', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      Internal Notes (optional)
                    </label>
                    <textarea
                      value={notes}
                      onChange={e => setNotes(e.target.value)}
                      rows={3}
                      placeholder="Notes for the admissions file…"
                      style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: 6, fontSize: '0.88rem', fontFamily: 'inherit', resize: 'vertical', boxSizing: 'border-box' }}
                    />
                  </div>

                  {result && (
                    <div style={{ padding: '12px 16px', borderRadius: 6, marginBottom: 16, background: result.ok ? '#ecfdf5' : '#fef2f2', color: result.ok ? GREEN : '#dc2626', fontSize: '0.88rem', fontWeight: 600 }}>
                      {result.message}
                    </div>
                  )}

                  <button
                    onClick={submitDecision}
                    disabled={!decision || submitting}
                    style={{ padding: '14px 28px', border: 'none', borderRadius: 6, background: decision ? (decision === 'approved' ? GREEN : decision === 'denied' ? '#dc2626' : '#d97706') : '#d1d5db',
                      color: '#fff', fontWeight: 700, fontSize: '0.95rem', cursor: !decision || submitting ? 'not-allowed' : 'pointer', opacity: submitting ? 0.7 : 1 }}>
                    {submitting ? 'Submitting…' :
                      decision === 'approved' ? 'Send Approval & Enrollment Link' :
                      decision === 'clarification_requested' ? 'Send Clarification Request' :
                      decision === 'denied' ? 'Send Denial Email' :
                      'Select a decision above'}
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
