import { Section } from '@/components/ui/Section'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { CountUp } from '@/components/motion/CountUp'
import { stats } from '@/content'

export function Stats() {
  return (
    <Section className="border-y border-[var(--color-line)]">
      <Stagger className="grid grid-cols-2 gap-y-12 md:grid-cols-4">
        {stats.map((s) => (
          <StaggerItem key={s.label} className="text-center">
            <p className="font-display text-[clamp(2.75rem,2rem+3vw,4.5rem)] font-semibold leading-none text-ink">
              <CountUp to={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-3 text-sm uppercase tracking-[0.2em] text-faint">{s.label}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
