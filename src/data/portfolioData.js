export const PROFILE = {
  name: 'Soham Penshanwar',
  fullName: 'Soham A. Penshanwar',
  handle: 'thesoham2203',
  headline: 'Technology & Operations Lead @ AARESS Enterprises · B.Tech AI & Data Science (Hons. Cyber Security)',
  summary:
    'I build privacy-first AI systems, compliance-grade financial backends, and reliable full-stack tools—from zero-persistence RBI-AA data gateways and evidence-verified incident analyzers to edge computer vision.',
  availability: 'Open to Full-Time Software, AI & Backend Engineering Roles',
  email: 'sohampilot0@gmail.com',
  location: 'Nashik, Maharashtra, India',
  github: 'https://github.com/thesoham2203',
  linkedin: 'https://www.linkedin.com/in/thesoham2203/',
  photo: '/Profesional%20photo.jpg',
  cvUrl: '/Soham_CV.pdf'
}

export const PROOF_HIGHLIGHTS = [
  {
    label: 'Top 1% National',
    detail: 'SURAKSHA Cyber Hackathon · Canara Bank (7,000+ teams)',
    systemId: 'policyvault'
  },
  {
    label: 'SIH 2024 Finalist',
    detail: 'Govt. of India (NTRO) · Automated PII Redaction',
    systemId: 'redact'
  },
  {
    label: 'Registered Copyright',
    detail: 'PolicyVault Nexus · Diary No: SW-49957/2025-CO',
    systemId: 'policyvault'
  },
  {
    label: 'Production Track Record',
    detail: 'AARESS Enterprises · Insnapsys (FinDesk) · Prime Academy',
    systemId: null
  }
]

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'security', label: 'Privacy & Security' },
  { id: 'ai-ops', label: 'AI & Ops' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'vision', label: 'ML & Edge CV' }
]

export const SYSTEMS = [
  {
    id: 'policyvault',
    name: 'PolicyVault Nexus',
    domain: 'Fintech Security',
    category: 'security',
    featured: true,
    period: 'Jun – Oct 2025',
    proofBadge: 'Copyright SW-49957/2025-CO · SURAKSHA Top 1%',
    hasLiveDemo: true,
    sandboxId: 'policyvault',
    githubUrl: 'https://github.com/thesoham2203/PolicyVault-Nexus',
    summary:
      'Real-time RBI-AA & DPDP-compliant zero-persistence data gateway for consent-driven financial sharing across FIUs, admins, and end users.',
    stack: ['Python', 'FastAPI', 'React', 'Electron', 'Argon2', 'Fernet AES-256', 'FF3-1'],
    flowSteps: [
      {
        step: '01',
        label: 'Consent Request & Auth',
        tech: 'React Vite (:5174) + OTP',
        endpoint: 'POST /consent/request-consent',
        detail:
          'FIU initiates a scoped consent request specifying exact fields (e.g., KYC_PROFILE, TXN_SUMMARY) and TTL. Customer identity authenticates via OTP + reCAPTCHA.'
      },
      {
        step: '02',
        label: 'Policy & RBAC Gate',
        tech: 'FastAPI (:8000) + RS256 JWT',
        endpoint: 'POST /admin/approve-consent',
        detail:
          'Governance backend verifies organization API keys and RS256 asymmetric admin JWTs, separating customer sessions from FIU and admin approval scopes.'
      },
      {
        step: '03',
        label: 'Field Tokenization',
        tech: 'PBKDF2 Fernet + FF3-1 FPE',
        endpoint: 'crypto/tokenize_fields()',
        detail:
          'Sensitive identifiers (PAN, balances) undergo FF3-1 format-preserving encryption and PBKDF2-derived Fernet AES-256 wrapping with zero plaintext persistence.'
      },
      {
        step: '04',
        label: 'Ephemeral Vault & Audit',
        tech: 'Electron Vault (:3000) + Dual Logs',
        endpoint: 'POST /vault/create',
        detail:
          'Packages encrypted payloads into an ephemeral Electron vault container while writing immutable state transitions to customer audit_logs and admin_audit_logs.'
      }
    ],
    tradeOffs: [
      {
        problem: 'Storing raw customer financial records centrally turns any database compromise into a catastrophic DPDP breach.',
        decision:
          'Enforced a zero-persistence gateway: payloads stay transient or wrapped inside ephemeral AES-256 Fernet vaults with strict TTL expiry.'
      },
      {
        problem: 'Shared session mechanisms risk privilege bleed between end users, requesting FIUs, and compliance admins.',
        decision:
          'Isolated customer OTP flows from RS256 asymmetric admin JWTs and organization API key verification across separate service boundaries.'
      }
    ],
    moduleTree: [
      'frontend/               # React consent & customer dashboards (:5174)',
      'backend/                # FastAPI auth, consent lifecycle & admin (:8000)',
      'Suraksha_Electron_App/  # Ephemeral encrypted vault packager (:3000)',
      'crypto/                 # Argon2, PBKDF2 Fernet AES-256 & FF3-1 FPE'
    ],
    securitySpec: {
      encryption: 'Argon2 password hashing · PBKDF2 Fernet (AES-256) · RS256 JWT · FF3-1 FPE',
      compliance: 'RBI Account Aggregator (AA) · DPDP Act 2023 · Zero plaintext persistence',
      boundary: 'Field-level consent scoping + isolated Electron vault packaging',
      audit: 'Dual immutable audit trails (audit_logs + admin_audit_logs)'
    }
  },
  {
    id: 'pinelabs-analyzer',
    name: 'AI Incident Analyzer',
    domain: 'TechOps & Reliability',
    category: 'ai-ops',
    featured: true,
    period: 'Nov 2026',
    proofBadge: 'Deterministic Floors + Citation Verifier',
    hasLiveDemo: true,
    sandboxId: 'incident',
    githubUrl: 'https://github.com/thesoham2203/Pine-Labs-AI-Incident-analyzer',
    demoUrl: 'https://youtu.be/Do0RXfE05CQ',
    summary:
      'Two-pass production log analyzer pairing a deterministic 0–100 severity classifier (with payment/auth safety floors) with Groq RCA where every AI claim is verified against source log lines.',
    stack: ['Python', 'Streamlit', 'Groq (Llama 3.3 70B)', 'Regex Parsers', 'pytest'],
    flowSteps: [
      {
        step: '01',
        label: 'Normalize & Number Logs',
        tech: 'src/log_parser.py',
        endpoint: 'parse_log_stream()',
        detail:
          'Parses raw multi-service logs into structured records and assigns canonical line numbers so downstream findings remain deterministically traceable.'
      },
      {
        step: '02',
        label: 'Pattern & Rate Extraction',
        tech: 'src/pattern_analyzer.py',
        endpoint: 'extract_incident_metrics()',
        detail:
          'Computes error rate per minute, affected service blast radius, timeout bursts, auth/401 spikes, and incident duration without LLM token overhead.'
      },
      {
        step: '03',
        label: 'Deterministic Severity Floor',
        tech: 'src/severity_classifier.py',
        endpoint: 'classify_severity(0..100)',
        detail:
          'Scores Rate + Level + Blast Radius + Duration, then enforces non-overridable High/Critical floors when payment or auth paths fail >2 minutes or cascade.'
      },
      {
        step: '04',
        label: 'Grounded RCA & Citation Guard',
        tech: 'src/ai_analyzer.py + citation_verifier.py',
        endpoint: 'verify_citations(claims, lines)',
        detail:
          'Sends compact summaries to Groq for root-cause brief drafting, then strips or flags any AI claim whose cited line number cannot be verified in the source log.'
      }
    ],
    tradeOffs: [
      {
        problem: 'Pure LLM log triage hallucinates root causes and occasionally downplays critical payment outages.',
        decision:
          'Severity is never decided by the LLM: deterministic safety floors run first, and Citation Verifier flags any ungrounded AI claim.'
      },
      {
        problem: 'Dumping thousands of raw log lines directly into LLM context inflates latency, cost, and noise.',
        decision:
          'Pre-parsed structured metrics and numbered error slices locally before calling Groq, cutting token budget while improving precision.'
      }
    ],
    moduleTree: [
      'app.py                       # Interactive incident brief UI (:8501)',
      'src/log_parser.py            # Line normalization & numbering',
      'src/pattern_analyzer.py      # Timeouts, auth bursts & blast radius',
      'src/severity_classifier.py   # Deterministic 0-100 scorer + safety floors',
      'src/citation_verifier.py     # Claim-to-line verification guard',
      'tests/                       # Automated pytest regression suite'
    ],
    securitySpec: {
      encryption: 'Zero committed credentials · env-isolated GROQ_API_KEY',
      compliance: 'Zero-hallucination guardrail via deterministic floor + citation check',
      boundary: 'Read-only diagnostic triage prioritized before operational changes',
      audit: 'Every verified RCA finding maps directly to numbered source log lines'
    }
  },
  {
    id: 'redact',
    name: 'REDACT / RE-DACT',
    domain: 'Privacy Engineering',
    category: 'security',
    featured: true,
    period: 'Aug – Oct 2024',
    proofBadge: 'SIH 2024 Finalist (NTRO) · 2★ Repo',
    hasLiveDemo: true,
    sandboxId: 'redact',
    githubUrl: 'https://github.com/thesoham2203/REDACT-Extension',
    secondaryUrl: 'https://github.com/thesoham2203/RE-DACT',
    summary:
      'Multi-format PII redaction Chrome Extension (MV3) and Tauri desktop suite with configurable 25%–100% masking tiers, face blurring, and automatic temp-file purging.',
    stack: ['Python', 'FastAPI', 'Chrome MV3', 'Tauri', 'spaCy NER', 'OpenCV', 'PyMuPDF'],
    flowSteps: [
      {
        step: '01',
        label: 'Client Capture & Policy',
        tech: 'Chrome MV3 / Tauri UI',
        endpoint: 'extension/popup.js',
        detail:
          'Captures uploaded PDFs, Office docs, CSVs, or images along with user-selected redaction tier (25%–100%) and output mode (blackout, mask, synthetic).'
      },
      {
        step: '02',
        label: 'Format Dispatch Contract',
        tech: 'FastAPI Dispatcher',
        endpoint: 'POST /redact (com.py)',
        detail:
          'Routes incoming MIME payloads through a unified /redact contract into specialized PDFRedactor, ImageRedactor, or DOCRedactor engines.'
      },
      {
        step: '03',
        label: 'NER + Vision Detection',
        tech: 'spaCy + OpenCV + dlib + OCR',
        endpoint: 'backend/app/model/*',
        detail:
          'Runs regex + spaCy NER for PII entities (PAN, Aadhaar, emails, names) alongside OpenCV/Tesseract OCR and dlib 68-point facial blurring on images.'
      },
      {
        step: '04',
        label: 'Checksum & Auto-Purge',
        tech: 'SHA-256 + utils.py',
        endpoint: 'cleanup_temp_artifacts()',
        detail:
          'Streams the redacted file back to the browser and immediately deletes temporary disk files while generating SHA-256 verification checksums (plus Web3 hash proof in RE-DACT).'
      }
    ],
    tradeOffs: [
      {
        problem: 'Supporting PDFs, DOCX, spreadsheets, and images often spawns fragmented endpoints and inconsistent policy rules.',
        decision:
          'Centralized routing in com.py behind one /redact API contract so redaction tiers behave identically across every file format.'
      },
      {
        problem: 'Redacting sensitive documents server-side defeats privacy if temp files linger on disk after processing.',
        decision:
          'Enforced immediate post-response cleanup in utils.py so zero uploaded or intermediate documents persist once the Blob streams.'
      }
    ],
    moduleTree: [
      'extension/                   # Chrome Manifest V3 popup & worker',
      'backend/app/main.py          # FastAPI /redact service',
      'backend/app/com.py           # Multi-format engine dispatcher',
      'backend/app/model/           # PDFRedactor, ImageRedactor, DOCRedactor',
      'backend/app/utils.py         # Ephemeral temp-file auto-deletion'
    ],
    securitySpec: {
      encryption: 'SHA-256 integrity checksums + optional blockchain hash audit (RE-DACT)',
      compliance: 'SIH 2024 NTRO PS-1678 · GDPR ephemeral document handling',
      boundary: 'Zero persistent disk storage post Blob response',
      audit: 'Configurable 25 / 50 / 75 / 100% policy tiers with verifiable output hash'
    }
  },
  {
    id: 'agent-desk',
    name: 'Agent-Desk & FinDesk',
    domain: 'Full-Stack AI Ops',
    category: 'ai-ops',
    featured: true,
    period: 'Jan – May 2026',
    proofBadge: 'Laravel 12 + Groq Queue Triage · Insnapsys FinDesk',
    hasLiveDemo: false,
    sandboxId: null,
    githubUrl: 'https://github.com/thesoham2203/Agent-Desk',
    secondaryUrl: 'https://github.com/thesoham2203/FinDesk',
    summary:
      'AI-powered support desk (Laravel 12, Livewire Volt, async Groq triage, SLA monitoring) paired with production full-stack financial workflows engineered for FinDesk.',
    stack: ['Laravel 12', 'PHP 8.4', 'Livewire Volt', 'PostgreSQL', 'Groq SDK', 'RBAC'],
    flowSteps: [
      {
        step: '01',
        label: 'Reactive Ticket Workspace',
        tech: 'Livewire Volt + RBAC',
        endpoint: 'resources/views/livewire/*',
        detail:
          'Supports Admin, Agent, and Requester roles with isolated permissions, instant ticket submission, and real-time queue status updates.'
      },
      {
        step: '02',
        label: 'Non-Blocking Queue Dispatch',
        tech: 'Laravel Database Queues',
        endpoint: 'app/Jobs/TriageTicketJob',
        detail:
          'Offloads LLM classification and reply drafting onto background workers so HTTP responses stay fast even during upstream API latency.'
      },
      {
        step: '03',
        label: 'Groq Triage & Draft Review',
        tech: 'Laravel AI SDK + Human Gate',
        endpoint: 'POST /tickets/triage',
        detail:
          'Generates category, priority, and grounded draft replies with mandatory human-in-the-loop approval before customer dispatch.'
      },
      {
        step: '04',
        label: 'SLA Scheduler & Audit',
        tech: 'CheckOverdueTargetsJob + FinDesk DB',
        endpoint: 'database/migrations/*',
        detail:
          'Scheduled jobs track SLA breach windows while persisting AI decisions and financial ledger actions cleanly in SQL/PostgreSQL.'
      }
    ],
    tradeOffs: [
      {
        problem: 'Calling LLM APIs synchronously inside ticket creation stalls the web request and degrades agent UX.',
        decision:
          'Dispatched Groq classification and reply drafting onto async database queue workers while keeping the Livewire Volt UI responsive.'
      },
      {
        problem: 'Unreviewed automated replies in customer support and fintech operations carry high hallucination risk.',
        decision:
          'Paired automated triage suggestions with mandatory human review and persistent AI audit logging per ticket action.'
      }
    ],
    moduleTree: [
      'app/Jobs/                    # Async Groq triage & SLA CheckOverdueTargetsJob',
      'resources/views/livewire/    # Reactive Volt ticket & agent dashboards',
      'database/migrations/         # RBAC policies & AI audit tables',
      'FinDesk/                     # Production Laravel + PostgreSQL financial modules'
    ],
    securitySpec: {
      encryption: 'Server-side Laravel sessions + CSRF protection + parameterized SQL',
      compliance: 'Role-Based Access Control (Admin / Agent / Requester)',
      boundary: 'Async queue isolation prevents slow LLM calls from blocking web workers',
      audit: 'Full database audit log of AI classifications, drafts & SLA events'
    }
  },
  {
    id: 'personal-mailtrack',
    name: 'Personal Mailtrack',
    domain: 'Telemetry & Extensions',
    category: 'fullstack',
    featured: true,
    period: 'Oct 2026',
    proofBadge: '2.5s Fail-Open MV3 · Human vs Scanner Filter',
    hasLiveDemo: false,
    sandboxId: null,
    githubUrl: 'https://github.com/thesoham2203/personal-mailtrack',
    summary:
      'Clean-room Gmail tracking and follow-up analytics built with FastAPI, dual Async SQLite / Supabase persistence, and a fail-open Manifest V3 extension.',
    stack: ['Python 3.12', 'FastAPI', 'React 18', 'TypeScript', 'Chrome MV3', 'Supabase', 'SQLite'],
    flowSteps: [
      {
        step: '01',
        label: 'Fail-Open Send Interceptor',
        tech: 'Gmail MV3 (2500ms Budget)',
        endpoint: 'POST /track/prepare',
        detail:
          'Injects tracking pixels/links only if the FastAPI service responds within TRACKING_PREPARE_TIMEOUT_MS (2500ms); otherwise native Gmail sends unimpeded.'
      },
      {
        step: '02',
        label: 'Pixel & Safe Link Telemetry',
        tech: 'FastAPI Async Endpoints',
        endpoint: 'GET /t/:token & /r/:token',
        detail:
          'Records email opens, link click-throughs, and hosted PDF dwell time using signed tracking tokens and strict redirect allowlisting.'
      },
      {
        step: '03',
        label: 'Human vs Scanner Classifier',
        tech: 'EventClassifier Heuristic',
        endpoint: 'classify_event(ua, timing, ip)',
        detail:
          'Separates likely human opens from automated mail-security pre-fetches and image proxies so follow-up dashboards avoid false positives.'
      },
      {
        step: '04',
        label: 'Dual-Mode Storage & CRM',
        tech: 'Async SQLite / Supabase + React UI',
        endpoint: 'dashboard/',
        detail:
          'Runs zero-cost locally on Async SQLite or swaps seamlessly to Supabase PostgreSQL for cloud sync and follow-up reminders.'
      }
    ],
    tradeOffs: [
      {
        problem: 'If a self-hosted tracking backend sleeps or slows down, naive extensions block the user from sending emails.',
        decision:
          'Built a strict 2500ms fail-open timeout so core Gmail reliability is never compromised by telemetry availability.'
      },
      {
        problem: 'Corporate security bots pre-fetch pixels immediately after send, inflating open rates with fake engagement.',
        decision:
          'Added an EventClassifier tagging proxy and security-scanner bursts separately from genuine human read events.'
      }
    ],
    moduleTree: [
      'backend/                     # FastAPI tracking endpoints + EventClassifier',
      'extension/                   # Brave/Chrome MV3 compose toggle (Ctrl+Shift+D)',
      'dashboard/                   # React + TypeScript follow-up & dwell UI'
    ],
    securitySpec: {
      encryption: 'Signed tracking tokens + allowlisted safe redirect targets',
      compliance: 'Single-user personal telemetry architecture without SaaS lock-in',
      boundary: '2500ms fail-open budget isolates email sending from tracking uptime',
      audit: 'Human vs proxy/scanner classification persisted per event'
    }
  },
  {
    id: 'anpr',
    name: 'ANPR Edge Toll System',
    domain: 'Edge Computer Vision',
    category: 'vision',
    featured: true,
    period: 'Nov 2023 – Dec 2024',
    proofBadge: 'Raspberry Pi Edge · 2nd Prize PBL',
    hasLiveDemo: false,
    sandboxId: null,
    githubUrl: 'https://github.com/thesoham2203/Automatic-Number-Plate-Detection',
    summary:
      'Real-time Automatic Number Plate Recognition deployed on Raspberry Pi edge hardware with OpenCV + EasyOCR, FastAPI video processing, dynamic toll pricing, and barrier control.',
    stack: ['Python', 'FastAPI', 'OpenCV', 'EasyOCR', 'YOLOv5', 'Raspberry Pi', 'React 19'],
    flowSteps: [
      {
        step: '01',
        label: 'Edge Frame Capture',
        tech: 'Raspberry Pi + Camera + FFmpeg',
        endpoint: 'hardware/camera_stream',
        detail:
          'Captures toll-lane frames locally on Raspberry Pi hardware, eliminating continuous raw HD video streaming over roadside network links.'
      },
      {
        step: '02',
        label: 'Plate Localization & OCR',
        tech: 'OpenCV + YOLOv5 + EasyOCR',
        endpoint: 'POST /api/v1/anpr/detect',
        detail:
          'Combines contour/Haar heuristics and object detection with EasyOCR confidence scoring to handle skewed or motion-blurred plates.'
      },
      {
        step: '03',
        label: 'Dynamic Toll & Barrier Trigger',
        tech: 'FastAPI (:8001) + Barrier I/O',
        endpoint: 'process_toll_event()',
        detail:
          'Maps vehicle class and peak-hour rules to toll pricing, settles account charges, and triggers physical barrier actuation.'
      },
      {
        step: '04',
        label: 'Telemetry Dashboard',
        tech: 'React 19 + TypeScript (:3000)',
        endpoint: 'frontend/',
        detail:
          'Streams structured plate events, confidence scores, and rotating system health logs to the operator console.'
      }
    ],
    tradeOffs: [
      {
        problem: 'Streaming continuous HD roadside camera feeds to cloud servers introduces bandwidth drops and barrier latency.',
        decision:
          'Moved plate detection and OCR inference onto Raspberry Pi edge nodes so only lightweight JSON toll events cross the wire.'
      },
      {
        problem: 'Single-pass OCR on noisy night/motion frames produces misread digits and incorrect toll deductions.',
        decision:
          'Layered contour validation with multi-frame confidence thresholds before committing transactions or opening barriers.'
      }
    ],
    moduleTree: [
      'hardware/                    # Raspberry Pi camera & physical barrier triggers',
      'backend/                     # FastAPI (:8001), OpenCV & EasyOCR pipeline',
      'frontend/                    # React 19 + TypeScript toll analytics console'
    ],
    securitySpec: {
      encryption: 'Authenticated FastAPI endpoints + rate limiting on toll billing',
      compliance: 'Edge-first processing avoids continuous cloud retention of raw lane video',
      boundary: 'Edge device emits structured detections rather than raw video streams',
      audit: 'Confidence scores and rotating logs recorded for every barrier trigger'
    }
  },
  {
    id: 'meritmind',
    name: 'MeritMind Offline RAG',
    domain: 'Local AI / EdTech',
    category: 'security',
    featured: false,
    period: '2025',
    proofBadge: '100% Air-Gapped · CPU Ollama + FAISS',
    hasLiveDemo: false,
    sandboxId: null,
    githubUrl: 'https://github.com/thesoham2203/MeritMind-RAG-Based-Student-Learning-Platform',
    summary:
      'Air-gapped, syllabus-strict academic assistant answering exam questions exclusively from teacher-uploaded notes using OCR, FAISS vector search, and local Ollama inference.',
    stack: ['Python', 'FastAPI', 'Ollama (qwen3:8b)', 'FAISS', 'OCR', 'Embeddings'],
    flowSteps: [
      {
        step: '01',
        label: 'Scanned Notes Ingestion',
        tech: 'OCR + Subject Partitioning',
        endpoint: 'ingestion/ocr_pipeline.py',
        detail: 'Extracts text from scanned classroom PDFs and isolates chunks strictly by subject syllabus.'
      },
      {
        step: '02',
        label: 'CPU Vector Indexing',
        tech: 'Sentence Embeddings + FAISS',
        endpoint: 'vectorstore/faiss_index',
        detail: 'Indexes subject chunks locally in FAISS for sub-second semantic search on standard 16GB CPU-only student laptops.'
      },
      {
        step: '03',
        label: 'Syllabus-Strict Prompting',
        tech: 'Grounded Context Guard',
        endpoint: 'POST /ask',
        detail: 'Forces local inference to cite retrieved classroom notes and reject out-of-syllabus hallucinations.'
      },
      {
        step: '04',
        label: 'Loopback Local Inference',
        tech: 'Ollama (127.0.0.1:11434)',
        endpoint: 'http://127.0.0.1:11434/api/generate',
        detail: 'Executes completely offline post-setup with zero external API keys or telemetry egress.'
      }
    ],
    tradeOffs: [
      {
        problem: 'Most college students lack GPUs or reliable exam-hall internet for cloud LLM study assistants.',
        decision:
          'Optimized around FAISS CPU retrieval + quantized Ollama weights running entirely on 16GB consumer laptops.'
      },
      {
        problem: 'Generic LLMs invent textbook definitions that contradict university exam marking schemes.',
        decision:
          'Grounded every response strictly in teacher-uploaded subject chunks with refusal fallback when notes lack coverage.'
      }
    ],
    moduleTree: [
      'backend/main.py              # FastAPI RAG orchestrator (:8000)',
      'ingestion/                   # OCR & subject-scoped text chunker',
      'vectorstore/                 # Local FAISS semantic index',
      'llm/                         # Loopback Ollama qwen3:8b adapter'
    ],
    securitySpec: {
      encryption: 'Local filesystem isolation · zero cloud API keys',
      compliance: '100% air-gapped inference after model download',
      boundary: 'All PDFs, vectors, and LLM tokens remain on localhost',
      audit: 'Chunk source grounding prevents outside-syllabus fabrication'
    }
  },
  {
    id: 'biomesh',
    name: 'BioMesh — Decentralized Health RAG',
    domain: 'Healthcare Privacy AI',
    category: 'security',
    featured: false,
    period: 'Mar 2025',
    proofBadge: 'IPFS + PII Scrubbing + Ollama RAG',
    hasLiveDemo: false,
    sandboxId: null,
    githubUrl: 'https://github.com/thesoham2203/Biomesh',
    summary:
      'Privacy-preserving medical RAG architecture storing patient-consented records on Pinata IPFS + MongoDB with automated PII redaction prior to local LLM retrieval.',
    stack: ['TypeScript', 'React', 'Node / Express', 'MongoDB', 'Pinata IPFS', 'Ollama', 'FAISS'],
    flowSteps: [
      {
        step: '01',
        label: 'Patient Record Upload',
        tech: 'React + Express API',
        endpoint: 'POST /records/upload',
        detail: 'Patients submit medical records under explicit consent scopes before indexing.'
      },
      {
        step: '02',
        label: 'Automated PII Redaction',
        tech: 'Pre-RAG Scrubber Gate',
        endpoint: 'scrub_identifiers()',
        detail: 'Strips direct patient identifiers before embedding medical text into the semantic index.'
      },
      {
        step: '03',
        label: 'Content-Addressed Storage',
        tech: 'Pinata IPFS + MongoDB',
        endpoint: 'ipfs://bafybeig...',
        detail: 'Stores raw documents via immutable IPFS CIDs while keeping lightweight query metadata indexed.'
      },
      {
        step: '04',
        label: 'Private Medical RAG',
        tech: 'FAISS + Local Ollama',
        endpoint: 'POST /rag/query',
        detail: 'Answers clinical context questions locally over sanitized embeddings without exposing raw patient files to cloud models.'
      }
    ],
    tradeOffs: [
      {
        problem: 'Centralized cloud vector stores holding raw medical PDFs create single-point privacy liabilities.',
        decision:
          'Combined content-addressed IPFS storage with pre-indexing PII scrubbing and local Ollama inference.'
      },
      {
        problem: 'Fetching full IPFS payloads on every query slows down clinical search.',
        decision:
          'Decoupled lightweight anonymized query metadata in MongoDB/FAISS from immutable document blobs on IPFS.'
      }
    ],
    moduleTree: [
      'src/                         # React + TypeScript patient consent portal',
      'server/                      # Express + MongoDB + Pinata IPFS gateway',
      'rag/                         # PII redaction gate + FAISS + Ollama query engine'
    ],
    securitySpec: {
      encryption: 'IPFS content-addressing + automated pre-RAG PII scrubbing',
      compliance: 'HIPAA-conscious zero-cloud-LLM medical handling',
      boundary: 'Identifiers scrubbed before semantic chunking',
      audit: 'Immutable IPFS CIDs paired with explicit consent access records'
    }
  },
  {
    id: 'csrnet',
    name: 'Crowd Density Estimation (v2)',
    domain: 'Deep Learning / CV',
    category: 'vision',
    featured: false,
    period: '2024 – 2025',
    proofBadge: '35–58% MAE Improvement · EfficientNet-B4 + TTA',
    hasLiveDemo: false,
    sandboxId: null,
    githubUrl: 'https://github.com/thesoham2203/Crowd-Counting-using-CSRNet',
    summary:
      'Evolved vanilla dilated-CNN crowd counting (CSRNet) into an EfficientNet-B4 architecture with dual spatial/channel attention, multi-scale pooling, and Test-Time Augmentation.',
    stack: ['Python', 'PyTorch', 'EfficientNet-B4', 'CSRNet', 'OpenCV', 'TTA'],
    flowSteps: [
      {
        step: '01',
        label: 'Multi-Scale Feature Backbone',
        tech: 'EfficientNet-B4',
        endpoint: 'backbone_extract()',
        detail: 'Replaces heavier VGG frontends with EfficientNet-B4 for richer scale invariance across dense crowds.'
      },
      {
        step: '02',
        label: 'Dual Spatial & Channel Attention',
        tech: 'Attention Blocks + Pooling',
        endpoint: '1x1 / 2x2 / 4x4 SPP',
        detail: 'Focuses regression capacity on occluded head clusters at both foreground and distant crowd depths.'
      },
      {
        step: '03',
        label: 'Blended Regression Loss',
        tech: '70% L1 + 30% L2 + Focal + Mixup',
        endpoint: 'AdamW + Cosine Annealing',
        detail: 'Stabilizes spatial density map convergence with gradient clipping and Mixup regularization.'
      },
      {
        step: '04',
        label: 'Test-Time Augmentation',
        tech: 'Horizontal Flip + Multi-Scale TTA',
        endpoint: 'predict_density_map()',
        detail: 'Averages density maps across flipped/scaled passes for 35–58% MAE reduction over baseline.'
      }
    ],
    tradeOffs: [
      {
        problem: 'Vanilla CSRNet degrades sharply when crowd head sizes vary dramatically across camera perspective.',
        decision:
          'Swapped in EfficientNet-B4 + multi-scale 1x1/2x2/4x4 spatial pooling and dual attention to preserve distant head resolution.'
      },
      {
        problem: 'Pure L2 density loss over-smooths sparse regions and blows up on dense outlier scenes.',
        decision:
          'Blended 70% L1 + 30% L2 + Focal loss with AdamW cosine decay and TTA inference averaging.'
      }
    ],
    moduleTree: [
      'main.py                      # Training loop, AdamW cosine schedule & inference',
      'enhanced_crowd_counter.pth   # Best validation checkpoint',
      'IMPROVEMENTS.md              # Ablation notes & TTA MAE comparisons'
    ],
    securitySpec: {
      encryption: 'Stateless frame density regression (zero identity storage)',
      compliance: 'Privacy-preserving aggregate crowd counts (no facial recognition)',
      boundary: 'Outputs density heatmaps rather than tracking individuals',
      audit: 'Stratified validation splits & documented ablation benchmarks'
    }
  },
  {
    id: 'sanket',
    name: 'Sanket · 7-Lang Speech-to-ISL & GestureGuru',
    domain: 'Accessibility AI',
    category: 'vision',
    featured: false,
    period: '2024 – 2025',
    proofBadge: '7 Indian Languages · Flutter + MediaPipe',
    hasLiveDemo: false,
    sandboxId: null,
    githubUrl: 'https://github.com/thesoham2203/Sanket---Speech-to-ISL-Converter',
    secondaryUrl: 'https://github.com/thesoham2203/GestureGuru-Python',
    summary:
      'Bidirectional accessibility suite: Flutter mobile app translating speech across 7 Indian languages into animated ISL signs (with interactive quiz), paired with MediaPipe sign recognition.',
    stack: ['Flutter', 'Dart', 'MediaPipe', 'TensorFlow', 'OpenCV', 'FastAPI'],
    flowSteps: [
      {
        step: '01',
        label: '7-Language Speech Capture',
        tech: 'Flutter Mobile (EN/HI/MR/TA/TE/GU/BN)',
        endpoint: 'SpeechToSignController',
        detail: 'Captures spoken input across 7 Indian languages and normalizes phrases for sign mapping.'
      },
      {
        step: '02',
        label: 'Animated ISL & Speed Control',
        tech: '0.5x–2.0x Sign Playback + Quiz',
        endpoint: 'lib/screens/quiz_mode.dart',
        detail: 'Renders ISL sign animations with adjustable playback speed, local 20-phrase history, and a 10-question practice quiz.'
      },
      {
        step: '03',
        label: 'Landmark Gesture API',
        tech: 'FastAPI + MediaPipe (GestureGuru)',
        endpoint: 'POST /gesture/classify',
        detail: 'Processes 21-point MediaPipe hand keypoints remotely via FastAPI to keep mobile footprint lightweight.'
      },
      {
        step: '04',
        label: 'Text & Speech Synthesis',
        tech: 'Custom CNN + TTS',
        endpoint: 'synthesize_speech()',
        detail: 'Converts recognized ISL signs back into text and spoken audio above confidence thresholds.'
      }
    ],
    tradeOffs: [
      {
        problem: 'Bundling heavy TensorFlow/MediaPipe CV pipelines directly into mobile binaries bloats APK size and battery drain.',
        decision:
          'Kept Flutter focused on multi-lingual speech UI and offline 20-phrase replay while offloading heavy CV to GestureGuru FastAPI.'
      },
      {
        problem: 'First-time learners struggle to follow real-time sign speed without repetition.',
        decision:
          'Added 0.5x–2.0x playback controls, cached phrase replay, and a built-in 10-question ISL quiz.'
      }
    ],
    moduleTree: [
      'lib/                         # Flutter 7-language speech-to-ISL & quiz app',
      'GestureGuru-Python/          # FastAPI + MediaPipe 21-keypoint recognizer',
      'ISL-Recognition/             # 26-alphabet real-time CNN classifier'
    ],
    securitySpec: {
      encryption: 'Local on-device 20-phrase translation history',
      compliance: 'WCAG accessibility & inclusive 7-language Indian support',
      boundary: 'Only extracted coordinate keypoints or text cross to backend classifier',
      audit: 'Confidence thresholding prior to TTS speech output'
    }
  },
  {
    id: 'caption-resume',
    name: 'Caption Generator & Resume Matcher',
    domain: 'Local GenAI & NLP',
    category: 'ai-ops',
    featured: false,
    period: '2024 – 2025',
    proofBadge: 'Mistral 7B Q4 (6–8s) + Qdrant Vector ATS',
    hasLiveDemo: false,
    sandboxId: null,
    githubUrl: 'https://github.com/thesoham2203/Caption-Generator',
    secondaryUrl: 'https://github.com/thesoham2203/Resume-Matcher',
    summary:
      'Local multi-modal certificate-to-caption pipeline (OCR → Mistral 7B Q4 in 6–8s) alongside Resume Matcher—semantic vector ATS scoring via Qdrant embeddings.',
    stack: ['Python', 'Mistral 7B Q4', 'CUDA', 'OCR', 'Qdrant', 'Streamlit'],
    flowSteps: [
      {
        step: '01',
        label: 'Certificate & PDF Parsing',
        tech: 'OCR + Document Extractor',
        endpoint: 'extract_credentials()',
        detail: 'Extracts issuers, skills, and dates deterministically from certificates and resume PDFs.'
      },
      {
        step: '02',
        label: 'Quantized Mistral 7B Q4',
        tech: 'Local CUDA Few-Shot Prompting',
        endpoint: 'cuda://mistral-7b-q4',
        detail: 'Generates tailored social captions with 15+ tone/length/platform controls in 6–8 seconds with zero cloud API fees.'
      },
      {
        step: '03',
        label: 'Semantic Vector Indexing',
        tech: 'Qdrant Embeddings',
        endpoint: 'qdrant://resume_matcher',
        detail: 'Maps resume skills and job descriptions into dense vector space so semantically equivalent tech aligns.'
      },
      {
        step: '04',
        label: 'Skill Gap Ranking',
        tech: 'Streamlit ATS UI',
        endpoint: 'score_alignment()',
        detail: 'Surfaces quantified JD match scores and missing engineering competencies clearly.'
      }
    ],
    tradeOffs: [
      {
        problem: 'Exact-keyword ATS matchers penalize valid engineering synonyms (e.g., "PostgreSQL" vs "relational SQL").',
        decision:
          'Replaced naive regex keyword counting with Qdrant vector similarity over parsed resume sections.'
      },
      {
        problem: 'Running unquantized 7B models stalls consumer GPUs, while cloud LLM APIs leak private certificates.',
        decision:
          'Used 4-bit quantized Mistral 7B (Q4) with structured OCR fields to hit 6–8s local generation.'
      }
    ],
    moduleTree: [
      'Caption-Generator/           # Certificate OCR -> NLP -> Mistral 7B Q4',
      'Resume-Matcher/              # PDF parser + Qdrant vector similarity UI'
    ],
    securitySpec: {
      encryption: 'Local CUDA execution · zero third-party document retention',
      compliance: 'User-controlled certificate & resume processing',
      boundary: 'Quantized weights run locally without uploading personal PDFs',
      audit: 'Deterministic OCR field extraction prior to LLM formatting'
    }
  }
]

export const EXPERIENCE = [
  {
    arc: 'ARC IV · COMMAND & SCALE',
    role: 'Technology & Operations Lead',
    company: 'AARESS Enterprises',
    mode: 'Hybrid · Nashik',
    period: 'Jun 2026 – Present',
    current: true,
    highlights: [
      'Built a complete billing and inventory management system from scratch, replacing manual paper logs with structured queryable operations.',
      'Architected an Agentic AI lead-generation pipeline over CRM and clientele data to automate personalized outreach and follow-up.',
      'Executed a data-driven local SEO and Google Business Profile analytics program tracking map-discovery and search-intent conversions.'
    ],
    stack: ['Billing & Inventory System', 'Agentic AI Pipeline', 'CRM Automation', 'Local SEO Analytics']
  },
  {
    arc: 'ARC III · FINTECH & AI APIS',
    role: 'Software Engineering Intern',
    company: 'Insnapsys Technologies Pvt. Ltd.',
    mode: 'Onsite · Nashik',
    period: 'Jan 2026 – May 2026',
    current: false,
    highlights: [
      'Translated client requirements into scalable backend services and AI-powered APIs using FastAPI and Django.',
      'Developed and maintained full-stack features for FinDesk, a financial management platform built with Laravel (PHP), Blade, and PostgreSQL.'
    ],
    stack: ['FastAPI', 'Django', 'Laravel (PHP)', 'PostgreSQL', 'FinDesk']
  },
  {
    arc: 'ARC II · CLOUD EDTECH',
    role: 'Backend & UI/UX Intern',
    company: 'Prime Academy',
    mode: 'Hybrid · Nashik',
    period: 'Mar 2025 – Aug 2025',
    current: false,
    highlights: [
      'Designed and deployed cloud-hosted backend services serving concurrent students across authentication, session handling, and storage.',
      'Crafted responsive UI/UX flows aligned with student engagement and assessment workflows.'
    ],
    stack: ['Backend Services', 'Authentication', 'Session Management', 'UI/UX Design']
  },
  {
    arc: 'ARC I · FOUNDATIONS',
    role: 'Backend Intern',
    company: 'Calibers Infotech',
    mode: 'Onsite · Nashik',
    period: 'Jul 2022 – Sep 2022',
    current: false,
    highlights: [
      'Built backend PHP modules, database integrations, and foundational technical SEO improvements during diploma engineering.'
    ],
    stack: ['PHP', 'SQL Integration', 'SEO']
  }
]

export const EDUCATION = [
  {
    degree: 'B.Tech in Artificial Intelligence & Data Science (Hons. Cyber Security)',
    institution: 'K.K. Wagh Institute of Engineering Education and Research',
    location: 'Nashik, Maharashtra',
    period: '2023 – 2026',
    score: 'CGPA: 8.17'
  },
  {
    degree: 'Diploma in Computer Engineering',
    institution: 'Guru Gobind Singh Polytechnic',
    location: 'Nashik, Maharashtra',
    period: '2020 – 2023',
    score: '87.14%'
  }
]

export const ACHIEVEMENTS = [
  {
    rank: 'Top 1% National',
    title: 'SURAKSHA Cyber Hackathon — Canara Bank',
    detail: '7,000+ competing teams · Cybersecurity & Fintech track',
    year: '2025',
    systemId: 'policyvault'
  },
  {
    rank: 'Finalist',
    title: 'Smart India Hackathon — Govt. of India (NTRO)',
    detail: 'PS-1678 · Automated multi-format PII redaction (RE-DACT)',
    year: '2024',
    systemId: 'redact'
  },
  {
    rank: 'Copyright Registered',
    title: 'PolicyVault Nexus Software Filing',
    detail: 'Diary No: SW-49957/2025-CO',
    year: '2025',
    systemId: 'policyvault'
  },
  {
    rank: 'Runner-Up',
    title: 'TechFiesta — PICT Pune',
    detail: 'National-level engineering hackathon',
    year: '2025',
    systemId: null
  },
  {
    rank: 'National Top 10',
    title: 'HackOverflow 3.0',
    detail: '700+ participating engineering students',
    year: '2025',
    systemId: null
  },
  {
    rank: '2nd Prize',
    title: 'PBL Competition — KKWIEER',
    detail: '200+ students · ANPR Edge Toll System',
    year: '2024',
    systemId: 'anpr'
  }
]

export const LEADERSHIP = [
  {
    role: 'Head of Finance & Participant Affairs',
    org: 'Innov-ERA 2025 · KKWIEER',
    period: '2025',
    detail: 'Led budgeting, participant operations, and event execution at scale.'
  },
  {
    role: 'Treasurer',
    org: 'Computer Society of India (CSI) · KKWIEER',
    period: '2024 – 2025',
    detail: 'Managed ₹5L+ budgets across 12+ technical events, AI/ML workshops, and industry sponsorships.'
  },
  {
    role: 'Marketing & Outreach Lead',
    org: 'FOSS Club · KKWIEER',
    period: '2024 – 2025',
    detail: 'Promoted Free & Open Source Software and privacy-first developer tooling.'
  },
  {
    role: 'Model UN Delegate',
    org: 'Lok Sabha, UNSC & HESPECPOL at IIT Bombay',
    period: '2018 – 2024',
    detail: 'Policy debate, diplomatic negotiation, and structured technical advocacy.'
  }
]

export const SKILLS = [
  {
    category: 'Languages',
    items: ['Python', 'JavaScript', 'TypeScript', 'PHP', 'Dart', 'SQL']
  },
  {
    category: 'AI, RAG & Computer Vision',
    items: ['PyTorch', 'Ollama', 'Mistral 7B', 'Groq', 'FAISS', 'Qdrant', 'spaCy NER', 'OpenCV', 'MediaPipe', 'YOLOv5']
  },
  {
    category: 'Backend & Full-Stack',
    items: ['FastAPI', 'Django', 'Laravel 12', 'Livewire Volt', 'React', 'Node.js / Express', 'ElectronJS', 'Tauri', 'Flutter']
  },
  {
    category: 'Security, Compliance & Infra',
    items: ['AES-256 / Fernet', 'FF3-1 FPE', 'Argon2', 'RS256 JWT', 'DPDP & RBI-AA', 'Zero-Persistence', 'PostgreSQL', 'Supabase', 'Docker', 'Raspberry Pi']
  }
]

export const GITHUB_FALLBACK = {
  followers: 5,
  publicRepos: 31,
  stars: 2,
  languages: [
    { name: 'Python', count: 14, pct: 54, color: '#6366f1' },
    { name: 'JavaScript / TS', count: 7, pct: 27, color: '#10b981' },
    { name: 'PHP', count: 2, pct: 8, color: '#f59e0b' },
    { name: 'Other', count: 3, pct: 11, color: '#ec4899' }
  ]
}
