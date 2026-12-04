import React, { useState } from 'react'
import { PROFILE, PROOF_HIGHLIGHTS } from '../data/portfolioData'
import { formatBounty } from '../utils/gameState'
import HeroTraceWidget from './HeroTraceWidget'
import { Icon } from './Icons'

export default function HeroSection({ progression, onSelectSystem }) {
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
    <section id="top" className="pt-9 sm:pt-12 pb-10 border-b hairline">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Instant Recruiter Dossier + Clearance Status */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {PROFILE.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border hairline surface-card ink-gold">
              <span>{progression.rankTitle}</span>
              <span>·</span>
              <span>฿ {formatBounty(progression.totalBounty)}</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative shrink-0">
              <img
                src={PROFILE.photo}
                alt={PROFILE.name}
                className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl object-cover border-2 border-amber-500/45 shadow-lg"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 -right-1.5 px-1.5 py-0.5 rounded bg-amber-500 text-slate-950 font-mono text-[9px] font-bold shadow"
              >
                {progression.stars}★
              </span>
            </div>

            <div className="space-y-1 min-w-0">
              <h1 className="text-3xl sm:text-4xl lg:text-[2.55rem] font-display font-extrabold tracking-tight leading-none ink-primary">
                {PROFILE.name}
              </h1>
              <p className="text-xs sm:text-sm font-medium ink-secondary">{PROFILE.headline}</p>
            </div>
          </div>

          <p className="text-sm sm:text-base leading-relaxed ink-secondary max-w-2xl">
            {PROFILE.summary}
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={PROFILE.cvUrl}
              download="Soham_Penshanwar_CV.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-hud font-bold uppercase tracking-wider bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 hover:from-amber-400 hover:to-amber-500 transition-all shadow-md"
            >
              <Icon name="download" className="w-4 h-4" />
              <span>Download Resume</span>
            </a>

            <a
              href="#world"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border hairline-strong surface-card text-sm font-medium ink-gold hover:bg-[var(--gold-soft)] transition-colors"
            >
              <Icon name="compass" className="w-4 h-4" />
              <span>Playable Map</span>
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

          {/* 2x2 Bounty / Proof Seals */}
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
                  className={`text-left rounded-xl border hairline surface-card rune-bevel p-3.5 transition-all ${
                    clickable ? 'hover:hairline-strong hover:-translate-y-0.5 cursor-pointer group' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-hud font-bold uppercase tracking-wider ink-gold">
                      {item.label}
                    </span>
                    {clickable && (
                      <Icon
                        name="arrowRight"
                        className="w-3.5 h-3.5 ink-muted group-hover:translate-x-0.5 transition-transform"
                      />
                    )}
                  </div>
                  <p className="text-xs ink-secondary mt-1 leading-snug">{item.detail}</p>
                </Tag>
              )
            })}
          </div>
        </div>

        {/* Right: Log Pose × Tactical Radar Live Trace */}
        <div className="lg:col-span-5">
          <HeroTraceWidget onJumpToSystem={(id, tab) => onSelectSystem(id, tab, true)} />
        </div>
      </div>
    </section>
  )
}
