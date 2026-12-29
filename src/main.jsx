import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './index.css'

// Apply saved local UI theme preference before first render (defaults to device preference)
try {
  const saved = window.localStorage.getItem('sp-theme')
  if (saved === 'light' || saved === 'dark') {
    document.documentElement.dataset.theme = saved
  }
} catch {
  // Ignore storage restrictions
}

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
