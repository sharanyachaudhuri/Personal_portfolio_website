const PAGE_BG = '#f3ead8'
const TEXT_PRIMARY = '#5b4a63'
const TEXT_SECONDARY = '#8a7a94'
const ACCENT_MINT = '#6f9c81'
const TAG_BG = '#eee2c8'

const ABOUT_PHOTO_SRC = `${import.meta.env.BASE_URL}Mypic.jpeg`

function AboutMe() {
  return (
    <main className="min-h-screen px-6 pt-28 pb-16" style={{ backgroundColor: PAGE_BG }}>
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start">
          <img
            src={ABOUT_PHOTO_SRC}
            alt="Sharanya with her laptop"
            className="h-56 w-56 shrink-0 rounded-3xl object-cover shadow-lg sm:h-64 sm:w-64"
          />

          <div>
            <h1 className="text-3xl font-semibold" style={{ color: TEXT_PRIMARY }}>
              About Me
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed" style={{ color: TEXT_PRIMARY }}>
              Hi! My name is Sharanya, and I'm passionate about the intersection of
              engineering, design, and business. You can often find me vibe coding, trying
              out new digital products every day, whether in cloud, fintech, or
              entertainment. If I'm not doing that, I'm probably watching a Pixar animated
              film and writing a movie review on it.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
              <span
                className="rounded-full px-3 py-1 font-medium"
                style={{ backgroundColor: TAG_BG, color: TEXT_PRIMARY }}
              >
                M.S., Information Systems
              </span>
              <span style={{ color: TEXT_SECONDARY }}>·</span>
              <span style={{ color: ACCENT_MINT }} className="font-medium">
                New York University, Courant & Stern
              </span>
              <span style={{ color: TEXT_SECONDARY }}>·</span>
              <span style={{ color: TEXT_SECONDARY }}>Class of 2028</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default AboutMe
