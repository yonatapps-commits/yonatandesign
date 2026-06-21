import { Section, SectionHead } from '@/components/ui/Section'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { SpotlightCard } from '@/components/ui/SpotlightCard'

/* ── mini-visuals (one bespoke scene per tile) ───────────────────── */

function ResearchViz() {
  return (
    <div className="flex items-end gap-3">
      <div className="space-y-2">
        {['Onboarding felt slow', 'I lost my place', 'Where do I tap?'].map((q, i) => (
          <div
            key={q}
            className="rounded-2xl rounded-bl-sm border border-[var(--color-line)] bg-white/[0.04] px-3 py-2 text-xs text-muted"
            style={{ marginLeft: i * 14 }}
          >
            “{q}”
          </div>
        ))}
      </div>
      <div className="flex -space-x-2">
        {[125, 240, 295].map((h) => (
          <span
            key={h}
            className="size-8 rounded-full border-2 border-[oklch(0.19_0.035_282)]"
            style={{ background: `oklch(0.6 0.16 ${h})` }}
          />
        ))}
      </div>
    </div>
  )
}

function SystemsViz() {
  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        {[125, 160, 240, 295].map((h) => (
          <span key={h} className="h-8 flex-1 rounded-md" style={{ background: `oklch(0.7 0.16 ${h})` }} />
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {['Button', 'Card', 'Field', 'Tabs', 'Modal'].map((c) => (
          <span
            key={c}
            className="rounded-full border border-[var(--color-line)] bg-white/[0.03] px-3 py-1 text-[11px] text-muted"
          >
            {c}
          </span>
        ))}
      </div>
    </div>
  )
}

function PrototypeViz() {
  return (
    <svg viewBox="0 0 200 90" className="w-full">
      {[
        [20, 45],
        [95, 22],
        [95, 68],
        [170, 45],
      ].map(([x, y], i) => (
        <g key={i}>
          <rect
            x={x - 16}
            y={y - 12}
            width="32"
            height="24"
            rx="6"
            fill="oklch(0.25 0.04 284)"
            stroke="var(--color-line-strong)"
          />
        </g>
      ))}
      {[
        [36, 45, 79, 22],
        [36, 45, 79, 68],
        [111, 22, 154, 45],
        [111, 68, 154, 45],
      ].map(([x1, y1, x2, y2], i) => (
        <path
          key={i}
          d={`M${x1},${y1} C${(x1 + x2) / 2},${y1} ${(x1 + x2) / 2},${y2} ${x2},${y2}`}
          fill="none"
          stroke="oklch(0.88 0.2 125)"
          strokeWidth="1.5"
          strokeOpacity="0.7"
        />
      ))}
    </svg>
  )
}

function CraftViz() {
  return (
    <div className="flex items-center gap-4">
      <div className="grid grid-cols-4 gap-1">
        {Array.from({ length: 16 }).map((_, i) => (
          <span
            key={i}
            className="size-3 rounded-[3px]"
            style={{
              background: i % 5 === 0 ? 'oklch(0.88 0.2 125)' : 'oklch(1 0 0 / 0.08)',
            }}
          />
        ))}
      </div>
      <div className="font-display text-4xl font-semibold text-ink">
        10<span className="text-accent">%</span>
      </div>
    </div>
  )
}

type Tile = { title: string; body: string; viz: React.ReactNode; span: string }
const tiles: Tile[] = [
  { title: 'Research', body: 'Talk to real users before pixels.', viz: <ResearchViz />, span: 'md:col-span-4' },
  { title: 'Systems', body: 'Components that scale, tokens that hold.', viz: <SystemsViz />, span: 'md:col-span-2' },
  { title: 'Prototyping', body: 'Test the motion, not just the screen.', viz: <PrototypeViz />, span: 'md:col-span-2' },
  { title: 'Craft', body: 'The last 10% nobody sees, everyone feels.', viz: <CraftViz />, span: 'md:col-span-4' },
]

export function Approach() {
  return (
    <Section id="approach">
      <SectionHead
        kicker="How I work"
        title={
          <>
            Process is the <span className="text-accent">product.</span>
          </>
        }
        sub="Four habits behind every screen I ship."
      />

      <Stagger className="mt-14 grid gap-4 md:grid-cols-6">
        {tiles.map((t) => (
          <StaggerItem key={t.title} className={t.span}>
            <SpotlightCard className="flex h-full flex-col justify-between gap-8 rounded-3xl border border-[var(--glass-line)] bg-[oklch(0.19_0.035_282)] p-7 transition-colors hover:border-[var(--color-line-strong)]">
              <div className="min-h-[96px]">{t.viz}</div>
              <div>
                <h3 className="font-display text-h3 font-semibold text-ink">{t.title}</h3>
                <p className="mt-1.5 text-muted">{t.body}</p>
              </div>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
