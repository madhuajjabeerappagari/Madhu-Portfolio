const FOOTER_LINKS = {
  email: 'madhuajjabeerappagari@gmail.com',
  githubUrl: 'https://github.com/madhuajjabeerappagari',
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

function MailIcon({ className = 'w-4 h-4' }) {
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
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-purple-200 bg-gradient-to-b from-[#f3ecff] to-[#ebe2ff] text-slate-900 dark:border-purple-500/20 dark:from-[#080412] dark:to-[#040208] dark:text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-purple-400/15 blur-[110px] dark:bg-purple-700/15"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-12 sm:px-10 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Identity */}
          <div>
            <p className="bg-gradient-to-r from-slate-900 via-purple-900 to-purple-600 bg-clip-text text-lg font-bold tracking-tight text-transparent dark:from-white dark:via-purple-100 dark:to-purple-300">
              Ajjabeerappagari Madhu
            </p>
            <p className="mt-1 text-sm font-medium text-purple-700 dark:text-purple-300/90">
              B.Tech CSE (Data Science)
            </p>
          </div>

          {/* Direct Links */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={FOOTER_LINKS.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-2 rounded-xl border border-purple-300 bg-white/80 px-4 py-2 text-sm text-slate-800 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-500 hover:bg-purple-50 dark:border-purple-500/25 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-purple-400/60 dark:hover:bg-purple-500/15 dark:hover:text-white dark:hover:shadow-[0_0_20px_rgba(168,85,247,0.25)]"
            >
              <GitHubIcon className="h-4 w-4 text-purple-700 dark:text-purple-300" />
              <span>GitHub</span>
            </a>

            <a
              href={`mailto:${FOOTER_LINKS.email}`}
              aria-label="Send email"
              className="inline-flex items-center gap-2 rounded-xl border border-purple-300 bg-white/80 px-4 py-2 text-sm text-slate-800 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-500 hover:bg-purple-50 dark:border-purple-500/25 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-purple-400/60 dark:hover:bg-purple-500/15 dark:hover:text-white dark:hover:shadow-[0_0_20px_rgba(168,85,247,0.25)]"
            >
              <MailIcon className="h-4 w-4 text-purple-700 dark:text-purple-300" />
              <span>{FOOTER_LINKS.email}</span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-purple-200/80 pt-6 text-xs text-slate-600 sm:flex-row sm:items-center dark:border-purple-500/15 dark:text-slate-400">
          <p>Copyright &copy; 2026 Ajjabeerappagari Madhu. All rights reserved.</p>
          <a
            href="#home"
            onClick={(event) => {
              event.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="text-purple-700 transition-colors hover:text-purple-950 dark:text-purple-300/80 dark:hover:text-purple-200"
          >
            Back to top &uarr;
          </a>
        </div>
      </div>
    </footer>
  )
}
