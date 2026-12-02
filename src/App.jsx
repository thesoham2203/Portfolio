import React, { useCallback, useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useSearchParams } from 'react-router-dom'
import CommandPalette from './components/CommandPalette'
import ContactFooter from './components/ContactFooter'
import CredentialsSection from './components/CredentialsSection'
import ExperienceSection from './components/ExperienceSection'
import HeroSection from './components/HeroSection'
import TopNav from './components/TopNav'
import WorkSection from './components/WorkSection'
import { SYSTEMS } from './data/portfolioData'

function PortfolioPage({ initialSection }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const queryProject = searchParams.get('project')
  const validQueryProject = SYSTEMS.some((s) => s.id === queryProject) ? queryProject : null

  const [selectedSystemId, setSelectedSystemId] = useState(validQueryProject || 'policyvault')
  const [workbenchTab, setWorkbenchTab] = useState('architecture')
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') === 'light' ? 'light' : 'dark'
    } catch {
      return 'dark'
    }
  })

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
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }, [])

  const handleSelectSystem = useCallback(
    (systemId, tab = 'architecture', shouldScroll = false) => {
      setSelectedSystemId(systemId)
      setWorkbenchTab(tab)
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

  return (
    <div className="min-h-screen flex flex-col twilight-glow">
      <TopNav
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-6">
        <HeroSection onSelectSystem={handleSelectSystem} />
        <WorkSection
          selectedSystemId={selectedSystemId}
          workbenchTab={workbenchTab}
          onSelectSystem={handleSelectSystem}
          onTabChange={setWorkbenchTab}
        />
        <ExperienceSection />
        <CredentialsSection onSelectSystem={handleSelectSystem} />
        <ContactFooter />
      </main>

      <CommandPalette
        open={paletteOpen}
        theme={theme}
        onClose={() => setPaletteOpen(false)}
        onInspectSystem={(id, tab) => handleSelectSystem(id, tab, true)}
        onToggleTheme={toggleTheme}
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
    </BrowserRouter>
  )
}
