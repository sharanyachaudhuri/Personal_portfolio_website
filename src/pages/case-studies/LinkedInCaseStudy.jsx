import {
  Bold,
  BulletList,
  CaseStudyHeader,
  CaseStudyPage,
  P,
  Quote,
  Section,
  StatTable,
} from '../../components/CaseStudyLayout'

function LinkedInCaseStudy() {
  return (
    <CaseStudyPage>
      <CaseStudyHeader
        tag="Micro-Detailing"
        title="How a Tiny Missing Button Breaks the Flow"
        subtitle="A Micro-Detail That Impacts Product Experience"
      />

      <Section heading="What is Micro-Detailing in Product Design?">
        <P>
          Micro-detailing is the practice of focusing on subtle but meaningful UI/UX components,
          such as button placements, labels, interaction feedback, loading indicators, etc. Even
          though these details might not seem like much on their own,{' '}
          <Bold>
            taken as a whole, they influence how user-friendly, effective, and reliable a product
            feels.
          </Bold>{' '}
          Because these touchpoints have a direct impact on conversion, retention, and user
          satisfaction, micro-detailing in product management refers to paying attention to the
          little things, not just for the sake of polish.
        </P>
        <P>
          The ability to remove resumes straight from the application interface is one such small
          detail that is surprisingly absent from LinkedIn's Easy Apply process, as this case study
          demonstrates.
        </P>
      </Section>

      <Section heading="The LinkedIn Easy Apply Experience: A Quick Overview">
        <P>
          If you've ever used LinkedIn's <Bold>Easy Apply</Bold> feature (a tool that lets you
          apply to jobs directly on the platform without lengthy forms or external links), you've
          likely gone through the cycle of resume iteration. Users often upload multiple tailored
          resumes, such as one for product management, another for software roles, etc. The good
          part? Easy Apply lets you upload multiple resumes and choose the right one each time. The
          frustrating part? <Bold>You can't delete a resume directly from the Easy Apply screen.</Bold>
        </P>
        <P>If you accidentally upload an outdated or misnamed file, your only option is to:</P>
        <BulletList
          items={[
            'Exit the application',
            'Go to Settings → Data Privacy → Job Application Settings',
            'Find your resume list',
            'Then delete it manually',
          ]}
        />
        <P>
          This hidden process <Bold>adds unnecessary friction</Bold> in a moment when clarity and
          momentum matter most, especially for mobile users trying to apply quickly.
        </P>
      </Section>

      <Section heading="Why This Friction Matters: User Pain Points">
        <P>
          Job seekers, particularly interns or students, are frequently under pressure juggling
          deadlines, role requirements, and the emotional toll of repeated applications. In that
          state, even <Bold>minor friction can feel overwhelming.</Bold>
        </P>
        <P>
          Picture this: a student is applying to several internships in a row. They've crafted
          tailored resumes for product, engineering, and design roles. But when they open LinkedIn
          Easy Apply, the dropdown is cluttered with similar-looking files: resume_final1.pdf,
          resume_PM_edit2.pdf, resume_final_final_really.pdf. One of them is outdated, but there's{' '}
          <Bold>no way to delete it from the modal.</Bold> What now?
        </P>
        <P>And this confusion isn't hypothetical. On Reddit, one user posted:</P>
        <Quote>
          "My list of resumes are old… like from 2021. There's no option to delete them in that
          screen. How do I delete them?"
        </Quote>
        <P>
          On Quora, others have expressed similar confusion, asking how to remove job applications
          or resumes, unsure where to go or what's even possible. When users turn to search engines
          to delete a file, that's a sign the flow isn't intuitive. This missing delete button results
          in:
        </P>
        <BulletList
          items={[
            <>
              <Bold>Visual clutter</Bold>: irrelevant resumes stay in the list, increasing mental
              load
            </>,
            <>
              <Bold>Higher error risk</Bold>: users often submit the wrong file, unknowingly
            </>,
            <>
              <Bold>Context-switching</Bold>: navigating to settings mid-application breaks
              momentum
            </>,
            <>
              <Bold>Time wasted</Bold>: a small task turns into a frustrating detour
            </>,
          ]}
        />
      </Section>

      <Section heading="The Fix: Micro-Detailing in Action">
        <P>
          This is exactly where <Bold>micro-detailing proves its value.</Bold> Adding a simple
          delete button next to each resume in the Easy Apply modal isn't just a UI tweak. It's a
          product experience improvement.
        </P>
        <Quote attribution="James Clear">
          Increasingly, the most valuable use of my time is not to create, but to remove the
          un-useful.
        </Quote>
        <P>
          A delete button is a <Bold>removal of friction.</Bold> It respects user time. What it
          solves:
        </P>
        <BulletList
          items={[
            'Enables one-click removal of outdated files',
            'Offers a simple confirmation dialog ("Are you sure you want to delete this?")',
            'Reduces visual clutter during a critical user flow',
            "Keeps the user focused on selecting the right resume, not managing their library",
          ]}
        />
        <P>
          This wouldn't eliminate the resume management option in Settings; that can still exist
          for power users. It's a small change. But micro-detailing teaches us that making minor
          adjustments at the right time multiplies experience, efficiency, and trust in addition to
          making improvements.
        </P>
      </Section>

      <Section heading="Why This Matters: Stats Speak">
        <P>
          When users encounter unnecessary friction, especially during critical actions like
          applying for jobs, it impacts more than just convenience. It affects{' '}
          <Bold>confidence</Bold>, <Bold>completion rates</Bold>, and{' '}
          <Bold>overall satisfaction</Bold> with the product.
        </P>
        <StatTable
          headers={['Metric', 'Impact']}
          rows={[
            ['User satisfaction', '↑ 22% with contextual controls (Hackernoon, citing Nielsen Norman Group)'],
            ['Completion rates', '↑ 60% with inline actions (UX benchmark reports)'],
            ['User confidence', '↑ 30% when friction is removed early (AWS usability findings)'],
            ["Drop-off rate", '↓ significantly when users aren\'t forced to exit the flow'],
          ]}
        />
        <P>Hypothetical A/B testing: impact of adding a delete button</P>
        <StatTable
          headers={['Feature Variant', 'Task Success Rate', 'Time to Complete', 'Drop-off Rate', 'Satisfaction (/5)']}
          rows={[
            ['Without delete button', '60%', '45 secs', '22%', '3.8'],
            ['With inline delete', '85%', '25 secs', '8%', '4.4'],
          ]}
        />
      </Section>

      <Section heading="But Why Didn't LinkedIn Do This Already?">
        <P>
          From a product perspective, the absence of a delete option in the Easy Apply modal may be
          an intentional trade-off rather than an oversight. A few plausible reasons:
        </P>
        <BulletList
          items={[
            <>
              <Bold>Centralized resume management</Bold>: LinkedIn currently limits users to
              storing up to four resumes, all managed under Settings → Data Privacy → Job
              Application Settings, reducing interface complexity and avoiding duplicated controls
              across flows.
            </>,
            <>
              <Bold>Maintaining data integrity</Bold>: uploaded resumes may be tied to previous
              applications or recruiter views; allowing deletion directly from the application
              interface could risk breaking data links or creating inconsistencies in application
              history.
            </>,
            <>
              <Bold>Scoped UI design</Bold>: the Easy Apply modal is optimized for a fast, focused
              experience. Adding file management options could clutter the interface and shift
              attention away from the core task: submitting an application.
            </>,
          ]}
        />
      </Section>

      <Section heading="Is This Feasible Technically?">
        <P>
          From a backend and data architecture standpoint, adding a delete option directly within
          the Easy Apply interface is not only possible. It's relatively straightforward. The key
          is understanding that <Bold>resume files are managed as entries in a centralized
          database</Bold>, not as UI-dependent elements. Both Settings and Easy Apply interact with
          the same database table, so deleting a resume from either simply updates the same data
          source; the frontend is just a different access point.
        </P>
        <P>What this means:</P>
        <BulletList
          items={[
            "Adding a delete button in Easy Apply doesn't introduce duplication or inconsistency",
            "Both Settings and Easy Apply interfaces reflect changes instantly, since they read from the same resume table",
            'Access control and business logic (like preventing deletion of resumes tied to submitted applications) can be uniformly enforced in the backend, regardless of where the delete action originates',
          ]}
        />
        <P>For safety, the backend can implement logic such as:</P>
        <BulletList
          items={[
            <>
              <Bold>Soft deletion</Bold>: instead of permanently erasing the file, mark it as
              "inactive" and hide it from the interface
            </>,
            <>
              <Bold>Integrity checks</Bold>: prevent deletion if the resume was already used in an
              application, preserving historical consistency for recruiters and the user's own
              application records
            </>,
          ]}
        />
      </Section>

      <Section heading="Conclusion: Details Make the Difference">
        <P>
          What may appear to be a small omission (a missing delete button) is actually a powerful
          reminder of how thoughtful design shapes the user journey. In moments like job
          applications, where speed, clarity, and confidence matter, even the smallest interactions
          leave a lasting impression. Micro-detailing isn't just about aesthetics. It's about
          reducing friction, supporting real user needs, and{' '}
          <Bold>creating flows that feel intuitive and respectful of user time.</Bold> Great products
          aren't always defined by bold features. They're often shaped by quiet, precise
          improvements that remove barriers and make users feel seen. Sometimes, all it takes is{' '}
          <Bold>a simple delete button in the right place</Bold> to make that difference.
        </P>
      </Section>
    </CaseStudyPage>
  )
}

export default LinkedInCaseStudy
