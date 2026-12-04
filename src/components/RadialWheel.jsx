import React, { useEffect, useMemo, useState } from 'react'
import { SYSTEMS } from '../data/portfolioData'
import { getAccent } from '../utils/accentStyles'
import { SYSTEM_GAME_META, formatBounty } from '../utils/gameState'
import { Icon } from './Icons'

export default function RadialWheel({ open, activeSystemId, onClose, onEquipSystem }) {
  const wheelItems = useMemo(() => SYSTEMS.slice(0, 8), [])
  const initialIdx = Math.max(
    0,
    wheelItems.findIndex((s) => s.id === activeSystemId)
  )
  const [hoveredIdx, setHoveredIdx] = useState(initialIdx)

  useEffect(() => {
    if (!open) return
    const idx = wheelItems.findIndex((s) => s.id === activeSystemId)
    setHoveredIdx(idx >= 0 ? idx : 0)
  }, [open, activeSystemId, wheelItems])

  useEffect(() => {
    if (!open) return undefined
    const handleKey = (e) => {
      if (e.key === 'Escape' || e.key.toLowerCase() === 'q') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault()
        setHoveredIdx((i) => (i + 1) % wheelItems.length)
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault()
        setHoveredIdx((i) => (i - 1 + wheelItems.length) % wheelItems.length)
      } else if (e.key === 'Enter') {
        e.preventDefault()
        const picked = wheelItems[hoveredIdx]
        if (picked) {
          onEquipSystem(picked)
          onClose()
        }
      } else if (/^[1-8]$/.test(e.key)) {
        const picked = wheelItems[Number(e.key) - 1]
        if (picked) {
          onEquipSystem(picked)
          onClose()
        }
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, hoveredIdx, wheelItems, onClose, onEquipSystem])

  if (!open) return null

  const activeItem = wheelItems[hoveredIdx] || wheelItems[0]
  const meta = SYSTEM_GAME_META[activeItem.id] || { stars: 4, codename: 'OP-SYS', bounty: 500000, rune: 'ᛟ' }
  const accent = getAccent(activeItem.category)

  const cx = 210
  const cy = 210
  const rOuter = 192
  const rInner = 92
  const count = wheelItems.length

  const polar = (r, angleDeg) => {
    const rad = ((angleDeg - 90) * Math.PI) / 180
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
  }

  const sectorPath = (idx) => {
    const slice = 360 / count
    const a1 = idx * slice + 1.8
    const a2 = (idx + 1) * slice - 1.8
    const p1 = polar(rOuter, a1)
    const p2 = polar(rOuter, a2)
    const p3 = polar(rInner, a2)
    const p4 = polar(rInner, a1)
    return `M ${p1.x} ${p1.y} A ${rOuter} ${rOuter} 0 0 1 ${p2.x} ${p2.y} L ${p3.x} ${p3.y} A ${rInner} ${rInner} 0 0 0 ${p4.x} ${p4.y} Z`
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Tactical System Radial Wheel"
      onClick={onClose}
    >
      <div
        className="relative flex flex-col items-center gap-4 max-w-lg w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 w-full text-xs font-mono text-amber-300/90 px-2">
          <span className="truncate">ARSENAL WHEEL · [1–8 / ENTER]</span>
          <button
            type="button"
            onClick={onClose}
            className="px-2.5 py-1 rounded border border-amber-500/35 bg-black/50 text-amber-200 hover:bg-amber-500/20 whitespace-nowrap shrink-0"
          >
            CLOSE [Q / ESC]
          </button>
        </div>

        <div className="relative w-[340px] h-[340px] sm:w-[420px] sm:h-[420px]">
          <svg viewBox="0 0 420 420" className="w-full h-full drop-shadow-2xl">
            {wheelItems.map((sys, idx) => {
              const isSelected = idx === hoveredIdx
              const itemAccent = getAccent(sys.category)
              const sysMeta = SYSTEM_GAME_META[sys.id] || { codename: 'SYS', rune: 'ᛟ' }
              const midAngle = (idx + 0.5) * (360 / count)
              const labelPos = polar((rOuter + rInner) / 2, midAngle)

              return (
                <g
                  key={sys.id}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onClick={() => {
                    onEquipSystem(sys)
                    onClose()
                  }}
                >
                  <path
                    d={sectorPath(idx)}
                    fill={isSelected ? 'rgba(214, 163, 79, 0.24)' : 'rgba(13, 17, 29, 0.92)'}
                    stroke={isSelected ? '#e8bd70' : `${itemAccent.hex}66`}
                    strokeWidth={isSelected ? 2.4 : 1.2}
                  />
                  <text
                    x={labelPos.x}
                    y={labelPos.y - 7}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill={isSelected ? '#f5f0e6' : '#cbd5e1'}
                    fontSize="14"
                    fontFamily="Cinzel, Georgia, serif"
                    fontWeight="700"
                  >
                    {sysMeta.rune}
                  </text>
                  <text
                    x={labelPos.x}
                    y={labelPos.y + 11}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill={isSelected ? '#e8bd70' : '#94a3b8'}
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    {idx + 1}. {sysMeta.codename}
                  </text>
                </g>
              )
            })}
          </svg>

          {/* Center Tactical Readout Hub */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[152px] h-[152px] sm:w-[170px] sm:h-[170px] rounded-full border border-amber-500/45 bg-[#090c15]/95 flex flex-col items-center justify-center text-center p-3 shadow-inner">
              <span
                className="text-[9px] font-mono uppercase tracking-wider"
                style={{ color: accent.hex }}
              >
                {activeItem.domain}
              </span>
              <span className="text-xs sm:text-sm font-display font-bold text-[#f5f0e6] leading-tight mt-1 line-clamp-2">
                {activeItem.name}
              </span>
              <div className="flex items-center gap-0.5 text-amber-400 mt-1.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Icon
                    key={i}
                    name="star"
                    className={`w-2.5 h-2.5 ${i < meta.stars ? 'opacity-100' : 'opacity-25'}`}
                  />
                ))}
              </div>
              <span className="text-[10px] font-mono text-emerald-400 mt-1">
                {activeItem.hasLiveDemo ? 'PLAYABLE MISSION' : `฿ ${formatBounty(meta.bounty)}`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
