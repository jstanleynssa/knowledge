import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import '../speaking/speaking.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

const PREVIEW_TOKEN = 'arpi-speaking-2026'

export const metadata: Metadata = {
  title: 'Speaking Engagements | ARPI',
  description:
    'Book Cindi Hill, Todd Valles, or CiCi Reidy for your next conference, breakout session, or advisor seminar. Expert-level presentations on Social Security, IRMAA, Medicare, and retirement education.',
  keywords: [
    'financial advisor speaker',
    'Social Security speaker',
    'IRMAA speaker',
    'Medicare speaker',
    'retirement planning speaker',
    'Cindi Hill speaker',
    'Todd Valles speaker',
    'ARPI speaking engagements',
    'conference speaker Social Security',
    'CiCi Reidy speaker',
    'retirement literacy speaker',
    'end-of-life planning speaker',
    'CELP speaker',
  ],
  alternates: { canonical: 'https://arpinstitute.com/speaking' },
  openGraph: {
    type: 'website',
    siteName: 'Advanced Retirement Planning Institute',
    title: 'Speaking Engagements | ARPI',
    description:
      'Book Cindi Hill, Todd Valles, or CiCi Reidy for your next conference, breakout session, or advisor seminar.',
    url: 'https://arpinstitute.com/speaking',
    images: [{ url: 'https://arpinstitute.com/assets/arpi-logo-new.png', width: 1200, height: 630, alt: 'ARPI Speaking Engagements' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Speaking Engagements | ARPI',
    description:
      'Book Cindi Hill, Todd Valles, or CiCi Reidy for your next conference, breakout session, or advisor seminar.',
    images: ['https://arpinstitute.com/assets/arpi-logo-new.png'],
  },
  robots: { index: false, follow: false },
}

/* ─── Data ──────────────────────────────────────────────────────────────────── */

const FORMATS = [
  {
    label: 'Seminar',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18" />
        <path d="M9 21V9" />
      </svg>
    ),
    price: '$1,500',
    travel: '+ Travel and Lodging',
    description: 'Bring an ARPI speaker to your client appreciation events or prospect seminars. A credentialed expert on Social Security or Medicare adds genuine value for your audience — and positions you as the advisor who brings the experts to the room.',
    ideal: 'Advisor prospect seminars, client appreciation events, study groups, firm-hosted educational evenings',
  },
  {
    label: 'Breakout Session',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87" />
        <path d="M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    price: '$3,000',
    travel: '+ Travel and Lodging',
    description: 'Focused, interactive sessions for smaller audiences. Deeper dives into specific topics with Q&A and real-world case discussion — ideal for attendees who want to walk away with actionable guidance.',
    ideal: 'Conference tracks, regional meetings, study groups, broker-dealer events',
  },
  {
    label: 'Main Stage',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    price: '$6,000',
    travel: '+ Travel and Lodging',
    description: 'Keynote-level presentations designed for large general-session audiences. Authoritative, engaging delivery that positions your conference as the premier destination for retirement income education.',
    ideal: 'Annual conferences, national advisor summits, association conventions',
  },
]

const SPEAKER_PREVIEWS = [
  {
    name: 'Cindi Hill',
    title: 'Director of Social Security Education, ARPI',
    creds: 'CFP® · NSSA®',
    photo: 'https://eqipvrcmugnvkextqmym.supabase.co/storage/v1/object/public/site-resources/cindi-hill.jpg',
    initials: 'CH',
    href: '#cindi-hill',
    color: 'green',
    specialty: 'Social Security',
    highlights: [
      'Social Security Benefit Optimization',
      'Social Security in Practice: A Framework for Every Client Conversation',
    ],
  },
  {
    name: 'Todd Valles',
    title: 'Director of IRMAA & Medicare Education, ARPI',
    creds: 'IRMAACP®',
    photo: 'https://eqipvrcmugnvkextqmym.supabase.co/storage/v1/object/public/site-resources/todd-valles.jpg',
    initials: 'TV',
    href: '#todd-valles',
    color: 'blue',
    specialty: 'IRMAA & Medicare',
    highlights: [
      'IRMAA Avoidance Strategies',
      'Transitioning to Medicare: Avoiding the Costly Gaps',
    ],
  },
  {
    name: 'CiCi Reidy',
    title: 'Chief Growth & Partnerships Officer, ARPI',
    creds: 'CELP®',
    photo: 'https://eqipvrcmugnvkextqmym.supabase.co/storage/v1/object/public/site-resources/cici-reidy.jpg',
    initials: 'CR',
    href: '#cici-reidy',
    color: 'celp',
    specialty: 'Retirement & End of Life',
    highlights: [
      'Retirement Illiteracy: America\'s Quiet Crisis',
      'Financial Wellbeing Is a Workforce Strategy',
    ],
  },
  {
    name: 'Jennifer Surmacz',
    title: 'ARPI Estate Planning Counsel',
    creds: 'J.D.',
    photo: 'https://eqipvrcmugnvkextqmym.supabase.co/storage/v1/object/public/site-resources/jennifer-surmacz.jpg',
    initials: 'JS',
    href: '#jennifer-surmacz',
    color: 'warm',
    specialty: 'Estate Planning & Legal Strategy',
    highlights: [
      'Beneficiary Designations: The Legal Landmines Advisors Miss',
      'Tax Mitigation Through Estate Structure',
    ],
  },
]

const SS_TOPICS = [
  {
    title: 'Social Security Benefit Optimization',
    description:
      'Maximize lifetime income through strategic claiming decisions — timing, spousal coordination, and the interplay of work history, PIA formulas, and delayed retirement credits. Attendees leave with a framework they can apply to any client scenario.',
  },
  {
    title: 'Social Security in Practice: A Framework for Every Client Conversation',
    description:
      'Most financial professionals know Social Security matters — but relatively few have a structured, repeatable way to make it central to every planning conversation. That gap costs clients real money and costs advisors real opportunity. Cindi walks through how to build Social Security strategy into your practice framework: how to open the conversation, how to position your expertise, and how to connect benefits planning to the broader retirement income picture in a way that\'s credible and client-ready. Advisors leave with a practical integration framework they can apply immediately.',
  },
  {
    title: 'The Solvency of Social Security',
    description:
      'An evidence-based look at the trust fund projections, what depletion actually means, and how advisors can confidently address the question every pre-retiree is asking. Separates political noise from actuarial reality.',
  },
  {
    title: 'Spousal & Survivor Benefit Strategies',
    description:
      'Navigating the rules around spousal, survivor, and divorced-spouse benefits — and how to design claiming plans that protect clients who outlive their partners. Covers the key planning windows most advisors miss.',
  },
  {
  {
    title: 'Social Security & Tax Planning: The Hidden Intersection',
    description:
      'How provisional income, the 85% taxation threshold, and Roth conversion sequencing interact with Social Security — and why ignoring this connection costs clients real money. A must-attend for advisors who integrate tax and income planning.',
  },
]

const CELP_TOPICS: Array<{ title: string; description: string; keynote?: boolean }> = [
  {
    title: 'Retirement Illiteracy: America\'s Quiet Crisis',
    description:
      'Americans spend decades working toward retirement, yet most can\'t answer basic questions about how it actually works. U.S. adults correctly answered only 37% of retirement questions on the TIAA Institute–GFLEC Index, and only 23% understood their likelihood of needing long-term care. CiCi explains why this is a crisis hiding in plain sight, who pays for it, and why credentialed education is the most powerful solution.',
  },
  {
    title: 'The Conversation No One Wants to Have',
    description:
      'End-of-life planning is one of the most loving things a person can do for their family — and one of the things most often put off. More than half of American adults have no will or trust, and many families only discover what\'s missing in the middle of a crisis. CiCi reframes end-of-life planning as an act of care instead of fear, showing how preparation protects dignity, relationships, and legacy.',
  },
  {
    title: 'Human Trust in an AI World',
    description:
      'Anyone can get a retirement answer from a chatbot in seconds. Getting the right answer for your own life is a different matter. CiCi examines what\'s changing as AI enters financial decisions — and what isn\'t. People still need someone accountable, knowledgeable, and human at the moments that matter most. A timely look at why verified human expertise is becoming the real competitive advantage.',
  },
  {
    title: 'Financial Wellbeing Is a Workforce Strategy',
    description:
      '28% of U.S. adults are certain they couldn\'t cover a $2,000 emergency within a month — and that pressure shows up in focus, retention, and morale at work. Drawing on two decades in workforce development, CiCi makes the case that retirement and financial education isn\'t a perk. It\'s a direct investment in a more stable, loyal, and productive workforce.',
  },
  {
    title: 'Doing Well by Doing Right',
    description:
      'The most durable careers in financial services are built on doing what\'s right for people. CiCi challenges the idea that purpose and profit pull in opposite directions, showing how education, credentials, and integrity become the foundation of a practice that grows through trust, referrals, and reputation. For professionals who got into this work to help people — this talk is a reminder of why.',
    keynote: true,
  },
]

const IRMAA_TOPICS = [
  {
    title: 'IRMAA Avoidance Strategies',
    description:
      'Proactive income management to keep clients below IRMAA thresholds — Roth conversions, capital gains timing, qualified charitable distributions, and distribution sequencing to protect Medicare premiums before and after retirement.',
  },
  {
    title: 'How IRMAA Works',
    description:
      'A clear explanation of the Income-Related Monthly Adjustment Amount: the two-year lookback rule, the income brackets, the appeals process for qualifying life events, and the most common advisor mistakes that trigger unnecessary surcharges.',
  },
  {
    title: 'The Future of Medicare',
    description:
      'Medicare\'s long-term funding pressures, the policy proposals being debated in Washington, and what advisors should be monitoring to keep client guidance current and credible. Data-driven and nonpartisan.',
  },
  {
    title: 'Medicare Part D & the New Drug Cost Landscape',
    description:
      'How Part D works post-Inflation Reduction Act, the $2,000 out-of-pocket cap, formulary tiers, the Extra Help program, and how to guide clients in choosing the right drug plan at initial enrollment or during open enrollment.',
  },
  {
    title: 'Transitioning to Medicare: Avoiding the Costly Gaps',
    description:
      'The rules, pitfalls, and planning opportunities when clients move from employer-sponsored coverage to Medicare — including COBRA timing, Part B enrollment windows, late-enrollment penalties, and coordination with HSAs.',
  },
]

const ESTATE_TOPICS = [
  {
    title: 'Wills, Trusts, and the Probate Trap',
    description:
      'Most financial advisors know their clients need an estate plan — but few understand what happens when one is missing or outdated. Jennifer walks through what probate actually looks like from the inside: the cost, the timeline, the family conflict, and how a properly structured estate plan makes the advisor\'s work matter long after the client is gone.',
  },
  {
    title: 'Beneficiary Designations: The Legal Landmines Advisors Miss',
    description:
      'Beneficiary designations override wills. They supersede trusts. And they are updated far less often than the financial accounts they govern. Jennifer explains the legal hierarchy of asset transfer and the real-world scenarios where outdated, incomplete, or conflicting beneficiary forms undo years of careful financial planning.',
  },
  {
    title: 'Trusts Decoded: A Practitioner\'s Guide for Financial Advisors',
    description:
      'Revocable living trusts, irrevocable trusts, special needs trusts, guardianship trusts — advisors encounter these structures constantly but rarely have a practicing attorney explain how they work under the law. Jennifer covers the mechanics, the triggers, and the practical limits of each, so advisors can have more informed conversations and build stronger referral relationships with estate attorneys.',
  },
  {
    title: 'Healthcare Directives and the Legal Side of End-of-Life Planning',
    description:
      'Powers of attorney, healthcare directives, and living wills have direct financial implications that fall squarely in the advisor\'s lane. Jennifer explains what each document does, where they fail, and how advisors can identify planning gaps before a health crisis turns a sound financial plan into a legal problem.',
  },
  {
    title: 'Tax Mitigation Through Estate Structure',
    description:
      'The intersection of estate law and tax strategy is where the most value gets destroyed — or protected. Jennifer covers the legal structures available for tax mitigation at death: stepped-up basis, charitable trusts, 1031 exchange strategies, and irrevocable trust structures that reduce estate tax exposure. Designed for advisors who want to understand the law well enough to be a better partner to their clients\' estate attorneys.',
  },
]

/* ─── Component ──────────────────────────────────────────────────────────────── */

export default async function SpeakingPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>
}) {
  const { token } = await searchParams
  if (token !== PREVIEW_TOKEN) notFound()

  return (
    <>
      <Nav />
      <main>

        {/* ── Hero ──────────────────────────────────────────────────────── */}
        <section className="sp-hero">
          <div className="container">
            <div className="sp-hero-inner">
              <div className="hero-eyebrow" style={{ color: 'var(--green-light)' }}>Speaking Engagements</div>
              <h1>Bring ARPI's Expertise<br />to Your Next Event</h1>
              <p className="sp-hero-sub">
                ARPI's faculty presents to thousands of financial professionals every year — at
                national conferences, regional summits, and advisor training events. Book Cindi Hill,
                Todd Valles, or CiCi Reidy to deliver a presentation your attendees will reference for years.
              </p>
              <a href="/contact?subject=Speaking+Engagement+Inquiry" className="sp-hero-cta">
                Inquire About Booking
              </a>
            </div>
          </div>
        </section>

        {/* ── Speaker Preview Grid ─────────────────────────────────────── */}
        <section className="sp-section sp-preview-section">
          <div className="container">
            <div className="sp-section-header" style={{ marginBottom: 48 }}>
              <div className="section-eyebrow">Our Faculty</div>
              <h2 className="section-title">Deep Expertise. One Institute.</h2>
              <p className="section-sub" style={{ margin: '16px auto 0' }}>
                Click any speaker to jump to their full profile and topic list.
              </p>
            </div>
            <div className="sp-preview-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
              {SPEAKER_PREVIEWS.map((s) => (
                <div key={s.name} className="sp-preview-card">
                  <div className={`sp-preview-photo-wrap sp-preview-photo-wrap--${s.color}`}>
                    <img src={s.photo} alt={s.name} className="sp-preview-photo" />
                    <div className="sp-preview-fallback" aria-hidden="true">{s.initials}</div>
                  </div>
                  <div className={`sp-preview-specialty sp-preview-specialty--${s.color}`}>{s.specialty}</div>
                  <div className="sp-preview-name">{s.name}</div>
                  <div className="sp-preview-title">{s.title}</div>
                  <div className="sp-preview-creds">{s.creds}</div>
                  <ul className="sp-preview-highlights">
                    {s.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <a href={s.href} className={`sp-preview-link sp-preview-link--${s.color}`}>
                    Full profile &amp; topics →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Engagement Formats ────────────────────────────────────────── */}
        <section className="sp-section" style={{ background: 'var(--bg-soft)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
          <div className="container">
            <div className="sp-section-header">
              <div className="section-eyebrow">Engagement Formats</div>
              <h2 className="section-title">Choose the Right Format for Your Event</h2>
              <p className="section-sub" style={{ margin: '16px auto 0' }}>
                Every engagement includes full preparation, custom slide decks tailored to your
                audience, and Q&amp;A time. All fees are per speaker; travel expenses billed at cost.
              </p>
            </div>
            <div className="sp-format-grid">
              {FORMATS.map((f) => (
                <div key={f.label} className="sp-format-card">
                  <div className="sp-format-icon">{f.icon}</div>
                  <div className="sp-format-label">{f.label}</div>
                  <div className="sp-format-price">
                    {f.price}
                    <span className="sp-format-travel">{f.travel}</span>
                  </div>
                  <p className="sp-format-desc">{f.description}</p>
                  <div className="sp-format-ideal">
                    <span className="sp-format-ideal-label">Ideal for:</span> {f.ideal}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Speakers + Topics (grouped) ───────────────────────────── */}
        <section className="sp-section sp-speakers-section">
          <div className="container">
            <div className="sp-section-header">
              <div className="section-eyebrow">Our Speakers</div>
              <h2 className="section-title">Meet the Faculty</h2>
              <p className="section-sub" style={{ margin: '16px auto 0' }}>
                Practitioners who have spent their careers inside these disciplines — not generalists.
                Both speakers hold ARPI credentials and deliver curriculum the institute uses to
                certify thousands of financial advisors nationwide.
              </p>
            </div>

            {/* ── Cindi Hill ── */}
            <div className="sp-speaker-block" id="cindi-hill">
              <div className="sp-speaker-card">
                <div className="sp-speaker-photo-wrap sp-speaker-photo-wrap--green">
                  <img
                    src="https://eqipvrcmugnvkextqmym.supabase.co/storage/v1/object/public/site-resources/cindi-hill.jpg"
                    alt="Cindi Hill — Director of Social Security Education"
                    className="sp-speaker-photo"
                  />
                  <div className="sp-speaker-photo-fallback" aria-hidden="true">CH</div>
                </div>
                <div className="sp-speaker-bio">
                  <div className="sp-speaker-specialty sp-speaker-specialty--green">Social Security</div>
                  <h3 className="sp-speaker-name">Cindi Hill</h3>
                  <div className="sp-speaker-title">Director of Social Security Education, ARPI</div>
                  <div className="sp-speaker-creds">CFP® · ChFC® · RICP® · CRPC® · ABFP® · NSSA®</div>
                  <p className="sp-speaker-body">
                    Cindi holds one of the deepest credential stacks in retirement income planning,
                    backed by 33 years at TruStage consulting credit union investment programs and
                    advisors nationwide on IRA strategy, Social Security, and Medicare planning. A
                    national speaker at industry conferences and advisor events, she launched CKH
                    Consulting LLC in 2025 before joining ARPI to oversee the NSSA® curriculum and
                    continuing education. Her presentations balance regulatory precision with the
                    practical, client-ready language advisors actually need.
                  </p>
                  <a href="/contact?subject=Speaking+Engagement+Inquiry" className="sp-speaker-book-btn">
                    Request Booking
                  </a>
                </div>
              </div>
              <div className="sp-topics-block">
                <div className="sp-topics-header sp-topics-header--green">
                  <div className="sp-topics-speaker-badge">
                    <div className="sp-topics-avatar sp-topics-avatar--green">CH</div>
                    <div>
                      <div className="sp-topics-speaker-name">Cindi Hill</div>
                      <div className="sp-topics-speaker-sub">Social Security Topics</div>
                    </div>
                  </div>
                </div>
                <div className="sp-topics-grid">
                  {SS_TOPICS.map((t, i) => (
                    <div key={i} className="sp-topic-card sp-topic-card--green">
                      <div className="sp-topic-num">{String(i + 1).padStart(2, '0')}</div>
                      <div>
                        <h4 className="sp-topic-title">{t.title}</h4>
                        <p className="sp-topic-desc">{t.description}</p>
                      </div>
                    </div>
                  ))}
                  <div className="sp-topic-card sp-topic-card--green sp-topic-card--custom">
                    <div className="sp-topic-custom-icon sp-topic-custom-icon--green">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="sp-topic-title">Want a Custom Topic?</h4>
                      <p className="sp-topic-desc">
                        Cindi regularly develops presentations tailored to a specific audience —
                        from regional Social Security nuances to deep dives on the topics your
                        members request most. If your attendees face a particular planning
                        challenge, contact us to discuss a custom agenda built around it.
                      </p>
                      <a href="/contact?subject=Speaking+Engagement+Inquiry" className="sp-topic-custom-link">
                        Discuss a Custom Presentation →
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ── Todd Valles ── */}
            <div className="sp-speaker-block sp-speaker-block--alt" id="todd-valles">
              <div className="sp-speaker-card sp-speaker-card--reverse">
                <div className="sp-speaker-photo-wrap sp-speaker-photo-wrap--blue">
                  <img
                    src="https://eqipvrcmugnvkextqmym.supabase.co/storage/v1/object/public/site-resources/todd-valles.jpg"
                    alt="Todd Valles — Director of IRMAA & Medicare Education"
                    className="sp-speaker-photo"
                  />
                  <div className="sp-speaker-photo-fallback" aria-hidden="true">TV</div>
                </div>
                <div className="sp-speaker-bio">
                  <div className="sp-speaker-specialty sp-speaker-specialty--blue">IRMAA &amp; Medicare</div>
                  <h3 className="sp-speaker-name">Todd Valles</h3>
                  <div className="sp-speaker-title">Director of IRMAA &amp; Medicare Education, ARPI</div>
                  <div className="sp-speaker-creds">IRMAACP®</div>
                  <p className="sp-speaker-body">
                    Todd brings nearly a decade of experience as VP of Separate Account Sales at
                    T. Rowe Price, working directly with annuity wholesalers at major carriers across
                    the country. That front-line wholesaler experience — understanding precisely how
                    advisors think about annuity products alongside Medicare and income planning — is
                    the foundation of his ARPI presentations. He designs and delivers the IRMAACP™
                    certification curriculum and presents Medicare and IRMAA strategy to wholesaler
                    teams and advisor audiences nationwide. His sessions are known for making
                    complex Medicare mechanics accessible and immediately actionable.
                  </p>
                  <a href="/contact?subject=Speaking+Engagement+Inquiry" className="sp-speaker-book-btn">
                    Request Booking
                  </a>
                </div>
              </div>
              <div className="sp-topics-block">
                <div className="sp-topics-header sp-topics-header--blue">
                  <div className="sp-topics-speaker-badge">
                    <div className="sp-topics-avatar sp-topics-avatar--blue">TV</div>
                    <div>
                      <div className="sp-topics-speaker-name">Todd Valles</div>
                      <div className="sp-topics-speaker-sub">IRMAA &amp; Medicare Topics</div>
                    </div>
                  </div>
                </div>
                <div className="sp-topics-grid">
                  {IRMAA_TOPICS.map((t, i) => (
                    <div key={i} className="sp-topic-card sp-topic-card--blue">
                      <div className="sp-topic-num sp-topic-num--blue">{String(i + 1).padStart(2, '0')}</div>
                      <div>
                        <h4 className="sp-topic-title">{t.title}</h4>
                        <p className="sp-topic-desc">{t.description}</p>
                      </div>
                    </div>
                  ))}
                  <div className="sp-topic-card sp-topic-card--blue sp-topic-card--custom">
                    <div className="sp-topic-custom-icon sp-topic-custom-icon--blue">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="sp-topic-title">Want a Custom Topic?</h4>
                      <p className="sp-topic-desc">
                        Todd regularly builds presentations around the specific Medicare and IRMAA
                        scenarios your audience faces — wholesaler education, firm training days,
                        and conference tracks all call for different angles. Contact us and we'll
                        develop a session built around your group's real planning challenges.
                      </p>
                      <a href="/contact?subject=Speaking+Engagement+Inquiry" className="sp-topic-custom-link sp-topic-custom-link--blue">
                        Discuss a Custom Presentation →
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ── CiCi Reidy ── */}
            <div className="sp-speaker-block" id="cici-reidy">
              <div className="sp-speaker-card">
                <div className="sp-speaker-photo-wrap sp-speaker-photo-wrap--celp">
                  <img
                    src="https://eqipvrcmugnvkextqmym.supabase.co/storage/v1/object/public/site-resources/cici-reidy.jpg"
                    alt="CiCi Reidy — Chief Growth &amp; Partnerships Officer"
                    className="sp-speaker-photo"
                  />
                  <div className="sp-speaker-photo-fallback" aria-hidden="true">CR</div>
                </div>
                <div className="sp-speaker-bio">
                  <div className="sp-speaker-specialty sp-speaker-specialty--celp">Retirement &amp; End of Life</div>
                  <h3 className="sp-speaker-name">CiCi Reidy</h3>
                  <div className="sp-speaker-title">Chief Growth &amp; Partnerships Officer, ARPI</div>
                  <div className="sp-speaker-creds">CELP®</div>
                  <p className="sp-speaker-body">
                    CiCi Reidy believes the most expensive thing in retirement isn't a bad investment — it's
                    what people never knew to ask. With more than 20 years as an executive in higher education
                    and workforce development, she has led campuses, built academies, and designed programs
                    that turn complex systems into clear paths people can follow. As Chief Growth &amp;
                    Partnerships Officer at ARPI, she builds partnerships that bring retirement and end-of-life
                    planning education to the professionals, employers, and communities who need it most.
                    Audiences come away with urgency, clarity, and a reason to act.
                  </p>
                  <a href="/contact?subject=Speaking+Engagement+Inquiry" className="sp-speaker-book-btn">
                    Request Booking
                  </a>
                </div>
              </div>
              <div className="sp-topics-block">
                <div className="sp-topics-header sp-topics-header--celp">
                  <div className="sp-topics-speaker-badge">
                    <div className="sp-topics-avatar sp-topics-avatar--celp">CR</div>
                    <div>
                      <div className="sp-topics-speaker-name">CiCi Reidy</div>
                      <div className="sp-topics-speaker-sub">Retirement, End-of-Life &amp; Workforce Topics</div>
                    </div>
                  </div>
                </div>
                <div className="sp-topics-grid">
                  {CELP_TOPICS.map((t, i) => (
                    <div key={i} className="sp-topic-card sp-topic-card--celp">
                      <div className="sp-topic-num sp-topic-num--celp">{String(i + 1).padStart(2, '0')}</div>
                      <div>
                        {t.keynote && <div className="sp-topic-keynote-badge">Signature Keynote</div>}
                        <h4 className="sp-topic-title">{t.title}</h4>
                        <p className="sp-topic-desc">{t.description}</p>
                      </div>
                    </div>
                  ))}
                  <div className="sp-topic-card sp-topic-card--celp sp-topic-card--custom">
                    <div className="sp-topic-custom-icon sp-topic-custom-icon--celp">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="sp-topic-title">Want a Custom Topic?</h4>
                      <p className="sp-topic-desc">
                        CiCi regularly tailors presentations for specific audiences — from corporate
                        wellness programs to industry conferences and advisor training days. If your
                        event has a particular angle on retirement literacy, workforce strategy, or
                        end-of-life planning, contact us to design a session built around it.
                      </p>
                      <a href="/contact?subject=Speaking+Engagement+Inquiry" className="sp-topic-custom-link sp-topic-custom-link--celp">
                        Discuss a Custom Presentation →
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ── Jennifer Surmacz ── */}
            <div className="sp-speaker-block sp-speaker-block--alt" id="jennifer-surmacz">
              <div className="sp-speaker-card sp-speaker-card--reverse">
                <div className="sp-speaker-photo-wrap sp-speaker-photo-wrap--warm">
                  <img
                    src="https://eqipvrcmugnvkextqmym.supabase.co/storage/v1/object/public/site-resources/jennifer-surmacz.jpg"
                    alt="Jennifer Surmacz — Estate Planning Counsel"
                    className="sp-speaker-photo"
                  />
                  <div className="sp-speaker-photo-fallback" aria-hidden="true">JS</div>
                </div>
                <div className="sp-speaker-bio">
                  <div className="sp-speaker-specialty sp-speaker-specialty--warm">Estate Planning &amp; Legal Strategy</div>
                  <h3 className="sp-speaker-name">Jennifer Surmacz</h3>
                  <div className="sp-speaker-title">ARPI Estate Planning Counsel</div>
                  <div className="sp-speaker-creds">J.D. &middot; Licensed in MO, OK, NV &amp; MD</div>
                  <p className="sp-speaker-body">
                    Jennifer Surmacz is the President and Chief Counsel of Posterity Legal Services, a Missouri-based
                    estate planning firm she founded in 2020 after years of general practice and federal litigation.
                    Licensed in four jurisdictions, she brings a multi-state legal perspective to estate planning —
                    and a practitioner&apos;s eye for the documents and structures that protect family wealth across
                    generations. Her sessions for financial professionals translate complex estate law into working
                    knowledge advisors can use: to identify planning gaps, ask better questions, and build stronger
                    relationships with estate attorneys. She holds a J.D. from Oklahoma City University School of Law
                    and is a national champion in Tae Kwon Do.
                  </p>
                  <a href="/contact?subject=Speaking+Engagement+Inquiry" className="sp-speaker-book-btn">
                    Request Booking
                  </a>
                </div>
              </div>
              <div className="sp-topics-block">
                <div className="sp-topics-header sp-topics-header--warm">
                  <div className="sp-topics-speaker-badge">
                    <div className="sp-topics-avatar sp-topics-avatar--warm">JS</div>
                    <div>
                      <div className="sp-topics-speaker-name">Jennifer Surmacz</div>
                      <div className="sp-topics-speaker-sub">Estate Planning &amp; Legal Strategy Topics</div>
                    </div>
                  </div>
                </div>
                <div className="sp-topics-grid">
                  {ESTATE_TOPICS.map((t, i) => (
                    <div key={i} className="sp-topic-card sp-topic-card--warm">
                      <div className="sp-topic-num sp-topic-num--warm">{String(i + 1).padStart(2, '0')}</div>
                      <div>
                        <h4 className="sp-topic-title">{t.title}</h4>
                        <p className="sp-topic-desc">{t.description}</p>
                      </div>
                    </div>
                  ))}
                  <div className="sp-topic-card sp-topic-card--warm sp-topic-card--custom">
                    <div className="sp-topic-custom-icon sp-topic-custom-icon--warm">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="sp-topic-title">Want a Custom Topic?</h4>
                      <p className="sp-topic-desc">
                        Jennifer regularly develops sessions around the specific estate planning and legal
                        compliance questions your audience faces — from jurisdiction-specific rules to deep
                        dives on trust structures, ERISA considerations, or probate avoidance strategies.
                        Contact us to build a session around your group&apos;s real planning challenges.
                      </p>
                      <a href="/contact?subject=Speaking+Engagement+Inquiry" className="sp-topic-custom-link sp-topic-custom-link--warm">
                        Discuss a Custom Presentation →
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        <section className="sp-cta-section">
          <div className="container">
            <div className="sp-cta-formats-header">
              <div className="section-eyebrow" style={{ color: 'rgba(255,255,255,0.5)' }}>Engagement Formats</div>
              <h2 className="sp-cta-formats-title">Choose Your Format</h2>
            </div>
            <div className="sp-cta-format-grid">
              {FORMATS.map((f) => (
                <div key={f.label} className="sp-cta-format-card">
                  <div className="sp-cta-format-icon">{f.icon}</div>
                  <div className="sp-cta-format-label">{f.label}</div>
                  <div className="sp-cta-format-price">
                    {f.price}
                    <span className="sp-cta-format-travel">{f.travel}</span>
                  </div>
                  <p className="sp-cta-format-desc">{f.description}</p>
                </div>
              ))}
            </div>
            <div className="sp-cta-divider" />
            <div className="sp-cta-inner">
              <h2 className="sp-cta-heading">Ready to Book?</h2>
              <p className="sp-cta-sub">
                Tell us about your event — audience size, format, and preferred topics — and
                we'll confirm availability and send a speaker agreement within 48 hours.
              </p>
              <div className="sp-cta-actions">
                <a href="/contact?subject=Speaking+Engagement+Inquiry" className="sp-cta-primary">
                  Submit a Speaking Inquiry
                </a>
                <a href="mailto:jstanley@arpinstitute.com" className="sp-cta-secondary">
                  Email Us Directly
                </a>
              </div>
              <p className="sp-cta-note">
                All formats include a custom slide deck, pre-event call with event staff, and
                post-event CE documentation if applicable. Travel and lodging billed at cost.
              </p>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
