import React, { Suspense, lazy } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import EvidenceLedger from './ledger/EvidenceLedger'

const LazyResumePage = lazy(() => import('./resume/ResumePage'))

export default function App({ eagerResume: EagerResume = null }) {
  const resumeElement = EagerResume ? (
    <EagerResume />
  ) : (
    <Suspense
      fallback={
        <div className="min-h-screen bg-ground text-ink p-8 font-sans">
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
        <Route path="/" element={<EvidenceLedger />} />
        <Route path="/resume" element={resumeElement} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
