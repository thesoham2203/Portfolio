import React, { useMemo, useState } from 'react'
import { buildPolicyVaultPayload, runRedactSimulation, SAMPLE_REDACT_TEXT } from '../missions/sandboxes'

const QUICK_SCOPES = ['KYC_PROFILE', 'MASK_PAN', 'TXN_SUMMARY']

function MiniBenchPreview({ track, onOpenLab }) {
  const [scopes, setScopes] = useState(['KYC_PROFILE', 'MASK_PAN'])
  const [redactPct, setRedactPct] = useState(50)
  const [selectedGate, setSelectedGate] = useState(0)

  const toggleScope = (scope) => {
    setScopes((prev) =>
      prev.includes(scope) ? (prev.length > 1 ? prev.filter((s) => s !== scope) : prev) : [...prev, scope]
    )
  }

  const pvOutput = useMemo(() => buildPolicyVaultPayload(scopes), [scopes])
  const redactPreview = useMemo(() => {
    const firstLine = SAMPLE_REDACT_TEXT.split('\n')[0] + '\n' + SAMPLE_REDACT_TEXT.split('\n')[1]
    return runRedactSimulation(firstLine, redactPct, 'mask')
  }, [redactPct])

  if (track.defaultSandbox === 'marketlens') {
    const gates = [
      { code: 0, label: 'Clean commit', note: '0 diffs across 2,289 replay rows', tone: 'text-verified bg-verified-wash border-verified/30' },
      { code: 1, label: 'Schema drift', note: 'Atomic Parquet swap blocked', tone: 'text-crimson bg-crimson-wash border-crimson/30' },
      { code: 2, label: 'CSV revision', note: 'Historical checksum mismatch', tone: 'text-amber bg-amber-wash border-amber/30' },
      { code: 3, label: 'Calendar gap', note: 'Missing trading day halted', tone: 'text-amber bg-amber-wash border-amber/30' }
    ]
    const active = gates[selectedGate]

    return (
      <div className="space-y-3.5 animate-panel-in">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-ink">MarketLens Vol replay gate</span>
          <span className="font-mono text-xs font-medium text-verified">32/32 pytest</span>
        </div>

        <div className="space-y-2.5">
          <div>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="text-slate">Realized var vs NSE monthly vol</span>
              <span className="font-mono font-semibold text-ink">r = 0.9967</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-paper">
              <div className="h-full rounded-full bg-cobalt transition-all duration-300" style={{ width: '99.67%' }} />
            </div>
          </div>
          <div>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="text-slate">Monthly-expiry IV vs India VIX</span>
              <span className="font-mono font-semibold text-ink">r = 0.9829</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-paper">
              <div className="h-full rounded-full bg-verified transition-all duration-300" style={{ width: '98.29%' }} />
            </div>
          </div>
          <div>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="text-slate">Comparison baseline</span>
              <span className="font-mono font-medium text-slate">r = 0.9137</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-paper">
              <div className="h-full rounded-full bg-slate/45 transition-all duration-300" style={{ width: '91.37%' }} />
            </div>
          </div>
        </div>

        <div>
          <p className="mb-1.5 text-xs text-slate">Simulate CLI exit code:</p>
          <div className="grid grid-cols-4 gap-1.5">
            {gates.map((g) => (
              <button
                key={g.code}
                type="button"
                onClick={() => setSelectedGate(g.code)}
                aria-pressed={selectedGate === g.code}
                className={`rounded-md border px-2 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  selectedGate === g.code
                    ? 'border-cobalt bg-cobalt text-white'
                    : 'border-line bg-paper text-ink hover:border-cobalt/50'
                }`}
              >
                exit {g.code}
              </button>
            ))}
          </div>
          <div className={`mt-2 rounded-md border px-3 py-2 text-xs ${active.tone}`}>
            <span className="font-semibold">{active.label}:</span> {active.note}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onOpenLab('marketlens')}
          className="text-xs font-semibold text-cobalt hover:underline"
        >
          Open full MarketLens explorer
        </button>
      </div>
    )
  }

  if (track.defaultSandbox === 'redact') {
    return (
      <div className="space-y-3.5 animate-panel-in">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-ink">RE-DACT live masker</span>
          <span className="font-mono text-xs font-medium text-cobalt">{redactPct}% policy</span>
        </div>

        <div>
          <label htmlFor="hero-redact-slider" className="mb-1.5 flex items-center justify-between text-xs text-slate">
            <span>Masking intensity</span>
            <span>{redactPreview.detections.length} entities caught</span>
          </label>
          <input
            id="hero-redact-slider"
            type="range"
            min="25"
            max="100"
            step="25"
            value={redactPct}
            onChange={(e) => setRedactPct(Number(e.target.value))}
            className="cobalt-slider"
          />
          <div className="mt-1 flex justify-between font-mono text-[11px] text-slate">
            <span>25%</span>
            <span>50%</span>
            <span>75%</span>
            <span>100%</span>
          </div>
        </div>

        <pre className="overflow-x-auto rounded-md border border-line bg-paper p-3 font-mono text-[11.5px] leading-relaxed text-ink whitespace-pre-wrap">
          {redactPreview.output}
        </pre>

        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] text-verified">persisted_bytes: 0</span>
          <button
            type="button"
            onClick={() => onOpenLab('redact')}
            className="text-xs font-semibold text-cobalt hover:underline"
          >
            Open full redaction lab
          </button>
        </div>
      </div>
    )
  }

  if (track.defaultSandbox === 'incident') {
    return (
      <div className="space-y-3.5 animate-panel-in">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-ink">AI Incident citation guard</span>
          <span className="rounded-md bg-crimson-wash px-2 py-0.5 font-mono text-[11px] font-semibold text-crimson">
            CRITICAL · floor locked
          </span>
        </div>

        <div className="space-y-2 rounded-md border border-line bg-paper p-3 font-mono text-[11.5px]">
          <div className="flex items-start gap-2 text-verified">
            <span className="shrink-0 font-bold">[PASS]</span>
            <span>Line 4 [checkout-svc]: Circuit breaker OPEN waiting on payment-api.</span>
          </div>
          <div className="flex items-start gap-2 text-crimson line-through opacity-80">
            <span className="shrink-0 font-bold no-underline">[STRIP]</span>
            <span>Line 19 [redis-cache]: Cache eviction storm (line not in log).</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs">
          <span className="font-mono text-verified">unverified_ai_claims: 0</span>
          <button
            type="button"
            onClick={() => onOpenLab('incident')}
            className="font-semibold text-cobalt hover:underline"
          >
            Edit logs in live lab
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-3.5 animate-panel-in">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-ink">PolicyVault consent gate</span>
        <span className="font-mono text-xs font-medium text-verified">0 bytes plaintext</span>
      </div>

      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Toggle consent scopes">
        {QUICK_SCOPES.map((scope) => {
          const active = scopes.includes(scope)
          return (
            <button
              key={scope}
              type="button"
              onClick={() => toggleScope(scope)}
              aria-pressed={active}
              className={`rounded-md border px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                active
                  ? 'border-cobalt bg-cobalt text-white'
                  : 'border-line bg-paper text-slate hover:border-cobalt/50 hover:text-ink'
              }`}
            >
              {active ? '− ' : '+ '}
              {scope}
            </button>
          )
        })}
      </div>

      <pre className="max-h-36 overflow-auto thin-scroll rounded-md border border-line bg-paper p-3 font-mono text-[11px] leading-relaxed text-ink">
        {JSON.stringify(
          {
            policy_engine: pvOutput.policy_engine,
            cipher: 'FF3-1 + AES-256-GCM',
            stored_plaintext_bytes: pvOutput.stored_plaintext_bytes,
            fields: Object.keys(pvOutput.fields)
          },
          null,
          2
        )}
      </pre>

      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] text-slate">Copyright SW-49957/2025-CO</span>
        <button
          type="button"
          onClick={() => onOpenLab('policyvault')}
          className="text-xs font-semibold text-cobalt hover:underline"
        >
          Inspect full gateway
        </button>
      </div>
    </div>
  )
}

export default function HeroWorkbench({ owner, tracks, activeTrack, onSelectTrack, onOpenLab, onOpenAssistant }) {
  return (
    <section id="top" className="border-b border-line bg-paper">
      <div className="mx-auto max-w-6xl px-5 pb-14 pt-8 sm:px-8 sm:pb-16 sm:pt-12">
        {/* Role Lens Switcher — directly derived from the 5 PDFs inside CVs/ */}
        <div className="mb-8 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium text-slate">
            Switch lens to re-tailor projects, lab preview, and CV download:
          </p>
          <div
            role="tablist"
            aria-label="Engineering role lens"
            className="flex flex-wrap gap-1.5"
          >
            {tracks.map((track) => {
              const isSelected = track.id === activeTrack.id
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectTrack(track.id)}
                  className={`min-h-[38px] rounded-md border px-3 py-1.5 text-sm font-semibold transition-colors ${
                    isSelected
                      ? 'border-cobalt bg-cobalt text-white'
                      : 'border-line bg-bench text-ink hover:border-cobalt/60 hover:text-cobalt'
                  }`}
                >
                  {track.shortLabel}
                </button>
              )
            })}
          </div>
        </div>

        {/* Main Hero Split */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Anchor */}
          <div className="lg:col-span-7 animate-hero-settle">
            <h1 className="max-w-[18ch] text-[clamp(2.35rem,5.2vw,4.25rem)] font-extrabold tracking-[-0.04em] text-ink">
              {activeTrack.headline}
            </h1>

            <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-slate">
              {activeTrack.summary}
            </p>

            <p className="mt-3 text-sm font-medium text-ink">
              {owner.role} ({owner.location}). {owner.educationHeadline}.
            </p>

            {/* Primary Actions — plain active verbs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={activeTrack.pdfUrl}
                download
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-cobalt px-5 py-2.5 text-sm font-semibold text-white hover:bg-cobalt-deep transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
                </svg>
                <span>Download {activeTrack.shortLabel} CV</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenLab(activeTrack.defaultSandbox)}
                className="inline-flex min-h-[46px] items-center rounded-md border border-line bg-bench px-5 py-2.5 text-sm font-semibold text-ink hover:border-cobalt hover:text-cobalt transition-colors"
              >
                Try interactive lab
              </button>

              <button
                type="button"
                onClick={onOpenAssistant}
                className="inline-flex min-h-[46px] items-center px-3 py-2.5 text-sm font-semibold text-slate hover:text-cobalt transition-colors"
              >
                Ask about my work
              </button>
            </div>

            {/* Grounded Verified Proof Strip */}
            <dl
              key={activeTrack.id}
              className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6 animate-panel-in"
            >
              {activeTrack.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-xs text-slate">{stat.label}</dt>
                  <dd className="mt-1 text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Live Interactive Workbench */}
          <aside
            aria-label="Live interactive preview"
            className="workbench-surface rounded-xl border border-line p-5 lg:col-span-5"
          >
            {/* Author Strip */}
            <div className="mb-5 flex items-center gap-3.5 border-b border-line pb-4">
              <img
                src={owner.photo}
                alt={owner.name}
                width="56"
                height="56"
                className="h-14 w-14 rounded-lg object-cover object-top border border-line bg-paper"
              />
              <div className="min-w-0">
                <p className="text-base font-bold text-ink truncate">{owner.fullName}</p>
                <p className="text-xs text-slate truncate">{owner.availability}</p>
                <div className="mt-1.5 flex items-center gap-3 text-xs font-semibold">
                  <a
                    href={owner.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-cobalt hover:underline"
                  >
                    GitHub ({owner.publicReposCount})
                  </a>
                  <a
                    href={owner.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate hover:text-cobalt hover:underline"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>

            {/* Active Mini Interactive System */}
            <MiniBenchPreview track={activeTrack} onOpenLab={onOpenLab} />
          </aside>
        </div>
      </div>
    </section>
  )
}
