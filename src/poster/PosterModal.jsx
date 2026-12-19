import React, { useEffect, useMemo, useState } from 'react'
import FocusModal from '../story/FocusModal'
import WantedPoster from './WantedPoster'
import { POSTER_EDITIONS, computePosterTraits } from './posterHash'
import { processPhotoFile, renderPosterPngBlob } from './renderPosterPng'
import { encodePosterCode, sanitizePosterPayload } from './sanitize'

const DREAM_PRESETS = [
  'Keep what matters safe',
  'Ship systems people trust',
  'Map uncharted backends',
  'Build calm software'
]

const PHOTO_FINISHES = [
  { id: 'duotone', label: 'Duotone' },
  { id: 'engraving', label: 'Woodcut' },
  { id: 'natural', label: 'Natural' }
]

export default function PosterModal({ open, onClose }) {
  const [rawName, setRawName] = useState('')
  const [rawDream, setRawDream] = useState('')
  const [edition, setEdition] = useState('glass')
  const [photoFile, setPhotoFile] = useState(null)
  const [photoFinish, setPhotoFinish] = useState('duotone')
  const [posterizedPhoto, setPosterizedPhoto] = useState(null)
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState(false)
  const [statusMsg, setStatusMsg] = useState('')

  const [photoError, setPhotoError] = useState('')

  const sanitized = useMemo(
    () => sanitizePosterPayload(rawName, rawDream, edition),
    [rawName, rawDream, edition]
  )
  const nameTrimmed = rawName.trim()
  const dreamTrimmed = rawDream.trim()
  const nameStripped = Boolean(nameTrimmed) && nameTrimmed !== sanitized.name
  const dreamStripped = Boolean(dreamTrimmed) && dreamTrimmed !== sanitized.dream
  const traits = useMemo(
    () => computePosterTraits(sanitized.name, sanitized.dream),
    [sanitized.name, sanitized.dream]
  )
  const shareUrl = useMemo(() => {
    const code = encodePosterCode(sanitized.name, sanitized.dream, sanitized.edition)
    const origin =
      typeof window !== 'undefined' ? window.location.origin : 'https://thesoham2203.vercel.app'
    return `${origin}/p/${code}`
  }, [sanitized.name, sanitized.dream, sanitized.edition])

  useEffect(() => {
    if (!photoFile) {
      setPosterizedPhoto(null)
      setPhotoError('')
      return undefined
    }
    let active = true
    setPhotoError('')
    processPhotoFile(photoFile, photoFinish)
      .then((url) => {
        if (!active) return
        if (url) {
          setPosterizedPhoto(url)
        } else {
          setPosterizedPhoto(null)
          setPhotoError('Unsupported or unreadable image file. Try a PNG or JPEG portrait.')
        }
      })
      .catch(() => {
        if (!active) return
        setPosterizedPhoto(null)
        setPhotoError('Could not decode that image locally. Try another PNG or JPEG file.')
      })
    return () => {
      active = false
    }
  }, [photoFile, photoFinish])

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setPhotoFile(file)
  }

  const handleDownloadPng = async () => {
    setBusy(true)
    setStatusMsg('')
    try {
      const blob = await renderPosterPngBlob({
        name: sanitized.name,
        title: traits.title,
        dream: sanitized.dream,
        serial: traits.serial,
        edition: sanitized.edition,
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
        serial: traits.serial,
        edition: sanitized.edition,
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
            <div className="flex items-baseline justify-between text-sm">
              <label htmlFor="poster-name" className="font-medium text-[#E8F1EF]">
                Name
              </label>
              <span className="text-xs text-[#B6CBC6] tabular-nums">{rawName.length}/24</span>
            </div>
            <input
              id="poster-name"
              type="text"
              maxLength={24}
              value={rawName}
              onChange={(e) => setRawName(e.target.value)}
              placeholder="Wayfarer"
              className="w-full min-h-[44px] rounded-md border border-[#E8F1EF]/25 bg-[#12243A] px-3.5 py-2 text-base text-[#E8F1EF] placeholder:text-[#B6CBC6]/80"
            />
            {nameStripped && (
              <p role="status" className="text-xs text-[#F6B38A]">
                Unsupported punctuation is omitted on the poster ({sanitized.name}).
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <div className="flex items-baseline justify-between text-sm">
              <label htmlFor="poster-dream" className="font-medium text-[#E8F1EF]">
                What you are building or chasing
              </label>
              <span className="text-xs text-[#B6CBC6] tabular-nums">{rawDream.length}/40</span>
            </div>
            <input
              id="poster-dream"
              type="text"
              maxLength={40}
              value={rawDream}
              onChange={(e) => setRawDream(e.target.value)}
              placeholder="To build something worth trusting"
              className="w-full min-h-[44px] rounded-md border border-[#E8F1EF]/25 bg-[#12243A] px-3.5 py-2 text-base text-[#E8F1EF] placeholder:text-[#B6CBC6]/80"
            />
            {dreamStripped && (
              <p role="status" className="text-xs text-[#F6B38A]">
                Unsupported punctuation is omitted on the poster ({sanitized.dream}).
              </p>
            )}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {DREAM_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setRawDream(preset)}
                  className="min-h-[44px] px-3 py-1.5 rounded border border-[#E8F1EF]/20 bg-[#12243A] text-xs text-[#CFE6E1] hover:border-[#FFC24B] hover:text-[#FFC24B] transition-colors"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {/* Paper Edition selector */}
          <div className="space-y-1.5">
            <span className="block text-sm font-medium text-[#E8F1EF]">Paper edition</span>
            <div className="grid grid-cols-3 gap-2">
              {Object.values(POSTER_EDITIONS).map((ed) => {
                const active = edition === ed.id
                return (
                  <button
                    key={ed.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setEdition(ed.id)}
                    className={`min-h-[44px] px-2.5 py-2 rounded-md border text-xs font-medium flex items-center justify-center gap-1.5 transition-colors ${
                      active
                        ? 'border-[#FFC24B] bg-[#162C46] text-[#FFC24B]'
                        : 'border-[#E8F1EF]/20 bg-[#12243A] text-[#E8F1EF]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="w-3 h-3 rounded-full border border-[#E8F1EF]/40 shrink-0"
                      style={{ backgroundColor: ed.paper }}
                    />
                    <span className="truncate">{ed.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="space-y-2">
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
              {photoError && (
              <p role="status" className="text-xs text-[#F6B38A]">
                {photoError}
              </p>
            )}

            {photoFile && !photoError && (
                <button
                  type="button"
                  onClick={() => {
                    setPhotoFile(null)
                    setPosterizedPhoto(null)
                  }}
                  className="min-h-[44px] px-3 text-xs text-[#F6B38A] underline"
                >
                  Clear photo
                </button>
              )}
            </div>

            {photoError && (
              <p role="status" className="text-xs text-[#F6B38A]">
                {photoError}
              </p>
            )}

            {photoFile && !photoError && (
              <div className="flex flex-wrap gap-2 pt-1">
                {PHOTO_FINISHES.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={photoFinish === f.id}
                    onClick={() => setPhotoFinish(f.id)}
                    className={`min-h-[44px] px-3 py-1.5 rounded border text-xs font-medium ${
                      photoFinish === f.id
                        ? 'border-[#FFC24B] bg-[#162C46] text-[#FFC24B]'
                        : 'border-[#E8F1EF]/20 bg-[#12243A] text-[#B6CBC6]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            )}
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

        <div className="order-first md:order-last">
          <WantedPoster
            name={sanitized.name}
            subtitle={traits.title}
            dream={sanitized.dream}
            serial={traits.serial}
            edition={sanitized.edition}
            posterizedDataUrl={posterizedPhoto}
          />
        </div>
      </div>
    </FocusModal>
  )
}
