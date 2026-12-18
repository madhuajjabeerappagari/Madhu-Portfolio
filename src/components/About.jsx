import { useEffect, useRef, useState } from 'react'

const CORE_SKILLS = ['Python', 'Java', 'Data Structures']

const INTERESTS = [
  {
    title: 'Software Development',
    description: 'Building clean, maintainable, and scalable applications.',
  },
  {
    title: 'Artificial Intelligence',
    description: 'Designing intelligent systems that automate complex tasks.',
  },
  {
    title: 'Machine Learning',
    description: 'Training predictive models from real-world patterns.',
  },
  {
    title: 'Data Science',
    description: 'Turning raw datasets into clear, actionable insights.',
  },
]

function GraduationCapIcon({ className = 'w-5 h-5' }) {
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

function CodeIcon({ className = 'w-5 h-5' }) {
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
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  )
}

function SparklesIcon({ className = 'w-5 h-5' }) {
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
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
    </svg>
  )
}

export default function About() {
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
      id="about"
      ref={sectionRef}
      aria-label="About Me"
      className="relative overflow-hidden border-t border-purple-200/80 bg-gradient-to-b from-[#f6f2ff] via-[#faf8ff] to-[#f8f6ff] py-20 text-slate-900 sm:py-28 dark:border-purple-500/15 dark:from-[#0b0518] dark:via-[#070310] dark:to-[#05030a] dark:text-white"
    >
      {/* Subtle ambient purple glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-80 w-80 rounded-full bg-purple-400/15 blur-[130px] dark:bg-purple-700/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-80 w-80 rounded-full bg-fuchsia-400/10 blur-[130px] dark:bg-fuchsia-700/10"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-12">
        {/* Section Heading */}
        <div
          className={`max-w-2xl transition-all duration-700 ease-out ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-300 bg-purple-100/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-purple-800 dark:border-purple-400/25 dark:bg-purple-500/10 dark:text-purple-300">
            About Me
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Bridging Core Engineering with{' '}
            <span className="bg-gradient-to-r from-purple-700 via-fuchsia-600 to-purple-600 bg-clip-text text-transparent dark:from-purple-300 dark:via-fuchsia-300 dark:to-purple-500">
              Intelligent Systems
            </span>
          </h2>
        </div>

        {/* Clean Two-Column Layout */}
        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Narrative Bio & Areas of Interest */}
          <div
            className={`space-y-8 transition-all duration-700 delay-150 ease-out lg:col-span-7 ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-6 opacity-0'
            }`}
          >
            <div className="space-y-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              <p>
                I&apos;m{' '}
                <span className="font-semibold text-slate-900 dark:text-white">
                  Ajjabeerappagari Madhu
                </span>
                , a{' '}
                <span className="font-medium text-purple-700 dark:text-purple-200">
                  B.Tech CSE (Data Science)
                </span>{' '}
                student graduating in{' '}
                <span className="font-medium text-purple-700 dark:text-purple-200">
                  2027
                </span>
                . I enjoy building software that combines solid engineering
                fundamentals with data-driven intelligence.
              </p>
              <p>
                With hands-on experience in{' '}
                <span className="font-medium text-slate-900 dark:text-slate-100">
                  Python
                </span>
                ,{' '}
                <span className="font-medium text-slate-900 dark:text-slate-100">
                  Java
                </span>
                , and{' '}
                <span className="font-medium text-slate-900 dark:text-slate-100">
                  Data Structures
                </span>
                , I actively explore{' '}
                <span className="font-medium text-purple-700 dark:text-purple-200">
                  Software Development
                </span>
                ,{' '}
                <span className="font-medium text-purple-700 dark:text-purple-200">
                  AI
                </span>
                ,{' '}
                <span className="font-medium text-purple-700 dark:text-purple-200">
                  Machine Learning
                </span>
                , and{' '}
                <span className="font-medium text-purple-700 dark:text-purple-200">
                  Data Science
                </span>{' '}
                to solve meaningful real-world problems—including projects like{' '}
                <span className="font-semibold text-slate-900 dark:text-white">
                  AgroVision AI – Plant Disease Detection System
                </span>
                .
              </p>
            </div>

            {/* Focus / Interest Areas */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-purple-700 dark:text-purple-300/90">
                Areas of Interest
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {INTERESTS.map((item) => (
                  <div
                    key={item.title}
                    className="group rounded-2xl border border-purple-200 bg-white/85 p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-400 hover:bg-purple-50/70 dark:border-purple-500/20 dark:bg-white/[0.03] dark:hover:border-purple-400/50 dark:hover:bg-purple-500/[0.07] dark:hover:shadow-[0_0_26px_rgba(168,85,247,0.16)]"
                  >
                    <h4 className="text-sm font-semibold text-slate-900 transition-colors group-hover:text-purple-800 dark:text-white dark:group-hover:text-purple-200">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Education, Core Skills & Featured Project Card */}
          <div
            className={`space-y-6 transition-all duration-700 delay-300 ease-out lg:col-span-5 ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-6 opacity-0'
            }`}
          >
            {/* Education Card */}
            <div className="rounded-2xl border border-purple-200 bg-white/85 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-purple-400 dark:border-purple-500/20 dark:bg-white/[0.03] dark:hover:border-purple-400/45 dark:hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-300 bg-purple-100 text-purple-700 dark:border-purple-400/30 dark:bg-purple-500/15 dark:text-purple-300">
                  <GraduationCapIcon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-purple-700 dark:text-purple-300/90">
                    Education
                  </span>
                  <h3 className="mt-1 text-base font-semibold text-slate-900 dark:text-white">
                    B.Tech in CSE (Data Science)
                  </h3>
                  <div className="mt-2 inline-flex items-center rounded-full border border-purple-300 bg-purple-100/80 px-3 py-0.5 text-xs font-medium text-purple-800 dark:border-purple-400/25 dark:bg-purple-500/10 dark:text-purple-200">
                    Expected Graduation: 2027
                  </div>
                </div>
              </div>
            </div>

            {/* Core Technical Skills Card */}
            <div className="rounded-2xl border border-purple-200 bg-white/85 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-purple-400 dark:border-purple-500/20 dark:bg-white/[0.03] dark:hover:border-purple-400/45 dark:hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-300 bg-purple-100 text-purple-700 dark:border-purple-400/30 dark:bg-purple-500/15 dark:text-purple-300">
                  <CodeIcon className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-purple-700 dark:text-purple-300/90">
                    Core Skills
                  </span>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    Programming &amp; Foundations
                  </h3>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {CORE_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl border border-purple-300 bg-purple-100/70 px-4 py-2 text-sm font-medium text-purple-900 transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-500 hover:bg-purple-200/70 dark:border-purple-400/30 dark:bg-purple-500/10 dark:text-purple-100 dark:hover:border-purple-300/60 dark:hover:bg-purple-500/20 dark:hover:shadow-[0_0_18px_rgba(168,85,247,0.3)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Highlighted Project Card */}
            <div className="relative overflow-hidden rounded-2xl border border-purple-300 bg-gradient-to-br from-purple-100/80 via-white to-fuchsia-50/70 p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-400 dark:border-purple-400/30 dark:from-purple-950/50 dark:via-[#120824] dark:to-[#080412] dark:shadow-[0_0_35px_rgba(147,51,234,0.14)] dark:hover:border-purple-400/60 dark:hover:shadow-[0_0_40px_rgba(168,85,247,0.25)]">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-fuchsia-600 text-white shadow-[0_0_20px_rgba(168,85,247,0.35)]">
                  <SparklesIcon className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-purple-700 dark:text-purple-300">
                    Highlighted Project
                  </span>
                  <h3 className="mt-1 text-base font-semibold text-slate-900 dark:text-white">
                    AgroVision AI – Plant Disease Detection System
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300/90">
                    An AI-driven solution focused on automated plant disease
                    detection, combining machine learning and data science to
                    support timely, accurate agricultural insights.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
