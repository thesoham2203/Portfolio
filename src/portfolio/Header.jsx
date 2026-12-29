import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const NAV_ITEMS = [
  { href: '#lab', label: 'Lab' },
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#cvs', label: 'CVs' }
]

export default function Header({ ownerName, activeTrackLabel, onOpenAssistant }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md no-print">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          className="flex min-h-[44px] items-center gap-2.5 text-[15px] font-bold tracking-[-0.02em] text-ink hover:text-cobalt transition-colors"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-cobalt text-xs font-bold text-white"
          >
            SP
          </span>
          <span>{ownerName}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-slate hover:bg-bench hover:text-ink transition-colors"
            >
              {item.label}
            </a>
          ))}
          <Link
            to="/resume"
            className="rounded-md px-3 py-2 text-sm font-medium text-slate hover:bg-bench hover:text-ink transition-colors"
          >
            Static resume
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenAssistant}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-cobalt px-3.5 py-2 text-sm font-semibold text-white hover:bg-cobalt-deep transition-colors"
          >
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-white/85" />
            <span>Ask AI</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-bench text-ink md:hidden"
          >
            {menuOpen ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-line bg-bench px-5 py-3 md:hidden animate-panel-in"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-ink hover:bg-paper"
              >
                {item.label}
              </a>
            ))}
            <Link
              to="/resume"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-slate hover:bg-paper"
            >
              Static resume (zero-JS)
            </Link>
            <p className="px-3 pt-2 text-xs text-slate">
              Active lens: <span className="font-semibold text-cobalt">{activeTrackLabel}</span>
            </p>
          </div>
        </nav>
      )}
    </header>
  )
}
