import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function SoftOrb({ position, scale, color, speed = 1 }) {
  return (
    <Float speed={speed} rotationIntensity={0.2} floatIntensity={0.9}>
      <mesh position={position} scale={scale}>
        <sphereGeometry args={[1, 48, 48]} />
        <meshPhysicalMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.22}
          roughness={0.25}
          metalness={0.15}
          transmission={0.45}
          thickness={1.2}
          transparent
          opacity={0.45}
        />
      </mesh>
    </Float>
  )
}

function Stardust({ color }) {
  const ref = useRef()
  const count = 260
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 16
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8
    }
    return arr
  }, [])

  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.025
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color={color} transparent opacity={0.45} sizeAttenuation />
    </points>
  )
}

function ParallaxRig() {
  const { camera } = useThree()
  useFrame((state) => {
    const tx = state.pointer.x * 0.45
    const ty = state.pointer.y * 0.3
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, tx, 0.035)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, ty, 0.035)
    camera.lookAt(0, 0, 0)
  })
  return null
}

export default function CinematicHero3D({ theme = 'dark', overdrive = false, className = '' }) {
  const colors = useMemo(() => {
    if (overdrive) {
      return { a: '#10b981', b: '#06b6d4', c: '#34d399', dust: '#22d3ee' }
    }
    if (theme === 'light') {
      return { a: '#6366f1', b: '#ec4899', c: '#06b6d4', dust: '#4f46e5' }
    }
    return { a: '#6366f1', b: '#e879f9', c: '#22d3ee', dust: '#a5b4fc' }
  }, [theme, overdrive])

  return (
    <div
      className={`pointer-events-none absolute inset-0 opacity-75 ${className}`}
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.2], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={theme === 'light' ? 1.1 : 0.6} />
        <pointLight position={[5, 4, 4]} intensity={1.8} color={colors.c} />
        <pointLight position={[-5, -3, 3]} intensity={1.6} color={colors.b} />

        <SoftOrb position={[3.2, 1.1, -1.2]} scale={0.95} color={colors.a} speed={1.2} />
        <SoftOrb position={[-3.4, -1.3, -1.8]} scale={0.75} color={colors.b} speed={1.5} />
        <SoftOrb position={[1.4, -1.8, -2.4]} scale={0.55} color={colors.c} speed={1.8} />

        <Sparkles count={40} scale={9} size={1.8} speed={0.35} color={colors.dust} />
        <Stardust color={colors.dust} />
        <ParallaxRig />
      </Canvas>
    </div>
  )
}
