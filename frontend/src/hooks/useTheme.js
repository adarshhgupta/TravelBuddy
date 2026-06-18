import { useState, useEffect } from 'react'

/**
 * Hook to manage light/dark theme with localStorage persistence.
 * Applies the 'dark' class to <html> element as Tailwind's class strategy requires.
 */
export function useTheme() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false
    const saved = localStorage.getItem('tb-theme')
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
      localStorage.setItem('tb-theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('tb-theme', 'light')
    }
  }, [isDark])

  const toggle = () => setIsDark(prev => !prev)

  return { isDark, toggle }
}
