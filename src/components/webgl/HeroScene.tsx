import { useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Icosahedron } from '@react-three/drei'
import { useReducedMotion } from 'motion/react'
import type { Mesh } from 'three'

/**
 * Cinematic distorted glass-metal object lit by three colored rim lights
 * (accent / violet / azure) — no external HDR env map, so it works offline
 * and under strict CSP. Reacts to pointer via refs (never React state).
 */
function Blob({ pointer }: { pointer: React.RefObject<{ x: number; y: number }> }) {
  const mesh = useRef<Mesh>(null)

  useFrame((_, delta) => {
    const m = mesh.current
    if (!m) return
    const p = pointer.current
    // idle drift
    m.rotation.y += delta * 0.12
    m.rotation.x += delta * 0.05
    // ease position toward pointer (parallax)
    const k = Math.min(1, delta * 3)
    m.position.x += (p.x * 0.4 - m.position.x) * k
    m.position.y += (-p.y * 0.3 - m.position.y) * k
  })

  return (
    <Icosahedron ref={mesh} args={[1.45, 16]}>
      <MeshDistortMaterial
        // brighter violet body + lower metalness so the colored rim light reads
        // as diffuse across the whole form (no env map → high metal would stay dark)
        color="#3f2d8c"
        emissive="#241556"
        emissiveIntensity={0.7}
        roughness={0.3}
        metalness={0.55}
        distort={0.4}
        speed={1.5}
      />
    </Icosahedron>
  )
}

export default function HeroScene() {
  const reduce = useReducedMotion()
  const pointer = useRef({ x: 0, y: 0 })
  const wrap = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(true)

  // pause render loop when hero scrolls offscreen
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), {
      threshold: 0.01,
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // pointer → ref (normalized -1..1), disabled on touch / reduced motion
  useEffect(() => {
    if (reduce) return
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduce])

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 4.2], fov: 42 }}
        frameloop={active && !reduce ? 'always' : 'demand'}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        {/* cinematic colored rim lighting (substitutes for an env map) */}
        <ambientLight intensity={0.4} />
        <pointLight position={[3, 2, 2]} intensity={70} color="#c6f24f" />
        <pointLight position={[-3, -1, 1]} intensity={62} color="#8a5cff" />
        <pointLight position={[0, -3, 3]} intensity={40} color="#4aa3ff" />
        {/* cool top-back rim to carve the silhouette out of the dark field */}
        <pointLight position={[0, 3, -2]} intensity={36} color="#dfe8ff" />
        <Blob pointer={pointer} />
      </Canvas>
    </div>
  )
}
