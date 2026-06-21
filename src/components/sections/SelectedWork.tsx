import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { Container, SectionHead } from '@/components/ui/Section'
import { ProjectMockup } from '@/components/sections/work/ProjectMockup'
import { projects, type Project } from '@/content'

function ProjectCard({
  project,
  i,
  total,
  progress,
}: {
  project: Project
  i: number
  total: number
  progress: MotionValue<number>
}) {
  // sticky-stack: earlier cards recede via scale only (stay opaque) as later
  // cards scroll over them — only the front card carries full elevation.
  const targetScale = 1 - (total - 1 - i) * 0.045
  const scale = useTransform(progress, [i / total, 1], [1, targetScale])
  // only the front (un-scaled) card carries full glow; receding cards dim
  const glowOpacity = useTransform(scale, [targetScale, 1], [0.06, 0.3])
  const accent = `oklch(0.85 0.18 ${project.hue})`
  const flip = i % 2 === 1

  return (
    <div className="sticky top-0 flex h-svh items-center justify-center px-6">
      <motion.article
        style={{ scale, top: `calc(${i * 1.6}rem - 3rem)` }}
        className="relative grid w-full max-w-5xl gap-8 overflow-hidden rounded-[2rem] border border-[var(--glass-line)] bg-[oklch(0.19_0.035_282)] p-7 md:grid-cols-2 md:p-10"
      >
        {/* per-project hue glow — dims as the card recedes in the stack */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full blur-3xl"
          style={{ background: `oklch(0.55 0.2 ${project.hue})`, opacity: glowOpacity }}
        />

        {/* meta */}
        <div className={`relative flex flex-col justify-center ${flip ? 'md:order-2' : ''}`}>
          <span className="font-display text-sm font-medium tracking-[0.3em]" style={{ color: accent }}>
            {project.index} — {project.year}
          </span>
          <h3 className="mt-4 font-display text-h3 font-semibold leading-tight text-ink">
            {project.title}
          </h3>
          <p className="mt-3 max-w-sm text-lead text-muted">{project.tagline}</p>

          <div className="mt-7 flex items-end gap-6">
            <div>
              <p className="font-display text-3xl font-semibold text-ink">{project.metric.value}</p>
              <p className="text-xs uppercase tracking-wider text-faint">{project.metric.label}</p>
            </div>
            <div className="h-10 w-px bg-[var(--color-line)]" />
            <div>
              <p className="text-sm text-muted">{project.role}</p>
              <p className="text-xs uppercase tracking-wider text-faint">role</p>
            </div>
          </div>
        </div>

        {/* bespoke mockup */}
        <div className={`relative flex items-center ${flip ? 'md:order-1' : ''}`}>
          <ProjectMockup id={project.id} hue={project.hue} />
        </div>
      </motion.article>
    </div>
  )
}

export function SelectedWork() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })

  return (
    <section id="work" ref={ref} className="relative">
      <Container>
        <div className="pt-[clamp(5rem,3rem+8vw,9rem)]">
          <SectionHead
            kicker="Selected work"
            title={
              <>
                Four products,
                <br /> one obsession with craft.
              </>
            }
            sub="Scroll through the work — each card is a real product story."
          />
        </div>
      </Container>

      <div className="relative mt-8">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} i={i} total={projects.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  )
}
