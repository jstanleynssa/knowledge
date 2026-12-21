'use client'
import { useState } from 'react'
import Link from 'next/link'

const GREEN = '#2a6b54'

const STATUSES = [
  'received', 'screening', 'dismissed_screening', 'under_investigation',
  'adjudication', 'dismissed', 'informal_resolution', 'sanctioned', 'appealed', 'closed',
]
const SANCTIONS = ['Letter of Caution', 'Required Remediation', 'Probation', 'Suspension', 'Revocation', 'Permanent Bar']

function fmt(iso: string | null) {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York' })
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#6b7280', marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: '0.92rem', color: '#111', lineHeight: 1.6 }}>{value || '—'}</div>
    </div>
  )
}

export default function EthicsComplaintDetail({ complaint }: { complaint: Record<string, any> }) {
  const [status, setStatus] = useState(complaint.status as string)
  const [notes, setNotes] = useState(complaint.internal_notes as string ?? '')
  const [finding, setFinding] = useState(complaint.panel_finding as string ?? '')
  const [sanction, setSanction] = useState(complaint.sanction_imposed as string ?? '')
  const [decisionNotes, setDecisionNotes] = useState(complaint.decision_notes as string ?? '')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  async function save() {
    setSaving(true)
    try {
      const res = await fetch(`/api/ethics-complaint/${complaint.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, internal_notes: notes, panel_finding: finding, sanction_imposed: sanction, decision_notes: decisionNotes }),
      })
      const data = await res.json()
      if (data.ok) { setSaved(true); setTimeout(() => setSaved(false), 3000) }
    } finally { setSaving(false) }
  }

  const inp: React.CSSProperties = { width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: 6, fontSize: '0.88rem', fontFamily: 'inherit', boxSizing: 'border-box' }

  return (
    <div style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif', minHeight: '100vh', background: '#f8f9fa' }}>
      {/* Header */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '20px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <Link href="/admin/ethics-complaints" style={{ fontSize: '0.82rem', color: GREEN, textDecoration: 'none' }}>← Ethics Complaints</Link>
          <h1 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#111', margin: '8px 0 4px' }}>Complaint: {complaint.subject_name}</h1>
          <p style={{ fontSize: '0.82rem', color: '#6b7280', margin: 0, fontFamily: 'monospace' }}>{complaint.id}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.78rem', color: '#6b7280', marginBottom: 4 }}>Filed</div>
          <div style={{ fontWeight: 600, color: '#374151', fontSize: '0.88rem' }}>{fmt(complaint.created_at)}</div>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: '32px auto', padding: '0 40px', display: 'grid', gridTemplateColumns: '1fr 360px', gap: 24 }}>
        {/* Left: complaint detail */}
        <div>
          <div style={{ background: '#fff', borderRadius: 8, padding: '28px 32px', boxShadow: '0 1px 6px rgba(0,0,0,0.06)', marginBottom: 20 }}>
            <h2 style={{ fontSize: '0.78rem', fontWeight: 700, margin: '0 0 20px', color: '#111', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Complainant</h2>
            {complaint.is_anonymous
              ? <p style={{ color: '#9ca3af', fontStyle: 'italic', fontSize: '0.88rem' }}>Anonymous submission</p>
              : (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 32px' }}>
                  <Field label="Name" value={complaint.complainant_name} />
                  <Field label="Email" value={complaint.complainant_email ? <a href={`mailto:${complaint.complainant_email}`} style={{ color: GREEN }}>{complaint.complainant_email}</a> : null} />
                  <Field label="Phone" value={complaint.complainant_phone} />
                  <Field label="Relation to subject" value={complaint.complainant_relation} />
                </div>
              )
            }
          </div>

          <div style={{ background: '#fff', borderRadius: 8, padding: '28px 32px', boxShadow: '0 1px 6px rgba(0,0,0,0.06)', marginBottom: 20 }}>
            <h2 style={{ fontSize: '0.78rem', fontWeight: 700, margin: '0 0 20px', color: '#111', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Subject — Designation Holder</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 32px' }}>
              <Field label="Name" value={complaint.subject_name} />
              <Field label="Designation" value={complaint.subject_designation} />
              <Field label="Employer / Firm" value={complaint.subject_employer} />
              <Field label="Location" value={complaint.subject_location} />
            </div>
          </div>

          <div style={{ background: '#fff', borderRadius: 8, padding: '28px 32px', boxShadow: '0 1px 6px rgba(0,0,0,0.06)', marginBottom: 20 }}>
            <h2 style={{ fontSize: '0.78rem', fontWeight: 700, margin: '0 0 20px', color: '#111', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Complaint</h2>
            {complaint.alleged_violations?.length > 0 && (
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#6b7280', marginBottom: 8 }}>Alleged violations</div>
                {complaint.alleged_violations.map((v: string) => (
                  <div key={v} style={{ display: 'inline-block', background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 4, padding: '3px 10px', fontSize: '0.78rem', color: '#dc2626', marginRight: 6, marginBottom: 6 }}>{v}</div>
                ))}
              </div>
            )}
            {complaint.incident_date_approx && <Field label="Approximate date(s)" value={complaint.incident_date_approx} />}
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#6b7280', marginBottom: 8 }}>Description</div>
              <div style={{ fontSize: '0.9rem', color: '#374151', lineHeight: 1.75, whiteSpace: 'pre-wrap', background: '#f9fafb', padding: '16px', borderRadius: 6 }}>{complaint.description}</div>
            </div>
            {complaint.supporting_docs_note && <Field label="Supporting documents (described)" value={complaint.supporting_docs_note} />}
          </div>
        </div>

        {/* Right: status + actions */}
        <div>
          <div style={{ background: '#fff', borderRadius: 8, padding: '24px', boxShadow: '0 1px 6px rgba(0,0,0,0.06)', marginBottom: 16 }}>
            <h3 style={{ fontSize: '0.78rem', fontWeight: 700, color: '#374151', margin: '0 0 14px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Status</h3>
            <select value={status} onChange={e => setStatus(e.target.value)} style={{ ...inp, marginBottom: 16 }}>
              {STATUSES.map(s => (
                <option key={s} value={s}>{s.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}</option>
              ))}
            </select>

            <h3 style={{ fontSize: '0.78rem', fontWeight: 700, color: '#374151', margin: '0 0 8px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Panel Finding</h3>
            <input style={{ ...inp, marginBottom: 16 }} value={finding} onChange={e => setFinding(e.target.value)} placeholder="e.g. Violation found — Principle 3" />

            <h3 style={{ fontSize: '0.78rem', fontWeight: 700, color: '#374151', margin: '0 0 8px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Sanction Imposed</h3>
            <select value={sanction} onChange={e => setSanction(e.target.value)} style={{ ...inp, marginBottom: 16 }}>
              <option value="">None / N/A</option>
              {SANCTIONS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>

            <h3 style={{ fontSize: '0.78rem', fontWeight: 700, color: '#374151', margin: '0 0 8px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Internal Notes</h3>
            <textarea style={{ ...inp, resize: 'vertical', minHeight: 90, marginBottom: 16 }} value={notes} onChange={e => setNotes(e.target.value)} rows={4} placeholder="Notes for the admissions file…" />

            <h3 style={{ fontSize: '0.78rem', fontWeight: 700, color: '#374151', margin: '0 0 8px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Decision Notes (sent to parties)</h3>
            <textarea style={{ ...inp, resize: 'vertical', minHeight: 70, marginBottom: 20 }} value={decisionNotes} onChange={e => setDecisionNotes(e.target.value)} rows={3} placeholder="Notes included in formal decision letter…" />

            {saved && <div style={{ fontSize: '0.84rem', color: GREEN, fontWeight: 600, marginBottom: 12 }}>✓ Saved</div>}
            <button onClick={save} disabled={saving} style={{ width: '100%', padding: '12px', background: GREEN, color: '#fff', border: 'none', borderRadius: 6, fontWeight: 700, fontSize: '0.92rem', cursor: saving ? 'not-allowed' : 'pointer', opacity: saving ? 0.7 : 1 }}>
              {saving ? 'Saving…' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
