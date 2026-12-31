import { useEffect } from 'react'
import { useAutoAnimate } from '@formkit/auto-animate/react'

/**
 * useAutoAnimate that stays in sync with the OS reduced-motion setting.
 * The library only checks the preference at registration; this keeps
 * setEnabled up to date on change events after mount.
 */
export function useAutoAnimateReducedMotion(options) {
  const [ref, setEnabled] = useAutoAnimate(options)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => setEnabled(!mq.matches)
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [setEnabled])

  return [ref]
}
