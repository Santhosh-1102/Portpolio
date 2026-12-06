import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, OrbitControls } from '@react-three/drei'

function CoreMesh({ accentColor, ringColor }) {
  const coreRef = useRef()
  const ring1Ref = useRef()
  const ring2Ref = useRef()
  const ring3Ref = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.55
      coreRef.current.rotation.x = Math.sin(t * 0.6) * 0.3
    }
    if (ring1Ref.current) ring1Ref.current.rotation.set(t * 0.5, t * 0.3, 0)
    if (ring2Ref.current) ring2Ref.current.rotation.set(Math.PI / 2.2, -t * 0.45, t * 0.25)
    if (ring3Ref.current) ring3Ref.current.rotation.set(-Math.PI / 3, t * 0.4, -t * 0.3)
  })

  return (
    <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.45}>
      <group>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.78, 0]} />
          <MeshDistortMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={0.5}
            roughness={0.15}
            metalness={0.88}
            distort={0.22}
            speed={2}
          />
        </mesh>

        <mesh>
          <icosahedronGeometry args={[0.98, 0]} />
          <meshBasicMaterial color={ringColor} wireframe transparent opacity={0.42} />
        </mesh>

        <mesh ref={ring1Ref}>
          <torusGeometry args={[1.3, 0.025, 16, 72]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.8} />
        </mesh>

        <mesh ref={ring2Ref}>
          <torusGeometry args={[1.55, 0.02, 16, 72]} />
          <meshStandardMaterial color={ringColor} emissive={ringColor} emissiveIntensity={0.8} />
        </mesh>

        <mesh ref={ring3Ref}>
          <torusGeometry args={[1.78, 0.016, 16, 72]} />
          <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.75} />
        </mesh>
      </group>
    </Float>
  )
}

export default function SkillGlobe3D({ activeTab = 0 }) {
  const colors = [
    { accent: '#22d3ee', ring: '#6366f1' },
    { accent: '#e879f9', ring: '#22d3ee' },
    { accent: '#f59e0b', ring: '#ec4899' },
  ][activeTab] || { accent: '#22d3ee', ring: '#6366f1' }

  return (
    <div className="absolute inset-0 pointer-events-auto cursor-grab active:cursor-grabbing" aria-hidden="true">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 4.3], fov: 45 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.7} />
        <pointLight position={[3, 3, 3]} intensity={1.8} color={colors.accent} />
        <pointLight position={[-3, -2, 2]} intensity={1.5} color={colors.ring} />
        <CoreMesh accentColor={colors.accent} ringColor={colors.ring} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.2} />
      </Canvas>
    </div>
  )
}
