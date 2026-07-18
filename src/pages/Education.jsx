const PAGE_BG = '#f3ead8'
const CARD_BG = '#fbf6ec'
const TEXT_PRIMARY = '#5b4a63'
const TEXT_SECONDARY = '#8a7a94'
const ACCENT_MINT = '#6f9c81'
const LOGO_BG = '#d8c7a1'
const LOGO_ACCENT = '#8a6d9c'
const TAG_BG = '#eee2c8'

// import.meta.env.BASE_URL mirrors Vite's `base` config so logo paths resolve
// correctly whether served from the domain root (dev) or a subpath (GitHub Pages).
const withBase = (path) => `${import.meta.env.BASE_URL}${path}`

// Fill in real institution names, dates, coursework, clubs, and takeaways
// once ready. Swap `initials` for a real logo image (e.g. { logoSrc: withBase('logos/university.png') })
// once those are available.
const EDUCATION = [
  {
    id: 1,
    institution: 'K J Somaiya College of Engineering',
    initials: 'KJ',
    logoSrc: withBase('Kj.png'),
    degree: 'Bachelor of Technology, Information Technology',
    duration: '2022 – 2026',
    coursework: [
      {
        semester: 'Semester I',
        courses: [
          'Applied Mathematics-I',
          'Engineering Chemistry',
          'Engineering Drawing',
          'Elements of Electrical and Electronics Engineering',
          'Programming in C',
          'Workshop-I',
        ],
      },
      {
        semester: 'Semester II',
        courses: [
          'Applied Mathematics-II',
          'Engineering Physics',
          'Engineering Mechanics',
          'Environment and Technology',
          'Python Programming',
          'Communication Skills',
          'Workshop-II',
        ],
      },
      {
        semester: 'Semester III',
        courses: [
          'Discrete and Applied Mathematics',
          'Data Structures',
          'Database Management Systems',
          'Digital Systems',
          'Data Communication and Networking',
          'Programming (Java/Python)',
        ],
      },
      {
        semester: 'Semester IV',
        courses: [
          'Probability, Statistics and Optimization Techniques',
          'Information Theory and Coding',
          'Analysis of Algorithms',
          'Advanced Databases',
          'Competitive Programming',
          'Web Programming – I',
        ],
      },
      {
        semester: 'Semester V',
        courses: [
          'Theory of Computation',
          'Operating Systems',
          'Information and Network Security',
          'UI Programming',
          'Web Programming – II (Server Side)',
        ],
      },
      {
        semester: 'Semester VI',
        courses: [
          'Object Oriented Software Engineering',
          'Modeling and Simulation',
          'Cloud Computing',
          'Internet of Things',
          'Mini Project',
        ],
      },
      {
        semester: 'Semester VII',
        courses: ['Software Testing and Quality Assurance', 'Digital Marketing', 'DevOps'],
      },
      {
        semester: 'Semester VIII',
        courses: ['6-month CO-OP at Engaze ad a Product Management Intern'],
      },
    ],
    clubs: [
      {
        name: 'KJSCE Codecell (Official Technical Club, K.J. Somaiya)',
        role: 'Creative Head',
        duration: 'Aug 2023 – Feb 2024',
        description:
          'Led the creative team for building websites and UI for student clubs, and drove execution of multiple college-level tech events, including the flagship event Devopia.',
        details: [
          'Designed and developed websites, UI, and creative assets for student clubs',
          'Led the creative team and coordinated cross-team execution for college-level tech events with 150+ participants',
          "Spearheaded Devopia, the club's flagship event, which drew 300+ participants from across India and featured industry-level judges who went on to hire top contestants for internships at their firms",
        ],
      },
      {
        name: 'Insignia (Art Club, K.J. Somaiya)',
        role: 'Member',
        duration: 'Oct 2022 – June 2023',
        description:
          "Contributed as an art club member, creating decorative material for Somaiya's official fest Symphony and other college events.",
        details: [
          "Painted and designed decorative material for Symphony, Somaiya's official college fest",
          'Contributed artwork and creative material for various college events throughout the year',
        ],
      },
    ],
    competitions: [
      {
        name: 'Myntra HackerRamp Hackathon',
        team: 'Definitely',
        duration: 'Jul 2024',
        problem:
          "Myntra wasn't effectively reaching or engaging Gen Z shoppers, leading to poor product visualization, disorganized wishlists, low interactivity, an authenticity gap in trends, and weak personalization, driving high bounce rates and low retention.",
        solution: [
          'Cartina: AI mascot delivering personalized nudges (discount alerts, stock updates) to boost engagement and retention',
          'Myntra StyleBoard: Shareable, Pinterest-style moodboards with direct checkout integration',
          'Style Stories: Trend history and styling tips to make discovery feel authentic, not just algorithmic',
          'AR Try-On: Selfie-based outfit fitting using Unity/ARKit/ARCore to boost purchase confidence',
          'Spotlight Week Trend: ML-driven weekly outfit recommendations based on user behavior',
        ],
        outcome:
          'Reached the semi-finals; projected impact of 10% lower bounce rate, 15% higher retention, and 12% more conversions.',
      },
      {
        name: 'Smart India Hackathon (SIH)',
        duration: 'Sep 2023',
        problem:
          'Artisans in rural and border regions of India, many affected by ongoing conflict, had no way to sell their products online, leading to a steady loss of livelihood, worsened by low connectivity and limited English proficiency.',
        solution: [
          'Low-bandwidth e-commerce platform that syncs and uploads listings automatically whenever internet access is available',
          'AI-powered text enhancement that turns simple artisan inputs into polished product descriptions',
          "Wholesale retailer dashboard to buy in bulk and track each artisan's sales, popularity, and production time",
        ],
        outcome:
          "Selected as a finalist, with AI-powered image-based descriptions and offline-first uploads as the core innovation, aimed at connecting artisans to buyers in more developed regions and restoring their livelihoods.",
      },
    ],
    takeaway:
      'K.J. Somaiya paved the way for my interest in product management: exploring software, data, and design during my undergrad showed me how to blend creativity with technical knowledge to build user-friendly products.',
  },
  {
    id: 2,
    institution: 'New York University (Courant & Stern)',
    initials: 'NYU',
    logoSrc: withBase('nyu.png'),
    degree: 'Master of Science, Information Systems',
    duration: '2026 – 2028',
    coursework: [
      {
        semester: 'Semester I',
        courses: ['Marketing', 'Fundamentals of Algorithms', 'Database Systems'],
      },
    ],
    takeaway:
      'I chose Information Systems at NYU because it blends technology with business: the coursework here is helping me sharpen both my business thinking and technical ability, which will help me become a better product manager.',
  },
]

function ClubEntry({ club }) {
  return (
    <div className="border-l-2 pl-4" style={{ borderColor: 'rgba(91,74,99,0.15)' }}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="text-base font-semibold" style={{ color: TEXT_PRIMARY }}>
          {club.name}
        </h4>
        <span className="text-xs whitespace-nowrap" style={{ color: TEXT_SECONDARY }}>
          {club.duration}
        </span>
      </div>
      <p className="text-sm font-medium" style={{ color: ACCENT_MINT }}>
        {club.role}
      </p>
      <p className="mt-1 max-w-2xl text-sm leading-relaxed" style={{ color: TEXT_SECONDARY }}>
        {club.description}
      </p>
      <ul className="mt-2 max-w-2xl list-disc space-y-1 pl-5 text-sm leading-relaxed" style={{ color: TEXT_SECONDARY }}>
        {club.details.map((detail) => (
          <li key={detail}>{detail}</li>
        ))}
      </ul>
    </div>
  )
}

function CompetitionEntry({ competition }) {
  return (
    <div className="border-l-2 pl-4" style={{ borderColor: 'rgba(91,74,99,0.15)' }}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="text-base font-semibold" style={{ color: TEXT_PRIMARY }}>
          {competition.name}
        </h4>
        <span className="text-xs whitespace-nowrap" style={{ color: TEXT_SECONDARY }}>
          {competition.duration}
        </span>
      </div>
      {competition.team && (
        <p className="text-sm font-medium" style={{ color: ACCENT_MINT }}>
          Team: {competition.team}
        </p>
      )}

      <div className="mt-2 flex flex-col gap-2">
        <div>
          <div className="text-xs font-semibold" style={{ color: TEXT_PRIMARY }}>
            Problem Statement
          </div>
          <p className="mt-0.5 max-w-2xl text-sm leading-relaxed" style={{ color: TEXT_SECONDARY }}>
            {competition.problem}
          </p>
        </div>
        <div>
          <div className="text-xs font-semibold" style={{ color: TEXT_PRIMARY }}>
            Our Solution
          </div>
          <ul
            className="mt-0.5 max-w-2xl list-disc space-y-1 pl-5 text-sm leading-relaxed"
            style={{ color: TEXT_SECONDARY }}
          >
            {competition.solution.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-xs font-semibold" style={{ color: TEXT_PRIMARY }}>
            Outcome
          </div>
          <p className="mt-0.5 max-w-2xl text-sm leading-relaxed" style={{ color: TEXT_SECONDARY }}>
            {competition.outcome}
          </p>
        </div>
      </div>
    </div>
  )
}

function ClubsSection({ label, clubs, competitions }) {
  return (
    <div>
      <div className="text-sm font-bold" style={{ color: TEXT_PRIMARY }}>
        {label}
      </div>
      <div className="mt-3 flex flex-col gap-5">
        {clubs.map((club) => (
          <ClubEntry key={club.name} club={club} />
        ))}
        {competitions?.map((competition) => (
          <CompetitionEntry key={competition.name} competition={competition} />
        ))}
      </div>
    </div>
  )
}

function CourseworkBySemester({ label, semesters }) {
  return (
    <div>
      <div className="text-sm font-bold" style={{ color: TEXT_PRIMARY }}>
        {label}
      </div>
      <div className="mt-2 flex flex-col gap-3">
        {semesters.map((group) => (
          <div key={group.semester}>
            <div className="text-xs font-semibold" style={{ color: TEXT_PRIMARY }}>
              {group.semester}
            </div>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {group.courses.map((course) => (
                <span
                  key={course}
                  className="rounded-full px-3 py-1 text-sm"
                  style={{ backgroundColor: TAG_BG, color: TEXT_PRIMARY }}
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function EducationCard({ education }) {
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
        {education.logoSrc ? (
          <img
            src={education.logoSrc}
            alt={`${education.institution} logo`}
            className="h-full w-full object-cover"
          />
        ) : (
          <span
            className="text-2xl font-semibold transition-colors duration-300 group-hover:text-white"
            style={{ color: TEXT_PRIMARY }}
          >
            {education.initials}
          </span>
        )}
      </div>

      <div className="flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl font-semibold" style={{ color: TEXT_PRIMARY }}>
            {education.institution}
          </h2>
          <span className="text-sm" style={{ color: TEXT_SECONDARY }}>
            {education.duration}
          </span>
        </div>
        <p className="mt-1 text-base font-medium" style={{ color: ACCENT_MINT }}>
          {education.degree}
        </p>

        <div className="mt-5 flex flex-col gap-4">
          <CourseworkBySemester label="Coursework" semesters={education.coursework} />
          {(education.clubs?.length > 0 || education.competitions?.length > 0) && (
            <ClubsSection
              label="Clubs & competitions"
              clubs={education.clubs ?? []}
              competitions={education.competitions}
            />
          )}
        </div>

        <p
          className="mt-6 max-w-2xl border-t pt-4 text-base leading-relaxed italic"
          style={{ borderColor: 'rgba(91,74,99,0.15)', color: TEXT_SECONDARY }}
        >
          {education.takeaway}
        </p>
      </div>
    </article>
  )
}

function Education() {
  return (
    <main className="min-h-screen px-6 pt-28 pb-16" style={{ backgroundColor: PAGE_BG }}>
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-semibold" style={{ color: TEXT_PRIMARY }}>
          Education
        </h1>
        <p className="mt-2 text-sm" style={{ color: TEXT_SECONDARY }}>
          Where the interest started, and what it grew into.
        </p>

        <div className="mt-10 flex flex-col gap-6">
          {EDUCATION.map((education) => (
            <EducationCard key={education.id} education={education} />
          ))}
        </div>
      </div>
    </main>
  )
}

export default Education
