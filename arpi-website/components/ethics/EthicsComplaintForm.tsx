'use client'
import { useState } from 'react'

const GREEN = '#2a6b54'
const inp: React.CSSProperties = { width: '100%', padding: '11px 14px', fontSize: '0.9rem', border: '1px solid var(--border)', borderRadius: 3, outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit', background: '#fff', color: 'var(--ink)' }
const lbl: React.CSSProperties = { display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--ink-mid)', marginBottom: 6, letterSpacing: '0.02em' }
const section: React.CSSProperties = { marginBottom: 32, paddingBottom: 32, borderBottom: '1px solid var(--border)' }

const VIOLATIONS = [
  'Principle 1 — Client first / conflict of interest',
  'Principle 2 — Practicing outside competence or scope',
  'Principle 3 — Dishonesty or misrepresentation',
  'Principle 4 — Undisclosed conflicts of interest',
  'Principle 5 — Breach of client confidentiality',
  'Principle 6 — Misuse of ARPI credential or marks',
  'Principle 7 — Discrimination or harassment',
  'Principle 8 — Criminal or regulatory violation',
  'Principle 9 — Failure to cooperate with ARPI',
  'Principle 10 — Conduct unbecoming a professional',
  'Other / Not sure',
]

const DESIGNATIONS = ['NSSA®', 'IRMAACP®', 'CELP®', 'Multiple designations', 'Unknown']
const RELATIONS = ['Client or former client', 'Family member of a client', 'Colleague', 'Employer', 'Regulatory or licensing body', 'Other']

export default function EthicsComplaintForm() {
  const [isAnon, setIsAnon] = useState(false)
  const [form, setForm] = useState({
    complainant_name: '', complainant_email: '', complainant_phone: '', complainant_relation: '',
    subject_name: '', subject_designation: '', subject_employer: '', subject_location: '',
    alleged_violations: [] as string[],
    description: '', incident_date_approx: '', supporting_docs_note: '',
    attestation_confirmed: false,
  })
  const [sending, setSending] = useState(false)
  const [submitted, setSubmitted] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  function set(field: string, value: string | boolean) {
    setForm(f => ({ ...f, [field]: value }))
  }

  function toggleViolation(v: string) {
    setForm(f => ({
      ...f,
      alleged_violations: f.alleged_violations.includes(v)
        ? f.alleged_violations.filter(x => x !== v)
        : [...f.alleged_violations, v]
    }))
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.subject_name || !form.description) { setError('Please complete all required fields.'); return }
    if (!form.attestation_confirmed) { setError('Please confirm the attestation before submitting.'); return }
    if (!isAnon && !form.complainant_email) { setError('Please provide your email address, or choose to submit anonymously.'); return }
    setSending(true); setError(null)
    try {
      const res = await fetch('/api/ethics-complaint', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, is_anonymous: isAnon }),
      })
      const data = await res.json()
      if (!data.ok) throw new Error(data.error ?? 'Something went wrong.')
      setSubmitted(data.id)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
      setSending(false)
    }
  }

  if (submitted) {
    return (
      <div style={{ background: '#fff', borderRadius: 8, padding: '48px 40px', boxShadow: '0 2px 12px rgba(0,0,0,0.07)', textAlign: 'center' }}>
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: GREEN, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
          <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="#fff" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
        </div>
        <h2 style={{ fontFamily: 'var(--font-merriweather), Georgia, serif', fontSize: '1.4rem', fontWeight: 700, color: 'var(--ink)', margin: '0 0 12px' }}>Complaint Received</h2>
        <p style={{ fontSize: '0.92rem', color: 'var(--ink-mid)', lineHeight: 1.75, margin: '0 0 20px' }}>
          Your complaint has been submitted. {!isAnon && 'A confirmation has been sent to your email address.'}
        </p>
        <div style={{ background: '#f8f9fa', borderRadius: 6, padding: '14px 20px', display: 'inline-block', marginBottom: 24 }}>
          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--ink-xlight)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Reference number</div>
          <div style={{ fontFamily: 'monospace', fontSize: '0.88rem', color: GREEN, fontWeight: 700 }}>{submitted}</div>
        </div>
        <p style={{ fontSize: '0.84rem', color: 'var(--ink-xlight)', lineHeight: 1.6 }}>
          We will review your complaint within 15 business days. For follow-up, email{' '}
          <a href="mailto:ethics@arpinstitute.com" style={{ color: GREEN }}>ethics@arpinstitute.com</a>{' '}
          with your reference number.
        </p>
      </div>
    )
  }

  return (
    <div style={{ background: '#fff', borderRadius: 8, padding: '36px 40px', boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>
      <form onSubmit={submit} noValidate>

        {/* Anonymous toggle */}
        <div style={{ ...section, marginBottom: 28, paddingBottom: 28 }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--ink)', margin: '0 0 16px' }}>Your Information</h2>
          <label style={{ display: 'flex', gap: 10, alignItems: 'center', cursor: 'pointer', marginBottom: 20, fontSize: '0.9rem', color: 'var(--ink-mid)' }}>
            <input type="checkbox" checked={isAnon} onChange={e => setIsAnon(e.target.checked)} />
            Submit this complaint anonymously
          </label>
          {!isAnon && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div><label style={lbl}>Your Name <span style={{ color: '#dc2626' }}>*</span></label><input style={inp} value={form.complainant_name} onChange={e => set('complainant_name', e.target.value)} placeholder="Full name" /></div>
                <div><label style={lbl}>Your Email <span style={{ color: '#dc2626' }}>*</span></label><input style={inp} type="email" value={form.complainant_email} onChange={e => set('complainant_email', e.target.value)} placeholder="email@example.com" /></div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div><label style={lbl}>Your Phone (optional)</label><input style={inp} type="tel" value={form.complainant_phone} onChange={e => set('complainant_phone', e.target.value)} /></div>
                <div>
                  <label style={lbl}>Your relationship to the subject <span style={{ color: '#dc2626' }}>*</span></label>
                  <select style={inp} value={form.complainant_relation} onChange={e => set('complainant_relation', e.target.value)} required>
                    <option value="">Select…</option>
                    {RELATIONS.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
              </div>
            </>
          )}
          {isAnon && (
            <div style={{ marginBottom: 0 }}>
              <label style={lbl}>Your relationship to the subject</label>
              <select style={inp} value={form.complainant_relation} onChange={e => set('complainant_relation', e.target.value)}>
                <option value="">Select…</option>
                {RELATIONS.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
          )}
        </div>

        {/* Subject */}
        <div style={section}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--ink)', margin: '0 0 16px' }}>About the Designation Holder</h2>
          <div style={{ marginBottom: 16 }}>
            <label style={lbl}>Name of designation holder <span style={{ color: '#dc2626' }}>*</span></label>
            <input style={inp} value={form.subject_name} onChange={e => set('subject_name', e.target.value)} required placeholder="Full name as known" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
            <div>
              <label style={lbl}>Designation held</label>
              <select style={inp} value={form.subject_designation} onChange={e => set('subject_designation', e.target.value)}>
                <option value="">Select or unknown</option>
                {DESIGNATIONS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div><label style={lbl}>City / State (optional)</label><input style={inp} value={form.subject_location} onChange={e => set('subject_location', e.target.value)} placeholder="e.g. Orlando, FL" /></div>
          </div>
          <div>
            <label style={lbl}>Employer or firm (optional)</label>
            <input style={inp} value={form.subject_employer} onChange={e => set('subject_employer', e.target.value)} />
          </div>
        </div>

        {/* Complaint detail */}
        <div style={section}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--ink)', margin: '0 0 16px' }}>The Complaint</h2>
          <div style={{ marginBottom: 20 }}>
            <label style={lbl}>Which principles may have been violated? (select all that apply)</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 6 }}>
              {VIOLATIONS.map(v => (
                <label key={v} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', cursor: 'pointer', fontSize: '0.88rem', color: 'var(--ink)' }}>
                  <input type="checkbox" checked={form.alleged_violations.includes(v)} onChange={() => toggleViolation(v)} style={{ marginTop: 2, flexShrink: 0 }} />
                  {v}
                </label>
              ))}
            </div>
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={lbl}>Approximate date(s) of the conduct (optional)</label>
            <input style={inp} value={form.incident_date_approx} onChange={e => set('incident_date_approx', e.target.value)} placeholder="e.g. October 2026, or 2024–2025" />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={lbl}>Description of the alleged violation <span style={{ color: '#dc2626' }}>*</span></label>
            <textarea style={{ ...inp, resize: 'vertical', minHeight: 180 }} value={form.description} onChange={e => set('description', e.target.value)} required rows={7} placeholder="Describe what happened in as much detail as you can. Include specific actions, statements, dates, and any other relevant information." />
          </div>
          <div>
            <label style={lbl}>Supporting documents (optional)</label>
            <textarea style={{ ...inp, resize: 'vertical', minHeight: 70 }} value={form.supporting_docs_note} onChange={e => set('supporting_docs_note', e.target.value)} rows={3} placeholder="If you have documents to submit (emails, contracts, records), describe them here. We will follow up to request them." />
          </div>
        </div>

        {/* Attestation */}
        <div style={{ marginBottom: 28 }}>
          <label style={{ display: 'flex', gap: 12, alignItems: 'flex-start', cursor: 'pointer' }}>
            <input type="checkbox" checked={form.attestation_confirmed} onChange={e => set('attestation_confirmed', e.target.checked)} style={{ marginTop: 3, flexShrink: 0 }} />
            <span style={{ fontSize: '0.84rem', color: 'var(--ink-mid)', lineHeight: 1.65 }}>
              I attest that the information I have provided is accurate and complete to the best of my knowledge, and that I am filing this complaint in good faith, not for purposes of harassment or retaliation.
            </span>
          </label>
        </div>

        {error && <p style={{ fontSize: '0.84rem', color: '#dc2626', marginBottom: 16 }}>{error}</p>}

        <button type="submit" disabled={sending} className="btn-primary" style={{ width: '100%', textAlign: 'center', border: 'none', opacity: sending ? 0.7 : 1, cursor: sending ? 'not-allowed' : 'pointer', fontSize: '1rem', padding: '14px' }}>
          {sending ? 'Submitting…' : 'Submit Ethics Complaint'}
        </button>
        <p style={{ fontSize: '0.78rem', color: 'var(--ink-xlight)', textAlign: 'center', marginTop: 12, lineHeight: 1.5 }}>
          Your complaint will be acknowledged within 5 business days.
        </p>
      </form>
    </div>
  )
}
