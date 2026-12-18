import { useState } from 'react'
import ResumeButton from './ResumeButton.jsx'

const GITHUB_URL = 'https://github.com/madhuajjabeerappagari'
const PROFILE_PHOTO_SRC = '/profile.jpg'

function GitHubIcon({ className = 'w-5 h-5' }) {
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

function ArrowRightIcon({ className = 'w-4 h-4' }) {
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
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}

function MailIcon({ className = 'w-4 h-4' }) {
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
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

export default function Hero() {
  const [imageError, setImageError] = useState(false)

  return (
    <section
      id="home"
      aria-label="Hero introduction"
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-[#faf8ff] via-[#f2ebff] to-[#e9ddff] text-slate-900 dark:from-[#05030a] dark:via-[#0e061d] dark:to-[#1a0936] dark:text-white"
    >
      {/* Ambient glowing purple background orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 -left-32 h-[28rem] w-[28rem] rounded-full bg-purple-400/20 blur-[130px] animate-pulse-glow dark:bg-purple-700/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-24 h-[30rem] w-[30rem] rounded-full bg-fuchsia-400/15 blur-[140px] animate-pulse-glow dark:bg-fuchsia-700/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-400/10 blur-[120px] dark:bg-violet-600/10"
      />

      {/* Subtle architectural grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06] dark:opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #9333ea 1px, transparent 1px), linear-gradient(to bottom, #9333ea 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-20 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Identity, introduction, CTAs, and GitHub */}
          <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left">
            <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-purple-300 bg-purple-100/80 px-4 py-1.5 text-xs font-medium tracking-wide text-purple-900 shadow-sm backdrop-blur-md dark:border-purple-400/25 dark:bg-purple-500/10 dark:text-purple-200 dark:shadow-[0_0_24px_rgba(168,85,247,0.18)]">
              <span className="h-2 w-2 rounded-full bg-purple-600 shadow-[0_0_10px_#9333ea] dark:bg-purple-400 dark:shadow-[0_0_10px_#c084fc]" />
              Open to Software Development &amp; Data Science Opportunities
            </div>

            <h1 className="animate-fade-up delay-100 mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl lg:leading-[1.1] dark:text-white">
              <span className="mb-2 block text-lg font-medium tracking-normal text-purple-700 sm:text-xl dark:text-purple-300/90">
                Hello, I&apos;m
              </span>
              <span className="bg-gradient-to-r from-slate-950 via-purple-900 to-purple-600 bg-clip-text text-transparent dark:from-white dark:via-purple-100 dark:to-purple-400">
                Ajjabeerappagari Madhu
              </span>
            </h1>

            <p className="animate-fade-up delay-200 mt-4 text-base font-semibold tracking-wide text-purple-700 sm:text-lg lg:text-xl dark:text-purple-300">
              B.Tech CSE (Data Science) Student{' '}
              <span className="mx-1.5 text-purple-400 dark:text-purple-500">
                |
              </span>{' '}
              Aspiring Software Developer
            </p>

            <p className="animate-fade-up delay-300 mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300/90">
              Passionate about transforming complex problems into clean,
              reliable software and data-driven solutions. Currently building a
              strong foundation across full-stack development, data structures,
              algorithms, and applied data science to craft impactful,
              production-ready applications.
            </p>

            {/* Primary, Secondary & Resume Action Buttons */}
            <div className="animate-fade-up delay-400 mt-8 flex flex-wrap items-start justify-center gap-4 lg:justify-start">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-violet-600 to-fuchsia-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(147,51,234,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_38px_rgba(168,85,247,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:shadow-[0_0_28px_rgba(168,85,247,0.45)] dark:hover:shadow-[0_0_40px_rgba(192,132,252,0.75)] dark:focus-visible:ring-offset-[#05030a]"
              >
                <span>View My Projects</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 rounded-xl border border-purple-300 bg-white/80 px-6 py-3.5 text-sm font-semibold text-purple-900 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-500 hover:bg-purple-50 dark:border-purple-400/35 dark:bg-white/[0.04] dark:text-purple-100 dark:hover:border-purple-400/75 dark:hover:bg-purple-500/15 dark:hover:shadow-[0_0_28px_rgba(168,85,247,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#05030a]"
              >
                <MailIcon className="h-4 w-4 text-purple-700 dark:text-purple-300" />
                <span>Contact Me</span>
              </a>

              <ResumeButton variant="hero" />
            </div>

            {/* GitHub Profile Link */}
            <div className="animate-fade-up delay-500 mt-8 flex items-center gap-4">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile of Ajjabeerappagari Madhu"
                className="group inline-flex items-center gap-2.5 rounded-full border border-purple-300 bg-white/80 px-4 py-2 text-sm text-slate-700 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-purple-500 hover:text-purple-950 dark:border-purple-500/25 dark:bg-black/40 dark:text-slate-300 dark:hover:border-purple-400/60 dark:hover:text-white dark:hover:shadow-[0_0_22px_rgba(168,85,247,0.35)]"
              >
                <GitHubIcon className="h-5 w-5 text-purple-700 transition-transform duration-300 group-hover:scale-110 dark:text-purple-300 dark:group-hover:text-purple-200" />
                <span>github.com/madhuajjabeerappagari</span>
              </a>
            </div>
          </div>

          {/* Right column: Glowing Profile Photo Frame */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <div className="animate-fade-up delay-200 relative flex items-center justify-center">
              {/* Outer purple aura */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-full bg-gradient-to-tr from-purple-500/35 via-fuchsia-400/25 to-violet-400/35 blur-2xl animate-pulse-glow dark:from-purple-600/45 dark:via-fuchsia-500/35 dark:to-violet-500/45"
              />

              {/* Floating gradient ring */}
              <div className="animate-float-slow relative rounded-full bg-gradient-to-br from-purple-500 via-fuchsia-500 to-indigo-500 p-[3px] shadow-[0_12px_40px_rgba(147,51,234,0.28)] dark:from-purple-400 dark:via-fuchsia-500 dark:to-indigo-500 dark:shadow-[0_0_50px_rgba(168,85,247,0.45)]">
                <div className="relative h-60 w-60 overflow-hidden rounded-full bg-[#0b0616] sm:h-72 sm:w-72 lg:h-80 lg:w-80">
                  {!imageError ? (
                    <img
                      src={PROFILE_PHOTO_SRC}
                      alt="Ajjabeerappagari Madhu"
                      loading="eager"
                      decoding="async"
                      onError={() => setImageError(true)}
                      className="h-full w-full object-cover object-[50%_30%] transition-transform duration-500 hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#17092b] via-[#0d051a] to-[#05030a] p-6 text-center">
                      <span className="bg-gradient-to-r from-purple-200 to-fuchsia-400 bg-clip-text text-5xl font-bold tracking-wider text-transparent sm:text-6xl">
                        AM
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
