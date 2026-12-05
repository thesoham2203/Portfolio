import React from 'react'
import StationCard, { RedactedText } from '../StationCard'

export default function ChapterOne({ chapter, status }) {
  return (
    <StationCard
      status={status}
      title={chapter.title}
      period={chapter.period}
      className="max-w-xl"
    >
      <ul className="space-y-2.5">
        {chapter.facts.map((fact) => (
          <li key={fact} className="leading-relaxed">
            <RedactedText>{fact}</RedactedText>
          </li>
        ))}
      </ul>
    </StationCard>
  )
}
