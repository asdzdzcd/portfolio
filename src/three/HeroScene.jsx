import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

// "Architect of the Cloud" hero: a 3D service topology orbiting the portrait.
// Glowing nodes = AWS services, rings = traffic paths, pulses = requests.

const SERVICES = ['API Gateway', 'Lambda', 'Cognito', 'S3', 'FastAPI', 'Node.js', 'SQL', 'Amplify']

function useThemeColors() {
  const read = () => {
    const s = getComputedStyle(document.documentElement)
    return {
      cyan: s.getPropertyValue('--cyan').trim() || '#22d3ee',
      violet: s.getPropertyValue('--violet').trim() || '#8b5cf6',
      dark: (document.documentElement.dataset.theme || 'dark') === 'dark',
    }
  }
  const [c, setC] = useState(read)
  useEffect(() => {
    const on = () => requestAnimationFrame(() => setC(read()))
    window.addEventListener('themechange', on)
    return () => window.removeEventListener('themechange', on)
  }, [])
  return c
}

// Soft round glow texture for sprites/points
function useGlowTexture() {
  return useMemo(() => {
    const size = 64
    const cv = document.createElement('canvas')
    cv.width = cv.height = size
    const g = cv.getContext('2d')
    const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
    grd.addColorStop(0, 'rgba(255,255,255,1)')
    grd.addColorStop(0.25, 'rgba(255,255,255,0.6)')
    grd.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = grd
    g.fillRect(0, 0, size, size)
    const t = new THREE.CanvasTexture(cv)
    t.colorSpace = THREE.SRGBColorSpace
    return t
  }, [])
}

// Plexus: points on a sphere shell, joined to near neighbours
function Plexus({ colors, tex }) {
  const ref = useRef()
  const { positions, lines } = useMemo(() => {
    const count = 70
    const pts = []
    for (let i = 0; i < count; i++) {
      // fibonacci sphere with jitter
      const y = 1 - (i / (count - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const th = i * Math.PI * (3 - Math.sqrt(5))
      const rad = 2.6 + (Math.random() - 0.5) * 0.5
      pts.push(new THREE.Vector3(Math.cos(th) * r * rad, y * rad, Math.sin(th) * r * rad))
    }
    const seg = []
    for (let i = 0; i < count; i++)
      for (let j = i + 1; j < count; j++) if (pts[i].distanceTo(pts[j]) < 1.05) seg.push(pts[i], pts[j])
    return {
      positions: new Float32Array(pts.flatMap((p) => [p.x, p.y, p.z])),
      lines: new Float32Array(seg.flatMap((p) => [p.x, p.y, p.z])),
    }
  }, [])
  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.y += d * 0.05
  })
  return (
    <group ref={ref}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial map={tex} size={0.09} color={colors.cyan} transparent opacity={colors.dark ? 0.9 : 0.7} depthWrite={false} blending={colors.dark ? THREE.AdditiveBlending : THREE.NormalBlending} />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={colors.violet} transparent opacity={colors.dark ? 0.16 : 0.22} depthWrite={false} />
      </lineSegments>
    </group>
  )
}

// A tilted orbit ring carrying service nodes and travelling request pulses
function Orbit({ radius, tilt, speed, services, color, colors, tex, labels }) {
  const group = useRef()
  const pulses = useRef([])
  const nodeRefs = useRef({})
  const { camera, size } = useThree()
  const v = useMemo(() => new THREE.Vector3(), [])
  const ringGeo = useMemo(() => {
    const pts = new THREE.EllipseCurve(0, 0, radius, radius).getPoints(160).map((p) => new THREE.Vector3(p.x, 0, p.y))
    return new THREE.BufferGeometry().setFromPoints(pts)
  }, [radius])
  const nodes = useMemo(() => services.map((name, i) => ({ name, a: (i / services.length) * Math.PI * 2 })), [services])

  useFrame((state, d) => {
    if (!group.current) return
    group.current.rotation.y += d * speed
    const t = state.clock.elapsedTime
    pulses.current.forEach((m, i) => {
      if (!m) return
      const a = t * speed * 4 + (i / 3) * Math.PI * 2
      m.position.set(Math.cos(a) * radius, 0, Math.sin(a) * radius)
    })
    // project each node to screen space and move its DOM label there
    if (!labels?.current) return
    nodes.forEach((n) => {
      const obj = nodeRefs.current[n.name]
      const el = labels.current[n.name]
      if (!obj || !el) return
      obj.getWorldPosition(v)
      const depth = v.z
      v.project(camera)
      const x = ((v.x + 1) / 2) * size.width
      const y = ((1 - v.y) / 2) * size.height - 22
      el.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`
      el.style.opacity = String(THREE.MathUtils.clamp(0.35 + (depth + 3) / 6, 0.25, 1))
    })
  })

  return (
    <group rotation={tilt}>
      <group ref={group}>
        <line geometry={ringGeo}>
          <lineBasicMaterial color={color} transparent opacity={colors.dark ? 0.35 : 0.45} />
        </line>
        {nodes.map((n) => (
          <group key={n.name} ref={(el) => (nodeRefs.current[n.name] = el)} position={[Math.cos(n.a) * radius, 0, Math.sin(n.a) * radius]}>
            <mesh>
              <icosahedronGeometry args={[0.11, 1]} />
              <meshBasicMaterial color={color} />
            </mesh>
            <sprite scale={0.7}>
              <spriteMaterial map={tex} color={color} transparent opacity={colors.dark ? 0.9 : 0.5} depthWrite={false} blending={colors.dark ? THREE.AdditiveBlending : THREE.NormalBlending} />
            </sprite>
          </group>
        ))}
        {[0, 1, 2].map((i) => (
          <sprite key={i} ref={(el) => (pulses.current[i] = el)} scale={0.35}>
            <spriteMaterial map={tex} color="#ffffff" transparent opacity={colors.dark ? 1 : 0.8} depthWrite={false} blending={colors.dark ? THREE.AdditiveBlending : THREE.NormalBlending} />
          </sprite>
        ))}
      </group>
    </group>
  )
}

function Core({ colors }) {
  const ref = useRef()
  useFrame((_, d) => {
    if (!ref.current) return
    ref.current.rotation.x += d * 0.15
    ref.current.rotation.y += d * 0.22
  })
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[1.25, 1]} />
      <meshBasicMaterial color={colors.cyan} wireframe transparent opacity={colors.dark ? 0.12 : 0.18} />
    </mesh>
  )
}

function Rig({ children, offsetX }) {
  const ref = useRef()
  const { pointer } = useThree()
  useFrame(() => {
    if (!ref.current) return
    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, pointer.x * 0.35, 0.04)
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, -pointer.y * 0.2, 0.04)
    ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, offsetX, 0.08)
  })
  return <group ref={ref}>{children}</group>
}

function Stars({ colors, tex }) {
  const positions = useMemo(() => {
    const a = new Float32Array(500 * 3)
    for (let i = 0; i < a.length; i += 3) {
      a[i] = (Math.random() - 0.5) * 30
      a[i + 1] = (Math.random() - 0.5) * 16
      a[i + 2] = -4 - Math.random() * 10
    }
    return a
  }, [])
  const ref = useRef()
  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.z += d * 0.004
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial map={tex} size={0.06} color={colors.dark ? '#9fb3c8' : '#64748b'} transparent opacity={colors.dark ? 0.55 : 0.35} depthWrite={false} />
    </points>
  )
}

function Scene({ wide, labels }) {
  const colors = useThemeColors()
  const tex = useGlowTexture()
  return (
    <>
      <Stars colors={colors} tex={tex} />
      <Rig offsetX={wide ? 3.1 : 0}>
        <Core colors={colors} />
        <Plexus colors={colors} tex={tex} />
        <Orbit radius={3.3} tilt={[0.35, 0, 0.18]} speed={0.12} services={SERVICES.slice(0, 4)} color={colors.cyan} colors={colors} tex={tex} labels={labels} />
        <Orbit radius={3.9} tilt={[-0.5, 0, -0.25]} speed={-0.08} services={SERVICES.slice(4)} color={colors.violet} colors={colors} tex={tex} labels={labels} />
      </Rig>
    </>
  )
}

export default function HeroScene() {
  const [wide, setWide] = useState(() => window.innerWidth >= 1024)
  const [visible, setVisible] = useState(true)
  const wrap = useRef()
  useEffect(() => {
    const on = () => setWide(window.innerWidth >= 1024)
    window.addEventListener('resize', on)
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    if (wrap.current) io.observe(wrap.current)
    return () => {
      window.removeEventListener('resize', on)
      io.disconnect()
    }
  }, [])
  const labels = useRef({})
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 45 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        frameloop={visible && !reduced ? 'always' : 'demand'}
        eventSource={document.getElementById('root')}
        eventPrefix="client"
      >
        <Scene wide={wide} labels={labels} />
      </Canvas>
      {wide && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {SERVICES.map((name) => (
            <span
              key={name}
              ref={(el) => (labels.current[name] = el)}
              className="absolute left-0 top-0 font-mono text-[11px] px-2 py-0.5 rounded-md border border-line bg-surface text-ink whitespace-nowrap backdrop-blur will-change-transform"
              style={{ opacity: 0 }}
            >
              {name}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
