import React, { useMemo, useState } from 'react'
import FocusModal from '../story/FocusModal'
import WantedPoster from './WantedPoster'
import { computePosterTraits } from './posterHash'
import { posterizePhotoFile, renderPosterPngBlob } from './renderPosterPng'
import { encodePosterCode, sanitizePosterPayload } from './sanitize'

export default function PosterModal({ open, onClose }) {
  const [rawName, setRawName] = useState('')
  const [rawDream, setRawDream] = useState('')
  const [posterizedPhoto, setPosterizedPhoto] = useState(null)
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState(false)
  const [statusMsg, setStatusMsg] = useState('')

  const sanitized = useMemo(
    () => sanitizePosterPayload(rawName, rawDream),
    [rawName, rawDream]
  )
  const traits = useMemo(
    () => computePosterTraits(sanitized.name, sanitized.dream),
    [sanitized.name, sanitized.dream]
  )
  const shareUrl = useMemo(() => {
    const code = encodePosterCode(sanitized.name, sanitized.dream)
    const origin =
      typeof window !== 'undefined' ? window.location.origin : 'https://thesoham2203.vercel.app'
    return `${origin}/p/${code}`
  }, [sanitized.name, sanitized.dream])

  const handlePhotoChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = await posterizePhotoFile(file)
    if (url) setPosterizedPhoto(url)
  }

  const handleDownloadPng = async () => {
    setBusy(true)
    setStatusMsg('')
    try {
      const blob = await renderPosterPngBlob({
        name: sanitized.name,
        title: traits.title,
        dream: sanitized.dream,
        bountyText: traits.formattedBounty,
        posterizedDataUrl: posterizedPhoto
      })
      if (!blob) return
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `wanted-${sanitized.name.toLowerCase().replace(/\s+/g, '-')}.png`
      a.click()
      URL.revokeObjectURL(url)
      setStatusMsg('PNG downloaded.')
    } finally {
      setBusy(false)
    }
  }

  const handleNativeShare = async () => {
    setBusy(true)
    setStatusMsg('')
    try {
      const blob = await renderPosterPngBlob({
        name: sanitized.name,
        title: traits.title,
        dream: sanitized.dream,
        bountyText: traits.formattedBounty,
        posterizedDataUrl: posterizedPhoto
      })
      const file = blob ? new File([blob], 'wanted-poster.png', { type: 'image/png' }) : null
      if (file && navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          url: shareUrl,
          title: `${sanitized.name} is wanted`,
          text: `For: ${sanitized.dream}`
        })
        setStatusMsg('Shared.')
        return
      }
      await navigator.clipboard?.writeText(shareUrl)
      setCopied(true)
      setStatusMsg('Link copied.')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // User cancelled share or clipboard unavailable
    } finally {
      setBusy(false)
    }
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setStatusMsg('Share link copied.')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setStatusMsg(shareUrl)
    }
  }

  const canNativeFileShare =
    typeof navigator !== 'undefined' && typeof navigator.canShare === 'function'

  return (
    <FocusModal open={open} onClose={onClose} title="Create your wanted poster">
      <div className="sticky top-0 z-10 bg-[#0C1A2B] border-b border-[#E8F1EF]/15 px-5 py-4 flex items-center justify-between gap-4">
        <div>
          <h3 className="text-xl sm:text-2xl font-display text-[#E8F1EF]">Your turn</h3>
          <p className="text-xs text-[#B6CBC6]">
            No cookies, no analytics, no visitor database. Your poster lives in the link.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close poster generator"
          className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-3 rounded-md border border-[#E8F1EF]/25 text-sm text-[#E8F1EF] hover:border-[#FFC24B]"
        >
          Close
        </button>
      </div>

      <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="poster-name" className="block text-sm font-medium text-[#E8F1EF]">
              Name <span className="text-xs text-[#B6CBC6]">(max 24 characters)</span>
            </label>
            <input
              id="poster-name"
              type="text"
              maxLength={24}
              value={rawName}
              onChange={(e) => setRawName(e.target.value)}
              placeholder="Wayfarer"
              className="w-full min-h-[44px] rounded-md border border-[#E8F1EF]/25 bg-[#12243A] px-3.5 py-2 text-base text-[#E8F1EF] placeholder:text-[#B6CBC6]/60"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="poster-dream" className="block text-sm font-medium text-[#E8F1EF]">
              What you are building or chasing{' '}
              <span className="text-xs text-[#B6CBC6]">(max 40 characters)</span>
            </label>
            <input
              id="poster-dream"
              type="text"
              maxLength={40}
              value={rawDream}
              onChange={(e) => setRawDream(e.target.value)}
              placeholder="To build something worth trusting"
              className="w-full min-h-[44px] rounded-md border border-[#E8F1EF]/25 bg-[#12243A] px-3.5 py-2 text-base text-[#E8F1EF] placeholder:text-[#B6CBC6]/60"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="poster-photo" className="block text-sm font-medium text-[#E8F1EF]">
              Optional portrait{' '}
              <span className="text-xs text-[#B6CBC6]">(processed locally, never uploaded)</span>
            </label>
            <div className="flex flex-wrap items-center gap-2">
              <input
                id="poster-photo"
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="text-xs text-[#B6CBC6] file:mr-3 file:min-h-[44px] file:px-3 file:py-2 file:rounded-md file:border file:border-[#E8F1EF]/25 file:bg-[#12243A] file:text-[#E8F1EF] file:cursor-pointer"
              />
              {posterizedPhoto && (
                <button
                  type="button"
                  onClick={() => setPosterizedPhoto(null)}
                  className="min-h-[44px] px-3 text-xs text-[#F6B38A] underline"
                >
                  Clear photo
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2">
            {canNativeFileShare && (
              <button
                type="button"
                disabled={busy}
                onClick={handleNativeShare}
                className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-md bg-[#FFC24B] text-[#0C1A2B] text-sm font-semibold hover:bg-[#ffd073] disabled:opacity-60"
              >
                Share poster
              </button>
            )}
            <button
              type="button"
              disabled={busy}
              onClick={handleDownloadPng}
              className={`inline-flex items-center min-h-[44px] px-4 py-2 rounded-md text-sm font-semibold disabled:opacity-60 ${
                canNativeFileShare
                  ? 'border border-[#E8F1EF]/25 text-[#E8F1EF] hover:border-[#FFC24B]'
                  : 'bg-[#FFC24B] text-[#0C1A2B] hover:bg-[#ffd073]'
              }`}
            >
              Download PNG
            </button>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-md border border-[#E8F1EF]/25 text-sm text-[#E8F1EF] hover:border-[#FFC24B]"
            >
              {copied ? 'Copied!' : 'Copy link'}
            </button>
          </div>

          {statusMsg && (
            <p role="status" className="text-xs text-[#CFE6E1]">
              {statusMsg}
            </p>
          )}
        </div>

        <WantedPoster
          name={sanitized.name}
          subtitle={traits.title}
          dream={sanitized.dream}
          bountyText={traits.formattedBounty}
          posterizedDataUrl={posterizedPhoto}
        />
      </div>
    </FocusModal>
  )
}
