import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

export function CvsDrawer({ isOpen, onClose, owner }) {
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-labelledby="cvs-drawer-title">
      <button type="button" aria-label="Close CVs drawer" onClick={onClose} className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
      <div className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-rule bg-surface shadow-2xl animate-drawer-slide">
        <div className="flex items-center justify-between border-b border-rule px-5 py-4">
          <div>
            <h2 id="cvs-drawer-title" className="font-display text-xl font-normal text-ink">
              CV downloads
            </h2>
            <p className="text-xs text-muted">Updated master + 5 role-specific PDFs</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="inline-flex h-9 w-9 items-center justify-center rounded border border-rule bg-ground text-ink hover:border-accent"
          >
            ×
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto quiet-scroll p-5">
          {owner.cvTracks.map((track) => (
            <div key={track.id} className="rounded-md border border-rule bg-ground p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-ink">{track.label}</h3>
                <span className="font-mono text-[10.5px] text-muted">PDF</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted">{track.bestFor}</p>
              <a
                href={track.pdfUrl}
                download
                className="mt-3 inline-flex min-h-[36px] items-center rounded border border-accent bg-accent px-3.5 py-1.5 text-xs font-semibold text-accent-ink hover:opacity-90"
              >
                Download {track.shortLabel}
              </a>
            </div>
          ))}

          <div className="rounded-md border border-rule bg-subtle p-4 text-xs">
            <p className="font-semibold text-ink">Prefer zero-JavaScript HTML?</p>
            <p className="mt-1 text-muted">Open the prerendered static resume for fast print or reader access.</p>
            <Link
              to="/resume"
              onClick={onClose}
              className="mt-2.5 inline-block font-semibold text-accent hover:underline"
            >
              Open /resume
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export function AskDrawer({ isOpen, onClose, starterQuestions }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'Ask about Soham’s repos, verified metrics (including MarketLens Vol negative results), experience, or CV tracks. History stays in this tab only.'
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const inputRef = useRef(null)
  const endRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return
    const timer = setTimeout(() => inputRef.current?.focus(), 60)
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, onClose])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  if (!isOpen) return null

  const send = async (text) => {
    const trimmed = String(text || '').trim().slice(0, 400)
    if (!trimmed || loading) return
    setError('')
    setInput('')

    const next = [...messages, { role: 'user', content: trimmed }]
    setMessages(next)
    setLoading(true)

    try {
      const apiHistory = next.slice(-6).map((m) => ({ role: m.role, content: m.content }))
      const res = await fetch('/api/log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiHistory })
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data.error || 'Could not reach the assistant right now.')
      } else {
        setMessages((prev) => [...prev, { role: 'assistant', content: data.reply || 'No reply returned.' }])
      }
    } catch {
      setError('Network error while contacting /api/log. Try again shortly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-labelledby="ask-drawer-title">
      <button type="button" aria-label="Close assistant" onClick={onClose} className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
      <div className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-rule bg-surface shadow-2xl animate-drawer-slide">
        <div className="flex items-center justify-between border-b border-rule px-5 py-4">
          <div>
            <h2 id="ask-drawer-title" className="font-display text-xl font-normal text-ink">
              Portfolio Assistant
            </h2>
            <p className="text-xs text-muted">Grounded in verified dataset · no server logs</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="inline-flex h-9 w-9 items-center justify-center rounded border border-rule bg-ground text-ink hover:border-accent"
          >
            ×
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto quiet-scroll p-5">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`rounded-md px-3.5 py-2.5 text-sm leading-relaxed ${
                m.role === 'user'
                  ? 'ml-8 bg-accent text-accent-ink'
                  : 'mr-6 border border-rule bg-ground text-ink'
              }`}
            >
              {m.content}
            </div>
          ))}
          {loading && (
            <p className="mr-12 rounded-md border border-rule bg-ground px-3.5 py-2 text-xs text-muted">
              Checking verified records...
            </p>
          )}
          {error && (
            <p className="rounded-md border border-diffbad/35 bg-diffbad-wash px-3.5 py-2 text-xs text-diffbad">
              {error}
            </p>
          )}
          {messages.length === 1 && starterQuestions?.length > 0 && (
            <div className="space-y-1.5 pt-2">
              <p className="text-xs font-semibold text-muted">Suggested questions</p>
              {starterQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => send(q)}
                  className="block w-full rounded border border-rule bg-ground px-3 py-2 text-left text-xs text-ink hover:border-accent hover:text-accent transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          )}
          <div ref={endRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            send(input)
          }}
          className="border-t border-rule bg-ground p-4"
        >
          <div className="flex gap-2">
            <label htmlFor="ask-input" className="sr-only">
              Ask a question
            </label>
            <input
              ref={inputRef}
              id="ask-input"
              type="text"
              maxLength={400}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about a project or role..."
              className="flex-1 rounded border border-rule bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded border border-accent bg-accent px-4 py-2 text-sm font-semibold text-accent-ink disabled:opacity-45"
            >
              Send
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
