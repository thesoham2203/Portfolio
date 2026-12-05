import React from 'react'
import StationCard, { RedactedText } from '../StationCard'

export default function ChapterTwo({ chapter, projects, status, onOpenProject }) {
  const chapterProjects = projects.filter((p) => chapter.projectIds.includes(p.id))

  return (
    <StationCard
      status={status}
      title={chapter.title}
      period={chapter.period}
      className="max-w-2xl"
    >
      <ul className="space-y-1.5 text-xs sm:text-sm text-[#E8F1EF]/90">
        {chapter.facts.slice(0, 3).map((fact) => (
          <li key={fact}>
            <RedactedText>{fact}</RedactedText>
          </li>
        ))}
      </ul>

      <div className="pt-2 space-y-2">
        <p className="text-xs font-semibold text-[#FFC24B]">
          <RedactedText>Archipelago -tap an island to inspect</RedactedText>
        </p>
        <div className="flex flex-wrap gap-2">
          {chapterProjects.slice(0, 4).map((proj) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => onOpenProject(proj, 'blueprint')}
              className="inline-flex items-center min-h-[44px] px-3 py-1.5 rounded-md border border-[#E8F1EF]/25 bg-[#12243A] text-xs sm:text-sm font-medium text-[#E8F1EF] hover:border-[#FFC24B] hover:text-[#FFC24B] transition-colors text-left"
            >
              {proj.name}
            </button>
          ))}
        </div>
      </div>
    </StationCard>
  )
}
