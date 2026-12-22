'use client'
import { useState, useEffect } from 'react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

const GREEN = 'var(--green-dark)'
const GREEN_HEX = '#2a6b54'
const GREEN_LIGHT = '#d1f0de'
const GREEN_XLIGHT = '#f0faf4'

const INPUT: React.CSSProperties = {
  width: '100%', padding: '10px 14px', fontSize: '0.9rem',
  border: '1px solid #d1d5db', borderRadius: 6, outline: 'none',
  fontFamily: 'inherit', boxSizing: 'border-box', background: '#fff',
}

const LABEL: React.CSSProperties = {
  display: 'block', fontSize: '0.8rem', fontWeight: 600,
  color: '#374151', marginBottom: 6, letterSpacing: '0.02em',
}

const SECTION_HEAD: React.CSSProperties = {
  fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.1em',
  textTransform: 'uppercase', color: GREEN_HEX, marginBottom: 16,
  paddingBottom: 8, borderBottom: `2px solid ${GREEN_LIGHT}`,
}

export default function ProctorAffidavitPage() {
  const [form, setForm] = useState({
    student_name: '', student_email: '', exam: '', exam_date: '',
    proctor_name: '', proctor_email: '', proctor_org: '', proctor_relationship: '',
    attests: false,
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const student = params.get('student')
    if (student) {
      setForm(f => ({
        ...f,
        student_name: student,
        student_email: params.get('email') || '',
        exam: params.get('exam') || '',
        exam_date: params.get('date') || '',
      }))
    }
  }, [])

  function change(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.attests) { setError('Please check the attestation box to continue.'); return }
    setSubmitting(true); setError(null)
    try {
      const res = await fetch('/api/proctor-affidavit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Submission failed.')
      setSubmitted(true)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <Nav />
      <main style={{ background: 'var(--white)', minHeight: '60vh' }}>
        <div style={{ maxWidth: 680, margin: '0 auto', padding: '64px 24px 96px' }}>

          {/* Page header */}
          <div style={{ marginBottom: 36 }}>
            <p style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: GREEN, marginBottom: 12 }}>
              Advanced Retirement Planning Institute
            </p>
            <h1 style={{ fontFamily: 'var(--font-merriweather), Georgia, serif', fontSize: '2rem', fontWeight: 700, color: 'var(--ink)', margin: '0 0 14px', lineHeight: 1.3 }}>
              Exam Proctor Affidavit
            </h1>
            <p style={{ fontSize: '0.9rem', color: 'var(--ink-mid)', lineHeight: 1.75, margin: 0 }}>
              Complete this form to confirm that you served as proctor for an ARPI certification exam.
              All fields are required. Your submission is recorded and may be referenced for credential verification purposes.
            </p>
          </div>

          {submitted ? (
            <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: '48px 40px', textAlign: 'center', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
              <div style={{ width: 56, height: 56, borderRadius: '50%', background: GREEN_LIGHT, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={GREEN_HEX} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
              <h2 style={{ fontFamily: 'var(--font-merriweather), Georgia, serif', fontSize: '1.3rem', color: 'var(--ink)', marginBottom: 12 }}>Affidavit Submitted</h2>
              <p style={{ color: 'var(--ink-mid)', fontSize: '0.9rem', lineHeight: 1.7 }}>
                Thank you. Your attestation has been recorded and the ARPI team has been notified.
                The candidate&rsquo;s exam record will be updated accordingly.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: '36px 40px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>

              {/* Candidate Information */}
              <div style={{ marginBottom: 28 }}>
                <div style={SECTION_HEAD}>Candidate Information</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                  <div>
                    <label style={LABEL}>Candidate Full Name <span style={{ color: '#dc2626' }}>*</span></label>
                    <input name="student_name" value={form.student_name} onChange={change} required style={INPUT} placeholder="Jane Smith" />
                  </div>
                  <div>
                    <label style={LABEL}>Candidate Email <span style={{ color: '#dc2626' }}>*</span></label>
                    <input name="student_email" type="email" value={form.student_email} onChange={change} required style={INPUT} placeholder="jane@example.com" />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <label style={LABEL}>Exam Taken <span style={{ color: '#dc2626' }}>*</span></label>
                    <select name="exam" value={form.exam} onChange={change} required style={INPUT}>
                      <option value="">Select exam…</option>
                      <option value="NSSA®">NSSA® — National Social Security Advisor</option>
                      <option value="IRMAACP™">IRMAACP™ — IRMAA Certified Planner</option>
                      <option value="Both">Both NSSA® and IRMAACP™</option>
                    </select>
                  </div>
                  <div>
                    <label style={LABEL}>Exam Date <span style={{ color: '#dc2626' }}>*</span></label>
                    <input name="exam_date" type="date" value={form.exam_date} onChange={change} required style={INPUT} />
                  </div>
                </div>
              </div>

              {/* Proctor Information */}
              <div style={{ marginBottom: 28 }}>
                <div style={SECTION_HEAD}>Proctor Information</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                  <div>
                    <label style={LABEL}>Your Full Name <span style={{ color: '#dc2626' }}>*</span></label>
                    <input name="proctor_name" value={form.proctor_name} onChange={change} required style={INPUT} placeholder="John Doe" />
                  </div>
                  <div>
                    <label style={LABEL}>Your Email <span style={{ color: '#dc2626' }}>*</span></label>
                    <input name="proctor_email" type="email" value={form.proctor_email} onChange={change} required style={INPUT} placeholder="john@example.com" />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <label style={LABEL}>Your Organization <span style={{ color: '#9ca3af', fontWeight: 400 }}>(optional)</span></label>
                    <input name="proctor_org" value={form.proctor_org} onChange={change} style={INPUT} placeholder="Acme Corp" />
                  </div>
                  <div>
                    <label style={LABEL}>Your Relationship to Candidate <span style={{ color: '#dc2626' }}>*</span></label>
                    <select name="proctor_relationship" value={form.proctor_relationship} onChange={change} required style={INPUT}>
                      <option value="">Select…</option>
                      <option value="Colleague">Colleague</option>
                      <option value="Manager / Supervisor">Manager / Supervisor</option>
                      <option value="Professional Contact">Professional Contact</option>
                      <option value="Librarian / Institution Staff">Librarian / Institution Staff</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Attestation */}
              <div style={{ background: GREEN_XLIGHT, border: `1px solid ${GREEN_LIGHT}`, borderRadius: 8, padding: '20px 24px', marginBottom: 24 }}>
                <label style={{ display: 'flex', gap: 14, alignItems: 'flex-start', cursor: 'pointer' }}>
                  <input
                    name="attests"
                    type="checkbox"
                    checked={form.attests}
                    onChange={change}
                    style={{ marginTop: 3, width: 16, height: 16, flexShrink: 0, accentColor: GREEN_HEX, cursor: 'pointer' }}
                  />
                  <span style={{ fontSize: '0.875rem', color: '#1f2937', lineHeight: 1.7 }}>
                    I attest that I personally monitored <strong>{form.student_name || 'the candidate'}</strong> during
                    the {form.exam || 'ARPI'} certification exam on {form.exam_date || 'the date indicated above'},
                    that I am not a relative of the candidate or a direct report within the candidate&rsquo;s organization,
                    and that to the best of my knowledge the exam was completed without outside assistance or reference materials.
                  </span>
                </label>
              </div>

              {error && <p style={{ color: '#dc2626', fontSize: '0.85rem', marginBottom: 16 }}>{error}</p>}

              <button
                type="submit"
                disabled={submitting || !form.attests}
                style={{
                  width: '100%', padding: '12px', background: submitting || !form.attests ? '#9ca3af' : GREEN_HEX,
                  color: '#fff', border: 'none', borderRadius: 6, fontSize: '0.95rem', fontWeight: 700,
                  cursor: submitting || !form.attests ? 'not-allowed' : 'pointer', fontFamily: 'inherit',
                }}
              >
                {submitting ? 'Submitting…' : 'Submit Affidavit'}
              </button>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
