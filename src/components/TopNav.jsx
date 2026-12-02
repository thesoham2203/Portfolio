import React, { useState } from 'react'
import { PROFILE } from '../data/portfolioData'
import { Icon } from './Icons'

const NAV_LINKS = [
  { href: '#work', label: 'Workbench' },
  { href: '#experience', label: 'Experience' },
  { href: '#credentials', label: 'Credentials' },
  { href: '#contact', label: 'Contact' }
]

export default function TopNav({ theme, onToggleTheme, onOpenPalette }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 border-b hairline bg-[var(--bg-canvas)]/80 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 h-14 flex items-center justify-between gap-3">
        <a
          href="#top"
          className="flex items-center gap-2.5 min-w-0 group"
          onClick={() => setMobileOpen(false)}
        >
          <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-emerald-500 flex items-center justify-center font-mono text-xs font-bold text-white shrink-0 shadow-sm shadow-indigo-500/25">
            SP
          </span>
          <span className="font-display font-semibold text-sm ink-primary truncate">
            {PROFILE.name}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 rounded-md text-xs font-medium ink-secondary hover:ink-primary hover:bg-[var(--bg-subtle)] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick search"
            title="Quick jump (Ctrl+K / Cmd+K)"
            className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border hairline surface-card text-xs ink-secondary hover:ink-primary hover:hairline-strong transition-colors"
          >
            <Icon name="search" className="w-3.5 h-3.5" />
            <span className="font-mono text-[11px]">⌘K</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-lg border hairline surface-card ink-secondary hover:ink-primary hover:hairline-strong transition-colors"
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} className="w-3.5 h-3.5" />
          </button>

          <a
            href={PROFILE.cvUrl}
            download="Soham_Penshanwar_CV.pdf"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 text-white hover:bg-indigo-500 transition-colors shadow-sm shadow-indigo-500/20"
          >
            <Icon name="download" className="w-3.5 h-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="md:hidden p-2 rounded-lg border hairline surface-card ink-secondary hover:ink-primary"
          >
            <Icon name={mobileOpen ? 'close' : 'menu'} className="w-4 h-4" />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t hairline surface-card-solid px-5 py-3 space-y-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium ink-secondary hover:ink-primary hover:bg-[var(--bg-subtle)]"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false)
              onOpenPalette()
            }}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium ink-secondary hover:ink-primary hover:bg-[var(--bg-subtle)]"
          >
            <span>Quick Search</span>
            <span className="font-mono text-xs ink-muted">⌘K</span>
          </button>
        </div>
      )}
    </header>
  )
}
