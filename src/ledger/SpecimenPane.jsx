import React, { useEffect, useState } from 'react'
import { PROJECT_DIFFS } from './diffs'
import InlineSandbox from './InlineSandboxes'

function OverviewSpecimen({ story, onSelectProjectId, onOpenCvs }) {
  const { owner, experience, education, awards, leadership, skills } = story
  const [copied, setCopied] = useState('')

  const copy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(label)
      setTimeout(() => setCopied(''), 1800)
    } catch {
      setCopied('')
    }
  }

  return (
    <div className="space-y-9 animate-pane-fade">
      {/* Author Header */}
      <header className="flex flex-col gap-5 border-b border-rule pb-7 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-3">
          <p className="font-mono text-xs text-muted">00 / Index overview</p>
          <h1 className="text-3xl font-extrabold tracking-[-0.035em] text-ink sm:text-[2.6rem]">
            {owner.fullName}
          </h1>
          <p className="text-sm font-semibold text-accent">{owner.role}</p>
          <p className="max-w-[58ch] text-[15.5px] leading-relaxed text-ink">
            {owner.tagline}
          </p>
          <p className="text-xs text-muted">{owner.educationHeadline}</p>

          <div className="flex flex-wrap items-center gap-2 pt-2">
            <a
              href={owner.cvUrl}
              download
              className="inline-flex min-h-[40px] items-center rounded border border-accent bg-accent px-4 py-2 text-xs font-semibold text-accent-ink hover:opacity-90 transition-opacity"
            >
              Download verified CV
            </a>
            <button
              type="button"
              onClick={onOpenCvs}
              className="inline-flex min-h-[40px] items-center rounded border border-rule bg-surface px-4 py-2 text-xs font-semibold text-ink hover:border-accent hover:text-accent transition-colors"
            >
              All role CVs (6)
            </button>
            <a
              href={owner.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center px-2.5 text-xs font-semibold text-muted hover:text-accent transition-colors"
            >
              GitHub
            </a>
            <a
              href={owner.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center px-2.5 text-xs font-semibold text-muted hover:text-accent transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <img
          src={owner.photo}
          alt={owner.name}
          width="88"
          height="88"
          className="h-20 w-20 shrink-0 rounded-md border border-rule bg-subtle object-cover object-top sm:h-24 sm:w-24"
        />
      </header>

      {/* Experience Ledger */}
      <section className="space-y-4">
        <h2 className="text-sm font-bold text-ink">Experience</h2>
        <div className="divide-y divide-rule border-t border-b border-rule">
          {experience.map((job) => (
            <article key={`${job.company}-${job.period}`} className="py-4 space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-[15px] font-bold text-ink">{job.role}</h3>
                  <p className="text-xs font-medium text-accent">{job.company} — {job.mode}</p>
                </div>
                <span className="font-mono text-xs text-muted">{job.period}</span>
              </div>
              <ul className="space-y-1.5 pl-4 list-disc text-sm leading-relaxed text-ink">
                {job.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Awards & Registered IP */}
      <section className="space-y-3">
        <h2 className="text-sm font-bold text-ink">Recognition & registered IP</h2>
        <ul className="divide-y divide-rule border-t border-b border-rule">
          {awards.map((a) => (
            <li
              key={`${a.title}-${a.year}`}
              className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between"
            >
              <div>
                <span className="text-sm font-semibold text-ink">{a.rank}</span>{' '}
                <span className="text-sm text-ink">— {a.title}</span>
                <p className="text-xs text-muted">{a.detail}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {a.projectId && (
                  <button
                    type="button"
                    onClick={() => onSelectProjectId(a.projectId)}
                    className="text-xs font-semibold text-accent hover:underline"
                  >
                    Open entry
                  </button>
                )}
                <span className="font-mono text-xs text-muted">{a.year}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Education & Leadership */}
      <section className="grid grid-cols-1 gap-7 md:grid-cols-2">
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-ink">Education</h2>
          <div className="space-y-3">
            {education.map((edu) => (
              <div key={edu.degree} className="border-l-2 border-rule pl-3.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-xs text-muted">{edu.period}</span>
                  <span className="font-mono text-xs font-semibold text-diffgood">{edu.score}</span>
                </div>
                <p className="mt-0.5 text-sm font-bold text-ink">{edu.degree}</p>
                <p className="text-xs text-muted">{edu.institution}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-sm font-bold text-ink">Leadership</h2>
          <ul className="space-y-2.5">
            {leadership.map((l) => (
              <li key={`${l.role}-${l.org}`} className="border-l-2 border-rule pl-3.5">
                <p className="text-sm font-semibold text-ink">{l.role}</p>
                <p className="text-xs text-muted">
                  {l.org} · {l.period}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Technical Inventory */}
      <section className="space-y-3">
        <h2 className="text-sm font-bold text-ink">Technical stack</h2>
        <dl className="divide-y divide-rule border-t border-b border-rule text-sm">
          {skills.map((group) => (
            <div key={group.category} className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-12 sm:gap-3">
              <dt className="font-semibold text-ink sm:col-span-4">{group.category}</dt>
              <dd className="text-xs leading-relaxed text-muted sm:col-span-8">
                {group.items.join(', ')}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Direct Contact */}
      <section className="flex flex-wrap items-center gap-3 rounded-md border border-rule bg-subtle px-4 py-3 text-xs">
        <span className="font-semibold text-ink">Direct:</span>
        <a href={owner.links.email} className="font-mono text-accent hover:underline">
          {owner.email}
        </a>
        <button
          type="button"
          onClick={() => copy('email', owner.email)}
          className="font-semibold text-muted hover:text-ink underline"
        >
          {copied === 'email' ? 'Copied' : 'Copy'}
        </button>
        <span className="text-rule">|</span>
        <a href={owner.links.phone} className="font-mono text-ink hover:underline">
          {owner.phone}
        </a>
        <button
          type="button"
          onClick={() => copy('phone', owner.phone)}
          className="font-semibold text-muted hover:text-ink underline"
        >
          {copied === 'phone' ? 'Copied' : 'Copy'}
        </button>
      </section>
    </div>
  )
}

function ProjectSpecimen({ project, indexNumber }) {
  const [claimTab, setClaimTab] = useState('does')
  const [diffMode, setDiffMode] = useState('both')
  const [stepIdx, setStepIdx] = useState(0)

  useEffect(() => {
    setClaimTab('does')
    setDiffMode('both')
    setStepIdx(0)
  }, [project.id])

  const diffs = PROJECT_DIFFS[project.id] || []
  const activeStep = project.flowSteps?.[stepIdx] || null
  const isPrivate = project.visibility === 'Private'
  const isCollab = project.access === 'Collaborator'

  return (
    <div key={project.id} className="space-y-8 animate-pane-fade">
      {/* Header & Honest Provenance Strip */}
      <header className="space-y-3 border-b border-rule pb-6">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11.5px]">
          <span className="text-muted">{String(indexNumber).padStart(2, '0')} / {project.domain}</span>
          <span
            className={`rounded border px-1.5 py-0.5 font-medium ${
              isPrivate
                ? 'border-warn/35 bg-warn-wash text-warn'
                : 'border-diffgood/35 bg-diffgood-wash text-diffgood'
            }`}
          >
            {project.visibility || 'Public'}
          </span>
          <span className="rounded border border-rule bg-subtle px-1.5 py-0.5 text-muted">
            {project.access || 'Owner'}
          </span>
          <span className="ml-auto text-muted">{project.period}</span>
        </div>

        <h1 className="text-2xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
          {project.name}
        </h1>

        <p className="text-xs font-semibold text-accent">{project.proofBadge}</p>

        <div className="flex flex-wrap items-center gap-2.5 pt-2">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[38px] items-center rounded border border-accent bg-accent px-3.5 py-1.5 text-xs font-semibold text-accent-ink hover:opacity-90 transition-opacity"
            >
              {isCollab ? 'View team repo on GitHub' : 'View repository on GitHub'}
            </a>
          ) : (
            <span className="inline-flex min-h-[38px] items-center rounded border border-rule bg-subtle px-3.5 py-1.5 text-xs font-medium text-muted">
              Private repo — walkthrough available on request
            </span>
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[38px] items-center rounded border border-rule bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-accent hover:text-accent transition-colors"
            >
              Watch video demo
            </a>
          )}
        </div>
      </header>

      {/* Interactive Claims vs. Caveats Switcher */}
      <section className="space-y-3">
        <div className="inline-flex rounded border border-rule bg-subtle p-0.5" role="tablist" aria-label="Scope and honesty toggle">
          <button
            type="button"
            role="tab"
            aria-selected={claimTab === 'does'}
            onClick={() => setClaimTab('does')}
            className={`min-h-[34px] rounded-sm px-3 py-1 text-xs font-semibold transition-colors ${
              claimTab === 'does' ? 'bg-surface text-ink shadow-sm' : 'text-muted hover:text-ink'
            }`}
          >
            What it does
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={claimTab === 'caveat'}
            onClick={() => setClaimTab('caveat')}
            className={`min-h-[34px] rounded-sm px-3 py-1 text-xs font-semibold transition-colors ${
              claimTab === 'caveat' ? 'bg-surface text-ink shadow-sm' : 'text-muted hover:text-ink'
            }`}
          >
            Scope & honesty note
          </button>
        </div>

        {claimTab === 'does' ? (
          <p className="max-w-[66ch] text-[15.5px] leading-relaxed text-ink">
            {project.summary}
          </p>
        ) : (
          <div className="rounded-md border border-warn/35 bg-warn-wash px-4 py-3.5 text-sm leading-relaxed text-warn">
            {project.caveat || 'Scoped strictly to implemented repository features and verified tests.'}
          </div>
        )}
      </section>

      {/* Interactive Embedded Sandbox (directly in the specimen sheet) */}
      {project.sandboxId && (
        <section className="space-y-3 border-t border-rule pt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-sm font-bold text-ink">Interactive verification check</h2>
            <span className="font-mono text-[11px] text-muted">Runs locally in browser</span>
          </div>
          <div className="rounded-md border border-rule bg-surface p-4">
            <InlineSandbox sandboxId={project.sandboxId} />
          </div>
        </section>
      )}

      {/* Interactive Naive vs. Enforced Diff Viewer */}
      {diffs.length > 0 && (
        <section className="space-y-3 border-t border-rule pt-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-ink">Naive approach vs. what I enforced</h2>
            <div className="inline-flex rounded border border-rule bg-subtle p-0.5 text-[11px] font-semibold">
              {[
                { id: 'both', label: 'Diff' },
                { id: 'naive', label: 'Naive' },
                { id: 'enforced', label: 'Enforced' }
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setDiffMode(m.id)}
                  aria-pressed={diffMode === m.id}
                  className={`rounded-sm px-2.5 py-1 transition-colors ${
                    diffMode === m.id ? 'bg-surface text-ink shadow-sm' : 'text-muted hover:text-ink'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {diffs.map((d) => (
              <div key={d.topic} className="overflow-hidden rounded-md border border-rule bg-surface">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule bg-subtle px-3.5 py-2">
                  <span className="text-xs font-bold text-ink">{d.topic}</span>
                  <span className="text-[11px] text-muted">{d.outcome}</span>
                </div>
                <div className="font-mono text-xs leading-relaxed">
                  {(diffMode === 'both' || diffMode === 'naive') && (
                    <div className="flex gap-2.5 bg-diffbad-wash px-3.5 py-2.5 text-diffbad">
                      <span aria-hidden="true" className="shrink-0 font-bold">−</span>
                      <span>{d.naive}</span>
                    </div>
                  )}
                  {(diffMode === 'both' || diffMode === 'enforced') && (
                    <div className="flex gap-2.5 bg-diffgood-wash px-3.5 py-2.5 text-diffgood">
                      <span aria-hidden="true" className="shrink-0 font-bold">+</span>
                      <span>{d.enforced}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Interactive 4-Stage Pipeline Stepper */}
      {project.flowSteps && project.flowSteps.length > 0 && (
        <section className="space-y-3 border-t border-rule pt-6">
          <h2 className="text-sm font-bold text-ink">Pipeline stages</h2>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {project.flowSteps.map((st, i) => (
              <button
                key={st.step}
                type="button"
                onClick={() => setStepIdx(i)}
                aria-pressed={stepIdx === i}
                className={`rounded border p-2.5 text-left transition-colors ${
                  stepIdx === i
                    ? 'border-accent bg-accent-wash text-ink'
                    : 'border-rule bg-surface text-muted hover:border-accent/60'
                }`}
              >
                <span className={`font-mono text-[11px] font-bold ${stepIdx === i ? 'text-accent' : 'text-muted'}`}>
                  {st.step}
                </span>
                <span className="mt-1 block text-xs font-semibold leading-snug text-ink">
                  {st.label}
                </span>
              </button>
            ))}
          </div>
          {activeStep && (
            <div key={activeStep.step} className="rounded-md border border-rule bg-subtle p-4 space-y-1.5 animate-pane-fade">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-bold text-ink">{activeStep.label}</span>
                <span className="font-mono text-[11px] text-accent">{activeStep.endpoint}</span>
              </div>
              <p className="text-xs text-muted">{activeStep.tech}</p>
              <p className="text-sm leading-relaxed text-ink">{activeStep.detail}</p>
            </div>
          )}
        </section>
      )}

      {/* Controls & Stack */}
      <section className="space-y-4 border-t border-rule pt-6">
        {project.securitySpec && (
          <dl className="divide-y divide-rule rounded-md border border-rule bg-subtle text-xs">
            <div className="grid grid-cols-1 gap-1 px-3.5 py-2 sm:grid-cols-12">
              <dt className="font-semibold text-muted sm:col-span-3">Controls</dt>
              <dd className="font-mono text-ink sm:col-span-9">{project.securitySpec.controls}</dd>
            </div>
            <div className="grid grid-cols-1 gap-1 px-3.5 py-2 sm:grid-cols-12">
              <dt className="font-semibold text-muted sm:col-span-3">Boundary</dt>
              <dd className="text-ink sm:col-span-9">{project.securitySpec.compliance}</dd>
            </div>
            <div className="grid grid-cols-1 gap-1 px-3.5 py-2 sm:grid-cols-12">
              <dt className="font-semibold text-muted sm:col-span-3">Verification</dt>
              <dd className="font-medium text-diffgood sm:col-span-9">{project.securitySpec.audit}</dd>
            </div>
          </dl>
        )}

        <div>
          <h2 className="mb-2 text-xs font-bold text-muted">Stack</h2>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-rule bg-surface px-2 py-0.5 font-mono text-[11.5px] text-ink"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default function SpecimenPane({
  story,
  selectedEntry,
  prevEntry,
  nextEntry,
  onSelectEntry,
  onSelectProjectId,
  onOpenCvs
}) {
  return (
    <div className="mx-auto flex min-h-full max-w-3xl flex-col justify-between px-5 py-7 sm:px-9 sm:py-9">
      <div>
        {selectedEntry.type === 'overview' ? (
          <OverviewSpecimen
            story={story}
            onSelectProjectId={onSelectProjectId}
            onOpenCvs={onOpenCvs}
          />
        ) : (
          <ProjectSpecimen project={selectedEntry.project} indexNumber={selectedEntry.num} />
        )}
      </div>

      {/* Monograph Prev / Next Flip Footer */}
      <footer className="mt-10 flex items-center justify-between gap-4 border-t border-rule pt-5">
        {prevEntry ? (
          <button
            type="button"
            onClick={() => onSelectEntry(prevEntry.id)}
            className="min-h-[44px] text-left text-xs text-muted hover:text-accent transition-colors"
          >
            <span className="block font-mono text-[10.5px]">Previous (k)</span>
            <span className="font-semibold text-ink">{prevEntry.label}</span>
          </button>
        ) : (
          <span />
        )}

        {nextEntry ? (
          <button
            type="button"
            onClick={() => onSelectEntry(nextEntry.id)}
            className="min-h-[44px] text-right text-xs text-muted hover:text-accent transition-colors"
          >
            <span className="block font-mono text-[10.5px]">Next (j)</span>
            <span className="font-semibold text-ink">{nextEntry.label}</span>
          </button>
        ) : (
          <span />
        )}
      </footer>
    </div>
  )
}
