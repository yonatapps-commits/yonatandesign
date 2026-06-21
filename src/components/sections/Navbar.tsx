import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/cn'
import { site } from '@/content'

const links = [
  { label: 'Work', href: '#work' },
  { label: 'Approach', href: '#approach' },
  { label: 'About', href: '#about' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.05, 0.7, 0.1, 1], delay: 0.1 }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={cn(
          'flex w-full max-w-[1240px] items-center justify-between rounded-full px-5 py-2.5 transition-all duration-[var(--dur-base)] ease-emphasized',
          scrolled
            ? 'border border-[var(--glass-line)] bg-[var(--glass-bg)] backdrop-blur-xl'
            : 'border border-transparent',
        )}
      >
        <a href="#top" className="font-display text-lg font-semibold tracking-tight text-ink">
          {site.name.split(' ')[0]}
          <span className="text-accent">.</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-4 py-2 text-sm text-muted transition-colors hover:bg-surface hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={`mailto:${site.email}`}
          className="rounded-full bg-accent px-4 py-2 font-display text-sm font-medium text-accent-ink shadow-[var(--glow-accent)] transition-transform hover:-translate-y-0.5"
        >
          Get in touch
        </a>
      </nav>
    </motion.header>
  )
}
