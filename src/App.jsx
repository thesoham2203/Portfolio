import React, { Suspense, lazy } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import VoyagePage from './story/VoyagePage'

const LazyResumePage = lazy(() => import('./resume/ResumePage'))

export default function App({ eagerResume: EagerResume = null }) {
  const resumeElement = EagerResume ? (
    <EagerResume />
  ) : (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#CFE6E1] text-[#0C1A2B] p-8 font-sans">
          Loading resume...
        </div>
      }
    >
      <LazyResumePage />
    </Suspense>
  )

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<VoyagePage />} />
        <Route path="/resume" element={resumeElement} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
