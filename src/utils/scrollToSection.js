import { prefetchSection } from './sectionLoaders'

/**
 * Prefetch a lazy section chunk if needed, scroll it into view (respecting
 * reduced-motion), and move focus for keyboard and screen-reader users.
 */
export function scrollToSection(href, loaderKey, maxAttempts = 25) {
  if (loaderKey) prefetchSection(loaderKey)
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const go = () => {
    const target = document.querySelector(href)
    if (!target) return false
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
    return true
  }
  if (go()) return
  let attempts = 0
  const retry = () => {
    attempts += 1
    if (go() || attempts > maxAttempts) return
    window.setTimeout(retry, 80)
  }
  window.setTimeout(retry, 80)
}
