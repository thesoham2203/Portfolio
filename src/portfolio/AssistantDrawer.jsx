import React, { useEffect, useRef, useState } from 'react'

export default function AssistantDrawer({ isOpen, onClose, activeTrack }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'Ask anything about Soham’s projects, architecture trade-offs, experience, or CV tracks. History stays only in this tab.'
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

  const sendMessage = async (text) => {
    const trimmed = String(text || '').trim().slice(0, 400)
    if (!trimmed || loading) return
    setError('')
    setInput('')

    const nextMessages = [...messages, { role: 'user', content: trimmed }]
    setMessages(nextMessages)
    setLoading(true)

    try {
      const apiHistory = nextMessages.slice(-6).map((m) => ({ role: m.role, content: m.content }))
      const res = await fetch('/api/log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiHistory })
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data.error || 'Could not reach the portfolio assistant right now.')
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
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="assistant-title"
    >
      <button
        type="button"
        aria-label="Close portfolio assistant"
        onClick={onClose}
        className="absolute inset-0 bg-ink/40 backdrop-blur-[2px] animate-backdrop-in"
      />

      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-bench border-l border-line shadow-2xl animate-drawer-in">
        <div className="flex items-center justify-between border-b border-line bg-paper px-5 py-4">
          <div>
            <h2 id="assistant-title" className="text-base font-extrabold text-ink">
              Portfolio Assistant
            </h2>
            <p className="text-xs text-slate">Grounded in Soham's verified dataset · no server logs</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close assistant"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-bench text-ink hover:border-cobalt"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto thin-scroll p-5">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`rounded-lg px-3.5 py-2.5 text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'ml-8 bg-cobalt text-white'
                  : 'mr-6 border border-line bg-paper text-ink'
              }`}
            >
              {msg.content}
            </div>
          ))}

          {loading && (
            <div className="mr-12 rounded-lg border border-line bg-paper px-3.5 py-2.5 text-xs text-slate">
              Checking verified portfolio records...
            </div>
          )}

          {error && (
            <div className="rounded-lg border border-crimson/30 bg-crimson-wash px-3.5 py-2.5 text-xs text-crimson">
              {error}
            </div>
          )}

          {messages.length === 1 && (
            <div className="space-y-2 pt-2">
              <p className="text-xs font-semibold text-slate">Try asking ({activeTrack.shortLabel} lens):</p>
              {activeTrack.starterQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="block w-full rounded-lg border border-line bg-paper px-3 py-2 text-left text-xs font-medium text-ink hover:border-cobalt hover:text-cobalt transition-colors"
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
            sendMessage(input)
          }}
          className="border-t border-line bg-paper p-4"
        >
          <div className="flex items-center gap-2">
            <label htmlFor="assistant-input" className="sr-only">
              Ask a question about Soham's portfolio
            </label>
            <input
              ref={inputRef}
              id="assistant-input"
              type="text"
              value={input}
              maxLength={400}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about a project, skill, or role..."
              className="flex-1 rounded-md border border-line bg-bench px-3 py-2.5 text-sm text-ink placeholder:text-slate/70 focus:border-cobalt focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-md bg-cobalt px-4 py-2.5 text-sm font-semibold text-white hover:bg-cobalt-deep disabled:opacity-45 transition-colors"
            >
              Send
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
