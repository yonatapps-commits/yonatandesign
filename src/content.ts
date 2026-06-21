/**
 * Site content — single source of truth for copy & data.
 * Placeholder content (real project names/images injected later).
 * Copy follows copywriting.md: headline-led, one idea per section, terse.
 */

export const site = {
  name: 'Yonatan Ohana',
  role: 'Product & UX/UI Designer',
  email: 'hello@yonatan.design',
  socials: [
    { label: 'Dribbble', href: '#' },
    { label: 'LinkedIn', href: '#' },
    { label: 'Read.cv', href: '#' },
  ],
}

export const heroLines = ['I design', 'interfaces', 'people feel.']
export const heroSub = 'Product & UX/UI designer turning complex flows into effortless ones.'

export type Project = {
  id: string
  index: string
  title: string
  tagline: string
  year: string
  role: string
  /** accent hue per project for the mockup scene */
  hue: number
  metric: { value: string; label: string }
}

export const projects: Project[] = [
  {
    id: 'aurora',
    index: '01',
    title: 'Aurora Banking',
    tagline: 'A consumer bank that feels like a concierge, not a form.',
    year: '2025',
    role: 'Lead Product Designer',
    hue: 125,
    metric: { value: '+38%', label: 'task completion' },
  },
  {
    id: 'pulse',
    index: '02',
    title: 'Pulse Analytics',
    tagline: 'Dense data, calm surface — dashboards you can actually read.',
    year: '2024',
    role: 'UX / UI · Design System',
    hue: 240,
    metric: { value: '4.9★', label: 'app store rating' },
  },
  {
    id: 'verde',
    index: '03',
    title: 'Verde Health',
    tagline: 'A care app that earns trust in the first ten seconds.',
    year: '2024',
    role: 'Product Design',
    hue: 295,
    metric: { value: '−52%', label: 'support tickets' },
  },
  {
    id: 'orbit',
    index: '04',
    title: 'Orbit Commerce',
    tagline: 'Checkout reimagined — three taps, zero friction.',
    year: '2023',
    role: 'Interaction Design',
    hue: 160,
    metric: { value: '×2.1', label: 'conversion' },
  },
]

export const approach = [
  { key: 'research', title: 'Research', body: 'Talk to real users before pixels.' },
  { key: 'systems', title: 'Systems', body: 'Components that scale, tokens that hold.' },
  { key: 'prototyping', title: 'Prototyping', body: 'Test the motion, not just the screen.' },
  { key: 'craft', title: 'Craft', body: 'The last 10% nobody sees, everyone feels.' },
]

export const stats = [
  { value: 9, suffix: '+', label: 'years designing' },
  { value: 40, suffix: '+', label: 'products shipped' },
  { value: 12, suffix: 'M', label: 'users reached' },
  { value: 4, suffix: '', label: 'design teams led' },
]

export const aboutText =
  'I’m a product designer who cares about the moment a screen clicks into place. For nine years I’ve shaped fintech, health, and commerce products — pairing research with obsessive craft.'
