const council = [
  {
    name: 'Marc Kiner',
    title: 'NSSA® Co-Founder',
    initials: 'MK',
    bio: 'Marc is a licensed CPA with over 40 years of experience and advanced degrees in Accounting, Finance, and Tax from the University of Cincinnati. Since 2010 he has run a Social Security consulting and education practice focused on helping individuals maximize their benefits and training advisors across the country to do the same. He co-founded the NSSA® program in 2013 and has served as course developer and instructor ever since — building the curriculum around the intersection of tax strategy and Social Security planning that most credential programs never address.',
  },
  {
    name: 'Richard Capezzali',
    title: 'Strategic Advisor',
    initials: 'RC',
    bio: 'Richard brings a 50-year track record of building, scaling, and exiting education and healthcare companies. He founded the National Institute for Paralegal Arts and Sciences, sold it to Kaplan Inc., and helped grow Kaplan University into one of the largest online higher-education institutions in the US as SVP of Marketing and Sales. He founded Education Connection, co-founded Revolve Capital (managing $100M+ in mortgage notes annually), and served on the board of Digital Media Solutions through its 2020 NYSE listing.',
  },
  {
    name: 'Bill Mitchell',
    title: 'Financial Education Leader',
    initials: 'BM',
    bio: 'Bill Mitchell is a Certified Financial Educator® with four decades in financial services and one of North America\'s most recognized voices for financial literacy. Starting as a producer and growing into a national network leader, Bill built a movement of financial professionals dedicated to bringing education to families across the continent. His guiding principle — that financial literacy is a powerful equalizer — has shaped the careers of thousands of advisors and the financial futures of the families they serve. He is based in Hilton Head, South Carolina.',
  },
  {
    name: 'Guy Bell',
    title: 'Education & EdTech Executive',
    initials: 'GB',
    bio: 'Guy Bell is a serial education and operating executive with a career defined by leading organizations through turnarounds, acquisitions, and high-growth phases. As CEO of Concorde Career Colleges and President of Brown Mackie College — spanning 26 campuses — he drove restructures that generated measurable cost savings and sustained performance gains. Through GPB Consulting, he has served in fractional C-suite roles across EdTech, workforce learning, and AI-enabled platforms. He now serves as VP of Advancement and Partnerships at Comfort Systems USA.',
  },
  {
    name: 'Phil Bender',
    title: 'Executive Coach & Author',
    initials: 'PB',
    bio: 'Phil Bender is an executive coach and founder of Sea Captain Coaching, specializing in leadership development for financial advisors, senior executives, and university programs. A former Managing Partner at a Fortune 100 firm in the New York metro area, he is an ACT-Certified Coach through the Brown School of Professional Studies and a guest lecturer at the University of Missouri\'s Trulaske School of Business. He is the author of The Sea Captain\'s Way for Financial Advisors and his newest book, The Voyage.',
  },
  {
    name: 'Laurie Baughman',
    title: 'Marketing & Wealth Management',
    initials: 'LB',
    bio: 'Laurie Baughman brings journalism, marketing, advisor recruiting, and wealth management experience to her advisory role. A University of Missouri–Columbia graduate in Journalism, she began her career in public relations and advertising before moving into financial services, where she has worked across marketing, recruiting, and wealth management. She collaborates with the Sea Captain Performance team to develop leadership and educational content for financial professionals and emerging leaders. She is based in St. Louis, Missouri.',
  },
  {
    name: 'Tyrone Clark',
    title: 'Founder, Brokers\' Choice of America',
    initials: 'TC',
    bio: 'Tyrone Clark is the founder and President of Brokers\' Choice of America, one of the nation\'s most active annuity marketing organizations. Over more than 23 years, BCA has facilitated over $8 billion in annuity premium through a network of more than 1,000 distributors. A nationally recognized expert in annuities, Tyrone has given more than 2,000 consumer seminars to over 50,000 individuals across 49 states, authored multiple books on annuities, and been featured in over 20 national publications and numerous television and radio programs.',
  },
]

export default function AdvisoryCouncilSection() {
  return (
    <section style={{ background: 'var(--bg-soft)', padding: '88px 0', borderTop: '1px solid var(--border)' }}>
      <div className="container">

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div className="section-eyebrow">Advisory Council</div>
          <h2 className="section-title">ARPI Founding Advisory Council</h2>
          <p className="section-sub" style={{ margin: '16px auto 0' }}>
            A working body of experienced practitioners who help ensure ARPI credentials stay
            practical, credible, and relevant to the professionals and families we serve.
          </p>
        </div>

        {/* Council description card */}
        <div style={{
          background: '#fff',
          border: '1px solid var(--border)',
          borderRadius: 6,
          padding: '32px 40px',
          marginBottom: 32,
          display: 'flex',
          gap: 24,
          alignItems: 'flex-start',
        }}>
          <div style={{ color: 'var(--green-mid)', flexShrink: 0, marginTop: 2 }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' as const, color: 'var(--green-mid)', marginBottom: 10 }}>About the Council</div>
            <p style={{ fontSize: '0.88rem', color: 'var(--ink-mid)', lineHeight: 1.8, maxWidth: 760 }}>
              The ARPI Founding Advisory Council is a small, working group of outside experts who
              strengthen ARPI&apos;s credentials, keep them practical and credible, and open doors to the
              professionals we serve. Council members share field expertise, pressure-test new
              offerings before they launch, and make introductions where they see fit.{' '}
              <strong style={{ color: 'var(--ink)' }}>This is an advisory role, not an operational one</strong> — council
              members bring their perspective; ARPI leadership makes business decisions and credential
              standards are set independently of enrollment and sales.
            </p>
            <div style={{ display: 'flex', gap: 32, marginTop: 20, flexWrap: 'wrap' as const }}>
              {[
                { label: 'Members', value: '5–7' },
                { label: 'First Meeting', value: 'November 2026' },
                { label: 'Term Length', value: 'Two Years' },
                { label: 'Meeting Cadence', value: 'Monthly → Quarterly' },
              ].map((s) => (
                <div key={s.label}>
                  <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--ink)', lineHeight: 1 }}>{s.value}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--ink-light)', marginTop: 4 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Member grid */}
        <div className="about-team-grid">
          {council.map((member) => (
            <div key={member.name} className="about-team-card" style={{
              background: '#fff',
              border: '1px solid var(--border)',
              borderRadius: 6,
              padding: '32px',
            }}>
              <div style={{
                width: 52,
                height: 52,
                borderRadius: '50%',
                background: 'var(--green-900)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.9rem',
                fontWeight: 700,
                color: '#fff',
                flexShrink: 0,
              }}>{member.initials}</div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-merriweather), Georgia, serif', fontSize: '0.95rem', fontWeight: 700, color: 'var(--ink)', marginBottom: 4 }}>{member.name}</h3>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--green-dark)', textTransform: 'uppercase' as const, letterSpacing: '0.06em', marginBottom: 10 }}>{member.title}</div>
                <p style={{ fontSize: '0.85rem', color: 'var(--ink-mid)', lineHeight: 1.7 }}>{member.bio}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
