import React, { useEffect, useState } from 'react'

export default function CareerDrawer({
  isOpen,
  onClose,
  story,
  onOpenProject,
  onFilterSkill
}) {
  const [copied, setCopied] = useState('')

  useEffect(() => {
    if (!isOpen) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const { owner, experience, education, awards, leadership, skills } = story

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
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="career-drawer-title"
    >
      <button
        type="button"
        aria-label="Close career sheet"
        onClick={onClose}
        className="absolute inset-0 bg-black/45 backdrop-blur-[1px]"
      />

      <div className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-rule bg-sheet shadow-2xl animate-drawer-slide">
        <div className="flex items-center justify-between border-b border-rule px-5 py-4 sm:px-7">
          <div>
            <h2 id="career-drawer-title" className="font-display text-2xl text-ink">
              {owner.fullName}
            </h2>
            <p className="text-xs text-muted">{owner.role}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[3px] border border-rule bg-ground text-ink hover:border-accent"
          >
            ×
          </button>
        </div>

        <div className="flex-1 space-y-8 overflow-y-auto quiet-scroll p-5 sm:p-7">
          {/* Summary + Portrait */}
          <div className="flex flex-col gap-4 border-b border-rule pb-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-2.5">
              <p className="max-w-[54ch] text-[14.5px] leading-relaxed text-ink">
                {owner.tagline}
              </p>
              <p className="text-xs font-medium text-accent">{owner.educationHeadline}</p>
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                <a
                  href={owner.cvUrl}
                  download
                  className="inline-flex min-h-[36px] items-center rounded-[3px] bg-accent px-3.5 font-medium text-accent-ink hover:opacity-90"
                >
                  Download Master CV
                </a>
                <button
                  type="button"
                  onClick={() => copy('email', owner.email)}
                  className="inline-flex min-h-[36px] items-center rounded-[3px] border border-rule px-3 font-mono text-[11px] text-ink hover:border-accent"
                >
                  {copied === 'email' ? 'Copied email' : owner.email}
                </button>
                <a
                  href={owner.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[36px] items-center rounded-[3px] border border-rule px-3 font-medium text-ink hover:border-accent hover:text-accent"
                >
                  GitHub ↗
                </a>
                <a
                  href={owner.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[36px] items-center rounded-[3px] border border-rule px-3 font-medium text-ink hover:border-accent hover:text-accent"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>

            {owner.photo && (
              <img
                src={owner.photo}
                alt={`Portrait of ${owner.name}`}
                className="h-24 w-24 shrink-0 rounded-[3px] border border-rule object-cover"
              />
            )}
          </div>

          {/* Experience */}
          <section className="space-y-4">
            <h3 className="text-sm font-semibold text-ink">Experience</h3>
            <div className="space-y-4">
              {experience.map((job) => (
                <div key={`${job.company}-${job.period}`} className="border-l-2 border-rule pl-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-ink">
                      {job.role} <span className="font-normal text-muted">@ {job.company}</span>
                    </p>
                    <span className="font-mono text-[11px] tabular-nums text-muted">
                      {job.period}
                    </span>
                  </div>
                  {job.highlights?.length > 0 && (
                    <ul className="mt-1.5 space-y-1 text-[13px] leading-relaxed text-muted">
                      {job.highlights.map((h) => (
                        <li key={h}>• {h}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="space-y-3 border-t border-rule pt-6">
            <h3 className="text-sm font-semibold text-ink">Education</h3>
            <div className="space-y-3">
              {education.map((ed) => (
                <div key={ed.institution} className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-ink">{ed.degree}</p>
                    <p className="text-xs text-muted">{ed.institution}</p>
                  </div>
                  <div className="text-right font-mono text-[11px] tabular-nums text-muted">
                    <p className="text-ink">{ed.score}</p>
                    <p>{ed.period}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Awards & Copyright */}
          <section className="space-y-3 border-t border-rule pt-6">
            <h3 className="text-sm font-semibold text-ink">Honors & copyright</h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {awards.map((a) => (
                <div
                  key={a.title}
                  className="rounded-[3px] border border-rule bg-ground/70 p-3 text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      {a.rank && (
                        <p className="font-mono text-[10px] font-medium text-accent">{a.rank}</p>
                      )}
                      <p className="font-semibold text-ink">{a.title}</p>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] tabular-nums text-muted">{a.year}</span>
                  </div>
                  <p className="mt-1 leading-relaxed text-muted">{a.detail}</p>
                  {a.projectId && (
                    <button
                      type="button"
                      onClick={() => onOpenProject(a.projectId)}
                      className="mt-2 font-mono text-[10.5px] font-medium text-accent hover:underline"
                    >
                      Open folio →
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Leadership */}
          {leadership?.length > 0 && (
            <section className="space-y-3 border-t border-rule pt-6">
              <h3 className="text-sm font-semibold text-ink">Leadership</h3>
              <div className="space-y-2.5">
                {leadership.map((l) => (
                  <div key={`${l.role}-${l.org}`} className="text-xs">
                    <div className="flex flex-wrap justify-between gap-2">
                      <span className="font-semibold text-ink">
                        {l.role} · <span className="font-normal text-muted">{l.org}</span>
                      </span>
                      <span className="font-mono text-[10.5px] text-muted">{l.period}</span>
                    </div>
                    <p className="mt-0.5 text-muted">{l.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Clickable Skill Index */}
          <section className="space-y-3 border-t border-rule pt-6">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-sm font-semibold text-ink">Technical skills</h3>
              <span className="text-[11px] text-muted">Click any tag to filter the rack</span>
            </div>
            <div className="space-y-3">
              {skills.map((cat) => (
                <div key={cat.category} className="space-y-1.5">
                  <p className="font-mono text-[11px] text-muted">{cat.category}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.items.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => onFilterSkill(item)}
                        className="rounded-[3px] border border-rule bg-ground px-2.5 py-1 font-mono text-[11px] text-ink hover:border-accent hover:text-accent transition-colors"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
