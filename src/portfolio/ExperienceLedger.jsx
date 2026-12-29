import React, { useState } from 'react'

export default function ExperienceLedger({
  experience,
  education,
  awards,
  leadership,
  skills,
  activeTrack,
  activeSkill,
  onSelectSkill,
  onOpenProjectById
}) {
  const [selectedExpIdx, setSelectedExpIdx] = useState(0)
  const currentExp = experience[selectedExpIdx] || experience[0]
  const highlightedSet = new Set(activeTrack.highlightSkills || [])

  return (
    <section id="experience" className="border-b border-line bg-bench">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16 space-y-14">
        {/* Interactive Experience Switcher */}
        <div>
          <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
            Experience
          </h2>
          <p className="mt-2 max-w-[60ch] text-base text-slate">
            Select a role to inspect delivered systems, stack, and verified outcomes.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-5" role="tablist" aria-label="Work experience roles">
              {experience.map((job, idx) => {
                const selected = idx === selectedExpIdx
                return (
                  <button
                    key={`${job.company}-${job.period}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setSelectedExpIdx(idx)}
                    className={`w-full rounded-lg border p-4 text-left transition-colors ${
                      selected
                        ? 'border-cobalt bg-cobalt-wash/55 shadow-[inset_3px_0_0_#1338BE]'
                        : 'border-line bg-paper hover:border-cobalt/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className={job.current ? 'font-semibold text-verified' : 'text-slate'}>
                        {job.period}
                      </span>
                      <span className="text-slate">{job.mode}</span>
                    </div>
                    <p className="mt-1 text-base font-bold text-ink">{job.company}</p>
                    <p className="text-sm text-slate">{job.role}</p>
                  </button>
                )
              })}
            </div>

            <div
              key={`${currentExp.company}-${selectedExpIdx}`}
              className="rounded-xl border border-line bg-paper p-6 lg:col-span-7 animate-panel-in"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
                <div>
                  <h3 className="text-2xl font-extrabold tracking-[-0.02em] text-ink">
                    {currentExp.role}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-cobalt">
                    {currentExp.company} · {currentExp.mode}
                  </p>
                </div>
                <span className="rounded-md border border-line bg-bench px-3 py-1 text-xs font-semibold text-ink">
                  {currentExp.period}
                </span>
              </div>

              <ul className="mt-5 space-y-3">
                {currentExp.highlights.map((line, i) => (
                  <li key={i} className="flex items-start gap-3 text-[15px] leading-relaxed text-ink">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-line pt-4">
                {currentExp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-line bg-bench px-2.5 py-1 text-xs font-medium text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Education, Awards & Leadership Split */}
        <div className="grid grid-cols-1 gap-8 border-t border-line pt-12 lg:grid-cols-12">
          {/* Awards & Copyright */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-2xl font-extrabold tracking-[-0.02em] text-ink">
              Awards & registered IP
            </h3>
            <ul className="divide-y divide-line rounded-xl border border-line bg-paper overflow-hidden">
              {awards.map((award) => (
                <li
                  key={`${award.title}-${award.year}`}
                  className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <span className="text-sm font-bold text-ink">{award.rank}</span>
                      <span className="text-sm text-ink">{award.title}</span>
                    </div>
                    <p className="text-xs text-slate">{award.detail}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    {award.projectId && (
                      <button
                        type="button"
                        onClick={() => onOpenProjectById(award.projectId)}
                        className="text-xs font-semibold text-cobalt hover:underline"
                      >
                        Inspect project
                      </button>
                    )}
                    <span className="font-mono text-xs text-slate">{award.year}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Education & Leadership */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h3 className="text-2xl font-extrabold tracking-[-0.02em] text-ink">Education</h3>
              <div className="mt-4 space-y-3">
                {education.map((edu) => (
                  <div key={edu.degree} className="rounded-xl border border-line bg-paper p-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-semibold text-cobalt">{edu.period}</span>
                      <span className="font-mono text-xs font-bold text-verified">{edu.score}</span>
                    </div>
                    <p className="mt-1 text-sm font-bold text-ink">{edu.degree}</p>
                    <p className="mt-0.5 text-xs text-slate">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-extrabold tracking-[-0.02em] text-ink">Leadership</h3>
              <ul className="mt-3 space-y-2.5">
                {leadership.map((item) => (
                  <li key={`${item.role}-${item.org}`} className="border-l-2 border-line pl-3.5">
                    <p className="text-sm font-semibold text-ink">{item.role}</p>
                    <p className="text-xs text-slate">
                      {item.org} · {item.period}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Interactive Skill Index */}
        <div className="border-t border-line pt-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="text-2xl font-extrabold tracking-[-0.02em] text-ink">
                Interactive skill index
              </h3>
              <p className="mt-1 text-sm text-slate">
                Click any skill to filter matching projects above. Skills highlighted in cobalt match the <span className="font-semibold text-cobalt">{activeTrack.label}</span> lens.
              </p>
            </div>
            {activeSkill && (
              <button
                type="button"
                onClick={() => onSelectSkill('')}
                className="text-xs font-semibold text-cobalt hover:underline self-start sm:self-auto"
              >
                Clear selected skill ({activeSkill})
              </button>
            )}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {skills.map((group) => (
              <div key={group.category} className="rounded-xl border border-line bg-paper p-5">
                <h4 className="mb-3 text-sm font-bold text-ink">{group.category}</h4>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => {
                    const isActive = activeSkill === item
                    const isLensMatch = highlightedSet.has(item)
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => onSelectSkill(isActive ? '' : item)}
                        aria-pressed={isActive}
                        className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                          isActive
                            ? 'border-cobalt bg-cobalt text-white'
                            : isLensMatch
                            ? 'border-cobalt/45 bg-cobalt-wash/70 text-cobalt-deep hover:border-cobalt'
                            : 'border-line bg-bench text-ink hover:border-cobalt/50'
                        }`}
                      >
                        {item}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
