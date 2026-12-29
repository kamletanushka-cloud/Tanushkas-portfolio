import { useMemo, useRef } from 'react'
import { useFrame, useLoader } from '@react-three/fiber'
import * as THREE from 'three'
import { PROJECTS } from './projects.js'
import { heroFormation } from './formations.js'

function curvedGeometry() {
  const g = new THREE.PlaneGeometry(1.6, 1, 32, 1)
  const p = g.attributes.position
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i)
    p.setZ(i, -0.14 * x * x) // slight curve
  }
  g.computeVertexNormals()
  return g
}
function roundedAlpha() {
  const c = document.createElement('canvas'); c.width = 320; c.height = 200
  const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'
  ctx.beginPath(); ctx.roundRect(0, 0, 320, 200, 18); ctx.fill()
  const t = new THREE.CanvasTexture(c); return t
}

export default function Cards({ scrollRef, reduced }) {
  const textures = useLoader(THREE.TextureLoader, PROJECTS.map(p => p.img))
  const geo = useMemo(curvedGeometry, [])
  const alpha = useMemo(roundedAlpha, [])
  const group = useRef()
  const state = useRef({ phase: 0 })
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 700
  const count = isMobile ? 9 : 17
  const cards = PROJECTS.slice(0, count)

  useFrame((_, delta) => {
    const s = scrollRef.current // {progress, velocity}
    if (!reduced) state.current.phase += delta * (0.016 + Math.min(Math.abs(s.velocity) * 0.0016, 0.09))
    const phase = state.current.phase + s.progress * 0.55
    group.current.children.forEach((mesh, i) => {
      let t = (i / count + phase) % 1
      const f = heroFormation(t)
      // exit: as hero scrolls away, ribbon lifts and recedes
      const exit = THREE.MathUtils.smoothstep(s.progress, 0.55, 1)
      mesh.position.set(f.pos[0], f.pos[1] + exit * 2.6, f.pos[2] - exit * 2)
      mesh.rotation.set(f.rot[0], f.rot[1], f.rot[2])
      const sc = f.scale * (isMobile ? 0.62 : 1) * (1 - exit * 0.35)
      mesh.scale.setScalar(sc)
      mesh.visible = t > 0.005 && t < 0.995
    })
  })

  return (
    <group ref={group}>
      {cards.map((p, i) => (
        <mesh key={p.name} geometry={geo}>
          <meshBasicMaterial map={textures[i]} alphaMap={alpha} transparent toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  )
}
