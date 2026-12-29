import React, { useEffect, useMemo, useRef, useState } from 'react'
import story from '../data/story.json'
import { useTheme } from './theme'
import SpecimenPane from './SpecimenPane'
import { AskDrawer, CvsDrawer } from './Drawers'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'public', label: 'Public' },
  { id: 'private', label: 'Private' },
  { id: 'security', label: 'Security' },
  { id: 'ai', label: 'AI' },
  { id: 'data', label: 'Data' },
  { id: 'backend', label: 'Backend' }
]

function ThemeIcon({ theme }) {
  if (theme === 'dark') {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
    )
  }
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
    </svg>
  )
}

export default function EvidenceLedger() {
  const { theme, toggleTheme } = useTheme()
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState('overview')
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false)
  const [cvsOpen, setCvsOpen] = useState(false)
  const [askOpen, setAskOpen] = useState(false)

  const searchRef = useRef(null)
  const specimenScrollRef = useRef(null)

  const entries = useMemo(() => {
    const q = query.trim().toLowerCase()
    const overviewEntry = {
      id: 'overview',
      num: 0,
      type: 'overview',
      label: 'Profile, Career & Credentials',
      domain: 'Index',
      visibility: null
    }

    const projectEntries = story.projects
      .map((p, idx) => ({
        id: p.id,
        num: idx + 1,
        type: 'project',
        label: p.name,
        domain: p.domain,
        visibility: p.visibility || 'Public',
        access: p.access || 'Owner',
        project: p
      }))
      .filter((entry) => {
        const p = entry.project
        if (filter === 'public' && entry.visibility !== 'Public') return false
        if (filter === 'private' && entry.visibility !== 'Private') return false
        if (['security', 'ai', 'data', 'backend'].includes(filter) && !(p.categories || []).includes(filter)) {
          return false
        }
        if (q) {
          const hay = `${p.name} ${p.domain} ${p.summary} ${p.stack.join(' ')} ${p.proofBadge}`.toLowerCase()
          if (!hay.includes(q)) return false
        }
        return true
      })

    return [overviewEntry, ...projectEntries]
  }, [filter, query])

  const activeIdx = Math.max(
    0,
    entries.findIndex((e) => e.id === selectedId)
  )
  const selectedEntry = entries[activeIdx] || entries[0]
  const prevEntry = activeIdx > 0 ? entries[activeIdx - 1] : null
  const nextEntry = activeIdx < entries.length - 1 ? entries[activeIdx + 1] : null

  const selectEntry = (id, openMobile = false) => {
    setSelectedId(id)
    if (openMobile) setMobileDetailOpen(true)
    if (specimenScrollRef.current) {
      specimenScrollRef.current.scrollTop = 0
    }
    if (typeof window !== 'undefined' && window.innerWidth < 1024 && openMobile) {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }

  useEffect(() => {
    const onKey = (e) => {
      if (cvsOpen || askOpen) return
      const tag = e.target?.tagName
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT'
      if (e.key === '/' && !typing) {
        e.preventDefault()
        searchRef.current?.focus()
        return
      }
      if (typing) return
      if (e.key === 'j' || e.key === 'ArrowDown') {
        if (nextEntry) {
          e.preventDefault()
          selectEntry(nextEntry.id, false)
        }
      } else if (e.key === 'k' || e.key === 'ArrowUp') {
        if (prevEntry) {
          e.preventDefault()
          selectEntry(prevEntry.id, false)
        }
      } else if (e.key === 'Escape' && mobileDetailOpen) {
        setMobileDetailOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [cvsOpen, askOpen, nextEntry, prevEntry, mobileDetailOpen])

  const publicCount = story.projects.filter((p) => (p.visibility || 'Public') === 'Public').length
  const privateCount = story.projects.length - publicCount

  return (
    <div className="flex min-h-screen flex-col bg-ground text-ink lg:h-screen lg:overflow-hidden">
      {/* Slim Universal Top Bar */}
      <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-rule bg-surface px-4 sm:px-6 no-print">
        <div className="flex items-center gap-2.5 min-w-0">
          {mobileDetailOpen && (
            <button
              type="button"
              onClick={() => setMobileDetailOpen(false)}
              className="inline-flex min-h-[36px] items-center gap-1 rounded border border-rule bg-ground px-2.5 text-xs font-semibold text-ink lg:hidden"
            >
              <span aria-hidden="true">←</span>
              <span>Index</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setSelectedId('overview')
              setMobileDetailOpen(false)
            }}
            className="truncate text-sm font-extrabold tracking-[-0.02em] text-ink hover:text-accent transition-colors"
          >
            {story.owner.name}
          </button>
          <span className="hidden font-mono text-[11px] text-muted sm:inline">
            / evidence index
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setCvsOpen(true)}
            className="inline-flex min-h-[36px] items-center rounded border border-rule bg-ground px-2.5 text-xs font-semibold text-ink hover:border-accent hover:text-accent transition-colors"
          >
            CVs (6)
          </button>
          <button
            type="button"
            onClick={() => setAskOpen(true)}
            className="inline-flex min-h-[36px] items-center rounded border border-accent bg-accent px-3 text-xs font-semibold text-accent-ink hover:opacity-90 transition-opacity"
          >
            Ask
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="inline-flex h-9 w-9 items-center justify-center rounded border border-rule bg-ground text-ink hover:border-accent hover:text-accent transition-colors"
          >
            <ThemeIcon theme={theme} />
          </button>
        </div>
      </header>

      {/* Main Split Monograph */}
      <div className="flex flex-1 min-h-0">
        {/* LEFT INDEX RAIL */}
        <aside
          aria-label="Project and profile index"
          className={`flex-col border-r border-rule bg-ground lg:flex lg:w-[380px] xl:w-[420px] lg:shrink-0 lg:overflow-hidden ${
            mobileDetailOpen ? 'hidden lg:flex' : 'flex w-full'
          }`}
        >
          {/* Compact Intro & Search */}
          <div className="border-b border-rule px-4 py-4 space-y-3 sm:px-5">
            <div className="space-y-1">
              <p className="text-xs font-medium text-ink">
                {story.owner.role}
              </p>
              <p className="font-mono text-[11px] text-muted">
                {story.projects.length} curated workstreams · {publicCount} public · {privateCount} private
              </p>
            </div>

            <div className="relative">
              <label htmlFor="index-search" className="sr-only">
                Filter projects by name, domain, or stack
              </label>
              <input
                ref={searchRef}
                id="index-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search or press /"
                className="w-full rounded border border-rule bg-surface px-3 py-2 text-xs text-ink placeholder:text-muted/75 focus:border-accent focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-1" role="group" aria-label="Filter index">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  aria-pressed={filter === f.id}
                  className={`min-h-[28px] rounded border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                    filter === f.id
                      ? 'border-accent bg-accent text-accent-ink'
                      : 'border-rule bg-surface text-muted hover:text-ink'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Scrollable Numbered Table of Contents */}
          <nav aria-label="Workstreams" className="flex-1 overflow-y-auto quiet-scroll">
            <ul className="divide-y divide-rule">
              {entries.map((entry) => {
                const isSelected = selectedEntry.id === entry.id
                return (
                  <li key={entry.id}>
                    <button
                      type="button"
                      onClick={() => selectEntry(entry.id, true)}
                      aria-current={isSelected ? 'true' : undefined}
                      className={`flex min-h-[50px] w-full items-center gap-3 px-4 py-2.5 text-left transition-colors sm:px-5 ${
                        isSelected
                          ? 'bg-accent-wash shadow-[inset_3px_0_0_var(--accent)]'
                          : 'hover:bg-subtle'
                      }`}
                    >
                      <span
                        className={`w-6 shrink-0 font-mono text-[11px] ${
                          isSelected ? 'font-bold text-accent' : 'text-muted'
                        }`}
                      >
                        {String(entry.num).padStart(2, '0')}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={`block truncate text-[13.5px] ${
                            isSelected ? 'font-bold text-ink' : 'font-medium text-ink'
                          }`}
                        >
                          {entry.label}
                        </span>
                        <span className="block truncate text-[11px] text-muted">
                          {entry.domain}
                          {entry.access === 'Collaborator' ? ' · Team' : ''}
                        </span>
                      </span>
                      {entry.visibility && (
                        <span
                          className={`shrink-0 font-mono text-[10px] ${
                            entry.visibility === 'Private' ? 'text-warn' : 'text-muted'
                          }`}
                        >
                          {entry.visibility === 'Private' ? 'priv' : 'pub'}
                        </span>
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>

            {entries.length === 1 && (
              <div className="px-5 py-6 text-xs text-muted">
                No projects match this filter.{' '}
                <button
                  type="button"
                  onClick={() => {
                    setFilter('all')
                    setQuery('')
                  }}
                  className="font-semibold text-accent hover:underline"
                >
                  Reset
                </button>
              </div>
            )}
          </nav>

          {/* Subtle Keyboard Hint on Desktop */}
          <div className="hidden border-t border-rule px-5 py-2.5 font-mono text-[10.5px] text-muted lg:flex lg:items-center lg:justify-between">
            <span>j / k step · / search</span>
            <span>{theme === 'dark' ? 'dark' : 'light'}</span>
          </div>
        </aside>

        {/* RIGHT LIVE SPECIMEN PANE */}
        <main
          ref={specimenScrollRef}
          className={`flex-1 bg-surface lg:block lg:overflow-y-auto quiet-scroll ${
            mobileDetailOpen ? 'block w-full' : 'hidden lg:block'
          }`}
        >
          <SpecimenPane
            story={story}
            selectedEntry={selectedEntry}
            prevEntry={prevEntry}
            nextEntry={nextEntry}
            onSelectEntry={(id) => selectEntry(id, true)}
            onSelectProjectId={(id) => selectEntry(id, true)}
            onOpenCvs={() => setCvsOpen(true)}
          />
        </main>
      </div>

      <CvsDrawer isOpen={cvsOpen} onClose={() => setCvsOpen(false)} owner={story.owner} />
      <AskDrawer
        isOpen={askOpen}
        onClose={() => setAskOpen(false)}
        starterQuestions={story.owner.cvTracks[0].starterQuestions}
      />
    </div>
  )
}
