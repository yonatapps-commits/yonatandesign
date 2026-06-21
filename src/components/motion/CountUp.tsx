import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'

/**
 * Scroll-triggered number count-up. Drives the value imperatively and writes to
 * the DOM ref — never per-frame React state (no re-render storm).
 */
export function CountUp({
  to,
  suffix = '',
  duration = 1.6,
  className,
}: {
  to: number
  suffix?: string
  duration?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-15%' })
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!inView) {
      el.textContent = `0${suffix}`
      return
    }
    if (reduce) {
      el.textContent = `${to}${suffix}`
      return
    }
    const controls = animate(0, to, {
      duration,
      ease: [0.05, 0.7, 0.1, 1],
      onUpdate: (v) => {
        el.textContent = `${Math.round(v)}${suffix}`
      },
    })
    return () => controls.stop()
  }, [inView, to, suffix, duration, reduce])

  return <span ref={ref} className={className}>{`0${suffix}`}</span>
}
