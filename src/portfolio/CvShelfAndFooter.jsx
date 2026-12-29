import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function CvShelfAndFooter({ owner, tracks, activeTrack, onSelectTrack, onOpenAssistant }) {
  const [copied, setCopied] = useState('')

  const copyValue = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(label)
      setTimeout(() => setCopied(''), 2000)
    } catch {
      setCopied('')
    }
  }

  return (
    <>
      <section id="cvs" className="border-b border-line bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
                Five role-tailored CVs
              </h2>
              <p className="mt-2 max-w-[60ch] text-base text-slate">
                Grab the exact one-page PDF built for your team's role, or switch to the zero-JavaScript static web resume.
              </p>
            </div>
            <Link
              to="/resume"
              className="inline-flex min-h-[40px] items-center rounded-md border border-line bg-bench px-4 py-2 text-sm font-semibold text-ink hover:border-cobalt hover:text-cobalt transition-colors self-start md:self-auto"
            >
              Open static resume
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {tracks.map((track) => {
              const isSelected = track.id === activeTrack.id
              return (
                <div
                  key={track.id}
                  className={`flex flex-col justify-between rounded-xl border p-5 transition-colors ${
                    isSelected
                      ? 'border-cobalt bg-bench shadow-[inset_3px_0_0_#1338BE]'
                      : 'border-line bg-bench hover:border-cobalt/50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-ink">{track.label}</h3>
                      {isSelected && (
                        <span className="rounded bg-cobalt-wash px-2 py-0.5 text-[11px] font-semibold text-cobalt-deep">
                          Active lens
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate">{track.bestFor}</p>
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-line pt-3.5">
                    <a
                      href={track.pdfUrl}
                      download
                      className="inline-flex flex-1 min-h-[38px] items-center justify-center rounded-md bg-cobalt px-3 py-1.5 text-xs font-semibold text-white hover:bg-cobalt-deep transition-colors"
                    >
                      Download PDF
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectTrack(track.id)
                        window.scrollTo({ top: 0, behavior: 'smooth' })
                      }}
                      className="inline-flex min-h-[38px] items-center justify-center rounded-md border border-line bg-paper px-3 py-1.5 text-xs font-semibold text-ink hover:border-cobalt hover:text-cobalt transition-colors"
                    >
                      Apply lens
                    </button>
                  </div>
                </div>
              )
            })}

            {/* Direct Latest General CV */}
            <div className="flex flex-col justify-between rounded-xl border border-line bg-ink p-5 text-white">
              <div>
                <h3 className="text-base font-bold">Contact & direct outreach</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                  {owner.availability}. Based in {owner.location}.
                </p>
                <div className="mt-4 space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2 rounded-md bg-white/10 px-3 py-2">
                    <a href={owner.links.email} className="truncate font-mono text-white hover:underline">
                      {owner.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => copyValue('email', owner.email)}
                      className="shrink-0 font-semibold text-white/90 hover:text-white underline"
                    >
                      {copied === 'email' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-2 rounded-md bg-white/10 px-3 py-2">
                    <a href={owner.links.phone} className="font-mono text-white hover:underline">
                      {owner.phone}
                    </a>
                    <button
                      type="button"
                      onClick={() => copyValue('phone', owner.phone)}
                      className="shrink-0 font-semibold text-white/90 hover:text-white underline"
                    >
                      {copied === 'phone' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 pt-3 border-t border-white/15">
                <a
                  href={owner.cvUrl}
                  download
                  className="inline-flex min-h-[38px] items-center rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-ink hover:bg-paper transition-colors"
                >
                  Latest CV PDF
                </a>
                <button
                  type="button"
                  onClick={onOpenAssistant}
                  className="inline-flex min-h-[38px] items-center rounded-md border border-white/30 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  Ask Portfolio AI
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-bench py-8 no-print">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 text-xs text-slate sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            <span className="font-semibold text-ink">{owner.fullName}</span> · Zero cookies, zero analytics, self-hosted fonts only.
          </p>
          <div className="flex flex-wrap items-center gap-4 font-semibold">
            <a href={owner.links.github} target="_blank" rel="noreferrer" className="hover:text-cobalt">
              GitHub
            </a>
            <a href={owner.links.linkedin} target="_blank" rel="noreferrer" className="hover:text-cobalt">
              LinkedIn
            </a>
            <a href={owner.links.email} className="hover:text-cobalt">
              Email
            </a>
            <Link to="/resume" className="hover:text-cobalt">
              Static resume
            </Link>
          </div>
        </div>
      </footer>
    </>
  )
}
