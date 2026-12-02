import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import type * as THREE from 'three'

export function InteractiveMesh() {
  const meshRef = useRef<THREE.Mesh>(null)
  const innerRef = useRef<THREE.Mesh>(null)
  const particlesRef = useRef<THREE.Points>(null)
  const { pointer } = useThree()

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime()

    // Smooth mouse inertia tracking
    const targetRotX = pointer.y * 0.4
    const targetRotY = pointer.x * 0.4

    if (meshRef.current) {
      meshRef.current.rotation.x += (targetRotX + time * 0.1 - meshRef.current.rotation.x) * (delta * 2.5)
      meshRef.current.rotation.y += (targetRotY + time * 0.15 - meshRef.current.rotation.y) * (delta * 2.5)
    }

    if (innerRef.current) {
      innerRef.current.rotation.x = -time * 0.2
      innerRef.current.rotation.z = time * 0.15
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = -time * 0.04
      particlesRef.current.rotation.x = time * 0.02
    }
  })

  return (
    <group position={[0, 0, 0]}>
      {/* Outer Geometric Wireframe Polyhedron */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2.0, 10]} />
        <meshStandardMaterial
          color="#6366f1"
          wireframe
          transparent
          opacity={0.16}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* Inner Glowing Crystal Core */}
      <mesh ref={innerRef}>
        <octahedronGeometry args={[1.0, 0]} />
        <meshStandardMaterial
          color="#a855f7"
          wireframe
          transparent
          opacity={0.35}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Ambient Particle Cloud */}
      <points ref={particlesRef}>
        <sphereGeometry args={[3.8, 56, 56]} />
        <pointsMaterial
          size={0.022}
          color="#c084fc"
          transparent
          opacity={0.3}
          sizeAttenuation
        />
      </points>
    </group>
  )
}
