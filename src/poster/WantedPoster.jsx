import React from 'react'

export default function WantedPoster({
  name,
  subtitle,
  dream,
  bountyText,
  photoSrc = null,
  posterizedDataUrl = null,
  caption = 'WANTED'
}) {
  const portraitUrl = posterizedDataUrl || photoSrc

  return (
    <div className="rounded-lg bg-[#CFE6E1] text-[#0C1A2B] border-2 border-[#0C1A2B] p-5 sm:p-6 shadow-2xl max-w-sm w-full mx-auto space-y-3.5">
      <div className="border-b-2 border-[#0C1A2B] pb-2 text-center">
        <p className="text-xs font-semibold tracking-[0.22em] text-[#184F56] uppercase">
          {caption}
        </p>
        <p className="text-xs text-[#184F56] mt-0.5">{subtitle}</p>
      </div>

      {/* Portrait frame */}
      <div className="aspect-[4/3] w-full rounded border-2 border-[#0C1A2B] bg-[#0C1A2B] overflow-hidden flex items-center justify-center">
        {portraitUrl ? (
          <img
            src={portraitUrl}
            alt={`Portrait for ${name}`}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <svg
            viewBox="0 0 240 180"
            className="w-full h-full"
            role="img"
            aria-label="Voyager silhouette portrait"
          >
            <rect width="240" height="180" fill="#0C1A2B" />
            <circle cx="120" cy="64" r="28" fill="#1F6F78" />
            <path d="M56 180 C56 128 84 108 120 108 C156 108 184 128 184 180 Z" fill="#1F6F78" />
            <circle cx="192" cy="36" r="6" fill="#FFC24B" />
          </svg>
        )}
      </div>

      <div className="text-center space-y-1">
        <h3 className="text-2xl sm:text-3xl font-display text-[#0C1A2B] break-words">
          {name}
        </h3>
        {dream && (
          <p className="text-sm text-[#0C1A2B]/85 leading-snug">
            For: {dream}
          </p>
        )}
      </div>

      <div className="border-t-2 border-[#0C1A2B] pt-2.5 flex items-baseline justify-between gap-2">
        <span className="text-xs font-semibold text-[#184F56]">BOUNTY</span>
        <span className="text-xl sm:text-2xl font-display text-[#0C1A2B]">{bountyText}</span>
      </div>
    </div>
  )
}
