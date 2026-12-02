export const CATEGORY_ACCENTS = {
  security: {
    label: 'Privacy & Security',
    dot: 'bg-emerald-500',
    text: 'text-emerald-700 dark:text-emerald-300',
    badge: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
    activeBorder: 'border-emerald-500/45 bg-emerald-500/[0.07]',
    glow: 'shadow-[0_0_24px_-8px_rgba(16,185,129,0.35)]',
    hex: '#10b981'
  },
  'ai-ops': {
    label: 'AI & Ops',
    dot: 'bg-indigo-500',
    text: 'text-indigo-700 dark:text-indigo-300',
    badge: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/25',
    activeBorder: 'border-indigo-500/45 bg-indigo-500/[0.07]',
    glow: 'shadow-[0_0_24px_-8px_rgba(99,102,241,0.38)]',
    hex: '#6366f1'
  },
  fullstack: {
    label: 'Full-Stack',
    dot: 'bg-sky-500',
    text: 'text-sky-700 dark:text-sky-300',
    badge: 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25',
    activeBorder: 'border-sky-500/45 bg-sky-500/[0.07]',
    glow: 'shadow-[0_0_24px_-8px_rgba(14,165,233,0.35)]',
    hex: '#0ea5e9'
  },
  vision: {
    label: 'ML & Edge CV',
    dot: 'bg-amber-500',
    text: 'text-amber-700 dark:text-amber-300',
    badge: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25',
    activeBorder: 'border-amber-500/45 bg-amber-500/[0.07]',
    glow: 'shadow-[0_0_24px_-8px_rgba(245,158,11,0.35)]',
    hex: '#f59e0b'
  }
}

export function getAccent(category) {
  return CATEGORY_ACCENTS[category] || CATEGORY_ACCENTS['ai-ops']
}
