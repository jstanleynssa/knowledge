import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Disciplinary Procedures | Advanced Retirement Planning Institute',
  description: 'ARPI Disciplinary Procedures — how ethics complaints against NSSA®, IRMAACP®, and CELP® designation holders are reviewed and resolved.',
  alternates: { canonical: 'https://arpinstitute.com/disciplinary-procedures' },
}

const GREEN = 'var(--green-dark)'
const h2Style = { fontSize: '1.1rem', fontWeight: 700, color: 'var(--ink)', margin: '40px 0 10px', paddingBottom: 8, borderBottom: '1px solid var(--border)' }
const pStyle = { fontSize: '0.92rem', color: 'var(--ink-mid)', lineHeight: 1.75, margin: '0 0 14px' }
const liStyle = { fontSize: '0.92rem', color: 'var(--ink-mid)', lineHeight: 1.75, marginBottom: 6 }

const SANCTIONS = [
  { label: 'Letter of Caution', desc: 'Private written warning; no public disclosure.' },
  { label: 'Required Remediation', desc: 'Completion of specified education, training, or corrective action.' },
  { label: 'Probation', desc: 'Continued holding of designation subject to conditions and monitoring.' },
  { label: 'Suspension', desc: 'Temporary loss of the right to use the designation, for a defined period.' },
  { label: 'Revocation', desc: 'Permanent loss of the designation; may apply to all ARPI designations held.' },
  { label: 'Permanent Bar', desc: 'Prohibition from applying for any ARPI designation in the future.' },
]

export default function DisciplinaryProceduresPage() {
  return (
    <>
      <Nav />
      <main style={{ background: 'var(--white)', minHeight: '60vh' }}>
        <div style={{ maxWidth: 740, margin: '0 auto', padding: '64px 32px 96px' }}>

          {/* Header */}
          <div style={{ marginBottom: 40 }}>
            <p style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: GREEN, marginBottom: 12 }}>
              Advanced Retirement Planning Institute
            </p>
            <h1 style={{ fontFamily: 'var(--font-merriweather), Georgia, serif', fontSize: '2rem', fontWeight: 700, color: 'var(--ink)', margin: '0 0 16px', lineHeight: 1.3 }}>
              Disciplinary Procedures
            </h1>
            <p style={{ ...pStyle, color: 'var(--ink-light)' }}>
              Applies to all current and former holders of ARPI-issued designations, including NSSA®, IRMAACP®, and CELP®.
            </p>
          </div>

          <h2 style={h2Style}>1. Purpose and Scope</h2>
          <p style={pStyle}>These Disciplinary Procedures establish the process by which ARPI investigates complaints, conducts reviews, and imposes sanctions — up to and including revocation of a designation — when a designation holder is found to have violated the ARPI Code of Ethics, the requirements of their designation program, or any other standard established by ARPI.</p>
          <p style={pStyle}>ARPI is committed to a process that is fair, consistent, timely, and confidential to the extent practicable.</p>

          <h2 style={h2Style}>2. Grounds for Discipline</h2>
          <p style={pStyle}>ARPI may discipline a designation holder for any of the following:</p>
          <ul style={{ paddingLeft: 20, margin: '0 0 14px' }}>
            {['Violation of the ARPI Code of Ethics','Material misrepresentation in a designation application, renewal, or continuing education report','Failure to maintain required continuing education','Use of a lapsed, suspended, or revoked designation','Unauthorized use of ARPI marks or branding','Criminal conviction involving dishonesty, breach of trust, or moral turpitude','Regulatory or licensing sanction imposed by a government or professional body','Failure to disclose a required event to ARPI within 30 days','Failure to cooperate with an ARPI investigation','Any other conduct materially inconsistent with the standards of an ARPI designation holder'].map((item, i) => (
              <li key={i} style={liStyle}>{item}</li>
            ))}
          </ul>

          <h2 style={h2Style}>3. Who May File a Complaint</h2>
          <p style={pStyle}>Any person may submit a complaint to ARPI, including clients or former clients, family members of a client, colleagues or employers of a designation holder, regulatory or licensing bodies, and ARPI staff upon its own initiative.</p>
          <p style={pStyle}>Anonymous complaints may be accepted but may be more difficult to investigate. ARPI reserves the right to dismiss a complaint that cannot be adequately investigated without identifying the complainant.</p>

          <h2 style={h2Style}>4. How to File a Complaint</h2>
          <p style={pStyle}>Complaints are submitted through the ARPI Ethics Complaint form. Upon submission, the complainant will receive a written acknowledgment within 5 business days.</p>
          <div style={{ margin: '20px 0 24px' }}>
            <a href="/ethics/report" style={{ display: 'inline-block', background: GREEN, color: '#fff', padding: '12px 28px', borderRadius: 3, fontWeight: 700, fontSize: '0.92rem', textDecoration: 'none' }}>
              Submit an Ethics Complaint →
            </a>
          </div>

          <h2 style={h2Style}>5. Initial Screening</h2>
          <p style={pStyle}>ARPI staff will review each complaint within 15 business days to determine whether it involves a current or former ARPI designation holder, alleges conduct that would constitute a violation, and presents sufficient information to proceed. If the complaint does not meet these criteria, ARPI will close it and notify the complainant. Qualifying complaints are referred to the Ethics Review Panel.</p>

          <h2 style={h2Style}>6. Notice to the Respondent</h2>
          <p style={pStyle}>When a complaint is referred to the Ethics Review Panel, ARPI will notify the designation holder (the "Respondent") within 5 business days. The notice includes a summary of the allegations, the Code of Ethics and these Procedures, and a request for a written response within 20 business days.</p>

          <h2 style={h2Style}>7. Investigation</h2>
          <p style={pStyle}>The Ethics Review Panel — comprising at least three members of the ARPI Advisory Panel — will conduct a fair and thorough investigation, which may include review of documents, requests for additional information, and interviews with relevant parties. The investigation will be completed within 60 business days of referral, unless extended for good cause.</p>

          <h2 style={h2Style}>8. Adjudication</h2>
          <p style={pStyle}>Upon completing the investigation, the Panel will make one of the following determinations: <strong>Dismissed</strong> (insufficient evidence), <strong>Violation — Informal Resolution</strong> (resolved by agreement), or <strong>Violation — Formal Sanction</strong> (see below). The written decision will be provided to both parties within 15 business days of the conclusion of the investigation.</p>

          <h2 style={h2Style}>9. Sanctions</h2>
          <p style={pStyle}>Sanctions are proportionate to the severity and circumstances of the violation and may include:</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, margin: '0 0 20px' }}>
            {SANCTIONS.map(s => (
              <div key={s.label} style={{ display: 'flex', gap: 16, padding: '12px 16px', background: '#f8f9fa', borderRadius: 6, border: '1px solid var(--border)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--ink)', minWidth: 160, flexShrink: 0 }}>{s.label}</div>
                <div style={{ fontSize: '0.88rem', color: 'var(--ink-mid)', lineHeight: 1.6 }}>{s.desc}</div>
              </div>
            ))}
          </div>
          <p style={pStyle}>Suspensions and revocations are reflected in ARPI's public designation verification records.</p>

          <h2 style={h2Style}>10. Appeals</h2>
          <p style={pStyle}>A Respondent who receives a formal sanction may appeal to ARPI within 20 business days of receiving the Panel's decision. Appeals must be submitted in writing and identify the specific findings being challenged and the grounds for appeal. Appeals are reviewed by an Appeal Review Officer designated from Advisory Panel members not involved in the original investigation. The decision on appeal is final and will be issued within 30 business days.</p>

          <h2 style={h2Style}>11. Reinstatement After Suspension</h2>
          <p style={pStyle}>A designation holder whose designation has been suspended may apply for reinstatement upon expiration of the suspension period, provided all conditions have been fulfilled, required remediation completed, and outstanding fees paid. ARPI will respond to reinstatement requests within 15 business days.</p>

          <h2 style={h2Style}>12. Confidentiality and No Retaliation</h2>
          <p style={pStyle}>ARPI handles all complaints and proceedings with reasonable confidentiality. ARPI will update public records when a suspension or revocation is imposed and may notify relevant professional or regulatory bodies when disclosure is in the public interest.</p>
          <p style={pStyle}>ARPI prohibits retaliation against any person who, in good faith, files a complaint, cooperates with an investigation, or participates in a proceeding. A finding of retaliation is itself grounds for discipline.</p>

          {/* Contact */}
          <div style={{ background: '#f0f7f4', border: '1px solid var(--green-xlight)', borderRadius: 8, padding: '24px 28px', marginTop: 48 }}>
            <p style={{ fontWeight: 700, color: GREEN, fontSize: '0.9rem', margin: '0 0 8px' }}>Contact</p>
            <p style={{ ...pStyle, margin: 0 }}>
              Ethics and disciplinary matters:{' '}
              <a href="mailto:ethics@arpinstitute.com" style={{ color: GREEN, fontWeight: 600 }}>ethics@arpinstitute.com</a>
              <br />
              To submit a complaint:{' '}
              <a href="/ethics/report" style={{ color: GREEN, fontWeight: 600 }}>arpinstitute.com/ethics/report</a>
            </p>
          </div>

          <div style={{ marginTop: 32, fontSize: '0.78rem', color: 'var(--ink-xlight)', lineHeight: 1.6 }}>
            These Disciplinary Procedures are reviewed periodically and may be amended. ARPI will apply the version of the procedures in effect at the time a complaint is filed.
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
