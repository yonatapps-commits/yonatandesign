import { Suspense, lazy } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Button } from '@/components/ui/Button'
import { heroSub } from '@/content'

const HeroScene = lazy(() => import('@/components/webgl/HeroScene'))

/** Static glow orb shown while the WebGL scene loads / under reduced motion. */
function SceneFallback() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div
        className="size-[min(60vw,560px)] rounded-full blur-2xl"
        style={{ background: 'var(--grad-brand)', opacity: 0.5 }}
      />
    </div>
  )
}

const chips = [
  { label: 'UX Research', top: '14%', left: '12%', d: 0 },
  { label: 'Design Systems', top: '20%', right: '10%', d: 0.4 },
  { label: 'Prototyping', bottom: '24%', left: '8%', d: 0.8 },
  { label: 'Interaction', bottom: '18%', right: '12%', d: 1.2 },
] as const

function Chip({
  label,
  style,
  delay,
  float,
}: {
  label: string
  style: React.CSSProperties
  delay: number
  float: boolean
}) {
  return (
    <motion.div
      className="absolute hidden md:block"
      style={style}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.05, 0.7, 0.1, 1], delay: 0.6 + delay }}
    >
      <motion.span
        className="block rounded-full border border-[var(--glass-line)] bg-[var(--glass-bg)] px-4 py-2 font-display text-sm text-ink backdrop-blur-md"
        animate={float ? { y: [0, -10, 0] } : undefined}
        transition={{ duration: 4 + delay, repeat: Infinity, ease: 'easeInOut' }}
      >
        {label}
      </motion.span>
    </motion.div>
  )
}

export function Hero() {
  const reduce = useReducedMotion()

  return (
    <section id="top" className="relative grid min-h-svh place-items-center overflow-hidden">
      {/* WebGL centerpiece behind the type (atmosphere) */}
      <div className="absolute inset-0 grid place-items-center">
        <div className="h-[min(88vw,780px)] w-[min(88vw,780px)] opacity-100">
          <Suspense fallback={<SceneFallback />}>
            {reduce ? <SceneFallback /> : <HeroScene />}
          </Suspense>
        </div>
      </div>

      {/* orbiting skill chips — radial, balanced across quadrants */}
      {chips.map((c) => {
        const { label, d, ...pos } = c
        return (
          <Chip key={label} label={label} style={pos} delay={d} float={!reduce} />
        )
      })}

      {/* foreground content */}
      <div className="relative z-10 px-6 text-center">
        <motion.h1
          className="font-display text-hero font-semibold leading-[0.9] tracking-tight text-ink drop-shadow-[0_2px_40px_rgba(0,0,0,0.6)]"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.05, 0.7, 0.1, 1] }}
        >
          <span className="block">I design interfaces</span>
          <span className="block">
            people <span className="text-accent">feel.</span>
          </span>
        </motion.h1>

        <motion.p
          className="mx-auto mt-7 max-w-xl text-lead text-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.25 }}
        >
          {heroSub}
        </motion.p>

        <motion.div
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Button size="lg" onClick={() => document.getElementById('work')?.scrollIntoView()}>
            View selected work
          </Button>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.a
        href="#work"
        aria-label="Scroll to work"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-faint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <motion.span
          className="flex h-10 w-6 items-start justify-center rounded-full border border-[var(--color-line-strong)] p-1.5"
          animate={reduce ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="block h-2 w-1 rounded-full bg-accent" />
        </motion.span>
      </motion.a>
    </section>
  )
}
