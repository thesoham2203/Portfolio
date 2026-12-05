import React from 'react'
import story from '../../data/story.json'
import WantedPoster from '../../poster/WantedPoster'
import StationCard from '../StationCard'

export default function ChapterFive({ chapter, status, onOpenPosterGenerator }) {
  const { owner, thesis } = story

  return (
    <div className="pointer-events-auto grid grid-cols-1 lg:grid-cols-12 gap-5 items-end max-w-5xl w-full">
      <div className="lg:col-span-5 hidden sm:block">
        <WantedPoster
          name={owner.name}
          subtitle="Harbour Master"
          dream={thesis}
          bountyText={`฿${owner.ownerBounty.toLocaleString('en-IN')}`}
          serial="TL-49957"
          edition="glass"
          photoSrc={owner.photo}
          photoStyle="archival"
        />
      </div>

      <div className="lg:col-span-7">
        <StationCard
          status={status}
          title={chapter.title}
          period={chapter.period}
          className="w-full"
        >
          <p className="text-base sm:text-lg font-display text-[#E8F1EF]">
            The sea forgets as you sail. Resumes shouldn&rsquo;t.
          </p>

          <p className="text-xs sm:text-sm text-[#B6CBC6]">
            {owner.name} · {owner.role} · ฿{owner.ownerBounty.toLocaleString('en-IN')}
          </p>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <a
              href={owner.cvUrl}
              download="Soham_Penshanwar_CV.pdf"
              className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-md bg-[#FFC24B] text-[#0C1A2B] text-sm font-semibold hover:bg-[#ffd073]"
            >
              Download resume
            </a>
            <a
              href={`mailto:${owner.email}`}
              className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-md border border-[#E8F1EF]/25 text-sm text-[#E8F1EF] hover:border-[#FFC24B]"
            >
              Email me
            </a>
            <a
              href={owner.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center min-h-[44px] px-3.5 py-2 rounded-md border border-[#E8F1EF]/25 text-sm text-[#E8F1EF] hover:border-[#FFC24B]"
            >
              GitHub
            </a>
            <a
              href={owner.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center min-h-[44px] px-3.5 py-2 rounded-md border border-[#E8F1EF]/25 text-sm text-[#E8F1EF] hover:border-[#FFC24B]"
            >
              LinkedIn
            </a>
          </div>

          <div className="pt-2 border-t border-[#E8F1EF]/15 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-[#B6CBC6]">Want your own sea chart card?</span>
            <button
              type="button"
              onClick={onOpenPosterGenerator}
              className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-md border border-[#FFC24B]/60 bg-[#12243A] text-sm font-semibold text-[#FFC24B] hover:bg-[#FFC24B] hover:text-[#0C1A2B] transition-colors"
            >
              Your turn
            </button>
          </div>
        </StationCard>
      </div>
    </div>
  )
}
