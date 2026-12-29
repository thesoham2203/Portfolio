import { useEffect, useState } from 'react'

function getSystemTheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function useTheme() {
  const [explicit, setExplicit] = useState(() => {
    try {
      const saved = window.localStorage.getItem('sp-theme')
      return saved === 'light' || saved === 'dark' ? saved : null
    } catch {
      return null
    }
  })

  const [systemTheme, setSystemTheme] = useState(getSystemTheme)

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e) => setSystemTheme(e.matches ? 'dark' : 'light')
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const theme = explicit || systemTheme

  useEffect(() => {
    const root = document.documentElement
    if (explicit) {
      root.dataset.theme = explicit
    } else {
      root.removeAttribute('data-theme')
    }
  }, [explicit])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setExplicit(next)
    try {
      window.localStorage.setItem('sp-theme', next)
    } catch {
      // Ignore storage errors
    }
  }

  return { theme, isManual: explicit !== null, toggleTheme }
}
