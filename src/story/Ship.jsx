import React, { useEffect, useRef } from 'react'
import shipRaw from '../art/ship.svg?raw'

export default function Ship({ reducedMotion = false }) {
  const hostRef = useRef(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    const doc = new DOMParser().parseFromString(shipRaw, 'image/svg+xml')
    const svg = doc.documentElement
    svg.setAttribute('class', 'w-full h-full block')
    host.replaceChildren(svg)
  }, [])

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute bottom-[51svh] sm:bottom-[22svh] left-[10vw] sm:left-[16vw] w-[124px] sm:w-[168px] h-[98px] sm:h-[132px] z-20 ${
        reducedMotion ? '' : 'anim-ship'
      }`}
    >
      {/* Lantern point-light halo */}
      <div
        className="anim-lantern absolute right-[-14px] top-[52%] -translate-y-1/2 w-24 h-24 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 194, 75, 0.42) 0%, rgba(255, 194, 75, 0.12) 42%, transparent 72%)'
        }}
      />
      <div ref={hostRef} className="relative w-full h-full" />
    </div>
  )
}
