import { type ReactNode } from 'react'
import { cn } from '@/lib/cn'

/** Page-width container: sane max-width + consistent gutter. */
export function Container({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn('mx-auto w-full max-w-[1240px] px-6 md:px-10', className)}>
      {children}
    </div>
  )
}

type SectionProps = {
  children: ReactNode
  id?: string
  className?: string
  /** drop the default container (for full-bleed scroll sections) */
  bleed?: boolean
}

/** Section with consistent vertical rhythm (fluid padding). */
export function Section({ children, id, className, bleed = false }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'relative py-[clamp(5rem,3rem+8vw,9rem)]',
        className,
      )}
    >
      {bleed ? children : <Container>{children}</Container>}
    </section>
  )
}

type SectionHeadProps = {
  /** small accent word folded into the heading idea (not a chip eyebrow) */
  kicker?: string
  title: ReactNode
  sub?: ReactNode
  className?: string
}

/**
 * Centered section intro: accent rule → heading → tight sub.
 * NOT a bordered chip eyebrow (anti-pattern).
 */
export function SectionHead({ kicker, title, sub, className }: SectionHeadProps) {
  return (
    <div className={cn('mx-auto max-w-2xl text-center', className)}>
      <span
        aria-hidden
        className="mx-auto mb-6 block h-px w-12 bg-accent shadow-[0_0_12px_var(--color-accent)]"
      />
      {kicker && (
        <p className="mb-3 font-display text-sm font-medium uppercase tracking-[0.2em] text-accent">
          {kicker}
        </p>
      )}
      <h2 className="text-h2 text-balance text-ink">{title}</h2>
      {sub && <p className="mt-3 text-lead text-muted">{sub}</p>}
    </div>
  )
}
