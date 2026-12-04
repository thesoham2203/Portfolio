import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { BrowserRouter, Navigate, Route, Routes, useSearchParams } from 'react-router-dom'
import CommandPalette from './components/CommandPalette'
import ContactFooter from './components/ContactFooter'
import CredentialsSection from './components/CredentialsSection'
import ExperienceSection from './components/ExperienceSection'
import HeroSection from './components/HeroSection'
import MissionToast from './components/MissionToast'
import PlayableWorld from './components/PlayableWorld'
import RadialWheel from './components/RadialWheel'
import TopNav from './components/TopNav'
import WorkSection from './components/WorkSection'
import { SYSTEMS } from './data/portfolioData'
import { computeProgression, loadGameState, saveGameState } from './utils/gameState'
import { playSfx } from './utils/sfx'

function PortfolioPage({ initialSection }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const queryProject = searchParams.get('project')
  const validQueryProject = SYSTEMS.some((s) => s.id === queryProject) ? queryProject : null

  const [selectedSystemId, setSelectedSystemId] = useState(validQueryProject || 'policyvault')
  const [workbenchTab, setWorkbenchTab] = useState('architecture')
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [wheelOpen, setWheelOpen] = useState(false)
  const [sfxEnabled, setSfxEnabled] = useState(false)
  const [gameState, setGameState] = useState(() => loadGameState())
  const [toast, setToast] = useState(null)
  const toastTimerRef = useRef(null)

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') === 'light' ? 'light' : 'dark'
    } catch {
      return 'dark'
    }
  })

  const progression = useMemo(() => computeProgression(gameState), [gameState])

  const showToast = useCallback((eyebrow, title, detail) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    setToast({ eyebrow, title, detail })
    toastTimerRef.current = setTimeout(() => setToast(null), 4200)
  }, [])

  useEffect(() => {
    saveGameState(gameState)
  }, [gameState])

  useEffect(() => {
    if (validQueryProject) {
      setSelectedSystemId(validQueryProject)
    }
  }, [validQueryProject])

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') root.classList.add('dark')
    else root.classList.remove('dark')
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme])

  useEffect(() => {
    if (!initialSection) return
    const target = document.getElementById(initialSection)
    if (target) target.scrollIntoView({ behavior: 'smooth' })
  }, [initialSection])

  useEffect(() => {
    const handleShortcut = (e) => {
      const tag = document.activeElement?.tagName?.toLowerCase()
      const typing = tag === 'input' || tag === 'textarea' || tag === 'select'

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setWheelOpen(false)
        setPaletteOpen((prev) => !prev)
        return
      }

      if (!typing && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === 'q') {
        e.preventDefault()
        setPaletteOpen(false)
        setWheelOpen((prev) => {
          const next = !prev
          if (next) playSfx(sfxEnabled, 'wheel')
          return next
        })
      }
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [sfxEnabled])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }, [])

  const toggleSfx = useCallback(() => {
    setSfxEnabled((prev) => {
      const next = !prev
      if (next) playSfx(true, 'rune')
      return next
    })
  }, [])

  const handleSelectSystem = useCallback(
    (systemId, tab = 'architecture', shouldScroll = false) => {
      setSelectedSystemId(systemId)
      setWorkbenchTab(tab)
      setGameState((prev) =>
        prev.inspectedSystems.includes(systemId)
          ? prev
          : { ...prev, inspectedSystems: [...prev.inspectedSystems, systemId] }
      )
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          next.set('project', systemId)
          return next
        },
        { replace: true }
      )
      if (shouldScroll) {
        const el = document.getElementById('work')
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    },
    [setSearchParams]
  )

  const handleVisitZone = useCallback(
    (zone) => {
      setGameState((prev) => {
        if (prev.visitedZones.includes(zone.id)) return prev
        playSfx(sfxEnabled, 'discover')
        showToast(
          'SECTOR DISCOVERED',
          zone.name,
          `${zone.subtitle} · +฿ 250K Bounty`
        )
        return { ...prev, visitedZones: [...prev.visitedZones, zone.id] }
      })
    },
    [sfxEnabled, showToast]
  )

  const handleCollectRelic = useCallback(
    (relic) => {
      setGameState((prev) => {
        if (prev.collectedRelics.includes(relic.id)) return prev
        playSfx(sfxEnabled, 'shard')
        showToast(
          'RUNIC RELIC CLAIMED',
          relic.label,
          `+฿ 250K Bounty · Relics ${prev.collectedRelics.length + 1}/3`
        )
        return { ...prev, collectedRelics: [...prev.collectedRelics, relic.id] }
      })
    },
    [sfxEnabled, showToast]
  )

  const handleEnterZoneAction = useCallback(
    (zone) => {
      if (zone.primarySystemId) {
        const tab = zone.missionId ? 'demo' : 'architecture'
        handleSelectSystem(zone.primarySystemId, tab, true)
        return
      }
      const el = document.querySelector(zone.sectionTarget || '#experience')
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    },
    [handleSelectSystem]
  )

  const handleMissionComplete = useCallback(
    (missionId, title) => {
      playSfx(sfxEnabled, 'mission')
      setGameState((prev) => {
        const already = prev.completedMissions.includes(missionId)
        const nextMissions = already ? prev.completedMissions : [...prev.completedMissions, missionId]
        showToast(
          'MISSION PASSED',
          title,
          already
            ? 'Verification replay passed · Codex entry confirmed.'
            : `+฿ 1.00M Bounty · Missions ${nextMissions.length}/3 Cleared`
        )
        return already ? prev : { ...prev, completedMissions: nextMissions }
      })
    },
    [sfxEnabled, showToast]
  )

  const handleEquipFromWheel = useCallback(
    (sys) => {
      playSfx(sfxEnabled, 'rune')
      handleSelectSystem(sys.id, sys.hasLiveDemo ? 'demo' : 'architecture', true)
    },
    [handleSelectSystem, sfxEnabled]
  )

  return (
    <div className="min-h-screen flex flex-col codex-glow">
      <TopNav
        theme={theme}
        progression={progression}
        sfxEnabled={sfxEnabled}
        onToggleTheme={toggleTheme}
        onToggleSfx={toggleSfx}
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenWheel={() => {
          playSfx(sfxEnabled, 'wheel')
          setWheelOpen(true)
        }}
      />

      <MissionToast toast={toast} onDismiss={() => setToast(null)} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-6">
        <HeroSection progression={progression} onSelectSystem={handleSelectSystem} />
        <PlayableWorld
          theme={theme}
          gameState={gameState}
          activeSystemId={selectedSystemId}
          onVisitZone={handleVisitZone}
          onCollectRelic={handleCollectRelic}
          onEnterZoneAction={handleEnterZoneAction}
          onOpenWheel={() => {
            playSfx(sfxEnabled, 'wheel')
            setWheelOpen(true)
          }}
          sfxEnabled={sfxEnabled}
          playSfx={playSfx}
        />
        <WorkSection
          selectedSystemId={selectedSystemId}
          workbenchTab={workbenchTab}
          completedMissions={gameState.completedMissions}
          onSelectSystem={handleSelectSystem}
          onTabChange={setWorkbenchTab}
          onMissionComplete={handleMissionComplete}
          sfxEnabled={sfxEnabled}
          playSfx={playSfx}
        />
        <ExperienceSection />
        <CredentialsSection progression={progression} onSelectSystem={handleSelectSystem} />
        <ContactFooter />
      </main>

      <RadialWheel
        open={wheelOpen}
        activeSystemId={selectedSystemId}
        onClose={() => setWheelOpen(false)}
        onEquipSystem={handleEquipFromWheel}
      />

      <CommandPalette
        open={paletteOpen}
        theme={theme}
        sfxEnabled={sfxEnabled}
        onClose={() => setPaletteOpen(false)}
        onInspectSystem={(id, tab) => handleSelectSystem(id, tab, true)}
        onToggleTheme={toggleTheme}
        onToggleSfx={toggleSfx}
        onOpenWheel={() => setWheelOpen(true)}
      />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PortfolioPage />} />
        <Route path="/projects" element={<PortfolioPage initialSection="work" />} />
        <Route path="/experience" element={<PortfolioPage initialSection="experience" />} />
        <Route path="/about" element={<PortfolioPage initialSection="credentials" />} />
        <Route path="/contact" element={<PortfolioPage initialSection="contact" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Analytics />
    </BrowserRouter>
  )
}
