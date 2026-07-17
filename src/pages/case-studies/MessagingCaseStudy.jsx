import { Bold, CaseStudyHeader, CaseStudyPage, P, Section } from '../../components/CaseStudyLayout'

function MessagingCaseStudy() {
  return (
    <CaseStudyPage>
      <CaseStudyHeader
        tag="Product Strategy"
        title="Same Feature, Different Feel"
        subtitle="What Messaging Design Says About an App"
      />

      <Section heading="Introduction">
        <P>
          Almost every app we use today, whether it's for socializing, dating, or gaming, comes
          with a messaging feature. It's one of the simplest, most common tools in any app, usually
          hiding behind the fancier features. But we rarely notice how deeply this everyday feature
          shapes our experience.{' '}
          <Bold>
            Messaging isn't just about sending texts. It shapes how we connect, how long we stay,
            and how we feel about the app itself.
          </Bold>
        </P>
        <P>
          Every design choice, from the feel of the interface to how it handles media, plays a
          quiet but powerful role in user retention, emotional engagement, and how well the feature
          fits with the product's overall vision. This case study explores how a common, frequently
          ignored feature like messaging gets tailored to match each platform's audience, brand, and
          business goals in its own unique way.
        </P>
      </Section>

      <Section heading="WhatsApp's Product Vision: to enable people to communicate anywhere in the world without barriers">
        <P>
          Let's be honest, <Bold>WhatsApp isn't just an app anymore, it's a habit.</Bold> We use it
          to send "good morning" texts, send memes, drop voice notes, forward documents, and hop on
          calls with zero friction. It's simple, fast, and familiar, and that's exactly why we keep
          coming back to it. The average user opens WhatsApp 23 to 25 times a week, and checks it 3
          to 5 times a day.
        </P>
        <P>
          WhatsApp isn't just about catching up with friends anymore either. Since 2018, it's
          quietly become a major player for businesses too. By 2023, over 764 million business
          accounts were active monthly. Businesses using chatbots through platforms like Gupshup saw
          a 270% ROI, while Gallabox reports 70–77% growth in leads and engagement.{' '}
          <Bold>Open rates? Around 80%, way higher than email.</Bold> It all comes back to how
          WhatsApp's messaging design keeps things easy, human, and direct.
        </P>
        <P>
          And then there's the read receipts: those little blue ticks that quietly changed how we
          text. When they first rolled out, it created an unexpected tension: "they've seen it… so
          why haven't they replied?" So when WhatsApp introduced the option to turn off read
          receipts, it was a quiet relief, a reflection of WhatsApp's understanding of real human
          behavior, rooted in simplicity, trust, and communication that fits naturally into how
          people live and talk.
        </P>
      </Section>

      <Section heading="Instagram's Product Vision: to capture & share the world's moments">
        <P>
          Instagram wasn't originally built for messaging. It started as a photo-sharing platform.
          But over time, DMs have become the social afterparty. You see a reel, you share it. You
          post a story, someone replies. The messaging here feels spontaneous, easy, and visual:
          think GIFs, memes, disappearing photos, quick reactions, and voice notes. It's not about
          deep conversations, but about keeping the energy going.
        </P>
        <P>
          From a product perspective, Instagram's chat feature isn't trying to replace traditional
          texting or video calls. Instead, it's built to extend the emotional flow of visual
          engagement, from stories to shares, from scrolling to DMs. The Blend Reels update takes
          this further by letting users view each other's recommended reels, turning solo scrolling
          into something you can bond over.
        </P>
        <P>
          Instagram DMs also let users message brands directly (for queries, product help, or
          collaborations) without needing an email address or a customer service number, creating a
          more relaxed, informal B2C communication flow. Compared to WhatsApp, which is
          intent-based and designed for direct, transactional communication (over 175 million users
          message businesses daily, with open rates as high as 98%), Instagram is driven by brand
          discovery and content-led engagement instead.
        </P>
        <P>
          In Instagram's case, <Bold>messaging doesn't aim for depth. It aims for continuity.</Bold>{' '}
          It keeps the user in a loop of interaction without pulling them away from their feed.
        </P>
      </Section>

      <Section heading="Hinge's Product Vision: designed to be deleted">
        <P>
          Unlike most platforms that aim to maximize time spent in-app, Hinge wants the exact
          opposite: to help you find a meaningful connection so strong you eventually no longer need
          the app. That vision shapes every product decision, especially how conversations are
          structured.
        </P>
        <P>
          Hinge's chat is intentionally simple. You cannot send photos or make calls. It's limited
          to text and voice notes.{' '}
          <Bold>These are not technical gaps: they are intentional design decisions</Bold> meant to
          prevent conversations from dragging and to prompt users to meet in person.
        </P>
        <P>
          It's not just about simplicity, either. If a user leaves more than eight conversations
          unanswered, Hinge temporarily pauses their ability to like new profiles, prompting them to
          engage meaningfully before moving on, and helping cut down on ghosting and swiping without
          intention.
        </P>
        <P>
          Hinge isn't chasing hours logged or infinite scrolling. It's focused on outcomes: genuine
          dates, meaningful relationships, and, ideally, deleting the app. It proves that a messaging
          experience doesn't need to be feature-packed to be effective. When crafted with clarity,
          even a basic tool can shape user behavior and support a larger purpose.
        </P>
      </Section>

      <Section heading="Discord's Product Vision: the best place to hang out online and play games with friends">
        <P>
          If Hinge is about getting you off the app,{' '}
          <Bold>Discord is about making you never want to leave.</Bold> What started as a voice chat
          tool for gamers has evolved into a platform where communities thrive, collaboration flows,
          and users feel like they <em>belong</em>.
        </P>
        <P>
          During the pandemic, that vision clicked into place at a massive scale. The app saw over
          800,000 daily downloads in 2020, and its monthly active users more than doubled: from 56
          million to 120 million in just a few months, eventually surpassing 140 million by the end
          of 2020 and 200 million by 2024, with a 30% year-over-year growth rate. Daily active users
          nearly doubled from 14 million in 2019 to 29 million by 2024, and many Discord servers
          report weekly retention rates above 40–60%, even for large-scale communities.
        </P>
        <P>
          Discord isn't built for quick check-ins or scrolling for the sake of it. It's designed like
          a digital "third place," a space where you can just hang out: enter a server full of
          channels, open voice lounges, music bots, games, and inside jokes. With integrations like
          Spotify, YouTube, and Midjourney, Discord makes sure you rarely need to leave the app.{' '}
          <Bold>This system doesn't just support communication. It is the product.</Bold>
        </P>
      </Section>

      <Section heading="Conclusion">
        <P>
          Understanding how even the smallest feature adds value is what made this case study
          meaningful for me. A friend recently asked me to help design the messaging page for an app
          he was working on, one that connects people with shared interests and helps them meet up
          for events. His brief was simple: "just make the chat feel like Discord."
        </P>
        <P>
          At first, that sounded like a good idea. But the more I thought about what the app was
          actually trying to do (get people to meet in person), the more I realized a Discord-style
          chat might work against that. Discord is designed to keep you inside the platform; this
          app needed something light, clear, and focused on helping users take the next step.
        </P>
        <P>
          That shift in perspective tied everything together for me. Messaging is something we see in
          almost every app, so familiar that we barely think about it. But once you zoom out, you
          see how much it shapes the way we use a product: it can push you towards meeting up, like
          Hinge, make you keep coming back, like WhatsApp, spark quick reactions like Instagram, or
          completely pull you in, like Discord.{' '}
          <Bold>Messaging isn't just another feature sitting in the background. It is the experience.</Bold>{' '}
          Designing it well means being really clear about what your product is trying to do in the
          first place.
        </P>
      </Section>
    </CaseStudyPage>
  )
}

export default MessagingCaseStudy
