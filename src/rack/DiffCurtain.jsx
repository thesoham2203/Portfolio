import React, { useState } from 'react'

// Interactive Naive vs. Enforced diff viewer:
// clean side-by-side comparison by default (zero clipped text) with focus tabs
// and a tactile emphasis scrubber so evaluators can compare at a glance.
export default function DiffCurtain({ diffs = [] }) {
  const [mode, setMode] = useState('compare') // 'compare' | 'naive' | 'enforced'
  const [activeTopic, setActiveTopic] = useState(0)

  if (!diffs || diffs.length === 0) return null

  const item = diffs[Math.min(activeTopic, diffs.length - 1)]

  return (
    <div className="space-y-3 border-t border-rule pt-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-ink">Naive approach vs. what I enforced</h3>
        <div
          className="inline-flex rounded-[3px] border border-rule bg-subtle p-0.5"
          role="group"
          aria-label="Diff view mode"
        >
          {[
            { id: 'compare', label: 'Compare' },
            { id: 'naive', label: 'Naive' },
            { id: 'enforced', label: 'Enforced' }
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              aria-pressed={mode === m.id}
              className={`rounded-[2px] px-2.5 py-1 text-[11px] font-medium transition-colors ${
                mode === m.id
                  ? 'bg-sheet text-ink shadow-sm'
                  : 'text-muted hover:text-ink'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Topic selector when a project has multiple engineering diffs */}
      {diffs.length > 1 && (
        <div className="flex flex-wrap gap-1.5">
          {diffs.map((d, i) => (
            <button
              key={d.topic}
              type="button"
              onClick={() => setActiveTopic(i)}
              aria-pressed={activeTopic === i}
              className={`rounded-[3px] border px-2.5 py-1 text-xs font-medium transition-colors ${
                activeTopic === i
                  ? 'border-accent bg-accent-wash text-accent'
                  : 'border-rule bg-sheet text-muted hover:border-[var(--rule-strong)] hover:text-ink'
              }`}
            >
              {d.topic}
            </button>
          ))}
        </div>
      )}

      {/* Diff panels — always readable, never clipped mid-word */}
      {mode === 'compare' ? (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div className="rounded-[3px] border border-diffbad/30 bg-diffbad-wash p-3.5">
            <p className="font-mono text-[10.5px] font-medium text-diffbad">− Naive approach</p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-ink">{item.naive}</p>
          </div>
          <div className="rounded-[3px] border border-diffgood/35 bg-diffgood-wash p-3.5">
            <p className="font-mono text-[10.5px] font-medium text-diffgood">+ What I enforced</p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-ink">{item.enforced}</p>
          </div>
        </div>
      ) : mode === 'naive' ? (
        <div className="rounded-[3px] border border-diffbad/35 bg-diffbad-wash p-4 animate-pane-fade">
          <p className="font-mono text-[10.5px] font-medium text-diffbad">− Naive approach</p>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink">{item.naive}</p>
        </div>
      ) : (
        <div className="rounded-[3px] border border-diffgood/35 bg-diffgood-wash p-4 animate-pane-fade">
          <p className="font-mono text-[10.5px] font-medium text-diffgood">+ What I enforced</p>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink">{item.enforced}</p>
        </div>
      )}

      {/* Measured outcome note */}
      <p className="border-l-2 border-accent pl-3 text-xs leading-relaxed text-muted">
        <span className="font-medium text-ink">Outcome:</span> {item.outcome}
      </p>
    </div>
  )
}
