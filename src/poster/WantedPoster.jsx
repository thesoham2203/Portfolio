import React from 'react'
import grainTileUrl from '../art/grain-tile.svg'
import { POSTER_EDITIONS } from './posterHash'

export default function WantedPoster({
  name,
  subtitle,
  dream,
  bountyText,
  serial = 'TL-4995',
  edition = 'glass',
  photoSrc = null,
  posterizedDataUrl = null,
  photoStyle = 'natural'
}) {
  const palette = POSTER_EDITIONS[edition] || POSTER_EDITIONS.glass
  const portraitUrl = posterizedDataUrl || photoSrc

  return (
    <div
      className="relative rounded-lg p-3 sm:p-3.5 shadow-2xl max-w-sm w-full mx-auto select-none"
      style={{
        backgroundColor: palette.paper,
        color: palette.ink,
        border: `2px solid ${palette.border}`,
        backgroundImage: `url("${grainTileUrl}")`
      }}
    >
      {/* Inner double-rule broadsheet border */}
      <div
        className="relative p-3.5 sm:p-4 space-y-3"
        style={{ border: `1px solid ${palette.border}` }}
      >
        {/* Corner rivets */}
        <span aria-hidden="true" className="absolute -top-1 -left-1 w-2 h-2 rounded-full" style={{ backgroundColor: palette.border }} />
        <span aria-hidden="true" className="absolute -top-1 -right-1 w-2 h-2 rounded-full" style={{ backgroundColor: palette.border }} />
        <span aria-hidden="true" className="absolute -bottom-1 -left-1 w-2 h-2 rounded-full" style={{ backgroundColor: palette.border }} />
        <span aria-hidden="true" className="absolute -bottom-1 -right-1 w-2 h-2 rounded-full" style={{ backgroundColor: palette.border }} />

        {/* Masthead */}
        <div className="text-center space-y-1 pb-2" style={{ borderBottom: `2px solid ${palette.border}` }}>
          <div className="flex items-center justify-between text-[10px] font-semibold tracking-wider uppercase" style={{ color: palette.muted }}>
            <span>Harbour Registry</span>
            <span>No. {serial}</span>
          </div>

          <div className="flex items-center gap-2 pt-0.5">
            <span className="flex-1 h-px" style={{ backgroundColor: palette.border, opacity: 0.45 }} />
            <p className="text-2xl sm:text-[1.75rem] font-display tracking-[0.14em]" style={{ color: palette.ink }}>
              WANTED
            </p>
            <span className="flex-1 h-px" style={{ backgroundColor: palette.border, opacity: 0.45 }} />
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: palette.muted }}>
            {subtitle}
          </p>
        </div>

        {/* Portrait stage + Harbour stamp */}
        <div className="relative">
          <div
            className="aspect-[4/3] w-full rounded-sm overflow-hidden flex items-center justify-center relative"
            style={{
              backgroundColor: palette.frameBg,
              border: `2px solid ${palette.border}`
            }}
          >
            {portraitUrl ? (
              <img
                src={portraitUrl}
                alt={`Portrait for ${name}`}
                className="w-full h-full object-cover object-top"
                style={
                  photoStyle === 'archival'
                    ? { filter: 'grayscale(32%) contrast(1.08)' }
                    : undefined
                }
              />
            ) : (
              <svg
                viewBox="0 0 280 210"
                className="w-full h-full"
                role="img"
                aria-label="Voyager silhouette portrait"
              >
                <rect width="280" height="210" fill={palette.frameBg} />
                {/* Compass crosshairs + horizon arc */}
                <circle cx="140" cy="105" r="72" fill="none" stroke="#CFE6E1" strokeWidth="1" opacity="0.14" />
                <circle cx="140" cy="105" r="52" fill="none" stroke="#FFC24B" strokeWidth="1" opacity="0.2" />
                <line x1="140" y1="16" x2="140" y2="194" stroke="#CFE6E1" strokeWidth="0.8" opacity="0.12" />
                <line x1="28" y1="105" x2="252" y2="105" stroke="#CFE6E1" strokeWidth="0.8" opacity="0.12" />
                {/* Night stars */}
                <circle cx="48" cy="38" r="1.4" fill="#E8F1EF" opacity="0.65" />
                <circle cx="88" cy="24" r="1" fill="#E8F1EF" opacity="0.45" />
                <circle cx="204" cy="34" r="1.4" fill="#E8F1EF" opacity="0.55" />
                <circle cx="236" cy="64" r="1" fill="#E8F1EF" opacity="0.45" />
                {/* Lantern beacon */}
                <circle cx="222" cy="44" r="14" fill="#FFC24B" opacity="0.16" />
                <circle cx="222" cy="44" r="4.5" fill="#FFC24B" />
                {/* Bust silhouette with maritime collar */}
                <circle cx="140" cy="76" r="30" fill="#1F6F78" />
                <path
                  d="M58 210 C60 148 92 122 140 122 C188 122 220 148 222 210 Z"
                  fill="#1F6F78"
                />
                <path d="M118 122 L140 148 L162 122" fill="none" stroke="#CFE6E1" strokeWidth="2.5" opacity="0.55" />
                {/* Rolling sea line */}
                <path
                  d="M0 184 Q45 174 90 184 T180 184 T270 184 L280 184 L280 210 L0 210 Z"
                  fill="#081320"
                  opacity="0.72"
                />
              </svg>
            )}
          </div>

          {/* Circular Harbour Stamp */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3 -right-1 w-16 h-16 rounded-full flex flex-col items-center justify-center text-center rotate-[-10deg]"
            style={{
              backgroundColor: palette.paper,
              border: `2px solid ${palette.stamp}`,
              color: palette.stamp,
              boxShadow: `inset 0 0 0 2px ${palette.paper}, inset 0 0 0 3px ${palette.stamp}`
            }}
          >
            <span className="text-[7px] font-bold tracking-widest uppercase leading-tight">
              THE LONG
            </span>
            <span className="text-[7px] font-bold tracking-widest uppercase leading-tight">
              TAKE
            </span>
            <span className="text-[6px] font-semibold tracking-wider uppercase mt-0.5">
              VERIFIED
            </span>
          </div>
        </div>

        {/* Name & Dream */}
        <div className="text-center space-y-1 pt-1">
          <h3 className="text-2xl sm:text-[1.85rem] font-display break-words leading-tight" style={{ color: palette.ink }}>
            {name}
          </h3>
          {dream && (
            <p className="text-xs sm:text-sm leading-snug" style={{ color: palette.ink, opacity: 0.88 }}>
              For: {dream}
            </p>
          )}
        </div>

        {/* Reward / Bounty Ledger */}
        <div
          className="pt-2.5 flex items-end justify-between gap-2"
          style={{ borderTop: `2px solid ${palette.border}` }}
        >
          <div className="leading-tight">
            <span className="block text-[10px] font-bold tracking-[0.16em] uppercase" style={{ color: palette.muted }}>
              REWARD
            </span>
            <span className="block text-[10px]" style={{ color: palette.muted }}>
              Nashik Harbour
            </span>
          </div>
          <span
            className="text-xl sm:text-2xl font-display tabular-nums"
            style={{ color: palette.ink }}
          >
            {bountyText}
          </span>
        </div>
      </div>
    </div>
  )
}
