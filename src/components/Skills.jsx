import { useEffect, useRef, useState } from 'react'

function TerminalIcon({ className = 'w-5 h-5' }) {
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
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" x2="20" y1="19" y2="19" />
    </svg>
  )
}

function LayersIcon({ className = 'w-5 h-5' }) {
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
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  )
}

function GlobeCodeIcon({ className = 'w-5 h-5' }) {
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
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  )
}

function BrainIcon({ className = 'w-5 h-5' }) {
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
      <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
      <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
      <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
      <path d="M12 18v-5" />
    </svg>
  )
}

function CheckBadgeIcon({ className = 'w-4 h-4' }) {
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
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

const SKILL_CATEGORIES = [
  {
    title: 'Programming Languages',
    subtitle: 'Foundational languages for problem solving and software engineering',
    Icon: TerminalIcon,
    skills: ['Python', 'Java'],
  },
  {
    title: 'Core Computer Science',
    subtitle: 'Strong engineering principles for efficient, modular software',
    Icon: LayersIcon,
    skills: ['Data Structures', 'Algorithms', 'OOP'],
  },
  {
    title: 'Web Development',
    subtitle: 'Modern frontend technologies for responsive user experiences',
    Icon: GlobeCodeIcon,
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    title: 'AI & Data Science',
    subtitle: 'Intelligent modeling and analytical problem solving',
    Icon: BrainIcon,
    skills: ['Machine Learning', 'Data Science'],
  },
]

export default function Skills() {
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
      id="skills"
      ref={sectionRef}
      aria-label="Technical Skills"
      className="relative overflow-hidden border-t border-purple-200/80 bg-gradient-to-b from-[#faf8ff] via-[#f2ebff] to-[#faf8ff] py-20 text-slate-900 sm:py-28 dark:border-purple-500/15 dark:from-[#05030a] dark:via-[#0d051a] dark:to-[#05030a] dark:text-white"
    >
      {/* Ambient purple glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-purple-400/15 blur-[130px] dark:bg-purple-700/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-fuchsia-400/10 blur-[130px] dark:bg-fuchsia-700/12"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-12">
        {/* Section Header */}
        <div
          className={`max-w-2xl transition-all duration-700 ease-out ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-300 bg-purple-100/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-purple-800 dark:border-purple-400/25 dark:bg-purple-500/10 dark:text-purple-300">
            Skills &amp; Tech Stack
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Technical{' '}
            <span className="bg-gradient-to-r from-purple-700 via-fuchsia-600 to-purple-600 bg-clip-text text-transparent dark:from-purple-300 dark:via-fuchsia-300 dark:to-purple-500">
              Capabilities
            </span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300/90">
            Core technologies and computer science foundations I apply across
            software development, web engineering, and AI-driven projects.
          </p>
        </div>

        {/* Responsive 2x2 Skill Category Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {SKILL_CATEGORIES.map(({ title, subtitle, Icon, skills }, index) => (
            <div
              key={title}
              style={{ transitionDelay: `${index * 90}ms` }}
              className={`group relative overflow-hidden rounded-2xl border border-purple-200 bg-white/85 p-6 shadow-sm backdrop-blur-md transition-all duration-500 ease-out hover:-translate-y-1 hover:border-purple-400 hover:bg-purple-50/50 hover:shadow-[0_10px_32px_rgba(147,51,234,0.14)] sm:p-7 dark:border-purple-500/20 dark:bg-white/[0.03] dark:hover:border-purple-400/55 dark:hover:bg-purple-500/[0.06] dark:hover:shadow-[0_0_36px_rgba(168,85,247,0.2)] ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-6 opacity-0'
              }`}
            >
              {/* Subtle top-right hover shimmer */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-purple-400/10 blur-2xl transition-opacity duration-500 group-hover:bg-purple-400/20 dark:bg-purple-600/10 dark:group-hover:bg-purple-500/25"
              />

              <div className="relative flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-300 bg-purple-100 text-purple-700 transition-transform duration-300 group-hover:scale-105 group-hover:border-purple-400 dark:border-purple-400/30 dark:bg-gradient-to-br dark:from-purple-600/30 dark:to-fuchsia-600/20 dark:text-purple-200 dark:shadow-[0_0_20px_rgba(168,85,247,0.22)] dark:group-hover:border-purple-300/60">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 transition-colors group-hover:text-purple-800 dark:text-white dark:group-hover:text-purple-100">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {subtitle}
                  </p>
                </div>
              </div>

              <ul className="relative mt-6 flex flex-wrap gap-2.5">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="inline-flex items-center gap-2 rounded-xl border border-purple-200 bg-purple-50/80 px-3.5 py-2 text-sm font-medium text-purple-900 transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-400 hover:bg-purple-100 dark:border-purple-400/25 dark:bg-black/40 dark:text-purple-100 dark:hover:border-purple-300/60 dark:hover:bg-purple-500/20 dark:hover:text-white dark:hover:shadow-[0_0_18px_rgba(168,85,247,0.3)]"
                  >
                    <CheckBadgeIcon className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
