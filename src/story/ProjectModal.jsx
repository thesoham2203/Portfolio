import React, { Suspense, lazy, useEffect, useState } from 'react'
import FocusModal from './FocusModal'
import '../styles/mono.css'

const LazyMissionPanel = lazy(() => import('../missions/MissionPanel'))

export default function ProjectModal({ project, initialTab = 'blueprint', onClose }) {
  const [tab, setTab] = useState(initialTab)

  useEffect(() => {
    setTab(initialTab)
  }, [project?.id, initialTab])

  if (!project) return null

  const showMission = project.hasLiveDemo && tab === 'mission'

  return (
    <FocusModal open={Boolean(project)} onClose={onClose} title={project.name}>
      <div className="sticky top-0 z-10 bg-[#0C1A2B] border-b border-[#E8F1EF]/15 px-5 py-4 flex items-start justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <p className="text-xs font-medium text-[#FFC24B]">{project.proofBadge}</p>
          <h3 className="text-xl sm:text-2xl font-display text-[#E8F1EF]">{project.name}</h3>
          <p className="text-xs text-[#B6CBC6]">
            {project.domain} — {project.period}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-3 rounded-md border border-[#E8F1EF]/25 text-sm text-[#E8F1EF] hover:border-[#FFC24B]"
        >
          Close
        </button>
      </div>

      <div className="p-5 sm:p-6 space-y-6">
        <p className="measure text-sm sm:text-base text-[#E8F1EF]/95">{project.summary}</p>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-md bg-[#FFC24B] text-[#0C1A2B] text-sm font-semibold hover:bg-[#ffd073]"
            >
              GitHub repo
            </a>
            {project.secondaryUrl && (
              <a
                href={project.secondaryUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-md border border-[#E8F1EF]/25 text-sm text-[#E8F1EF] hover:border-[#FFC24B]"
              >
                Companion repo
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-md border border-[#E8F1EF]/25 text-sm text-[#E8F1EF] hover:border-[#FFC24B]"
              >
                Demo video
              </a>
            )}
          </div>

          {project.hasLiveDemo && (
            <div className="inline-flex rounded-md border border-[#E8F1EF]/20 bg-[#12243A] p-1 gap-1">
              <button
                type="button"
                onClick={() => setTab('blueprint')}
                className={`min-h-[44px] px-3 py-1.5 rounded text-xs sm:text-sm font-medium ${
                  !showMission
                    ? 'bg-[#0C1A2B] text-[#E8F1EF] border border-[#E8F1EF]/25'
                    : 'text-[#B6CBC6] hover:text-[#E8F1EF]'
                }`}
              >
                Architecture
              </button>
              <button
                type="button"
                onClick={() => setTab('mission')}
                className={`min-h-[44px] px-3 py-1.5 rounded text-xs sm:text-sm font-semibold ${
                  showMission
                    ? 'bg-[#FFC24B] text-[#0C1A2B]'
                    : 'text-[#FFC24B] hover:bg-[#FFC24B]/15'
                }`}
              >
                Play mission
              </button>
            </div>
          )}
        </div>

        {showMission ? (
          <Suspense
            fallback={
              <div className="rounded-lg border border-[#E8F1EF]/15 bg-[#12243A] p-6 text-sm text-[#B6CBC6]">
                Loading interactive mission...
              </div>
            }
          >
            <LazyMissionPanel sandboxId={project.sandboxId} />
          </Suspense>
        ) : (
          <div className="space-y-5">
            {project.flowSteps?.length > 0 && (
              <div className="space-y-2.5">
                <h4 className="text-sm font-semibold text-[#FFC24B]">Pipeline</h4>
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.flowSteps.map((step) => (
                    <li
                      key={step.step}
                      className="rounded-lg border border-[#E8F1EF]/15 bg-[#12243A] p-3.5 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#FFC24B]">
                        <span>[{step.step}]</span>
                        <span className="truncate">{step.endpoint}</span>
                      </div>
                      <div className="text-sm font-semibold text-[#E8F1EF]">{step.label}</div>
                      <div className="text-xs text-[#B6CBC6]">{step.tech}</div>
                      <p className="text-xs sm:text-sm text-[#E8F1EF]/90 pt-1">{step.detail}</p>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {project.tradeOffs?.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.tradeOffs.map((pair, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-[#E8F1EF]/15 bg-[#12243A] p-3.5 space-y-2 text-xs sm:text-sm"
                  >
                    <div>
                      <span className="font-semibold text-[#F6B38A]">Threat: </span>
                      <span className="text-[#E8F1EF]/90">{pair.threat}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#CFE6E1]">Countermeasure: </span>
                      <span className="text-[#E8F1EF]">{pair.countermeasure}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {project.securitySpec && (
              <div className="rounded-lg border border-[#E8F1EF]/15 bg-[#12243A] p-4 space-y-1 text-xs sm:text-sm text-[#B6CBC6]">
                <p>
                  <strong className="text-[#E8F1EF]">Controls:</strong> {project.securitySpec.controls}
                </p>
                <p>
                  <strong className="text-[#E8F1EF]">Compliance:</strong> {project.securitySpec.compliance}
                </p>
                <p>
                  <strong className="text-[#E8F1EF]">Auditability:</strong> {project.securitySpec.audit}
                </p>
              </div>
            )}

            <p className="text-xs font-mono text-[#CFE6E1]">
              Stack: {project.stack.join(' / ')}
            </p>
          </div>
        )}
      </div>
    </FocusModal>
  )
}
