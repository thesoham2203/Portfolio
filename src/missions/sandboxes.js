// Client-side simulations grounded in the engineering logic of Soham's repositories.

export const SAMPLE_REDACT_TEXT = `Customer: Aarav Kulkarni | Email: aarav.kulkarni@fintech-example.in
Phone: +91 98234 55109 | PAN: ABCDE1234F | Aadhaar: 4821 9034 1122
Session IP: 192.168.14.88 | Token: sk_live_99a8f12c4e77b019`

export async function sha256Hex(text) {
  try {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const data = new TextEncoder().encode(text)
      const hashBuffer = await crypto.subtle.digest('SHA-256', data)
      return Array.from(new Uint8Array(hashBuffer))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('')
    }
  } catch {
    // Fallback if SubtleCrypto is unavailable in an insecure context
  }
  let h = 2166136261
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return (h >>> 0).toString(16).padStart(8, '0').repeat(8)
}

const PII_PATTERNS = [
  { type: 'EMAIL', tier: 25, regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g, synth: 'user.redacted@example.invalid' },
  { type: 'PHONE', tier: 25, regex: /(?:\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}\b/g, synth: '+91 XXXXX-XXX00' },
  { type: 'PAN_ID', tier: 50, regex: /\b[A-Z]{5}\d{4}[A-Z]\b/g, synth: 'XXXXX0000X' },
  { type: 'AADHAAR', tier: 50, regex: /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g, synth: 'XXXX-XXXX-0000' },
  { type: 'API_KEY', tier: 75, regex: /\bsk_(?:live|test)_[A-Za-z0-9]{8,}\b/g, synth: 'sk_redacted_token' },
  { type: 'IPv4', tier: 75, regex: /\b(?:\d{1,3}\.){3}\d{1,3}\b/g, synth: '10.0.0.x' },
  { type: 'PERSON_LABEL', tier: 100, regex: /(Customer:\s*)([A-Z][a-z]+(?:\s+[A-Z][a-z]+)+)/g, synth: 'Person_A' }
]

export function runRedactSimulation(inputText, level = 75, mode = 'blackout') {
  const detections = []
  let output = inputText

  PII_PATTERNS.forEach((rule) => {
    if (level < rule.tier) return
    if (rule.type === 'PERSON_LABEL') {
      output = output.replace(rule.regex, (_, prefix, name) => {
        detections.push({ type: rule.type, value: name })
        const replacement =
          mode === 'synthetic' ? rule.synth : mode === 'mask' ? `${name[0]}***` : '█'.repeat(Math.min(name.length, 14))
        return `${prefix}${replacement}`
      })
      return
    }
    output = output.replace(rule.regex, (match) => {
      detections.push({ type: rule.type, value: match })
      if (mode === 'synthetic') return rule.synth
      if (mode === 'mask') return `${match.slice(0, 2)}${'*'.repeat(Math.max(3, match.length - 4))}${match.slice(-2)}`
      return '█'.repeat(Math.min(match.length, 16))
    })
  })

  return {
    output,
    detections,
    persistedBytes: 0
  }
}

export const INCIDENT_SCENARIOS = {
  payment_timeout: {
    label: 'payment_api_timeout.log',
    raw: `1 2026-11-18T10:01:02Z INFO  [gateway] Health check OK
2 2026-11-18T10:02:14Z ERROR [payment-api] Upstream bank gateway timeout after 5000ms (txn=TXN9921)
3 2026-11-18T10:02:48Z ERROR [payment-api] Upstream bank gateway timeout after 5000ms (txn=TXN9924)
4 2026-11-18T10:03:19Z ERROR [checkout-svc] Cascading circuit breaker OPEN waiting on payment-api
5 2026-11-18T10:04:05Z FATAL [ledger-worker] Retry budget exhausted for settlement batch #812
6 2026-11-18T10:04:55Z ERROR [payment-api] Socket read timeout on UPI acquirer pool`,
    aiDraft: {
      grounded: {
        line: 4,
        service: 'checkout-svc',
        draftText: 'Line 4 [checkout-svc]: Cascading circuit breaker OPEN waiting on payment-api.',
        lockLabel: 'Lock verified Line 4 finding [checkout-svc]',
        lockedLabel: 'Verified Line 4 cascade locked'
      },
      ungrounded: {
        line: 19,
        service: 'redis-cache',
        draftText: 'Line 19 [redis-cache]: Cache eviction storm caused acquirer socket drops.',
        stripLabel: 'Strip hallucinated Line 19 claim [redis-cache]',
        strippedLabel: 'Ungrounded Line 19 claim stripped (0 unverified)'
      }
    }
  },
  auth_failure: {
    label: 'auth_service_failure.log',
    raw: `1 2026-11-18T14:10:00Z INFO  [auth-svc] JWKS key rotation started
2 2026-11-18T14:11:12Z ERROR [auth-svc] RS256 signature verification failed: kid=v4 missing
3 2026-11-18T14:12:30Z ERROR [auth-svc] JWT token validation rejected (401 burst: 42 req/min)
4 2026-11-18T14:13:45Z ERROR [auth-svc] OAuth2 refresh failed against identity store`,
    aiDraft: {
      grounded: {
        line: 2,
        service: 'auth-svc',
        draftText: 'Line 2 [auth-svc]: RS256 signature verification failed because kid=v4 is missing.',
        lockLabel: 'Lock verified Line 2 finding [auth-svc]',
        lockedLabel: 'Verified Line 2 JWKS failure locked'
      },
      ungrounded: {
        line: 11,
        service: 'ldap-proxy',
        draftText: 'Line 11 [ldap-proxy]: Upstream directory bind timed out after 30s.',
        stripLabel: 'Strip hallucinated Line 11 claim [ldap-proxy]',
        strippedLabel: 'Ungrounded Line 11 claim stripped (0 unverified)'
      }
    }
  },
  healthy: {
    label: 'healthy_system.log',
    raw: `1 2026-11-18T08:00:00Z INFO  [api-gateway] Worker pool ready (8 threads)
2 2026-11-18T08:01:00Z INFO  [postgres] Connection pool latency 2.4ms
3 2026-11-18T08:02:00Z INFO  [consent-svc] 142 consents verified, 0 anomalies`,
    aiDraft: {
      grounded: {
        line: 3,
        service: 'consent-svc',
        draftText: 'Line 3 [consent-svc]: 142 consents verified with 0 anomalies (Score 0).',
        lockLabel: 'Confirm healthy Line 3 baseline [consent-svc]',
        lockedLabel: 'Healthy Line 3 baseline confirmed'
      },
      ungrounded: {
        line: 9,
        service: 'worker-oom',
        draftText: 'Line 9 [worker-oom]: Silent worker OOM restart suppressed gateway alerts.',
        stripLabel: 'Strip hallucinated Line 9 alarm [worker-oom]',
        strippedLabel: 'Ungrounded Line 9 alarm stripped (0 unverified)'
      }
    }
  }
}

export function analyzeIncidentLogs(rawLogs) {
  const lines = rawLogs
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)

  const parsed = lines.map((line, idx) => {
    const numMatch = line.match(/^(\d+)\s+/)
    const lineNo = numMatch ? Number(numMatch[1]) : idx + 1
    const levelMatch = line.match(/\b(FATAL|CRITICAL|ERROR|WARN|INFO)\b/)
    const level = levelMatch ? levelMatch[1] : 'INFO'
    const svcMatch = line.match(/\[([a-z0-9-_]+)\]/i)
    const service = svcMatch ? svcMatch[1] : 'unknown'
    const tsMatch = line.match(/\d{4}-\d{2}-\d{2}T(\d{2}:\d{2}:\d{2})Z/)
    return { lineNo, level, service, ts: tsMatch ? tsMatch[1] : null, raw: line }
  })

  const errorLines = parsed.filter((p) => ['FATAL', 'CRITICAL', 'ERROR'].includes(p.level))
  const warnLines = parsed.filter((p) => p.level === 'WARN')
  const servicesAffected = new Set(errorLines.map((e) => e.service))

  if (errorLines.length === 0 && warnLines.length === 0) {
    return {
      score: 0,
      severity: 'None',
      overrideApplied: null,
      servicesAffected: [],
      errorCount: 0,
      durationMins: 0,
      breakdown: { ratePts: 0, levelPts: 0, blastPts: 0, durPts: 0 },
      verifiedFindings: [
        {
          claim: 'No ERROR/FATAL events detected across inspected stream; healthy system score = 0.',
          citedLine: parsed[0]?.lineNo ?? 1,
          verified: true
        }
      ]
    }
  }

  let durationMins = 0
  if (errorLines.length >= 2 && errorLines[0].ts && errorLines[errorLines.length - 1].ts) {
    const toSec = (t) => {
      const [h, m, s] = t.split(':').map(Number)
      return h * 3600 + m * 60 + s
    }
    durationMins = Math.max(1, (toSec(errorLines[errorLines.length - 1].ts) - toSec(errorLines[0].ts)) / 60)
  } else if (errorLines.length === 1) {
    durationMins = 0.5
  }

  const errPerMin = durationMins > 0 ? errorLines.length / durationMins : errorLines.length
  const ratePts = errorLines.length === 0 ? 0 : errPerMin <= 1 ? 8 : errPerMin <= 5 ? 15 : errPerMin <= 15 ? 25 : 35
  const hasFatal = parsed.some((p) => p.level === 'FATAL' || p.level === 'CRITICAL')
  const levelPts = hasFatal ? 25 : errorLines.length > 0 ? 15 : 5
  const blastPts = servicesAffected.size >= 3 ? 25 : servicesAffected.size === 2 ? 15 : servicesAffected.size === 1 ? 8 : 0
  const durPts = errorLines.length === 0 ? 0 : durationMins > 30 ? 15 : durationMins >= 10 ? 10 : durationMins >= 2 ? 6 : 3

  let score = ratePts + levelPts + blastPts + durPts
  const hasPayment = errorLines.some((e) => /payment|checkout|txn|upi|settlement/i.test(e.raw))
  const hasAuth = errorLines.some((e) => /auth|jwt|oauth|401|rs256/i.test(e.raw))

  let overrideApplied = null
  if (hasPayment && servicesAffected.size >= 2) {
    overrideApplied = 'Payment path + cascading >=2 services -> Critical floor'
    score = Math.max(score, 78)
  } else if ((hasPayment || hasAuth) && durationMins > 2) {
    overrideApplied = `${hasPayment ? 'Payment' : 'Auth'} errors sustained >2 min -> High floor`
    score = Math.max(score, 58)
  }

  const severity = score === 0 ? 'None' : score < 25 ? 'Low' : score < 50 ? 'Medium' : score < 75 ? 'High' : 'Critical'

  const verifiedFindings = errorLines.slice(0, 3).map((e) => ({
    claim: `[${e.service}] ${e.raw.replace(/^.*\]\s*/, '')}`,
    citedLine: e.lineNo,
    verified: parsed.some((p) => p.lineNo === e.lineNo && p.raw.includes(e.service))
  }))

  return {
    score,
    severity,
    overrideApplied,
    servicesAffected: Array.from(servicesAffected),
    errorCount: errorLines.length,
    durationMins: Number(durationMins.toFixed(1)),
    breakdown: { ratePts, levelPts, blastPts, durPts },
    verifiedFindings
  }
}

export function buildPolicyVaultPayload(scopes) {
  const catalog = {
    KYC_PROFILE: { name: 'A. Kulkarni', city: 'Nashik', kyc_tier: 'VERIFIED_AA' },
    MASK_PAN: { pan_ff3_1: 'X9K2P8814Q', format_preserved: true },
    TXN_SUMMARY: { monthly_inflow_band: 'BAND_B', avg_balance_tokenized: 'tok_bal_74a1' },
    ACCOUNT_BALANCE: { balance_fpe: '₹91,420 -> tok_91a4', zero_persistence: true }
  }
  const approved = {}
  scopes.forEach((s) => {
    if (catalog[s]) approved[s] = catalog[s]
  })
  return {
    consent_id: 'c_49957_aa',
    policy_engine: 'OPA',
    compliance: ['RBI-AA', 'DPDP-2023'],
    cipher: 'PBKDF2-Fernet + FF3-1 + AES-256-GCM',
    ttl_seconds: 900,
    stored_plaintext_bytes: 0,
    fields: approved
  }
}

export const MARKETLENS_CLI_GATES = [
  {
    code: 0,
    status: 'PASS',
    label: 'Clean Atomic Commit',
    command: 'pwsh ./run_daily.ps1 --date 2026-12-18',
    detail: 'Schema valid, zero archive revisions detected, trading calendar continuous. Atomic Zstd Parquet swap succeeded (0 diffs across 2,289 replay rows).',
    tone: 'verified'
  },
  {
    code: 1,
    status: 'SCHEMA_ERR',
    label: 'Schema Drift Gate',
    command: 'pwsh ./run_daily.ps1 --simulate schema-drift',
    detail: 'Unexpected column dtype or missing strike price field caught by YAML cleaning rules. Existing Parquet partition left untouched.',
    tone: 'crimson'
  },
  {
    code: 2,
    status: 'REVISION',
    label: 'Historical Revision Gate',
    command: 'pwsh ./run_daily.ps1 --simulate revision',
    detail: 'Vendor CSV checksum differs from locked historical archive row. Run halted before silent backfill distortion can corrupt walk-forward tests.',
    tone: 'amber'
  },
  {
    code: 3,
    status: 'CAL_GAP',
    label: 'Calendar Gap Gate',
    command: 'pwsh ./run_daily.ps1 --simulate missing-day',
    detail: 'Non-holiday session missing between prior close and current archive. Forecast log append blocked until gap is resolved.',
    tone: 'amber'
  }
]

export const MARKETLENS_BENCHMARKS = [
  {
    id: 'realized-var',
    label: 'Realized Var vs NSE Monthly Vol',
    correlation: 'r = 0.9967',
    window: 'Walk-forward OOS (2016–2026)',
    note: 'Verified correlation reported in MarketLens Vol benchmark suite (32/32 pytest passing, h-day embargo).',
    metrics: [
      { name: 'NSE F&O Monthly Archives', value: '324 CSVs (2000–2026)' },
      { name: 'Index & India VIX Files', value: '61 CSVs' },
      { name: 'Benchmark Store Rows', value: '10,912 rows (Zstd Parquet)' },
      { name: 'Bit-for-Bit Replay Gate', value: '0 diffs / 2,289 rows' }
    ]
  },
  {
    id: 'expiry-iv',
    label: 'Monthly-Expiry IV vs India VIX',
    correlation: 'r = 0.9829',
    window: '2021–2024 comparison',
    note: 'brentq Black-Scholes straddle implied volatility from monthly-expiry contracts tracked India VIX at r = 0.9829 vs 0.9137 baseline.',
    metrics: [
      { name: 'Monthly-Expiry IV vs VIX', value: 'r = 0.9829' },
      { name: 'Baseline Comparison', value: 'r = 0.9137' },
      { name: 'Models Evaluated', value: 'HAR · GARCH · LightGBM · Chronos-2' },
      { name: 'Loss & Significance', value: 'QLIKE · Diebold-Mariano' }
    ]
  }
]

export const MARKETLENS_MODELS = [
  { id: 'HAR', role: 'Heterogeneous Autoregressive realized volatility baseline', cadence: 'Daily / Weekly / Monthly', check: 'Walk-forward + h-day embargo' },
  { id: 'GARCH', role: 'Parametric conditional variance benchmark', cadence: 'Rolling fit', check: 'QLIKE loss + DM test' },
  { id: 'LightGBM', role: 'Gradient-boosted tabular volatility challenger', cadence: 'Multi-horizon', check: 'Zero lookahead replay gate' },
  { id: 'Chronos-2', role: 'Foundation time-series forecasting comparison', cadence: 'Zero-shot OOS', check: 'Appended to forecast log' }
]
