import React, { useEffect, useState } from 'react'
import { Icon } from './Icons'

const TRACE_PRESETS = [
  {
    id: 'policyvault',
    tabLabel: 'PolicyVault',
    endpoint: 'POST /vault/create',
    status: '200 OK · 38ms',
    accent: 'emerald',
    nodes: [
      { title: 'Consent Auth', sub: 'OTP + RS256' },
      { title: 'FF3-1 + Fernet', sub: 'Tokenize Field' },
      { title: 'Ephemeral Vault', sub: '0B Plaintext' }
    ],
    payload: `{
  "consent_id": "c_49957_aa",
  "compliance": ["RBI-AA", "DPDP-2023"],
  "cipher": "AES-256-Fernet + FF3-1",
  "stored_plaintext_bytes": 0
}`
  },
  {
    id: 'pinelabs-analyzer',
    tabLabel: 'Incident AI',
    endpoint: 'POST /analyze/incident',
    status: 'CRITICAL · 82/100',
    accent: 'indigo',
    nodes: [
      { title: 'Numbered Logs', sub: 'Parser + Rate' },
      { title: 'Safety Floor', sub: 'Payment >2m' },
      { title: 'Citation Guard', sub: 'Line-Verified' }
    ],
    payload: `{
  "severity": "CRITICAL",
  "score": 82,
  "floor": "Payment + >=2 services",
  "unverified_ai_claims": 0
}`
  },
  {
    id: 'redact',
    tabLabel: 'REDACT MV3',
    endpoint: 'POST /redact',
    status: '200 OK · 0B Disk',
    accent: 'emerald',
    nodes: [
      { title: 'MV3 / Tauri', sub: '75% Policy' },
      { title: 'spaCy + OpenCV', sub: 'PII + dlib' },
      { title: 'Auto-Purge', sub: 'SHA-256 Stream' }
    ],
    payload: `{
  "entities_masked": 6,
  "mode": "synthetic",
  "sha256": "68614338...ab6af12a",
  "temp_files_remaining": 0
}`
  }
]

export default function HeroTraceWidget({ onJumpToSystem }) {
  const [activeIdx, setActiveIdx] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % TRACE_PRESETS.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [paused])

  const preset = TRACE_PRESETS[activeIdx]

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="rounded-2xl border hairline-strong surface-card shadow-2xl overflow-hidden"
    >
      {/* Top Bar */}
      <div className="px-4 py-3 border-b hairline surface-subtle flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 shrink-0">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
          <span className="text-[11px] font-mono font-semibold ink-primary whitespace-nowrap">
            LIVE TRACE
          </span>
        </div>

        <div className="flex items-center gap-1 overflow-x-auto">
          {TRACE_PRESETS.map((item, idx) => {
            const active = idx === activeIdx
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveIdx(idx)
                  setPaused(true)
                }}
                className={`px-2 py-1 rounded-md text-[11px] font-mono whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/35 font-semibold'
                    : 'ink-muted hover:ink-primary'
                }`}
              >
                {item.id === 'redact' ? 'REDACT' : item.tabLabel}
              </button>
            )
          })}
        </div>
      </div>

      {/* Animated 3-Hop Data Flow */}
      <div className="p-4 sm:p-5 space-y-4 blueprint-dots">
        <div className="flex items-center justify-between text-[11px] font-mono">
          <span className="ink-primary font-semibold">{preset.endpoint}</span>
          <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
            {preset.status}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 items-center relative">
          {preset.nodes.map((node, i) => (
            <div key={node.title} className="relative">
              <div className="rounded-lg border hairline surface-card-solid p-2.5 text-center space-y-0.5">
                <div className="text-[11px] font-semibold ink-primary truncate">
                  {node.title}
                </div>
                <div className="text-[10px] font-mono ink-muted truncate">{node.sub}</div>
              </div>

              {i < preset.nodes.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -right-2.5 top-1/2 -translate-y-1/2 w-3 h-[2px] bg-indigo-500/30 overflow-hidden z-10"
                >
                  <div className="w-1.5 h-full bg-emerald-400 animate-packet" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* JSON Response Preview */}
        <pre className="rounded-xl border hairline surface-card-solid p-3.5 font-mono text-[11px] leading-relaxed ink-secondary overflow-x-auto">
          {preset.payload}
        </pre>

        <div className="flex items-center justify-between gap-2 pt-0.5">
          <span className="text-[11px] font-mono ink-muted">
            Interactive sandbox available
          </span>
          <button
            type="button"
            onClick={() => onJumpToSystem(preset.id, 'demo')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 text-white hover:bg-indigo-500 transition-colors shadow-sm shadow-indigo-500/25"
          >
            <Icon name="play" className="w-3 h-3" />
            <span>Open in Workbench</span>
          </button>
        </div>
      </div>
    </div>
  )
}
