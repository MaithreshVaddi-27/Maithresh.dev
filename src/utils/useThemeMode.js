import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'maithresh-theme'

function getSystemMode() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'dark'
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function getSavedMode() {
  if (typeof window === 'undefined') return null
  try {
    const val = window.localStorage.getItem(STORAGE_KEY)
    return val === 'light' || val === 'dark' ? val : null
  } catch {
    return null
  }
}

function applyModeToDom(mode) {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.dataset.theme = mode
  root.style.colorScheme = mode
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) {
    meta.setAttribute('content', mode === 'light' ? '#f7f4ee' : '#0b0d11')
  }
}

/**
 * Suppress every CSS transition for the single frame of a theme swap so colors
 * snap together cleanly instead of smearing across staggered durations.
 * Uses a static stylesheet class (no runtime <style> element injection).
 */
function withSuppressedTransitions(run) {
  if (typeof document === 'undefined') {
    run()
    return
  }
  const root = document.documentElement
  root.classList.add('theme-switching')
  run()
  // Force synchronous style flush so the new theme resolves under the override.
  void document.body?.offsetHeight
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => root.classList.remove('theme-switching'))
  })
}

/**
 * Adaptive Light/Dark mode hook: defaults to OS `prefers-color-scheme` and
 * tracks OS changes live until the visitor explicitly chooses a theme.
 */
export function useThemeMode() {
  const [mode, setModeState] = useState(() => {
    if (typeof document !== 'undefined') {
      const preset = document.documentElement.dataset.theme
      if (preset === 'light' || preset === 'dark') return preset
    }
    return getSavedMode() ?? getSystemMode()
  })

  useEffect(() => {
    applyModeToDom(mode)
  }, [mode])

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined
    const mq = window.matchMedia('(prefers-color-scheme: light)')
    const onChange = (e) => {
      if (getSavedMode() === null) {
        const next = e.matches ? 'light' : 'dark'
        withSuppressedTransitions(() => {
          applyModeToDom(next)
          setModeState(next)
        })
      }
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const toggleMode = useCallback(() => {
    withSuppressedTransitions(() => {
      setModeState((prev) => {
        const next = prev === 'light' ? 'dark' : 'light'
        try {
          window.localStorage.setItem(STORAGE_KEY, next)
        } catch {
          // Storage unavailable; state still updates cleanly.
        }
        applyModeToDom(next)
        return next
      })
    })
  }, [])

  return { mode, toggleMode }
}
