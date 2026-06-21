import { SmoothScroll } from '@/lib/SmoothScroll'
import { Navbar } from '@/components/sections/Navbar'
import { Hero } from '@/components/sections/Hero'
import { SelectedWork } from '@/components/sections/SelectedWork'
import { Stats } from '@/components/sections/Stats'
import { Approach } from '@/components/sections/Approach'
import { About } from '@/components/sections/About'
import { Contact } from '@/components/sections/Contact'

function App() {
  return (
    <SmoothScroll>
      {/* ambient field + grain (atmosphere systems) */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10"
        style={{ background: 'var(--grad-field)' }}
      />
      <div className="grain-overlay pointer-events-none fixed inset-0 -z-10" aria-hidden />

      <Navbar />

      <main>
        <Hero />
        <SelectedWork />
        <Stats />
        <Approach />
        <About />
      </main>

      <Contact />
    </SmoothScroll>
  )
}

export default App
