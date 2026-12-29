import React, { useEffect, useMemo, useState } from 'react'
import {
  analyzeIncidentLogs,
  buildPolicyVaultPayload,
  INCIDENT_SCENARIOS,
  MARKETLENS_CLI_GATES,
  runRedactSimulation,
  SAMPLE_REDACT_TEXT,
  sha256Hex
} from '../missions/sandboxes'

const SCOPES = ['KYC_PROFILE', 'MASK_PAN', 'TXN_SUMMARY', 'ACCOUNT_BALANCE']

function PolicyVaultMini() {
  const [scopes, setScopes] = useState(['KYC_PROFILE', 'MASK_PAN'])
  const [revoked, setRevoked] = useState(false)

  const toggle = (id) => {
    setRevoked(false)
    setScopes((prev) => (prev.includes(id) ? (prev.length > 1 ? prev.filter((s) => s !== id) : prev) : [...prev, id]))
  }

  const payload = useMemo(() => buildPolicyVaultPayload(scopes), [scopes])

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Toggle consent scopes">
        {SCOPES.map((id) => {
          const active = scopes.includes(id)
          return (
            <button
              key={id}
              type="button"
              onClick={() => toggle(id)}
              aria-pressed={active}
              className={`min-h-[34px] rounded border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                active
                  ? 'border-accent bg-accent text-accent-ink'
                  : 'border-rule bg-surface text-muted hover:border-accent hover:text-ink'
              }`}
            >
              {active ? '− ' : '+ '}
              {id}
            </button>
          )
        })}
        <button
          type="button"
          onClick={() => setRevoked((r) => !r)}
          className="ml-auto min-h-[34px] rounded border border-rule bg-surface px-2.5 py-1 text-xs font-medium text-ink hover:border-diffbad hover:text-diffbad transition-colors"
        >
          {revoked ? 'Restore consent' : 'Revoke'}
        </button>
      </div>

      <pre className="max-h-56 overflow-auto quiet-scroll rounded border border-rule bg-ground p-3 font-mono text-[11.5px] leading-relaxed text-ink">
        {revoked
          ? JSON.stringify(
              {
                consent_id: payload.consent_id,
                status: 'REVOKED',
                audit_logs: ['customer:consent_revoked', 'admin:vault_invalidated']
              },
              null,
              2
            )
          : JSON.stringify(
              {
                consent_id: payload.consent_id,
                policy_engine: 'OPA',
                cipher: 'FF3-1 + PBKDF2-Fernet + AES-256-GCM',
                ttl_seconds: payload.ttl_seconds,
                fields: payload.fields
              },
              null,
              2
            )}
      </pre>
    </div>
  )
}

function MarketLensMini() {
  const [exitCode, setExitCode] = useState(0)
  const gate = MARKETLENS_CLI_GATES.find((g) => g.code === exitCode) || MARKETLENS_CLI_GATES[0]

  const toneClass =
    gate.tone === 'verified'
      ? 'border-diffgood/35 bg-diffgood-wash text-diffgood'
      : gate.tone === 'crimson'
      ? 'border-diffbad/35 bg-diffbad-wash text-diffbad'
      : 'border-warn/35 bg-warn-wash text-warn'

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <div className="rounded border border-rule bg-ground p-2.5">
          <p className="text-[11px] leading-snug text-muted">v_cc vs NSE monthly</p>
          <p className="mt-1 whitespace-nowrap font-mono text-[14.5px] font-medium tabular-nums text-ink">r = 0.9967</p>
        </div>
        <div className="rounded border border-rule bg-ground p-2.5">
          <p className="text-[11px] leading-snug text-muted">Monthly IV vs VIX</p>
          <p className="mt-1 whitespace-nowrap font-mono text-[14.5px] font-medium tabular-nums text-diffgood">r = 0.9829</p>
          <p className="font-mono text-[10px] text-muted">vs 0.9137 mixed</p>
        </div>
        <div className="rounded border border-rule bg-ground p-2.5">
          <p className="text-[11px] leading-snug text-muted">Verification suites</p>
          <p className="mt-1 whitespace-nowrap font-mono text-[14.5px] font-medium tabular-nums text-ink">32 / 32 pass</p>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs text-muted">
          Inspect daily runner exit code (<code className="rounded bg-ground px-1 py-0.5 font-mono text-[11px] text-ink">run_daily.ps1</code>):
        </p>
        <div className="grid grid-cols-4 gap-1.5">
          {MARKETLENS_CLI_GATES.map((g) => (
            <button
              key={g.code}
              type="button"
              onClick={() => setExitCode(g.code)}
              aria-pressed={exitCode === g.code}
              className={`min-h-[34px] rounded border px-2 py-1 font-mono text-xs font-medium transition-colors ${
                exitCode === g.code
                  ? 'border-accent bg-accent text-accent-ink'
                  : 'border-rule bg-surface text-ink hover:border-accent'
              }`}
            >
              exit {g.code}
            </button>
          ))}
        </div>
        <div className={`rounded border px-3 py-2 text-xs leading-relaxed ${toneClass}`}>
          <span className="font-mono font-semibold">[{gate.status}]</span> {gate.detail}
        </div>
      </div>
    </div>
  )
}

function IncidentMini() {
  const [scenarioKey, setScenarioKey] = useState('payment_timeout')
  const [raw, setRaw] = useState(INCIDENT_SCENARIOS.payment_timeout.raw)
  const [stripped, setStripped] = useState(false)

  const scenario = INCIDENT_SCENARIOS[scenarioKey]
  const res = useMemo(() => analyzeIncidentLogs(raw), [raw])

  const loadScenario = (key) => {
    setScenarioKey(key)
    setRaw(INCIDENT_SCENARIOS[key].raw)
    setStripped(false)
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {Object.entries(INCIDENT_SCENARIOS).map(([k, sc]) => (
          <button
            key={k}
            type="button"
            onClick={() => loadScenario(k)}
            aria-pressed={scenarioKey === k}
            className={`min-h-[32px] rounded border px-2.5 py-1 font-mono text-[11px] transition-colors ${
              scenarioKey === k
                ? 'border-accent bg-accent text-accent-ink'
                : 'border-rule bg-surface text-muted hover:border-accent hover:text-ink'
            }`}
          >
            {sc.label}
          </button>
        ))}
      </div>

      <textarea
        value={raw}
        onChange={(e) => setRaw(e.target.value)}
        rows={5}
        spellCheck={false}
        aria-label="Editable application log lines"
        className="w-full rounded border border-rule bg-ground p-2.5 font-mono text-[11.5px] leading-relaxed text-ink focus:border-accent focus:outline-none"
      />

      <div className="flex flex-wrap items-center justify-between gap-2 rounded border border-rule bg-ground px-3 py-2 text-xs">
        <span className="font-mono font-semibold text-ink">
          Score {res.score}/100 ({res.severity})
        </span>
        {res.overrideApplied ? (
          <span className="text-warn font-medium">Floor locked: {res.overrideApplied}</span>
        ) : (
          <span className="text-diffgood font-medium">No safety floor triggered</span>
        )}
      </div>

      <div className="space-y-1.5 text-[11.5px] font-mono">
        <div className="rounded border border-diffgood/30 bg-diffgood-wash px-2.5 py-1.5 text-diffgood">
          [PASS] {scenario.aiDraft.grounded.draftText}
        </div>
        <div
          className={`flex flex-wrap items-center justify-between gap-2 rounded border px-2.5 py-1.5 ${
            stripped ? 'border-rule bg-ground text-muted' : 'border-diffbad/30 bg-diffbad-wash text-diffbad'
          }`}
        >
          <span className={stripped ? 'line-through' : ''}>
            {stripped ? '[STRIPPED] ' : '[UNGROUNDED] '}
            {scenario.aiDraft.ungrounded.draftText}
          </span>
          <button
            type="button"
            onClick={() => setStripped((s) => !s)}
            className="rounded border border-current bg-surface px-2 py-0.5 text-[11px] font-sans font-semibold"
          >
            {stripped ? 'Restore' : 'Strip'}
          </button>
        </div>
      </div>
    </div>
  )
}

function RedactMini() {
  const [text, setText] = useState(SAMPLE_REDACT_TEXT)
  const [level, setLevel] = useState(75)
  const [mode, setMode] = useState('blackout')
  const [hash, setHash] = useState('')

  const result = useMemo(() => runRedactSimulation(text, level, mode), [text, level, mode])

  useEffect(() => {
    let alive = true
    sha256Hex(result.output).then((hex) => {
      if (alive) setHash(hex)
    })
    return () => {
      alive = false
    }
  }, [result.output])

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex-1 min-w-[180px]">
          <label htmlFor="ledger-redact-range" className="mb-1 flex justify-between text-xs text-muted">
            <span>Policy tier: {level}%</span>
            <span className="font-mono text-ink">{result.detections.length} matched</span>
          </label>
          <input
            id="ledger-redact-range"
            type="range"
            min="25"
            max="100"
            step="25"
            value={level}
            onChange={(e) => setLevel(Number(e.target.value))}
            className="ledger-slider"
          />
        </div>

        <div className="flex gap-1">
          {['blackout', 'mask', 'synthetic'].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              aria-pressed={mode === m}
              className={`min-h-[32px] rounded border px-2.5 py-1 text-xs font-medium capitalize transition-colors ${
                mode === m
                  ? 'border-accent bg-accent text-accent-ink'
                  : 'border-rule bg-surface text-muted hover:text-ink'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        spellCheck={false}
        aria-label="Sample text containing PII"
        className="w-full rounded border border-rule bg-ground p-2.5 font-mono text-[11.5px] text-ink focus:border-accent focus:outline-none"
      />

      <pre className="overflow-x-auto rounded border border-rule bg-ground p-2.5 font-mono text-[11.5px] leading-relaxed text-ink whitespace-pre-wrap">
        {result.output}
      </pre>

      <p className="break-all font-mono text-[10.5px] text-muted">
        SHA-256: <span className="text-ink">{hash || 'computing...'}</span>
      </p>
    </div>
  )
}

export default function InlineSandbox({ sandboxId }) {
  if (sandboxId === 'policyvault') return <PolicyVaultMini />
  if (sandboxId === 'marketlens') return <MarketLensMini />
  if (sandboxId === 'incident') return <IncidentMini />
  if (sandboxId === 'redact') return <RedactMini />
  return null
}
