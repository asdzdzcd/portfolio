import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Dotted globe with request arcs flying out from Pune
const PUNE = [18.52, 73.86]
const CITIES = [
  [51.5, -0.12], [37.77, -122.42], [1.35, 103.82], [-33.87, 151.21], [52.52, 13.4], [40.71, -74.0], [25.2, 55.27], [35.68, 139.69],
]

function toVec(lat, lon, r) {
  const phi = ((90 - lat) * Math.PI) / 180
  const th = ((lon + 180) * Math.PI) / 180
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th))
}

function Globe({ cyan, violet, dark }) {
  const ref = useRef()
  const R = 2
  const dots = useMemo(() => {
    const n = 1400
    const a = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const t = i * Math.PI * (3 - Math.sqrt(5))
      a.set([Math.cos(t) * r * R, y * R, Math.sin(t) * r * R], i * 3)
    }
    return a
  }, [])
  const arcs = useMemo(
    () =>
      CITIES.map(([la, lo]) => {
        const s = toVec(...PUNE, R)
        const e = toVec(la, lo, R)
        const m = s.clone().add(e).multiplyScalar(0.5).normalize().multiplyScalar(R + s.distanceTo(e) * 0.45)
        const curve = new THREE.QuadraticBezierCurve3(s, m, e)
        return { geo: new THREE.BufferGeometry().setFromPoints(curve.getPoints(48)), curve }
      }),
    [],
  )
  const heads = useRef([])
  useFrame((st, d) => {
    if (ref.current) ref.current.rotation.y += d * 0.08
    const t = st.clock.elapsedTime
    heads.current.forEach((m, i) => {
      if (!m) return
      const p = ((t * 0.25 + i / arcs.length) % 1)
      m.position.copy(arcs[i].curve.getPoint(p))
    })
  })
  const pune = toVec(...PUNE, R)
  return (
    <group ref={ref} rotation={[0.35, -1.9, 0]}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dots, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.025} color={dark ? '#5b6b85' : '#94a3b8'} transparent opacity={0.8} />
      </points>
      {arcs.map((a, i) => (
        <line key={i} geometry={a.geo}>
          <lineBasicMaterial color={i % 2 ? violet : cyan} transparent opacity={0.55} />
        </line>
      ))}
      {arcs.map((_, i) => (
        <mesh key={i} ref={(el) => (heads.current[i] = el)}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshBasicMaterial color={i % 2 ? violet : cyan} />
        </mesh>
      ))}
      <mesh position={pune}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshBasicMaterial color={cyan} />
      </mesh>
    </group>
  )
}

export default function ContactGlobe() {
  const read = () => {
    const s = getComputedStyle(document.documentElement)
    return { cyan: s.getPropertyValue('--cyan').trim(), violet: s.getPropertyValue('--violet').trim(), dark: document.documentElement.dataset.theme !== 'light' }
  }
  const [c, setC] = useState(read)
  const [visible, setVisible] = useState(false)
  const wrap = useRef()
  useEffect(() => {
    const on = () => requestAnimationFrame(() => setC(read()))
    window.addEventListener('themechange', on)
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(wrap.current)
    return () => {
      window.removeEventListener('themechange', on)
      io.disconnect()
    }
  }, [])
  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }} frameloop={visible ? 'always' : 'never'}>
        <Globe {...c} />
      </Canvas>
    </div>
  )
}
