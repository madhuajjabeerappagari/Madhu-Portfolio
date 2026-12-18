import { useState } from 'react'

const RESUME_PATH = '/resume.pdf'
const RESUME_FILENAME = 'Ajjabeerappagari-Madhu-Resume.pdf'

function DownloadIcon({ className = 'w-4 h-4' }) {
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
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </svg>
  )
}

function CloseSmallIcon({ className = 'w-3.5 h-3.5' }) {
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

async function checkResumeExists() {
  let response = await fetch(RESUME_PATH, { method: 'HEAD' })
  if (response.status === 405) {
    response = await fetch(RESUME_PATH, { method: 'GET' })
  }
  const contentType = response.headers.get('content-type') || ''
  return response.ok && contentType.toLowerCase().includes('application/pdf')
}

export default function ResumeButton({
  variant = 'hero',
  onActionComplete,
}) {
  const [checking, setChecking] = useState(false)
  const [unavailableMessage, setUnavailableMessage] = useState('')

  async function handleDownload() {
    if (checking) return
    setChecking(true)
    setUnavailableMessage('')

    try {
      const available = await checkResumeExists()
      if (available) {
        const link = document.createElement('a')
        link.href = RESUME_PATH
        link.download = RESUME_FILENAME
        document.body.appendChild(link)
        link.click()
        link.remove()
        if (onActionComplete) onActionComplete()
      } else {
        setUnavailableMessage(
          'Resume PDF is not uploaded yet. Add public/resume.pdf to enable download.',
        )
      }
    } catch {
      setUnavailableMessage(
        'Unable to verify resume PDF right now. Please try again later.',
      )
    } finally {
      setChecking(false)
    }
  }

  const buttonClasses =
    variant === 'navbar'
      ? 'inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-purple-500/35 bg-purple-600/15 px-3 py-1.5 text-xs font-semibold text-purple-800 transition-all duration-200 hover:border-purple-500/65 hover:bg-purple-600/25 dark:border-purple-400/35 dark:bg-purple-500/15 dark:text-purple-100 dark:hover:border-purple-300/70 dark:hover:bg-purple-500/25 dark:hover:shadow-[0_0_18px_rgba(168,85,247,0.3)] disabled:opacity-60'
      : variant === 'mobile'
        ? 'inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-purple-500/35 bg-purple-600/15 px-4 py-2.5 text-sm font-semibold text-purple-900 transition-colors hover:bg-purple-600/25 dark:border-purple-400/35 dark:bg-purple-500/15 dark:text-purple-100 dark:hover:bg-purple-500/25 disabled:opacity-60'
        : 'inline-flex cursor-pointer items-center gap-2.5 rounded-xl border border-purple-500/35 bg-purple-50 px-6 py-3.5 text-sm font-semibold text-purple-900 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-500/60 hover:bg-purple-100 dark:border-purple-400/40 dark:bg-purple-500/15 dark:text-purple-100 dark:backdrop-blur-md dark:hover:border-purple-300/75 dark:hover:bg-purple-500/25 dark:hover:shadow-[0_0_28px_rgba(168,85,247,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#05030a] disabled:opacity-60'

  return (
    <div className="relative inline-flex flex-col items-start">
      <button
        type="button"
        onClick={handleDownload}
        disabled={checking}
        className={buttonClasses}
      >
        <DownloadIcon
          className={variant === 'navbar' ? 'h-3.5 w-3.5' : 'h-4 w-4'}
        />
        <span>{checking ? 'Checking...' : 'Download Resume'}</span>
      </button>

      {unavailableMessage && (
        <div
          role="status"
          className={`${
            variant === 'navbar'
              ? 'absolute top-full right-0 mt-2 w-72 z-50'
              : 'mt-3 max-w-sm'
          } flex items-start justify-between gap-2 rounded-xl border border-purple-300 bg-white p-3 text-xs leading-relaxed text-slate-700 shadow-lg dark:border-purple-400/35 dark:bg-[#120724] dark:text-purple-100 dark:shadow-[0_10px_30px_rgba(0,0,0,0.6)]`}
        >
          <span>{unavailableMessage}</span>
          <button
            type="button"
            onClick={() => setUnavailableMessage('')}
            aria-label="Dismiss notice"
            className="shrink-0 cursor-pointer rounded-md p-0.5 text-slate-500 hover:text-slate-900 dark:text-purple-300 dark:hover:text-white"
          >
            <CloseSmallIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  )
}
