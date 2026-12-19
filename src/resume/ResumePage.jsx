import React from 'react'
import { Link } from 'react-router-dom'
import story from '../data/story.json'
import '../styles/mono.css'

export default function ResumePage() {
  const { owner, thesis, experience, projects, awards, education, leadership, skills } = story
  const [primaryProject, ...otherProjects] = projects
  const coreSystems = otherProjects.filter((p) => (p.flowSteps || []).length > 0)
  const additionalSystems = otherProjects.filter((p) => (p.flowSteps || []).length === 0)

  return (
    <div className="min-h-screen bg-[#CFE6E1] text-[#0C1A2B]">
      {/* Top navigation bar -Midnight Brine anchor with >=44px tap targets */}
      <header className="sticky top-0 z-20 bg-[#0C1A2B] text-[#E8F1EF] border-b border-[#1F6F78]/40 no-print">
        <div className="max-w-4xl mx-auto px-5 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center min-h-[44px] border-l-2 border-[#FFC24B] pl-3 text-sm font-semibold text-[#E8F1EF]"
              aria-label="Return to voyage"
            >
              Soham / Voyage
            </Link>
            <nav aria-label="Resume sections" className="hidden sm:flex items-center gap-1">
              <a href="#experience-heading" className="min-h-[44px] inline-flex items-center px-3 text-sm text-[#B6CBC6] hover:text-[#FFC24B]">Experience</a>
              <a href="#projects-heading" className="min-h-[44px] inline-flex items-center px-3 text-sm text-[#B6CBC6] hover:text-[#FFC24B]">Projects</a>
              <a href="#skills-heading" className="min-h-[44px] inline-flex items-center px-3 text-sm text-[#B6CBC6] hover:text-[#FFC24B]">Skills</a>
            </nav>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`mailto:${owner.email}`}
              className="inline-flex items-center min-h-[44px] px-3 py-2 rounded-md border border-[#E8F1EF]/25 text-sm font-medium text-[#E8F1EF] hover:border-[#FFC24B] transition-colors"
            >
              Email me
            </a>
            <a
              href={owner.cvUrl}
              download="Soham_Penshanwar_CV.pdf"
              className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-md bg-[#FFC24B] text-[#0C1A2B] text-sm font-semibold hover:bg-[#ffd073] transition-colors"
            >
              Download CV (PDF)
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-5 py-10 sm:py-14 space-y-12">
        {/* Summary */}
        <section aria-labelledby="resume-heading" className="space-y-4 border-b border-[#0C1A2B]/15 pb-10">
          <p className="text-sm font-semibold text-[#184F56]">
            {owner.availability}
          </p>
          <div className="space-y-2">
            <h1 id="resume-heading" className="text-4xl sm:text-5xl font-display tracking-tight text-[#0C1A2B]">
              {owner.name}
            </h1>
            <p className="text-base sm:text-lg font-medium text-[#0C1A2B]">
              {owner.role}
            </p>
            <p className="text-sm text-[#184F56]">
              {owner.educationHeadline} · {owner.location} ·{' '}
              <a href={`mailto:${owner.email}`} className="underline underline-offset-4 hover:text-[#0C1A2B]">
                {owner.email}
              </a>
            </p>
          </div>

          <blockquote className="measure border-l-4 border-[#184F56] pl-4 py-1 text-base sm:text-lg font-medium text-[#0C1A2B]">
            {thesis}
          </blockquote>

          <p className="measure text-base text-[#0C1A2B]/90 leading-relaxed">
            {owner.tagline}
          </p>

          <nav aria-label="Direct links" className="flex flex-wrap gap-3 pt-1 no-print">
            <a
              href={owner.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-md bg-[#0C1A2B] text-[#E8F1EF] text-sm font-semibold hover:bg-[#162c47] transition-colors"
            >
              GitHub ({owner.publicReposCount} public repos)
            </a>
            <a
              href={owner.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-md border border-[#0C1A2B]/30 bg-[#E8F1EF] text-[#0C1A2B] text-sm font-medium hover:border-[#0C1A2B] transition-colors"
            >
              LinkedIn
            </a>
          </nav>
        </section>

        {/* Experience */}
        <section aria-labelledby="experience-heading" className="space-y-6 border-b border-[#0C1A2B]/15 pb-10">
          <h2 id="experience-heading" className="text-2xl sm:text-3xl font-display text-[#0C1A2B]">
            Experience
          </h2>
          <div className="space-y-6">
            {experience.map((job) => (
              <article
                key={`${job.company}-${job.period}`}
                className="rounded-lg bg-[#E8F1EF] border border-[#0C1A2B]/15 p-5 sm:p-6 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <h3 className="text-xl font-display text-[#0C1A2B]">{job.role}</h3>
                    <p className="text-sm font-semibold text-[#184F56]">
                      {job.company} ({job.mode})
                    </p>
                  </div>
                  <span className="text-sm font-medium text-[#0C1A2B]/80 shrink-0">{job.period}</span>
                </div>
                <ul className="list-disc pl-5 space-y-1.5 measure text-sm sm:text-base text-[#0C1A2B]/90">
                  {job.highlights.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <p className="text-xs sm:text-sm text-[#184F56] font-medium">
                  Stack: {job.stack.join(', ')}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Projects -PolicyVault Nexus first with four-gate pipeline */}
        <section aria-labelledby="projects-heading" className="space-y-6 border-b border-[#0C1A2B]/15 pb-10">
          <h2 id="projects-heading" className="text-2xl sm:text-3xl font-display text-[#0C1A2B]">
            Selected Systems &amp; Projects
          </h2>

          {primaryProject && (
            <article className="rounded-lg bg-[#E8F1EF] text-[#0C1A2B] border border-[#0C1A2B]/15 p-6 sm:p-7 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs sm:text-sm font-semibold text-[#184F56]">
                    {primaryProject.proofBadge}
                  </p>
                  <h3 className="text-2xl font-display text-[#0C1A2B]">
                    {primaryProject.name}
                  </h3>
                  <p className="text-sm text-[#184F56]">
                    {primaryProject.domain} · {primaryProject.period}
                  </p>
                </div>
                <a
                  href={primaryProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-md bg-[#FFC24B] text-[#0C1A2B] text-sm font-semibold shrink-0 hover:bg-[#ffd073] transition-colors no-print"
                >
                  View repository
                </a>
              </div>

              <p className="measure text-sm sm:text-base text-[#0C1A2B]/95">
                {primaryProject.summary}
              </p>

              {/* Four-gate pipeline (explicit sequence) */}
              <div className="space-y-2.5">
                <h4 className="text-sm font-semibold text-[#184F56]">
                  Four-Gate Zero-Persistence Pipeline
                </h4>
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {primaryProject.flowSteps.map((gate) => (
                    <li
                      key={gate.step}
                      className="rounded-md border border-[#0C1A2B]/15 bg-[#CFE6E1] p-3.5 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#184F56]">
                        <span>Gate {gate.step}</span>
                        <span>{gate.endpoint}</span>
                      </div>
                      <div className="text-base font-semibold text-[#0C1A2B]">{gate.label}</div>
                      <div className="text-xs text-[#184F56]">{gate.tech}</div>
                      <p className="text-xs sm:text-sm text-[#0C1A2B]/90 pt-1">{gate.detail}</p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Threat -> Countermeasure */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {primaryProject.tradeOffs.map((pair, idx) => (
                  <div
                    key={idx}
                    className="rounded-md border border-[#0C1A2B]/15 bg-[#CFE6E1] p-3.5 space-y-2 text-xs sm:text-sm"
                  >
                    <div>
                      <span className="font-semibold text-[#7A3E1E]">Threat: </span>
                      <span className="text-[#0C1A2B]/90">{pair.threat}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#184F56]">Countermeasure: </span>
                      <span className="text-[#0C1A2B]">{pair.countermeasure}</span>
                    </div>
                  </div>
                ))}
              </div>

              {primaryProject.securitySpec && (
                <div className="text-xs sm:text-sm text-[#184F56] space-y-1 border-t border-[#0C1A2B]/15 pt-3">
                  <p>
                    <strong className="text-[#0C1A2B]">Controls:</strong> {primaryProject.securitySpec.controls}
                  </p>
                  <p>
                    <strong className="text-[#0C1A2B]">Auditability:</strong> {primaryProject.securitySpec.audit}
                  </p>
                </div>
              )}

              <p className="text-xs font-mono text-[#184F56]">
                Stack: {primaryProject.stack.join(' / ')}
              </p>
            </article>
          )}

          {[
            { heading: 'Core Systems', items: coreSystems },
            { heading: 'Additional Engineering & Research', items: additionalSystems }
          ].map(
            (group) =>
              group.items.length > 0 && (
                <div key={group.heading} className="space-y-4">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#184F56]">
                    {group.heading}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {group.items.map((proj) => (
                      <article
                        key={proj.id}
                        className="rounded-lg bg-[#E8F1EF] border border-[#0C1A2B]/15 p-5 flex flex-col justify-between gap-3"
                      >
                        <div className="space-y-2">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-xs font-semibold text-[#184F56]">{proj.domain}</span>
                            <span className="text-xs text-[#0C1A2B]/75">{proj.period}</span>
                          </div>
                          <h4 className="text-lg font-display text-[#0C1A2B]">{proj.name}</h4>
                          <p className="text-xs font-semibold text-[#0C1A2B]/85">{proj.proofBadge}</p>
                          <p className="text-sm text-[#0C1A2B]/90">{proj.summary}</p>
                        </div>

                        <div className="space-y-2 pt-2 border-t border-[#0C1A2B]/10">
                          <p className="text-xs font-mono text-[#184F56]">{proj.stack.join(' / ')}</p>
                          <div className="flex flex-wrap gap-3 text-sm font-medium no-print">
                            <a
                              href={proj.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center min-h-[44px] text-[#0C1A2B] underline underline-offset-4 hover:text-[#184F56]"
                            >
                              GitHub
                            </a>
                            {proj.secondaryUrl && (
                              <a
                                href={proj.secondaryUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center min-h-[44px] text-[#0C1A2B] underline underline-offset-4 hover:text-[#184F56]"
                              >
                                Companion repo
                              </a>
                            )}
                            {proj.demoUrl && (
                              <a
                                href={proj.demoUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center min-h-[44px] text-[#0C1A2B] underline underline-offset-4 hover:text-[#184F56]"
                              >
                                Demo video
                              </a>
                            )}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )
          )}
        </section>

        {/* Awards & IP */}
        <section aria-labelledby="awards-heading" className="space-y-5 border-b border-[#0C1A2B]/15 pb-10">
          <h2 id="awards-heading" className="text-2xl sm:text-3xl font-display text-[#0C1A2B]">
            Awards &amp; Intellectual Property
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {awards.map((award) => (
              <div
                key={`${award.title}-${award.year}`}
                className="rounded-lg bg-[#E8F1EF] border border-[#0C1A2B]/15 p-4 space-y-1"
              >
                <div className="flex items-baseline justify-between gap-2 text-xs font-semibold text-[#184F56]">
                  <span>{award.rank}</span>
                  <span>{award.year}</span>
                </div>
                <h3 className="text-base font-display text-[#0C1A2B]">{award.title}</h3>
                <p className="text-sm text-[#0C1A2B]/85">{award.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section aria-labelledby="education-heading" className="space-y-5 border-b border-[#0C1A2B]/15 pb-10">
          <h2 id="education-heading" className="text-2xl sm:text-3xl font-display text-[#0C1A2B]">
            Education
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {education.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-lg bg-[#E8F1EF] border border-[#0C1A2B]/15 p-5 space-y-1.5"
              >
                <div className="flex items-baseline justify-between gap-2 text-xs font-semibold text-[#184F56]">
                  <span>{edu.period}</span>
                  <span>{edu.score}</span>
                </div>
                <h3 className="text-lg font-display text-[#0C1A2B]">{edu.degree}</h3>
                <p className="text-sm text-[#0C1A2B]/85">
                  {edu.institution} — {edu.location}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Leadership */}
        <section aria-labelledby="leadership-heading" className="space-y-5 border-b border-[#0C1A2B]/15 pb-10">
          <h2 id="leadership-heading" className="text-2xl sm:text-3xl font-display text-[#0C1A2B]">
            Leadership &amp; Community
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {leadership.map((item) => (
              <div
                key={`${item.role}-${item.org}`}
                className="rounded-lg bg-[#E8F1EF] border border-[#0C1A2B]/15 p-4 space-y-1"
              >
                <div className="flex items-baseline justify-between gap-2 text-xs font-semibold text-[#184F56]">
                  <span>{item.org}</span>
                  <span>{item.period}</span>
                </div>
                <h3 className="text-base font-display text-[#0C1A2B]">{item.role}</h3>
                <p className="text-sm text-[#0C1A2B]/85">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section aria-labelledby="skills-heading" className="space-y-5 border-b border-[#0C1A2B]/15 pb-10">
          <h2 id="skills-heading" className="text-2xl sm:text-3xl font-display text-[#0C1A2B]">
            Technical Skills
          </h2>
          <div className="rounded-lg bg-[#E8F1EF] border border-[#0C1A2B]/15 divide-y divide-[#0C1A2B]/10">
            {skills.map((group) => (
              <div key={group.category} className="p-4 sm:p-5 flex flex-col sm:flex-row gap-2 sm:gap-6">
                <h3 className="sm:w-48 shrink-0 text-sm font-semibold text-[#184F56]">
                  {group.category}
                </h3>
                <p className="text-sm sm:text-base text-[#0C1A2B]">
                  {group.items.join(', ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Closing Links */}
        <footer className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <div className="space-y-1">
            <p className="text-base font-display text-[#0C1A2B]">{owner.fullName}</p>
            <p className="text-sm text-[#184F56]">{owner.location}</p>
          </div>
          <div className="flex flex-wrap gap-3 no-print">
            <a
              href={owner.cvUrl}
              download="Soham_Penshanwar_CV.pdf"
              className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-md bg-[#0C1A2B] text-[#E8F1EF] text-sm font-semibold"
            >
              Download CV
            </a>
            <a
              href={`mailto:${owner.email}`}
              className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-md border border-[#0C1A2B]/30 bg-[#E8F1EF] text-[#0C1A2B] text-sm font-medium"
            >
              Email me
            </a>
            <a
              href={owner.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-md border border-[#0C1A2B]/30 bg-[#E8F1EF] text-[#0C1A2B] text-sm font-medium"
            >
              GitHub
            </a>
            <a
              href={owner.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-md border border-[#0C1A2B]/30 bg-[#E8F1EF] text-[#0C1A2B] text-sm font-medium"
            >
              LinkedIn
            </a>
          </div>
        </footer>
      </main>
    </div>
  )
}
