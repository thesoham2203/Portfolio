import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SYSTEMS } from '../data/portfolioData'
import { MAP_RELICS, WORLD_ZONES } from '../utils/gameState'
import { Icon } from './Icons'

export default function PlayableWorld({
  theme,
  gameState,
  activeSystemId,
  onVisitZone,
  onCollectRelic,
  onEnterZoneAction,
  onOpenWheel,
  sfxEnabled,
  playSfx
}) {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)
  const [collapsed, setCollapsed] = useState(false)
  const [mapFocused, setMapFocused] = useState(false)
  const [nearbyZone, setNearbyZone] = useState(WORLD_ZONES[0])
  const [coords, setCoords] = useState({ x: 22, y: 28 })

  // Mutable simulation state inside ref for zero-re-render 60fps loop
  const simRef = useRef({
    x: 0.22,
    y: 0.36,
    vx: 0,
    vy: 0,
    angle: -Math.PI / 4,
    target: null,
    keys: new Set(),
    particles: [],
    pulse: 0,
    lastZoneId: 'vault'
  })

  const stateRef = useRef({
    theme,
    visitedZones: gameState.visitedZones,
    collectedRelics: gameState.collectedRelics,
    completedMissions: gameState.completedMissions,
    activeSystemId
  })

  useEffect(() => {
    stateRef.current = {
      theme,
      visitedZones: gameState.visitedZones,
      collectedRelics: gameState.collectedRelics,
      completedMissions: gameState.completedMissions,
      activeSystemId
    }
  }, [theme, gameState, activeSystemId])

  const nearbySystems = useMemo(() => {
    if (!nearbyZone || !nearbyZone.systemIds.length) return []
    return SYSTEMS.filter((s) => nearbyZone.systemIds.includes(s.id))
  }, [nearbyZone])

  const triggerZoneInteract = useCallback(
    (zone) => {
      if (!zone) return
      playSfx(sfxEnabled, 'rune')
      onEnterZoneAction(zone)
    },
    [onEnterZoneAction, playSfx, sfxEnabled]
  )

  const sailToZone = useCallback(
    (zone) => {
      simRef.current.target = { x: zone.x, y: zone.y }
      playSfx(sfxEnabled, 'click')
    },
    [playSfx, sfxEnabled]
  )

  // Keyboard listener: WASD works anytime outside inputs; Arrow keys work when map is focused
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName?.toLowerCase()
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return

      const k = e.key.toLowerCase()
      if (['w', 'a', 's', 'd', 'shift'].includes(k)) {
        simRef.current.keys.add(k)
        if (k !== 'shift') simRef.current.target = null
      }

      if (mapFocused && ['arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
        e.preventDefault()
        simRef.current.keys.add(k)
        simRef.current.target = null
      }

      if ((k === 'e' || (mapFocused && k === 'enter')) && simRef.current.lastZoneId) {
        const zone = WORLD_ZONES.find((z) => z.id === simRef.current.lastZoneId)
        if (zone) {
          e.preventDefault()
          triggerZoneInteract(zone)
        }
      }
    }

    const onKeyUp = (e) => {
      const k = e.key.toLowerCase()
      simRef.current.keys.delete(k)
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [mapFocused, triggerZoneInteract])

  // 60fps Canvas Loop
  useEffect(() => {
    if (collapsed) return undefined
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return undefined

    const ctx = canvas.getContext('2d')
    let rafId = 0
    let width = 800
    let height = 380

    const resize = () => {
      const rect = container.getBoundingClientRect()
      width = Math.max(300, Math.floor(rect.width))
      height = Math.max(280, Math.floor(rect.height))
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null
    if (observer) observer.observe(container)

    let lastTime = performance.now()
    let coordTick = 0

    const spawnBurst = (nx, ny, color, count = 14) => {
      for (let i = 0; i < count; i += 1) {
        const a = (Math.PI * 2 * i) / count + Math.random() * 0.3
        const spd = 0.04 + Math.random() * 0.1
        simRef.current.particles.push({
          x: nx,
          y: ny,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          life: 1,
          color
        })
      }
    }

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now
      const sim = simRef.current
      const st = stateRef.current
      sim.pulse += dt

      // Movement vector from keys or click waypoint
      let ix = 0
      let iy = 0
      if (sim.keys.has('w') || sim.keys.has('arrowup')) iy -= 1
      if (sim.keys.has('s') || sim.keys.has('arrowdown')) iy += 1
      if (sim.keys.has('a') || sim.keys.has('arrowleft')) ix -= 1
      if (sim.keys.has('d') || sim.keys.has('arrowright')) ix += 1

      const boost = sim.keys.has('shift') ? 1.55 : 1
      const maxSpeed = 0.33 * boost

      if (ix !== 0 || iy !== 0) {
        const len = Math.hypot(ix, iy)
        ix /= len
        iy /= len
        sim.vx += ix * 1.45 * dt
        sim.vy += iy * 1.45 * dt
      } else if (sim.target) {
        const dx = sim.target.x - sim.x
        const dy = sim.target.y - sim.y
        const dist = Math.hypot(dx, dy)
        if (dist < 0.014) {
          sim.target = null
        } else {
          sim.vx += (dx / dist) * 1.25 * dt
          sim.vy += (dy / dist) * 1.25 * dt
        }
      }

      // Friction + speed cap
      const damping = Math.pow(0.06, dt)
      sim.vx *= damping
      sim.vy *= damping
      const spd = Math.hypot(sim.vx, sim.vy)
      if (spd > maxSpeed) {
        sim.vx = (sim.vx / spd) * maxSpeed
        sim.vy = (sim.vy / spd) * maxSpeed
      }

      sim.x = Math.max(0.04, Math.min(0.96, sim.x + sim.vx * dt))
      sim.y = Math.max(0.07, Math.min(0.93, sim.y + sim.vy * dt))

      if (spd > 0.015) {
        sim.angle = Math.atan2(sim.vy, sim.vx)
        if (Math.random() < 0.55) {
          sim.particles.push({
            x: sim.x - Math.cos(sim.angle) * 0.014,
            y: sim.y - Math.sin(sim.angle) * 0.018,
            vx: (Math.random() - 0.5) * 0.015,
            vy: (Math.random() - 0.5) * 0.015,
            life: 0.75,
            color: '#d6a34f'
          })
        }
      }

      // Check relic collection
      MAP_RELICS.forEach((relic) => {
        if (st.collectedRelics.includes(relic.id)) return
        const d = Math.hypot(sim.x - relic.x, sim.y - relic.y)
        if (d < 0.055) {
          spawnBurst(relic.x, relic.y, relic.color, 18)
          onCollectRelic(relic)
        }
      })

      // Check zone proximity
      let activeZone = null
      let bestDist = 0.145
      WORLD_ZONES.forEach((z) => {
        const d = Math.hypot(sim.x - z.x, sim.y - z.y)
        if (d < bestDist) {
          bestDist = d
          activeZone = z
        }
      })

      if ((activeZone?.id || null) !== sim.lastZoneId) {
        sim.lastZoneId = activeZone?.id || null
        setNearbyZone(activeZone)
        if (activeZone && !st.visitedZones.includes(activeZone.id)) {
          spawnBurst(activeZone.x, activeZone.y, activeZone.color, 16)
          onVisitZone(activeZone)
        }
      }

      coordTick += dt
      if (coordTick > 0.14) {
        coordTick = 0
        setCoords({ x: Math.round(sim.x * 100), y: Math.round(sim.y * 100) })
      }

      // Update particles
      sim.particles = sim.particles.filter((p) => {
        p.x += p.vx * dt
        p.y += p.vy * dt
        p.life -= dt * 1.4
        return p.life > 0
      })

      // === RENDER ===
      const isDark = st.theme === 'dark'
      ctx.clearRect(0, 0, width, height)

      // Sea / Radar background gradient
      const bg = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        30,
        width * 0.5,
        height * 0.5,
        width * 0.75
      )
      if (isDark) {
        bg.addColorStop(0, '#0d1322')
        bg.addColorStop(1, '#06080f')
      } else {
        bg.addColorStop(0, '#f4ecdc')
        bg.addColorStop(1, '#e7dcc6')
      }
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, width, height)

      // Tactical Grid + Radar Sweeps
      ctx.strokeStyle = isDark ? 'rgba(214, 163, 79, 0.08)' : 'rgba(130, 92, 34, 0.1)'
      ctx.lineWidth = 1
      const step = 44
      for (let gx = step; gx < width; gx += step) {
        ctx.beginPath()
        ctx.moveTo(gx, 0)
        ctx.lineTo(gx, height)
        ctx.stroke()
      }
      for (let gy = step; gy < height; gy += step) {
        ctx.beginPath()
        ctx.moveTo(0, gy)
        ctx.lineTo(width, gy)
        ctx.stroke()
      }

      // Center Compass Rose Watermark (One Piece Sea Chart touch)
      const cx = width * 0.5
      const cy = height * 0.5
      ctx.save()
      ctx.translate(cx, cy)
      ctx.strokeStyle = isDark ? 'rgba(214, 163, 79, 0.12)' : 'rgba(130, 92, 34, 0.14)'
      ctx.beginPath()
      ctx.arc(0, 0, Math.min(width, height) * 0.24, 0, Math.PI * 2)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(0, 0, Math.min(width, height) * 0.16, 0, Math.PI * 2)
      ctx.stroke()
      // Sweeping GTA radar line
      const sweepAngle = (sim.pulse * 0.55) % (Math.PI * 2)
      ctx.strokeStyle = isDark ? 'rgba(214, 163, 79, 0.2)' : 'rgba(130, 92, 34, 0.2)'
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.lineTo(
        Math.cos(sweepAngle) * Math.min(width, height) * 0.24,
        Math.sin(sweepAngle) * Math.min(width, height) * 0.24
      )
      ctx.stroke()
      ctx.restore()

      // Trade / Data Lanes between zones
      const lanePairs = [
        [0, 1],
        [0, 2],
        [1, 3],
        [2, 3],
        [0, 3],
        [1, 2]
      ]
      ctx.save()
      ctx.setLineDash([5, 6])
      ctx.lineDashOffset = -sim.pulse * 18
      ctx.strokeStyle = isDark ? 'rgba(214, 163, 79, 0.22)' : 'rgba(130, 92, 34, 0.25)'
      ctx.lineWidth = 1.25
      lanePairs.forEach(([aIdx, bIdx]) => {
        const za = WORLD_ZONES[aIdx]
        const zb = WORLD_ZONES[bIdx]
        ctx.beginPath()
        ctx.moveTo(za.x * width, za.y * height)
        ctx.lineTo(zb.x * width, zb.y * height)
        ctx.stroke()
      })
      ctx.restore()

      // Waypoint crosshair if click-sailing
      if (sim.target) {
        const tx = sim.target.x * width
        const ty = sim.target.y * height
        const r = 10 + Math.sin(sim.pulse * 6) * 2
        ctx.save()
        ctx.strokeStyle = '#d6a34f'
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.arc(tx, ty, r, 0, Math.PI * 2)
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(tx - 14, ty)
        ctx.lineTo(tx + 14, ty)
        ctx.moveTo(tx, ty - 14)
        ctx.lineTo(tx, ty + 14)
        ctx.stroke()
        ctx.restore()
      }

      // Draw 4 Islands / Sectors
      WORLD_ZONES.forEach((zone) => {
        const zx = zone.x * width
        const zy = zone.y * height
        const isVisited = st.visitedZones.includes(zone.id)
        const isNear = activeZone?.id === zone.id
        const missionCleared = zone.missionId && st.completedMissions.includes(zone.missionId)
        const radius = Math.max(20, Math.min(36, Math.min(width, height) * 0.088))

        // Outer beacon ring
        ctx.save()
        ctx.beginPath()
        ctx.arc(zx, zy, radius + (isNear ? Math.sin(sim.pulse * 5) * 4 + 7 : 4), 0, Math.PI * 2)
        ctx.strokeStyle = isNear
          ? '#d6a34f'
          : isVisited
            ? `${zone.color}77`
            : `${zone.color}33`
        ctx.lineWidth = isNear ? 2.2 : 1.2
        ctx.stroke()

        // Octagonal Citadel / Island base
        const sides = 8
        ctx.beginPath()
        for (let i = 0; i < sides; i += 1) {
          const ang = (Math.PI * 2 * i) / sides + Math.PI / 8
          const px = zx + Math.cos(ang) * radius
          const py = zy + Math.sin(ang) * radius
          if (i === 0) ctx.moveTo(px, py)
          else ctx.lineTo(px, py)
        }
        ctx.closePath()
        ctx.fillStyle = isDark ? 'rgba(13, 17, 29, 0.92)' : 'rgba(255, 250, 240, 0.94)'
        ctx.fill()
        ctx.strokeStyle = isNear ? '#e8bd70' : zone.color
        ctx.lineWidth = isNear ? 2.4 : 1.5
        ctx.stroke()

        // Rune glyph inside island
        ctx.fillStyle = isNear ? '#e8bd70' : zone.color
        ctx.font = width < 480 ? '700 15px Cinzel, Georgia, serif' : '700 18px Cinzel, Georgia, serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(zone.rune, zx, zy - 1)

        // Sector Label
        ctx.fillStyle = isDark ? '#f5f0e6' : '#1a1510'
        ctx.font = width < 480 ? '700 10px Rajdhani, Inter, sans-serif' : '700 11px Rajdhani, Inter, sans-serif'
        ctx.fillText(zone.name.toUpperCase(), zx, zy + radius + 13)

        // Sub-status tag
        ctx.fillStyle = missionCleared
          ? '#10b981'
          : isNear
            ? '#d6a34f'
            : isDark
              ? '#94a3b8'
              : '#6b5c47'
        ctx.font = width < 480 ? '600 8.5px "JetBrains Mono", monospace' : '600 9.5px "JetBrains Mono", monospace'
        const statusStr = missionCleared
          ? '✓ MISSION PASSED'
          : zone.missionId
            ? '● MISSION READY'
            : isVisited
              ? '✓ EXPLORED'
              : 'UNEXPLORED'
        ctx.fillText(statusStr, zx, zy + radius + 25)
        ctx.restore()
      })

      // Draw Collectible Runic Relics
      MAP_RELICS.forEach((relic) => {
        if (st.collectedRelics.includes(relic.id)) return
        const rx = relic.x * width
        const ry = relic.y * height + Math.sin(sim.pulse * 3 + relic.x * 10) * 3
        ctx.save()
        ctx.translate(rx, ry)
        ctx.rotate(sim.pulse * 1.4)
        ctx.fillStyle = relic.color
        ctx.strokeStyle = '#f5f0e6'
        ctx.lineWidth = 1.2
        ctx.beginPath()
        ctx.moveTo(0, -7)
        ctx.lineTo(6.5, 0)
        ctx.lineTo(0, 7)
        ctx.lineTo(-6.5, 0)
        ctx.closePath()
        ctx.fill()
        ctx.stroke()
        ctx.restore()

        if (width >= 480) {
          ctx.save()
          ctx.fillStyle = isDark ? 'rgba(245, 240, 230, 0.78)' : 'rgba(26, 21, 16, 0.85)'
          ctx.font = '500 9px "JetBrains Mono", monospace'
          ctx.textAlign = 'center'
          ctx.fillText(relic.label, rx, ry + 16)
          ctx.restore()
        }
      })

      // Render particles
      sim.particles.forEach((p) => {
        ctx.save()
        ctx.globalAlpha = Math.max(0, p.life)
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x * width, p.y * height, 2.5, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      })

      // Draw Player Craft (Voyager Sloop / Tactical Operator)
      const px = sim.x * width
      const py = sim.y * height
      ctx.save()
      ctx.translate(px, py)
      ctx.rotate(sim.angle)

      // Glow aura
      const aura = ctx.createRadialGradient(0, 0, 2, 0, 0, 24)
      aura.addColorStop(0, 'rgba(214, 163, 79, 0.42)')
      aura.addColorStop(1, 'rgba(214, 163, 79, 0)')
      ctx.fillStyle = aura
      ctx.beginPath()
      ctx.arc(0, 0, 24, 0, Math.PI * 2)
      ctx.fill()

      // Craft hull
      ctx.beginPath()
      ctx.moveTo(14, 0)
      ctx.lineTo(-9, -8)
      ctx.lineTo(-5, 0)
      ctx.lineTo(-9, 8)
      ctx.closePath()
      ctx.fillStyle = '#e8bd70'
      ctx.fill()
      ctx.strokeStyle = isDark ? '#07080d' : '#1a1510'
      ctx.lineWidth = 1.6
      ctx.stroke()
      ctx.restore()

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      if (observer) observer.disconnect()
    }
  }, [collapsed, onCollectRelic, onVisitZone])

  const handleCanvasClick = (e) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const nx = Math.max(0.04, Math.min(0.96, (e.clientX - rect.left) / rect.width))
    const ny = Math.max(0.07, Math.min(0.93, (e.clientY - rect.top) / rect.height))

    setMapFocused(true)
    simRef.current.target = { x: nx, y: ny }
    playSfx(sfxEnabled, 'click')

    // If clicked directly on an island while already near it, trigger entry!
    const clickedZone = WORLD_ZONES.find(
      (z) => Math.hypot(nx - z.x, ny - z.y) < 0.085 && Math.hypot(simRef.current.x - z.x, simRef.current.y - z.y) < 0.145
    )
    if (clickedZone) {
      triggerZoneInteract(clickedZone)
    }
  }

  const nudgeCraft = (dx, dy) => {
    setMapFocused(true)
    const tx = Math.max(0.06, Math.min(0.94, simRef.current.x + dx))
    const ty = Math.max(0.08, Math.min(0.92, simRef.current.y + dy))
    simRef.current.target = { x: tx, y: ty }
    playSfx(sfxEnabled, 'click')
  }

  return (
    <section id="world" className="py-10 border-b hairline scroll-mt-16 space-y-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider ink-gold">
            <Icon name="compass" className="w-3.5 h-3.5" />
            <span>Playable Tactical Sea & District Map</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold tracking-tight ink-primary">
            Navigate the Grand Codex
          </h2>
          <p className="text-xs sm:text-sm ink-secondary max-w-2xl">
            Pilot with <kbd className="px-1.5 py-0.5 rounded border hairline surface-subtle font-mono text-[11px]">WASD</kbd> or{' '}
            <span className="ink-primary font-medium">click/tap anywhere on the map</span> to sail between sectors, collect runic relics, and launch live missions—or click a sector below to warp directly.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenWheel}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border hairline-strong surface-card text-xs font-hud uppercase tracking-wider ink-gold hover:bg-[var(--gold-soft)] transition-colors"
          >
            <Icon name="crosshair" className="w-3.5 h-3.5" />
            <span>System Wheel [Q]</span>
          </button>

          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border hairline surface-card text-xs font-mono ink-secondary hover:ink-primary transition-colors"
          >
            <span>{collapsed ? 'Show Playable Map' : 'Collapse Map'}</span>
          </button>
        </div>
      </div>

      {!collapsed && (
        <div className="rounded-2xl border hairline-strong surface-card codex-frame overflow-hidden">
          {/* Top Tactical Telemetry Strip */}
          <div className="px-4 py-2.5 border-b hairline surface-subtle flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 ink-gold font-semibold">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                LOG POSE: {nearbyZone ? nearbyZone.name.toUpperCase() : 'OPEN SEA'}
              </span>
              <span className="ink-muted">
                SECTOR POS [{coords.x}°, {coords.y}°]
              </span>
              <span className="ink-secondary">
                ZONES {gameState.visitedZones.length}/{WORLD_ZONES.length} · RELICS{' '}
                {gameState.collectedRelics.length}/{MAP_RELICS.length}
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-2 ink-muted">
              <span>[WASD] Pilot</span>
              <span>·</span>
              <span>[SHIFT] Boost</span>
              <span>·</span>
              <span>[E] Enter Sector</span>
              <span>·</span>
              <span>[Q] Wheel</span>
            </div>
          </div>

          {/* Interactive Canvas Stage */}
          <div
            ref={containerRef}
            tabIndex={0}
            onFocus={() => setMapFocused(true)}
            onBlur={() => setMapFocused(false)}
            aria-label="Interactive 2D portfolio tactical map. Use WASD or click to move between sectors."
            className="relative w-full h-[300px] sm:h-[360px] outline-none cursor-crosshair select-none"
          >
            <canvas ref={canvasRef} onClick={handleCanvasClick} className="block w-full h-full" />

            {/* Touch / Mouse D-Pad (bottom-right on sm+) */}
            <div className="hidden sm:grid grid-cols-3 gap-1 absolute right-3 bottom-3 p-1.5 rounded-xl border hairline bg-[#0a0d16]/80 backdrop-blur-md">
              <div />
              <button
                type="button"
                aria-label="Move north"
                onClick={() => nudgeCraft(0, -0.14)}
                className="w-7 h-7 rounded bg-white/5 hover:bg-amber-500/20 text-amber-300 text-xs font-mono flex items-center justify-center"
              >
                W
              </button>
              <div />
              <button
                type="button"
                aria-label="Move west"
                onClick={() => nudgeCraft(-0.14, 0)}
                className="w-7 h-7 rounded bg-white/5 hover:bg-amber-500/20 text-amber-300 text-xs font-mono flex items-center justify-center"
              >
                A
              </button>
              <button
                type="button"
                aria-label="Move south"
                onClick={() => nudgeCraft(0, 0.14)}
                className="w-7 h-7 rounded bg-white/5 hover:bg-amber-500/20 text-amber-300 text-xs font-mono flex items-center justify-center"
              >
                S
              </button>
              <button
                type="button"
                aria-label="Move east"
                onClick={() => nudgeCraft(0.14, 0)}
                className="w-7 h-7 rounded bg-white/5 hover:bg-amber-500/20 text-amber-300 text-xs font-mono flex items-center justify-center"
              >
                D
              </button>
            </div>
          </div>

          {/* Dedicated Proximity Interaction Bar (unobstructed below canvas) */}
          <div className="px-4 py-3 border-t hairline surface-card-solid flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {nearbyZone ? (
              <>
                <div className="space-y-0.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase tracking-wider ink-gold">
                    <span>{nearbyZone.domainTag}</span>
                    {nearbyZone.missionId && (
                      <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/30">
                        PLAYABLE MISSION
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-display font-bold ink-primary truncate">
                    {nearbyZone.name} — <span className="font-sans font-normal text-xs ink-secondary">{nearbyZone.prompt}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => triggerZoneInteract(nearbyZone)}
                  className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-hud font-bold uppercase tracking-wider bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 hover:from-amber-400 hover:to-amber-500 transition-all shadow-md"
                >
                  <span>{nearbyZone.missionId ? 'Launch Mission [E]' : 'Enter Sector [E]'}</span>
                  <Icon name="arrowRight" className="w-3.5 h-3.5" />
                </button>
              </>
            ) : (
              <div className="flex flex-wrap items-center justify-between w-full gap-2 text-xs font-mono ink-muted">
                <span>Sailing open waters — move near any sector octagon or click a sector below to dock.</span>
                <span className="ink-gold">Relics: {gameState.collectedRelics.length}/{MAP_RELICS.length}</span>
              </div>
            )}
          </div>

          {/* Quick-Sail Sector Dock */}
          <div className="px-4 py-3 border-t hairline surface-subtle grid grid-cols-2 lg:grid-cols-4 gap-2">
            {WORLD_ZONES.map((zone) => {
              const visited = gameState.visitedZones.includes(zone.id)
              const active = nearbyZone?.id === zone.id
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => sailToZone(zone)}
                  className={`text-left rounded-xl border px-3 py-2 transition-all flex items-center justify-between gap-2 ${
                    active
                      ? 'border-amber-500/60 bg-amber-500/10'
                      : 'hairline surface-card-solid hover:hairline-strong'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: zone.color }}
                      />
                      <span className="text-xs font-semibold ink-primary truncate">{zone.name}</span>
                    </div>
                    <div className="text-[10px] font-mono ink-muted truncate pl-3.5">
                      {zone.subtitle}
                    </div>
                  </div>
                  <span className="text-[10px] font-mono shrink-0 ink-gold">
                    {visited ? '✓' : 'Sail'}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      )}
    </section>
  )
}
