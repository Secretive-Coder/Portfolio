import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import type * as THREE from 'three'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * Scroll- and pointer-reactive 3D geometric centerpiece and particle field.
 * Gracefully settles into a static pose when `prefers-reduced-motion` is enabled.
 */
export function InteractiveMesh() {
  const groupRef = useRef<THREE.Group>(null)
  const meshRef = useRef<THREE.Mesh>(null)
  const innerRef = useRef<THREE.Mesh>(null)
  const ringRef = useRef<THREE.Mesh>(null)
  const particlesRef = useRef<THREE.Points>(null)
  const { pointer } = useThree()
  const prefersReducedMotion = useReducedMotion()

  useFrame((state, delta) => {
    if (prefersReducedMotion) return

    const time = state.clock.getElapsedTime()
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    )
    const scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll))

    // Smooth mouse inertia + scroll narrative depth
    const targetRotX = pointer.y * 0.45 + scrollProgress * 0.65
    const targetRotY = pointer.x * 0.45 + scrollProgress * 1.1

    if (groupRef.current) {
      const targetScale = 1 - scrollProgress * 0.14
      const targetPosX = Math.sin(scrollProgress * Math.PI) * 0.45
      groupRef.current.scale.setScalar(
        groupRef.current.scale.x + (targetScale - groupRef.current.scale.x) * (delta * 3)
      )
      groupRef.current.position.x += (targetPosX - groupRef.current.position.x) * (delta * 2.5)
    }

    if (meshRef.current) {
      meshRef.current.rotation.x +=
        (targetRotX + time * 0.09 - meshRef.current.rotation.x) * (delta * 2.4)
      meshRef.current.rotation.y +=
        (targetRotY + time * 0.14 - meshRef.current.rotation.y) * (delta * 2.4)
    }

    if (innerRef.current) {
      innerRef.current.rotation.x = -time * 0.18 - scrollProgress * 1.4
      innerRef.current.rotation.z = time * 0.14
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = time * 0.08 + scrollProgress * 0.8
      ringRef.current.rotation.x = Math.PI / 2.6 + pointer.y * 0.2
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = -time * 0.035 - scrollProgress * 0.4
      particlesRef.current.rotation.x = time * 0.018
    }
  })

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Outer Geometric Wireframe Polyhedron */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2.05, 8]} />
        <meshStandardMaterial
          color="#6366f1"
          wireframe
          transparent
          opacity={0.14}
          roughness={0.15}
          metalness={0.9}
        />
      </mesh>

      {/* Orbital Telemetry Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0, 0]}>
        <torusGeometry args={[2.75, 0.008, 12, 96]} />
        <meshBasicMaterial color="#818cf8" transparent opacity={0.22} />
      </mesh>

      {/* Inner Glowing Crystal Core */}
      <mesh ref={innerRef}>
        <octahedronGeometry args={[1.0, 0]} />
        <meshStandardMaterial
          color="#a855f7"
          wireframe
          transparent
          opacity={0.32}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Ambient Particle Cloud */}
      <points ref={particlesRef}>
        <sphereGeometry args={[3.9, 48, 48]} />
        <pointsMaterial
          size={0.022}
          color="#c084fc"
          transparent
          opacity={0.28}
          sizeAttenuation
        />
      </points>
    </group>
  )
}
