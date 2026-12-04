import React, { useEffect, useState } from 'react'
import { ACHIEVEMENTS, GITHUB_FALLBACK, LEADERSHIP, PROFILE, SKILLS } from '../data/portfolioData'
import { formatBounty } from '../utils/gameState'
import { Icon } from './Icons'

const LANG_COLORS = {
  Python: '#d6a34f',
  TypeScript: '#10b981',
  JavaScript: '#38bdf8',
  PHP: '#f43f5e',
  C: '#a855f7',
  'C++': '#a855f7',
  CSS: '#fb923c'
}

export default function CredentialsSection({ progression, onSelectSystem }) {
  const [gh, setGh] = useState({
    followers: GITHUB_FALLBACK.followers,
    publicRepos: GITHUB_FALLBACK.publicRepos,
    stars: GITHUB_FALLBACK.stars,
    languages: GITHUB_FALLBACK.languages
  })

  useEffect(() => {
    let cancelled = false

    async function loadGitHub() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.handle}`),
          fetch(`https://api.github.com/users/${PROFILE.handle}/repos?per_page=100`)
        ])
        if (!userRes.ok || !reposRes.ok) return
        const user = await userRes.json()
        const repos = await reposRes.json()
        if (cancelled || !Array.isArray(repos)) return

        const counts = {}
        let totalStars = 0
        repos.forEach((r) => {
          totalStars += r.stargazers_count || 0
          if (r.language) counts[r.language] = (counts[r.language] || 0) + 1
        })

        const totalTyped = Object.values(counts).reduce((a, b) => a + b, 0) || 1
        const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1])
        const top3 = sorted.slice(0, 3)
        const otherCount = sorted.slice(3).reduce((sum, [, c]) => sum + c, 0)
        const combined = otherCount > 0 ? [...top3, ['Other', otherCount]] : top3

        let runningPct = 0
        const languages = combined.map(([name, count], idx) => {
          const pct = idx === combined.length - 1 ? Math.max(1, 100 - runningPct) : Math.round((count / totalTyped) * 100)
          runningPct += pct
          return {
            name,
            count,
            pct,
            color: LANG_COLORS[name] || '#a855f7'
          }
        })

        setGh({
          followers: user.followers ?? GITHUB_FALLBACK.followers,
          publicRepos: user.public_repos ?? repos.length,
          stars: totalStars,
          languages
        })
      } catch {
        // Keep verified fallback when offline or rate-limited
      }
    }

    loadGitHub()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section id="credentials" className="py-12 border-b hairline scroll-mt-16 space-y-10">
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1.5">
            <div className="text-xs font-mono uppercase tracking-wider ink-gold">
              Trophy Room & Dossier Stats
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold tracking-tight ink-primary">
              Awards, Copyright & Leadership
            </h2>
            <p className="text-sm ink-secondary">
              National hackathons, registered software IP, and technical community leadership.
            </p>
          </div>

          <div className="rounded-xl border hairline-strong surface-card px-3.5 py-2 text-xs font-mono flex items-center gap-3 shrink-0">
            <span className="ink-gold font-bold">{progression.rankTitle}</span>
            <span className="ink-muted">·</span>
            <span className="text-emerald-600 dark:text-emerald-400">
              {progression.missionsCleared}/3 Missions · ฿ {formatBounty(progression.totalBounty)}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {ACHIEVEMENTS.map((ach) => {
            const clickable = Boolean(ach.systemId)
            const Wrapper = clickable ? 'button' : 'div'
            return (
              <Wrapper
                key={ach.title}
                type={clickable ? 'button' : undefined}
                onClick={
                  clickable ? () => onSelectSystem(ach.systemId, 'architecture', true) : undefined
                }
                className={`text-left rounded-2xl border hairline surface-card rune-bevel p-4 transition-all ${
                  clickable ? 'hover:hairline-strong hover:-translate-y-0.5 cursor-pointer group' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold ink-gold">
                    <Icon name="trophy" className="w-3.5 h-3.5" />
                    <span>{ach.rank}</span>
                  </span>
                  <span className="text-xs font-mono ink-muted">{ach.year}</span>
                </div>
                <div className="text-sm font-display font-bold ink-primary mt-1.5 flex items-center justify-between gap-2">
                  <span>{ach.title}</span>
                  {clickable && (
                    <Icon
                      name="arrowRight"
                      className="w-3.5 h-3.5 ink-muted shrink-0 group-hover:translate-x-0.5 transition-transform"
                    />
                  )}
                </div>
                <p className="text-xs ink-muted mt-1">{ach.detail}</p>
              </Wrapper>
            )
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
          {LEADERSHIP.map((lead) => (
            <div key={`${lead.role}-${lead.org}`} className="rounded-2xl border hairline surface-subtle p-4">
              <div className="flex items-center justify-between gap-2 text-xs font-mono ink-muted">
                <span>{lead.org}</span>
                <span>{lead.period}</span>
              </div>
              <div className="text-sm font-display font-bold ink-primary mt-1">{lead.role}</div>
              <p className="text-xs ink-secondary mt-0.5 leading-relaxed">{lead.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Loadout + GTA Player Stat Bars */}
      <div className="space-y-4">
        <h3 className="text-sm font-mono uppercase tracking-wider ink-gold">
          Equipped Tech Loadout & GitHub Telemetry
        </h3>

        <div className="rounded-2xl border hairline surface-card divide-y hairline">
          {SKILLS.map((group) => (
            <div key={group.category} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
              <div className="sm:w-56 shrink-0 text-xs font-mono font-semibold ink-primary">
                {group.category}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-0.5 rounded-md text-xs font-mono border hairline surface-subtle ink-secondary"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border hairline-strong surface-card codex-frame p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-sm font-semibold ink-primary">
              <Icon name="github" className="w-4 h-4 ink-gold" />
              <span>@{PROFILE.handle}</span>
              <span className="text-xs font-mono ink-muted">
                · {gh.publicRepos} public repos · {gh.stars} stars · {gh.followers} followers
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono ink-secondary">
              {gh.languages.map((lang) => (
                <span key={lang.name} className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: lang.color }} />
                  {lang.name} ({lang.pct}%)
                </span>
              ))}
            </div>
          </div>

          <div className="w-full sm:w-56 space-y-2 shrink-0">
            <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-slate-200 dark:bg-slate-800/90 border hairline">
              {gh.languages.map((lang) => (
                <div
                  key={lang.name}
                  style={{ width: `${lang.pct}%`, backgroundColor: lang.color }}
                  title={`${lang.name}: ${lang.pct}%`}
                />
              ))}
            </div>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono ink-gold hover:underline"
            >
              <span>Inspect GitHub Fleet</span>
              <Icon name="external" className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
