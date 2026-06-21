import { motion, useReducedMotion } from 'motion/react'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/motion/Reveal'
import { site, aboutText } from '@/content'

/** Hand-drawn marker circle — the signature human touch over a polished base. */
function MarkerCircle() {
  const reduce = useReducedMotion()
  return (
    <svg
      className="pointer-events-none absolute -inset-x-3 -inset-y-2"
      viewBox="0 0 220 70"
      preserveAspectRatio="none"
      aria-hidden
    >
      <motion.path
        d="M14,40 C40,8 180,6 206,30 C214,46 150,62 70,60 C30,58 8,52 16,34"
        fill="none"
        stroke="oklch(0.88 0.2 125)"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.05, 0.7, 0.1, 1], delay: 0.3 }}
      />
    </svg>
  )
}

function Portrait() {
  const reduce = useReducedMotion()
  return (
    <div className="relative mx-auto aspect-square w-full max-w-sm">
      {/* glow */}
      <div
        aria-hidden
        className="absolute inset-6 rounded-full blur-3xl"
        style={{ background: 'var(--grad-brand)', opacity: 0.4 }}
      />
      {/* monogram frame (placeholder for a real cutout portrait) */}
      <div className="relative grid h-full place-items-center overflow-hidden rounded-[2rem] border border-[var(--glass-line)] bg-[oklch(0.18_0.035_282)]">
        <span
          className="font-display text-[clamp(5rem,4rem+8vw,10rem)] font-semibold leading-none"
          style={{
            background: 'var(--grad-brand)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          YO
        </span>
      </div>
      {/* orbiting accent dots (radial, balanced) */}
      {[
        { top: '8%', left: '6%' },
        { bottom: '12%', right: '4%' },
      ].map((pos, i) => (
        <motion.span
          key={i}
          className="absolute size-3 rounded-full bg-accent shadow-[var(--glow-accent)]"
          style={pos}
          animate={reduce ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

export function About() {
  return (
    <Section id="about">
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <Reveal>
          <Portrait />
        </Reveal>

        <div>
          <span aria-hidden className="mb-6 block h-px w-12 bg-accent shadow-[0_0_12px_var(--color-accent)]" />
          <h2 className="font-display text-h2 font-semibold leading-tight text-ink">
            I sweat the{' '}
            <span className="relative inline-block">
              details
              <MarkerCircle />
            </span>{' '}
            so users never have to.
          </h2>
          <p className="mt-6 max-w-md text-lead text-muted">{aboutText}</p>

          <p className="mt-8 font-display text-2xl font-medium text-ink/80" style={{ fontStyle: 'normal' }}>
            — {site.name}
          </p>
        </div>
      </div>
    </Section>
  )
}
