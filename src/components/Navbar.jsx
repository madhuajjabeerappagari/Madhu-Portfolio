import { useEffect, useState } from 'react'
import { useTheme } from '../hooks/useTheme.js'
import ResumeButton from './ResumeButton.jsx'

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'GitHub', href: '#github' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Terminal', href: '#terminal' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

function MenuIcon({ className = 'w-6 h-6' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  )
}

function CloseIcon({ className = 'w-6 h-6' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}

function SunIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  )
}

function MoonIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  )
}

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 16)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setMobileOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  function handleNavClick(event, href) {
    event.preventDefault()
    setMobileOpen(false)

    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-all duration-300 ${
        scrolled
          ? 'border-purple-200 bg-white/90 shadow-[0_8px_30px_rgba(109,40,217,0.1)] dark:border-purple-400/25 dark:bg-[#05030a]/85 dark:shadow-[0_8px_32px_rgba(88,28,135,0.22)]'
          : 'border-purple-200/70 bg-white/80 dark:border-purple-500/15 dark:bg-[#05030a]/70'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5 sm:px-10 lg:px-12"
      >
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(event) => handleNavClick(event, '#home')}
          className="group inline-flex shrink-0 items-center gap-2 rounded-lg text-xl font-bold tracking-tight text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 dark:text-white"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-purple-600 to-fuchsia-500 shadow-[0_0_10px_rgba(147,51,234,0.65)] transition-transform duration-300 group-hover:scale-125 dark:from-purple-400 dark:to-fuchsia-400 dark:shadow-[0_0_12px_rgba(192,132,252,0.85)]" />
          <span className="bg-gradient-to-r from-slate-900 via-purple-900 to-purple-600 bg-clip-text text-transparent dark:from-white dark:via-purple-100 dark:to-purple-300">
            Madhu
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(event) => handleNavClick(event, item.href)}
                className="rounded-xl px-2.5 py-2 text-xs font-medium text-slate-600 transition-all duration-200 hover:bg-purple-100/80 hover:text-purple-900 dark:text-slate-300 dark:hover:bg-purple-500/15 dark:hover:text-white dark:hover:shadow-[0_0_18px_rgba(168,85,247,0.2)] xl:px-3 xl:text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Controls: Resume, Theme Toggle, Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <div className="hidden sm:block">
            <ResumeButton variant="navbar" />
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            title={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-purple-200 bg-purple-50 p-2 text-purple-800 transition-all duration-200 hover:border-purple-400 hover:bg-purple-100 dark:border-purple-400/30 dark:bg-purple-500/10 dark:text-purple-100 dark:hover:border-purple-400/60 dark:hover:bg-purple-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
          >
            {theme === 'dark' ? (
              <SunIcon className="h-4 w-4 text-amber-300" />
            ) : (
              <MoonIcon className="h-4 w-4 text-purple-700" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-purple-200 bg-purple-50 p-2 text-purple-900 transition-colors hover:border-purple-400 hover:bg-purple-100 dark:border-purple-400/30 dark:bg-purple-500/10 dark:text-purple-100 dark:hover:border-purple-400/60 dark:hover:bg-purple-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 lg:hidden"
          >
            {mobileOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile / Tablet Dropdown Menu */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-purple-200 bg-white/95 px-6 py-4 backdrop-blur-xl sm:px-10 dark:border-purple-500/20 dark:bg-[#080412]/95 lg:hidden"
        >
          <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(event) => handleNavClick(event, item.href)}
                  className="block rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-purple-100 hover:text-purple-950 dark:text-slate-200 dark:hover:bg-purple-500/15 dark:hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 pt-3 border-t border-purple-200/70 dark:border-purple-500/15 sm:hidden">
            <ResumeButton
              variant="mobile"
              onActionComplete={() => setMobileOpen(false)}
            />
          </div>
        </div>
      )}
    </header>
  )
}
