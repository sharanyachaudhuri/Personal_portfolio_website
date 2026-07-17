import { useState } from 'react'

const PAGE_BG = '#f3ead8'
const CARD_BG = '#fbf6ec'
const TEXT_PRIMARY = '#5b4a63'
const TEXT_SECONDARY = '#8a7a94'
const ACCENT_MINT = '#6f9c81'
const LOGO_BG = '#d8c7a1'
const LOGO_ACCENT = '#8a6d9c'

const EMAIL = 'sharanyachaudhuri@gmail.com'

const CONTACTS = [
  {
    id: 'email',
    label: 'Email',
    value: EMAIL,
    description: 'Best for anything detailed: a role, a project, a question.',
    href: `mailto:${EMAIL}`,
    external: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    ),
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: '@sharanya-chaudhuri',
    description: 'Where I post about product, internships, and what I’m building.',
    href: 'https://www.linkedin.com/in/sharanya-chaudhuri-322079253/',
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
        <path d="M6.94 8.5H4.06V19.5H6.94V8.5ZM5.5 4C4.53 4 4 4.63 4 5.5C4 6.35 4.53 7 5.48 7H5.5C6.48 7 7 6.35 7 5.5C6.98 4.63 6.48 4 5.5 4ZM14.36 8.28C12.85 8.28 12.09 9.12 11.72 9.7V8.5H8.84C8.88 9.3 8.84 19.5 8.84 19.5H11.72V13.5C11.72 13.17 11.74 12.85 11.84 12.61C12.1 11.96 12.7 11.28 13.7 11.28C15.01 11.28 15.55 12.28 15.55 13.75V19.5H18.43V13.42C18.43 10.02 16.6 8.28 14.36 8.28Z" />
      </svg>
    ),
  },
  {
    id: 'instagram',
    label: 'Instagram',
    value: '@sharanyaaachaudhuri',
    description: "More personal: if you're looking for a good curly hair routine, you can check out my page.",
    href: 'https://www.instagram.com/sharanyaaachaudhuri/',
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
]

function CopyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
      <rect x="9" y="9" width="12" height="12" rx="2" />
      <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
    </svg>
  )
}

function ContactCard({ contact }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async (event) => {
    event.preventDefault()
    event.stopPropagation()
    try {
      await navigator.clipboard.writeText(contact.value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // Clipboard permission denied; the visible email link still works.
    }
  }

  return (
    <a
      href={contact.href}
      target={contact.external ? '_blank' : undefined}
      rel={contact.external ? 'noopener noreferrer' : undefined}
      className="group flex flex-col gap-4 rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      style={{ backgroundColor: CARD_BG }}
    >
      <div
        className="flex h-14 w-14 items-center justify-center rounded-2xl transition-colors duration-300 group-hover:text-white"
        style={{
          backgroundColor: LOGO_BG,
          boxShadow: `0 4px 14px ${LOGO_ACCENT}4d`,
          color: TEXT_PRIMARY,
        }}
      >
        {contact.icon}
      </div>

      <div>
        <div className="text-xs font-semibold tracking-wide uppercase" style={{ color: TEXT_SECONDARY }}>
          {contact.label}
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-2">
          <span className="text-base font-semibold break-all" style={{ color: TEXT_PRIMARY }}>
            {contact.value}
          </span>
          {contact.id === 'email' && (
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium transition-colors"
              style={{
                backgroundColor: copied ? ACCENT_MINT : 'rgba(91,74,99,0.08)',
                color: copied ? '#ffffff' : TEXT_SECONDARY,
              }}
            >
              <CopyIcon />
              {copied ? 'Copied' : 'Copy'}
            </button>
          )}
        </div>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: TEXT_SECONDARY }}>
          {contact.description}
        </p>
      </div>

      <span
        className="mt-1 flex items-center gap-1 text-sm font-semibold transition-transform duration-300 group-hover:translate-x-1"
        style={{ color: ACCENT_MINT }}
      >
        {contact.id === 'email' ? 'Send an email' : 'Visit profile'} →
      </span>
    </a>
  )
}

function Contact() {
  return (
    <main className="min-h-screen px-6 pt-28 pb-16" style={{ backgroundColor: PAGE_BG }}>
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-semibold" style={{ color: TEXT_PRIMARY }}>
          Contact
        </h1>
        <p className="mt-2 text-sm" style={{ color: TEXT_SECONDARY }}>
          The fastest way to reach me: pick whichever feels natural.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {CONTACTS.map((contact) => (
            <ContactCard key={contact.id} contact={contact} />
          ))}
        </div>
      </div>
    </main>
  )
}

export default Contact
