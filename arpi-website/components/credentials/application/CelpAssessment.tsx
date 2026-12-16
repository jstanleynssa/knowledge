'use client'
import { useState, useEffect, useCallback, useRef } from 'react'
import { useRouter } from 'next/navigation'

const GREEN = '#2a6b54'
const GREEN_LIGHT = '#d9ede5'

type Question = {
  id: number
  section: number
  question_text: string
  option_a: string; option_b: string; option_c: string; option_d: string
}

const SECTION_LABELS: Record<number, string> = {
  1: 'Boundaries, Consent, Confidentiality and Referral',
  2: 'Organizing Information and Following Instructions',
  3: 'Reading and Scenario Comprehension',
  4: 'Professional Communication and Role Awareness',
}

function formatTime(ms: number): string {
  if (ms <= 0) return '0:00'
  const totalSecs = Math.floor(ms / 1000)
  const mins = Math.floor(totalSecs / 60)
  const secs = totalSecs % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

type Phase = 'honor' | 'quiz' | 'submitting' | 'done' | 'error'

export default function CelpAssessment({ questions }: { questions: Question[] }) {
  const router = useRouter()
  const [phase, setPhase] = useState<Phase>('honor')
  const [timerExpiresAt, setTimerExpiresAt] = useState<number | null>(null)
  const [timeLeft, setTimeLeft] = useState<number | null>(null)
  const [currentSection, setCurrentSection] = useState(1)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const submitRef = useRef(false)

  const sections = [1, 2, 3, 4]
  const questionsBySection = (sec: number) => questions.filter(q => q.section === sec)
  const totalAnswered = Object.keys(answers).length
  const allAnswered = totalAnswered === questions.length

  // Start timer
  async function startAssessment() {
    const res = await fetch('/api/celp-application/assessment/start', { method: 'POST' })
    const data = await res.json()
    if (!data.ok) { setErrorMsg(data.error); return }
    setTimerExpiresAt(new Date(data.timerExpiresAt).getTime())
    setPhase('quiz')
  }

  // Countdown
  useEffect(() => {
    if (!timerExpiresAt || phase !== 'quiz') return
    const tick = () => {
      const remaining = timerExpiresAt - Date.now()
      setTimeLeft(remaining)
      if (remaining <= 0 && !submitRef.current) {
        submitRef.current = true
        handleSubmit(true)
      }
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [timerExpiresAt, phase])

  const handleSubmit = useCallback(async (timedOut = false) => {
    if (submitRef.current && !timedOut) return
    submitRef.current = true
    setPhase('submitting')
    try {
      const res = await fetch('/api/celp-application/assessment/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ responses: answers }),
      })
      const data = await res.json()
      if (!data.ok && data.error !== 'Already submitted.') {
        setErrorMsg(data.error)
        setPhase('error')
        return
      }
      setPhase('done')
      setTimeout(() => router.push('/credentials/celp/apply/application/complete'), 2000)
    } catch {
      setErrorMsg('Submission failed. Please contact admissions@arpinstitute.com.')
      setPhase('error')
    }
  }, [answers, router])

  if (phase === 'honor') {
    return (
      <main style={{ background: '#f8f9fa', minHeight: '100vh', paddingBottom: 80 }}>
        <div style={{ background: GREEN, color: '#fff', padding: '48px 24px 40px' }}>
          <div style={{ maxWidth: 680, margin: '0 auto' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.7, marginBottom: 10 }}>
              CELP® Credential Application — Step 3 of 3
            </div>
            <h1 style={{ fontFamily: 'var(--font-merriweather), Georgia, serif', fontSize: '1.75rem', fontWeight: 700, margin: '0 0 12px' }}>
              Competency Assessment
            </h1>
            <p style={{ fontSize: '0.95rem', opacity: 0.88, lineHeight: 1.7, margin: 0 }}>
              30 questions · 45 minutes · Closed-book
            </p>
          </div>
        </div>
        <div style={{ maxWidth: 680, margin: '48px auto', padding: '0 24px' }}>
          <div style={{ background: '#fff', borderRadius: 8, padding: '36px 40px', boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>
            <h2 style={{ fontFamily: 'var(--font-merriweather), Georgia, serif', fontSize: '1.2rem', fontWeight: 700, color: 'var(--ink)', margin: '0 0 20px' }}>Before you begin</h2>
            <ul style={{ fontSize: '0.92rem', color: 'var(--ink-mid)', lineHeight: 1.9, paddingLeft: 20, margin: '0 0 28px' }}>
              <li>You have <strong>45 minutes</strong> once the timer starts</li>
              <li>This is a <strong>closed-book</strong> assessment — no notes, websites, or AI tools</li>
              <li>Choose the <strong>single best answer</strong> for each question</li>
              <li>Your progress saves automatically — do not close this tab</li>
              <li>You may navigate between sections at any time before submitting</li>
            </ul>
            <div style={{ background: GREEN_LIGHT, borderRadius: 6, padding: '16px 20px', marginBottom: 28 }}>
              <label style={{ display: 'flex', gap: 12, alignItems: 'flex-start', cursor: 'pointer' }}>
                <input type="checkbox" id="honor" style={{ marginTop: 3, flexShrink: 0 }} />
                <span style={{ fontSize: '0.88rem', color: GREEN, lineHeight: 1.6 }}>
                  <strong>Honor attestation:</strong> I will complete this assessment on my own, without notes, other people, websites, or AI tools.
                </span>
              </label>
            </div>
            <button
              className="btn-primary"
              style={{ width: '100%', textAlign: 'center', border: 'none', fontSize: '1rem', padding: '14px', cursor: 'pointer' }}
              onClick={() => {
                const cb = document.getElementById('honor') as HTMLInputElement
                if (!cb?.checked) { alert('Please check the honor attestation before starting.'); return }
                startAssessment()
              }}
            >
              Start Assessment →
            </button>
          </div>
        </div>
      </main>
    )
  }

  if (phase === 'submitting') {
    return (
      <main style={{ background: '#f8f9fa', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', color: 'var(--ink-mid)', fontSize: '1.1rem' }}>Submitting your assessment…</div>
      </main>
    )
  }

  if (phase === 'done') {
    return (
      <main style={{ background: '#f8f9fa', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 60, height: 60, borderRadius: '50%', background: GREEN, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
            <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="#fff" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
          </div>
          <p style={{ fontSize: '1.1rem', color: 'var(--ink)' }}>Assessment complete. Redirecting…</p>
        </div>
      </main>
    )
  }

  if (phase === 'error') {
    return (
      <main style={{ background: '#f8f9fa', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div style={{ maxWidth: 480, textAlign: 'center' }}>
          <p style={{ color: '#dc2626', fontSize: '1rem', marginBottom: 16 }}>{errorMsg}</p>
          <a href="mailto:admissions@arpinstitute.com" style={{ color: GREEN }}>Contact admissions</a>
        </div>
      </main>
    )
  }

  // Quiz phase
  const sectionQs = questionsBySection(currentSection)
  const isUrgent = timeLeft !== null && timeLeft < 5 * 60 * 1000

  return (
    <main style={{ background: '#f8f9fa', minHeight: '100vh', paddingBottom: 80 }}>
      {/* Sticky header with timer */}
      <div style={{ position: 'sticky', top: 0, zIndex: 100, background: GREEN, color: '#fff', padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>
          CELP® Competency Assessment — {totalAnswered}/{questions.length} answered
        </div>
        <div style={{ fontSize: '1rem', fontWeight: 700, color: isUrgent ? '#fcd34d' : '#fff', display: 'flex', alignItems: 'center', gap: 8 }}>
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="12" r="10"/><path strokeLinecap="round" d="M12 6v6l4 2"/></svg>
          {timeLeft !== null ? formatTime(timeLeft) : '--:--'}
        </div>
      </div>

      {/* Section tabs */}
      <div style={{ background: '#fff', borderBottom: '1px solid var(--border)', padding: '0 24px', overflowX: 'auto' }}>
        <div style={{ maxWidth: 820, margin: '0 auto', display: 'flex', gap: 0 }}>
          {sections.map(s => {
            const qs = questionsBySection(s)
            const answered = qs.filter(q => answers[String(q.id)]).length
            const active = s === currentSection
            return (
              <button key={s} onClick={() => setCurrentSection(s)}
                style={{ padding: '14px 16px', border: 'none', background: 'transparent', cursor: 'pointer', borderBottom: active ? `3px solid ${GREEN}` : '3px solid transparent', fontWeight: active ? 700 : 400, color: active ? GREEN : 'var(--ink-mid)', fontSize: '0.82rem', whiteSpace: 'nowrap', flexShrink: 0 }}>
                Section {s} <span style={{ opacity: 0.7 }}>({answered}/{qs.length})</span>
              </button>
            )
          })}
        </div>
      </div>

      <div style={{ maxWidth: 820, margin: '0 auto', padding: '32px 24px' }}>
        <h2 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--ink)', marginBottom: 28, letterSpacing: '0.01em' }}>
          Section {currentSection}: {SECTION_LABELS[currentSection]}
        </h2>

        {sectionQs.map((q, idx) => {
          const globalIdx = questions.findIndex(x => x.id === q.id)
          const selected = answers[String(q.id)]
          return (
            <div key={q.id} style={{ background: '#fff', borderRadius: 8, padding: '24px 28px', marginBottom: 20, boxShadow: '0 1px 6px rgba(0,0,0,0.06)', border: selected ? `1px solid ${GREEN}` : '1px solid transparent' }}>
              <p style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--ink)', margin: '0 0 16px', lineHeight: 1.6 }}>
                <span style={{ color: 'var(--ink-xlight)', fontWeight: 400, marginRight: 6 }}>{globalIdx + 1}.</span>
                {q.question_text}
              </p>
              {(['A', 'B', 'C', 'D'] as const).map(opt => {
                const text = q[`option_${opt.toLowerCase()}` as keyof Question] as string
                const isSelected = selected === opt
                return (
                  <label key={opt} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '10px 14px', borderRadius: 6, marginBottom: 8, cursor: 'pointer', background: isSelected ? GREEN_LIGHT : '#f8f9fa', border: `1px solid ${isSelected ? GREEN : 'var(--border)'}` }}>
                    <input type="radio" name={`q_${q.id}`} value={opt} checked={isSelected} onChange={() => setAnswers(a => ({ ...a, [String(q.id)]: opt }))} style={{ marginTop: 2, flexShrink: 0, accentColor: GREEN }} />
                    <span style={{ fontSize: '0.9rem', color: 'var(--ink)', lineHeight: 1.6 }}>
                      <strong style={{ marginRight: 6 }}>{opt}.</strong>{text}
                    </span>
                  </label>
                )
              })}
            </div>
          )
        })}

        {/* Navigation */}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'space-between', marginTop: 32 }}>
          <button onClick={() => setCurrentSection(s => Math.max(1, s - 1))} disabled={currentSection === 1}
            style={{ padding: '12px 24px', border: '1px solid var(--border)', borderRadius: 3, background: '#fff', cursor: currentSection === 1 ? 'not-allowed' : 'pointer', opacity: currentSection === 1 ? 0.4 : 1, fontSize: '0.9rem', color: 'var(--ink)' }}>
            ← Previous Section
          </button>

          {currentSection < 4 ? (
            <button onClick={() => setCurrentSection(s => s + 1)} className="btn-primary"
              style={{ padding: '12px 24px', border: 'none', borderRadius: 3, cursor: 'pointer', fontSize: '0.9rem' }}>
              Next Section →
            </button>
          ) : (
            <button
              onClick={() => !submitRef.current && handleSubmit(false)}
              disabled={!allAnswered}
              style={{ padding: '12px 28px', border: 'none', borderRadius: 3, background: allAnswered ? GREEN : 'var(--border)', color: '#fff', cursor: allAnswered ? 'pointer' : 'not-allowed', fontSize: '0.9rem', fontWeight: 700 }}>
              {allAnswered ? 'Submit Assessment' : `Answer all questions to submit (${questions.length - totalAnswered} remaining)`}
            </button>
          )}
        </div>
      </div>
    </main>
  )
}
