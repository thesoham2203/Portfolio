import React, { useEffect, useState } from 'react'
import {
  INCIDENT_SCENARIOS,
  SAMPLE_REDACT_TEXT,
  analyzeIncidentLogs,
  buildPolicyVaultPayload,
  runRedactSimulation,
  sha256Hex
} from '../utils/sandboxes'
import { Icon } from './Icons'

function RedactDemo() {
  const [input, setInput] = useState(SAMPLE_REDACT_TEXT)
  const [level, setLevel] = useState(75)
  const [mode, setMode] = useState('blackout')
  const [digest, setDigest] = useState('')

  const result = runRedactSimulation(input, level, mode)

  useEffect(() => {
    let active = true
    sha256Hex(result.output).then((hex) => {
      if (active) setDigest(hex.slice(0, 20))
    })
    return () => {
      active = false
    }
  }, [result.output])

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs ink-secondary">
          Client-side simulation of <code className="font-mono ink-primary">POST /redact</code> with configurable tiers and zero disk retention.
        </p>
        <button
          type="button"
          onClick={() => setInput(SAMPLE_REDACT_TEXT)}
          className="text-xs font-mono ink-muted hover:ink-primary self-start sm:self-auto"
        >
          Reset sample
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border hairline surface-subtle p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-mono ink-muted mr-1">Policy Tier:</span>
          {[25, 50, 75, 100].map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevel(lvl)}
              className={`px-2.5 py-1 rounded-md text-xs font-mono border transition-colors ${
                level === lvl
                  ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-zinc-100 dark:text-zinc-950 dark:border-zinc-100'
                  : 'surface-card hairline ink-secondary hover:ink-primary'
              }`}
            >
              {lvl}%
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-mono ink-muted mr-1">Mode:</span>
          {['blackout', 'mask', 'synthetic'].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`px-2.5 py-1 rounded-md text-xs font-mono border capitalize transition-colors ${
                mode === m
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40'
                  : 'surface-card hairline ink-secondary hover:ink-primary'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="redact-input" className="block text-[11px] font-mono ink-muted">
            Input Payload (editable)
          </label>
          <textarea
            id="redact-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={5}
            className="w-full rounded-lg border hairline surface-card p-3 font-mono text-xs leading-relaxed ink-primary focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-mono ink-muted">
            <span>Redacted Output</span>
            <span className="text-emerald-600 dark:text-emerald-400">
              {result.detections.length} PII masked · 0B persisted
            </span>
          </div>
          <pre className="h-[126px] overflow-auto rounded-lg border hairline surface-subtle p-3 font-mono text-xs leading-relaxed ink-primary whitespace-pre-wrap">
            {result.output}
          </pre>
        </div>
      </div>

      <div className="rounded-lg border hairline surface-subtle px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono ink-muted">
        <span>
          Detected:{' '}
          {result.detections.length > 0
            ? Array.from(new Set(result.detections.map((d) => d.type))).join(', ')
            : 'None at this policy tier'}
        </span>
        <span>SHA-256: {digest || '...'}...</span>
      </div>
    </div>
  )
}

function IncidentAnalyzerDemo() {
  const [scenarioKey, setScenarioKey] = useState('payment_timeout')
  const [logs, setLogs] = useState(INCIDENT_SCENARIOS.payment_timeout.raw)

  const analysis = analyzeIncidentLogs(logs)

  const handleSelectScenario = (key) => {
    setScenarioKey(key)
    setLogs(INCIDENT_SCENARIOS[key].raw)
  }

  const sevStyle =
    analysis.severity === 'Critical'
      ? 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/30'
      : analysis.severity === 'High'
        ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30'
        : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs ink-secondary">
          Pass 1 computes deterministic severity + safety floors; Pass 2 verifies every RCA claim against numbered lines.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {Object.entries(INCIDENT_SCENARIOS).map(([key, sc]) => (
          <button
            key={key}
            type="button"
            onClick={() => handleSelectScenario(key)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors ${
              scenarioKey === key
                ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-zinc-100 dark:text-zinc-950 dark:border-zinc-100'
                : 'surface-card hairline ink-secondary hover:ink-primary'
            }`}
          >
            {sc.label}
          </button>
        ))}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="incident-log-input" className="block text-[11px] font-mono ink-muted">
          Numbered Log Stream (editable)
        </label>
        <textarea
          id="incident-log-input"
          value={logs}
          onChange={(e) => setLogs(e.target.value)}
          rows={5}
          className="w-full rounded-lg border hairline surface-card p-3 font-mono text-xs leading-relaxed ink-primary focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-5 rounded-lg border hairline surface-subtle p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono uppercase ink-muted">Deterministic Score</span>
            <span className={`px-2 py-0.5 rounded text-xs font-mono font-semibold border ${sevStyle}`}>
              {analysis.severity.toUpperCase()} ({analysis.score}/100)
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs font-mono ink-secondary pt-1">
            <div>Rate: {analysis.breakdown.ratePts} pts</div>
            <div>Level: {analysis.breakdown.levelPts} pts</div>
            <div>Blast: {analysis.breakdown.blastPts} pts</div>
            <div>Duration: {analysis.breakdown.durPts} pts</div>
          </div>

          {analysis.overrideApplied && (
            <div className="rounded-md border border-amber-500/30 bg-amber-500/10 p-2 text-[11px] font-mono text-amber-800 dark:text-amber-200">
              Floor Applied: {analysis.overrideApplied}
            </div>
          )}
        </div>

        <div className="md:col-span-7 rounded-lg border hairline surface-subtle p-4 space-y-2">
          <div className="text-[11px] font-mono uppercase ink-muted">
            Citation-Verified Findings ({analysis.verifiedFindings.length})
          </div>
          <div className="space-y-2">
            {analysis.verifiedFindings.map((f, idx) => (
              <div key={idx} className="text-xs font-mono flex items-start gap-2 ink-primary">
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 shrink-0 text-[10px]">
                  Line {f.citedLine}
                </span>
                <span className="leading-snug ink-secondary">{f.claim}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

const ALL_SCOPES = ['KYC_PROFILE', 'MASK_PAN', 'TXN_SUMMARY', 'ACCOUNT_BALANCE']

function PolicyVaultDemo() {
  const [scopes, setScopes] = useState(['KYC_PROFILE', 'MASK_PAN'])

  const toggleScope = (scope) => {
    setScopes((prev) =>
      prev.includes(scope) ? prev.filter((item) => item !== scope) : [...prev, scope]
    )
  }

  const vaultPayload = buildPolicyVaultPayload(scopes)

  return (
    <div className="space-y-4">
      <p className="text-xs ink-secondary">
        Toggle approved RBI Account Aggregator consent scopes. Only selected fields enter the ephemeral FF3-1 + AES-256 vault payload; zero plaintext bytes touch server disk.
      </p>

      <div className="flex flex-wrap gap-2">
        {ALL_SCOPES.map((scope) => {
          const active = scopes.includes(scope)
          return (
            <button
              key={scope}
              type="button"
              onClick={() => toggleScope(scope)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors ${
                active
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40'
                  : 'surface-card hairline ink-secondary hover:ink-primary'
              }`}
            >
              <Icon name={active ? 'check' : 'layers'} className="w-3.5 h-3.5" />
              <span>{scope}</span>
            </button>
          )
        })}
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px] font-mono ink-muted">
          <span>Ephemeral Vault Response (POST /vault/create)</span>
          <span className="text-emerald-600 dark:text-emerald-400">
            stored_plaintext_bytes: 0 · TTL 900s
          </span>
        </div>
        <pre className="rounded-lg border hairline surface-subtle p-4 font-mono text-xs leading-relaxed ink-primary overflow-x-auto">
          {JSON.stringify(vaultPayload, null, 2)}
        </pre>
      </div>
    </div>
  )
}

function OmniIdempotencyDemo() {
  const [requestState, setRequestState] = useState('QUALIFIED')
  const [scheduledDate, setScheduledDate] = useState('2026-12-10')
  const [workItems, setWorkItems] = useState([])
  const [lastResponse, setLastResponse] = useState(null)

  const handleConvert = () => {
    if (!scheduledDate) {
      setLastResponse({
        status: 400,
        error: 'Validation failed: scheduled_date is required before converting to a work item.'
      })
      return
    }

    if (workItems.length === 0) {
      const created = {
        work_item_id: 'wi_209',
        request_id: 'req_104',
        workspace_id: 'ws_acme_01',
        scheduled_date: scheduledDate,
        created_by: 'user_soham'
      }
      setWorkItems([created])
      setRequestState('CLOSED')
      setLastResponse({
        status: 201,
        idempotent_replay: false,
        tx_isolation: 'SQLite BEGIN IMMEDIATE + UNIQUE(request_id)',
        work_item: created
      })
      return
    }

    // Subsequent or concurrent retry returns existing row with zero duplicates
    setLastResponse({
      status: 200,
      idempotent_replay: true,
      note: 'UNIQUE(work_items.request_id) matched existing row — returned existing work item without duplicating.',
      work_item: workItems[0]
    })
  }

  const handleReset = () => {
    setRequestState('QUALIFIED')
    setWorkItems([])
    setLastResponse(null)
  }

  return (
    <div className="space-y-4">
      <p className="text-xs ink-secondary">
        Simulates <code className="font-mono ink-primary">POST /api/requests/req_104/convert</code>. Click convert once, then click again to simulate a double-click or network retry.
      </p>

      <div className="rounded-lg border hairline surface-subtle p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="ink-primary font-semibold">req_104</span>
            <span className="px-2 py-0.5 rounded border hairline surface-card ink-secondary">
              status: {requestState}
            </span>
            <span className="ink-muted">work_items count: {workItems.length}</span>
          </div>
          <div className="flex items-center gap-2 pt-1">
            <label htmlFor="omni-date" className="text-[11px] font-mono ink-muted">
              scheduled_date:
            </label>
            <input
              id="omni-date"
              type="date"
              value={scheduledDate}
              onChange={(e) => setScheduledDate(e.target.value)}
              disabled={requestState === 'CLOSED'}
              className="rounded border hairline surface-card px-2 py-1 text-xs font-mono ink-primary disabled:opacity-60"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleConvert}
            className="px-3.5 py-2 rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 text-xs font-medium hover:opacity-90 transition-opacity"
          >
            {workItems.length === 0 ? 'Convert to Work Item' : 'Simulate Retry / Replay'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-3 py-2 rounded-lg border hairline surface-card text-xs font-medium ink-secondary hover:ink-primary"
          >
            Reset
          </button>
        </div>
      </div>

      {lastResponse && (
        <pre className="rounded-lg border hairline surface-subtle p-4 font-mono text-xs leading-relaxed ink-primary overflow-x-auto">
          {JSON.stringify(lastResponse, null, 2)}
        </pre>
      )}
    </div>
  )
}

export default function LiveDemoRunner({ sandboxId }) {
  if (sandboxId === 'redact') return <RedactDemo />
  if (sandboxId === 'incident') return <IncidentAnalyzerDemo />
  if (sandboxId === 'policyvault') return <PolicyVaultDemo />
  if (sandboxId === 'omni') return <OmniIdempotencyDemo />
  return null
}
