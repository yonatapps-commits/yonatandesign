import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/cn'

type Variant = 'accent' | 'glass' | 'ghost'
type Size = 'md' | 'lg'

const base =
  'inline-flex select-none items-center justify-center gap-2 rounded-full font-display font-medium ' +
  'transition-colors duration-[var(--dur-base)] ease-emphasized ' +
  'focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-50'

const variants: Record<Variant, string> = {
  accent:
    'bg-accent text-accent-ink hover:bg-accent-dim shadow-[var(--glow-accent)]',
  glass:
    'border border-[var(--glass-line)] bg-[var(--glass-bg)] text-ink backdrop-blur-md hover:border-[var(--color-line-strong)]',
  ghost: 'text-ink hover:bg-surface',
}

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-14 px-8 text-base',
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  size?: Size
  loading?: boolean
  children: ReactNode
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'accent', size = 'md', loading = false, className, children, disabled, ...props },
  ref,
) {
  const reduce = useReducedMotion()
  return (
    <motion.button
      ref={ref}
      className={cn(base, variants[variant], sizes[size], className)}
      disabled={disabled || loading}
      whileHover={reduce ? undefined : { y: -2 }}
      whileTap={reduce ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      {...(props as React.ComponentProps<typeof motion.button>)}
    >
      {loading ? (
        <span className="inline-flex items-center gap-2">
          <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
          <span className="opacity-80">…</span>
        </span>
      ) : (
        children
      )}
    </motion.button>
  )
})
