import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { PROJECT_DIFFS } from '../ledger/diffs'
import InlineSandbox from '../ledger/InlineSandboxes'
import { getFolioMeta } from './folioMeta'
import FolioPlateSvg from './FolioPlateSvg'
import DiffCurtain from './DiffCurtain'

function findMatchingCv(project, cvTracks = []) {
  const cats = project.categories || []
  if (cats.includes('security')) return cvTracks.find((t) => t.id === 'security') || cvTracks[0]
  if (cats.includes('data')) return cvTracks.find((t) => t.id === 'data') || cvTracks[0]
  if (cats.includes('ai')) return cvTracks.find((t) => t.id === 'ai') || cvTracks[0]
  if (cats.includes('backend')) return cvTracks.find((t) => t.id === 'backend') || cvTracks[0]
  return cvTracks[0]
}

export default function FolioSpread({
  projectId,
  focusLab = false,
  originRect = null,
  projects,
  cvTracks,
  reducedMotion,
  onClose,
  onNavigate
}) {
  const idx = Math.max(
    0,
    projects.findIndex((p) => p.id === projectId)
  )
  const project = projects[idx]
  const meta = getFolioMeta(project)
  const diffs = PROJECT_DIFFS[project.id] || []
  const prevProject = idx > 0 ? projects[idx - 1] : null
  const nextProject = idx < projects.length - 1 ? projects[idx + 1] : null
  const matchingCv = findMatchingCv(project, cvTracks)

  const [tab, setTab] = useState('what') // 'what' | 'caveat'
  const [stepIdx, setStepIdx] = useState(0)

  const sheetRef = useRef(null)
  const labRef = useRef(null)
  const bodyScrollRef = useRef(null)
  const closeBtnRef = useRef(null)

  // Reset internal tabs when navigating between folios
  useEffect(() => {
    setTab('what')
    setStepIdx(0)
    if (bodyScrollRef.current) bodyScrollRef.current.scrollTop = 0
  }, [projectId])

  // Focus management & Escape/arrow shortcuts
  useEffect(() => {
    closeBtnRef.current?.focus({ preventScroll: true })
    const onKey = (e) => {
      const tag = e.target?.tagName
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT'
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (!typing && e.key === 'ArrowRight' && nextProject) {
        onNavigate(nextProject.id)
      } else if (!typing && e.key === 'ArrowLeft' && prevProject) {
        onNavigate(prevProject.id)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onNavigate, prevProject, nextProject])

  // Physical unfold animation from active cover's exact bounding box
  useLayoutEffect(() => {
    if (reducedMotion || !originRect || !sheetRef.current) return
    const el = sheetRef.current
    const vw = window.innerWidth
    const vh = window.innerHeight
    const sx = Math.max(0.18, originRect.width / vw)
    const sy = Math.max(0.24, originRect.height / vh)
    const dx = originRect.left + originRect.width / 2 - vw / 2
    const dy = originRect.top + originRect.height / 2 - vh / 2

    el.animate(
      [
        {
          transform: `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy}) rotateY(10deg)`,
          opacity: 0.92
        },
        {
          transform: 'translate3d(0px, 0px, 0) scale(1, 1) rotateY(0deg)',
          opacity: 1
        }
      ],
      {
        duration: 380,
        easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
        fill: 'both'
      }
    )
    // Run only once on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Optional scroll into interactive lab when opened via "Try live lab"
  useEffect(() => {
    if (!focusLab || !labRef.current) return
    const timer = setTimeout(() => {
      labRef.current?.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' })
    }, 320)
    return () => clearTimeout(timer)
  }, [focusLab, projectId, reducedMotion])

  const paddedNum = String(idx + 1).padStart(2, '0')
  const cloth = `var(${meta.clothVar})`

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-sheet text-ink"
      role="dialog"
      aria-modal="true"
      aria-labelledby="folio-spread-title"
      ref={sheetRef}
      style={{ transformOrigin: 'center center' }}
    >
      {/* Top cloth binding edge */}
      <div className="h-[5px] shrink-0" style={{ backgroundColor: cloth }} aria-hidden="true" />

      {/* Spread Header */}
      <header className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-rule px-5 sm:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-[3px] border border-[var(--rule-strong)] px-3 text-xs font-medium text-ink hover:border-accent hover:text-accent transition-colors"
          >
            <span aria-hidden="true">←</span>
            <span>Rack</span>
          </button>

          <span className="hidden font-mono text-xs tabular-nums text-muted sm:inline">
            NO. {paddedNum} / {String(projects.length).padStart(2, '0')}
          </span>
          <span className="hidden h-4 w-px bg-rule sm:inline-block" aria-hidden="true" />
          <span className="truncate text-xs text-muted">{project.domain}</span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden min-h-[38px] items-center rounded-[3px] border border-accent bg-accent px-3.5 text-xs font-medium text-accent-ink hover:opacity-90 sm:inline-flex"
            >
              View repo ↗
            </a>
          ) : (
            <span className="hidden rounded-[3px] border border-[var(--seal)]/45 bg-seal-wash px-2.5 py-1.5 font-mono text-[11px] text-seal sm:inline-block">
              Private · summary only
            </span>
          )}

          <button
            type="button"
            disabled={!prevProject}
            onClick={() => prevProject && onNavigate(prevProject.id)}
            aria-label="Previous folio"
            className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-[3px] border border-rule text-ink hover:border-accent disabled:opacity-30"
          >
            ←
          </button>
          <button
            type="button"
            disabled={!nextProject}
            onClick={() => nextProject && onNavigate(nextProject.id)}
            aria-label="Next folio"
            className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-[3px] border border-rule text-ink hover:border-accent disabled:opacity-30"
          >
            →
          </button>
        </div>
      </header>

      {/* Scrollable Two-Page Open Spread */}
      <div ref={bodyScrollRef} className="flex-1 overflow-y-auto quiet-scroll">
        <div className="mx-auto grid max-w-6xl grid-cols-1 lg:min-h-full lg:grid-cols-[1.08fr_0.92fr]">
          {/* LEFT LEAF — Identity, Honesty Switch, Flow Stepper & Diff Curtain */}
          <div className="space-y-6 p-5 sm:p-8 lg:border-r lg:border-rule lg:pr-10">
            {/* Title & Provenance */}
            <div className="space-y-3 border-b border-rule pb-6">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tabular-nums">
                <span className="text-muted">NO. {paddedNum}</span>
                <span className="text-muted">·</span>
                <span className="text-muted">{project.period}</span>
                <span className="text-muted">·</span>
                <span
                  className={`rounded-[2px] border px-1.5 py-0.5 text-[10px] ${
                    meta.isPrivate
                      ? 'border-[var(--seal)]/55 bg-seal-wash text-seal'
                      : meta.isCollab
                      ? 'border-[var(--seal)]/40 text-seal'
                      : 'border-[var(--rule-strong)] text-ink'
                  }`}
                >
                  {project.visibility || 'Public'} · {project.access || 'Owner'}
                </span>
              </div>

              <h2
                id="folio-spread-title"
                className="font-display text-3xl leading-[1.06] text-ink sm:text-[2.45rem]"
              >
                {project.name}
              </h2>

              <p className="text-sm font-medium text-accent">{project.proofBadge}</p>

              {/* Mobile repo link */}
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[38px] items-center rounded-[3px] border border-accent bg-accent px-3.5 text-xs font-medium text-accent-ink sm:hidden"
                >
                  View GitHub repository ↗
                </a>
              ) : (
                <p className="inline-block rounded-[3px] border border-[var(--seal)]/45 bg-seal-wash px-2.5 py-1 font-mono text-[11px] text-seal sm:hidden">
                  Private repository · safe summary only
                </p>
              )}
            </div>

            {/* What it does / Scope & honesty note toggle */}
            <div className="space-y-3">
              <div
                className="inline-flex rounded-[3px] border border-rule bg-subtle p-0.5"
                role="tablist"
                aria-label="Project description and scope caveat"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'what'}
                  onClick={() => setTab('what')}
                  className={`rounded-[2px] px-3 py-1.5 text-xs font-medium transition-colors ${
                    tab === 'what' ? 'bg-sheet text-ink shadow-sm' : 'text-muted hover:text-ink'
                  }`}
                >
                  What it does
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'caveat'}
                  onClick={() => setTab('caveat')}
                  className={`rounded-[2px] px-3 py-1.5 text-xs font-medium transition-colors ${
                    tab === 'caveat' ? 'bg-sheet text-seal shadow-sm' : 'text-muted hover:text-ink'
                  }`}
                >
                  Scope & honesty note
                </button>
              </div>

              {tab === 'what' ? (
                <p className="max-w-[62ch] text-[15px] leading-relaxed text-ink animate-pane-fade">
                  {project.summary}
                </p>
              ) : (
                <div className="rounded-[3px] border border-[var(--seal)]/35 bg-seal-wash p-4 text-[14px] leading-relaxed text-ink animate-pane-fade">
                  <p className="font-mono text-[10.5px] font-medium text-seal">
                    Attribution & limits
                  </p>
                  <p className="mt-1.5">
                    {project.caveat ||
                      'Public repository owned by Soham Penshanwar. Summary reflects verified repository code and tests.'}
                  </p>
                </div>
              )}
            </div>

            {/* 4-Stage Interactive Pipeline Stepper */}
            {project.flowSteps?.length > 0 && (
              <div className="space-y-3 border-t border-rule pt-5">
                <h3 className="text-sm font-semibold text-ink">System pipeline</h3>
                <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                  {project.flowSteps.map((step, i) => (
                    <button
                      key={step.label || step.step || i}
                      type="button"
                      onClick={() => setStepIdx(i)}
                      aria-pressed={stepIdx === i}
                      className={`rounded-[3px] border px-2.5 py-2 text-left transition-colors ${
                        stepIdx === i
                          ? 'border-accent bg-accent-wash text-ink'
                          : 'border-rule bg-ground/60 text-muted hover:border-[var(--rule-strong)] hover:text-ink'
                      }`}
                    >
                      <span className="block font-mono text-[10px] tabular-nums text-accent">
                        {String(step.step || i + 1).padStart(2, '0')}
                      </span>
                      <span className="mt-0.5 block truncate text-xs font-medium">
                        {step.label}
                      </span>
                    </button>
                  ))}
                </div>
                {project.flowSteps[stepIdx] && (
                  <div className="space-y-1.5 rounded-[3px] border border-rule bg-ground/65 p-3.5 text-[13.5px] leading-relaxed text-ink">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-ink">
                        {project.flowSteps[stepIdx].label}
                      </span>
                      {project.flowSteps[stepIdx].tech && (
                        <span className="font-mono text-[10.5px] text-accent">
                          {project.flowSteps[stepIdx].tech}
                        </span>
                      )}
                    </div>
                    <p>{project.flowSteps[stepIdx].detail}</p>
                    {project.flowSteps[stepIdx].endpoint && (
                      <p className="font-mono text-[11px] text-muted">
                        {project.flowSteps[stepIdx].endpoint}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Draggable Naive vs. Enforced Diff Curtain */}
            {diffs.length > 0 && <DiffCurtain diffs={diffs} />}
          </div>

          {/* RIGHT LEAF — Live Browser-Local Sandbox or Verified Specification Plate */}
          <div className="space-y-6 bg-ground/45 p-5 sm:p-8 lg:pl-10">
            {/* Compact schematic figure plate matching the cover */}
            <div className="rounded-[3px] border border-rule bg-sheet p-4">
              <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-muted">
                <span>{meta.plateLabel}</span>
                <span className="tabular-nums">{meta.metric}</span>
              </div>
              <div className="h-[104px] w-full">
                <FolioPlateSvg id={project.id} isPrivate={meta.isPrivate} />
              </div>
            </div>

            {/* Live Sandbox (when available) */}
            {project.sandboxId && (
              <section
                ref={labRef}
                aria-label={`Interactive simulation for ${project.name}`}
                className="space-y-3 rounded-[3px] border border-[var(--rule-strong)] bg-sheet p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-2.5">
                  <h3 className="text-sm font-semibold text-ink">Live interactive check</h3>
                  <span className="font-mono text-[10.5px] text-accent">
                    Runs locally in browser
                  </span>
                </div>
                <InlineSandbox sandboxId={project.sandboxId} />
              </section>
            )}

            {/* Stack */}
            {project.stack?.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs font-semibold text-muted">Stack & tools</h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[3px] border border-rule bg-sheet px-2.5 py-1 font-mono text-[11px] text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Trade-offs & Security Spec */}
            {project.tradeOffs?.length > 0 && (
              <div className="space-y-2.5 border-t border-rule pt-4">
                <h3 className="text-xs font-semibold text-muted">Key engineering trade-offs</h3>
                <div className="space-y-2.5">
                  {project.tradeOffs.map((t, i) =>
                    typeof t === 'string' ? (
                      <p key={i} className="text-[13.5px] leading-relaxed text-ink">{t}</p>
                    ) : (
                      <div key={i} className="rounded-[3px] border border-rule bg-sheet p-3 text-[13px] leading-relaxed">
                        <p className="text-muted">
                          <span className="font-mono text-[10.5px] font-medium text-diffbad">Risk:</span>{' '}
                          {t.threat}
                        </p>
                        <p className="mt-1.5 text-ink">
                          <span className="font-mono text-[10.5px] font-medium text-diffgood">Mitigation:</span>{' '}
                          {t.countermeasure}
                        </p>
                      </div>
                    )
                  )}
                </div>
              </div>
            )}

            {project.securitySpec && (
              <div className="space-y-2 border-t border-rule pt-4">
                <h3 className="text-xs font-semibold text-muted">Security & verification notes</h3>
                {typeof project.securitySpec === 'string' ? (
                  <p className="text-[13.5px] leading-relaxed text-ink">{project.securitySpec}</p>
                ) : (
                  <dl className="divide-y divide-rule rounded-[3px] border border-rule bg-sheet text-[13px]">
                    {Object.entries(project.securitySpec).map(([k, v]) => (
                      <div key={k} className="grid grid-cols-1 gap-1 px-3 py-2 sm:grid-cols-[96px_1fr] sm:gap-3">
                        <dt className="font-mono text-[10.5px] capitalize text-muted">{k}</dt>
                        <dd className="leading-relaxed text-ink">{String(v)}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            )}

            {/* Relevant Tailored CV shortcut */}
            {matchingCv && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[3px] border border-rule bg-sheet p-4">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-ink">
                    Closest CV: {matchingCv.label}
                  </p>
                  <p className="truncate text-[11.5px] text-muted">{matchingCv.bestFor}</p>
                </div>
                <a
                  href={matchingCv.pdfUrl}
                  download
                  className="shrink-0 rounded-[3px] border border-[var(--rule-strong)] px-3 py-1.5 text-xs font-medium text-ink hover:border-accent hover:text-accent transition-colors"
                >
                  PDF ↓
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Prev / Next Folio Strip (great on mobile) */}
      <footer className="flex h-12 shrink-0 items-center justify-between border-t border-rule bg-ground px-5 text-xs sm:px-8 lg:hidden">
        <button
          type="button"
          disabled={!prevProject}
          onClick={() => prevProject && onNavigate(prevProject.id)}
          className="font-medium text-ink disabled:opacity-30"
        >
          ← {prevProject ? getFolioMeta(prevProject).spineTitle : 'Start'}
        </button>
        <span className="font-mono tabular-nums text-muted">
          {paddedNum}/{String(projects.length).padStart(2, '0')}
        </span>
        <button
          type="button"
          disabled={!nextProject}
          onClick={() => nextProject && onNavigate(nextProject.id)}
          className="font-medium text-ink disabled:opacity-30"
        >
          {nextProject ? getFolioMeta(nextProject).spineTitle : 'End'} →
        </button>
      </footer>
    </div>
  )
}
