import { type ReactNode } from 'react'
import { motion, useReducedMotion, type Variants } from 'motion/react'

type RevealProps = {
  children: ReactNode
  /** delay in seconds */
  delay?: number
  /** travel distance in px (y) */
  y?: number
  className?: string
  as?: 'div' | 'section' | 'span' | 'li' | 'h2'
}

/**
 * Entrance reveal as content enters the viewport. Decelerated ease, composited
 * transform/opacity only, plays once. Reduced-motion → opacity-only.
 */
export function Reveal({ children, delay = 0, y = 24, className, as = 'div' }: RevealProps) {
  const reduce = useReducedMotion()
  const MotionTag = motion[as]

  const variants: Variants = reduce
    ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
    : { hidden: { opacity: 0, y }, show: { opacity: 1, y: 0 } }

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12%' }}
      transition={{ duration: 0.6, ease: [0.05, 0.7, 0.1, 1], delay }}
    >
      {children}
    </MotionTag>
  )
}
