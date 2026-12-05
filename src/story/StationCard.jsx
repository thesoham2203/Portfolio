import React from 'react'

export function RedactedText({ children, className = '' }) {
  return (
    <span className={`redact-target inline-block ${className}`}>
      <span>{children}</span>
      <span aria-hidden="true" className="redact-bar" />
    </span>
  )
}

export default function StationCard({
  status,
  title,
  period,
  children,
  className = ''
}) {
  const isPassed = status === 'passed'

  return (
    <article
      aria-label={`${title}, ${period}`}
      className={`pointer-events-auto rounded-xl bg-[#0C1A2B]/95 border border-[#E8F1EF]/20 text-[#E8F1EF] p-4 sm:p-5 shadow-2xl transition-opacity duration-300 max-h-[38svh] overflow-y-auto sm:max-h-[74svh] ${
        isPassed ? 'is-forgotten opacity-75' : 'opacity-100'
      } ${className}`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 mb-3 border-b border-[#E8F1EF]/15">
        <h2 className="text-xl sm:text-2xl font-display text-[#E8F1EF]">
          <RedactedText>{title}</RedactedText>
        </h2>
        <span className="text-xs sm:text-sm font-medium text-[#FFC24B]">
          <RedactedText>{period}</RedactedText>
        </span>
      </div>
      <div className="space-y-3 text-sm sm:text-base text-[#E8F1EF]/95">
        {children}
      </div>
    </article>
  )
}
