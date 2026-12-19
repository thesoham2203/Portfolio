import React from 'react'
import StationCard, { RedactedText } from '../StationCard'

export default function ChapterFour({ chapter, projects, status, onOpenProject }) {
  const chapterProjects = projects.filter((p) => chapter.projectIds.includes(p.id))

  return (
    <StationCard
      status={status}
      title={chapter.title}
      period={chapter.period}
      className="max-w-2xl"
    >
      <ul className="space-y-2 text-xs sm:text-sm text-[#E8F1EF]/90">
        {chapter.facts.map((fact) => (
          <li key={fact} className="leading-relaxed">
            <RedactedText>{fact}</RedactedText>
          </li>
        ))}
      </ul>

      <div className="pt-2 space-y-2">
        <p className="text-xs font-semibold text-[#FFC24B]">
          <RedactedText>Production &amp; Ops Systems</RedactedText>
        </p>
        <div className="flex flex-wrap gap-2">
          {chapterProjects.map((proj) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => onOpenProject(proj, proj.hasLiveDemo ? 'mission' : 'blueprint')}
              className="inline-flex items-center gap-2 min-h-[44px] px-3 py-1.5 rounded-md border border-[#E8F1EF]/25 bg-[#12243A] text-xs sm:text-sm font-medium text-[#E8F1EF] hover:border-[#FFC24B] hover:text-[#FFC24B] transition-colors"
            >
              <span>{proj.name}</span>
              {proj.hasLiveDemo && (
                <span className="rounded bg-[#FFC24B]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[#FFC24B]">
                  Live mission
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </StationCard>
  )
}
