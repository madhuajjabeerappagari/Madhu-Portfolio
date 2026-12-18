import { useEffect, useRef, useState } from 'react'

const AGROVISION_PROJECT = {
  name: 'AgroVision AI',
  title: 'AI-Based Plant Disease Detection System',
  description:
    'An AI-powered web application that detects plant leaf diseases using image classification and provides disease insights.',
  accuracy: '89.69%',
  technologies: [
    'Python',
    'FastAPI',
    'React',
    'TensorFlow',
    'MobileNetV2',
    'SQLite',
  ],
  features: [
    'Plant disease prediction across 38 classes',
    'Grad-CAM visual explanation',
    'Disease severity analysis',
    'Prediction history',
    'Dashboard with model metrics',
  ],
  githubUrl: 'https://github.com/madhuajjabeerappagari/AgroVision-AI',
  liveDemoUrl: 'https://agrovision-ai-y7rg.onrender.com',
}

function GitHubIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  )
}

function ExternalLinkIcon({ className = 'w-4 h-4' }) {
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
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  )
}

function CheckIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function LeafSparkIcon({ className = 'w-5 h-5' }) {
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
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  )
}

export default function Projects() {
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
      id="projects"
      ref={sectionRef}
      aria-label="Projects"
      className="relative overflow-hidden border-t border-purple-200/80 bg-gradient-to-b from-[#faf8ff] via-[#f1e9ff] to-[#faf8ff] py-20 text-slate-900 sm:py-28 dark:border-purple-500/15 dark:from-[#05030a] dark:via-[#100622] dark:to-[#05030a] dark:text-white"
    >
      {/* Ambient purple glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 h-96 w-96 rounded-full bg-purple-400/15 blur-[140px] dark:bg-purple-700/18"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-1/4 h-96 w-96 rounded-full bg-fuchsia-400/10 blur-[140px] dark:bg-fuchsia-700/12"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-12">
        {/* Section Heading */}
        <div
          className={`max-w-2xl transition-all duration-700 ease-out ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-300 bg-purple-100/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-purple-800 dark:border-purple-400/25 dark:bg-purple-500/10 dark:text-purple-300">
            Projects
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Featured{' '}
            <span className="bg-gradient-to-r from-purple-700 via-fuchsia-600 to-purple-600 bg-clip-text text-transparent dark:from-purple-300 dark:via-fuchsia-300 dark:to-purple-500">
              Engineering Work
            </span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300/90">
            End-to-end software and machine learning applications built to solve
            real-world problems.
          </p>
        </div>

        {/* Main Featured Project Card */}
        <article
          className={`group relative mt-12 overflow-hidden rounded-3xl border border-purple-300 bg-gradient-to-br from-purple-50/90 via-white to-fuchsia-50/60 p-6 shadow-md backdrop-blur-md transition-all duration-700 delay-150 ease-out hover:border-purple-400 hover:shadow-[0_18px_50px_rgba(147,51,234,0.16)] sm:p-8 lg:p-10 dark:border-purple-400/30 dark:from-purple-950/35 dark:via-white/[0.03] dark:to-[#080412] dark:shadow-[0_0_50px_rgba(147,51,234,0.12)] dark:hover:border-purple-400/55 dark:hover:shadow-[0_0_60px_rgba(168,85,247,0.22)] ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          {/* Decorative corner glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-purple-400/15 blur-3xl transition-opacity duration-500 group-hover:bg-purple-400/25 dark:bg-purple-600/15 dark:group-hover:bg-purple-500/25"
          />

          <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Content: Project Details, Features & Action Buttons */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-purple-300 bg-purple-100 px-3.5 py-1 text-xs font-semibold tracking-wide text-purple-900 dark:border-purple-400/35 dark:bg-purple-500/15 dark:text-purple-200">
                    <LeafSparkIcon className="h-3.5 w-3.5 text-purple-700 dark:text-purple-300" />
                    {AGROVISION_PROJECT.name}
                  </span>
                  <span className="rounded-full border border-fuchsia-300 bg-fuchsia-100/80 px-3 py-1 text-xs font-medium text-fuchsia-900 dark:border-fuchsia-400/25 dark:bg-fuchsia-500/10 dark:text-fuchsia-200">
                    Main Project
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                  {AGROVISION_PROJECT.title}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {AGROVISION_PROJECT.description}
                </p>

                {/* Features List */}
                <div className="mt-7">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-purple-700 dark:text-purple-300/90">
                    Key Features
                  </h4>
                  <ul className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {AGROVISION_PROJECT.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-purple-300 bg-purple-100 text-purple-700 dark:border-purple-400/30 dark:bg-purple-500/15 dark:text-purple-300">
                          <CheckIcon className="h-3 w-3" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={AGROVISION_PROJECT.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-violet-600 to-fuchsia-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(147,51,234,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_38px_rgba(168,85,247,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:shadow-[0_0_25px_rgba(168,85,247,0.4)] dark:hover:shadow-[0_0_38px_rgba(192,132,252,0.7)] dark:focus-visible:ring-offset-[#05030a]"
                >
                  <span>Live Demo</span>
                  <ExternalLinkIcon className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </a>

                <a
                  href={AGROVISION_PROJECT.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-xl border border-purple-300 bg-white px-6 py-3 text-sm font-semibold text-purple-900 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-500 hover:bg-purple-50 dark:border-purple-400/35 dark:bg-white/[0.04] dark:text-purple-100 dark:backdrop-blur-md dark:hover:border-purple-400/75 dark:hover:bg-purple-500/15 dark:hover:shadow-[0_0_26px_rgba(168,85,247,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#05030a]"
                >
                  <GitHubIcon className="h-4 w-4 text-purple-700 dark:text-purple-300" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Right Panel: Model Metrics & Technology Stack */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              {/* Model Accuracy Spotlight */}
              <div className="rounded-2xl border border-purple-200 bg-white/90 p-6 shadow-sm backdrop-blur-md transition-all duration-300 group-hover:border-purple-300 dark:border-purple-400/30 dark:bg-black/45 dark:group-hover:border-purple-400/45">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-purple-700 dark:text-purple-300">
                  Model Test Accuracy
                </span>
                <div className="mt-2 flex items-baseline gap-3">
                  <span className="bg-gradient-to-r from-purple-900 via-purple-700 to-fuchsia-600 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl dark:from-white dark:via-purple-200 dark:to-fuchsia-400">
                    {AGROVISION_PROJECT.accuracy}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  Evaluated across 38 plant disease classes using MobileNetV2
                  transfer learning with Grad-CAM visual explainability.
                </p>
              </div>

              {/* Technology Badges */}
              <div className="rounded-2xl border border-purple-200 bg-white/90 p-6 shadow-sm backdrop-blur-md dark:border-purple-500/20 dark:bg-black/40">
                <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-purple-700 dark:text-purple-300/90">
                  Technologies Used
                </h4>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {AGROVISION_PROJECT.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-xl border border-purple-200 bg-purple-50 px-3.5 py-2 text-sm font-medium text-purple-900 transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-400 hover:bg-purple-100 dark:border-purple-400/25 dark:bg-purple-500/10 dark:text-purple-100 dark:hover:border-purple-300/60 dark:hover:bg-purple-500/20 dark:hover:text-white dark:hover:shadow-[0_0_16px_rgba(168,85,247,0.3)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
