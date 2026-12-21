import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Code of Ethics | Advanced Retirement Planning Institute',
  description: 'The ARPI Code of Ethics establishes the standards of professional conduct required of all NSSA®, IRMAACP®, and CELP® designation holders.',
  alternates: { canonical: 'https://arpinstitute.com/code-of-ethics' },
}

const GREEN = 'var(--green-dark)'
const h2: React.CSSProperties = { fontSize: '1.1rem', fontWeight: 700, color: 'var(--ink)', margin: '40px 0 10px', paddingBottom: 8, borderBottom: '1px solid var(--border)' }
const h3: React.CSSProperties = { fontSize: '0.95rem', fontWeight: 700, color: 'var(--ink)', margin: '28px 0 8px' }
const p: React.CSSProperties = { fontSize: '0.92rem', color: 'var(--ink-mid)', lineHeight: 1.75, margin: '0 0 14px' }
const li: React.CSSProperties = { fontSize: '0.92rem', color: 'var(--ink-mid)', lineHeight: 1.75, marginBottom: 6 }
const ul: React.CSSProperties = { paddingLeft: 20, margin: '0 0 14px' }

export default function CodeOfEthicsPage() {
  return (
    <>
      <Nav />
      <main style={{ background: 'var(--white)', minHeight: '60vh' }}>
        <div style={{ maxWidth: 740, margin: '0 auto', padding: '64px 32px 96px' }}>

          <div style={{ marginBottom: 40 }}>
            <p style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: GREEN, marginBottom: 12 }}>Advanced Retirement Planning Institute</p>
            <h1 style={{ fontFamily: 'var(--font-merriweather), Georgia, serif', fontSize: '2rem', fontWeight: 700, color: 'var(--ink)', margin: '0 0 16px', lineHeight: 1.3 }}>Code of Ethics</h1>
            <p style={{ ...p, color: 'var(--ink-light)' }}>Applies to all holders of ARPI-issued designations, including NSSA®, IRMAACP®, and CELP®.</p>
          </div>

          <h2 style={h2}>Preamble</h2>
          <p style={p}>The Advanced Retirement Planning Institute (ARPI) grants professional designations to individuals who have demonstrated the knowledge, competence, and commitment to serve the public with integrity. This Code of Ethics establishes the standards of professional and ethical conduct required of all designation holders. These standards apply regardless of the professional setting in which a designation holder practices, and supplement — but do not replace — any applicable legal, regulatory, or licensing requirements.</p>
          <p style={p}>Holding an ARPI designation is a privilege, not a right. It reflects a public commitment to the people we serve and to the profession as a whole.</p>

          <h2 style={h2}>Principles</h2>

          <h3 style={h3}>1. Put the Client First</h3>
          <p style={p}>Designation holders must place the interests of the people they serve above their own financial gain, convenience, or business relationships. Advice, recommendations, and planning services must be provided in good faith, with the client&rsquo;s goals and circumstances genuinely in view.</p>
          <ul style={ul}>
            <li style={li}>Do not recommend products, strategies, or services that benefit you at the expense of the client.</li>
            <li style={li}>Disclose any compensation, referral fees, or financial relationships that may affect your objectivity.</li>
            <li style={li}>Provide services only when you are prepared to deliver genuine value.</li>
          </ul>

          <h3 style={h3}>2. Practice Within Your Competence</h3>
          <p style={p}>Designation holders must practice only within areas they are qualified to serve. Holding an ARPI designation does not expand any license or legal authority you hold.</p>
          <ul style={ul}>
            <li style={li}>Do not provide legal, tax, medical, or investment advice unless separately licensed to do so.</li>
            <li style={li}>If a client needs services outside your scope, refer them to an appropriate professional.</li>
            <li style={li}>Maintain and develop your competence through continuing education, as required by ARPI.</li>
            <li style={li}>Do not misrepresent your skills, experience, or qualifications to clients or employers.</li>
          </ul>

          <h3 style={h3}>3. Be Honest and Transparent</h3>
          <p style={p}>Designation holders must communicate clearly, completely, and truthfully — with clients, colleagues, employers, regulators, and ARPI.</p>
          <ul style={ul}>
            <li style={li}>Do not make false or misleading statements about your credentials, services, or outcomes.</li>
            <li style={li}>Do not use deceptive marketing, testimonials, or guarantees.</li>
            <li style={li}>Acknowledge errors promptly and take appropriate corrective action.</li>
            <li style={li}>Do not withhold material information that a client would reasonably want to know.</li>
          </ul>

          <h3 style={h3}>4. Manage Conflicts of Interest</h3>
          <p style={p}>Designation holders must identify, disclose, and manage conflicts of interest so that they do not compromise the quality of service or the client&rsquo;s ability to make informed decisions.</p>
          <ul style={ul}>
            <li style={li}>Disclose all material conflicts of interest in writing before providing services.</li>
            <li style={li}>When a conflict cannot be managed adequately, decline or withdraw from the engagement.</li>
            <li style={li}>Do not accept gifts, referrals, or other benefits that could compromise your independence.</li>
          </ul>

          <h3 style={h3}>5. Protect Client Confidentiality</h3>
          <p style={p}>Designation holders must protect the privacy of client information and use it only for the purposes for which it was provided.</p>
          <ul style={ul}>
            <li style={li}>Do not share client information with third parties without written consent, except as required by law.</li>
            <li style={li}>Take reasonable precautions to secure client records and sensitive personal information.</li>
            <li style={li}>Confidentiality obligations survive the end of the professional relationship.</li>
          </ul>

          <h3 style={h3}>6. Represent Your Credentials Accurately</h3>
          <p style={p}>Designation holders must use their ARPI designations in a manner that is accurate, dignified, and consistent with ARPI guidelines.</p>
          <ul style={ul}>
            <li style={li}>Use only the designation(s) you currently hold and are in good standing with ARPI.</li>
            <li style={li}>Do not use a designation that has been suspended, revoked, or allowed to lapse.</li>
            <li style={li}>Do not imply that an ARPI designation confers legal authority, licensure, or government recognition beyond what ARPI represents.</li>
            <li style={li}>Do not use ARPI&rsquo;s name, marks, or branding in a manner that ARPI has not authorized.</li>
          </ul>

          <h3 style={h3}>7. Treat All People with Dignity</h3>
          <p style={p}>Designation holders must provide services without unlawful discrimination and must treat clients, colleagues, and the public with respect.</p>
          <ul style={ul}>
            <li style={li}>Do not discriminate on the basis of race, color, national origin, sex, age, disability, religion, or any other protected characteristic.</li>
            <li style={li}>Do not engage in harassment, intimidation, or abusive conduct in any professional context.</li>
          </ul>

          <h3 style={h3}>8. Comply with Applicable Laws and Regulations</h3>
          <p style={p}>Designation holders must comply with all laws, regulations, and professional rules applicable to their practice.</p>
          <ul style={ul}>
            <li style={li}>Do not engage in fraud, misrepresentation, theft, or any conduct that constitutes a crime involving dishonesty or breach of trust.</li>
            <li style={li}>Disclose to ARPI any criminal conviction, regulatory sanction, or professional discipline imposed by any authority, within 30 days of the event.</li>
            <li style={li}>Cooperate with any lawful regulatory investigation related to your professional conduct.</li>
          </ul>

          <h3 style={h3}>9. Cooperate with ARPI</h3>
          <p style={p}>Designation holders must respond honestly, completely, and in a timely manner to any inquiry, audit, or investigation conducted by ARPI.</p>
          <ul style={ul}>
            <li style={li}>Respond to ARPI communications regarding compliance, continuing education, or complaints within the time frame specified.</li>
            <li style={li}>Provide accurate information in all applications, renewals, and reports submitted to ARPI.</li>
            <li style={li}>Do not retaliate against any person who has filed a complaint with ARPI in good faith.</li>
          </ul>

          <h3 style={h3}>10. Uphold the Profession</h3>
          <p style={p}>Designation holders have a responsibility not only to their individual clients but to the reputation and integrity of the profession.</p>
          <ul style={ul}>
            <li style={li}>Do not engage in conduct that is dishonest, disreputable, or that reflects poorly on ARPI or its designation holders.</li>
            <li style={li}>Report suspected serious violations of this Code to ARPI when you have reasonable grounds to believe a violation has occurred.</li>
            <li style={li}>Support and mentor others in the profession where you are able.</li>
          </ul>

          <h2 style={h2}>Questions and Reporting</h2>
          <p style={p}>
            Questions about this Code may be directed to <a href="mailto:ethics@arpinstitute.com" style={{ color: GREEN }}>ethics@arpinstitute.com</a>.
          </p>
          <p style={p}>
            Complaints alleging violations of this Code should be submitted through the{' '}
            <a href="/ethics/report" style={{ color: GREEN, fontWeight: 600 }}>ARPI Ethics Complaint form</a>.
            See also the <a href="/disciplinary-procedures" style={{ color: GREEN }}>ARPI Disciplinary Procedures</a> for a full description of the review process.
          </p>

          <div style={{ marginTop: 48, paddingTop: 24, borderTop: '1px solid var(--border)', fontSize: '0.78rem', color: 'var(--ink-xlight)', lineHeight: 1.6 }}>
            This Code of Ethics is reviewed periodically and may be amended. Designation holders are responsible for staying current with the most recent version.
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
