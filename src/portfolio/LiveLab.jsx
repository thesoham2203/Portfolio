import React, { useEffect, useMemo, useState } from 'react'
import {
  analyzeIncidentLogs,
  buildPolicyVaultPayload,
  INCIDENT_SCENARIOS,
  MARKETLENS_BENCHMARKS,
  MARKETLENS_CLI_GATES,
  MARKETLENS_MODELS,
  runRedactSimulation,
  SAMPLE_REDACT_TEXT,
  sha256Hex
} from '../missions/sandboxes'

const LAB_TABS = [
  { id: 'policyvault', label: 'PolicyVault Nexus', tag: 'Fintech crypto' },
  { id: 'incident', label: 'AI Incident Analyzer', tag: 'Grounded RCA' },
  { id: 'redact', label: 'RE-DACT', tag: 'PII masking' },
  { id: 'marketlens', label: 'MarketLens Vol', tag: 'NSE Parquet ETL' }
]

const ALL_SCOPES = [
  { id: 'KYC_PROFILE', desc: 'Verified customer identity tier' },
  { id: 'MASK_PAN', desc: 'FF3-1 format-preserving PAN token' },
  { id: 'TXN_SUMMARY', desc: 'Monthly inflow band summary' },
  { id: 'ACCOUNT_BALANCE', desc: 'Tokenized account balance' }
]

function PolicyVaultLab() {
  const [scopes, setScopes] = useState(['KYC_PROFILE', 'MASK_PAN'])
  const [ttl, setTtl] = useState(900)
  const [auditState, setAuditState] = useState('approved')

  const toggleScope = (id) => {
    setScopes((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((s) => s !== id) : prev) : [...prev, id]
    )
    setAuditState('approved')
  }

  const payload = useMemo(() => {
    const base = buildPolicyVaultPayload(scopes)
    return {
      ...base,
      ttl_seconds: ttl,
      status: auditState.toUpperCase()
    }
  }, [scopes, ttl, auditState])

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 animate-panel-in">
      <div className="space-y-5 lg:col-span-5">
        <div>
          <h3 className="text-lg font-bold text-ink">Consent scope & OPA policy gate</h3>
          <p className="mt-1 text-sm text-slate">
            Toggle requested fields below. Payloads stay encrypted with FF3-1 and AES-256-GCM while zero plaintext bytes hit storage.
          </p>
        </div>

        <fieldset className="space-y-2">
          <legend className="mb-2 text-xs font-semibold text-ink">Requested FIU fields</legend>
          {ALL_SCOPES.map((s) => {
            const active = scopes.includes(s.id)
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => toggleScope(s.id)}
                aria-pressed={active}
                className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                  active
                    ? 'border-cobalt bg-cobalt-wash/60 text-ink'
                    : 'border-line bg-paper text-slate hover:border-cobalt/50'
                }`}
              >
                <div>
                  <p className="font-mono text-xs font-semibold text-ink">{s.id}</p>
                  <p className="text-xs text-slate">{s.desc}</p>
                </div>
                <span
                  className={`rounded-md px-2 py-0.5 text-xs font-semibold ${
                    active ? 'bg-cobalt text-white' : 'bg-bench text-slate border border-line'
                  }`}
                >
                  {active ? 'Allowed' : 'Denied'}
                </span>
              </button>
            )
          })}
        </fieldset>

        <div>
          <div className="mb-2 flex items-center justify-between text-xs font-semibold text-ink">
            <label htmlFor="pv-ttl">Ephemeral vault TTL</label>
            <span className="font-mono text-cobalt">{ttl / 60} min</span>
          </div>
          <div className="flex gap-2">
            {[300, 900, 3600].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setTtl(val)}
                aria-pressed={ttl === val}
                className={`flex-1 rounded-md border py-2 font-mono text-xs font-semibold transition-colors ${
                  ttl === val ? 'border-cobalt bg-cobalt text-white' : 'border-line bg-paper text-ink hover:border-cobalt/50'
                }`}
              >
                {val / 60}m
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAuditState(auditState === 'revoked' ? 'approved' : 'revoked')}
            className="rounded-md border border-line bg-bench px-3.5 py-2 text-xs font-semibold text-ink hover:border-crimson hover:text-crimson transition-colors"
          >
            {auditState === 'revoked' ? 'Restore consent' : 'Revoke consent'}
          </button>
          <span className="text-xs text-slate">
            Status: <span className={`font-semibold ${auditState === 'revoked' ? 'text-crimson' : 'text-verified'}`}>{auditState}</span>
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-3 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-paper px-4 py-2.5 text-xs">
          <span className="font-mono text-ink">POST /vault/create</span>
          <span className="rounded-md bg-verified-wash px-2 py-0.5 font-mono font-semibold text-verified">
            stored_plaintext_bytes: 0
          </span>
        </div>

        <pre className="flex-1 overflow-auto thin-scroll rounded-lg border border-line bg-ink p-4 font-mono text-xs leading-relaxed text-[#E6EDF5]">
          {auditState === 'revoked'
            ? JSON.stringify(
                {
                  consent_id: payload.consent_id,
                  status: 'REVOKED',
                  vault_purged: true,
                  stored_plaintext_bytes: 0,
                  audit_logs: ['customer:consent_revoked', 'admin:key_zeroized']
                },
                null,
                2
              )
            : JSON.stringify(payload, null, 2)}
        </pre>

        <p className="text-xs text-slate">
          Simulation grounded in PolicyVault Nexus (Top 1% SURAKSHA Cyber Hackathon, Copyright SW-49957/2025-CO).
        </p>
      </div>
    </div>
  )
}

function IncidentLab() {
  const [scenarioKey, setScenarioKey] = useState('payment_timeout')
  const [rawLogs, setRawLogs] = useState(INCIDENT_SCENARIOS.payment_timeout.raw)
  const [strippedHallucination, setStrippedHallucination] = useState(false)

  const scenario = INCIDENT_SCENARIOS[scenarioKey]
  const analysis = useMemo(() => analyzeIncidentLogs(rawLogs), [rawLogs])

  const selectScenario = (key) => {
    setScenarioKey(key)
    setRawLogs(INCIDENT_SCENARIOS[key].raw)
    setStrippedHallucination(false)
  }

  const toneClass =
    analysis.severity === 'Critical'
      ? 'bg-crimson-wash text-crimson border-crimson/30'
      : analysis.severity === 'High'
      ? 'bg-amber-wash text-amber border-amber/30'
      : analysis.severity === 'None'
      ? 'bg-verified-wash text-verified border-verified/30'
      : 'bg-cobalt-wash text-cobalt border-cobalt/30'

  const barColor =
    analysis.severity === 'Critical'
      ? 'bg-crimson'
      : analysis.severity === 'High'
      ? 'bg-amber'
      : analysis.severity === 'None'
      ? 'bg-verified'
      : 'bg-cobalt'

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 animate-panel-in">
      <div className="space-y-4 lg:col-span-6">
        <div>
          <h3 className="text-lg font-bold text-ink">Two-pass severity scorer & citation verifier</h3>
          <p className="mt-1 text-sm text-slate">
            Switch log streams or edit lines directly to trigger deterministic payment/auth floors before checking LLM citations.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {Object.entries(INCIDENT_SCENARIOS).map(([key, sc]) => (
            <button
              key={key}
              type="button"
              onClick={() => selectScenario(key)}
              aria-pressed={scenarioKey === key}
              className={`rounded-md border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                scenarioKey === key
                  ? 'border-cobalt bg-cobalt text-white'
                  : 'border-line bg-paper text-ink hover:border-cobalt/50'
              }`}
            >
              {sc.label}
            </button>
          ))}
        </div>

        <div>
          <label htmlFor="incident-log-input" className="mb-1.5 block text-xs font-semibold text-ink">
            Editable log input
          </label>
          <textarea
            id="incident-log-input"
            value={rawLogs}
            onChange={(e) => setRawLogs(e.target.value)}
            rows={7}
            spellCheck={false}
            className="w-full rounded-lg border border-line bg-paper p-3 font-mono text-xs leading-relaxed text-ink focus:border-cobalt focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-4 lg:col-span-6">
        <div className="rounded-lg border border-line bg-paper p-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs text-slate">Deterministic severity score</p>
              <p className="text-2xl font-extrabold tracking-[-0.03em] text-ink">
                {analysis.score} <span className="text-sm font-medium text-slate">/ 100</span>
              </p>
            </div>
            <span className={`rounded-md border px-2.5 py-1 text-xs font-bold ${toneClass}`}>
              {analysis.severity}
            </span>
          </div>

          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-bench border border-line">
            <div className={`h-full transition-all duration-300 ${barColor}`} style={{ width: `${analysis.score}%` }} />
          </div>

          {analysis.overrideApplied && (
            <p className="mt-2.5 rounded-md bg-amber-wash px-3 py-1.5 text-xs font-medium text-amber">
              Safety floor locked: {analysis.overrideApplied}
            </p>
          )}

          <div className="mt-3 grid grid-cols-4 gap-2 text-center font-mono text-[11px]">
            <div className="rounded bg-bench p-1.5 border border-line">
              <div className="text-slate">rate</div>
              <div className="font-bold text-ink">+{analysis.breakdown.ratePts}</div>
            </div>
            <div className="rounded bg-bench p-1.5 border border-line">
              <div className="text-slate">level</div>
              <div className="font-bold text-ink">+{analysis.breakdown.levelPts}</div>
            </div>
            <div className="rounded bg-bench p-1.5 border border-line">
              <div className="text-slate">blast</div>
              <div className="font-bold text-ink">+{analysis.breakdown.blastPts}</div>
            </div>
            <div className="rounded bg-bench p-1.5 border border-line">
              <div className="text-slate">dur</div>
              <div className="font-bold text-ink">+{analysis.breakdown.durPts}</div>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-line bg-bench p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-ink">Citation verifier check</p>
            <span className="font-mono text-[11px] font-semibold text-verified">
              unverified_ai_claims: {strippedHallucination ? 0 : 1}
            </span>
          </div>

          <div className="rounded-md bg-verified-wash/70 border border-verified/25 px-3 py-2 font-mono text-xs text-verified">
            [VERIFIED] {scenario.aiDraft.grounded.draftText}
          </div>

          <div
            className={`flex flex-col gap-2 rounded-md border px-3 py-2 sm:flex-row sm:items-center sm:justify-between ${
              strippedHallucination
                ? 'bg-paper border-line text-slate'
                : 'bg-crimson-wash/70 border-crimson/25 text-crimson'
            }`}
          >
            <span className={`font-mono text-xs ${strippedHallucination ? 'line-through' : ''}`}>
              {strippedHallucination ? '[STRIPPED] ' : '[UNGROUNDED] '}
              {scenario.aiDraft.ungrounded.draftText}
            </span>
            <button
              type="button"
              onClick={() => setStrippedHallucination((prev) => !prev)}
              className="shrink-0 rounded-md border border-current bg-bench px-2.5 py-1 text-xs font-semibold transition-colors"
            >
              {strippedHallucination ? 'Restore' : 'Strip claim'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function RedactLab() {
  const [inputText, setInputText] = useState(SAMPLE_REDACT_TEXT)
  const [level, setLevel] = useState(75)
  const [mode, setMode] = useState('blackout')
  const [checksum, setChecksum] = useState('')

  const result = useMemo(() => runRedactSimulation(inputText, level, mode), [inputText, level, mode])

  useEffect(() => {
    let active = true
    sha256Hex(result.output).then((hex) => {
      if (active) setChecksum(hex)
    })
    return () => {
      active = false
    }
  }, [result.output])

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 animate-panel-in">
      <div className="space-y-4 lg:col-span-6">
        <div>
          <h3 className="text-lg font-bold text-ink">Client-side PII redaction & SHA-256 checksum</h3>
          <p className="mt-1 text-sm text-slate">
            Edit the text, drag the policy tier slider, and swap output modes. All masking runs locally in your browser.
          </p>
        </div>

        <div className="space-y-3 rounded-lg border border-line bg-paper p-4">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="redact-level-slider" className="font-semibold text-ink">
              Redaction tier: {level}%
            </label>
            <span className="font-mono text-cobalt">{result.detections.length} entities matched</span>
          </div>
          <input
            id="redact-level-slider"
            type="range"
            min="25"
            max="100"
            step="25"
            value={level}
            onChange={(e) => setLevel(Number(e.target.value))}
            className="cobalt-slider"
          />
          <div className="flex justify-between font-mono text-[11px] text-slate">
            <span>25% contact</span>
            <span>50% IDs</span>
            <span>75% secrets</span>
            <span>100% names</span>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {[
              { id: 'blackout', label: 'Blackout' },
              { id: 'mask', label: 'Partial mask' },
              { id: 'synthetic', label: 'Synthetic' }
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setMode(opt.id)}
                aria-pressed={mode === opt.id}
                className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  mode === opt.id ? 'border-cobalt bg-cobalt text-white' : 'border-line bg-bench text-ink hover:border-cobalt/50'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="redact-source-input" className="mb-1.5 block text-xs font-semibold text-ink">
            Source text (try adding an email, phone, or PAN)
          </label>
          <textarea
            id="redact-source-input"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            rows={4}
            spellCheck={false}
            className="w-full rounded-lg border border-line bg-paper p-3 font-mono text-xs leading-relaxed text-ink focus:border-cobalt focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-col gap-3 lg:col-span-6">
        <div className="flex items-center justify-between rounded-lg border border-line bg-paper px-4 py-2.5 text-xs">
          <span className="font-mono text-ink">POST /redact (local simulation)</span>
          <span className="font-mono font-semibold text-verified">persisted_bytes: 0</span>
        </div>

        <pre className="flex-1 overflow-auto thin-scroll rounded-lg border border-line bg-ink p-4 font-mono text-xs leading-relaxed text-[#E6EDF5] whitespace-pre-wrap">
          {result.output}
        </pre>

        <div className="flex flex-wrap gap-1.5">
          {result.detections.map((d, i) => (
            <span key={`${d.type}-${i}`} className="rounded bg-cobalt-wash px-2 py-0.5 font-mono text-[11px] font-medium text-cobalt-deep">
              {d.type}
            </span>
          ))}
        </div>

        <div className="rounded-lg border border-line bg-paper px-3.5 py-2.5">
          <p className="text-[11px] text-slate">Output SHA-256 verification checksum</p>
          <p className="mt-0.5 break-all font-mono text-[11px] text-ink">{checksum || 'Computing...'}</p>
        </div>
      </div>
    </div>
  )
}

function MarketLensLab() {
  const [selectedBench, setSelectedBench] = useState(MARKETLENS_BENCHMARKS[0].id)
  const [selectedGate, setSelectedGate] = useState(0)
  const [selectedModel, setSelectedModel] = useState('HAR')

  const bench = MARKETLENS_BENCHMARKS.find((b) => b.id === selectedBench) || MARKETLENS_BENCHMARKS[0]
  const gate = MARKETLENS_CLI_GATES.find((g) => g.code === selectedGate) || MARKETLENS_CLI_GATES[0]
  const model = MARKETLENS_MODELS.find((m) => m.id === selectedModel) || MARKETLENS_MODELS[0]

  const gateTone =
    gate.tone === 'verified'
      ? 'border-verified/30 bg-verified-wash text-verified'
      : gate.tone === 'crimson'
      ? 'border-crimson/30 bg-crimson-wash text-crimson'
      : 'border-amber/30 bg-amber-wash text-amber'

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 animate-panel-in">
      <div className="space-y-4 lg:col-span-6">
        <div>
          <h3 className="text-lg font-bold text-ink">Walk-forward benchmarks & CLI replay gates</h3>
          <p className="mt-1 text-sm text-slate">
            Inspect verified summary metrics from the 26-year NSE index-derivatives pipeline (324 monthly archives, 32/32 pytest passing).
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {MARKETLENS_BENCHMARKS.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedBench(b.id)}
              aria-pressed={selectedBench === b.id}
              className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedBench === b.id ? 'border-cobalt bg-cobalt text-white' : 'border-line bg-paper text-ink hover:border-cobalt/50'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-line bg-paper p-4 space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-medium text-slate">{bench.window}</span>
            <span className="font-mono text-2xl font-extrabold text-cobalt">{bench.correlation}</span>
          </div>
          <p className="text-xs leading-relaxed text-slate">{bench.note}</p>

          <dl className="grid grid-cols-1 gap-2 border-t border-line pt-3 sm:grid-cols-2">
            {bench.metrics.map((m) => (
              <div key={m.name} className="rounded-md bg-bench border border-line p-2.5">
                <dt className="text-[11px] text-slate">{m.name}</dt>
                <dd className="mt-0.5 font-mono text-xs font-semibold text-ink">{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="space-y-4 lg:col-span-6">
        <div className="rounded-lg border border-line bg-bench p-4 space-y-3">
          <p className="text-xs font-semibold text-ink">Daily ingestion CLI runner (exit codes 0–3)</p>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {MARKETLENS_CLI_GATES.map((g) => (
              <button
                key={g.code}
                type="button"
                onClick={() => setSelectedGate(g.code)}
                aria-pressed={selectedGate === g.code}
                className={`rounded-md border px-2 py-2 font-mono text-xs font-semibold transition-colors ${
                  selectedGate === g.code
                    ? 'border-cobalt bg-cobalt text-white'
                    : 'border-line bg-paper text-ink hover:border-cobalt/50'
                }`}
              >
                exit {g.code}
              </button>
            ))}
          </div>

          <pre className="overflow-x-auto rounded-md bg-ink px-3.5 py-2.5 font-mono text-xs text-[#E6EDF5]">
            $ {gate.command}{'\n'}[{gate.status}] code={gate.code}
          </pre>

          <p className={`rounded-md border px-3 py-2 text-xs ${gateTone}`}>
            <span className="font-semibold">{gate.label}:</span> {gate.detail}
          </p>
        </div>

        <div className="rounded-lg border border-line bg-paper p-4 space-y-2.5">
          <p className="text-xs font-semibold text-ink">Evaluated model bench</p>
          <div className="flex flex-wrap gap-1.5">
            {MARKETLENS_MODELS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedModel(m.id)}
                aria-pressed={selectedModel === m.id}
                className={`rounded-md border px-2.5 py-1 font-mono text-xs font-semibold transition-colors ${
                  selectedModel === m.id ? 'border-ink bg-ink text-white' : 'border-line bg-bench text-ink hover:border-cobalt/50'
                }`}
              >
                {m.id}
              </button>
            ))}
          </div>
          <p className="text-xs text-ink font-medium">{model.role}</p>
          <p className="font-mono text-[11px] text-slate">
            Cadence: {model.cadence} · Check: {model.check}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function LiveLab({ activeTab, onSelectTab }) {
  return (
    <section id="lab" className="border-b border-line bg-bench">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
              Interactive systems lab
            </h2>
            <p className="mt-2 max-w-[60ch] text-base text-slate">
              Test the enforcement logic directly in your browser. Every simulation runs locally with zero tracking or stored input.
            </p>
          </div>
        </div>

        {/* Tab Bar */}
        <div
          role="tablist"
          aria-label="Interactive sandboxes"
          className="mt-7 flex gap-2 overflow-x-auto pb-2 thin-scroll border-b border-line"
        >
          {LAB_TABS.map((tab) => {
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectTab(tab.id)}
                className={`shrink-0 rounded-t-lg border border-b-0 px-4 py-2.5 text-left transition-colors ${
                  active
                    ? 'border-line bg-paper text-cobalt shadow-[inset_0_2px_0_#1338BE]'
                    : 'border-transparent bg-transparent text-slate hover:bg-paper/60 hover:text-ink'
                }`}
              >
                <span className="block text-sm font-bold">{tab.label}</span>
                <span className="block text-[11px] text-slate">{tab.tag}</span>
              </button>
            )
          })}
        </div>

        {/* Active Sandbox Surface */}
        <div className="mt-6 rounded-xl border border-line bg-bench p-5 sm:p-6">
          {activeTab === 'policyvault' && <PolicyVaultLab />}
          {activeTab === 'incident' && <IncidentLab />}
          {activeTab === 'redact' && <RedactLab />}
          {activeTab === 'marketlens' && <MarketLensLab />}
        </div>
      </div>
    </section>
  )
}
