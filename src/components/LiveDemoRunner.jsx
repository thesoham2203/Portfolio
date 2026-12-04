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

function MissionBanner({ code, title, objective, cleared }) {
  return (
    <div
      className={`rounded-xl border p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
        cleared
          ? 'border-emerald-500/45 bg-emerald-500/10'
          : 'border-amber-500/40 bg-amber-500/10'
      }`}
    >
      <div className="space-y-0.5">
        <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider">
          <span className={cleared ? 'text-emerald-400 font-bold' : 'ink-gold font-bold'}>
            {code} · {title}
          </span>
          {cleared && (
            <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/35">
              MISSION PASSED ✓
            </span>
          )}
        </div>
        <p className="text-xs ink-primary leading-snug">{objective}</p>
      </div>
    </div>
  )
}

function RedactDemo({ isCleared, onMissionComplete, sfxEnabled, playSfx }) {
  const [input, setInput] = useState(SAMPLE_REDACT_TEXT)
  const [level, setLevel] = useState(50)
  const [mode, setMode] = useState('blackout')
  const [digest, setDigest] = useState('')
  const [feedback, setFeedback] = useState(null)

  const result = runRedactSimulation(input, level, mode)
  const maxCoverage = runRedactSimulation(input, 100, mode)

  useEffect(() => {
    let active = true
    sha256Hex(result.output).then((hex) => {
      if (active) setDigest(hex.slice(0, 20))
    })
    return () => {
      active = false
    }
  }, [result.output])

  const handleVerifyPurge = () => {
    const exposed = maxCoverage.detections.length - result.detections.length
    if (maxCoverage.detections.length === 0) {
      setFeedback({ ok: false, text: 'Payload has no PII targets to scrub. Click Reset sample or add PII.' })
      playSfx(sfxEnabled, 'alert')
      return
    }
    if (exposed > 0) {
      setFeedback({
        ok: false,
        text: `BREACH RISK: ${exposed} PII entities remain unmasked at ${level}% tier. Raise Policy Tier to 100%!`
      })
      playSfx(sfxEnabled, 'alert')
      return
    }
    setFeedback({
      ok: true,
      text: `CLEAN EXTRACTION: All ${result.detections.length} PII entities scrubbed · 0B persisted · SHA-256 ${digest} committed.`
    })
    onMissionComplete('redact', 'Stealth PII Extraction Cleared')
  }

  return (
    <div className="space-y-4">
      <MissionBanner
        code="MISSION 03"
        title="Stealth PII Extraction"
        objective="Raise Policy Tier until 100% of sensitive entities (PAN, Aadhaar, API Key, IP, Person) are scrubbed, then purge temp files."
        cleared={isCleared}
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs ink-secondary">
          Client-side simulation of <code className="font-mono ink-primary">POST /redact</code> with configurable tiers and zero disk retention.
        </p>
        <button
          type="button"
          onClick={() => {
            setInput(SAMPLE_REDACT_TEXT)
            setFeedback(null)
          }}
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
              onClick={() => {
                setLevel(lvl)
                setFeedback(null)
                playSfx(sfxEnabled, 'click')
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-mono border transition-colors ${
                level === lvl
                  ? 'bg-amber-500 text-slate-950 border-amber-500 font-bold'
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
              onClick={() => {
                setMode(m)
                playSfx(sfxEnabled, 'click')
              }}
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
            className="w-full rounded-lg border hairline surface-card p-3 font-mono text-xs leading-relaxed ink-primary focus:outline-none focus:ring-2 focus:ring-amber-500/35"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-mono ink-muted">
            <span>Redacted Output</span>
            <span className="text-emerald-600 dark:text-emerald-400">
              {result.detections.length}/{maxCoverage.detections.length} PII masked · 0B persisted
            </span>
          </div>
          <pre className="h-[126px] overflow-auto rounded-lg border hairline surface-subtle p-3 font-mono text-xs leading-relaxed ink-primary whitespace-pre-wrap">
            {result.output}
          </pre>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border hairline surface-subtle px-3 py-2.5 text-[11px] font-mono">
        <span className="ink-muted">
          SHA-256: <span className="ink-primary">{digest || '...'}</span>
        </span>
        <button
          type="button"
          onClick={handleVerifyPurge}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-hud font-bold uppercase tracking-wider bg-gradient-to-r from-emerald-500 to-emerald-600 text-slate-950 hover:from-emerald-400 hover:to-emerald-500 transition-all"
        >
          <Icon name="shield" className="w-3.5 h-3.5" />
          <span>Verify Zero-Leak & Purge Temp</span>
        </button>
      </div>

      {feedback && (
        <div
          className={`rounded-lg border p-3 text-xs font-mono ${
            feedback.ok
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
              : 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
          }`}
        >
          {feedback.text}
        </div>
      )}
    </div>
  )
}

function IncidentAnalyzerDemo({ isCleared, onMissionComplete, sfxEnabled, playSfx }) {
  const [scenarioKey, setScenarioKey] = useState('payment_timeout')
  const [logs, setLogs] = useState(INCIDENT_SCENARIOS.payment_timeout.raw)
  const [rejectedFake, setRejectedFake] = useState(false)
  const [lockedReal, setLockedReal] = useState(false)
  const [feedback, setFeedback] = useState(null)

  const analysis = analyzeIncidentLogs(logs)

  const handleSelectScenario = (key) => {
    setScenarioKey(key)
    setLogs(INCIDENT_SCENARIOS[key].raw)
    setFeedback(null)
    playSfx(sfxEnabled, 'click')
  }

  const sevStyle =
    analysis.severity === 'Critical'
      ? 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/30'
      : analysis.severity === 'High'
        ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30'
        : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'

  const handleLockFinding = () => {
    setLockedReal(true)
    playSfx(sfxEnabled, 'rune')
    if (rejectedFake) {
      setFeedback({
        ok: true,
        text: 'OUTAGE CONTAINED: Verified Line 4 cascade and quarantined ungrounded Line 19 AI hallucination.'
      })
      onMissionComplete('incident', 'Severity Floor Boss Cleared')
    } else {
      setFeedback({
        ok: true,
        text: 'Step 1/2: Grounded citation locked. Now reject the ungrounded LLM claim below!'
      })
    }
  }

  const handleRejectFake = () => {
    setRejectedFake(true)
    playSfx(sfxEnabled, 'rune')
    if (lockedReal) {
      setFeedback({
        ok: true,
        text: 'OUTAGE CONTAINED: Verified Line 4 cascade and quarantined ungrounded Line 19 AI hallucination.'
      })
      onMissionComplete('incident', 'Severity Floor Boss Cleared')
    } else {
      setFeedback({
        ok: true,
        text: 'Step 1/2: Ungrounded hallucination flagged. Now lock the verified Line 4 finding!'
      })
    }
  }

  return (
    <div className="space-y-4">
      <MissionBanner
        code="MISSION 02"
        title="Severity Floor Boss Fight"
        objective="Inspect the deterministic severity floor below, lock the line-verified cascade finding, and reject the hallucinated AI claim."
        cleared={isCleared}
      />

      <div className="flex flex-wrap gap-2">
        {Object.entries(INCIDENT_SCENARIOS).map(([key, sc]) => (
          <button
            key={key}
            type="button"
            onClick={() => handleSelectScenario(key)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors ${
              scenarioKey === key
                ? 'bg-amber-500 text-slate-950 border-amber-500 font-bold'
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
          className="w-full rounded-lg border hairline surface-card p-3 font-mono text-xs leading-relaxed ink-primary focus:outline-none focus:ring-2 focus:ring-amber-500/35"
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
            <div className="rounded-md border border-amber-500/35 bg-amber-500/10 p-2 text-[11px] font-mono text-amber-800 dark:text-amber-200">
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

      {/* Interactive Citation Verifier Boss Step */}
      <div className="rounded-xl border hairline-strong surface-card p-4 space-y-3">
        <div className="text-[11px] font-mono uppercase tracking-wider ink-gold">
          Citation Guard Boss Action — Quarantine Ungrounded Claims
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-lg border hairline surface-subtle p-3 flex flex-col justify-between gap-2.5">
            <div className="text-xs font-mono ink-secondary">
              <span className="text-emerald-400">Line 4:</span> [checkout-svc] Cascading circuit breaker OPEN waiting on payment-api
            </div>
            <button
              type="button"
              onClick={handleLockFinding}
              disabled={lockedReal}
              className={`px-3 py-1.5 rounded-md text-xs font-mono font-semibold border transition-colors ${
                lockedReal
                  ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                  : 'border-amber-500/40 bg-amber-500/10 ink-gold hover:bg-amber-500/20'
              }`}
            >
              {lockedReal ? '✓ Grounded Finding Locked' : 'Verify & Lock Real Citation'}
            </button>
          </div>

          <div className="rounded-lg border hairline surface-subtle p-3 flex flex-col justify-between gap-2.5">
            <div className="text-xs font-mono ink-secondary">
              <span className="text-rose-400">Line 19:</span> [redis-cache] OOM eviction triggered on session shard (LLM guess)
            </div>
            <button
              type="button"
              onClick={handleRejectFake}
              disabled={rejectedFake}
              className={`px-3 py-1.5 rounded-md text-xs font-mono font-semibold border transition-colors ${
                rejectedFake
                  ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                  : 'border-rose-500/40 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20'
              }`}
            >
              {rejectedFake ? '✓ Hallucination Quarantined' : 'Flag & Strip Hallucination'}
            </button>
          </div>
        </div>

        {feedback && (
          <div className="rounded-lg border border-emerald-500/35 bg-emerald-500/10 p-2.5 text-xs font-mono text-emerald-700 dark:text-emerald-300">
            {feedback.text}
          </div>
        )}
      </div>
    </div>
  )
}

const ALL_SCOPES = ['KYC_PROFILE', 'MASK_PAN', 'TXN_SUMMARY', 'ACCOUNT_BALANCE']

function PolicyVaultDemo({ isCleared, onMissionComplete, sfxEnabled, playSfx }) {
  const [scopes, setScopes] = useState(['KYC_PROFILE', 'MASK_PAN', 'ACCOUNT_BALANCE'])
  const [ttl, setTtl] = useState(900)
  const [feedback, setFeedback] = useState(null)

  const toggleScope = (scope) => {
    setFeedback(null)
    playSfx(sfxEnabled, 'click')
    setScopes((prev) =>
      prev.includes(scope) ? prev.filter((item) => item !== scope) : [...prev, scope]
    )
  }

  const vaultPayload = {
    ...buildPolicyVaultPayload(scopes),
    ttl_seconds: ttl
  }

  const handleSealVault = () => {
    const hasPan = scopes.includes('MASK_PAN')
    const hasTxn = scopes.includes('TXN_SUMMARY')
    const hasExcess = scopes.includes('KYC_PROFILE') || scopes.includes('ACCOUNT_BALANCE')

    if (!hasPan || !hasTxn) {
      setFeedback({
        ok: false,
        text: 'CONSENT INCOMPLETE: FIU requires both MASK_PAN and TXN_SUMMARY scopes.'
      })
      playSfx(sfxEnabled, 'alert')
      return
    }
    if (hasExcess) {
      setFeedback({
        ok: false,
        text: 'DPDP VIOLATION: Remove unrequested KYC_PROFILE and ACCOUNT_BALANCE to enforce least-privilege scoping!'
      })
      playSfx(sfxEnabled, 'alert')
      return
    }
    if (ttl > 900) {
      setFeedback({
        ok: false,
        text: 'TTL EXCESSIVE: Set vault TTL to 900s or less so ephemeral keys self-expire.'
      })
      playSfx(sfxEnabled, 'alert')
      return
    }

    setFeedback({
      ok: true,
      text: `VAULT SEALED: Minimum-necessary scopes tokenized via FF3-1 + AES-256 · 0B plaintext stored · TTL ${ttl}s.`
    })
    onMissionComplete('policyvault', 'Zero-Persistence Vault Heist Cleared')
  }

  return (
    <div className="space-y-4">
      <MissionBanner
        code="MISSION 01"
        title="Zero-Persistence Vault Heist"
        objective="FIU requests ONLY [MASK_PAN + TXN_SUMMARY] with TTL <= 900s. Strip excess PII scopes and seal the ephemeral vault."
        cleared={isCleared}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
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
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/45'
                    : 'surface-card hairline ink-secondary hover:ink-primary'
                }`}
              >
                <Icon name={active ? 'check' : 'layers'} className="w-3.5 h-3.5" />
                <span>{scope}</span>
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-1.5 text-xs font-mono">
          <span className="ink-muted">TTL:</span>
          {[300, 900, 3600].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => {
                setTtl(val)
                setFeedback(null)
                playSfx(sfxEnabled, 'click')
              }}
              className={`px-2 py-1 rounded border transition-colors ${
                ttl === val
                  ? 'bg-amber-500 text-slate-950 border-amber-500 font-bold'
                  : 'surface-card hairline ink-secondary hover:ink-primary'
              }`}
            >
              {val}s
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px] font-mono ink-muted">
          <span>Ephemeral Vault Response (POST /vault/create)</span>
          <span className="text-emerald-600 dark:text-emerald-400">
            stored_plaintext_bytes: 0 · TTL {ttl}s
          </span>
        </div>
        <pre className="rounded-lg border hairline surface-subtle p-4 font-mono text-xs leading-relaxed ink-primary overflow-x-auto">
          {JSON.stringify(vaultPayload, null, 2)}
        </pre>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-[11px] font-mono ink-muted">
          Tip: Select only MASK_PAN + TXN_SUMMARY with TTL ≤ 900s
        </span>
        <button
          type="button"
          onClick={handleSealVault}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-hud font-bold uppercase tracking-wider bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 hover:from-amber-400 hover:to-amber-500 transition-all shadow-md"
        >
          <Icon name="shield" className="w-3.5 h-3.5" />
          <span>Seal Ephemeral Vault</span>
        </button>
      </div>

      {feedback && (
        <div
          className={`rounded-lg border p-3 text-xs font-mono ${
            feedback.ok
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
              : 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
          }`}
        >
          {feedback.text}
        </div>
      )}
    </div>
  )
}

export default function LiveDemoRunner({
  sandboxId,
  completedMissions = [],
  onMissionComplete,
  sfxEnabled,
  playSfx
}) {
  if (sandboxId === 'redact') {
    return (
      <RedactDemo
        isCleared={completedMissions.includes('redact')}
        onMissionComplete={onMissionComplete}
        sfxEnabled={sfxEnabled}
        playSfx={playSfx}
      />
    )
  }
  if (sandboxId === 'incident') {
    return (
      <IncidentAnalyzerDemo
        isCleared={completedMissions.includes('incident')}
        onMissionComplete={onMissionComplete}
        sfxEnabled={sfxEnabled}
        playSfx={playSfx}
      />
    )
  }
  if (sandboxId === 'policyvault') {
    return (
      <PolicyVaultDemo
        isCleared={completedMissions.includes('policyvault')}
        onMissionComplete={onMissionComplete}
        sfxEnabled={sfxEnabled}
        playSfx={playSfx}
      />
    )
  }
  return null
}
