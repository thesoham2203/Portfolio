import assert from 'node:assert/strict'
import test from 'node:test'
import { INCIDENT_SCENARIOS, analyzeIncidentLogs } from '../src/missions/sandboxes.js'

test('incident scenarios keep grounded claims in logs and hallucinated claims outside logs', () => {
  for (const [key, sc] of Object.entries(INCIDENT_SCENARIOS)) {
    const lineNumbers = new Set(
      sc.raw
        .split('\n')
        .map((line) => Number(line.match(/^(\d+)\s+/)?.[1]))
        .filter(Boolean)
    )
    assert.equal(
      lineNumbers.has(sc.aiDraft.grounded.line),
      true,
      `${key} grounded line ${sc.aiDraft.grounded.line} must exist in raw logs`
    )
    assert.equal(
      lineNumbers.has(sc.aiDraft.ungrounded.line),
      false,
      `${key} ungrounded line ${sc.aiDraft.ungrounded.line} must not exist in raw logs`
    )
  }
})

test('analyzeIncidentLogs enforces payment critical floor and healthy baseline', () => {
  const payment = analyzeIncidentLogs(INCIDENT_SCENARIOS.payment_timeout.raw)
  assert.equal(payment.severity, 'Critical')
  assert.equal(payment.score >= 78, true)

  const healthy = analyzeIncidentLogs(INCIDENT_SCENARIOS.healthy.raw)
  assert.equal(healthy.severity, 'None')
  assert.equal(healthy.score, 0)
})
