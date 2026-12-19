import React, { useState } from 'react'
import StationCard, { RedactedText } from '../StationCard'

export default function ChapterTwo({ chapter, projects, status, onOpenProject }) {
  const [showAll, setShowAll] = useState(false)
  const chapterProjects = projects.filter((p) => chapter.projectIds.includes(p.id))
  const visibleFacts = showAll ? chapter.facts : chapter.facts.slice(0, 3)
  const visibleProjects = showAll ? chapterProjects : chapterProjects.slice(0, 4)
  const hiddenCount =
    Math.max(0, chapter.facts.length - 3) + Math.max(0, chapterProjects.length - 4)

  return (
    <StationCard
      status={status}
      title={chapter.title}
      period={chapter.period}
      className="max-w-2xl"
    >
      <ul className="space-y-1.5 text-xs sm:text-sm text-[#E8F1EF]/90">
        {visibleFacts.map((fact) => (
          <li key={fact}>
            <RedactedText>{fact}</RedactedText>
          </li>
        ))}
      </ul>

      <div className="pt-2 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-[#FFC24B]">
            <RedactedText>Archipelago — tap an island to inspect</RedactedText>
          </p>
          {hiddenCount > 0 && (
            <button
              type="button"
              aria-expanded={showAll}
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center min-h-[44px] px-2.5 py-1 rounded border border-[#E8F1EF]/20 text-xs font-medium text-[#B6CBC6] hover:border-[#FFC24B] hover:text-[#FFC24B] transition-colors"
            >
              {showAll ? 'Show fewer' : `Show all ${chapterProjects.length} projects & highlights`}
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {visibleProjects.map((proj) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => onOpenProject(proj, proj.hasLiveDemo ? 'mission' : 'blueprint')}
              className="inline-flex items-center gap-2 min-h-[44px] px-3 py-1.5 rounded-md border border-[#E8F1EF]/25 bg-[#12243A] text-xs sm:text-sm font-medium text-[#E8F1EF] hover:border-[#FFC24B] hover:text-[#FFC24B] transition-colors text-left"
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
