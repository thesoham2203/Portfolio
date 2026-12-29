import React from 'react'

// Minimal 1px architectural/data specimen plates — pure inline SVG, zero external assets.
export default function FolioPlateSvg({ id, isPrivate = false }) {
  const common = {
    viewBox: '0 0 220 96',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className: 'w-full h-full',
    'aria-hidden': 'true'
  }

  if (isPrivate) {
    return (
      <svg {...common}>
        <rect x="14" y="16" width="192" height="64" rx="2" stroke="currentColor" strokeOpacity="0.22" strokeDasharray="4 4" />
        <line x1="14" y1="80" x2="206" y2="16" stroke="var(--seal)" strokeOpacity="0.45" strokeWidth="1" />
        <line x1="14" y1="16" x2="206" y2="80" stroke="var(--seal)" strokeOpacity="0.28" strokeWidth="1" />
        <rect x="64" y="34" width="92" height="28" rx="2" fill="var(--bg-sheet)" stroke="var(--seal)" strokeWidth="1.2" />
        <path d="M98 48h24M104 42v6a6 6 0 0012 0v-6" stroke="var(--seal)" strokeWidth="1.2" strokeLinecap="round" />
        <rect x="101" y="47" width="18" height="10" rx="1.5" fill="var(--seal)" fillOpacity="0.16" stroke="var(--seal)" strokeWidth="1.1" />
      </svg>
    )
  }

  switch (id) {
    case 'policyvault':
      return (
        <svg {...common}>
          <line x1="26" y1="48" x2="194" y2="48" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
          {[28, 76, 124, 172].map((x, i) => (
            <g key={x}>
              <rect
                x={x - 16}
                y="30"
                width="32"
                height="36"
                rx="2"
                fill={i === 1 ? 'var(--accent-wash)' : 'var(--bg-ground)'}
                stroke={i === 1 ? 'var(--accent)' : 'currentColor'}
                strokeOpacity={i === 1 ? 1 : 0.45}
                strokeWidth="1.1"
              />
              <circle cx={x} cy="48" r={i === 3 ? 5 : 3} fill={i === 1 || i === 3 ? 'var(--accent)' : 'currentColor'} fillOpacity={i === 1 || i === 3 ? 0.9 : 0.45} />
              <line x1={x - 9} y1="74" x2={x + 9} y2="74" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
            </g>
          ))}
          <polyline points="12,18 28,18 28,24" stroke="var(--accent)" strokeWidth="1" />
          <polyline points="208,18 192,18 192,24" stroke="var(--accent)" strokeWidth="1" />
          <circle cx="52" cy="48" r="2.2" fill="var(--accent)" />
          <circle cx="148" cy="48" r="2.2" fill="var(--accent)" />
        </svg>
      )

    case 'marketlens-vol':
      return (
        <svg {...common}>
          {[24, 48, 72].map((y) => (
            <line key={y} x1="16" y1={y} x2="204" y2={y} stroke="currentColor" strokeOpacity="0.12" strokeWidth="1" strokeDasharray="2 4" />
          ))}
          <path
            d="M16 68 L36 62 L54 66 L70 50 L82 22 L96 42 L114 54 L132 48 L150 58 L168 44 L186 50 L204 42"
            stroke="currentColor"
            strokeOpacity="0.38"
            strokeWidth="1.2"
          />
          <path
            d="M16 70 L36 64 L54 65 L70 52 L82 26 L96 44 L114 55 L132 50 L150 57 L168 46 L186 52 L204 44"
            stroke="var(--seal)"
            strokeWidth="1.6"
          />
          <circle cx="82" cy="26" r="3.5" fill="var(--bg-sheet)" stroke="var(--seal)" strokeWidth="1.4" />
          <line x1="82" y1="30" x2="82" y2="82" stroke="var(--seal)" strokeOpacity="0.35" strokeDasharray="2 2" />
          <rect x="16" y="80" width="188" height="2" fill="currentColor" fillOpacity="0.1" />
        </svg>
      )

    case 'cue':
      return (
        <svg {...common}>
          {[20, 30, 40, 50, 60, 70, 80, 90, 100].map((x, i) => {
            const h = [12, 26, 18, 38, 44, 24, 34, 16, 22][i]
            return (
              <line
                key={x}
                x1={x}
                y1={48 - h / 2}
                x2={x}
                y2={48 + h / 2}
                stroke="currentColor"
                strokeOpacity={0.28 + (i % 3) * 0.16}
                strokeWidth="2"
                strokeLinecap="round"
              />
            )
          })}
          <path d="M110 48 L128 48" stroke="var(--accent)" strokeWidth="1.2" />
          <rect x="132" y="24" width="68" height="48" rx="2" fill="var(--accent-wash)" stroke="var(--accent)" strokeWidth="1.2" />
          {[36, 48, 60].map((y) => (
            <line key={y} x1="142" y1={y} x2="188" y2={y} stroke="var(--accent)" strokeOpacity="0.7" strokeWidth="1.4" />
          ))}
        </svg>
      )

    case 'redact':
      return (
        <svg {...common}>
          <rect x="20" y="18" width="180" height="60" rx="2" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
          <line x1="34" y1="32" x2="88" y2="32" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2.5" />
          <rect x="96" y="27" width="52" height="10" fill="currentColor" fillOpacity="0.88" />
          <line x1="156" y1="32" x2="184" y2="32" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2.5" />

          <rect x="34" y="43" width="46" height="10" fill="var(--accent)" />
          <line x1="88" y1="48" x2="128" y2="48" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2.5" />
          <rect x="136" y="43" width="48" height="10" fill="currentColor" fillOpacity="0.88" />

          <line x1="34" y1="64" x2="72" y2="64" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2.5" />
          <rect x="80" y="59" width="68" height="10" fill="currentColor" fillOpacity="0.88" />
          <line x1="156" y1="64" x2="184" y2="64" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2.5" />
        </svg>
      )

    case 'pinelabs-analyzer':
      return (
        <svg {...common}>
          <line x1="20" y1="34" x2="200" y2="34" stroke="var(--diff-bad)" strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.8" />
          {[28, 52, 76, 100, 124, 148, 172].map((x, i) => {
            const h = [14, 22, 18, 48, 54, 28, 42][i]
            const hit = h >= 44
            return (
              <rect
                key={x}
                x={x}
                y={80 - h}
                width="16"
                height={h}
                fill={hit ? 'var(--accent)' : 'currentColor'}
                fillOpacity={hit ? 0.88 : 0.22}
              />
            )
          })}
          <line x1="18" y1="80" x2="202" y2="80" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
        </svg>
      )

    case 'meritmind':
      return (
        <svg {...common}>
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x={34 + i * 10}
              y={22 + i * 8}
              width="66"
              height="40"
              rx="2"
              fill="var(--bg-sheet)"
              stroke="currentColor"
              strokeOpacity={0.3 + i * 0.2}
              strokeWidth="1.1"
            />
          ))}
          <path d="M126 52 L148 52" stroke="var(--accent)" strokeWidth="1.2" />
          <circle cx="170" cy="48" r="19" stroke="var(--accent)" strokeWidth="1.2" fill="var(--accent-wash)" />
          <line x1="162" y1="44" x2="178" y2="44" stroke="var(--accent)" strokeWidth="1.2" />
          <line x1="162" y1="52" x2="174" y2="52" stroke="var(--accent)" strokeWidth="1.2" />
        </svg>
      )

    case 'agent-desk':
      return (
        <svg {...common}>
          {[22, 46, 70].map((y, i) => (
            <g key={y}>
              <rect x="20" y={y - 7} width="54" height="14" rx="1.5" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" />
              <line x1="74" y1={y} x2="112" y2="48" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
              <circle cx="28" cy={y} r="2" fill={i === 0 ? 'var(--accent)' : 'currentColor'} fillOpacity={i === 0 ? 1 : 0.4} />
            </g>
          ))}
          <rect x="112" y="28" width="38" height="40" rx="2" fill="var(--accent-wash)" stroke="var(--accent)" strokeWidth="1.2" />
          <line x1="150" y1="48" x2="172" y2="48" stroke="var(--accent)" strokeWidth="1.2" />
          <rect x="172" y="34" width="28" height="28" rx="2" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.1" />
        </svg>
      )

    case 'personal-mailtrack':
      return (
        <svg {...common}>
          <rect x="20" y="30" width="56" height="36" rx="2" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.1" />
          <polyline points="20,30 48,50 76,30" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1" />
          <line x1="76" y1="48" x2="124" y2="48" stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="4 3" />
          <line x1="124" y1="22" x2="124" y2="74" stroke="var(--seal)" strokeWidth="1.4" />
          <circle cx="124" cy="48" r="5" fill="var(--bg-sheet)" stroke="var(--seal)" strokeWidth="1.3" />
          <rect x="148" y="34" width="52" height="28" rx="2" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
          <line x1="124" y1="48" x2="148" y2="48" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
        </svg>
      )

    case 'csrnet':
      return (
        <svg {...common}>
          {Array.from({ length: 7 }).map((_, r) =>
            Array.from({ length: 13 }).map((__, c) => {
              const dist = Math.hypot(c - 6, (r - 3) * 1.4)
              const op = Math.max(0.1, 0.9 - dist * 0.16)
              const rad = Math.max(1.2, 4.2 - dist * 0.55)
              return (
                <circle
                  key={`${r}-${c}`}
                  cx={26 + c * 14}
                  cy={16 + r * 10.5}
                  r={rad}
                  fill={dist < 2.2 ? 'var(--accent)' : 'currentColor'}
                  fillOpacity={op}
                />
              )
            })
          )}
        </svg>
      )

    case 'dse-meritlist':
      return (
        <svg {...common}>
          {[24, 42, 60, 76].map((y, i) => (
            <g key={y}>
              <line x1="22" y1={y} x2={182 - i * 16} y2={y} stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.4" />
              <circle cx={68 + i * 24} cy={y} r="3.5" fill={i === 2 ? 'var(--seal)' : 'var(--bg-sheet)'} stroke={i === 2 ? 'var(--seal)' : 'currentColor'} strokeWidth="1.2" />
            </g>
          ))}
        </svg>
      )

    case 'sanket':
      return (
        <svg {...common}>
          <path d="M22 48 C34 26, 46 70, 58 48 C70 26, 82 70, 94 48" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="100" y1="48" x2="124" y2="48" stroke="var(--accent)" strokeWidth="1.3" />
          <circle cx="164" cy="48" r="24" stroke="var(--accent)" strokeWidth="1.1" fill="var(--accent-wash)" fillOpacity="0.55" />
          <path d="M154 58 L154 41 M161 58 L161 36 M168 58 L168 38 M175 58 L175 44" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )

    case 'anpr':
      return (
        <svg {...common}>
          <rect x="28" y="24" width="164" height="48" rx="3" stroke="currentColor" strokeOpacity="0.38" strokeWidth="1.2" />
          <path d="M20 34 V18 H36 M200 34 V18 H184 M20 62 V78 H36 M200 62 V78 H184" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" />
          {[50, 74, 98, 126, 150, 170].map((x, i) => (
            <rect key={x} x={x - 6} y="40" width="12" height="16" rx="1.5" fill="currentColor" fillOpacity={i === 3 ? 0.14 : 0.72} />
          ))}
          <line x1="28" y1="48" x2="192" y2="48" stroke="var(--seal)" strokeWidth="1" strokeDasharray="3 3" />
        </svg>
      )

    case 'biomesh':
      return (
        <svg {...common}>
          <rect x="26" y="26" width="68" height="44" rx="2" stroke="currentColor" strokeOpacity="0.38" strokeWidth="1.1" />
          <rect x="126" y="26" width="68" height="44" rx="2" stroke="var(--seal)" strokeWidth="1.1" strokeDasharray="4 3" />
          <path d="M94 42 H126 M94 54 H126" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.1" />
          <circle cx="60" cy="48" r="8" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.2" />
          <circle cx="160" cy="48" r="8" stroke="var(--seal)" strokeWidth="1.2" />
        </svg>
      )

    case 'caption-generator':
      return (
        <svg {...common}>
          <rect x="22" y="20" width="66" height="56" rx="2" stroke="currentColor" strokeOpacity="0.38" strokeWidth="1.1" />
          <path d="M30 62 L46 42 L58 54 L68 44 L80 62" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" strokeLinejoin="round" />
          <circle cx="40" cy="34" r="4" fill="var(--accent)" fillOpacity="0.7" />
          <line x1="96" y1="48" x2="120" y2="48" stroke="var(--accent)" strokeWidth="1.3" />
          {[32, 46, 60].map((y, i) => (
            <line key={y} x1="128" y1={y} x2={i === 2 ? 174 : 196} y2={y} stroke="currentColor" strokeOpacity={i === 0 ? 0.85 : 0.45} strokeWidth="2.2" />
          ))}
        </svg>
      )

    default:
      return (
        <svg {...common}>
          <rect x="20" y="18" width="180" height="60" rx="2" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
          <circle cx="72" cy="48" r="18" stroke="var(--accent)" strokeWidth="1.2" fill="var(--accent-wash)" fillOpacity="0.65" />
          <line x1="90" y1="48" x2="132" y2="48" stroke="currentColor" strokeOpacity="0.38" strokeWidth="1.2" />
          <rect x="132" y="34" width="48" height="28" rx="2" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.1" />
          <line x1="142" y1="44" x2="170" y2="44" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
          <line x1="142" y1="52" x2="162" y2="52" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
        </svg>
      )
  }
}
