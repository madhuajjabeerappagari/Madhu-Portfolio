import { useEffect, useRef, useState } from 'react'

const CONTACT_DETAILS = {
  name: 'Ajjabeerappagari Madhu',
  email: 'madhuajjabeerappagari@gmail.com',
  githubUrl: 'https://github.com/madhuajjabeerappagari',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function MailIcon({ className = 'w-5 h-5' }) {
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

function SendIcon({ className = 'w-4 h-4' }) {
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
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  )
}

function ArrowUpRightIcon({ className = 'w-4 h-4' }) {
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
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  )
}

function validateForm(values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.'
  }

  const trimmedEmail = values.email.trim()
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter a message.'
  }

  return errors
}

export default function Contact() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [formValues, setFormValues] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [draftPreparedUrl, setDraftPreparedUrl] = useState('')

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

  function handleChange(event) {
    const { name, value } = event.target
    setFormValues((prev) => ({ ...prev, [name]: value }))

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }

    if (draftPreparedUrl) {
      setDraftPreparedUrl('')
    }
  }

  function handleSubmit(event) {
    event.preventDefault()

    const validationErrors = validateForm(formValues)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setDraftPreparedUrl('')
      return
    }

    setErrors({})
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formValues.name.trim()}`,
    )
    const body = encodeURIComponent(
      `Name: ${formValues.name.trim()}\nEmail: ${formValues.email.trim()}\n\nMessage:\n${formValues.message.trim()}`,
    )
    const mailtoHref = `mailto:${CONTACT_DETAILS.email}?subject=${subject}&body=${body}`

    setDraftPreparedUrl(mailtoHref)
    window.location.href = mailtoHref
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-label="Contact"
      className="relative overflow-hidden border-t border-purple-200/80 bg-gradient-to-b from-[#faf8ff] via-[#f1e9ff] to-[#faf8ff] py-20 text-slate-900 sm:py-28 dark:border-purple-500/15 dark:from-[#05030a] dark:via-[#100622] dark:to-[#05030a] dark:text-white"
    >
      {/* Ambient purple glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/3 h-80 w-80 rounded-full bg-purple-400/15 blur-[130px] dark:bg-purple-700/18"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-80 w-80 rounded-full bg-fuchsia-400/10 blur-[130px] dark:bg-fuchsia-700/12"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-12">
        {/* Section Header */}
        <div
          className={`max-w-2xl transition-all duration-700 ease-out ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-300 bg-purple-100/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-purple-800 dark:border-purple-400/25 dark:bg-purple-500/10 dark:text-purple-300">
            Contact
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Let&apos;s{' '}
            <span className="bg-gradient-to-r from-purple-700 via-fuchsia-600 to-purple-600 bg-clip-text text-transparent dark:from-purple-300 dark:via-fuchsia-300 dark:to-purple-500">
              Connect
            </span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300/90">
            Open to software development internships, entry-level roles, and AI
            or data science collaborations. Reach out directly via email or the
            message form below.
          </p>
        </div>

        {/* Two-Column Glassmorphism Layout */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Direct Contact Cards */}
          <div
            className={`space-y-5 transition-all duration-700 delay-150 ease-out lg:col-span-5 ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-6 opacity-0'
            }`}
          >
            <div className="rounded-2xl border border-purple-200 bg-white/85 p-6 shadow-sm backdrop-blur-md dark:border-purple-500/20 dark:bg-white/[0.03]">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-purple-700 dark:text-purple-300/90">
                Contact Details
              </span>
              <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                {CONTACT_DETAILS.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300/90">
                B.Tech CSE (Data Science) student passionate about building
                clean software and machine learning applications.
              </p>
            </div>

            {/* Email Link Card */}
            <a
              href={`mailto:${CONTACT_DETAILS.email}`}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-purple-200 bg-white/85 p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-400 hover:bg-purple-50/70 dark:border-purple-500/20 dark:bg-white/[0.03] dark:hover:border-purple-400/55 dark:hover:bg-purple-500/[0.07] dark:hover:shadow-[0_0_28px_rgba(168,85,247,0.2)]"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-300 bg-purple-100 text-purple-700 transition-transform duration-300 group-hover:scale-105 dark:border-purple-400/30 dark:bg-purple-500/15 dark:text-purple-300">
                  <MailIcon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-purple-700 dark:text-purple-300/90">
                    Email
                  </span>
                  <span className="mt-0.5 block truncate text-sm font-medium text-slate-900 group-hover:text-purple-900 sm:text-base dark:text-white dark:group-hover:text-purple-100">
                    {CONTACT_DETAILS.email}
                  </span>
                </div>
              </div>
              <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-purple-600 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-purple-300" />
            </a>

            {/* GitHub Profile Link Card */}
            <a
              href={CONTACT_DETAILS.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-2xl border border-purple-200 bg-white/85 p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-400 hover:bg-purple-50/70 dark:border-purple-500/20 dark:bg-white/[0.03] dark:hover:border-purple-400/55 dark:hover:bg-purple-500/[0.07] dark:hover:shadow-[0_0_28px_rgba(168,85,247,0.2)]"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-300 bg-purple-100 text-purple-700 transition-transform duration-300 group-hover:scale-105 dark:border-purple-400/30 dark:bg-purple-500/15 dark:text-purple-300">
                  <GitHubIcon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-purple-700 dark:text-purple-300/90">
                    GitHub
                  </span>
                  <span className="mt-0.5 block truncate text-sm font-medium text-slate-900 group-hover:text-purple-900 sm:text-base dark:text-white dark:group-hover:text-purple-100">
                    github.com/madhuajjabeerappagari
                  </span>
                </div>
              </div>
              <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-purple-600 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-purple-300" />
            </a>
          </div>

          {/* Right Column: Contact Form Glass Card */}
          <div
            className={`transition-all duration-700 delay-300 ease-out lg:col-span-7 ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-6 opacity-0'
            }`}
          >
            <form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-3xl border border-purple-200 bg-white/90 p-6 shadow-md backdrop-blur-md sm:p-8 dark:border-purple-400/25 dark:bg-white/[0.03] dark:shadow-[0_0_45px_rgba(147,51,234,0.1)]"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Name Field */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-800 dark:text-purple-100"
                  >
                    Name <span className="text-fuchsia-600 dark:text-fuchsia-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formValues.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? 'contact-name-error' : undefined
                    }
                    className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 dark:bg-black/50 dark:text-white dark:placeholder-slate-500 ${
                      errors.name
                        ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-400/30 dark:border-rose-400/70'
                        : 'border-purple-200 focus:border-purple-500 focus:ring-purple-500/25 dark:border-purple-500/25 dark:focus:border-purple-400 dark:focus:ring-purple-500/30'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs text-rose-600 dark:text-rose-300"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-800 dark:text-purple-100"
                  >
                    Email <span className="text-fuchsia-600 dark:text-fuchsia-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formValues.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? 'contact-email-error' : undefined
                    }
                    className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 dark:bg-black/50 dark:text-white dark:placeholder-slate-500 ${
                      errors.email
                        ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-400/30 dark:border-rose-400/70'
                        : 'border-purple-200 focus:border-purple-500 focus:ring-purple-500/25 dark:border-purple-500/25 dark:focus:border-purple-400 dark:focus:ring-purple-500/30'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs text-rose-600 dark:text-rose-300"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Message Field */}
              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-800 dark:text-purple-100"
                >
                  Message <span className="text-fuchsia-600 dark:text-fuchsia-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formValues.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'contact-message-error' : undefined
                  }
                  className={`mt-2 w-full resize-y rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 dark:bg-black/50 dark:text-white dark:placeholder-slate-500 ${
                    errors.message
                      ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-400/30 dark:border-rose-400/70'
                      : 'border-purple-200 focus:border-purple-500 focus:ring-purple-500/25 dark:border-purple-500/25 dark:focus:border-purple-400 dark:focus:ring-purple-500/30'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs text-rose-600 dark:text-rose-300"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit Button & Honest Helper Note */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-violet-600 to-fuchsia-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(147,51,234,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_38px_rgba(168,85,247,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:shadow-[0_0_25px_rgba(168,85,247,0.4)] dark:hover:shadow-[0_0_38px_rgba(192,132,252,0.7)] dark:focus-visible:ring-offset-[#05030a]"
                >
                  <SendIcon className="h-4 w-4" />
                  <span>Compose Email</span>
                </button>

                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Opens your default email app with a pre-filled draft.
                </p>
              </div>

              {draftPreparedUrl && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-purple-300 bg-purple-50 p-4 text-sm text-purple-950 dark:border-purple-400/35 dark:bg-purple-500/10 dark:text-purple-100"
                >
                  <p>
                    Email draft prepared for{' '}
                    <span className="font-semibold text-purple-900 dark:text-white">
                      {CONTACT_DETAILS.email}
                    </span>
                    . Please review and send it from your email client (this
                    static site does not store or send messages directly).
                  </p>
                  <a
                    href={draftPreparedUrl}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-purple-700 underline decoration-purple-400 underline-offset-4 hover:text-purple-950 dark:text-purple-300 dark:hover:text-white"
                  >
                    <span>Click here if your email app did not open</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
