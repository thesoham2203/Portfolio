import React, { useEffect, useMemo, useState } from 'react'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'backend', label: 'Backend' },
  { id: 'ai', label: 'AI & LLM' },
  { id: 'security', label: 'Security' },
  { id: 'data', label: 'Data & Quant' },
  { id: 'vision', label: 'Vision & Edge' }
]

export function ProjectDossierDrawer({ project, onClose, onOpenLab }) {
  const [stepIdx, setStepIdx] = useState(0)

  useEffect(() => {
    setStepIdx(0)
  }, [project?.id])

  useEffect(() => {
    if (!project) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [project, onClose])

  if (!project) return null

  const activeStep = project.flowSteps?.[stepIdx] || null

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
    >
      <button
        type="button"
        aria-label="Close architecture dossier"
        onClick={onClose}
        className="absolute inset-0 bg-ink/40 backdrop-blur-[2px] animate-backdrop-in"
      />

      <div className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-bench border-l border-line shadow-2xl animate-drawer-in">
        {/* Drawer Header */}
        <div className="flex items-start justify-between gap-4 border-b border-line bg-paper px-6 py-5">
          <div>
            <p className="text-xs font-semibold text-cobalt">{project.domain} · {project.period}</p>
            <h3 id="dossier-title" className="mt-1 text-2xl font-extrabold tracking-[-0.03em] text-ink">
              {project.name}
            </h3>
            <p className="mt-1 text-xs font-medium text-slate">{project.proofBadge}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line bg-bench text-ink hover:border-cobalt hover:text-cobalt transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 space-y-6 overflow-y-auto thin-scroll px-6 py-6">
          <p className="max-w-[64ch] text-base leading-relaxed text-ink">{project.summary}</p>

          <div className="flex flex-wrap gap-2">
            {project.sandboxId && (
              <button
                type="button"
                onClick={() => {
                  onClose()
                  onOpenLab(project.sandboxId)
                }}
                className="rounded-md bg-cobalt px-4 py-2 text-sm font-semibold text-white hover:bg-cobalt-deep transition-colors"
              >
                Open in live lab
              </button>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-line bg-paper px-4 py-2 text-sm font-semibold text-ink hover:border-cobalt hover:text-cobalt transition-colors"
            >
              View source on GitHub
            </a>
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-line bg-paper px-4 py-2 text-sm font-semibold text-ink hover:border-cobalt hover:text-cobalt transition-colors"
              >
                Watch demo
              </a>
            )}
            {project.secondaryUrl && (
              <a
                href={project.secondaryUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-line bg-paper px-4 py-2 text-sm font-semibold text-slate hover:border-cobalt hover:text-cobalt transition-colors"
              >
                Companion repo
              </a>
            )}
          </div>

          {/* Interactive 4-Stage Pipeline Stepper */}
          {project.flowSteps && project.flowSteps.length > 0 && (
            <section className="space-y-3 border-t border-line pt-5">
              <h4 className="text-sm font-bold text-ink">Architecture pipeline (select a stage)</h4>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {project.flowSteps.map((step, i) => {
                  const selected = i === stepIdx
                  return (
                    <button
                      key={step.step}
                      type="button"
                      onClick={() => setStepIdx(i)}
                      aria-pressed={selected}
                      className={`rounded-lg border p-2.5 text-left transition-colors ${
                        selected
                          ? 'border-cobalt bg-cobalt-wash/70 text-ink'
                          : 'border-line bg-paper text-slate hover:border-cobalt/50'
                      }`}
                    >
                      <span className={`font-mono text-[11px] font-bold ${selected ? 'text-cobalt' : 'text-slate'}`}>
                        {step.step}
                      </span>
                      <span className="mt-1 block text-xs font-semibold leading-snug text-ink">
                        {step.label}
                      </span>
                    </button>
                  )
                })}
              </div>

              {activeStep && (
                <div key={activeStep.step} className="rounded-lg border border-line bg-paper p-4 space-y-2 animate-panel-in">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-ink">{activeStep.label}</span>
                    <span className="font-mono text-[11px] font-semibold text-cobalt">{activeStep.endpoint}</span>
                  </div>
                  <p className="text-xs font-medium text-slate">Layer stack: {activeStep.tech}</p>
                  <p className="text-sm leading-relaxed text-ink">{activeStep.detail}</p>
                </div>
              )}
            </section>
          )}

          {/* Threat & Countermeasure Trade-offs */}
          {project.tradeOffs && project.tradeOffs.length > 0 && (
            <section className="space-y-3 border-t border-line pt-5">
              <h4 className="text-sm font-bold text-ink">Threat model & design trade-offs</h4>
              <div className="space-y-3">
                {project.tradeOffs.map((t, idx) => (
                  <div key={idx} className="rounded-lg border border-line bg-paper p-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <p className="text-[11px] font-semibold text-crimson">Risk / failure mode</p>
                      <p className="mt-1 text-xs leading-relaxed text-ink">{t.threat}</p>
                    </div>
                    <div className="sm:border-l sm:border-line sm:pl-3">
                      <p className="text-[11px] font-semibold text-verified">Enforced countermeasure</p>
                      <p className="mt-1 text-xs leading-relaxed text-ink">{t.countermeasure}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Security & Audit Spec */}
          {project.securitySpec && (
            <section className="space-y-2.5 border-t border-line pt-5">
              <h4 className="text-sm font-bold text-ink">Verification & controls</h4>
              <dl className="grid grid-cols-1 gap-2 rounded-lg border border-line bg-paper p-4 text-xs">
                <div>
                  <dt className="text-slate">Controls</dt>
                  <dd className="mt-0.5 font-mono text-ink">{project.securitySpec.controls}</dd>
                </div>
                <div className="border-t border-line pt-2">
                  <dt className="text-slate">Standards / Guarantees</dt>
                  <dd className="mt-0.5 font-medium text-ink">{project.securitySpec.compliance}</dd>
                </div>
                <div className="border-t border-line pt-2">
                  <dt className="text-slate">Audit / Tests</dt>
                  <dd className="mt-0.5 font-medium text-verified">{project.securitySpec.audit}</dd>
                </div>
              </dl>
            </section>
          )}

          {/* Full Stack */}
          <section className="border-t border-line pt-5">
            <h4 className="mb-2 text-sm font-bold text-ink">Technologies used</h4>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span key={tech} className="rounded-md border border-line bg-paper px-2.5 py-1 text-xs font-medium text-ink">
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default function ProjectExplorer({
  projects,
  activeTrack,
  activeSkill,
  onClearSkill,
  onSelectProject,
  onOpenLab
}) {
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')

  const orderedProjects = useMemo(() => {
    const featuredSet = new Set(activeTrack.featuredProjectIds || [])
    const q = query.trim().toLowerCase()

    return [...projects]
      .filter((p) => {
        if (filter !== 'all' && !(p.categories || []).includes(filter)) return false
        if (activeSkill) {
          const hit = p.stack.some((s) => s.toLowerCase().includes(activeSkill.toLowerCase())) ||
            p.summary.toLowerCase().includes(activeSkill.toLowerCase())
          if (!hit) return false
        }
        if (q) {
          const hay = `${p.name} ${p.domain} ${p.summary} ${p.proofBadge} ${p.stack.join(' ')}`.toLowerCase()
          if (!hay.includes(q)) return false
        }
        return true
      })
      .sort((a, b) => {
        const aFeat = featuredSet.has(a.id) ? 0 : 1
        const bFeat = featuredSet.has(b.id) ? 0 : 1
        if (aFeat !== bFeat) return aFeat - bFeat
        if (aFeat === 0) {
          return (activeTrack.featuredProjectIds || []).indexOf(a.id) - (activeTrack.featuredProjectIds || []).indexOf(b.id)
        }
        return 0
      })
  }, [projects, activeTrack, filter, activeSkill, query])

  const featuredIds = new Set(activeTrack.featuredProjectIds || [])
  const spotlighted = orderedProjects.filter((p) => featuredIds.has(p.id) && filter === 'all' && !query && !activeSkill)
  const rest = orderedProjects.filter((p) => !spotlighted.includes(p))

  return (
    <section id="work" className="border-b border-line bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
              Selected engineering work
            </h2>
            <p className="mt-2 max-w-[62ch] text-base text-slate">
              Ordered for the <span className="font-semibold text-cobalt">{activeTrack.label}</span> lens. Select any project to inspect its pipeline, trade-offs, and verification checks.
            </p>
          </div>
          <p className="text-sm font-medium text-slate">
            {orderedProjects.length} of {projects.length} shown
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter projects by domain">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={filter === f.id}
                className={`min-h-[36px] rounded-md border px-3 py-1 text-xs font-semibold transition-colors ${
                  filter === f.id
                    ? 'border-cobalt bg-cobalt text-white'
                    : 'border-line bg-bench text-ink hover:border-cobalt/50'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {activeSkill && (
              <button
                type="button"
                onClick={onClearSkill}
                className="inline-flex items-center gap-1.5 rounded-md bg-cobalt-wash px-3 py-1.5 text-xs font-semibold text-cobalt-deep hover:bg-cobalt hover:text-white transition-colors"
              >
                <span>Skill: {activeSkill}</span>
                <span aria-hidden="true">×</span>
              </button>
            )}
            <label htmlFor="project-search" className="sr-only">
              Search projects or stack
            </label>
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search stack or project..."
              className="w-full rounded-md border border-line bg-bench px-3.5 py-2 text-sm text-ink placeholder:text-slate/70 focus:border-cobalt focus:outline-none md:w-64"
            />
          </div>
        </div>

        {orderedProjects.length === 0 ? (
          <div className="mt-8 rounded-xl border border-line bg-bench p-8 text-center">
            <p className="text-base font-semibold text-ink">No projects match that filter.</p>
            <button
              type="button"
              onClick={() => {
                setFilter('all')
                setQuery('')
                onClearSkill()
              }}
              className="mt-3 rounded-md bg-cobalt px-4 py-2 text-sm font-semibold text-white hover:bg-cobalt-deep"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-8 space-y-8">
            {/* Spotlighted Flagships for Active Lens — asymmetric 2-column feature layout */}
            {spotlighted.length > 0 && (
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {spotlighted.map((p, idx) => (
                  <article
                    key={p.id}
                    className={`flex flex-col justify-between rounded-xl border border-line bg-bench p-6 transition-colors hover:border-cobalt/60 ${
                      idx === 0 ? 'lg:row-span-2 lg:p-7 shadow-[inset_3px_0_0_#1338BE]' : ''
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-cobalt">{p.domain}</span>
                        <span className="text-slate">{p.period}</span>
                      </div>

                      <h3 className={`mt-2 font-extrabold tracking-[-0.03em] text-ink ${idx === 0 ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>
                        <button
                          type="button"
                          onClick={() => onSelectProject(p)}
                          className="text-left hover:text-cobalt transition-colors"
                        >
                          {p.name}
                        </button>
                      </h3>

                      <p className="mt-1.5 text-xs font-semibold text-verified">{p.proofBadge}</p>

                      <p className={`mt-3 leading-relaxed text-slate ${idx === 0 ? 'text-base' : 'text-sm'}`}>
                        {p.summary}
                      </p>

                      {idx === 0 && p.flowSteps?.length > 0 && (
                        <ol className="mt-5 grid grid-cols-2 gap-2 border-t border-line pt-4">
                          {p.flowSteps.map((st) => (
                            <li key={st.step} className="rounded-md bg-paper p-2.5">
                              <span className="font-mono text-[11px] font-bold text-cobalt">{st.step}</span>
                              <span className="mt-0.5 block text-xs font-semibold text-ink">{st.label}</span>
                            </li>
                          ))}
                        </ol>
                      )}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {p.stack.slice(0, idx === 0 ? 6 : 4).map((tech) => (
                          <span key={tech} className="rounded bg-paper px-2 py-0.5 text-[11px] font-medium text-ink border border-line">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-3">
                        {p.sandboxId && (
                          <button
                            type="button"
                            onClick={() => onOpenLab(p.sandboxId)}
                            className="text-xs font-semibold text-verified hover:underline"
                          >
                            Try live
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onSelectProject(p)}
                          className="text-xs font-semibold text-cobalt hover:underline"
                        >
                          Inspect architecture
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Compact Interactive Archive Ledger (not identical boxy cards!) */}
            {rest.length > 0 && (
              <div className="overflow-hidden rounded-xl border border-line bg-bench">
                <div className="hidden grid-cols-12 gap-4 border-b border-line bg-paper px-5 py-2.5 text-xs font-semibold text-slate md:grid">
                  <div className="col-span-4">Project</div>
                  <div className="col-span-3">Domain & proof</div>
                  <div className="col-span-3">Key stack</div>
                  <div className="col-span-2 text-right">Action</div>
                </div>
                <ul className="divide-y divide-line">
                  {rest.map((p) => (
                    <li
                      key={p.id}
                      className="grid grid-cols-1 gap-2 px-5 py-4 hover:bg-paper/70 transition-colors md:grid-cols-12 md:items-center md:gap-4"
                    >
                      <div className="md:col-span-4">
                        <button
                          type="button"
                          onClick={() => onSelectProject(p)}
                          className="text-left text-base font-bold text-ink hover:text-cobalt transition-colors"
                        >
                          {p.name}
                        </button>
                        <p className="mt-0.5 text-xs text-slate line-clamp-1">{p.summary}</p>
                      </div>
                      <div className="md:col-span-3">
                        <span className="text-xs font-semibold text-cobalt">{p.domain}</span>
                        <span className="block text-xs text-slate">{p.period}</span>
                      </div>
                      <div className="flex flex-wrap gap-1 md:col-span-3">
                        {p.stack.slice(0, 3).map((tech) => (
                          <span key={tech} className="rounded bg-paper border border-line px-2 py-0.5 text-[11px] font-medium text-ink">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-3 md:col-span-2 md:justify-end">
                        {p.sandboxId && (
                          <button
                            type="button"
                            onClick={() => onOpenLab(p.sandboxId)}
                            className="text-xs font-semibold text-verified hover:underline"
                          >
                            Live lab
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onSelectProject(p)}
                          className="text-xs font-semibold text-cobalt hover:underline"
                        >
                          Open dossier
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
