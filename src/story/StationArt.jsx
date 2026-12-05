import React, { useEffect, useRef, useState } from 'react'
import grainTileUrl from '../art/grain-tile.svg'

const ART_LOADERS = {
  dock: () => import('../art/prologue-dock.svg?raw'),
  'hall-workshop': () => import('../art/ch1-hall-workshop.svg?raw'),
  archipelago: () => import('../art/ch2-archipelago.svg?raw'),
  fortress: () => import('../art/ch3-fortress.svg?raw'),
  'harbour-town': () => import('../art/ch4-harbour-town.svg?raw'),
  'night-harbour': () => import('../art/ch5-night-harbour.svg?raw')
}

export default function StationArt({
  silhouette,
  mounted,
  status,
  passedGates = 0
}) {
  const hostRef = useRef(null)
  const [svgRaw, setSvgRaw] = useState('')

  useEffect(() => {
    if (!mounted) return
    let active = true
    const loader = ART_LOADERS[silhouette]
    if (!loader) return
    loader().then((mod) => {
      if (active) setSvgRaw(mod.default || '')
    })
    return () => {
      active = false
    }
  }, [mounted, silhouette])

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    if (!mounted || !svgRaw) {
      host.replaceChildren()
      return
    }
    const doc = new DOMParser().parseFromString(svgRaw, 'image/svg+xml')
    const svg = doc.documentElement
    svg.setAttribute('class', 'w-full h-full block')
    host.replaceChildren(svg)
  }, [mounted, svgRaw])

  // Close Chapter 3 fortress gates sequentially as the ship sails past them
  useEffect(() => {
    const host = hostRef.current
    if (!host || silhouette !== 'fortress') return
    const gates = host.querySelectorAll('[data-gate]')
    gates.forEach((gateEl) => {
      const idx = Number(gateEl.getAttribute('data-gate'))
      if (status === 'passed' || idx <= passedGates) {
        gateEl.classList.add('is-closed')
      } else {
        gateEl.classList.remove('is-closed')
      }
    })
  }, [silhouette, passedGates, status, svgRaw])

  if (!mounted) return null

  const isPassed = status === 'passed'

  return (
    <div
      aria-hidden="true"
      className="relative w-full h-[58svh] min-h-[300px] max-h-[600px] transition-opacity duration-500"
      style={{ opacity: isPassed ? 0.1 : 1 }}
    >
      <div ref={hostRef} className="w-full h-full" />
      {/* Pre-rendered mist & grain veil when station is passed */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500"
        style={{
          opacity: isPassed ? 0.65 : 0,
          backgroundImage: `linear-gradient(180deg, transparent 0%, rgba(12, 26, 43, 0.72) 100%), url("${grainTileUrl}")`
        }}
      />
    </div>
  )
}
