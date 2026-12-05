import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './index.css'

const rootEl = document.getElementById('root')
const isResumePrerendered =
  (window.location.pathname === '/resume' || window.location.pathname === '/resume/') &&
  rootEl.hasChildNodes()

if (isResumePrerendered) {
  import('./resume/ResumePage').then(({ default: ResumePage }) => {
    hydrateRoot(
      rootEl,
      <React.StrictMode>
        <App eagerResume={ResumePage} />
      </React.StrictMode>
    )
  })
} else {
  createRoot(rootEl).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  )
}
