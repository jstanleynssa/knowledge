'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const GREEN = '#2a6b54'
const GREEN_LIGHT = '#d9ede5'
const inp: React.CSSProperties = { width: '100%', padding: '11px 14px', fontSize: '0.9rem', border: '1px solid var(--border)', borderRadius: 3, outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit', background: '#fff', color: 'var(--ink)', resize: 'vertical' }
const lbl: React.CSSProperties = { display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--ink)', marginBottom: 8 }

function wordCount(text: string) { return text.trim() ? text.trim().split(/\s+/).length : 0 }

function WordCount({ text, min = 100, max = 200 }: { text: string; min?: number; max?: number }) {
  const count = wordCount(text)
  const ok = count >= min && count <= max
  const low = count > 0 && count < min
  return (
    <p style={{ fontSize: '0.74rem', margin: '4px 0 0', color: ok ? GREEN : low ? '#d97706' : count > max ? '#dc2626' : 'var(--ink-xlight)' }}>
      {count} words {count === 0 ? `· aim for ${min}–${max}` : ok ? '✓' : low ? `· aim for at least ${min}` : `· keep under ${max}`}
    </p>
  )
}

export default function CelpWrittenForm() {
  const router = useRouter()
  const [q1, setQ1] = useState('')
  const [q2, setQ2] = useState('')
  const [attested, setAttested] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!q1.trim() || !q2.trim()) { setError('Please complete both responses.'); return }
    if (!attested) { setError('Please confirm the attestation before submitting.'); return }
    setSaving(true); setError(null)
    try {
      const res = await fetch('/api/celp-application/written', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ written_q1_text: q1, written_q2_text: q2, attestation_confirmed: true }),
      })
      const data = await res.json()
      if (!res.ok || !data.ok) throw new Error(data.error ?? 'Something went wrong.')
      router.push('/credentials/celp/apply/application/assessment')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
      setSaving(false)
    }
  }

  return (
    <div style={{ background: '#fff', borderRadius: 8, padding: '36px 40px', boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>
      <form onSubmit={submit} noValidate>
        <div style={{ background: GREEN_LIGHT, borderRadius: 6, padding: '14px 18px', marginBottom: 32 }}>
          <p style={{ fontSize: '0.84rem', color: GREEN, margin: 0, lineHeight: 1.6 }}>
            <strong>Instructions:</strong> Answer each question in 100–200 words in your own words. You may also record a short audio or video response — if so, describe what you recorded briefly in the text field.
          </p>
        </div>

        <div style={{ marginBottom: 36 }}>
          <label style={lbl}>1. Describe a time you supported someone through a difficult decision, loss, or major life change. What did you do, and what did you learn? <span style={{ color: '#dc2626' }}>*</span></label>
          <textarea style={{ ...inp, minHeight: 160 }} value={q1} onChange={e => setQ1(e.target.value)} required rows={7} placeholder="Share a specific experience in your own words…" />
          <WordCount text={q1} />
        </div>

        <div style={{ marginBottom: 36 }}>
          <label style={lbl}>2. What is the biggest challenge you expect while completing CELP® and launching your practice, and what is your plan for it? <span style={{ color: '#dc2626' }}>*</span></label>
          <textarea style={{ ...inp, minHeight: 160 }} value={q2} onChange={e => setQ2(e.target.value)} required rows={7} placeholder="Be specific and honest — what's your plan?" />
          <WordCount text={q2} />
        </div>

        <div style={{ background: '#f8f9fa', borderRadius: 6, padding: '20px', marginBottom: 28 }}>
          <label style={{ display: 'flex', gap: 12, alignItems: 'flex-start', cursor: 'pointer' }}>
            <input type="checkbox" checked={attested} onChange={e => setAttested(e.target.checked)} style={{ marginTop: 3, flexShrink: 0 }} />
            <span style={{ fontSize: '0.84rem', color: 'var(--ink-mid)', lineHeight: 1.6 }}>
              I confirm that these responses reflect my own experience and views, and that I authored them without AI assistance.
            </span>
          </label>
        </div>

        {error && <p style={{ fontSize: '0.84rem', color: '#dc2626', marginBottom: 16 }}>{error}</p>}

        <button type="submit" disabled={saving} className="btn-primary" style={{ width: '100%', textAlign: 'center', border: 'none', opacity: saving ? 0.7 : 1, cursor: saving ? 'not-allowed' : 'pointer', fontSize: '1rem', padding: '14px' }}>
          {saving ? 'Saving…' : 'Continue to Competency Assessment →'}
        </button>
      </form>
    </div>
  )
}
