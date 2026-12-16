const GREEN = 'var(--green-dark)'
const GREEN_MID = 'var(--green-mid)'
const GREEN_LIGHT = 'var(--green-xlight)'

const STEPS = [
  {
    n: 1,
    title: 'Expression of Interest',
    sub: 'Application fee — $150',
    body: 'Fill out your application form with your personal and professional information. You will be directed to pay the $150 application fee, which covers your background check. If accepted, it applies toward your tuition.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
      </svg>
    ),
  },
  {
    n: 2,
    title: 'Formal Application',
    sub: '~55–75 minutes',
    body: 'Three parts, completed in a single session: a brief professional background form, two written statements (100–200 words each), and a 30-question competency assessment with a 45-minute timer.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    aside: 'Background check runs simultaneously via Checkr',
  },
  {
    n: 3,
    title: 'Admissions Review',
    sub: '3–5 business days',
    body: 'Our team reviews your assessment scores, written statements, and background check results together. You will receive our decision by email once both are complete.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
      </svg>
    ),
  },
  {
    n: 4,
    title: 'Decision',
    sub: 'Three outcomes',
    body: 'Accepted applicants receive a congratulations letter and enrollment link. If we need to discuss your application, we will schedule a call. If we are unable to admit you, you will receive a written explanation.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
    ),
  },
]

export default function CelpApplicationProcess() {
  return (
    <div>
      {/* Step flow */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 0,
        position: 'relative',
        marginBottom: 40,
      }}
      className="celp-process-grid"
      >
        {STEPS.map((step, i) => (
          <div key={step.n} style={{ position: 'relative', padding: '0 12px' }}>
            {/* Connector line */}
            {i < STEPS.length - 1 && (
              <div style={{
                position: 'absolute',
                top: 22,
                right: 0,
                width: '50%',
                height: 2,
                background: `linear-gradient(to right, ${GREEN}, var(--green-mid))`,
                opacity: 0.3,
                zIndex: 0,
              }} className="celp-connector" />
            )}
            {i > 0 && (
              <div style={{
                position: 'absolute',
                top: 22,
                left: 0,
                width: '50%',
                height: 2,
                background: `linear-gradient(to right, var(--green-mid), ${GREEN})`,
                opacity: 0.3,
                zIndex: 0,
              }} className="celp-connector" />
            )}

            {/* Step card */}
            <div style={{ position: 'relative', zIndex: 1 }}>
              {/* Number circle */}
              <div style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                background: GREEN,
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 16,
                boxShadow: '0 2px 8px rgba(42,107,84,0.25)',
              }}>
                {step.icon}
              </div>

              <div style={{
                fontSize: '0.68rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.07em',
                color: GREEN_MID,
                marginBottom: 4,
              }}>
                Step {step.n}
              </div>

              <div style={{
                fontSize: '1rem',
                fontWeight: 700,
                color: 'var(--ink)',
                marginBottom: 2,
                lineHeight: 1.3,
              }}>
                {step.title}
              </div>

              <div style={{
                fontSize: '0.78rem',
                fontWeight: 600,
                color: GREEN_MID,
                marginBottom: 10,
              }}>
                {step.sub}
              </div>

              <p style={{
                fontSize: '0.84rem',
                color: 'var(--ink-mid)',
                lineHeight: 1.65,
                margin: 0,
              }}>
                {step.body}
              </p>

              {step.aside && (
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  marginTop: 10,
                  background: GREEN_LIGHT,
                  border: `1px solid ${GREEN}`,
                  borderRadius: 4,
                  padding: '4px 10px',
                  fontSize: '0.74rem',
                  fontWeight: 600,
                  color: GREEN,
                }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                  </svg>
                  {step.aside}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Fee callout */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 12,
        marginBottom: 44,
      }}
      className="celp-outcomes-grid"
      >
        {[
          { emoji: '✓', label: 'Accepted', desc: 'Congratulations letter + enrollment link', color: GREEN },
          { emoji: '↗', label: 'Clarification Call', desc: 'Scheduled call with our admissions team', color: '#7c3aed' },
          { emoji: '—', label: 'Not Admitted', desc: 'Written explanation; reapplication welcome', color: '#6b7280' },
        ].map(o => (
          <div key={o.label} style={{
            background: '#fff',
            border: '1px solid var(--border)',
            borderRadius: 8,
            padding: '16px 20px',
            display: 'flex',
            gap: 12,
            alignItems: 'flex-start',
          }}>
            <div style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: o.color,
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.9rem',
              fontWeight: 800,
              flexShrink: 0,
            }}>
              {o.emoji}
            </div>
            <div>
              <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--ink)', marginBottom: 2 }}>{o.label}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--ink-mid)', lineHeight: 1.5 }}>{o.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div style={{ textAlign: 'center' }}>
        <a
          href="/credentials/celp/apply"
          className="btn-primary"
          style={{
            display: 'inline-block',
            padding: '16px 40px',
            fontSize: '1.05rem',
            fontWeight: 700,
            textDecoration: 'none',
            borderRadius: 3,
            letterSpacing: '0.01em',
          }}
        >
          Begin Your Application →
        </a>
        <p style={{
          fontSize: '0.8rem',
          color: 'var(--ink-xlight)',
          marginTop: 12,
          lineHeight: 1.5,
        }}>
          $150 application fee · Applied toward tuition if accepted · Non-refundable if denied
        </p>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .celp-process-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
          .celp-connector {
            display: none !important;
          }
          .celp-outcomes-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 1024px) and (min-width: 769px) {
          .celp-process-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 32px 24px !important;
          }
        }
      `}</style>
    </div>
  )
}
