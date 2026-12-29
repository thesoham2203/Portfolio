import React, { useMemo, useState } from 'react'
import story from '../data/story.json'
import Header from './Header'
import HeroWorkbench from './HeroWorkbench'
import LiveLab from './LiveLab'
import ProjectExplorer, { ProjectDossierDrawer } from './ProjectExplorer'
import ExperienceLedger from './ExperienceLedger'
import CvShelfAndFooter from './CvShelfAndFooter'
import AssistantDrawer from './AssistantDrawer'

export default function PortfolioHome() {
  const tracks = story.owner.cvTracks
  const [activeTrackId, setActiveTrackId] = useState(tracks[0].id)
  const [activeLabTab, setActiveLabTab] = useState(tracks[0].defaultSandbox)
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeSkill, setActiveSkill] = useState('')
  const [assistantOpen, setAssistantOpen] = useState(false)

  const activeTrack = useMemo(
    () => tracks.find((t) => t.id === activeTrackId) || tracks[0],
    [tracks, activeTrackId]
  )

  const handleSelectTrack = (id) => {
    setActiveTrackId(id)
    const next = tracks.find((t) => t.id === id)
    if (next?.defaultSandbox) {
      setActiveLabTab(next.defaultSandbox)
    }
  }

  const handleOpenLab = (tabId) => {
    if (tabId) setActiveLabTab(tabId)
    document.getElementById('lab')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleSelectSkill = (skill) => {
    setActiveSkill(skill)
    if (skill) {
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleOpenProjectById = (projectId) => {
    const found = story.projects.find((p) => p.id === projectId)
    if (found) setSelectedProject(found)
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-cobalt focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to selected work
      </a>

      <Header
        ownerName={story.owner.name}
        activeTrackLabel={activeTrack.label}
        onOpenAssistant={() => setAssistantOpen(true)}
      />

      <main>
        <HeroWorkbench
          owner={story.owner}
          tracks={tracks}
          activeTrack={activeTrack}
          onSelectTrack={handleSelectTrack}
          onOpenLab={handleOpenLab}
          onOpenAssistant={() => setAssistantOpen(true)}
        />

        <LiveLab activeTab={activeLabTab} onSelectTab={setActiveLabTab} />

        <ProjectExplorer
          projects={story.projects}
          activeTrack={activeTrack}
          activeSkill={activeSkill}
          onClearSkill={() => setActiveSkill('')}
          onSelectProject={setSelectedProject}
          onOpenLab={handleOpenLab}
        />

        <ExperienceLedger
          experience={story.experience}
          education={story.education}
          awards={story.awards}
          leadership={story.leadership}
          skills={story.skills}
          activeTrack={activeTrack}
          activeSkill={activeSkill}
          onSelectSkill={handleSelectSkill}
          onOpenProjectById={handleOpenProjectById}
        />

        <CvShelfAndFooter
          owner={story.owner}
          tracks={tracks}
          activeTrack={activeTrack}
          onSelectTrack={handleSelectTrack}
          onOpenAssistant={() => setAssistantOpen(true)}
        />
      </main>

      <ProjectDossierDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenLab={handleOpenLab}
      />

      <AssistantDrawer
        isOpen={assistantOpen}
        onClose={() => setAssistantOpen(false)}
        activeTrack={activeTrack}
      />
    </div>
  )
}
