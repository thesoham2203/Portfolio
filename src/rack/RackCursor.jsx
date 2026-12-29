import React, { useEffect, useRef, useState } from 'react'

// Restrained hairline ring cursor for desktop fine pointers.
// Displays "OPEN" over the active folio cover; hidden on touch & reduced motion.
export default function RackCursor({ enabled = true, mode = 'idle' }) {
  const elRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return undefined
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return undefined

    let x = -100
    let y = -100
    let tx = -100
    let ty = -100
    let raf = 0

    const loop = () => {
      x += (tx - x) * 0.22
      y += (ty - y) * 0.22
      if (elRef.current) {
        elRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      }
      raf = requestAnimationFrame(loop)
    }

    const onMove = (e) => {
      tx = e.clientX
      ty = e.clientY
      setVisible(true)
    }
    const onLeave = () => setVisible(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [enabled])

  if (!enabled) return null

  const isOpen = mode === 'open'
  const isSmall = mode === 'spine' || mode === 'ui'

  return (
    <div
      ref={elRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden items-center justify-center rounded-full transition-[width,height,background-color,border-color,opacity] duration-150 ease-out lg:flex"
      style={{
        opacity: visible ? 1 : 0,
        width: isOpen ? 68 : isSmall ? 18 : 34,
        height: isOpen ? 68 : isSmall ? 18 : 34,
        backgroundColor: isOpen ? 'var(--accent)' : 'transparent',
        border: isOpen ? '1px solid var(--accent)' : '1px solid var(--ink-primary)'
      }}
    >
      {isOpen && (
        <span className="font-mono text-[10px] font-medium tracking-[0.06em] text-accent-ink">
          OPEN
        </span>
      )}
    </div>
  )
}
