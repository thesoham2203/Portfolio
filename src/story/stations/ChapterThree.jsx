import React, { useEffect, useState } from 'react'
import StationCard, { RedactedText } from '../StationCard'

export default function ChapterThree({
  chapter,
  policyVault,
  status,
  passedGates = 0,
  onOpenProject
}) {
  const [selectedGate, setSelectedGate] = useState(0)
  const [manualOverride, setManualOverride] = useState(false)

  // Follow scroll-driven gate progression until the user manually inspects a gate
  useEffect(() => {
    if (status !== 'present') {
      setManualOverride(false)
      return
    }
    if (!manualOverride) {
      const clamped = Math.min(3, Math.max(0, passedGates))
      setSelectedGate(clamped)
    }
  }, [passedGates, status, manualOverride])

  const gates = policyVault.flowSteps
  const activeGate = gates[selectedGate] || gates[0]

  return (
    <StationCard
      status={status}
      title={chapter.title}
      period={chapter.period}
      className="max-w-2xl"
    >
      <ul className="space-y-1 text-xs sm:text-sm text-[#E8F1EF]/90">
        {chapter.facts.map((fact) => (
          <li key={fact}>
            <RedactedText>{fact}</RedactedText>
          </li>
        ))}
      </ul>

      {/* Four-gate sequential pipeline (real sequence -> numbered markers) */}
      <div className="space-y-2.5 pt-1">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {gates.map((gate, idx) => {
            const isClosed = status === 'passed' || idx < passedGates
            const isActive = idx === selectedGate
            return (
              <button
                key={gate.step}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setManualOverride(true)
                  setSelectedGate(idx)
                }}
                className={`min-h-[44px] px-2.5 py-2 rounded-md border text-left transition-colors ${
                  isActive
                    ? 'border-[#FFC24B] bg-[#162C46] text-[#E8F1EF]'
                    : isClosed
                      ? 'border-[#E8F1EF]/15 bg-[#081320] text-[#B6CBC6]'
                      : 'border-[#E8F1EF]/25 bg-[#12243A] text-[#E8F1EF]'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-semibold text-[#FFC24B]">
                  <span>Gate {gate.step}</span>
                  <span>{isClosed ? 'Shut' : 'Open'}</span>
                </div>
                <div className="text-xs font-medium truncate mt-0.5">{gate.label}</div>
              </button>
            )
          })}
        </div>

        <div className="rounded-lg border border-[#E8F1EF]/15 bg-[#12243A] p-3 space-y-1 text-xs sm:text-sm">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-semibold text-[#E8F1EF]">
              {activeGate.step} · {activeGate.label}
            </span>
            <span className="text-xs text-[#FFC24B]">{activeGate.tech}</span>
          </div>
          <p className="line-clamp-2 text-[#E8F1EF]/90">
            <RedactedText>{activeGate.detail}</RedactedText>
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2.5 pt-1">
        <button
          type="button"
          onClick={() => onOpenProject(policyVault, 'mission')}
          className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-md bg-[#FFC24B] text-[#0C1A2B] text-sm font-semibold hover:bg-[#ffd073]"
        >
          Play PolicyVault mission
        </button>
        <a
          href={policyVault.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-md border border-[#E8F1EF]/25 text-sm text-[#E8F1EF] hover:border-[#FFC24B]"
        >
          GitHub repo
        </a>
      </div>
    </StationCard>
  )
}
