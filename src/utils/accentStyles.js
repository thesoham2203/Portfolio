export const CATEGORY_ACCENTS = {
  security: {
    label: 'Privacy & Security',
    sector: 'Vault Sector',
    dot: 'bg-emerald-500',
    text: 'text-emerald-700 dark:text-emerald-300',
    badge: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    activeBorder: 'border-emerald-500/55 bg-emerald-500/[0.08]',
    glow: 'shadow-[0_0_26px_-8px_rgba(16,185,129,0.4)]',
    hex: '#10b981'
  },
  'ai-ops': {
    label: 'AI & Ops',
    sector: 'Citadel AI Ops',
    dot: 'bg-amber-500',
    text: 'text-amber-700 dark:text-amber-300',
    badge: 'bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-500/30',
    activeBorder: 'border-amber-500/55 bg-amber-500/[0.08]',
    glow: 'shadow-[0_0_26px_-8px_rgba(214,163,79,0.42)]',
    hex: '#d6a34f'
  },
  fullstack: {
    label: 'Full-Stack',
    sector: 'Telemetry Pier',
    dot: 'bg-sky-500',
    text: 'text-sky-700 dark:text-sky-300',
    badge: 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/30',
    activeBorder: 'border-sky-500/55 bg-sky-500/[0.08]',
    glow: 'shadow-[0_0_26px_-8px_rgba(56,189,248,0.38)]',
    hex: '#38bdf8'
  },
  vision: {
    label: 'ML & Edge CV',
    sector: 'Edge Harbor',
    dot: 'bg-rose-500',
    text: 'text-rose-700 dark:text-rose-300',
    badge: 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/30',
    activeBorder: 'border-rose-500/55 bg-rose-500/[0.08]',
    glow: 'shadow-[0_0_26px_-8px_rgba(244,63,94,0.38)]',
    hex: '#f43f5e'
  }
}

export function getAccent(category) {
  return CATEGORY_ACCENTS[category] || CATEGORY_ACCENTS['ai-ops']
}
