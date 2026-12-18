import { useEffect, useRef, useState } from 'react'

const GITHUB_USERNAME = 'madhuajjabeerappagari'
const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`
const API_BASE = `https://api.github.com/users/${GITHUB_USERNAME}`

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

function StarIcon({ className = 'w-4 h-4' }) {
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
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}

function RepoForkIcon({ className = 'w-4 h-4' }) {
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
      <circle cx="12" cy="18" r="3" />
      <circle cx="6" cy="6" r="3" />
      <circle cx="18" cy="6" r="3" />
      <path d="M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9" />
      <path d="M12 12v3" />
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

function formatDate(dateString) {
  if (!dateString) return ''
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(dateString))
  } catch {
    return ''
  }
}

function describeEvent(event) {
  const repoName = event.repo?.name?.replace(`${GITHUB_USERNAME}/`, '') || 'repository'
  switch (event.type) {
    case 'PushEvent': {
      const count = event.payload?.commits?.length || event.payload?.size || 1
      return `Pushed ${count} commit${count === 1 ? '' : 's'} to ${repoName}`
    }
    case 'CreateEvent': {
      const refType = event.payload?.ref_type || 'item'
      return `Created ${refType} in ${repoName}`
    }
    case 'WatchEvent':
      return `Starred ${repoName}`
    case 'ForkEvent':
      return `Forked ${repoName}`
    case 'PullRequestEvent':
      return `${event.payload?.action || 'Updated'} pull request in ${repoName}`
    case 'IssuesEvent':
      return `${event.payload?.action || 'Updated'} issue in ${repoName}`
    default:
      return `Activity in ${repoName}`
  }
}

export default function GitHubActivity() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [profile, setProfile] = useState(null)
  const [repos, setRepos] = useState([])
  const [totalStars, setTotalStars] = useState(0)
  const [events, setEvents] = useState([])
  const [refreshTick, setRefreshTick] = useState(0)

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
      { threshold: 0.1 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    async function loadGitHubData() {
      try {
        const [profileRes, reposRes, eventsRes] = await Promise.all([
          fetch(API_BASE, { signal: controller.signal }),
          fetch(`${API_BASE}/repos?sort=updated&per_page=100`, {
            signal: controller.signal,
          }),
          fetch(`${API_BASE}/events/public?per_page=6`, {
            signal: controller.signal,
          }),
        ])

        if (profileRes.status === 403 || profileRes.status === 429) {
          throw new Error(
            'GitHub public API rate limit reached. You can still view repositories directly on GitHub.',
          )
        }

        if (!profileRes.ok || !reposRes.ok) {
          throw new Error('Unable to load GitHub data at the moment.')
        }

        const [profileData, reposData, eventsData] = await Promise.all([
          profileRes.json(),
          reposRes.json(),
          eventsRes.ok ? eventsRes.json() : Promise.resolve([]),
        ])

        if (!active) return

        const repoList = Array.isArray(reposData) ? reposData : []
        const starSum = repoList.reduce(
          (sum, repo) => sum + (repo.stargazers_count || 0),
          0,
        )

        setProfile(profileData)
        setRepos(repoList.slice(0, 6))
        setTotalStars(starSum)
        setEvents(Array.isArray(eventsData) ? eventsData.slice(0, 5) : [])
      } catch (error) {
        if (!active || error.name === 'AbortError') return
        setErrorMessage(
          error.message || 'Unable to load GitHub activity right now.',
        )
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadGitHubData()

    return () => {
      active = false
      controller.abort()
    }
  }, [refreshTick])

  function handleRetry() {
    setLoading(true)
    setErrorMessage('')
    setRefreshTick((prev) => prev + 1)
  }

  return (
    <section
      id="github"
      ref={sectionRef}
      aria-label="GitHub Activity"
      className="relative overflow-hidden border-t border-purple-200/80 bg-gradient-to-b from-[#faf8ff] via-[#f3ecff] to-[#faf8ff] py-20 text-slate-900 sm:py-28 dark:border-purple-500/15 dark:from-[#05030a] dark:via-[#0d051a] dark:to-[#05030a] dark:text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-80 w-80 rounded-full bg-purple-400/15 blur-[130px] dark:bg-purple-700/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-fuchsia-400/10 blur-[130px] dark:bg-fuchsia-700/10"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-12">
        {/* Section Header */}
        <div
          className={`flex flex-col justify-between gap-6 transition-all duration-700 ease-out sm:flex-row sm:items-end ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-purple-300 bg-purple-100/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-purple-800 dark:border-purple-400/25 dark:bg-purple-500/10 dark:text-purple-300">
              GitHub Activity
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Open Source &amp;{' '}
              <span className="bg-gradient-to-r from-purple-700 via-fuchsia-600 to-purple-600 bg-clip-text text-transparent dark:from-purple-300 dark:via-fuchsia-300 dark:to-purple-500">
                Repositories
              </span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300/90">
              Live public GitHub profile statistics, repositories, and recent
              activity for @{GITHUB_USERNAME}.
            </p>
          </div>

          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2.5 self-start rounded-xl bg-gradient-to-r from-purple-600 via-violet-600 to-fuchsia-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(147,51,234,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_36px_rgba(168,85,247,0.6)] sm:self-auto"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>Visit GitHub Profile</span>
            <ExternalLinkIcon className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="mt-10 space-y-6" aria-live="polite">
            <div className="h-28 animate-pulse rounded-2xl border border-purple-200 bg-white/70 dark:border-purple-500/20 dark:bg-white/[0.03]" />
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-40 animate-pulse rounded-2xl border border-purple-200 bg-white/70 dark:border-purple-500/20 dark:bg-white/[0.03]"
                />
              ))}
            </div>
          </div>
        )}

        {/* Error / Rate Limit Fallback */}
        {!loading && errorMessage && (
          <div
            role="status"
            className="mt-10 rounded-2xl border border-purple-300 bg-white/85 p-6 shadow-sm backdrop-blur-md dark:border-purple-400/30 dark:bg-white/[0.03]"
          >
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  GitHub Live Feed Temporarily Unavailable
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {errorMessage}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleRetry}
                  className="cursor-pointer rounded-xl border border-purple-300 bg-purple-50 px-4 py-2 text-xs font-semibold text-purple-900 transition-colors hover:bg-purple-100 dark:border-purple-400/35 dark:bg-purple-500/15 dark:text-purple-100 dark:hover:bg-purple-500/25"
                >
                  Retry
                </button>
                <a
                  href={GITHUB_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-purple-600 px-4 py-2 text-xs font-semibold text-white hover:bg-purple-500"
                >
                  <span>Open GitHub</span>
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Loaded Profile, Repositories & Recent Activity */}
        {!loading && !errorMessage && profile && (
          <div
            className={`mt-10 space-y-8 transition-all duration-700 delay-150 ease-out ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-6 opacity-0'
            }`}
          >
            {/* Profile & Stats Banner */}
            <div className="grid grid-cols-1 gap-6 rounded-3xl border border-purple-200 bg-white/85 p-6 shadow-sm backdrop-blur-md md:grid-cols-12 md:items-center dark:border-purple-500/25 dark:bg-white/[0.03]">
              <div className="flex items-center gap-4 md:col-span-6">
                {profile.avatar_url && (
                  <img
                    src={profile.avatar_url}
                    alt={`${profile.name || GITHUB_USERNAME} GitHub avatar`}
                    className="h-16 w-16 rounded-2xl border border-purple-300 object-cover dark:border-purple-400/40"
                  />
                )}
                <div className="min-w-0">
                  <h3 className="truncate text-lg font-bold text-slate-900 dark:text-white">
                    {profile.name || GITHUB_USERNAME}
                  </h3>
                  <p className="truncate text-sm font-medium text-purple-700 dark:text-purple-300">
                    @{profile.login}
                  </p>
                  {profile.bio && (
                    <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                      {profile.bio}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 md:col-span-6">
                <div className="rounded-2xl border border-purple-200/80 bg-purple-50/70 p-3.5 text-center dark:border-purple-500/20 dark:bg-black/40">
                  <span className="block text-2xl font-extrabold text-purple-700 dark:text-purple-300">
                    {profile.public_repos ?? repos.length}
                  </span>
                  <span className="mt-0.5 block text-xs font-medium text-slate-600 dark:text-slate-400">
                    Repositories
                  </span>
                </div>
                <div className="rounded-2xl border border-purple-200/80 bg-purple-50/70 p-3.5 text-center dark:border-purple-500/20 dark:bg-black/40">
                  <span className="block text-2xl font-extrabold text-purple-700 dark:text-purple-300">
                    {totalStars}
                  </span>
                  <span className="mt-0.5 block text-xs font-medium text-slate-600 dark:text-slate-400">
                    Total Stars
                  </span>
                </div>
                <div className="rounded-2xl border border-purple-200/80 bg-purple-50/70 p-3.5 text-center dark:border-purple-500/20 dark:bg-black/40">
                  <span className="block text-2xl font-extrabold text-purple-700 dark:text-purple-300">
                    {profile.followers ?? 0}
                  </span>
                  <span className="mt-0.5 block text-xs font-medium text-slate-600 dark:text-slate-400">
                    Followers
                  </span>
                </div>
              </div>
            </div>

            {/* Public Repositories Grid */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-purple-700 dark:text-purple-300/90">
                Public Repositories
              </h3>

              {repos.length > 0 ? (
                <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {repos.map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between rounded-2xl border border-purple-200 bg-white/85 p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-purple-400 hover:shadow-[0_8px_30px_rgba(147,51,234,0.16)] dark:border-purple-500/20 dark:bg-white/[0.03] dark:hover:border-purple-400/55 dark:hover:bg-purple-500/[0.06] dark:hover:shadow-[0_0_30px_rgba(168,85,247,0.18)]"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="truncate text-base font-semibold text-slate-900 group-hover:text-purple-700 dark:text-white dark:group-hover:text-purple-200">
                            {repo.name}
                          </h4>
                          <ExternalLinkIcon className="h-4 w-4 shrink-0 text-purple-600 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 dark:text-purple-300" />
                        </div>
                        <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
                          {repo.description ||
                            'Public repository hosted on GitHub.'}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-purple-200/70 pt-3 text-xs text-slate-600 dark:border-purple-500/15 dark:text-slate-400">
                        <div className="flex items-center gap-3">
                          {repo.language && (
                            <span className="inline-flex items-center gap-1.5 font-medium text-purple-800 dark:text-purple-200">
                              <span className="h-2 w-2 rounded-full bg-purple-600 dark:bg-purple-400" />
                              {repo.language}
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1">
                            <StarIcon className="h-3.5 w-3.5 text-purple-600 dark:text-purple-300" />
                            {repo.stargazers_count || 0}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <RepoForkIcon className="h-3.5 w-3.5 text-purple-600 dark:text-purple-300" />
                            {repo.forks_count || 0}
                          </span>
                        </div>
                        {repo.updated_at && (
                          <span>{formatDate(repo.updated_at)}</span>
                        )}
                      </div>
                    </a>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
                  No public repositories available yet.
                </p>
              )}
            </div>

            {/* Recent Public Activity */}
            <div className="rounded-2xl border border-purple-200 bg-white/85 p-6 shadow-sm backdrop-blur-md dark:border-purple-500/20 dark:bg-white/[0.03]">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-purple-700 dark:text-purple-300/90">
                Recent Public Activity
              </h3>

              {events.length > 0 ? (
                <ul className="mt-4 divide-y divide-purple-200/70 dark:divide-purple-500/15">
                  {events.map((event) => (
                    <li
                      key={event.id}
                      className="flex flex-col justify-between gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                    >
                      <span className="text-sm text-slate-700 dark:text-slate-200">
                        {describeEvent(event)}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {formatDate(event.created_at)}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
                  No recent public GitHub events recorded. Visit my GitHub
                  profile for full commit history.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
