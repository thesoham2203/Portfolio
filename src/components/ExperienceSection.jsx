import React from 'react'
import { EDUCATION, EXPERIENCE } from '../data/portfolioData'

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-12 border-b hairline scroll-mt-16">
      <div className="space-y-8">
        <div className="space-y-1.5">
          <div className="text-xs font-mono uppercase tracking-wider ink-gold">
            The Voyage Saga
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold tracking-tight ink-primary">
            Experience & Training
          </h2>
          <p className="text-sm ink-secondary">
            Production systems shipped across fintech, AI automation, and cloud EdTech platforms.
          </p>
        </div>

        <div className="relative space-y-4 md:pl-7">
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-2 top-4 bottom-4 w-px bg-gradient-to-b from-amber-500/60 via-amber-500/25 to-transparent"
          />

          {EXPERIENCE.map((item) => (
            <div
              key={`${item.company}-${item.period}`}
              className="relative rounded-2xl border hairline surface-card rune-bevel p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 transition-colors hover:hairline-strong"
            >
              <span
                aria-hidden="true"
                className="hidden md:block absolute -left-[25px] top-7 w-2.5 h-2.5 rotate-45 border border-amber-400 bg-[var(--bg-canvas)]"
              />

              <div className="md:col-span-4 space-y-1.5">
                {item.arc && (
                  <div className="text-[10px] font-mono uppercase tracking-widest ink-gold font-semibold">
                    {item.arc}
                  </div>
                )}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono ink-muted">{item.period}</span>
                  {item.current && (
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                      Active Node
                    </span>
                  )}
                </div>
                <div className="text-base font-display font-bold ink-primary">
                  {item.company}
                </div>
                <div className="text-xs ink-muted">{item.mode}</div>
              </div>

              <div className="md:col-span-8 space-y-3">
                <h3 className="text-base font-display font-bold ink-primary">{item.role}</h3>
                <ul className="space-y-1.5">
                  {item.highlights.map((point) => (
                    <li key={point} className="text-sm leading-relaxed ink-secondary flex gap-2.5">
                      <span className="ink-gold select-none">›</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md text-[11px] font-mono border hairline surface-subtle ink-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          {EDUCATION.map((edu) => (
            <div key={edu.degree} className="rounded-2xl border hairline surface-card rune-bevel p-5 space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-xs font-mono ink-muted">
                <span>{edu.period}</span>
                <span className="px-2 py-0.5 rounded-md bg-amber-500/10 ink-gold border border-amber-500/30 font-semibold">
                  {edu.score}
                </span>
              </div>
              <div className="text-sm sm:text-base font-display font-bold ink-primary">
                {edu.degree}
              </div>
              <div className="text-xs ink-secondary">{edu.institution}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
