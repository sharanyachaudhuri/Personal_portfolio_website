import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const NAV_LINKS = [
  { label: 'About me', to: '/about' },
  { label: 'Education', to: '/education' },
  { label: 'Professional experience', to: '/internship-experience' },
  { label: 'Case studies', to: '/case-studies' },
  { label: 'Projects', to: '/projects' },
  { label: 'Resume', to: '/resume' },
  { label: 'Contact', to: '/contact' },
] 

const NAVBAR_BG = '#f3ead8'
const NAVBAR_TEXT = '#5b4a63'
const NAVBAR_ACCENT = '#8a6d9c'
// import.meta.env.BASE_URL mirrors Vite's `base` config so this resolves
// correctly whether served from the domain root (dev) or a subpath (GitHub Pages).
const PROFILE_IMAGE_SRC = `${import.meta.env.BASE_URL}pfp.jpeg`

function Navbar() {
  const [isProfileExpanded, setIsProfileExpanded] = useState(false)

  return (
    <>
      <header
        className="fixed top-4 left-1/2 z-50 flex w-[95%] max-w-6xl -translate-x-1/2 flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-full px-6 py-3 shadow-lg"
        style={{ backgroundColor: NAVBAR_BG }}
      >
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setIsProfileExpanded(true)}
            aria-label="Expand profile picture"
            className="flex h-9 w-9 overflow-hidden rounded-full border-2 border-white p-0 shadow-sm cursor-pointer"
          >
            <img src={PROFILE_IMAGE_SRC} alt="Sharanya" className="h-full w-full object-cover" />
          </button>
          <Link
            to="/"
            className="whitespace-nowrap text-sm font-medium"
            style={{ color: NAVBAR_TEXT }}
          >
            Hello it's Sharanya 👋
          </Link>
        </div>

        <nav className="flex flex-wrap items-center gap-x-5 gap-y-1">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className="text-sm font-medium transition-colors"
              style={({ isActive }) => ({ color: isActive ? NAVBAR_ACCENT : NAVBAR_TEXT })}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </header>

      {isProfileExpanded && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-6"
          onClick={() => setIsProfileExpanded(false)}
        >
          <div className="h-56 w-56 overflow-hidden rounded-full shadow-2xl">
            <img src={PROFILE_IMAGE_SRC} alt="Sharanya" className="h-full w-full object-cover" />
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar
