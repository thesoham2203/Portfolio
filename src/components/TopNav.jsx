import React, { useState } from 'react'
import { PROFILE } from '../data/portfolioData'
import { formatBounty } from '../utils/gameState'
import { Icon } from './Icons'

const NAV_LINKS = [
  { href: '#world', label: 'Map' },
  { href: '#work', label: 'Codex' },
  { href: '#experience', label: 'Saga' },
  { href: '#credentials', label: 'Stats' },
  { href: '#contact', label: 'Comms' }
]

export default function TopNav({
  theme,
  progression,
  sfxEnabled,
  onToggleTheme,
  onToggleSfx,
  onOpenPalette,
  onOpenWheel
}) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 border-b hairline bg-[var(--bg-canvas)]/85 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 h-14 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <a
            href="#top"
            className="flex items-center gap-2.5 min-w-0 group"
            onClick={() => setMobileOpen(false)}
          >
            <span className="w-7 h-7 rounded-lg border border-amber-500/50 bg-gradient-to-br from-amber-500/20 via-amber-600/10 to-transparent flex items-center justify-center font-display text-xs font-bold ink-gold shrink-0 rune-bevel">
              SP
            </span>
            <span className="font-display font-bold text-xs sm:text-sm ink-primary whitespace-nowrap">
              <span className="sm:hidden">Soham P.</span>
              <span className="hidden sm:inline">{PROFILE.name}</span>
            </span>
          </a>

          {/* Live GTA Stars + One Piece Bounty Pill */}
          <div
            className="hidden xl:inline-flex items-center gap-2 px-2.5 py-1 rounded-full border hairline surface-card text-[11px] font-mono shrink-0"
            title={`${progression.rankTitle} · ${progression.missionsCleared}/3 Missions · ${progression.zonesFound}/4 Zones`}
          >
            <span className="flex items-center gap-0.5 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Icon
                  key={i}
                  name="star"
                  className={`w-2.5 h-2.5 ${i < progression.stars ? 'opacity-100' : 'opacity-20'}`}
                />
              ))}
            </span>
            <span className="ink-muted">·</span>
            <span className="ink-gold font-semibold">฿ {formatBounty(progression.totalBounty)}</span>
          </div>
        </div>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-2.5 py-1.5 rounded-md text-xs font-medium ink-secondary hover:ink-primary hover:bg-[var(--gold-soft)] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenWheel}
            title="Open System Wheel (Q)"
            aria-label="Open tactical system wheel"
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border hairline surface-card text-xs ink-gold hover:hairline-strong transition-colors"
          >
            <Icon name="crosshair" className="w-3.5 h-3.5" />
            <span className="font-mono text-[11px]">Q</span>
          </button>

          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick search"
            title="Quick jump (Ctrl+K / Cmd+K)"
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border hairline surface-card text-xs ink-secondary hover:ink-primary hover:hairline-strong transition-colors"
          >
            <Icon name="search" className="w-3.5 h-3.5" />
            <span className="font-mono text-[11px]">⌘K</span>
          </button>

          <button
            type="button"
            onClick={onToggleSfx}
            aria-label={sfxEnabled ? 'Mute HUD sound effects' : 'Enable HUD sound effects'}
            title={sfxEnabled ? 'SFX: On (click to mute)' : 'SFX: Off (click to enable tactical audio)'}
            className={`p-2 rounded-lg border hairline surface-card transition-colors ${
              sfxEnabled ? 'ink-gold hairline-strong' : 'ink-muted hover:ink-primary'
            }`}
          >
            <Icon name={sfxEnabled ? 'volume' : 'volumeOff'} className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            title={theme === 'dark' ? 'Switch to Grand Line Atlas (Light)' : 'Switch to Obsidian Codex (Dark)'}
            className="p-2 rounded-lg border hairline surface-card ink-secondary hover:ink-primary hover:hairline-strong transition-colors"
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} className="w-3.5 h-3.5" />
          </button>

          <a
            href={PROFILE.cvUrl}
            download="Soham_Penshanwar_CV.pdf"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-hud font-bold uppercase tracking-wider bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 hover:from-amber-400 hover:to-amber-500 transition-all shadow-sm"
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
          <div className="flex items-center justify-between px-3 py-1.5 text-xs font-mono ink-gold border-b hairline mb-1">
            <span>{progression.rankTitle}</span>
            <span>
              {'★'.repeat(progression.stars)}
              {'☆'.repeat(5 - progression.stars)} · ฿ {formatBounty(progression.totalBounty)}
            </span>
          </div>
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium ink-secondary hover:ink-primary hover:bg-[var(--gold-soft)]"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false)
              onOpenWheel()
            }}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium ink-gold hover:bg-[var(--gold-soft)]"
          >
            <span>System Wheel</span>
            <span className="font-mono text-xs">Q</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false)
              onOpenPalette()
            }}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium ink-secondary hover:ink-primary hover:bg-[var(--gold-soft)]"
          >
            <span>Quick Search</span>
            <span className="font-mono text-xs ink-muted">⌘K</span>
          </button>
        </div>
      )}
    </header>
  )
}
