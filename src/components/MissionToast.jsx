import React from 'react'
import { Icon } from './Icons'

export default function MissionToast({ toast, onDismiss }) {
  if (!toast) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-16 right-4 z-40 max-w-sm w-[calc(100vw-2rem)] rounded-xl border border-amber-500/55 bg-[#0b0e18]/95 text-[#f5f0e6] shadow-2xl p-4 backdrop-blur-md transition-all"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-amber-400">
            <Icon name="trophy" className="w-3.5 h-3.5 shrink-0" />
            <span>{toast.eyebrow}</span>
          </div>
          <div className="text-sm font-display font-bold text-white leading-snug">
            {toast.title}
          </div>
          <p className="text-xs text-slate-300 leading-snug">{toast.detail}</p>
        </div>

        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="p-1 rounded text-slate-400 hover:text-white shrink-0"
        >
          <Icon name="close" className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}
