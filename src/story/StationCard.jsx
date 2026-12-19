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
  headingAs = 'h2',
  children,
  className = ''
}) {
  const isPassed = status === 'passed'
  const HeadingTag = headingAs === 'h1' ? 'h1' : 'h2'

  return (
    <article
      data-station-card="true"
      aria-label={`${title}, ${period}`}
      className={`pointer-events-auto rounded-xl bg-[#0C1A2B]/95 border border-[#E8F1EF]/20 text-[#E8F1EF] p-4 sm:p-5 shadow-2xl transition-opacity duration-300 max-h-[60svh] overflow-y-auto overscroll-contain sm:max-h-[76svh] opacity-100 ${
        isPassed ? 'is-forgotten' : ''
      } ${className}`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 mb-3 border-b border-[#E8F1EF]/15">
        <HeadingTag className="text-xl sm:text-2xl font-display text-[#E8F1EF]">
          <RedactedText>{title}</RedactedText>
        </HeadingTag>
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
