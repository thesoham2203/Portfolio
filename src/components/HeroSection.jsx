import React, { useState } from 'react'
import { PROFILE, PROOF_HIGHLIGHTS } from '../data/portfolioData'
import HeroTraceWidget from './HeroTraceWidget'
import { Icon } from './Icons'

export default function HeroSection({ onSelectSystem }) {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <section id="top" className="pt-10 sm:pt-14 pb-12 border-b hairline">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Crisp Recruiter Overview */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-4">
            <img
              src={PROFILE.photo}
              alt={PROFILE.name}
              className="w-16 h-16 rounded-2xl object-cover border hairline-strong shadow-lg shrink-0"
            />
            <div className="space-y-1.5 min-w-0">
              <div className="inline-flex items-start gap-2 text-xs font-mono text-emerald-700 dark:text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                <span>{PROFILE.availability}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-display font-extrabold tracking-tight leading-none bg-gradient-to-r from-slate-900 via-indigo-700 to-emerald-700 dark:from-white dark:via-indigo-200 dark:to-emerald-300 bg-clip-text text-transparent">
                {PROFILE.name}
              </h1>
              <p className="text-xs sm:text-sm font-medium ink-secondary">
                {PROFILE.headline}
              </p>
            </div>
          </div>

          <p className="text-sm sm:text-base leading-relaxed ink-secondary max-w-2xl">
            {PROFILE.summary}
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={PROFILE.cvUrl}
              download="Soham_Penshanwar_CV.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-gradient-to-r from-indigo-600 to-emerald-600 text-white hover:opacity-95 transition-opacity shadow-md shadow-indigo-500/20"
            >
              <Icon name="download" className="w-4 h-4" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border hairline surface-card text-sm font-medium ink-primary hover:hairline-strong transition-colors"
            >
              <Icon name={copied ? 'check' : 'mail'} className="w-4 h-4 ink-secondary" />
              <span>{copied ? 'Copied!' : PROFILE.email}</span>
            </button>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border hairline surface-card text-sm font-medium ink-secondary hover:ink-primary hover:hairline-strong transition-colors"
            >
              <Icon name="github" className="w-4 h-4" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border hairline surface-card text-sm font-medium ink-secondary hover:ink-primary hover:hairline-strong transition-colors"
            >
              <Icon name="linkedin" className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
          </div>

          {/* 2x2 Verified Proof Anchors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {PROOF_HIGHLIGHTS.map((item) => {
              const clickable = Boolean(item.systemId)
              const Tag = clickable ? 'button' : 'div'
              return (
                <Tag
                  key={item.label}
                  type={clickable ? 'button' : undefined}
                  onClick={
                    clickable ? () => onSelectSystem(item.systemId, 'architecture', true) : undefined
                  }
                  className={`text-left rounded-xl border hairline surface-card p-3.5 transition-all ${
                    clickable ? 'hover:hairline-strong hover:-translate-y-0.5 cursor-pointer group' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold ink-primary">{item.label}</span>
                    {clickable && (
                      <Icon
                        name="arrowRight"
                        className="w-3.5 h-3.5 ink-muted group-hover:translate-x-0.5 transition-transform"
                      />
                    )}
                  </div>
                  <p className="text-xs ink-muted mt-1 leading-snug">{item.detail}</p>
                </Tag>
              )
            })}
          </div>
        </div>

        {/* Right: Live Interactive Hero Trace Widget */}
        <div className="lg:col-span-5">
          <HeroTraceWidget
            onJumpToSystem={(id, tab) => onSelectSystem(id, tab, true)}
          />
        </div>
      </div>
    </section>
  )
}
