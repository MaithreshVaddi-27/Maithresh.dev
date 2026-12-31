// Pointer-follow card reveal glow (fine pointers only, reduced-motion safe).
// Preserves the native OS cursor everywhere (I-beam text selection, pointer,
// resize, not-allowed) and throttles rect reads to one per animation frame.
export function initPointerEffects() {
  if (typeof window === 'undefined') return () => {}
  const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)')
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  if (!finePointer.matches || reducedMotion.matches) return () => {}

  let rafId = 0
  let pendingEvent = null

  const apply = () => {
    rafId = 0
    const e = pendingEvent
    pendingEvent = null
    if (!e || reducedMotion.matches) return
    const target = e.target instanceof Element ? e.target : null
    const card = target?.closest('.system-row, .ledger-entry')
    if (!card) return
    const rect = card.getBoundingClientRect()
    card.style.setProperty('--mx', `${Math.round(e.clientX - rect.left)}px`)
    card.style.setProperty('--my', `${Math.round(e.clientY - rect.top)}px`)
  }

  const onPointerMove = (e) => {
    pendingEvent = e
    if (!rafId) rafId = window.requestAnimationFrame(apply)
  }

  const cleanup = () => {
    if (rafId) window.cancelAnimationFrame(rafId)
    rafId = 0
    pendingEvent = null
    document.removeEventListener('pointermove', onPointerMove)
    reducedMotion.removeEventListener('change', onMotionChange)
  }

  const onMotionChange = () => {
    if (reducedMotion.matches) cleanup()
  }

  document.addEventListener('pointermove', onPointerMove, { passive: true })
  reducedMotion.addEventListener('change', onMotionChange)
  return cleanup
}
