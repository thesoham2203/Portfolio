import React, { useEffect, useState } from 'react'
import {
  INCIDENT_SCENARIOS,
  SAMPLE_REDACT_TEXT,
  analyzeIncidentLogs,
  buildPolicyVaultPayload,
  runRedactSimulation,
  sha256Hex
} from './sandboxes'

const ALL_SCOPES = ['KYC_PROFILE', 'MASK_PAN', 'TXN_SUMMARY', 'ACCOUNT_BALANCE']

function PolicyVaultMission() {
  const [scopes, setScopes] = useState(['KYC_PROFILE', 'MASK_PAN', 'ACCOUNT_BALANCE'])
  const [ttl, setTtl] = useState(900)
  const [feedback, setFeedback] = useState(null)

  const toggleScope = (scope) => {
    setFeedback(null)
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
      return
    }
    if (hasExcess) {
      setFeedback({
        ok: false,
        text: 'DPDP VIOLATION: Remove unrequested KYC_PROFILE and ACCOUNT_BALANCE to enforce least-privilege scoping.'
      })
      return
    }
    if (ttl > 900) {
      setFeedback({
        ok: false,
        text: 'TTL EXCESSIVE: Set vault TTL to 900s or less so ephemeral keys self-expire.'
      })
      return
    }

    setFeedback({
      ok: true,
      text: `VAULT SEALED: Minimum-necessary scopes tokenized via FF3-1 + AES-256 · 0B plaintext stored · TTL ${ttl}s.`
    })
  }

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-[#FFC24B]/35 bg-[#12243A] p-3.5 text-xs sm:text-sm text-[#E8F1EF]">
        <strong className="text-[#FFC24B]">Objective:</strong> FIU requests only{' '}
        <code className="font-mono">[MASK_PAN + TXN_SUMMARY]</code> with TTL &le; 900s. Strip excess PII scopes and seal the ephemeral vault.
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {ALL_SCOPES.map((scope) => {
            const active = scopes.includes(scope)
            return (
              <button
                key={scope}
                type="button"
                aria-pressed={active}
                onClick={() => toggleScope(scope)}
                className={`min-h-[44px] px-3 py-1.5 rounded-md text-xs font-mono border ${
                  active
                    ? 'bg-[#1F6F78] text-[#E8F1EF] border-[#CFE6E1]/50 font-semibold'
                    : 'bg-[#12243A] border-[#E8F1EF]/20 text-[#B6CBC6] hover:text-[#E8F1EF]'
                }`}
              >
                {active ? '✓ ' : '+ '}
                {scope}
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-1.5 text-xs font-mono">
          <span className="text-[#B6CBC6]">TTL:</span>
          {[300, 900, 3600].map((val) => (
            <button
              key={val}
              type="button"
              aria-pressed={ttl === val}
              onClick={() => {
                setTtl(val)
                setFeedback(null)
              }}
              className={`min-h-[44px] px-3 py-1.5 rounded border ${
                ttl === val
                  ? 'bg-[#FFC24B] text-[#0C1A2B] border-[#FFC24B] font-bold'
                  : 'bg-[#12243A] border-[#E8F1EF]/20 text-[#E8F1EF]'
              }`}
            >
              {val}s
            </button>
          ))}
        </div>
      </div>

      <pre className="rounded-lg border border-[#E8F1EF]/15 bg-[#07111D] p-4 font-mono text-xs text-[#E8F1EF] overflow-x-auto">
        {JSON.stringify(vaultPayload, null, 2)}
      </pre>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleSealVault}
          className="min-h-[44px] px-4 py-2 rounded-md bg-[#FFC24B] text-[#0C1A2B] text-sm font-semibold hover:bg-[#ffd073]"
        >
          Seal Ephemeral Vault
        </button>
      </div>

      {feedback && (
        <div
          role="status"
          className={`rounded-lg border p-3 text-xs font-mono ${
            feedback.ok
              ? 'border-[#CFE6E1]/40 bg-[#1F6F78]/35 text-[#E8F1EF]'
              : 'border-[#F6B38A]/50 bg-[#2A1B24] text-[#F6B38A]'
          }`}
        >
          {feedback.text}
        </div>
      )}
    </div>
  )
}

function IncidentMission() {
  const [scenarioKey, setScenarioKey] = useState('payment_timeout')
  const [logs, setLogs] = useState(INCIDENT_SCENARIOS.payment_timeout.raw)
  const [lockedReal, setLockedReal] = useState(false)
  const [rejectedFake, setRejectedFake] = useState(false)

  const scenario = INCIDENT_SCENARIOS[scenarioKey]
  const analysis = analyzeIncidentLogs(logs)
  const bothVerified = lockedReal && rejectedFake

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-[#FFC24B]/35 bg-[#12243A] p-3.5 text-xs sm:text-sm text-[#E8F1EF]">
        <strong className="text-[#FFC24B]">Objective:</strong> Inspect the deterministic severity floor, lock the line-verified finding from the active log stream, and strip the ungrounded AI claim.
      </div>

      <div className="flex flex-wrap gap-2">
        {Object.entries(INCIDENT_SCENARIOS).map(([key, sc]) => (
          <button
            key={key}
            type="button"
            aria-pressed={scenarioKey === key}
            onClick={() => {
              setScenarioKey(key)
              setLogs(sc.raw)
              setLockedReal(false)
              setRejectedFake(false)
            }}
            className={`min-h-[44px] px-3 py-1.5 rounded-md text-xs font-mono border ${
              scenarioKey === key
                ? 'bg-[#FFC24B] text-[#0C1A2B] border-[#FFC24B] font-bold'
                : 'bg-[#12243A] border-[#E8F1EF]/20 text-[#E8F1EF]'
            }`}
          >
            {sc.label}
          </button>
        ))}
      </div>

      <div>
        <label htmlFor="mission-incident-logs" className="block text-xs font-mono text-[#B6CBC6] mb-1">
          Numbered Log Stream (editable)
        </label>
        <textarea
          id="mission-incident-logs"
          value={logs}
          onChange={(e) => {
            setLogs(e.target.value)
            setLockedReal(false)
            setRejectedFake(false)
          }}
          rows={5}
          className="w-full rounded-lg border border-[#E8F1EF]/20 bg-[#07111D] p-3 font-mono text-xs text-[#E8F1EF]"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-lg border border-[#E8F1EF]/15 bg-[#12243A] p-3.5 space-y-2 text-xs font-mono">
          <div className="flex items-center justify-between">
            <span className="text-[#B6CBC6]">Deterministic Score</span>
            <span className="text-[#FFC24B] font-bold">
              {analysis.severity.toUpperCase()} ({analysis.score}/100)
            </span>
          </div>
          {analysis.overrideApplied && (
            <p className="text-[#F6B38A]">Floor: {analysis.overrideApplied}</p>
          )}
        </div>

        <div className="rounded-lg border border-[#E8F1EF]/15 bg-[#12243A] p-3.5 space-y-1.5 text-xs font-mono">
          <div className="text-[#B6CBC6]">Citation-Verified Findings ({analysis.verifiedFindings.length})</div>
          {analysis.verifiedFindings.map((f, idx) => (
            <p key={idx} className="text-[#E8F1EF]">
              <span className="text-[#FFC24B]">Line {f.citedLine}:</span> {f.claim}
            </p>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-[#E8F1EF]/15 bg-[#07111D] p-3.5 space-y-1.5 text-xs font-mono">
        <div className="text-[#B6CBC6]">Simulated LLM Draft (verify citations against stream)</div>
        <p className="text-[#CFE6E1]">• {scenario.aiDraft.grounded.draftText}</p>
        <p className="text-[#F6B38A]">• {scenario.aiDraft.ungrounded.draftText}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          aria-pressed={lockedReal}
          onClick={() => setLockedReal(true)}
          disabled={lockedReal}
          className={`min-h-[44px] p-3 rounded-lg border text-left text-xs font-mono ${
            lockedReal
              ? 'border-[#CFE6E1]/50 bg-[#1F6F78]/40 text-[#E8F1EF]'
              : 'border-[#FFC24B]/40 bg-[#12243A] text-[#FFC24B]'
          }`}
        >
          {lockedReal
            ? `✓ ${scenario.aiDraft.grounded.lockedLabel}`
            : scenario.aiDraft.grounded.lockLabel}
        </button>

        <button
          type="button"
          aria-pressed={rejectedFake}
          onClick={() => setRejectedFake(true)}
          disabled={rejectedFake}
          className={`min-h-[44px] p-3 rounded-lg border text-left text-xs font-mono ${
            rejectedFake
              ? 'border-[#CFE6E1]/50 bg-[#1F6F78]/40 text-[#E8F1EF]'
              : 'border-[#F6B38A]/45 bg-[#12243A] text-[#F6B38A]'
          }`}
        >
          {rejectedFake
            ? `✓ ${scenario.aiDraft.ungrounded.strippedLabel}`
            : scenario.aiDraft.ungrounded.stripLabel}
        </button>
      </div>

      {bothVerified && (
        <div
          role="status"
          className="rounded-lg border border-[#CFE6E1]/40 bg-[#1F6F78]/35 p-3 text-xs font-mono text-[#E8F1EF]"
        >
          CITATION AUDIT PASSED: {analysis.severity.toUpperCase()} ({analysis.score}/100) · Line {scenario.aiDraft.grounded.line} verified · Line {scenario.aiDraft.ungrounded.line} rejected · unverified_ai_claims 0.
        </div>
      )}
    </div>
  )
}

function RedactMission() {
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
      setFeedback({ ok: false, text: 'No PII entities detected in input.' })
      return
    }
    if (exposed > 0) {
      setFeedback({
        ok: false,
        text: `BREACH RISK: ${exposed} PII entities remain unmasked at ${level}% tier. Raise Policy Tier to 100%.`
      })
      return
    }
    setFeedback({
      ok: true,
      text: `CLEAN EXTRACTION: All ${result.detections.length} PII entities scrubbed · 0B persisted · SHA-256 ${digest}.`
    })
  }

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-[#FFC24B]/35 bg-[#12243A] p-3.5 text-xs sm:text-sm text-[#E8F1EF]">
        <strong className="text-[#FFC24B]">Objective:</strong> Raise Policy Tier until 100% of sensitive entities (PAN, Aadhaar, API Key, IP, Person) are scrubbed with zero disk retention.
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {[25, 50, 75, 100].map((lvl) => (
            <button
              key={lvl}
              type="button"
              aria-pressed={level === lvl}
              onClick={() => {
                setLevel(lvl)
                setFeedback(null)
              }}
              className={`min-h-[44px] px-3 py-1.5 rounded text-xs font-mono border ${
                level === lvl
                  ? 'bg-[#FFC24B] text-[#0C1A2B] border-[#FFC24B] font-bold'
                  : 'bg-[#12243A] border-[#E8F1EF]/20 text-[#E8F1EF]'
              }`}
            >
              {lvl}%
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {['blackout', 'mask', 'synthetic'].map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
              className={`min-h-[44px] px-3 py-1.5 rounded text-xs font-mono border capitalize ${
                mode === m
                  ? 'bg-[#1F6F78] text-[#E8F1EF] border-[#CFE6E1]/50 font-semibold'
                  : 'bg-[#12243A] border-[#E8F1EF]/20 text-[#B6CBC6]'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="mission-redact-in" className="block text-xs font-mono text-[#B6CBC6] mb-1">
            Input Payload
          </label>
          <textarea
            id="mission-redact-in"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={5}
            className="w-full rounded-lg border border-[#E8F1EF]/20 bg-[#07111D] p-3 font-mono text-xs text-[#E8F1EF]"
          />
        </div>
        <div>
          <div className="flex items-center justify-between text-xs font-mono text-[#B6CBC6] mb-1">
            <span>Output</span>
            <span>
              {result.detections.length}/{maxCoverage.detections.length} masked · 0B persisted
            </span>
          </div>
          <pre
            aria-label="Redacted output"
            aria-live="polite"
            className="h-[130px] overflow-auto rounded-lg border border-[#E8F1EF]/20 bg-[#07111D] p-3 font-mono text-xs text-[#E8F1EF] whitespace-pre-wrap"
          >
            {result.output}
          </pre>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="text-[#B6CBC6]">SHA-256: {digest || '...'}</span>
        <button
          type="button"
          onClick={handleVerifyPurge}
          className="min-h-[44px] px-4 py-2 rounded-md bg-[#FFC24B] text-[#0C1A2B] text-sm font-sans font-semibold hover:bg-[#ffd073]"
        >
          Verify Zero-Leak &amp; Purge Temp
        </button>
      </div>

      {feedback && (
        <div
          role="status"
          className={`rounded-lg border p-3 text-xs font-mono ${
            feedback.ok
              ? 'border-[#CFE6E1]/40 bg-[#1F6F78]/35 text-[#E8F1EF]'
              : 'border-[#F6B38A]/50 bg-[#2A1B24] text-[#F6B38A]'
          }`}
        >
          {feedback.text}
        </div>
      )}
    </div>
  )
}

export default function MissionPanel({ sandboxId }) {
  if (sandboxId === 'policyvault') return <PolicyVaultMission />
  if (sandboxId === 'incident') return <IncidentMission />
  if (sandboxId === 'redact') return <RedactMission />
  return null
}
