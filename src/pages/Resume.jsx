const PAGE_BG = '#f3ead8'
const CARD_BG = '#fbf6ec'
const TEXT_PRIMARY = '#5b4a63'
const TEXT_SECONDARY = '#8a7a94'
const ACCENT_MINT = '#6f9c81'

const RESUME_SRC = `${import.meta.env.BASE_URL}Sharanya_Chaudhuri_Resume.pdf`
const RESUME_FILENAME = 'Sharanya_Chaudhuri_Resume.pdf'

function DownloadIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <path d="M12 3v12" />
      <path d="M7 10l5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  )
}

function OpenIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
    </svg>
  )
}

function Resume() {
  return (
    <main className="min-h-screen px-6 pt-28 pb-16" style={{ backgroundColor: PAGE_BG }}>
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold" style={{ color: TEXT_PRIMARY }}>
              Resume
            </h1>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={RESUME_SRC}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
              style={{ backgroundColor: CARD_BG, color: TEXT_PRIMARY }}
            >
              <OpenIcon />
              Open in new tab
            </a>
            <a
              href={RESUME_SRC}
              download={RESUME_FILENAME}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              style={{ backgroundColor: ACCENT_MINT }}
            >
              <DownloadIcon />
              Download PDF
            </a>
          </div>
        </div>

        <div
          className="mt-10 overflow-hidden rounded-3xl p-3 shadow-lg sm:p-4"
          style={{ backgroundColor: CARD_BG }}
        >
          <div className="overflow-hidden rounded-2xl" style={{ backgroundColor: '#ffffff' }}>
            <iframe
              src={`${RESUME_SRC}#view=FitH`}
              title="Sharanya Chaudhuri's resume"
              className="h-[80vh] w-full"
              style={{ border: 'none' }}
            />
          </div>
        </div>

        <p className="mt-4 text-center text-xs" style={{ color: TEXT_SECONDARY }}>
          Preview not loading? Use "Open in new tab" or download the PDF directly above.
        </p>
      </div>
    </main>
  )
}

export default Resume
