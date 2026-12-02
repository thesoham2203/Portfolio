import React, { useEffect, useMemo, useRef, useState } from 'react'
import { PROFILE, SYSTEMS } from '../data/portfolioData'
import { Icon } from './Icons'

export default function CommandPalette({
  open,
  theme,
  onClose,
  onInspectSystem,
  onToggleTheme
}) {
  const [query, setQuery] = useState('')
  const [activeIdx, setActiveIdx] = useState(0)
  const inputRef = useRef(null)

  const commands = useMemo(() => {
    const items = [
      ...SYSTEMS.map((sys) => ({
        id: `sys-${sys.id}`,
        group: 'Systems',
        label: sys.name,
        hint: sys.hasLiveDemo ? `${sys.domain} ` : sys.domain,
        run: () => onInspectSystem(sys.id, sys.hasLiveDemo ? 'demo' : 'architecture')
      })),
      {
        id: 'nav-work',
        group: 'Jump to Section',
        label: 'Interactive Engineering Workbench',
        hint: '#work',
        run: () => {
          window.location.hash = '#work'
        }
      },
      {
        id: 'nav-exp',
        group: 'Jump to Section',
        label: 'Experience & Education',
        hint: '#experience',
        run: () => {
          window.location.hash = '#experience'
        }
      },
      {
        id: 'nav-cred',
        group: 'Jump to Section',
        label: 'Awards, Copyright & Stack',
        hint: '#credentials',
        run: () => {
          window.location.hash = '#credentials'
        }
      },
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: 'Download Resume PDF',
        hint: 'Soham_CV.pdf',
        run: () => {
          const link = document.createElement('a')
          link.href = PROFILE.cvUrl
          link.download = 'Soham_Penshanwar_CV.pdf'
          link.click()
        }
      },
      {
        id: 'act-theme',
        group: 'Quick Actions',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Theme`,
        hint: 'Appearance',
        run: onToggleTheme
      }
    ]
    return items
  }, [onInspectSystem, onToggleTheme, theme])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q)
    )
  }, [commands, query])

  useEffect(() => {
    if (!open) return
    setQuery('')
    setActiveIdx(0)
    const timer = setTimeout(() => inputRef.current?.focus(), 20)
    return () => clearTimeout(timer)
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0))
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault()
        filtered[activeIdx].run()
        onClose()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, filtered, activeIdx, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 bg-zinc-950/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border hairline-strong surface-card shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 px-4 py-3 border-b hairline">
          <Icon name="search" className="w-4 h-4 ink-muted shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActiveIdx(0)
            }}
            placeholder="Jump to project, or resume..."
            className="flex-1 bg-transparent text-sm ink-primary placeholder:ink-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="text-[11px] font-mono px-1.5 py-0.5 rounded border hairline ink-muted"
          >
            ESC
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto p-2 space-y-0.5">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs ink-muted">No matching commands.</div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => {
                  item.run()
                  onClose()
                }}
                className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between gap-3 transition-colors ${
                  idx === activeIdx ? 'surface-subtle ink-primary' : 'ink-secondary'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-xs font-medium truncate">{item.label}</div>
                  <div className="text-[10px] font-mono ink-muted">{item.group}</div>
                </div>
                <span className="text-[11px] font-mono ink-muted shrink-0">{item.hint}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
