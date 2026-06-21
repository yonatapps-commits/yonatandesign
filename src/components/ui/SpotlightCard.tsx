import { useRef, type ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'
import { cn } from '@/lib/cn'

/**
 * Cursor-follow spotlight (adapted from React Bits `spotlight-card`).
 * Refactored to write CSS vars on a ref instead of React state — no
 * re-render per pointer move (animation-performance.md). Tokenized to accent.
 */
export function SpotlightCard({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el || reduce || e.pointerType === 'touch') return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerEnter={(e) => {
        if (!reduce && e.pointerType !== 'touch') ref.current?.style.setProperty('--spot', '0.7')
      }}
      onPointerLeave={() => ref.current?.style.setProperty('--spot', '0')}
      style={{ '--spot': 0 } as React.CSSProperties}
      className={cn('group relative overflow-hidden', className)}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: 'var(--spot)',
          background:
            'radial-gradient(360px circle at var(--mx) var(--my), oklch(0.88 0.2 125 / 0.16), transparent 65%)',
        }}
      />
      {children}
    </div>
  )
}
