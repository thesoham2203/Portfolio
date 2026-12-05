import React from 'react'
import { Link } from 'react-router-dom'
import story from '../../data/story.json'
import { computePosterTraits } from '../../poster/posterHash'
import StationCard, { RedactedText } from '../StationCard'

export default function Prologue({
  status,
  onSetSail,
  autoSailing = false,
  onStopAutoSail,
  receivedPoster = null,
  reducedMotion = false
}) {
  const { owner, thesis } = story
  const posterTraits = receivedPoster
    ? computePosterTraits(receivedPoster.name, receivedPoster.dream)
    : null

  return (
    <StationCard
      status={status}
      title={owner.name}
      period="Before sunrise"
      className="max-w-xl"
    >
      {receivedPoster && posterTraits && (
        <div className="rounded-lg border border-[#FFC24B]/45 bg-[#12243A] p-3.5 space-y-1.5">
          <p className="text-sm font-semibold text-[#FFC24B]">
            {receivedPoster.name}, you&rsquo;ve been spotted.
          </p>
          <p className="text-xs sm:text-sm text-[#E8F1EF]/90">
            {posterTraits.title} · No. {posterTraits.serial} · For: {receivedPoster.dream}
          </p>
        </div>
      )}

      <p className={`text-sm sm:text-base font-semibold text-[#FFC24B] ${reducedMotion ? '' : 'anim-title'}`}>
        <RedactedText>{owner.roleLine}</RedactedText>
      </p>

      <p className={`text-[#B6CBC6] ${reducedMotion ? '' : 'anim-title'}`}>
        <RedactedText>{thesis}</RedactedText>
      </p>

      {owner.primaryProofs?.length > 0 && (
        <div className={`grid grid-cols-1 sm:grid-cols-3 gap-2 ${reducedMotion ? '' : 'anim-title'}`}>
          {owner.primaryProofs.map((proof) => (
            <div
              key={proof}
              className="rounded-md border border-[#E8F1EF]/15 bg-[#12243A]/90 px-3 py-2 text-xs sm:text-[13px] leading-snug text-[#E8F1EF]"
            >
              {proof}
            </div>
          ))}
        </div>
      )}

      <div className={`flex flex-wrap gap-2.5 pt-1 ${reducedMotion ? '' : 'anim-actions'}`}>
        <button
          type="button"
          onClick={autoSailing ? onStopAutoSail : onSetSail}
          className="inline-flex items-center min-h-[44px] px-5 py-2 rounded-md bg-[#FFC24B] text-[#0C1A2B] text-sm font-semibold hover:bg-[#ffd073] transition-colors"
        >
          {autoSailing ? 'Pause sail' : 'Set sail'}
        </button>

        <Link
          to="/resume"
          className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-md border border-[#E8F1EF]/30 text-sm font-medium text-[#E8F1EF] hover:border-[#FFC24B] transition-colors"
        >
          Resume view
        </Link>
      </div>
    </StationCard>
  )
}
