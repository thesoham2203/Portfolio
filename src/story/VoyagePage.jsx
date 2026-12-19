import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import story from '../data/story.json'
import { decodePosterCode } from '../poster/sanitize'
import Hud from './Hud'
import Ship from './Ship'
import Sky from './Sky'
import StationArt from './StationArt'
import Subtitles from './Subtitles'
import { applySkyVars } from './skyMath'
import Prologue from './stations/Prologue'
import ChapterOne from './stations/ChapterOne'
import ChapterTwo from './stations/ChapterTwo'
import ChapterThree from './stations/ChapterThree'
import ChapterFour from './stations/ChapterFour'
import ChapterFive from './stations/ChapterFive'
import { getSwipeDirection } from './mobileSwipe'

const LazyProjectModal = lazy(() => import('./ProjectModal'))
const LazyPosterModal = lazy(() => import('../poster/PosterModal'))
const LazyLogModal = lazy(() => import('./LogModal'))

const STATION_THRESHOLDS = [0, 0.14, 0.32, 0.50, 0.70, 0.88]
const STATION_CENTERS = [0, 0.2, 0.4, 0.6, 0.8, 1.0]

function getStationIndex(p) {
  for (let i = STATION_THRESHOLDS.length - 1; i >= 0; i -= 1) {
    if (p >= STATION_THRESHOLDS[i]) return i
  }
  return 0
}

function getSubtitleForProgress(chapters, p) {
  const cues = []
  chapters.forEach((ch) => {
    ;(ch.narration || []).forEach((n) => cues.push(n))
  })
  cues.sort((a, b) => a.at - b.at)
  let current = cues[0]?.line || ''
  for (let i = 0; i < cues.length; i += 1) {
    if (p >= cues[i].at) current = cues[i].line
  }
  return current
}

function isSwipeExcludedTarget(target) {
  if (typeof Element === 'undefined' || !(target instanceof Element)) return false
  if (target.closest('a, button, input, textarea, select, [contenteditable="true"], [role="dialog"]')) {
    return true
  }
  const card = target.closest('[data-station-card]')
  return Boolean(card && card.scrollHeight > card.clientHeight + 2)
}

export default function VoyagePage() {
  const [searchParams] = useSearchParams()
  const rawPosterCode = searchParams.get('poster')
  const receivedPoster = useMemo(() => decodePosterCode(rawPosterCode), [rawPosterCode])

  const trackRef = useRef(null)
  const stageRef = useRef(null)
  const sailRafRef = useRef(0)
  const touchStartRef = useRef(null)

  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [bannerDismissed, setBannerDismissed] = useState(false)
  const [autoSailing, setAutoSailing] = useState(false)
  const [activeStation, setActiveStation] = useState(0)
  const [passedGates, setPassedGates] = useState(0)
  const [activeSubtitle, setActiveSubtitle] = useState(story.chapters[0].narration[0].line)

  const [modalProject, setModalProject] = useState(null)
  const [modalTab, setModalTab] = useState('blueprint')
  const [posterOpen, setPosterOpen] = useState(false)
  const [logOpen, setLogOpen] = useState(false)
  const [logMessages, setLogMessages] = useState([])
  const [soundOn, setSoundOn] = useState(false)
  const audioModRef = useRef(null)

  const showResumeBanner = useMemo(() => {
    if (bannerDismissed) return false
    if (reducedMotion) return true
    if (typeof navigator === 'undefined') return false
    const saveData = Boolean(navigator.connection?.saveData)
    const lowMem = typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 2
    return saveData || lowMem
  }, [bannerDismissed, reducedMotion])

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // GSAP ScrollTrigger camera + sky phase interpolation
  useEffect(() => {
    if (reducedMotion) return undefined
    const track = trackRef.current
    const stage = stageRef.current
    if (!track || !stage) return undefined

    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      applySkyVars(stage, 0)
      stage.style.setProperty('--cam-p', '0')

      ScrollTrigger.create({
        trigger: track,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.6,
        onUpdate(self) {
          const p = self.progress
          stage.style.setProperty('--cam-p', p.toFixed(5))
          applySkyVars(stage, p)

          const nextStation = getStationIndex(p)
          setActiveStation((prev) => (prev === nextStation ? prev : nextStation))

          // Chapter 3 fortress span: 0.50 -> 0.70 (4 gates)
          const gateProgress = Math.max(0, Math.min(4, Math.floor(((p - 0.51) / 0.16) * 4)))
          setPassedGates((prev) => (prev === gateProgress ? prev : gateProgress))

          const nextSub = getSubtitleForProgress(story.chapters, p)
          setActiveSubtitle((prev) => (prev === nextSub ? prev : nextSub))
        }
      })
    }, trackRef)

    return () => ctx.revert()
  }, [reducedMotion])

  const stopAutoSail = useCallback(() => {
    if (sailRafRef.current) {
      cancelAnimationFrame(sailRafRef.current)
      sailRafRef.current = 0
    }
    setAutoSailing(false)
  }, [])

  const startAutoSail = useCallback(() => {
    if (reducedMotion) {
      const el = document.getElementById('station-the-harbour')
      el?.scrollIntoView({ behavior: 'auto' })
      setActiveStation(story.chapters.length - 1)
      return
    }
    const track = trackRef.current
    if (!track) return

    if (sailRafRef.current) {
      cancelAnimationFrame(sailRafRef.current)
      sailRafRef.current = 0
    }

    const startY = window.scrollY
    const fullDistance = Math.max(1, track.offsetHeight - window.innerHeight)
    const maxY = track.offsetTop + fullDistance
    const remaining = Math.max(0, maxY - startY)
    if (remaining < 4) return

    const durationMs = Math.max(4000, Math.round((remaining / fullDistance) * 24000))
    const startTime = performance.now()
    let expectedY = startY
    setAutoSailing(true)

    const tick = (now) => {
      if (Math.abs(window.scrollY - expectedY) > 24) {
        sailRafRef.current = 0
        setAutoSailing(false)
        return
      }
      const elapsed = now - startTime
      const t = Math.min(1, elapsed / durationMs)
      // Confident departure from dock with a calm decelerating arrival at the harbour
      const eased = 1 - Math.pow(1 - t, 1.25)
      expectedY = Math.round(startY + remaining * eased)
      window.scrollTo({ top: expectedY, behavior: 'auto' })

      if (t < 1) {
        sailRafRef.current = requestAnimationFrame(tick)
      } else {
        sailRafRef.current = 0
        setAutoSailing(false)
      }
    }

    sailRafRef.current = requestAnimationFrame(tick)
  }, [reducedMotion])

  // Yield auto-sail immediately if the visitor scrolls or presses navigation keys
  useEffect(() => {
    if (!autoSailing) return undefined

    const onInterrupt = (e) => {
      if (e.type === 'keydown') {
        const navKeys = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' ', 'Escape']
        if (!navKeys.includes(e.key)) return
      }
      stopAutoSail()
    }

    window.addEventListener('wheel', onInterrupt, { passive: true })
    window.addEventListener('touchstart', onInterrupt, { passive: true })
    window.addEventListener('keydown', onInterrupt)
    return () => {
      window.removeEventListener('wheel', onInterrupt)
      window.removeEventListener('touchstart', onInterrupt)
      window.removeEventListener('keydown', onInterrupt)
    }
  }, [autoSailing, stopAutoSail])

  useEffect(() => () => {
    if (sailRafRef.current) cancelAnimationFrame(sailRafRef.current)
    audioModRef.current?.stopAmbientAudio()
  }, [])

  const toggleSound = useCallback(async () => {
    if (soundOn) {
      audioModRef.current?.stopAmbientAudio()
      setSoundOn(false)
      return
    }
    const mod = audioModRef.current || (await import('./ambientAudio'))
    audioModRef.current = mod
    const started = mod.startAmbientAudio(activeStation === 3 ? 1 : 0)
    if (started) setSoundOn(true)
  }, [soundOn, activeStation])

  useEffect(() => {
    if (!soundOn || !audioModRef.current) return
    audioModRef.current.updateAmbientStorm(activeStation === 3 ? 1 : 0)
  }, [soundOn, activeStation])

  const jumpToStation = useCallback(
    (idx) => {
      stopAutoSail()
      if (reducedMotion) {
        const el = document.getElementById(`station-${story.chapters[idx].id}`)
        el?.scrollIntoView({ behavior: 'auto' })
        setActiveStation(idx)
        return
      }
      const track = trackRef.current
      if (!track) return
      const maxScroll = track.offsetHeight - window.innerHeight
      const targetY = track.offsetTop + maxScroll * STATION_CENTERS[idx]
      window.scrollTo({ top: targetY, behavior: 'smooth' })
    },
    [reducedMotion, stopAutoSail]
  )

  const handleTouchStart = useCallback((event) => {
    if (!window.matchMedia('(max-width: 639px)').matches || isSwipeExcludedTarget(event.target)) {
      touchStartRef.current = null
      return
    }

    const touch = event.changedTouches[0]
    if (touch) touchStartRef.current = { x: touch.clientX, y: touch.clientY }
  }, [])

  const handleTouchEnd = useCallback(
    (event) => {
      const start = touchStartRef.current
      touchStartRef.current = null
      if (!start || !window.matchMedia('(max-width: 639px)').matches || isSwipeExcludedTarget(event.target)) {
        return
      }

      const touch = event.changedTouches[0]
      if (!touch) return

      const direction = getSwipeDirection(start.x, start.y, touch.clientX, touch.clientY)
      if (direction === 0) return

      const nextStation = Math.max(
        0,
        Math.min(story.chapters.length - 1, activeStation + (direction < 0 ? 1 : -1))
      )
      if (nextStation !== activeStation) jumpToStation(nextStation)
    },
    [activeStation, jumpToStation]
  )

  const handleTouchCancel = useCallback(() => {
    touchStartRef.current = null
  }, [])

  const handleOpenProject = useCallback((project, tab = 'blueprint') => {
    stopAutoSail()
    setModalProject(project)
    setModalTab(tab)
  }, [stopAutoSail])

  const policyVault = useMemo(
    () => story.projects.find((p) => p.id === 'policyvault') || story.projects[0],
    []
  )

  const renderChapterContent = (ch, idx, status) => {
    if (idx === 0) {
      return (
        <Prologue
          status={status}
          onSetSail={startAutoSail}
          autoSailing={autoSailing}
          onStopAutoSail={stopAutoSail}
          receivedPoster={receivedPoster}
          reducedMotion={reducedMotion}
          onOpenPosterGenerator={() => {
            stopAutoSail()
            setPosterOpen(true)
          }}
        />
      )
    }
    if (idx === 1) return <ChapterOne chapter={ch} status={status} />
    if (idx === 2) {
      return (
        <ChapterTwo
          chapter={ch}
          projects={story.projects}
          status={status}
          onOpenProject={handleOpenProject}
        />
      )
    }
    if (idx === 3) {
      return (
        <ChapterThree
          chapter={ch}
          policyVault={policyVault}
          status={status}
          passedGates={passedGates}
          onOpenProject={handleOpenProject}
        />
      )
    }
    if (idx === 4) {
      return (
        <ChapterFour
          chapter={ch}
          projects={story.projects}
          status={status}
          onOpenProject={handleOpenProject}
        />
      )
    }
    return (
      <ChapterFive
        chapter={ch}
        status={status}
        onOpenPosterGenerator={() => {
          stopAutoSail()
          setPosterOpen(true)
        }}
      />
    )
  }

  // Reduced-motion static vertical stack (same art, no camera)
  if (reducedMotion) {
    return (
      <div
        className="min-h-screen bg-[#0C1A2B] text-[#E8F1EF]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchCancel}
      >
        <Hud
          chapters={story.chapters}
          activeIndex={activeStation}
          onJumpToStation={jumpToStation}
          autoSailing={autoSailing}
          onStopAutoSail={stopAutoSail}
          soundOn={soundOn}
          onToggleSound={toggleSound}
          onOpenLog={() => {
            stopAutoSail()
            setLogOpen(true)
          }}
          showResumeBanner={showResumeBanner}
          onDismissBanner={() => setBannerDismissed(true)}
        />

        <main
          className={`max-w-5xl mx-auto px-4 sm:px-6 pb-16 space-y-12 ${
            showResumeBanner ? 'pt-44 sm:pt-32' : 'pt-32 sm:pt-24'
          }`}
        >
          {story.chapters.map((ch, idx) => (
            <section
              key={ch.id}
              id={`station-${ch.id}`}
              className="rounded-2xl border border-[#E8F1EF]/15 overflow-hidden bg-[#091524]"
            >
              <div className="relative h-56 sm:h-72 overflow-hidden prologue-sky">
                <div className="absolute inset-x-0 bottom-0">
                  <StationArt
                    silhouette={ch.station.silhouette}
                    mounted
                    status="present"
                    passedGates={0}
                  />
                </div>
              </div>
              <div className="p-4 sm:p-6 space-y-3">
                {ch.narration?.length > 0 && (
                  <div className="space-y-1">
                    {ch.narration.map((cue) => (
                      <p key={cue.at} className="text-sm font-display text-[#FFC24B]">
                        {cue.line}
                      </p>
                    ))}
                  </div>
                )}
                {renderChapterContent(ch, idx, 'present')}
              </div>
            </section>
          ))}
        </main>

        <Suspense fallback={null}>
          {modalProject && (
            <LazyProjectModal
              project={modalProject}
              initialTab={modalTab}
              onClose={() => setModalProject(null)}
            />
          )}
          {posterOpen && (
            <LazyPosterModal open={posterOpen} onClose={() => setPosterOpen(false)} />
          )}
          {logOpen && (
            <LazyLogModal
              open={logOpen}
              onClose={() => setLogOpen(false)}
              messages={logMessages}
              onUpdateMessages={setLogMessages}
            />
          )}
        </Suspense>
      </div>
    )
  }

  return (
    <div
      className="relative bg-[#0C1A2B] text-[#E8F1EF]"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchCancel}
    >
      <Hud
        chapters={story.chapters}
        activeIndex={activeStation}
        onJumpToStation={jumpToStation}
        autoSailing={autoSailing}
        onStopAutoSail={stopAutoSail}
        soundOn={soundOn}
        onToggleSound={toggleSound}
        onOpenLog={() => {
          stopAutoSail()
          setLogOpen(true)
        }}
        showResumeBanner={showResumeBanner}
        onDismissBanner={() => setBannerDismissed(true)}
      />

      {/* Native scroll track drives the horizontal camera */}
      <div ref={trackRef} className="relative h-[800svh] md:h-[700svh] overflow-x-clip">
        <div
          ref={stageRef}
          className="sticky top-0 h-[100svh] w-full overflow-hidden"
          style={{ '--cam-p': 0 }}
        >
          {/* Layer 0: Sky (0x parallax) */}
          <Sky />

          {/* Camera wrapper with subtle low-frequency sway (<= 2px) */}
          <div className="relative w-full h-full camera-sway">
            {/* Layer 1: Far horizon ridges (0.2x parallax) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-[53svh] sm:bottom-[21svh] h-[20svh] sm:h-[24svh] w-[220vw] z-10"
              style={{
                transform: 'translate3d(calc(var(--cam-p) * -100vw), 0, 0)',
                willChange: 'transform'
              }}
            >
              <svg viewBox="0 0 2400 220" preserveAspectRatio="none" className="w-full h-full opacity-45">
                <path
                  d="M0 160 Q280 95 580 148 Q860 190 1180 112 Q1520 55 1860 140 Q2140 180 2400 118 L2400 220 L0 220 Z"
                  fill="var(--sea-near)"
                />
              </svg>
            </div>

            {/* Layer 2: Mid sea bands (0.5x parallax) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-[49svh] sm:bottom-[14svh] h-[16svh] w-[360vw] z-10"
              style={{
                transform: 'translate3d(calc(var(--cam-p) * -250vw), 0, 0)',
                willChange: 'transform'
              }}
            >
              <svg viewBox="0 0 3600 160" preserveAspectRatio="none" className="w-full h-full opacity-70">
                <path
                  d="M0 78 Q300 48 600 78 T1200 78 T1800 78 T2400 78 T3000 78 T3600 78 L3600 160 L0 160 Z"
                  fill="var(--sea-near)"
                />
              </svg>
            </div>

            {/* Layer 3a: Station silhouettes (1.0x parallax, behind ship & foreground swell) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-[600vw] flex z-[15]"
              style={{
                transform: 'translate3d(calc(var(--cam-p) * -500vw), 0, 0)',
                willChange: 'transform'
              }}
            >
              {story.chapters.map((ch, idx) => {
                const status =
                  idx === activeStation ? 'present' : idx < activeStation ? 'passed' : 'ahead'
                const mountArt = Math.abs(idx - activeStation) <= 1

                return (
                  <div key={ch.id} className="relative w-screen h-full shrink-0">
                    <div className="absolute inset-x-0 bottom-[48svh] sm:bottom-[12svh]">
                      <StationArt
                        silhouette={ch.station.silhouette}
                        mounted={mountArt}
                        status={status}
                        passedGates={idx === 3 ? passedGates : 0}
                      />
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Fixed Ship near ~30% viewport width */}
            <Ship reducedMotion={reducedMotion} />

            {/* Layer 4: Foreground sea swell & foam (1.3x parallax) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[50svh] sm:h-[21svh] w-[760vw] z-[25]"
              style={{
                transform: 'translate3d(calc(var(--cam-p) * -650vw), 0, 0)',
                willChange: 'transform'
              }}
            >
              <svg viewBox="0 0 7600 220" preserveAspectRatio="none" className="w-full h-full">
                <path
                  d="M0 54 Q190 32 380 54 T760 54 T1140 54 T1520 54 T1900 54 T2280 54 T2660 54 T3040 54 T3420 54 T3800 54 T4180 54 T4560 54 T4940 54 T5320 54 T5700 54 T6080 54 T6460 54 T6840 54 T7220 54 T7600 54 L7600 220 L0 220 Z"
                  fill="var(--sea-fg)"
                />
                <path
                  d="M0 54 Q190 32 380 54 T760 54 T1140 54 T1520 54 T1900 54 T2280 54 T2660 54 T3040 54 T3420 54 T3800 54 T4180 54 T4560 54 T4940 54 T5320 54 T5700 54 T6080 54 T6460 54 T6840 54 T7220 54 T7600 54"
                  fill="none"
                  stroke="#CFE6E1"
                  strokeWidth="2"
                  opacity="0.18"
                />
              </svg>
            </div>

            {/* Layer 3b: Chapter cards (1.0x parallax, always mounted in DOM above sea & ship) */}
            <main
              aria-label="Soham Penshanwar portfolio voyage"
              className="relative h-full w-[600vw] flex z-30 pointer-events-none"
              style={{
                transform: 'translate3d(calc(var(--cam-p) * -500vw), 0, 0)',
                willChange: 'transform'
              }}
            >
              {story.chapters.map((ch, idx) => {
                const status =
                  idx === activeStation ? 'present' : idx < activeStation ? 'passed' : 'ahead'

                return (
                  <section
                    key={ch.id}
                    aria-label={ch.title}
                    onFocusCapture={() => {
                      if (idx !== activeStation) jumpToStation(idx)
                      if (stageRef.current) stageRef.current.scrollLeft = 0
                    }}
                    className="relative w-screen h-full shrink-0"
                  >
                    <div
                      className={`absolute left-3 right-3 bottom-[10.5svh] sm:bottom-auto ${
                        idx === 5
                          ? 'sm:top-[9svh] sm:left-8 sm:right-8 lg:left-[30vw] lg:right-10'
                          : 'sm:top-[11svh] sm:left-auto sm:right-8 lg:right-12 sm:w-[min(37rem,54vw)]'
                      }`}
                    >
                      {renderChapterContent(ch, idx, status)}
                    </div>
                  </section>
                )
              })}
            </main>
          </div>

          <Subtitles line={activeSubtitle} />
        </div>
      </div>

      <Suspense fallback={null}>
        {modalProject && (
          <LazyProjectModal
            project={modalProject}
            initialTab={modalTab}
            onClose={() => setModalProject(null)}
          />
        )}
        {posterOpen && (
          <LazyPosterModal open={posterOpen} onClose={() => setPosterOpen(false)} />
        )}
        {logOpen && (
          <LazyLogModal
            open={logOpen}
            onClose={() => setLogOpen(false)}
            messages={logMessages}
            onUpdateMessages={setLogMessages}
          />
        )}
      </Suspense>
    </div>
  )
}
