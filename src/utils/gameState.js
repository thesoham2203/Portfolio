export const WORLD_ZONES = [
  {
    id: 'vault',
    name: 'Vault Fortress',
    subtitle: 'Privacy & Zero-Persistence',
    domainTag: 'Sector 01 · Security',
    x: 0.22,
    y: 0.28,
    color: '#10b981',
    rune: 'ᛟ',
    systemIds: ['policyvault', 'redact', 'meritmind', 'biomesh'],
    primarySystemId: 'policyvault',
    missionId: 'policyvault',
    prompt: 'Inspect Zero-Persistence Vaults & PII Redaction',
    sectionTarget: '#work'
  },
  {
    id: 'citadel',
    name: 'Citadel AI Ops',
    subtitle: 'Reliability & Agent Triage',
    domainTag: 'Sector 02 · AI Ops',
    x: 0.77,
    y: 0.26,
    color: '#d6a34f',
    rune: 'ᚦ',
    systemIds: ['pinelabs-analyzer', 'agent-desk', 'caption-resume'],
    primarySystemId: 'pinelabs-analyzer',
    missionId: 'incident',
    prompt: 'Enter Incident Severity Boss & Agent Queues',
    sectionTarget: '#work'
  },
  {
    id: 'harbor',
    name: 'Edge Harbor',
    subtitle: 'Computer Vision & Telemetry',
    domainTag: 'Sector 03 · Edge & Stack',
    x: 0.24,
    y: 0.73,
    color: '#38bdf8',
    rune: 'ᚱ',
    systemIds: ['personal-mailtrack', 'anpr', 'csrnet', 'sanket'],
    primarySystemId: 'anpr',
    missionId: null,
    prompt: 'Inspect Edge ANPR, Crowd Density & Mailtrack',
    sectionTarget: '#work'
  },
  {
    id: 'archive',
    name: 'Grand Archive',
    subtitle: 'Voyage Saga, Stats & CV',
    domainTag: 'Sector 04 · Command',
    x: 0.76,
    y: 0.73,
    color: '#f43f5e',
    rune: 'ᛏ',
    systemIds: [],
    primarySystemId: null,
    missionId: null,
    prompt: 'Open Career Saga, Trophy Room & Resume',
    sectionTarget: '#experience'
  }
]

export const MAP_RELICS = [
  {
    id: 'relic-zero',
    label: '0B Plaintext Seal',
    x: 0.49,
    y: 0.21,
    color: '#10b981',
    bounty: 250000
  },
  {
    id: 'relic-floor',
    label: 'Deterministic Floor',
    x: 0.52,
    y: 0.51,
    color: '#d6a34f',
    bounty: 250000
  },
  {
    id: 'relic-edge',
    label: 'Edge Inference Node',
    x: 0.48,
    y: 0.80,
    color: '#38bdf8',
    bounty: 250000
  }
]

export const SYSTEM_GAME_META = {
  policyvault: { stars: 5, codename: 'OP-VAULT', bounty: 1250000, zoneId: 'vault', rune: 'ᛟ' },
  'pinelabs-analyzer': { stars: 5, codename: 'OP-FLOOR', bounty: 1250000, zoneId: 'citadel', rune: 'ᚦ' },
  redact: { stars: 5, codename: 'OP-SCRUB', bounty: 1000000, zoneId: 'vault', rune: 'ᛊ' },
  'agent-desk': { stars: 4, codename: 'OP-DISPATCH', bounty: 650000, zoneId: 'citadel', rune: 'ᚨ' },
  'personal-mailtrack': { stars: 4, codename: 'OP-BEACON', bounty: 500000, zoneId: 'harbor', rune: 'ᛒ' },
  anpr: { stars: 4, codename: 'OP-GATE', bounty: 600000, zoneId: 'harbor', rune: 'ᚱ' },
  meritmind: { stars: 4, codename: 'OP-AIRGAP', bounty: 500000, zoneId: 'vault', rune: 'ᛗ' },
  biomesh: { stars: 4, codename: 'OP-IPFS', bounty: 500000, zoneId: 'vault', rune: 'ᚹ' },
  csrnet: { stars: 4, codename: 'OP-DENSITY', bounty: 450000, zoneId: 'harbor', rune: 'ᛞ' },
  sanket: { stars: 4, codename: 'OP-SANKET', bounty: 450000, zoneId: 'harbor', rune: 'ᛇ' },
  'caption-resume': { stars: 3, codename: 'OP-VECTOR', bounty: 350000, zoneId: 'citadel', rune: 'ᚲ' }
}

export const INITIAL_GAME_STATE = {
  visitedZones: ['vault'],
  collectedRelics: [],
  completedMissions: [],
  inspectedSystems: ['policyvault']
}

export function loadGameState() {
  try {
    const raw = localStorage.getItem('soham_codex_progress_v1')
    if (!raw) return INITIAL_GAME_STATE
    const parsed = JSON.parse(raw)
    return {
      visitedZones: Array.isArray(parsed.visitedZones) && parsed.visitedZones.length ? parsed.visitedZones : ['vault'],
      collectedRelics: Array.isArray(parsed.collectedRelics) ? parsed.collectedRelics : [],
      completedMissions: Array.isArray(parsed.completedMissions) ? parsed.completedMissions : [],
      inspectedSystems: Array.isArray(parsed.inspectedSystems) && parsed.inspectedSystems.length ? parsed.inspectedSystems : ['policyvault']
    }
  } catch {
    return INITIAL_GAME_STATE
  }
}

export function saveGameState(state) {
  try {
    localStorage.setItem('soham_codex_progress_v1', JSON.stringify(state))
  } catch {
    // Ignore storage issues in restricted browsers
  }
}

export function computeProgression(state) {
  const baseBounty = 1000000
  const zoneBonus = state.visitedZones.length * 250000
  const relicBonus = state.collectedRelics.length * 250000
  const missionBonus = state.completedMissions.length * 1000000
  const totalBounty = baseBounty + zoneBonus + relicBonus + missionBonus

  // 1 base star + up to 4 earned stars (missions + full map exploration)
  const rawScore =
    1 +
    state.completedMissions.length +
    (state.visitedZones.length === WORLD_ZONES.length ? 1 : 0) +
    (state.collectedRelics.length === MAP_RELICS.length ? 0.5 : 0)
  const stars = Math.min(5, Math.floor(rawScore))

  const rankTitle =
    stars >= 5
      ? 'Sovereign Architect'
      : stars === 4
        ? 'Master Tactician'
        : stars === 3
          ? 'Grand Line Captain'
          : stars === 2
            ? 'Vault Breaker'
            : 'Field Operative'

  return {
    totalBounty,
    stars,
    rankTitle,
    missionsCleared: state.completedMissions.length,
    zonesFound: state.visitedZones.length,
    relicsFound: state.collectedRelics.length
  }
}

export function formatBounty(amount) {
  if (amount >= 1000000) {
    return `${(amount / 1000000).toFixed(2).replace(/\.00$/, '')}M`
  }
  return `${Math.round(amount / 1000)}K`
}
