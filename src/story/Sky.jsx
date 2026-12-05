import React from 'react'

const STARS = [
  [8, 12, 1.5], [16, 22, 1], [24, 9, 1.5], [34, 18, 1],
  [44, 7, 1.5], [53, 16, 1], [62, 11, 1.5], [71, 21, 1],
  [81, 8, 1.5], [90, 17, 1.2], [95, 11, 1], [39, 27, 1.2],
  [76, 28, 1.2], [19, 32, 1]
]

export default function Sky() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none prologue-sky"
    >
      {/* Stars layer (0x parallax, fades with time of day) */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{ opacity: 'var(--star-opacity)' }}
      >
        {STARS.map(([left, top, size], idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-[#E8F1EF]"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: `${size * 2}px`,
              height: `${size * 2}px`,
              opacity: idx % 3 === 0 ? 0.75 : 0.42
            }}
          />
        ))}
      </div>

      {/* Storm rain-streak layer (transform-only, opacity driven by --rain-opacity) */}
      <div
        className="absolute -inset-12 rain-layer"
        style={{ opacity: 'var(--rain-opacity)' }}
      />
    </div>
  )
}
