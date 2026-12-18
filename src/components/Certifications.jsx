import { useEffect, useRef, useState } from 'react'

/**
 * Add verified certifications here.
 * Example entry:
 * {
 *   title: 'Certificate Name',
 *   organization: 'Issuing Organization',
 *   date: 'Month Year',
 *   credentialUrl: 'https://...',
 * }
 */
const CERTIFICATIONS = []

function AwardIcon({ className = 'w-6 h-6' }) {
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
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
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

export default function Certifications() {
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
      id="certifications"
      ref={sectionRef}
      aria-label="Certifications"
      className="relative overflow-hidden border-t border-purple-200/80 bg-gradient-to-b from-[#faf8ff] via-[#f1e9ff] to-[#faf8ff] py-20 text-slate-900 sm:py-28 dark:border-purple-500/15 dark:from-[#05030a] dark:via-[#100622] dark:to-[#05030a] dark:text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-purple-400/15 blur-[130px] dark:bg-purple-700/15"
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
            Certifications
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Verified{' '}
            <span className="bg-gradient-to-r from-purple-700 via-fuchsia-600 to-purple-600 bg-clip-text text-transparent dark:from-purple-300 dark:via-fuchsia-300 dark:to-purple-500">
              Credentials
            </span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300/90">
            Industry-recognized certifications and technical credentials
            completed alongside my academic coursework.
          </p>
        </div>

        {/* Certificate Grid or Honest Empty State */}
        <div
          className={`mt-12 transition-all duration-700 delay-150 ease-out ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          {CERTIFICATIONS.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {CERTIFICATIONS.map((cert) => (
                <article
                  key={`${cert.title}-${cert.organization}`}
                  className="group flex flex-col justify-between rounded-2xl border border-purple-200 bg-white/85 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-purple-400 hover:shadow-[0_10px_32px_rgba(147,51,234,0.16)] dark:border-purple-500/25 dark:bg-white/[0.03] dark:hover:border-purple-400/55 dark:hover:bg-purple-500/[0.06] dark:hover:shadow-[0_0_32px_rgba(168,85,247,0.2)]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-300 bg-purple-100 text-purple-700 dark:border-purple-400/30 dark:bg-purple-500/15 dark:text-purple-200">
                        <AwardIcon className="h-5 w-5" />
                      </div>
                      {cert.date && (
                        <span className="rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-xs font-medium text-purple-800 dark:border-purple-500/25 dark:bg-black/40 dark:text-purple-200">
                          {cert.date}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-purple-700 dark:text-purple-300">
                      {cert.organization}
                    </p>
                  </div>

                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-purple-700 transition-colors hover:text-purple-900 dark:text-purple-300 dark:hover:text-white"
                    >
                      <span>View Credential</span>
                      <ExternalLinkIcon className="h-4 w-4" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-purple-300 bg-white/80 p-8 text-center shadow-sm backdrop-blur-md sm:p-12 dark:border-purple-400/30 dark:bg-white/[0.02]">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-purple-300 bg-purple-100 text-purple-700 dark:border-purple-400/30 dark:bg-purple-500/15 dark:text-purple-300 dark:shadow-[0_0_24px_rgba(168,85,247,0.25)]">
                <AwardIcon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
                Certifications Coming Soon
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300/90">
                Verified certificates will appear here once added—each card
                supports certification name, issuing organization, completion
                date, and credential verification link.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
