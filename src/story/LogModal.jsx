import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import FocusModal from './FocusModal'

const STARTERS = [
  'How does PolicyVault Nexus avoid storing plaintext?',
  'What did Soham build at AARESS Enterprises?',
  'Tell me about SIH 2024 and SURAKSHA.',
  'Is Soham open to full-time engineering roles?'
]

export default function LogModal({
  open,
  onClose,
  messages,
  onUpdateMessages
}) {
  const [draft, setDraft] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [failedPrompt, setFailedPrompt] = useState('')
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const sendQuestion = async (rawText) => {
    const question = String(rawText || '').trim().slice(0, 400)
    if (!question || loading) return

    setErrorMsg('')
    setFailedPrompt('')
    const requestHistory = [...messages, { role: 'user', content: question }]
    setLoading(true)

    try {
      const res = await fetch('/api/log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: requestHistory.slice(-6) })
      })

      const contentType = res.headers.get('content-type') || ''
      const data = contentType.includes('application/json')
        ? await res.json().catch(() => null)
        : null

      if (!res.ok) {
        setFailedPrompt(question)
        setErrorMsg(
          data?.error ||
            'The Portfolio Assistant could not answer right now. Open /resume for the full portfolio.'
        )
        return
      }

      if (typeof data?.reply === 'string' && data.reply.trim()) {
        onUpdateMessages([...requestHistory, { role: 'assistant', content: data.reply.trim() }])
        setDraft('')
      } else {
        setFailedPrompt(question)
        setErrorMsg(
          'The Portfolio Assistant endpoint is unavailable here. Open /resume for the full portfolio.'
        )
      }
    } catch {
      setFailedPrompt(question)
      setErrorMsg('Network error reaching the Portfolio Assistant. Open /resume anytime.')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    sendQuestion(draft)
  }

  return (
    <FocusModal open={open} onClose={onClose} title="Portfolio Assistant">
      <div className="sticky top-0 z-10 bg-[#0C1A2B] border-b border-[#E8F1EF]/15 px-5 py-4 flex items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-xl sm:text-2xl font-display text-[#E8F1EF]">Portfolio Assistant</h3>
            <span className="px-2 py-0.5 rounded border border-[#FFC24B]/40 bg-[#12243A] text-xs font-medium text-[#FFC24B]">
              AI · Public portfolio only
            </span>
          </div>
          <p className="text-xs text-[#B6CBC6]">
            An AI answers strictly from Soham&rsquo;s public portfolio data. History stays in this browser tab only and is not stored.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {messages.length > 0 && (
            <button
              type="button"
              onClick={() => {
                onUpdateMessages([])
                setErrorMsg('')
                setFailedPrompt('')
              }}
              className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-md border border-[#E8F1EF]/20 text-xs text-[#B6CBC6] hover:text-[#E8F1EF] hover:border-[#FFC24B]"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Portfolio Assistant"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-3 rounded-md border border-[#E8F1EF]/25 text-sm text-[#E8F1EF] hover:border-[#FFC24B]"
          >
            Close
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-4">
        {messages.length === 0 ? (
          <div className="space-y-2.5">
            <p className="text-sm text-[#B6CBC6]">
              Ask about Soham&rsquo;s projects, security architecture, experience, or availability:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {STARTERS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendQuestion(q)}
                  className="min-h-[44px] text-left rounded-lg border border-[#E8F1EF]/20 bg-[#12243A] px-3.5 py-2.5 text-xs sm:text-sm text-[#E8F1EF] hover:border-[#FFC24B] hover:text-[#FFC24B] transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div
            aria-live="polite"
            className="space-y-3 max-h-[42svh] overflow-y-auto pr-1"
          >
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`rounded-lg p-3.5 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'ml-6 bg-[#162C46] border border-[#FFC24B]/30 text-[#E8F1EF]'
                    : 'mr-6 bg-[#12243A] border border-[#E8F1EF]/15 text-[#CFE6E1]'
                }`}
              >
                <span className="block text-[11px] font-semibold uppercase tracking-wider mb-1 text-[#FFC24B]">
                  {msg.role === 'user' ? 'You' : 'Portfolio Assistant'}
                </span>
                <p className="whitespace-pre-wrap break-words">{msg.content}</p>
              </div>
            ))}
            {loading && (
              <div className="mr-6 rounded-lg p-3.5 bg-[#12243A] border border-[#E8F1EF]/15 text-sm text-[#B6CBC6]">
                Checking the portfolio...
              </div>
            )}
            <div ref={endRef} />
          </div>
        )}

        {errorMsg && (
          <div
            role="status"
            className="rounded-lg border border-[#F6B38A]/45 bg-[#2A1B24] p-3 text-xs sm:text-sm text-[#F6B38A] flex flex-wrap items-center justify-between gap-2"
          >
            <span>{errorMsg}</span>
            <div className="flex flex-wrap items-center gap-2">
              {failedPrompt && (
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => sendQuestion(failedPrompt)}
                  className="inline-flex items-center min-h-[44px] px-3 rounded border border-[#F6B38A]/50 text-[#F6B38A] hover:border-[#FFC24B] hover:text-[#FFC24B] font-semibold text-xs"
                >
                  Retry
                </button>
              )}
              <Link
                to="/resume"
                onClick={onClose}
                className="inline-flex items-center min-h-[44px] px-3 rounded bg-[#FFC24B] text-[#0C1A2B] font-semibold text-xs"
              >
                Open Resume view
              </Link>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-2 pt-2 border-t border-[#E8F1EF]/15">
          <div className="flex items-baseline justify-between text-xs text-[#B6CBC6]">
            <label htmlFor="log-question-input">Ask a question about Soham&rsquo;s portfolio</label>
            <span className="tabular-nums">{draft.length}/400</span>
          </div>
          <div className="flex gap-2">
            <input
              id="log-question-input"
              type="text"
              maxLength={400}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="e.g. What stack powers PolicyVault Nexus?"
              className="flex-1 min-h-[44px] rounded-md border border-[#E8F1EF]/25 bg-[#12243A] px-3.5 py-2 text-sm sm:text-base text-[#E8F1EF] placeholder:text-[#B6CBC6]/80"
            />
            <button
              type="submit"
              disabled={loading || !draft.trim()}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-md bg-[#FFC24B] text-[#0C1A2B] text-sm font-semibold hover:bg-[#ffd073] disabled:opacity-50 shrink-0"
            >
              Ask
            </button>
          </div>
        </form>
      </div>
    </FocusModal>
  )
}
