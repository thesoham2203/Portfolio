import React from 'react'
import { getFolioMeta } from './folioMeta'
import FolioPlateSvg from './FolioPlateSvg'

export function FolioCoverContent({ project, indexNum, isInteractive = false }) {
  const meta = getFolioMeta(project)
  const padded = String(indexNum).padStart(2, '0')
  const cloth = `var(${meta.clothVar})`

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[3px] border p-5 text-ink select-none ${
        meta.isPrivate
          ? 'border-[var(--seal)]/45 bg-sheet'
          : 'border-[var(--rule-strong)] bg-sheet'
      }`}
      style={{
        boxShadow: isInteractive ? 'var(--folio-shadow)' : 'none'
      }}
    >
      {/* Top binding cloth strip */}
      <div
        className="absolute inset-x-0 top-0 h-[7px]"
        style={{ backgroundColor: cloth }}
        aria-hidden="true"
      />

      {/* Subtle left cloth hinge crease */}
      <div
        className="absolute inset-y-0 left-0 w-[10px]"
        style={{
          background:
            'linear-gradient(90deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.03) 65%, transparent 100%)'
        }}
        aria-hidden="true"
      />

      {/* Header metadata */}
      <div className="relative z-10 flex items-center justify-between gap-2 pt-1 pl-1">
        <span className="font-mono text-[10.5px] tabular-nums text-muted">
          NO. {padded}
        </span>
        <span
          className={`rounded-[2px] border px-1.5 py-0.5 font-mono text-[9.5px] font-medium ${
            meta.isPrivate
              ? 'border-[var(--seal)]/55 bg-seal-wash text-seal'
              : meta.isCollab
              ? 'border-[var(--seal)]/40 text-seal'
              : 'border-[var(--rule-strong)] text-muted'
          }`}
        >
          {meta.seal}
        </span>
      </div>

      {/* Main title & plate */}
      <div className="relative z-10 my-auto space-y-3 pl-1 py-2">
        <div>
          <p className="font-mono text-[9.5px] text-muted">{project.period}</p>
          <h3 className="mt-1 font-display text-[1.42rem] leading-[1.06] text-ink">
            {meta.shortCover}
          </h3>
        </div>

        <div className="h-[88px] w-full rounded-[2px] border border-rule bg-ground/70 p-2">
          <FolioPlateSvg id={project.id} isPrivate={meta.isPrivate} />
        </div>
        <p className="font-mono text-[9px] text-muted">{meta.plateLabel}</p>
      </div>

      {/* Bottom verified figure */}
      <div className="relative z-10 flex items-end justify-between gap-2 border-t border-rule pt-3 pl-1">
        <div className="min-w-0">
          <p className="truncate font-mono text-[13px] font-medium tabular-nums text-ink">
            {meta.metric}
          </p>
          <p className="truncate text-[10.5px] text-muted">{meta.metricLabel}</p>
        </div>
        {project.sandboxId && (
          <span className="shrink-0 font-mono text-[9.5px] font-medium text-accent">
            Lab
          </span>
        )}
      </div>
    </div>
  )
}

export function FolioSpineContent({ project, indexNum }) {
  const meta = getFolioMeta(project)
  const padded = String(indexNum).padStart(2, '0')
  const cloth = `var(${meta.clothVar})`

  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-[2px] border border-black/25 px-1 py-3.5 text-[#F4F2EC] select-none"
      style={{
        backgroundColor: cloth,
        boxShadow: 'inset -3px 0 6px rgba(0,0,0,0.22), inset 2px 0 4px rgba(255,255,255,0.08)'
      }}
    >
      {/* Top index */}
      <span className="shrink-0 font-mono text-[10px] font-medium tabular-nums leading-none opacity-90">
        {padded}
      </span>

      {/* Private stitch seal band */}
      {meta.isPrivate && (
        <span
          className="absolute inset-x-1.5 top-9 h-[2px]"
          style={{ backgroundColor: '#E6A94D' }}
          aria-hidden="true"
        />
      )}

      {/* Vertical bound title (writing-mode strictly on this span only) */}
      <span
        className="flex min-h-0 flex-1 items-center justify-center overflow-hidden py-2"
        style={{ writingMode: 'vertical-rl' }}
      >
        <span className="rotate-180 truncate text-[12px] font-medium tracking-[0.025em] leading-none text-[#F4F2EC]/95">
          {meta.spineTitle}
        </span>
      </span>

      {/* Bottom stamp */}
      <span
        className={`shrink-0 rounded-[2px] border px-1 py-0.5 font-mono text-[8.5px] font-medium leading-none ${
          meta.isPrivate
            ? 'border-[#E6A94D]/80 text-[#E6A94D]'
            : 'border-white/35 text-white/85'
        }`}
      >
        {meta.seal}
      </span>
    </div>
  )
}
