import React, { useEffect, useMemo, useState } from 'react'
import { PROFILE, PROJECT_CATEGORIES, SYSTEMS } from '../data/portfolioData'
import { getAccent } from '../utils/accentStyles'
import { SYSTEM_GAME_META } from '../utils/gameState'
import BentoDiagram from './BentoDiagram'
import { Icon } from './Icons'
import LiveDemoRunner from './LiveDemoRunner'

export default function WorkSection({
  selectedSystemId,
  workbenchTab,
  completedMissions = [],
  onSelectSystem,
  onTabChange,
  onMissionComplete,
  sfxEnabled,
  playSfx
}) {
  const [category, setCategory] = useState('all')
  const [activeStepIdx, setActiveStepIdx] = useState(0)

  const featuredSystems = useMemo(() => SYSTEMS.filter((s) => s.featured), [])
  const secondarySystems = useMemo(() => SYSTEMS.filter((s) => !s.featured), [])

  const railSystems = useMemo(() => {
    if (category === 'all') {
      const selectedIsSecondary = secondarySystems.some((s) => s.id === selectedSystemId)
      if (selectedIsSecondary) {
        const picked = secondarySystems.find((s) => s.id === selectedSystemId)
        return picked ? [picked, ...featuredSystems] : featuredSystems
      }
      return featuredSystems
    }
    return SYSTEMS.filter((s) => s.category === category)
  }, [category, featuredSystems, secondarySystems, selectedSystemId])

  const activeSystem = useMemo(
    () => SYSTEMS.find((s) => s.id === selectedSystemId) || featuredSystems[0],
    [selectedSystemId, featuredSystems]
  )

  useEffect(() => {
    setActiveStepIdx(0)
  }, [activeSystem.id])

  const handleCategoryChange = (nextCategory) => {
    setCategory(nextCategory)
    playSfx(sfxEnabled, 'click')
    const nextList =
      nextCategory === 'all'
        ? featuredSystems
        : SYSTEMS.filter((s) => s.category === nextCategory)
    if (nextList.length > 0 && !nextList.some((s) => s.id === activeSystem.id)) {
      onSelectSystem(nextList[0].id, 'architecture', false)
    }
  }

  const accent = getAccent(activeSystem.category)
  const gameMeta = SYSTEM_GAME_META[activeSystem.id] || { stars: 4, codename: 'OP-SYS', rune: 'ᛟ' }
  const activeStep = activeSystem.flowSteps[activeStepIdx] || activeSystem.flowSteps[0]
  const showDemo = activeSystem.hasLiveDemo && workbenchTab === 'demo'
  const missionCleared =
    activeSystem.sandboxId && completedMissions.includes(activeSystem.sandboxId)

  return (
    <section id="work" className="py-12 border-b hairline scroll-mt-16 space-y-10">
      {/* Header + Domain Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="text-xs font-mono uppercase tracking-wider ink-gold">
            System Codex & Heist Board
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold tracking-tight ink-primary">
            Equipped Arsenal & Missions
          </h2>
          <p className="text-sm ink-secondary max-w-2xl">
            Inspect any system’s 4 Runic pipeline slots, Threat-to-Countermeasure trade-offs, and launch scored live missions directly in the browser.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 shrink-0" role="group" aria-label="Filter projects by domain">
          {PROJECT_CATEGORIES.map((cat) => {
            const active = category === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                  active
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 border-amber-500 font-bold shadow-sm'
                    : 'surface-card hairline ink-secondary hover:ink-primary'
                }`}
              >
                {cat.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Part A: 2-Column God of War Codex + GTA Heist Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Mobile Horizontal Selector (< lg) */}
        <div className="lg:hidden flex gap-2 overflow-x-auto pb-1">
          {railSystems.map((sys) => {
            const selected = sys.id === activeSystem.id
            const sysAccent = getAccent(sys.category)
            const cleared = sys.sandboxId && completedMissions.includes(sys.sandboxId)
            return (
              <button
                key={sys.id}
                type="button"
                onClick={() => {
                  playSfx(sfxEnabled, 'click')
                  onSelectSystem(sys.id, 'architecture', false)
                }}
                className={`shrink-0 px-3 py-2 rounded-xl border text-left transition-all flex items-center gap-2 ${
                  selected ? `${sysAccent.activeBorder} ${sysAccent.glow}` : 'hairline surface-card'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${sysAccent.dot}`} />
                <span className="text-xs font-semibold ink-primary whitespace-nowrap">
                  {sys.name}
                </span>
                {cleared && <span className="text-[10px] font-mono text-emerald-400">✓</span>}
              </button>
            )
          })}
        </div>

        {/* Desktop Left Rail ("Equipped Arsenal") */}
        <div className="hidden lg:flex lg:col-span-4 flex-col gap-2">
          {railSystems.map((sys) => {
            const selected = sys.id === activeSystem.id
            const sysAccent = getAccent(sys.category)
            const sysMeta = SYSTEM_GAME_META[sys.id] || { stars: 4, rune: 'ᛟ' }
            const cleared = sys.sandboxId && completedMissions.includes(sys.sandboxId)
            return (
              <button
                key={sys.id}
                type="button"
                onClick={() => {
                  playSfx(sfxEnabled, 'click')
                  onSelectSystem(sys.id, 'architecture', false)
                }}
                className={`w-full text-left rounded-xl border p-3.5 rune-bevel transition-all ${
                  selected
                    ? `${sysAccent.activeBorder} ${sysAccent.glow}`
                    : 'hairline surface-card hover:hairline-strong'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="w-6 h-6 rounded-md border hairline surface-subtle flex items-center justify-center font-display text-xs font-bold shrink-0"
                      style={{ color: sysAccent.hex }}
                    >
                      {sysMeta.rune}
                    </span>
                    <span className="text-sm font-display font-bold ink-primary truncate">
                      {sys.name}
                    </span>
                  </div>

                  {sys.hasLiveDemo ? (
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-mono border shrink-0 ${
                        cleared
                          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
                          : 'bg-amber-500/15 ink-gold border-amber-500/35'
                      }`}
                    >
                      {cleared ? 'Passed ✓' : 'Mission'}
                    </span>
                  ) : (
                    <span className="text-[10px] font-mono ink-gold shrink-0">
                      {'★'.repeat(sysMeta.stars)}
                    </span>
                  )}
                </div>

                <div className="text-[11px] font-mono ink-muted mt-1.5 truncate pl-8">
                  {sys.domain} · {sys.period}
                </div>
              </button>
            )
          })}
        </div>

        {/* Right Stage: Mission Briefing & Runic Blueprint */}
        <div className="lg:col-span-8 rounded-2xl border hairline-strong surface-card codex-frame overflow-hidden">
          <div className="p-5 sm:p-6 border-b hairline space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`px-2 py-0.5 rounded-md text-[11px] font-mono border ${accent.badge}`}>
                    {activeSystem.domain}
                  </span>
                  <span className="text-[11px] font-mono ink-gold">
                    {gameMeta.codename} · {'★'.repeat(gameMeta.stars)}
                    {'☆'.repeat(5 - gameMeta.stars)}
                  </span>
                  <span className="text-xs font-mono ink-muted">{activeSystem.period}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-display font-bold ink-primary">
                  {activeSystem.name}
                </h3>
                <p className="text-xs font-mono text-emerald-700 dark:text-emerald-400">
                  {activeSystem.proofBadge}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <a
                  href={activeSystem.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border hairline surface-subtle text-xs font-medium ink-primary hover:hairline-strong transition-colors"
                >
                  <Icon name="github" className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                {activeSystem.secondaryUrl && (
                  <a
                    href={activeSystem.secondaryUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border hairline surface-subtle text-xs font-medium ink-secondary hover:ink-primary transition-colors"
                  >
                    <Icon name="external" className="w-3.5 h-3.5" />
                    <span>Companion</span>
                  </a>
                )}
                {activeSystem.demoUrl && (
                  <a
                    href={activeSystem.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border hairline surface-subtle text-xs font-medium ink-secondary hover:ink-primary transition-colors"
                  >
                    <Icon name="external" className="w-3.5 h-3.5" />
                    <span>Video</span>
                  </a>
                )}
              </div>
            </div>

            <p className="text-sm leading-relaxed ink-secondary">{activeSystem.summary}</p>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap gap-1.5">
                {activeSystem.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded-md text-[11px] font-mono border hairline surface-subtle ink-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {activeSystem.hasLiveDemo && (
                <div className="inline-flex rounded-lg border hairline-strong surface-subtle p-1 gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      playSfx(sfxEnabled, 'click')
                      onTabChange('architecture')
                    }}
                    className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                      !showDemo
                        ? 'surface-card-solid border hairline-strong ink-primary shadow-sm'
                        : 'ink-secondary hover:ink-primary'
                    }`}
                  >
                    Blueprint & Runes
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playSfx(sfxEnabled, 'rune')
                      onTabChange('demo')
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-hud font-bold uppercase tracking-wider transition-colors ${
                      showDemo
                        ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-sm'
                        : 'ink-gold hover:bg-amber-500/15'
                    }`}
                  >
                    <Icon name="play" className="w-3 h-3" />
                    <span>{missionCleared ? 'Mission Passed ✓' : 'Play Mission'}</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Stage Body */}
          <div className="p-5 sm:p-6 space-y-6">
            {showDemo ? (
              <LiveDemoRunner
                sandboxId={activeSystem.sandboxId}
                completedMissions={completedMissions}
                onMissionComplete={onMissionComplete}
                sfxEnabled={sfxEnabled}
                playSfx={playSfx}
              />
            ) : (
              <>
                {/* 1. 4 Runic Pipeline Slots */}
                <div className="rounded-xl border hairline surface-subtle p-4 space-y-3 blueprint-dots">
                  <div className="flex items-center justify-between text-[11px] font-mono ink-muted">
                    <span className="ink-gold">RUNIC PIPELINE SLOTS (CLICK NODE TO INSPECT)</span>
                    <span>
                      Slot {activeStepIdx + 1}/{activeSystem.flowSteps.length}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
                    {activeSystem.flowSteps.map((step, idx) => {
                      const isActive = idx === activeStepIdx
                      return (
                        <button
                          key={step.step}
                          type="button"
                          onClick={() => {
                            setActiveStepIdx(idx)
                            playSfx(sfxEnabled, 'rune')
                          }}
                          className={`text-left rounded-xl border p-3 rune-bevel transition-all relative ${
                            isActive
                              ? `${accent.activeBorder} ${accent.glow}`
                              : 'hairline surface-card-solid hover:hairline-strong'
                          }`}
                        >
                          <div className="flex items-center justify-between text-[11px] font-mono">
                            <span className={isActive ? `${accent.text} font-bold` : 'ink-gold'}>
                              [{step.step}]
                            </span>
                            {idx < activeSystem.flowSteps.length - 1 && (
                              <span className="hidden md:inline ink-muted">→</span>
                            )}
                          </div>
                          <div className="text-xs font-semibold ink-primary mt-1 leading-snug">
                            {step.label}
                          </div>
                          <div className="text-[10px] font-mono ink-muted mt-1 truncate">
                            {step.tech}
                          </div>
                        </button>
                      )
                    })}
                  </div>

                  {activeStep && (
                    <div className="rounded-lg border hairline-strong surface-card-solid p-3.5 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold ink-primary">
                          Rune {activeStep.step} · {activeStep.label}
                        </span>
                        <code className="text-[11px] font-mono px-2 py-0.5 rounded surface-subtle border hairline ink-gold">
                          {activeStep.endpoint}
                        </code>
                      </div>
                      <p className="text-xs sm:text-[13px] leading-relaxed ink-secondary">
                        {activeStep.detail}
                      </p>
                    </div>
                  )}
                </div>

                {/* 2. Heist Plan: Obstacle -> Countermeasure */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {activeSystem.tradeOffs.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border hairline surface-subtle p-4 space-y-2.5"
                    >
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-rose-600 dark:text-rose-400">
                          Threat / Obstacle
                        </span>
                        <p className="text-xs leading-relaxed ink-secondary mt-0.5">
                          {item.problem}
                        </p>
                      </div>
                      <div className="pt-2 border-t hairline">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                          Architectural Countermeasure
                        </span>
                        <p className="text-xs leading-relaxed ink-primary mt-0.5">
                          {item.decision}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* 3. Repo Map & Containment Spec */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  <div className="rounded-xl border hairline surface-subtle p-4 space-y-2">
                    <div className="text-[11px] font-mono uppercase tracking-wider ink-muted">
                      Repository Layout
                    </div>
                    <div className="space-y-1.5 font-mono text-[11px]">
                      {activeSystem.moduleTree.map((line) => {
                        const [pathPart, ...commentParts] = line.split('#')
                        const comment = commentParts.join('#').trim()
                        return (
                          <div key={line} className="flex flex-wrap items-baseline gap-x-2">
                            <span className="ink-primary font-medium">{pathPart.trim()}</span>
                            {comment && <span className="ink-muted text-[10px]"># {comment}</span>}
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  <div className="rounded-xl border hairline surface-subtle p-4 space-y-2">
                    <div className="text-[11px] font-mono uppercase tracking-wider ink-muted flex items-center gap-1.5">
                      <Icon name="shield" className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Containment & Trust Spec</span>
                    </div>
                    <dl className="space-y-1.5 text-xs">
                      <div>
                        <dt className="font-mono text-[10px] uppercase ink-muted">Controls</dt>
                        <dd className="ink-secondary">{activeSystem.securitySpec.encryption}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[10px] uppercase ink-muted">Boundary</dt>
                        <dd className="ink-secondary">{activeSystem.securitySpec.boundary}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[10px] uppercase ink-muted">Auditability</dt>
                        <dd className="ink-secondary">{activeSystem.securitySpec.audit}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Part B: The Grand Fleet Archive (3x2 Bento Grid) */}
      <div className="space-y-4 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base sm:text-lg font-display font-bold ink-primary">
              The Grand Fleet Archive — Specialized AI & Edge Systems
            </h3>
            <p className="text-xs ink-muted">
              Click any territory card to equip its pipeline and trade-offs into the Codex above.
            </p>
          </div>
          <span className="text-xs font-mono ink-gold">{secondarySystems.length} systems</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {secondarySystems.map((sys) => {
            const sysAccent = getAccent(sys.category)
            const isLoaded = sys.id === activeSystem.id
            return (
              <div
                key={sys.id}
                className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-4 rune-bevel transition-all ${
                  isLoaded
                    ? `${sysAccent.activeBorder} ${sysAccent.glow}`
                    : 'hairline surface-card hover:hairline-strong'
                }`}
              >
                <div className="space-y-3">
                  <BentoDiagram system={sys} />

                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono border ${sysAccent.badge}`}>
                        {sys.domain}
                      </span>
                      <span className="text-[11px] font-mono ink-muted">{sys.period}</span>
                    </div>
                    <h4 className="text-base font-display font-bold ink-primary pt-1">
                      {sys.name}
                    </h4>
                    <p className="text-xs leading-relaxed ink-secondary line-clamp-3">
                      {sys.summary}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t hairline">
                  <button
                    type="button"
                    onClick={() => {
                      playSfx(sfxEnabled, 'click')
                      onSelectSystem(sys.id, 'architecture', true)
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium ink-gold hover:underline"
                  >
                    <span>Equip in Codex</span>
                    <Icon name="arrowRight" className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={sys.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${sys.name} repository`}
                    className="inline-flex items-center gap-1 text-xs font-mono ink-muted hover:ink-primary"
                  >
                    <Icon name="github" className="w-3.5 h-3.5" />
                    <span>Repo</span>
                  </a>
                </div>
              </div>
            )
          })}

          {/* Balanced 6th Card: Full GitHub Fleet */}
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl border border-dashed hairline-strong surface-subtle p-4 sm:p-5 flex flex-col justify-between gap-4 hover:surface-card transition-colors group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded-md text-[10px] font-mono border hairline surface-card ink-gold">
                  31 Public Repositories
                </span>
                <Icon name="external" className="w-4 h-4 ink-muted group-hover:ink-primary" />
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-display font-bold ink-primary">
                  More Open-Source Fleet
                </h4>
                <p className="text-xs leading-relaxed ink-secondary">
                  Includes FinWise-Teen (Next.js), AI Smart Irrigation (IoT + ML), ISL-Recognition, GestureGuru Flutter, and Construction Chain Portal.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 pt-2 border-t hairline text-xs font-medium ink-gold">
              <Icon name="github" className="w-3.5 h-3.5" />
              <span>Browse github.com/{PROFILE.handle}</span>
              <Icon name="arrowRight" className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
