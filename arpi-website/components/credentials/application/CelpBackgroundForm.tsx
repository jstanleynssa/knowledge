'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const GREEN = '#2a6b54'
const inp: React.CSSProperties = { width: '100%', padding: '11px 14px', fontSize: '0.9rem', border: '1px solid var(--border)', borderRadius: 3, outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit', background: '#fff', color: 'var(--ink)' }
const lbl: React.CSSProperties = { display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--ink-mid)', marginBottom: 6, letterSpacing: '0.02em' }

const PROFESSIONS = [
  'Financial Advisors',
  'Insurance Agents',
  'Estate Planning Attorneys',
  'CPAs',
  'Elder Law Attorneys',
  'Trust Officers',
  'Medicare Advisors',
  'Social Workers',
  'Care Managers',
  'Senior Living Consultants',
  'Funeral Planners',
  'Building a New Practice',
  'Other',
]

export default function CelpBackgroundForm() {
  const router = useRouter()
  const [form, setForm] = useState({ profession: '', other_profession: '', relevant_background: '', track_interest: '' })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const showOther = form.profession === 'Other'

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const occupation = form.profession === 'Other' ? (form.other_profession.trim() || 'Other') : form.profession
    if (!occupation || !form.track_interest) { setError('Please fill in all required fields.'); return }
    setSaving(true); setError(null)
    try {
      const res = await fetch('/api/celp-application/background', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          current_occupation: occupation,
          relevant_background: form.relevant_background,
          track_interest: form.track_interest,
        }),
      })
      const data = await res.json()
      if (!res.ok || !data.ok) throw new Error(data.error ?? 'Something went wrong.')
      router.push('/credentials/celp/apply/application/written')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
      setSaving(false)
    }
  }

  return (
    <div style={{ background: '#fff', borderRadius: 8, padding: '36px 40px', boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>
      <form onSubmit={submit} noValidate>

        <div style={{ marginBottom: 20 }}>
          <label style={lbl}>Professional Category <span style={{ color: '#dc2626' }}>*</span></label>
          <select
            style={inp}
            value={form.profession}
            onChange={e => setForm(f => ({ ...f, profession: e.target.value, other_profession: '' }))}
            required
          >
            <option value="">Select your profession…</option>
            {PROFESSIONS.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>

        {showOther && (
          <div style={{ marginBottom: 20 }}>
            <label style={lbl}>Please describe your profession <span style={{ color: '#dc2626' }}>*</span></label>
            <input
              style={inp}
              value={form.other_profession}
              onChange={e => setForm(f => ({ ...f, other_profession: e.target.value }))}
              placeholder="e.g. Hospice chaplain, geriatric care nurse"
              required
            />
          </div>
        )}

        <div style={{ marginBottom: 20 }}>
          <label style={lbl}>Relevant Professional Background <span style={{ fontWeight: 400 }}>(optional)</span></label>
          <textarea
            style={{ ...inp, resize: 'vertical', minHeight: 90 }}
            value={form.relevant_background}
            onChange={e => setForm(f => ({ ...f, relevant_background: e.target.value }))}
            placeholder="Briefly describe experience relevant to end-of-life planning — caregiving, legal, financial, healthcare, social work, etc. (300 characters max)"
            maxLength={300}
            rows={3}
          />
          <p style={{ fontSize: '0.74rem', color: 'var(--ink-xlight)', margin: '4px 0 0' }}>{form.relevant_background.length}/300</p>
        </div>

        <div style={{ marginBottom: 28 }}>
          <label style={lbl}>How do you plan to use CELP®? <span style={{ color: '#dc2626' }}>*</span></label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
            {[
              { value: 'enhancement', label: 'Add CELP® services to my existing practice' },
              { value: 'career', label: 'Build a new CELP® practice from the ground up' },
              { value: 'undecided', label: 'Still deciding' },
            ].map(opt => (
              <label key={opt.value} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', cursor: 'pointer', fontSize: '0.9rem', color: 'var(--ink)' }}>
                <input type="radio" name="track" value={opt.value} checked={form.track_interest === opt.value} onChange={() => setForm(f => ({ ...f, track_interest: opt.value }))} style={{ marginTop: 3, flexShrink: 0 }} />
                {opt.label}
              </label>
            ))}
          </div>
        </div>

        {error && <p style={{ fontSize: '0.84rem', color: '#dc2626', marginBottom: 16 }}>{error}</p>}

        <button type="submit" disabled={saving} className="btn-primary" style={{ width: '100%', textAlign: 'center', border: 'none', opacity: saving ? 0.7 : 1, cursor: saving ? 'not-allowed' : 'pointer', fontSize: '1rem', padding: '14px' }}>
          {saving ? 'Saving…' : 'Continue to Written Statements →'}
        </button>
      </form>
    </div>
  )
}
