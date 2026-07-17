import { Link } from 'react-router-dom'

export const TEXT_PRIMARY = '#5b4a63'
export const TEXT_SECONDARY = '#8a7a94'
export const ACCENT_MINT = '#6f9c81'
export const PAGE_BG = '#f3ead8'
export const CARD_BG = '#fbf6ec'

export function CaseStudyPage({ children }) {
  return (
    <main className="min-h-screen px-6 pt-28 pb-20" style={{ backgroundColor: PAGE_BG }}>
      <div className="mx-auto max-w-3xl">{children}</div>
    </main>
  )
}

export function CaseStudyHeader({ tag, title, subtitle }) {
  return (
    <div className="mb-10">
      <Link to="/case-studies" className="text-sm font-medium" style={{ color: ACCENT_MINT }}>
        ← Back to case studies
      </Link>
      <span
        className="mt-6 block w-fit rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase"
        style={{ backgroundColor: '#eee2c8', color: TEXT_PRIMARY }}
      >
        {tag}
      </span>
      <h1 className="mt-3 text-3xl font-semibold sm:text-4xl" style={{ color: TEXT_PRIMARY }}>
        {title}
      </h1>
      <p className="mt-2 text-lg" style={{ color: ACCENT_MINT }}>
        {subtitle}
      </p>
    </div>
  )
}

export function Section({ heading, children }) {
  return (
    <section className="mt-10">
      {heading && (
        <h2 className="text-xl font-bold" style={{ color: TEXT_PRIMARY }}>
          {heading}
        </h2>
      )}
      <div className="mt-3 flex flex-col gap-4">{children}</div>
    </section>
  )
}

export function P({ children }) {
  return (
    <p className="max-w-3xl text-base leading-relaxed" style={{ color: TEXT_SECONDARY }}>
      {children}
    </p>
  )
}

export function Bold({ children }) {
  return <strong style={{ color: TEXT_PRIMARY }}>{children}</strong>
}

export function BulletList({ items }) {
  return (
    <ul
      className="max-w-3xl list-disc space-y-2 pl-5 text-base leading-relaxed"
      style={{ color: TEXT_SECONDARY }}
    >
      {items.map((item, index) => (
        // eslint-disable-next-line react/no-array-index-key
        <li key={index}>{item}</li>
      ))}
    </ul>
  )
}

export function Quote({ children, attribution }) {
  return (
    <blockquote
      className="max-w-2xl border-l-4 pl-5 text-base leading-relaxed italic"
      style={{ borderColor: ACCENT_MINT, color: TEXT_PRIMARY }}
    >
      {children}
      {attribution && (
        <footer className="mt-1 text-sm not-italic" style={{ color: TEXT_SECONDARY }}>
          {attribution}
        </footer>
      )}
    </blockquote>
  )
}

export function StatTable({ headers, rows }) {
  return (
    <div className="max-w-3xl overflow-x-auto rounded-2xl" style={{ backgroundColor: CARD_BG }}>
      <table className="w-full text-left text-sm">
        <thead>
          <tr>
            {headers.map((heading) => (
              <th
                key={heading}
                className="border-b p-3 font-semibold"
                style={{ borderColor: 'rgba(91,74,99,0.15)', color: TEXT_PRIMARY }}
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, cellIndex) => (
                // eslint-disable-next-line react/no-array-index-key
                <td
                  key={cellIndex}
                  className="border-b p-3"
                  style={{ borderColor: 'rgba(91,74,99,0.1)', color: TEXT_SECONDARY }}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
