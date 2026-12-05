import React from 'react'

export default function Subtitles({ line }) {
  if (!line) return null

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed left-1/2 -translate-x-1/2 z-40 w-[calc(100vw-2rem)] max-w-2xl text-center"
      style={{ bottom: 'max(0.85rem, env(safe-area-inset-bottom))' }}
    >
      <p className="inline-block rounded-md bg-[#0C1A2B]/95 border border-[#E8F1EF]/15 px-4 py-2 text-sm sm:text-base font-display text-[#E8F1EF] shadow-lg">
        {line}
      </p>
    </div>
  )
}
