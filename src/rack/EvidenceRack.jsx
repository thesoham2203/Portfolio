import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import story from '../data/story.json'
import { useTheme } from '../ledger/theme'
import { AskDrawer, CvsDrawer } from '../ledger/Drawers'
import { FolioCoverContent, FolioSpineContent } from './FolioItem'
import { getFolioMeta } from './folioMeta'
import RackCursor from './RackCursor'
import FolioSpread from './FolioSpread'
import CareerDrawer from './CareerDrawer'

const STARTER_QUESTIONS = [
  'How does PolicyVault Nexus isolate consent and sensitive fields?',
  'What negative findings did MarketLens Vol (fno) uncover?',
  'What did Soham change in Cue for Windows users?',
  'Summarize Soham’s current role and verified experience.'
]

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'security', label: 'Security' },
  { id: 'ai', label: 'AI' },
  { id: 'data', label: 'Data' },
  { id: 'backend', label: 'Backend' },
  { id: 'public', label: 'Public' },
  { id: 'private', label: 'Private' }
]

function ThemeIcon({ theme }) {
  if (theme === 'dark') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
    )
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
    </svg>
  )
}

function ChevronIcon({ dir = 'left' }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {dir === 'left' ? <polyline points="15 18 9 12 15 6" /> : <polyline points="9 18 15 12 9 6" />}
    </svg>
  )
}

export default function EvidenceRack() {
  const { theme, toggleTheme } = useTheme()
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [activeIdx, setActiveIdx] = useState(0)
  const [spreadState, setSpreadState] = useState(null) // { projectId, focusLab, originRect }
  const [careerOpen, setCareerOpen] = useState(false)
  const [cvsOpen, setCvsOpen] = useState(false)
  const [askOpen, setAskOpen] = useState(false)
  const [cursorMode, setCursorMode] = useState('idle')
  const [reducedMotion, setReducedMotion] = useState(false)
  const [finePointer, setFinePointer] = useState(false)

  const stageRef = useRef(null)
  const itemRefs = useRef([])
  const searchInputRef = useRef(null)
  const mobileDeckRef = useRef(null)
  const wheelAccumRef = useRef(0)

  // Continuous physics state stored in ref (zero React re-renders during glide)
  const physRef = useRef({
    pos: 0,
    target: 0,
    raf: 0,
    dragging: false,
    moved: false,
    startX: 0,
    startTarget: 0,
    lastRounded: 0,
    w: 270,
    s: 60
  })

  // Track original catalog numbers (01..16) even when filtered
  const numberedProjects = useMemo(
    () => story.projects.map((p, i) => ({ project: p, catalogNum: i + 1 })),
    []
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return numberedProjects.filter(({ project: p }) => {
      if (filter === 'public' && (p.visibility || 'Public') !== 'Public') return false
      if (filter === 'private' && p.visibility !== 'Private') return false
      if (['security', 'ai', 'data', 'backend'].includes(filter) && !(p.categories || []).includes(filter)) {
        return false
      }
      if (q) {
        const hay = `${p.name} ${p.domain} ${p.summary} ${(p.stack || []).join(' ')} ${p.proofBadge}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [numberedProjects, filter, query])

  const safeIdx = Math.min(activeIdx, Math.max(0, filtered.length - 1))
  const currentItem = filtered[safeIdx] || null
  const currentMeta = currentItem ? getFolioMeta(currentItem.project) : null

  const anyModalOpen = Boolean(spreadState) || careerOpen || cvsOpen || askOpen

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mqFine = window.matchMedia('(pointer: fine)')
    const sync = () => {
      setReducedMotion(mqMotion.matches)
      setFinePointer(mqFine.matches)
    }
    sync()
    mqMotion.addEventListener('change', sync)
    mqFine.addEventListener('change', sync)
    return () => {
      mqMotion.removeEventListener('change', sync)
      mqFine.removeEventListener('change', sync)
    }
  }, [])

  const applyRackTransforms = useCallback(() => {
    const state = physRef.current
    const count = filtered.length
    if (count === 0) return

    const wrap = count >= 7
    const W = state.w
    const S = state.s
    const gapClosed = 7
    const gapOpen = 30
    const firstStep = W / 2 + S / 2 + gapOpen
    const stride = S + gapClosed

    for (let i = 0; i < count; i += 1) {
      const el = itemRefs.current[i]
      if (!el) continue
      let d = i - state.pos
      if (wrap) {
        d = ((((d + count / 2) % count) + count) % count) - count / 2
      }
      const absD = Math.abs(d)

      if (absD > 8.5) {
        el.style.visibility = 'hidden'
        continue
      }
      el.style.visibility = 'visible'

      const x =
        absD <= 1
          ? d * firstStep
          : Math.sign(d) * (firstStep + (absD - 1) * stride)

      const o = Math.max(0, 1 - absD)
      const e = o * o * (3 - 2 * o)
      const ry = reducedMotion ? (absD < 0.5 ? 0 : 90) : 90 - e * 76
      const y = reducedMotion ? 0 : -e * 10
      const z = reducedMotion ? 0 : e * 38 - Math.min(absD, 6) * 5

      el.style.zIndex = String(Math.round(100 - absD * 6))
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg)`

      // Hide front-cover sliver on closed spines (especially on the left side under perspective)
      const frontFace = el.querySelector('.folio-front')
      if (frontFace) {
        frontFace.style.visibility = absD >= 0.85 ? 'hidden' : 'visible'
      }
      const foreEdge = el.querySelector('.folio-foreedge')
      if (foreEdge) {
        foreEdge.style.visibility = absD >= 0.85 ? 'hidden' : 'visible'
      }
    }
  }, [filtered.length, reducedMotion])

  // Measure folio dimensions from CSS variables
  const measureStage = useCallback(() => {
    if (!stageRef.current) return
    const styles = getComputedStyle(stageRef.current)
    const h = parseFloat(styles.getPropertyValue('--folio-h')) || 360
    physRef.current.w = h * 0.72
    physRef.current.s = h * 0.16
    applyRackTransforms()
  }, [applyRackTransforms])

  useEffect(() => {
    measureStage()
    window.addEventListener('resize', measureStage)
    return () => window.removeEventListener('resize', measureStage)
  }, [measureStage])

  // Single rAF easing loop for the 3D rack (supports circular wrap when >= 7 folios)
  useEffect(() => {
    const state = physRef.current
    const count = filtered.length
    const wrap = count >= 7
    const norm = (v) => (count === 0 ? 0 : ((v % count) + count) % count)
    if (!wrap) {
      const maxIdx = Math.max(0, count - 1)
      state.target = Math.max(0, Math.min(maxIdx, state.target))
      state.pos = Math.max(0, Math.min(maxIdx, state.pos))
    }
    state.lastRounded = norm(Math.round(state.pos))
    applyRackTransforms()

    let mounted = true
    const tick = () => {
      if (!mounted) return
      const diff = state.target - state.pos
      if (reducedMotion || Math.abs(diff) < 0.002) {
        state.pos = state.target
      } else {
        state.pos += diff * 0.13
      }
      applyRackTransforms()

      const rounded = wrap
        ? norm(Math.round(state.pos))
        : Math.max(0, Math.min(Math.max(0, count - 1), Math.round(state.pos)))
      if (rounded !== state.lastRounded) {
        state.lastRounded = rounded
        setActiveIdx(rounded)
      }
      state.raf = requestAnimationFrame(tick)
    }
    state.raf = requestAnimationFrame(tick)

    return () => {
      mounted = false
      cancelAnimationFrame(state.raf)
    }
  }, [filtered.length, reducedMotion, applyRackTransforms])

  const goToIndex = useCallback(
    (idx) => {
      const count = filtered.length
      if (count === 0) return
      const wrap = count >= 7
      let targetIdx = idx
      if (wrap) {
        const curRounded = Math.round(physRef.current.target)
        const curNorm = ((curRounded % count) + count) % count
        const nextNorm = ((idx % count) + count) % count
        let delta = nextNorm - curNorm
        if (delta > count / 2) delta -= count
        if (delta < -count / 2) delta += count
        targetIdx = curRounded + delta
      } else {
        targetIdx = Math.max(0, Math.min(count - 1, idx))
      }

      physRef.current.target = targetIdx
      const visibleIdx = ((targetIdx % count) + count) % count
      if (reducedMotion) {
        physRef.current.pos = targetIdx
        physRef.current.lastRounded = visibleIdx
        setActiveIdx(visibleIdx)
        applyRackTransforms()
      }
      // Sync mobile scroll deck if visible
      if (mobileDeckRef.current && window.innerWidth < 1024) {
        const card = mobileDeckRef.current.children[visibleIdx]
        if (card) {
          card.scrollIntoView({
            behavior: reducedMotion ? 'instant' : 'smooth',
            inline: 'center',
            block: 'nearest'
          })
        }
      }
    },
    [filtered.length, reducedMotion, applyRackTransforms]
  )

  // Keep mobile deck centered on activeIdx when resizing across desktop/mobile breakpoint
  useEffect(() => {
    const syncMobileDeck = () => {
      if (mobileDeckRef.current && window.innerWidth < 1024) {
        const card = mobileDeckRef.current.children[safeIdx]
        if (card) {
          card.scrollIntoView({ behavior: 'instant', inline: 'center', block: 'nearest' })
        }
      }
    }
    syncMobileDeck()
    window.addEventListener('resize', syncMobileDeck)
    return () => window.removeEventListener('resize', syncMobileDeck)
  }, [safeIdx])

  const handleFilterChange = (nextFilter) => {
    setFilter(nextFilter)
    physRef.current.target = 0
    physRef.current.pos = 0
    physRef.current.lastRounded = 0
    setActiveIdx(0)
    if (mobileDeckRef.current) mobileDeckRef.current.scrollLeft = 0
  }

  const openFolio = useCallback((projectId, idx, focusLab = false) => {
    const el = itemRefs.current[idx]
    const rect = el ? el.getBoundingClientRect() : null
    setSpreadState({
      projectId,
      focusLab,
      originRect: rect
        ? { top: rect.top, left: rect.left, width: rect.width, height: rect.height }
        : null
    })
  }, [])

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e) => {
      if (anyModalOpen) return
      const tag = e.target?.tagName
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT'
      if (e.key === '/' && !typing) {
        e.preventDefault()
        setSearchOpen(true)
        setTimeout(() => searchInputRef.current?.focus(), 20)
        return
      }
      if (e.key === 'Escape' && searchOpen) {
        setSearchOpen(false)
        setQuery('')
        return
      }
      if (typing) return
      if (e.key === 'ArrowRight' || e.key === 'j') {
        e.preventDefault()
        goToIndex(safeIdx + 1)
      } else if (e.key === 'ArrowLeft' || e.key === 'k') {
        e.preventDefault()
        goToIndex(safeIdx - 1)
      } else if (e.key === 'Enter' && currentItem) {
        e.preventDefault()
        openFolio(currentItem.project.id, safeIdx, false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [anyModalOpen, searchOpen, safeIdx, currentItem, goToIndex, openFolio])

  // Pointer drag on desktop rack
  const onStagePointerDown = (e) => {
    if (e.button !== 0 || anyModalOpen) return
    physRef.current.dragging = true
    physRef.current.moved = false
    physRef.current.startX = e.clientX
    physRef.current.startTarget = physRef.current.target
  }

  const onStagePointerMove = (e) => {
    const s = physRef.current
    if (!s.dragging) return
    const dx = e.clientX - s.startX
    if (Math.abs(dx) > 6) s.moved = true
    const next = s.startTarget - dx / 135
    if (filtered.length >= 7) {
      s.target = next
    } else {
      const maxIdx = Math.max(0, filtered.length - 1)
      s.target = Math.max(0, Math.min(maxIdx, next))
    }
  }

  const onStagePointerUp = () => {
    const s = physRef.current
    if (!s.dragging) return
    s.dragging = false
    if (s.moved) {
      s.target = Math.round(s.target)
    }
  }

  // Wheel horizontal/vertical glide on desktop rack
  const onStageWheel = (e) => {
    if (anyModalOpen || filtered.length === 0) return
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
    wheelAccumRef.current += delta
    if (Math.abs(wheelAccumRef.current) > 48) {
      const dir = wheelAccumRef.current > 0 ? 1 : -1
      wheelAccumRef.current = 0
      goToIndex(Math.round(physRef.current.target) + dir)
    }
  }

  // Mobile scroll deck sync
  const onMobileScroll = () => {
    const deck = mobileDeckRef.current
    if (!deck) return
    const center = deck.scrollLeft + deck.clientWidth / 2
    let best = 0
    let bestDist = Infinity
    for (let i = 0; i < deck.children.length; i += 1) {
      const c = deck.children[i]
      const dist = Math.abs(c.offsetLeft + c.offsetWidth / 2 - center)
      if (dist < bestDist) {
        bestDist = dist
        best = i
      }
    }
    if (best !== activeIdx) setActiveIdx(best)
  }

  const handleApplySkill = (skillText) => {
    setCareerOpen(false)
    setFilter('all')
    setQuery(skillText)
    setSearchOpen(true)
    physRef.current.target = 0
    physRef.current.pos = 0
    setActiveIdx(0)
  }

  const customCursorEnabled = finePointer && !reducedMotion && !anyModalOpen

  return (
    <div
      className={`relative flex min-h-[100svh] flex-col bg-ground text-ink lg:h-[100svh] lg:overflow-hidden ${
        customCursorEnabled ? 'rack-cursor-active' : ''
      }`}
    >
      {/* Archival paper grain overlay */}
      <div className="archival-grain" aria-hidden="true" />

      {/* Custom hairline ring cursor (desktop fine pointer only) */}
      <RackCursor enabled={customCursorEnabled} mode={cursorMode} />

      {/* Top Navigation Bar — quiet, calm, single horizontal line */}
      <header
        className="relative z-30 flex h-16 shrink-0 items-center justify-between gap-2 border-b border-rule px-4 sm:gap-4 sm:px-8"
        onMouseEnter={() => setCursorMode('ui')}
        onMouseLeave={() => setCursorMode('idle')}
      >
        <div className="min-w-0">
          <div className="flex items-baseline gap-2.5">
            <h1 className="whitespace-nowrap font-display text-[1.06rem] leading-none text-ink sm:text-[1.35rem]">
              <span className="sm:hidden">{story.owner.name}</span>
              <span className="hidden sm:inline">{story.owner.fullName}</span>
            </h1>
            <span className="hidden truncate text-xs text-muted md:inline">
              {story.owner.role}
            </span>
          </div>
        </div>

        <nav aria-label="Primary actions" className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => setCareerOpen(true)}
            className="min-h-[36px] rounded-[3px] px-2 text-xs font-medium text-ink hover:bg-subtle transition-colors sm:min-h-[38px] sm:px-3 sm:text-[13px]"
          >
            Career
          </button>
          <button
            type="button"
            onClick={() => setCvsOpen(true)}
            className="min-h-[36px] rounded-[3px] border border-[var(--rule-strong)] px-2 text-xs font-medium text-ink hover:border-accent hover:text-accent transition-colors sm:min-h-[38px] sm:px-3 sm:text-[13px]"
          >
            <span className="sm:hidden">CVs</span>
            <span className="hidden sm:inline">CVs ({story.owner.cvTracks.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setAskOpen(true)}
            className="min-h-[36px] rounded-[3px] bg-accent px-2.5 text-xs font-medium text-accent-ink hover:opacity-90 transition-opacity sm:min-h-[38px] sm:px-3.5 sm:text-[13px]"
          >
            Ask
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="inline-flex h-[36px] w-[36px] items-center justify-center rounded-[3px] border border-rule text-ink hover:border-accent hover:text-accent transition-colors sm:h-[38px] sm:w-[38px]"
          >
            <ThemeIcon theme={theme} />
          </button>
        </nav>
      </header>

      {/* Center Stage — Desktop CSS 3D Case-Folio Rack */}
      <main className="relative flex flex-1 flex-col justify-between">
        {/* Desktop 3D Rack */}
        <section
          ref={stageRef}
          aria-label="Interactive archive of engineering case folios"
          onPointerDown={onStagePointerDown}
          onPointerMove={onStagePointerMove}
          onPointerUp={onStagePointerUp}
          onPointerCancel={onStagePointerUp}
          onPointerLeave={onStagePointerUp}
          onWheel={onStageWheel}
          className="rack-stage relative hidden flex-1 overflow-hidden select-none lg:flex lg:items-center lg:justify-center"
        >
          {/* Subtle shelf hairline shadow anchoring all spines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 h-px bg-rule"
            style={{ top: 'calc(50% + var(--folio-h) / 2 + 12px)' }}
          />

          {filtered.length === 0 ? (
            <div className="space-y-2 text-center">
              <p className="text-sm text-muted">No case folios match “{query}”.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  handleFilterChange('all')
                }}
                className="text-xs font-medium text-accent hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filtered.map(({ project, catalogNum }, i) => {
              const isActive = i === safeIdx
              return (
                <div
                  key={project.id}
                  ref={(el) => {
                    itemRefs.current[i] = el
                  }}
                  className="folio-box"
                >
                  <button
                    type="button"
                    aria-label={`${isActive ? 'Open' : 'Select'} folio ${String(catalogNum).padStart(2, '0')}: ${project.name}`}
                    onClick={() => {
                      if (physRef.current.moved) return
                      if (isActive) {
                        openFolio(project.id, i, false)
                      } else {
                        goToIndex(i)
                      }
                    }}
                    onMouseEnter={() => setCursorMode(isActive ? 'open' : 'spine')}
                    onMouseLeave={() => setCursorMode('idle')}
                    className="block h-full w-full bg-transparent p-0 text-left focus-visible:outline-none"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {/* Front cover face */}
                    <div className="folio-face folio-front">
                      <FolioCoverContent
                        project={project}
                        indexNum={catalogNum}
                        isInteractive={isActive}
                      />
                    </div>

                    {/* Left bound cloth spine */}
                    <div className="folio-face folio-spine">
                      <FolioSpineContent project={project} indexNum={catalogNum} />
                    </div>

                    {/* Right ivory page-block edge */}
                    <div className="folio-face folio-foreedge" aria-hidden="true" />
                  </button>
                </div>
              )
            })
          )}

          {/* Subtle Left / Right glide controls */}
          {filtered.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous folio"
                disabled={filtered.length < 7 && safeIdx === 0}
                onClick={() => goToIndex(safeIdx - 1)}
                onMouseEnter={() => setCursorMode('ui')}
                onMouseLeave={() => setCursorMode('idle')}
                className="absolute left-6 top-1/2 z-[120] inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--rule-strong)] bg-sheet/95 text-ink shadow-sm hover:border-accent hover:text-accent disabled:opacity-25 transition-colors"
              >
                <ChevronIcon dir="left" />
              </button>
              <button
                type="button"
                aria-label="Next folio"
                disabled={filtered.length < 7 && safeIdx >= filtered.length - 1}
                onClick={() => goToIndex(safeIdx + 1)}
                onMouseEnter={() => setCursorMode('ui')}
                onMouseLeave={() => setCursorMode('idle')}
                className="absolute right-6 top-1/2 z-[120] inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--rule-strong)] bg-sheet/95 text-ink shadow-sm hover:border-accent hover:text-accent disabled:opacity-25 transition-colors"
              >
                <ChevronIcon dir="right" />
              </button>
            </>
          )}
        </section>

        {/* Mobile Touch-Swipeable Cover Deck */}
        <section
          aria-label="Swipeable case folios"
          className="flex flex-1 flex-col justify-center py-6 lg:hidden"
        >
          {filtered.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-sm text-muted">No case folios match “{query}”.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  handleFilterChange('all')
                }}
                className="mt-2 text-xs font-medium text-accent hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div
              ref={mobileDeckRef}
              onScroll={onMobileScroll}
              className="mobile-deck flex snap-x snap-mandatory gap-4 overflow-x-auto px-[13vw] pb-4 pt-2"
            >
              {filtered.map(({ project, catalogNum }, i) => {
                const isActive = i === safeIdx
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => {
                      if (isActive) openFolio(project.id, i, false)
                      else goToIndex(i)
                    }}
                    className={`h-[348px] w-[74vw] max-w-[276px] shrink-0 snap-center text-left transition-transform duration-200 ${
                      isActive ? 'scale-100 opacity-100' : 'scale-[0.94] opacity-70'
                    }`}
                  >
                    <FolioCoverContent
                      project={project}
                      indexNum={catalogNum}
                      isInteractive={isActive}
                    />
                  </button>
                )
              })}
            </div>
          )}
        </section>

        {/* Bottom Caption, Actions & Filter Strip */}
        <footer
          className="relative z-30 shrink-0 border-t border-rule bg-ground/95 px-5 pb-5 pt-4 sm:px-8"
          onMouseEnter={() => setCursorMode('ui')}
          onMouseLeave={() => setCursorMode('idle')}
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-4">
            {/* Active folio masked caption row */}
            {currentItem && currentMeta && (
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div className="min-w-0 space-y-1">
                  <div className="overflow-hidden">
                    <div
                      key={`${currentItem.project.id}-meta`}
                      className="flex flex-wrap items-center gap-2 font-mono text-[11px] tabular-nums text-muted animate-mask-rise"
                    >
                      <span>
                        {String(currentItem.catalogNum).padStart(2, '0')} / {String(story.projects.length).padStart(2, '0')}
                      </span>
                      <span>·</span>
                      <span>{currentItem.project.domain}</span>
                      <span>·</span>
                      <span className={currentMeta.isPrivate ? 'text-seal' : ''}>
                        {currentItem.project.visibility || 'Public'}
                        {currentMeta.isCollab ? ' · Collaborator' : ''}
                      </span>
                    </div>
                  </div>

                  <div className="overflow-hidden">
                    <h2
                      key={`${currentItem.project.id}-title`}
                      className="truncate font-display text-2xl leading-tight text-ink sm:text-[1.9rem] animate-mask-rise"
                    >
                      {currentItem.project.name}
                    </h2>
                  </div>

                  <div className="overflow-hidden">
                    <p
                      key={`${currentItem.project.id}-sum`}
                      className="max-w-[58ch] truncate text-sm text-muted animate-mask-rise"
                    >
                      {currentItem.project.proofBadge}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => openFolio(currentItem.project.id, safeIdx, false)}
                    className="min-h-[42px] rounded-[3px] bg-accent px-5 text-sm font-medium text-accent-ink hover:opacity-90 transition-opacity"
                  >
                    Open folio
                  </button>
                  {currentItem.project.sandboxId && (
                    <button
                      type="button"
                      onClick={() => openFolio(currentItem.project.id, safeIdx, true)}
                      className="min-h-[42px] rounded-[3px] border border-[var(--rule-strong)] px-4 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors"
                    >
                      Try live lab
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Quiet track filter bar + keyboard hint */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-3">
              <div
                className="no-scrollbar flex flex-1 items-center gap-1 overflow-x-auto"
                role="tablist"
                aria-label="Filter case folios"
              >
                {FILTERS.map((f) => {
                  const active = filter === f.id
                  return (
                    <button
                      key={f.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleFilterChange(f.id)}
                      className={`shrink-0 rounded-[3px] px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-ink text-ground'
                          : 'text-muted hover:bg-subtle hover:text-ink'
                      }`}
                    >
                      {f.label}
                    </button>
                  )
                })}
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {searchOpen ? (
                  <div className="flex items-center gap-1.5">
                    <label htmlFor="rack-search" className="sr-only">
                      Filter folios by keyword
                    </label>
                    <input
                      ref={searchInputRef}
                      id="rack-search"
                      type="text"
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value)
                        physRef.current.target = 0
                        physRef.current.pos = 0
                        setActiveIdx(0)
                      }}
                      placeholder="Filter stack or repo"
                      className="w-40 rounded-[3px] border border-[var(--rule-strong)] bg-sheet px-2.5 py-1 text-xs text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none sm:w-48"
                    />
                    <button
                      type="button"
                      aria-label="Clear search"
                      onClick={() => {
                        setQuery('')
                        setSearchOpen(false)
                      }}
                      className="px-1.5 text-xs text-muted hover:text-ink"
                    >
                      Clear
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchOpen(true)
                      setTimeout(() => searchInputRef.current?.focus(), 20)
                    }}
                    className="rounded-[3px] px-2 py-1 font-mono text-[11px] text-muted hover:bg-subtle hover:text-ink transition-colors"
                  >
                    / Search
                  </button>
                )}

                <span className="hidden font-mono text-[10.5px] text-muted xl:inline">
                  Drag · ← → · Enter
                </span>
              </div>
            </div>
          </div>
        </footer>
      </main>

      {/* Open Two-Page Technical Folio Spread */}
      {spreadState && (
        <FolioSpread
          projectId={spreadState.projectId}
          focusLab={spreadState.focusLab}
          originRect={spreadState.originRect}
          projects={story.projects}
          cvTracks={story.owner.cvTracks}
          reducedMotion={reducedMotion}
          onClose={() => setSpreadState(null)}
          onNavigate={(nextId) => {
            const fIdx = filtered.findIndex((x) => x.project.id === nextId)
            if (fIdx >= 0) goToIndex(fIdx)
            setSpreadState((prev) => (prev ? { ...prev, projectId: nextId, focusLab: false } : null))
          }}
        />
      )}

      {/* Career & Credentials Sheet */}
      <CareerDrawer
        isOpen={careerOpen}
        onClose={() => setCareerOpen(false)}
        story={story}
        onOpenProject={(pid) => {
          setCareerOpen(false)
          setFilter('all')
          setQuery('')
          const idx = story.projects.findIndex((p) => p.id === pid)
          if (idx >= 0) {
            goToIndex(idx)
            setSpreadState({ projectId: pid, focusLab: false, originRect: null })
          }
        }}
        onFilterSkill={handleApplySkill}
      />

      {/* CVs (6) Sheet */}
      <CvsDrawer
        isOpen={cvsOpen}
        onClose={() => setCvsOpen(false)}
        owner={story.owner}
      />

      {/* Portfolio Assistant (/api/log) */}
      <AskDrawer
        isOpen={askOpen}
        onClose={() => setAskOpen(false)}
        starterQuestions={STARTER_QUESTIONS}
      />
    </div>
  )
}
