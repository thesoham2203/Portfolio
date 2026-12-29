// Grounded Naive vs. Enforced engineering diffs from verified repositories.

export const PROJECT_DIFFS = {
  policyvault: [
    {
      topic: 'Session & privilege boundary',
      naive: 'One shared JWT auth layer covering end users, requesting FIUs, and compliance admins.',
      enforced: 'OTP customer sessions isolated from RS256 asymmetric admin JWTs, org API keys, and OPA field-scoping policies.',
      outcome: 'Prevents privilege bleed across distinct roles.'
    },
    {
      topic: 'Sensitive field handling',
      naive: 'Store raw PAN and account payloads centrally in a standard relational table.',
      enforced: 'FF3-1 format-preserving tokenization + Argon2/PBKDF2-Fernet + AES-256-GCM Electron vault with TTL expiration; only encrypted artifacts & dual audit logs persist.',
      outcome: 'Minimizes raw exposure while preserving accountability.'
    }
  ],
  'marketlens-vol': [
    {
      topic: '30-day ATM implied volatility',
      naive: 'Interpolate mixed weekly and monthly option expiries into a single 30-day IV series.',
      enforced: 'Monthly-expiry ATM interpolation (iv_30d_monthly) checked directly against India VIX.',
      outcome: '2021–2024 correlation jumped from r = 0.9137 → r = 0.9829.'
    },
    {
      topic: 'Model selection under crisis tails',
      naive: 'Deploy LightGBM or zero-shot Chronos-2 purely for higher complexity.',
      enforced: 'Kept simple linear HAR + log(VIX) OLS with sparse shrinkage (sparse_prior_n=100) after out-of-sample testing (2016–2026).',
      outcome: 'Avoided Mar 2020 tail-extrapolation and quantile-overshoot failures.'
    },
    {
      topic: 'Historical data ingestion',
      naive: 'Silently overwrite overlapping dates when re-downloading NSE CSV chunks.',
      enforced: 'run_daily.ps1 validates schema, overlap diffs, and trading calendar returning exit codes 0 / 1 / 2 / 3.',
      outcome: 'Catches revisions and gaps before they distort backtests.'
    }
  ],
  cue: [
    {
      topic: 'Platform & transcription runtime',
      naive: 'Ship cloud-only STT with non-Windows assumptions and bundled unused modules.',
      enforced: 'Adapted for Windows, wired NVIDIA CUDA local whisper.cpp STT on GPU, and debloated non-essential components.',
      outcome: 'Lower local latency and leaner runtime for Windows users.'
    }
  ],
  redact: [
    {
      topic: 'Multi-format handling',
      naive: 'Maintain separate ad-hoc endpoints and masking behavior for PDFs, Office docs, CSVs, and images.',
      enforced: 'Single FastAPI /redact dispatcher driving the NER + redaction engine behind one Chrome MV3 extension UI with post-response cleanup.',
      outcome: 'Consistent masking policy across every uploaded format.'
    }
  ],
  'pinelabs-analyzer': [
    {
      topic: 'Severity scoring & LLM RCA',
      naive: 'Pass raw log dumps straight to an LLM and trust whatever severity and root cause it outputs.',
      enforced: 'Deterministic regex metrics + 0–100 severity scorer with non-overridable payment/auth safety floors, followed by source-line citation verification.',
      outcome: 'Ungrounded claims stripped before the Markdown brief is emitted.'
    }
  ],
  mindbridge: [
    {
      topic: 'Inference & context storage',
      naive: 'Upload reusable prompt context to a cloud account database on every chat turn.',
      enforced: 'Store context locally in Chrome MV3 browser storage, run local Ollama first, and fall back automatically to Groq when needed.',
      outcome: 'Offline-first workflow without mandatory cloud accounts.'
    }
  ],
  'personal-mailtrack': [
    {
      topic: 'Gmail send reliability',
      naive: 'Block native Gmail send indefinitely while waiting on the tracking backend.',
      enforced: 'Strict 2.5s fail-open MV3 timeout plus HMAC-SHA256 capability tokens and SSRF redirect filtering.',
      outcome: 'Email sending stays unimpeded even if the API sleeps.'
    }
  ],
  'agent-desk': [
    {
      topic: 'LLM ticket triage',
      naive: 'Call Groq synchronously inside the ticket-creation HTTP request and auto-send drafts.',
      enforced: 'Offload triage and KB-grounded drafting onto Laravel database queues with RBAC, SLA scheduling, and AI audit logs.',
      outcome: 'Fast ticket submission with traceable human review.'
    }
  ]
}
