import React from 'react'
import { getAccent } from '../utils/accentStyles'

export default function BentoDiagram({ system }) {
  const accent = getAccent(system.category)
  const steps = system.flowSteps.slice(0, 3)

  return (
    <div className="rounded-lg border hairline surface-subtle p-2.5 blueprint-dots">
      <div className="grid grid-cols-3 gap-1.5 items-stretch">
        {steps.map((step) => (
          <div
            key={step.step}
            className="min-w-0 rounded-md border hairline surface-card-solid rune-bevel px-2 py-1.5"
          >
            <div className="flex items-center justify-between text-[9px] font-mono font-semibold">
              <span style={{ color: accent.hex }}>{step.step}</span>
              <span className="ink-gold">→</span>
            </div>
            <div className="text-[10px] font-medium ink-primary leading-tight mt-0.5 line-clamp-2">
              {step.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
