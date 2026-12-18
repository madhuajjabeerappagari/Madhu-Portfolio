import { useEffect, useRef, useState } from 'react'

const COMMAND_LIST = [
  'help',
  'about',
  'skills',
  'projects',
  'education',
  'github',
  'contact',
  'clear',
]

const COMMAND_RESPONSES = {
  help: [
    'Available commands:',
    '  help       - List available commands',
    '  about      - View developer profile & background',
    '  skills     - Display programming & technical stack',
    '  projects   - Explore featured project details',
    '  education  - View academic qualifications',
    '  github     - Show GitHub profile & repository links',
    '  contact    - Show email & contact details',
    '  clear      - Clear terminal output',
  ],
  about: [
    'Name: Ajjabeerappagari Madhu',
    'Role: B.Tech CSE (Data Science) Student | Aspiring Software Developer',
    'Interests: Software Development, AI, Machine Learning, Data Science',
    'Focus: Building scalable web applications and intelligent ML solutions.',
  ],
  skills: [
    'Programming Languages : Python, Java',
    'Core Computer Science : Data Structures, Algorithms, OOP',
    'Web Development       : HTML, CSS, JavaScript, React',
    'AI & Data Science     : Machine Learning, Data Science',
  ],
  projects: [
    'Featured Project: AgroVision AI – AI-Based Plant Disease Detection System',
    'Test Accuracy   : 89.69% (38 plant disease classes)',
    'Stack           : Python, FastAPI, React, TensorFlow, MobileNetV2, SQLite',
    'Features        : Grad-CAM visual explanation, severity analysis, history & dashboard',
    'GitHub          : https://github.com/madhuajjabeerappagari/AgroVision-AI',
    'Live Demo       : https://agrovision-ai-y7rg.onrender.com',
  ],
  education: [
    'Degree              : Bachelor of Technology (B.Tech)',
    'Branch              : Computer Science and Engineering (Data Science)',
    'College             : Sri Venkateswara College of Engineering and Technology',
    'Expected Graduation : 2027 (Currently Pursuing)',
  ],
  github: [
    'GitHub Profile : https://github.com/madhuajjabeerappagari',
    'Featured Repo  : https://github.com/madhuajjabeerappagari/AgroVision-AI',
    'Tip: Scroll to the GitHub Activity section above for live repository stats.',
  ],
  contact: [
    'Name   : Ajjabeerappagari Madhu',
    'Email  : madhuajjabeerappagari@gmail.com',
    'GitHub : https://github.com/madhuajjabeerappagari',
  ],
}

const INITIAL_HISTORY = [
  {
    id: 1,
    command: 'help',
    output: COMMAND_RESPONSES.help,
    isError: false,
  },
]

function TerminalPromptIcon({ className = 'w-4 h-4' }) {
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
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" x2="20" y1="19" y2="19" />
    </svg>
  )
}

export default function TerminalSection() {
  const sectionRef = useRef(null)
  const outputRef = useRef(null)
  const inputRef = useRef(null)
  const nextIdRef = useRef(2)

  const [isVisible, setIsVisible] = useState(false)
  const [input, setInput] = useState('')
  const [entries, setEntries] = useState(INITIAL_HISTORY)
  const [commandHistory, setCommandHistory] = useState(['help'])
  const [historyIndex, setHistoryIndex] = useState(-1)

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

  useEffect(() => {
    const box = outputRef.current
    if (box) {
      box.scrollTop = box.scrollHeight
    }
  }, [entries])

  function runCommand(rawCommand) {
    const trimmed = rawCommand.trim()
    if (!trimmed) return

    const cmd = trimmed.toLowerCase()
    setCommandHistory((prev) => [...prev, trimmed])
    setHistoryIndex(-1)
    setInput('')

    if (cmd === 'clear') {
      setEntries([])
      return
    }

    const matched = Object.hasOwn(COMMAND_RESPONSES, cmd)
      ? COMMAND_RESPONSES[cmd]
      : null

    const nextEntry = {
      id: nextIdRef.current++,
      command: trimmed,
      output: matched || [
        `Command not found: "${trimmed}".`,
        'Type "help" to see all supported commands.',
      ],
      isError: !matched,
    }

    setEntries((prev) => [...prev, nextEntry])
  }

  function handleSubmit(event) {
    event.preventDefault()
    runCommand(input)
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (commandHistory.length === 0) return
      const nextIndex =
        historyIndex === -1
          ? commandHistory.length - 1
          : Math.max(0, historyIndex - 1)
      setHistoryIndex(nextIndex)
      setInput(commandHistory[nextIndex])
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (historyIndex === -1) return
      if (historyIndex >= commandHistory.length - 1) {
        setHistoryIndex(-1)
        setInput('')
      } else {
        const nextIndex = historyIndex + 1
        setHistoryIndex(nextIndex)
        setInput(commandHistory[nextIndex])
      }
    }
  }

  return (
    <section
      id="terminal"
      ref={sectionRef}
      aria-label="Interactive Coding Terminal"
      className="relative overflow-hidden border-t border-purple-200/80 bg-gradient-to-b from-[#faf8ff] via-[#f3ecff] to-[#faf8ff] py-20 text-slate-900 sm:py-28 dark:border-purple-500/15 dark:from-[#05030a] dark:via-[#0d051a] dark:to-[#05030a] dark:text-white"
    >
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
            Interactive Terminal
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Explore via{' '}
            <span className="bg-gradient-to-r from-purple-700 via-fuchsia-600 to-purple-600 bg-clip-text text-transparent dark:from-purple-300 dark:via-fuchsia-300 dark:to-purple-500">
              Developer Console
            </span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300/90">
            Run quick portfolio commands or click a shortcut below to inspect my
            profile, skills, projects, and contact info.
          </p>
        </div>

        {/* Terminal Window */}
        <div
          className={`mt-10 overflow-hidden rounded-3xl border border-purple-300 bg-[#0a0514] text-slate-100 shadow-[0_18px_50px_rgba(88,28,135,0.22)] transition-all duration-700 delay-150 ease-out dark:border-purple-400/35 dark:shadow-[0_0_50px_rgba(147,51,234,0.18)] ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          {/* Terminal Title Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-purple-500/25 bg-[#120824] px-5 py-3.5">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-400/90" />
              <span className="h-3 w-3 rounded-full bg-amber-400/90" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/90" />
              <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-purple-200/90">
                <TerminalPromptIcon className="h-3.5 w-3.5 text-purple-400" />
                madhu@portfolio: ~
              </span>
            </div>

            {/* Quick Command Pills */}
            <div className="flex flex-wrap gap-1.5">
              {COMMAND_LIST.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => {
                    runCommand(cmd)
                    inputRef.current?.focus()
                  }}
                  className="cursor-pointer rounded-lg border border-purple-400/25 bg-purple-500/10 px-2.5 py-1 font-mono text-xs text-purple-200 transition-colors hover:border-purple-400/60 hover:bg-purple-500/25 hover:text-white"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          {/* Terminal Output & Interactive Prompt */}
          <div
            onClick={() => inputRef.current?.focus()}
            className="cursor-text p-5 font-mono text-xs leading-relaxed sm:p-6 sm:text-sm"
          >
            <div
              ref={outputRef}
              aria-live="polite"
              className="max-h-80 space-y-4 overflow-y-auto pr-1"
            >
              {entries.length === 0 && (
                <p className="text-slate-400">
                  Terminal cleared. Type{' '}
                  <span className="text-purple-300">help</span> to view
                  available commands.
                </p>
              )}

              {entries.map((entry) => (
                <div key={entry.id} className="space-y-1.5">
                  <div className="flex items-center gap-2 text-purple-300">
                    <span className="text-fuchsia-400">$</span>
                    <span className="font-semibold text-white">
                      {entry.command}
                    </span>
                  </div>
                  <div
                    className={`space-y-0.5 pl-4 whitespace-pre-wrap ${
                      entry.isError ? 'text-rose-300' : 'text-slate-300'
                    }`}
                  >
                    {entry.output.map((line, lineIdx) => (
                      <div key={`${entry.id}-${lineIdx}`}>{line}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Command Input */}
            <form
              onSubmit={handleSubmit}
              className="mt-4 flex items-center gap-2 border-t border-purple-500/20 pt-4"
            >
              <label htmlFor="terminal-command-input" className="sr-only">
                Enter terminal command
              </label>
              <span className="shrink-0 font-semibold text-fuchsia-400">
                madhu@portfolio:~$
              </span>
              <input
                ref={inputRef}
                id="terminal-command-input"
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a command (e.g. help, skills, projects)..."
                autoComplete="off"
                spellCheck="false"
                className="w-full bg-transparent text-white placeholder-slate-500 focus:outline-none"
              />
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
