const PAGE_BG = '#f3ead8'
const CARD_BG = '#fbf6ec'
const TEXT_PRIMARY = '#5b4a63'
const TEXT_SECONDARY = '#8a7a94'
const ACCENT_MINT = '#6f9c81'

// Add new case studies here — each links out to its full Medium write-up.
const CASE_STUDIES = [
  {
    id: 1,
    externalUrl:
      'https://medium.com/@sharanyachaudhuri/same-feature-different-feel-62abea11ce0b?sharedUserId=sharanyachaudhuri',
    tag: 'Product Strategy',
    title: 'Same Feature, Different Feel',
    subtitle: 'What Messaging Design Says About an App',
    whatItsAbout:
      "A look at how messaging, usually the most overlooked feature in an app, is actually shaped by each product's core strategy. Using WhatsApp, Instagram, Hinge, and Discord, the study shows how the same basic feature (sending a message) is designed completely differently depending on what each app is trying to achieve.",
    whatInspiredIt:
      "This came from a real project with a batchmate during undergrad. We were building a social gathering app that helped people going to the same event, like a concert or comedy show, find each other and meet up. He wanted the chat to feel like Discord, since he used it daily. But studying Discord's system, I realized it was the wrong model: Discord keeps people engaged inside the app, while our app's whole goal was to get people to meet in person. That mismatch is what pushed me to dig deeper into messaging design and how it shapes user behavior, leading to this case study.",
    whatItEmphasizes:
      "That messaging isn't just a utility: it's a direct reflection of product strategy. Hinge restricts chat to push users off the app; Discord makes messaging the core experience to keep users on it. Small design choices like these quietly drive retention, engagement, and growth.",
    impression:
      "Shows I can look past a feature's surface and understand the business thinking behind it, a key product management skill.",
    methodology: [
      'Compared messaging design across 4 platforms using 250+ observations',
      "Analyzed UI/UX choices against each platform's product vision",
      'Backed the analysis with real engagement and growth data',
      'Applied the framework to a real app to test if the insight held up',
    ],
  },
  {
    id: 2,
    externalUrl:
      'https://medium.com/@sharanyachaudhuri/how-a-tiny-missing-button-breaks-the-flow-a-micro-detail-that-impacts-product-experience-4f3218e92dd2?sharedUserId=sharanyachaudhuri',
    tag: 'Micro-Detailing',
    title: 'How a Tiny Missing Button Breaks the Flow',
    subtitle: 'A Micro-Detail That Impacts Product Experience',
    whatItsAbout:
      "A close look at LinkedIn's Easy Apply feature, specifically the missing delete button for resumes, and how one small missing detail creates real friction in a high-stakes moment like a job application. The study breaks down why this gap exists, what it costs users, and how to fix it.",
    whatInspiredIt:
      "This came directly from my own experience using LinkedIn. While applying to roles, I kept running into friction with the Easy Apply flow: outdated or misnamed resumes cluttering the upload dropdown, with no way to delete them without exiting the application and digging through Settings. That everyday frustration made me want to break down why this gap existed and what it would take to fix it.",
    whatItEmphasizes:
      "That small UI details, like a missing delete button, aren't just cosmetic gaps. They directly affect completion rates, user confidence, and trust, especially in high-pressure flows like job applications where users have little patience for friction.",
    impression:
      'Shows I can spot friction most users overlook, back it up with real user complaints and data, and reason through both the product trade-offs and technical feasibility of a fix, not just flag a problem.',
    methodology: [
      'Identified the friction point through direct product usage and real user complaints (Reddit, Quora threads)',
      'Quantified impact using existing UX research and benchmark statistics',
      'Designed a hypothetical A/B test to validate the proposed fix, including hypothesis, sample size, and guardrails',
      'Evaluated technical feasibility and backend architecture to confirm the fix was implementable, not just desirable',
    ],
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

function CaseStudyCard({ study }) {
  return (
    <a
      href={study.externalUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col gap-3 rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-12"
      style={{ backgroundColor: CARD_BG }}
    >
      <span
        className="w-fit rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase"
        style={{ backgroundColor: '#eee2c8', color: TEXT_PRIMARY }}
      >
        {study.tag}
      </span>

      <h2 className="mt-2 text-2xl font-semibold" style={{ color: TEXT_PRIMARY }}>
        {study.title}
      </h2>
      <p className="text-base font-medium" style={{ color: ACCENT_MINT }}>
        {study.subtitle}
      </p>

      <div className="mt-4 flex flex-col gap-5 border-t pt-4" style={{ borderColor: 'rgba(91,74,99,0.15)' }}>
        <CardSection heading="What It's About">
          <p className="text-sm leading-relaxed" style={{ color: TEXT_SECONDARY }}>
            {study.whatItsAbout}
          </p>
        </CardSection>
        <CardSection heading="What Inspired This Case Study">
          <p className="text-sm leading-relaxed" style={{ color: TEXT_SECONDARY }}>
            {study.whatInspiredIt}
          </p>
        </CardSection>
        <CardSection heading="What It Emphasizes">
          <p className="text-sm leading-relaxed" style={{ color: TEXT_SECONDARY }}>
            {study.whatItEmphasizes}
          </p>
        </CardSection>
        <CardSection heading="The Impression It Creates">
          <p className="text-sm leading-relaxed" style={{ color: TEXT_SECONDARY }}>
            {study.impression}
          </p>
        </CardSection>
        <CardSection heading="Methodology">
          <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed" style={{ color: TEXT_SECONDARY }}>
            {study.methodology.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </CardSection>
      </div>

      <span
        className="mt-2 flex items-center gap-1 text-sm font-semibold transition-transform duration-300 group-hover:translate-x-1"
        style={{ color: TEXT_PRIMARY }}
      >
        Read case study →
      </span>
    </a>
  )
}

function CaseStudies() {
  return (
    <main className="min-h-screen px-6 pt-28 pb-16" style={{ backgroundColor: PAGE_BG }}>
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-semibold" style={{ color: TEXT_PRIMARY }}>
          Case Studies
        </h1>
        <p className="mt-2 text-sm" style={{ color: TEXT_SECONDARY }}>
          Product thinking, worked through in writing.
        </p>

        <div className="mt-10 flex flex-col gap-6">
          {CASE_STUDIES.map((study) => (
            <CaseStudyCard key={study.id} study={study} />
          ))}
        </div>
      </div>
    </main>
  )
}

export default CaseStudies
