import { useEffect, type ReactNode } from 'react'
import Lenis from 'lenis'
import { useReducedMotion } from 'motion/react'

/**
 * Inertial smooth scroll (Lenis). Scroll-driven effects ride on it.
 * Disabled under prefers-reduced-motion so native/keyboard scroll stays intact.
 * Exposes the instance on window for GSAP ScrollTrigger sync if needed.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 3), // ease-out cubic
      smoothWheel: true,
    })
    window.__lenis = lenis

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    // route in-page anchor clicks through Lenis (offset clears the fixed nav)
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement)?.closest?.('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href')!.slice(1)
      const target = id === 'top' ? 0 : document.getElementById(id)
      if (id !== 'top' && !target) return
      e.preventDefault()
      lenis.scrollTo(target as HTMLElement | number, { offset: id === 'top' ? 0 : -72 })
    }
    document.addEventListener('click', onClick)

    return () => {
      cancelAnimationFrame(rafId)
      document.removeEventListener('click', onClick)
      lenis.destroy()
      delete window.__lenis
    }
  }, [reduce])

  return <>{children}</>
}
