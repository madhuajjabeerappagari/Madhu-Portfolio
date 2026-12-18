import { useEffect, useRef, useState } from 'react'

const EDUCATION_ENTRY = {
  degree: 'Bachelor of Technology (B.Tech)',
  branch: 'Computer Science and Engineering (Data Science)',
  college: 'Sri Venkateswara College of Engineering and Technology',
  expectedGraduation: '2027',
  status: 'Currently Pursuing',
}

function GraduationCapIcon({ className = 'w-6 h-6' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  )
}

function BuildingIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
      <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
      <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
      <path d="M10 6h4" />
      <path d="M10 10h4" />
      <path d="M10 14h4" />
      <path d="M10 18h4" />
    </svg>
  )
}

function CalendarIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
    </svg>
  )
}

export default function Education() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const node = sectionRef.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="education"
      ref={sectionRef}
      aria-label="Education"
      className="relative overflow-hidden border-t border-purple-200/80 bg-gradient-to-b from-[#faf8ff] via-[#f2ebff] to-[#faf8ff] py-20 text-slate-900 sm:py-28 dark:border-purple-500/15 dark:from-[#05030a] dark:via-[#0c0519] dark:to-[#05030a] dark:text-white"
    >
      {/* Subtle ambient purple glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-purple-400/15 blur-[130px] dark:bg-purple-700/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-fuchsia-400/10 blur-[130px] dark:bg-fuchsia-700/10"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-12">
        {/* Section Header */}
        <div
          className={`max-w-2xl transition-all duration-700 ease-out ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-300 bg-purple-100/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-purple-800 dark:border-purple-400/25 dark:bg-purple-500/10 dark:text-purple-300">
            Education
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Academic{' '}
            <span className="bg-gradient-to-r from-purple-700 via-fuchsia-600 to-purple-600 bg-clip-text text-transparent dark:from-purple-300 dark:via-fuchsia-300 dark:to-purple-500">
              Foundation
            </span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300/90">
            Building strong computer science and data science fundamentals
            through undergraduate coursework and practical engineering.
          </p>
        </div>

        {/* Timeline & Glassmorphism Card */}
        <div
          className={`relative mt-12 transition-all duration-700 delay-150 ease-out sm:pl-12 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          {/* Vertical timeline line (visible on sm+) */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute top-2 bottom-2 left-4 w-px bg-gradient-to-b from-purple-500 via-purple-300 to-transparent dark:from-purple-400 dark:via-purple-600/50"
          />

          {/* Timeline node (visible on sm+) */}
          <div
            aria-hidden="true"
            className="hidden sm:flex absolute top-8 left-0 h-8 w-8 items-center justify-center rounded-full border border-purple-400 bg-white shadow-[0_0_16px_rgba(147,51,234,0.3)] dark:border-purple-400/60 dark:bg-[#0d051a] dark:shadow-[0_0_20px_rgba(168,85,247,0.55)]"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-purple-600 dark:bg-purple-400" />
          </div>

          <div className="group relative overflow-hidden rounded-3xl border border-purple-200 bg-white/85 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-purple-400 hover:shadow-[0_12px_36px_rgba(147,51,234,0.16)] sm:p-8 dark:border-purple-500/25 dark:bg-white/[0.03] dark:hover:border-purple-400/55 dark:hover:bg-purple-500/[0.05] dark:hover:shadow-[0_0_42px_rgba(168,85,247,0.2)]">
            {/* Subtle corner hover glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-purple-400/10 blur-3xl transition-opacity duration-500 group-hover:bg-purple-400/20 dark:bg-purple-600/10 dark:group-hover:bg-purple-500/25"
            />

            <div className="relative flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              {/* Left: Icon + Degree & College */}
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-purple-300 bg-purple-100 text-purple-700 transition-transform duration-300 group-hover:scale-105 group-hover:border-purple-400 dark:border-purple-400/35 dark:bg-gradient-to-br dark:from-purple-600/30 dark:to-fuchsia-600/20 dark:text-purple-200 dark:shadow-[0_0_25px_rgba(168,85,247,0.3)] dark:group-hover:border-purple-300/60">
                  <GraduationCapIcon className="h-7 w-7" />
                </div>

                <div>
                  <h3 className="text-xl font-bold tracking-tight text-slate-900 transition-colors group-hover:text-purple-900 sm:text-2xl dark:text-white dark:group-hover:text-purple-100">
                    {EDUCATION_ENTRY.degree}
                  </h3>
                  <p className="mt-1.5 text-base font-semibold text-purple-700 sm:text-lg dark:text-purple-300">
                    {EDUCATION_ENTRY.branch}
                  </p>
                  <div className="mt-3 flex items-center gap-2 text-sm text-slate-600 sm:text-base dark:text-slate-300">
                    <BuildingIcon className="h-4 w-4 shrink-0 text-purple-600 dark:text-purple-400" />
                    <span>{EDUCATION_ENTRY.college}</span>
                  </div>
                </div>
              </div>

              {/* Right: Status & Expected Graduation Badges */}
              <div className="flex flex-wrap items-center gap-3 md:flex-col md:items-end">
                <span className="inline-flex items-center gap-2 rounded-full border border-purple-300 bg-purple-100 px-4 py-1.5 text-xs font-semibold tracking-wide text-purple-900 dark:border-purple-400/35 dark:bg-purple-500/15 dark:text-purple-100 dark:shadow-[0_0_20px_rgba(168,85,247,0.2)]">
                  <span className="h-2 w-2 rounded-full bg-purple-600 shadow-[0_0_8px_#9333ea] dark:bg-purple-400 dark:shadow-[0_0_8px_#c084fc]" />
                  {EDUCATION_ENTRY.status}
                </span>

                <span className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-4 py-1.5 text-xs font-medium text-slate-700 dark:border-purple-500/25 dark:bg-black/40 dark:text-slate-200">
                  <CalendarIcon className="h-3.5 w-3.5 text-purple-600 dark:text-purple-300" />
                  Expected Graduation: {EDUCATION_ENTRY.expectedGraduation}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
