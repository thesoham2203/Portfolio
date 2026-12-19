import React, { useRef } from 'react'
import { Link } from 'react-router-dom'

export default function Hud({
  chapters,
  activeIndex,
  onJumpToStation,
  autoSailing = false,
  onStopAutoSail,
  soundOn = false,
  onToggleSound,
  onOpenLog,
  showResumeBanner,
  onDismissBanner
}) {
  const navRefs = useRef([])

  const handleNavKeyDown = (e, idx) => {
    let nextIdx = null
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % chapters.length
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + chapters.length) % chapters.length
    else if (e.key === 'Home') nextIdx = 0
    else if (e.key === 'End') nextIdx = chapters.length - 1
    if (nextIdx === null) return
    e.preventDefault()
    onJumpToStation(nextIdx)
    navRefs.current[nextIdx]?.focus()
  }
  return (
    <div className="fixed top-0 left-0 right-0 z-40 pointer-events-none">
      {showResumeBanner && (
        <div className="pointer-events-auto bg-[#0C1A2B]/95 border-b border-[#FFC24B]/35 px-4 py-2 text-xs sm:text-sm text-[#E8F1EF] flex flex-wrap items-center justify-between gap-2">
          <span>
            Prefer a fast static page? Reduced motion or data-saver is active.
          </span>
          <div className="flex items-center gap-2">
            <Link
              to="/resume"
              className="inline-flex items-center min-h-[44px] px-3 py-1 rounded bg-[#FFC24B] text-[#0C1A2B] font-semibold"
            >
              Open Resume view
            </Link>
            <button
              type="button"
              onClick={onDismissBanner}
              aria-label="Dismiss resume suggestion"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded border border-[#E8F1EF]/25 text-[#E8F1EF] hover:border-[#FFC24B]"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      <header className="max-w-6xl mx-auto px-2 sm:px-6 pt-3 flex items-center justify-center sm:justify-between gap-1.5 sm:gap-3">
        <Link
          to="/"
          aria-label="Soham Penshanwar portfolio home"
          className="pointer-events-auto hidden sm:flex items-center gap-2 shrink-0 rounded-md pr-2 min-h-[44px]"
        >
          <span className="leading-tight border-l-2 border-[#FFC24B] pl-3">
            <span className="block text-sm font-semibold text-[#E8F1EF]">Soham Penshanwar</span>
            <span className="block text-[11px] text-[#B6CBC6]">Software & AI Engineer</span>
          </span>
        </Link>
        {/* 6 keyboard-focusable station ticks */}
        <nav
          aria-label="Voyage chapters"
          className="pointer-events-auto inline-flex items-center rounded-full bg-[#0C1A2B]/95 border border-[#E8F1EF]/20 px-0.5 sm:px-1.5 py-0.5 backdrop-blur-sm"
        >
          {chapters.map((ch, idx) => {
            const active = idx === activeIndex
            const passed = idx < activeIndex
            return (
              <button
                key={ch.id}
                ref={(el) => {
                  navRefs.current[idx] = el
                }}
                type="button"
                onClick={() => onJumpToStation(idx)}
                onKeyDown={(e) => handleNavKeyDown(e, idx)}
                aria-label={`Jump to ${ch.title} (${ch.period})`}
                aria-current={active ? 'step' : undefined}
                className={`group relative inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full transition-colors ${
                  active ? 'px-2.5 sm:px-3 bg-[#FFC24B]/10' : 'lg:px-2 sm:px-1.5'
                }`}
              >
                <span
                  className={`block rounded-full transition-transform shrink-0 ${
                    active
                      ? 'w-2.5 h-2.5 bg-[#FFC24B] scale-110'
                      : passed
                        ? 'w-2 h-2 bg-[#E8F1EF]/40 group-hover:bg-[#E8F1EF]/80'
                        : 'w-2 h-2 bg-[#E8F1EF]/70 group-hover:bg-[#FFC24B]'
                  }`}
                />
                {active ? (
                  <span className="ml-1.5 sm:ml-2 text-xs font-semibold text-[#FFC24B] whitespace-nowrap">
                    <span className="sm:hidden">{idx + 1}/{chapters.length} · </span>
                    {ch.navLabel}
                  </span>
                ) : (
                  <span className="hidden lg:inline ml-1.5 text-[11px] font-medium text-[#B6CBC6] group-hover:text-[#E8F1EF] whitespace-nowrap">
                    {ch.navLabel}
                  </span>
                )}
                <span className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity absolute top-full mt-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-[#0C1A2B] border border-[#E8F1EF]/25 px-2.5 py-1 text-xs font-medium text-[#E8F1EF] shadow-lg lg:hidden">
                  {ch.navLabel || ch.title}
                </span>
              </button>
            )
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {autoSailing && (
            <button
              type="button"
              onClick={onStopAutoSail}
              aria-label="Pause automatic sailing"
              className="hidden sm:inline-flex pointer-events-auto items-center min-h-[44px] px-3.5 py-2 rounded-md bg-[#FFC24B] text-[#0C1A2B] text-xs sm:text-sm font-semibold hover:bg-[#ffd073] transition-colors"
            >
              Pause sail
            </button>
          )}

          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Mute ambient sea audio' : 'Enable ambient sea audio'}
            className={`hidden sm:inline-flex pointer-events-auto items-center min-h-[44px] px-3 py-2 rounded-md bg-[#0C1A2B]/95 border text-xs sm:text-sm font-medium transition-colors ${
              soundOn
                ? 'border-[#FFC24B] text-[#FFC24B]'
                : 'border-[#E8F1EF]/25 text-[#B6CBC6] hover:border-[#FFC24B] hover:text-[#E8F1EF]'
            }`}
          >
            {soundOn ? 'Sound: On' : 'Sound: Off'}
          </button>

          <button
            type="button"
            onClick={onOpenLog}
            className="hidden sm:inline-flex pointer-events-auto items-center min-h-[44px] px-3.5 py-2 rounded-md bg-[#0C1A2B]/95 border border-[#E8F1EF]/25 text-xs sm:text-sm font-medium text-[#E8F1EF] hover:border-[#FFC24B] hover:text-[#FFC24B] transition-colors"
          >
            Ask about Soham
          </button>

          {/* Always-visible recruiter escape hatch */}
          <Link
            to="/resume"
            className="pointer-events-auto hidden sm:inline-flex items-center min-h-[44px] px-3 sm:px-4 py-2 rounded-md bg-[#0C1A2B]/95 border border-[#E8F1EF]/25 text-xs sm:text-sm font-medium text-[#E8F1EF] hover:border-[#FFC24B] hover:text-[#FFC24B] transition-colors shrink-0 whitespace-nowrap"
          >
            Resume view
          </Link>
        </div>
      </header>

      {/* Mobile secondary bar (< sm) keeps 390px top row uncluttered while >=44px tap targets */}
      <div className="sm:hidden max-w-6xl mx-auto px-2 pt-1.5 flex flex-wrap items-center justify-center gap-1">
        <Link
          to="/resume"
          className="pointer-events-auto inline-flex items-center min-h-[44px] px-2.5 py-1.5 rounded-md bg-[#0C1A2B]/95 border border-[#E8F1EF]/25 text-xs font-medium text-[#E8F1EF] whitespace-nowrap"
        >
          Resume
        </Link>
        <button
          type="button"
          onClick={onToggleSound}
          aria-pressed={soundOn}
          aria-label={soundOn ? 'Mute ambient sea audio' : 'Enable ambient sea audio'}
          className={`pointer-events-auto inline-flex items-center min-h-[44px] px-3 py-1.5 rounded-md bg-[#0C1A2B]/95 border text-xs font-medium ${
            soundOn
              ? 'border-[#FFC24B] text-[#FFC24B]'
              : 'border-[#E8F1EF]/25 text-[#B6CBC6]'
          }`}
        >
          {soundOn ? 'Sound: On' : 'Sound: Off'}
        </button>
        <button
          type="button"
          onClick={onOpenLog}
          className="pointer-events-auto inline-flex items-center min-h-[44px] px-3 py-1.5 rounded-md bg-[#0C1A2B]/95 border border-[#E8F1EF]/25 text-xs font-medium text-[#E8F1EF]"
        >
          Ask about Soham
        </button>
      </div>

      {/* Bottom thumb-zone Pause sail pill on mobile during auto-sail */}
      {autoSailing && (
        <div className="sm:hidden fixed bottom-[9svh] left-1/2 -translate-x-1/2 z-40 pointer-events-auto">
          <button
            type="button"
            onClick={onStopAutoSail}
            aria-label="Pause automatic sailing"
            className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-full bg-[#FFC24B] text-[#0C1A2B] text-xs font-semibold shadow-xl"
          >
            Pause sail
          </button>
        </div>
      )}
    </div>
  )
}
