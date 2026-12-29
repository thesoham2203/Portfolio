import React from 'react'
import story from '../data/story.json'
import { useTheme } from '../ledger/theme'

export default function ResumePage() {
  const { owner, experience, education, projects, awards, leadership, skills } = story
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen bg-ground text-ink">
      <div className="mx-auto max-w-4xl px-5 py-8 sm:px-8 sm:py-12">
        <nav aria-label="Resume navigation" className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-4 no-print">
          <a href="/" className="text-sm font-semibold text-accent hover:underline">
            Back to evidence rack
          </a>
          <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
            <a href={owner.cvUrl} download className="rounded border border-accent bg-accent px-3.5 py-1.5 text-accent-ink hover:opacity-90">
              Download PDF CV
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              className="rounded border border-rule bg-surface px-3 py-1.5 text-xs font-semibold text-ink hover:border-accent"
            >
              {theme === 'dark' ? 'Light mode' : 'Dark mode'}
            </button>
            <a href={owner.links.github} target="_blank" rel="noreferrer" className="text-muted hover:text-accent">
              GitHub
            </a>
            <a href={owner.links.linkedin} target="_blank" rel="noreferrer" className="text-muted hover:text-accent">
              LinkedIn
            </a>
          </div>
        </nav>

        <main className="rounded-xl border border-line bg-bench p-6 sm:p-10 space-y-8">
          <header className="border-b border-line pb-6">
            <h1 className="font-display text-3xl font-normal tracking-[-0.015em] text-ink sm:text-4xl">
              {owner.fullName}
            </h1>
            <p className="mt-1 text-base font-semibold text-cobalt">{owner.role}</p>
            <p className="mt-1 text-sm text-slate">{owner.educationHeadline}</p>
            <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-ink">{owner.tagline}</p>
            <p className="mt-3 text-xs text-slate">
              {owner.location} | <a href={owner.links.phone} className="text-ink hover:text-cobalt">{owner.phone}</a> |{' '}
              <a href={owner.links.email} className="text-ink hover:text-cobalt">{owner.email}</a>
            </p>
          </header>

          {/* 5 Specialized CVs */}
          <section className="no-print">
            <h2 className="font-display text-lg font-normal text-ink">Specialized CV downloads</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {owner.cvTracks.map((track) => (
                <a
                  key={track.id}
                  href={track.pdfUrl}
                  download
                  className="rounded-md border border-line bg-paper px-3 py-1.5 text-xs font-semibold text-ink hover:border-cobalt hover:text-cobalt"
                >
                  {track.label} PDF
                </a>
              ))}
            </div>
          </section>

          <section>
            <h2 className="border-b border-line pb-1.5 text-lg font-extrabold text-ink">Experience</h2>
            <div className="mt-4 space-y-5">
              {experience.map((job) => (
                <article key={`${job.company}-${job.period}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-bold text-ink">
                      {job.role} — {job.company}
                    </h3>
                    <span className="font-mono text-xs text-slate">{job.period}</span>
                  </div>
                  <p className="text-xs text-slate">{job.mode}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink">
                    {job.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section>
            <h2 className="border-b border-line pb-1.5 text-lg font-extrabold text-ink">Projects</h2>
            <div className="mt-4 space-y-4">
              {projects.map((p) => (
                <article key={p.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-ink">
                      {p.githubUrl ? (
                        <a href={p.githubUrl} target="_blank" rel="noreferrer" className="hover:text-accent hover:underline">
                          {p.name}
                        </a>
                      ) : (
                        <span>
                          {p.name} <span className="font-mono text-xs font-normal text-warn">(Private)</span>
                        </span>
                      )}
                    </h3>
                    <span className="font-mono text-xs text-slate">{p.period}</span>
                  </div>
                  <p className="text-xs font-semibold text-verified">{p.proofBadge}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink">{p.summary}</p>
                  <p className="mt-1 text-xs text-slate">{p.stack.join(', ')}</p>
                </article>
              ))}
            </div>
          </section>

          <section>
            <h2 className="border-b border-line pb-1.5 text-lg font-extrabold text-ink">Education</h2>
            <div className="mt-4 space-y-3">
              {education.map((edu) => (
                <div key={edu.degree} className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-ink">{edu.degree}</h3>
                    <p className="text-xs text-slate">{edu.institution} ({edu.location})</p>
                  </div>
                  <span className="font-mono text-xs text-ink">
                    {edu.period} · {edu.score}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="border-b border-line pb-1.5 text-lg font-extrabold text-ink">Awards & registered IP</h2>
            <ul className="mt-3 space-y-1.5 text-sm text-ink">
              {awards.map((a) => (
                <li key={`${a.title}-${a.year}`}>
                  <span className="font-bold">{a.rank}</span> — {a.title} ({a.detail}, {a.year})
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="border-b border-line pb-1.5 text-lg font-extrabold text-ink">Leadership</h2>
            <ul className="mt-3 space-y-1.5 text-sm text-ink">
              {leadership.map((l) => (
                <li key={`${l.role}-${l.org}`}>
                  <span className="font-bold">{l.role}</span> — {l.org} ({l.period})
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="border-b border-line pb-1.5 text-lg font-extrabold text-ink">Technical skills</h2>
            <dl className="mt-3 space-y-2 text-sm">
              {skills.map((group) => (
                <div key={group.category}>
                  <dt className="inline font-bold text-ink">{group.category}: </dt>
                  <dd className="inline text-slate">{group.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </section>
        </main>
      </div>
    </div>
  )
}
