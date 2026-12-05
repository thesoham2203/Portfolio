import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import ResumePage from './ResumePage'

export function renderResumeHtml() {
  return renderToString(
    <StaticRouter location="/resume">
      <ResumePage />
    </StaticRouter>
  )
}
