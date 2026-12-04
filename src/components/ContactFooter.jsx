import React, { useState } from 'react'
import { PROFILE } from '../data/portfolioData'
import { Icon } from './Icons'

export default function ContactFooter() {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <footer id="contact" className="py-12 scroll-mt-16">
      <div className="rounded-2xl border hairline-strong surface-card codex-frame p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 max-w-xl relative z-10">
          <div className="inline-flex items-start gap-2 text-xs font-mono text-emerald-700 dark:text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0 animate-pulse" />
            <span>Safehouse Comms Open · Full-Time Roles · Consulting · Collaborations</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-display font-bold tracking-tight ink-primary">
            Ready to deploy something reliable.
          </h2>
          <p className="text-sm ink-secondary leading-relaxed">
            Operating out of {PROFILE.location}. Reach out directly by email or download my full PDF resume.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0 relative z-10">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-hud font-bold uppercase tracking-wider bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 hover:from-amber-400 hover:to-amber-500 transition-all shadow-md"
          >
            <Icon name="mail" className="w-4 h-4" />
            <span>Email Me</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border hairline surface-subtle text-sm font-medium ink-primary hover:hairline-strong transition-colors"
          >
            <Icon name={copied ? 'check' : 'copy'} className="w-4 h-4 ink-secondary" />
            <span>{copied ? 'Copied!' : 'Copy Email'}</span>
          </button>

          <a
            href={PROFILE.cvUrl}
            download="Soham_Penshanwar_CV.pdf"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border hairline surface-subtle text-sm font-medium ink-secondary hover:ink-primary hover:hairline-strong transition-colors"
          >
            <Icon name="download" className="w-4 h-4" />
            <span>CV PDF</span>
          </a>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono ink-muted">
        <span>
          {PROFILE.fullName} · {PROFILE.location}
        </span>
        <div className="flex items-center gap-4">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:ink-primary">
            GitHub
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:ink-primary">
            LinkedIn
          </a>
          <a href={`mailto:${PROFILE.email}`} className="hover:ink-primary">
            {PROFILE.email}
          </a>
        </div>
      </div>
    </footer>
  )
}
