// Curated physical binding metadata mapped 1:1 to verified story.json project IDs.

export const FOLIO_META = {
  policyvault: {
    spineTitle: 'PolicyVault Nexus',
    shortCover: 'PolicyVault Nexus',
    metric: 'SW-49957',
    metricLabel: 'Top 1% · Copyright',
    clothVar: '--cloth-security',
    seal: '©',
    plateLabel: 'FIG. 01 · CONSENT GATE'
  },
  'marketlens-vol': {
    spineTitle: 'MarketLens Vol',
    shortCover: 'MarketLens Vol',
    metric: 'r = 0.9967',
    metricLabel: '32/32 pytest · fno',
    clothVar: '--cloth-data',
    seal: 'PUB',
    plateLabel: 'FIG. 02 · IV / RV SERIES'
  },
  cue: {
    spineTitle: 'Cue Local-STT',
    shortCover: 'Cue',
    metric: 'CUDA STT',
    metricLabel: 'Electron 33 · Win',
    clothVar: '--cloth-ai',
    seal: 'PUB',
    plateLabel: 'FIG. 03 · AUDIO PIPELINE'
  },
  redact: {
    spineTitle: 'RE-DACT',
    shortCover: 'RE-DACT',
    metric: 'PS-1678',
    metricLabel: 'SIH 2024 Finalist',
    clothVar: '--cloth-security',
    seal: 'PUB',
    plateLabel: 'FIG. 04 · PII BLACKOUT'
  },
  'pinelabs-analyzer': {
    spineTitle: 'Incident Analyzer',
    shortCover: 'AI Incident Analyzer',
    metric: '0–100',
    metricLabel: 'Deterministic floor',
    clothVar: '--cloth-ai',
    seal: 'PUB',
    plateLabel: 'FIG. 05 · SEVERITY FLOOR'
  },
  mindbridge: {
    spineTitle: 'MindBridge',
    shortCover: 'MindBridge',
    metric: 'SEALED',
    metricLabel: 'Ollama + Groq MV3',
    clothVar: '--cloth-private',
    seal: 'PRV',
    plateLabel: 'PRIVATE · SUMMARY ONLY'
  },
  meritmind: {
    spineTitle: 'MeritMind RAG',
    shortCover: 'MeritMind RAG',
    metric: 'Offline',
    metricLabel: 'GGS Poly · Mar 2026',
    clothVar: '--cloth-ai',
    seal: 'PUB',
    plateLabel: 'FIG. 07 · LOCAL RETRIEVAL'
  },
  'agent-desk': {
    spineTitle: 'AgentDesk',
    shortCover: 'AgentDesk',
    metric: 'Laravel 12',
    metricLabel: 'Queued triage · SLA',
    clothVar: '--cloth-backend',
    seal: 'PUB',
    plateLabel: 'FIG. 08 · QUEUE TOPOLOGY'
  },
  'personal-mailtrack': {
    spineTitle: 'Mailtrack MV3',
    shortCover: 'Personal Mailtrack',
    metric: '2.5 s',
    metricLabel: 'Fail-open HMAC',
    clothVar: '--cloth-backend',
    seal: 'PUB',
    plateLabel: 'FIG. 09 · TIMEOUT GATE'
  },
  sanket: {
    spineTitle: 'Sanket ISL',
    shortCover: 'Sanket',
    metric: '7 langs',
    metricLabel: 'Flutter 3.29 · ISL',
    clothVar: '--cloth-vision',
    seal: 'PUB',
    plateLabel: 'FIG. 10 · SPEECH TO SIGN'
  },
  anpr: {
    spineTitle: 'ANPR Toll',
    shortCover: 'ANPR Toll',
    metric: '2nd Prize',
    metricLabel: 'PBL · 200+ students',
    clothVar: '--cloth-vision',
    seal: 'PUB',
    plateLabel: 'FIG. 11 · PLATE SCANNER'
  },
  gradesense: {
    spineTitle: 'GradeSense',
    shortCover: 'GradeSense',
    metric: 'SEALED',
    metricLabel: 'FastAPI OCR + LLM',
    clothVar: '--cloth-private',
    seal: 'PRV',
    plateLabel: 'PRIVATE · SUMMARY ONLY'
  },
  'dse-meritlist': {
    spineTitle: 'DSE MeritList',
    shortCover: 'DSE MeritList',
    metric: 'Resume-safe',
    metricLabel: 'Checkpointed ETL',
    clothVar: '--cloth-data',
    seal: 'PUB',
    plateLabel: 'FIG. 13 · CHECKPOINT LOG'
  },
  csrnet: {
    spineTitle: 'Crowd Density',
    shortCover: 'Crowd Density',
    metric: 'PyTorch',
    metricLabel: 'EfficientNet-B4',
    clothVar: '--cloth-vision',
    seal: 'PUB',
    plateLabel: 'FIG. 14 · DENSITY MAP'
  },
  biomesh: {
    spineTitle: 'BioMesh',
    shortCover: 'BioMesh',
    metric: 'Team',
    metricLabel: 'Collaborator mirror',
    clothVar: '--cloth-security',
    seal: 'COL',
    plateLabel: 'FIG. 15 · MIRROR RECORD'
  },
  'caption-generator': {
    spineTitle: 'Caption Gen',
    shortCover: 'Caption Generator',
    metric: 'Mistral 7B',
    metricLabel: 'OCR → Local Ollama',
    clothVar: '--cloth-ai',
    seal: 'PUB',
    plateLabel: 'FIG. 16 · OCR TO TEXT'
  }
}

export function getFolioMeta(project) {
  const base = FOLIO_META[project.id] || {}
  const isPrivate = project.visibility === 'Private'
  const isCollab = project.access === 'Collaborator'
  return {
    spineTitle: base.spineTitle || project.name,
    shortCover: base.shortCover || project.name,
    metric: base.metric || project.period || '',
    metricLabel: base.metricLabel || project.domain,
    clothVar: isPrivate ? '--cloth-private' : base.clothVar || '--cloth-backend',
    seal: isPrivate ? 'PRV' : isCollab ? 'COL' : base.seal || 'PUB',
    plateLabel: base.plateLabel || project.domain,
    isPrivate,
    isCollab
  }
}
