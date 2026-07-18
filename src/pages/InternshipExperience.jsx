const PAGE_BG = '#f3ead8'
const CARD_BG = '#fbf6ec'
const TEXT_PRIMARY = '#5b4a63'
const TEXT_SECONDARY = '#8a7a94'
const ACCENT_MINT = '#6f9c81'
const LOGO_BG = '#d8c7a1'
const LOGO_ACCENT = '#8a6d9c'

// import.meta.env.BASE_URL mirrors Vite's `base` config so logo paths resolve
// correctly whether served from the domain root (dev) or a subpath (GitHub Pages).
const withBase = (path) => `${import.meta.env.BASE_URL}${path}`

// Fill in real company names, roles, dates, and section content once ready.
// Swap `initials` for a real logo image (e.g. { logoSrc: withBase('logos/acme.png') })
// once those are available.
const INTERNSHIPS = [
  {
    id: 1,
    company: 'Engaze',
    initials: 'EN',
    logoSrc: withBase('engaze.jpg'),
    role: 'Product Management Intern',
    duration: 'Jan 2026 – June 2026',
    responsibility:
      "I owned two workstreams simultaneously: a client project delivering an AI-powered debtor collection and dispute-flagging system, and Engaze's flagship product end-to-end. My role spanned translating stakeholder needs into feature-level PRDs, running user research and competitor analysis to shape the roadmap, and coordinating design, engineering, and AI/ML through to launch.",
    teamSize: [
      'Client project: 2 designers, 2 developers, 1 AI/ML engineer',
      'Flagship product: 2 designers, 3 developers, 2 AI/ML engineers',
    ],
    workingStyle:
      'I start by collecting requirements directly from stakeholders, then bring that back to the design and engineering team to pressure-test technical and design feasibility. Once the direction is clear, I prototype a rough version of the idea myself in Claude Code, hand it to designers to refine, and only then pass it to developers to build. I intentionally sequence the work so design stays ahead of everything else, with backend and frontend following, while AI/ML development runs in parallel with frontend and backend rather than blocking either. Throughout, I set reasonable deadlines for all developers and designers in Plane, maintaining and planning weekly sprints to keep everyone aligned and on track.',
    shipped: [
      "Shipped both the client's AI-powered debtor collection/dispute-flagging system and Engaze's flagship product, an AI-powered team collaboration platform, within a 3-month deadline",
      'Ran 50+ user surveys and 30+ competitor analyses to inform the product direction',
      'Executed 100+ tests across both products before launch',
    ],
    metrics: [
      { value: '2', label: 'Products shipped' },
      { value: '50+', label: 'User surveys' },
      { value: '30+', label: 'Competitor analyses' },
      { value: '100+', label: 'Tests executed' },
      { value: '3 mo', label: 'Delivery timeline' },
    ],
  },
  {
    id: 2,
    company: 'PwC',
    initials: 'PW',
    logoSrc: withBase('pwc.png'),
    role: 'AI/ML Intern',
    duration: 'June 2025 – July 2025',
    responsibility:
      'My responsibility was to ideate and build AI/ML solutions for client problem statements, working directly with clients to understand their needs, and with my team to design and deliver solutions that fit each problem.',
    workingStyle:
      "I started by deeply understanding the client's problem through open communication, keeping them in the loop throughout the process rather than only delivering on the deadline day without knowing if they were satisfied with progress. Since I didn't always know the pain points upfront, I conducted market research to identify where AI could reduce manual effort. Whenever a technical constraint came up, I communicated it directly with the client for clarification instead of making assumptions. I collaborated with my team to first build a working prototype, delivered it to the client for feedback, and only built out the full-scale model once I had client approval. I believe every problem calls for a different AI approach, so I'd research how others were solving similar problems and design the solution to genuinely fit the specific problem statement, rather than applying a one-size-fits-all method.",
    shipped: [
      "Built an LLM-powered automation system using n8n for D'Décor, enabling NLP-based search across enterprise product catalogs; reduced search time by 18% and improved retrieval accuracy by 10%",
      'Designed AI-powered onboarding and KYC validation pipelines using Python, applying data architecture decisions for Reserve Bank of India workflows to improve accuracy and reduce manual effort',
    ],
    learned:
      'This internship taught me how to integrate AI and machine learning to solve complex, manual problems and make the user experience for a product much better.',
    metrics: [
      { value: '18%', label: 'Search time reduced' },
      { value: '10%', label: 'Retrieval accuracy gain' },
      { value: '2', label: 'AI systems shipped' },
    ],
  },
  {
    id: 3,
    company: 'EY',
    initials: 'EY',
    logoSrc: withBase('EY.png'),
    role: 'Digital Transformation Intern',
    duration: 'June 2024 – Aug 2024',
    responsibility:
      'Conducted customer research for Legrand to uncover user needs, translating insights into product specs and data architecture for an AI-powered knowledge retrieval system, and engineered an Angular 14 helpdesk platform to boost customer success, combining user research and analytical tracking while managing multiple cross-functional workstreams.',
    workingStyle:
      "I started by gathering information about the client's existing product, extracting data from their database using SQL to understand where it was falling short. From there, I proposed ideas to the client on how to improve their platform. I also ran market analysis to understand what competitors were doing and who the target market for the product actually was, and used both to shape whatever solution was most suitable for the client's specific situation.",
    shipped: [
      'Delivered product specs and data architecture for an AI-powered knowledge retrieval system for Legrand',
      'Engineered an Angular 14 helpdesk platform that improved customer success through combined user research and analytical tracking',
    ],
    metrics: [{ value: '2', label: 'Products digitally transformed' }],
  },
]

function CardSection({ heading, children }) {
  return (
    <div>
      <h3 className="text-sm font-bold" style={{ color: TEXT_PRIMARY }}>
        {heading}
      </h3>
      <div className="mt-1">{children}</div>
    </div>
  )
}

function CardParagraph({ text }) {
  return (
    <p className="max-w-2xl text-sm leading-relaxed" style={{ color: TEXT_SECONDARY }}>
      {text}
    </p>
  )
}

function CardList({ items }) {
  return (
    <ul className="max-w-2xl list-disc space-y-1 pl-5 text-sm leading-relaxed" style={{ color: TEXT_SECONDARY }}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function CardMetrics({ items }) {
  return (
    <div className="flex flex-wrap gap-x-10 gap-y-3">
      {items.map((metric) => (
        <div key={metric.label}>
          <div className="text-xl font-bold" style={{ color: TEXT_PRIMARY }}>
            {metric.value}
          </div>
          <div className="text-xs tracking-wide uppercase" style={{ color: TEXT_SECONDARY }}>
            {metric.label}
          </div>
        </div>
      ))}
    </div>
  )
}

function InternshipCard({ internship }) {
  return (
    <article
      className="group flex flex-col gap-8 rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:flex-row sm:p-12"
      style={{ backgroundColor: CARD_BG }}
    >
      <div
        className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl"
        style={{
          backgroundColor: LOGO_BG,
          boxShadow: `0 4px 14px ${LOGO_ACCENT}4d`,
        }}
      >
        {internship.logoSrc ? (
          <img
            src={internship.logoSrc}
            alt={`${internship.company} logo`}
            className="h-full w-full object-cover"
          />
        ) : (
          <span
            className="text-2xl font-semibold transition-colors duration-300 group-hover:text-white"
            style={{ color: TEXT_PRIMARY }}
          >
            {internship.initials}
          </span>
        )}
      </div>

      <div className="flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl font-semibold" style={{ color: TEXT_PRIMARY }}>
            {internship.company}
          </h2>
          <span className="text-sm" style={{ color: TEXT_SECONDARY }}>
            {internship.duration}
          </span>
        </div>
        <p className="mt-1 text-base font-medium" style={{ color: ACCENT_MINT }}>
          {internship.role}
        </p>

        <div className="mt-6 flex flex-col gap-5 border-t pt-5" style={{ borderColor: 'rgba(91,74,99,0.15)' }}>
          {internship.responsibility && (
            <CardSection heading="My Responsibility">
              <CardParagraph text={internship.responsibility} />
            </CardSection>
          )}
          {internship.teamSize && (
            <CardSection heading="Team Size">
              <CardList items={internship.teamSize} />
            </CardSection>
          )}
          {internship.workingStyle && (
            <CardSection heading="My Working Style">
              <CardParagraph text={internship.workingStyle} />
            </CardSection>
          )}
          {internship.shipped && (
            <CardSection heading="What I Shipped">
              <CardList items={internship.shipped} />
            </CardSection>
          )}
          {internship.learned && (
            <CardSection heading="What I Learned">
              <CardParagraph text={internship.learned} />
            </CardSection>
          )}
          {internship.metrics && (
            <CardSection heading="Impact Metrics">
              <CardMetrics items={internship.metrics} />
            </CardSection>
          )}
        </div>
      </div>
    </article>
  )
}

function InternshipExperience() {
  return (
    <main className="min-h-screen px-6 pt-28 pb-16" style={{ backgroundColor: PAGE_BG }}>
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-semibold" style={{ color: TEXT_PRIMARY }}>
          Internship Experience
        </h1>
        <p className="mt-2 text-sm" style={{ color: TEXT_SECONDARY }}>
          See how the experiences below sparked my passion for product management.
        </p>

        <div className="mt-10 flex flex-col gap-6">
          {INTERNSHIPS.map((internship) => (
            <InternshipCard key={internship.id} internship={internship} />
          ))}
        </div>
      </div>
    </main>
  )
}

export default InternshipExperience
