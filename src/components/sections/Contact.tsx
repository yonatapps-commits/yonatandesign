import { Reveal } from '@/components/motion/Reveal'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Section'
import { site } from '@/content'

export function Contact() {
  return (
    <footer id="contact" className="relative overflow-hidden">
      {/* ambient glow behind the closing moment */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[60%]"
        style={{ background: 'var(--grad-field)' }}
      />

      <Container>
        <div className="relative py-[clamp(6rem,4rem+10vw,12rem)] text-center">
          <Reveal>
            <span aria-hidden className="mx-auto mb-8 block h-px w-12 bg-accent shadow-[0_0_12px_var(--color-accent)]" />
            <h2 className="mx-auto max-w-3xl font-display text-display font-semibold leading-[1.02] text-ink">
              Let’s build something
              <br />
              people <span className="text-accent">feel.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-md text-lead text-muted">
              Open to product design roles & select freelance.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href={`mailto:${site.email}`}>
                <Button size="lg">{site.email}</Button>
              </a>
            </div>

            <ul className="mt-10 flex items-center justify-center gap-6 text-sm">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="text-muted underline-offset-4 transition-colors hover:text-accent hover:underline"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* giant wordmark + base row */}
        <div className="relative border-t border-[var(--color-line)] py-10">
          <p
            aria-hidden
            className="pointer-events-none select-none text-center font-display font-semibold leading-none text-ink/[0.04]"
            style={{ fontSize: 'clamp(4rem,8vw,11rem)' }}
          >
            {site.name}
          </p>
          <div className="mt-6 flex flex-col items-center justify-between gap-3 text-sm text-faint md:flex-row">
            <span>
              © {new Date().getFullYear()} {site.name}
            </span>
            <a href="#top" className="transition-colors hover:text-ink">
              Back to top ↑
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
