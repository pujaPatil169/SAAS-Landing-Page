"use client"

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Particle field component for depth
function ParticleField() {
  const particlesRef = useRef<THREE.Points>(null)
  const particles = useMemo(() => {
    const positions = new Float32Array(1000 * 3)
    for (let i = 0; i < 1000; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 100
      positions[i * 3 + 1] = (Math.random() - 0.5) * 100
      positions[i * 3 + 2] = -Math.random() * 80 - 10
    }
    return positions
  }, [])

  useFrame(() => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y += 0.0002
    }
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={1000}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#00F5FF"
        transparent
        opacity={0.6}
      />
    </points>
  )
}

function Globe() {
  const globeRef = useRef<THREE.Mesh>(null)
  const wireframeRef = useRef<THREE.Mesh>(null)

  // Create nodes for network visualization
  const nodes = useMemo(() => {
    const positions = []
    for (let i = 0; i < 150; i++) {
      const phi = Math.acos(-1 + (2 * i) / 150)
      const theta = Math.sqrt(150 * Math.PI) * phi
      positions.push([
        Math.cos(theta) * Math.sin(phi) * 6,
        Math.cos(phi) * 6,
        Math.sin(theta) * Math.sin(phi) * 6
      ])
    }
    return positions
  }, [])

  useFrame((state) => {
    if (globeRef.current) {
      globeRef.current.position.z = -30
      globeRef.current.scale.set(6, 6, 6)
      globeRef.current.rotation.y += 0.001
      globeRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.05
    }
    if (wireframeRef.current) {
      wireframeRef.current.position.z = -30
      wireframeRef.current.scale.set(6, 6, 6)
      wireframeRef.current.rotation.y -= 0.0005
      wireframeRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.03
    }
  })

  return (
    <group>
      {/* Main holographic sphere */}
      <mesh ref={globeRef}>
        <sphereGeometry args={[2, 32, 32]} />
        <meshBasicMaterial
          color="#6366F1"
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Wireframe overlay */}
      <mesh ref={wireframeRef}>
        <icosahedronGeometry args={[2.1, 1]} />
        <meshBasicMaterial
          color="#00F5FF"
          transparent
          opacity={0.8}
          wireframe
        />
      </mesh>

      {/* Network nodes */}
      {nodes.map((position, index) => (
        <mesh key={index} position={position}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshBasicMaterial
            color={index % 3 === 0 ? "#FF00E5" : "#00F5FF"}
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}

      {/* Enhanced Glow effect */}
      <mesh>
        <sphereGeometry args={[2.8, 32, 32]} />
        <meshBasicMaterial
          color="#6366F1"
          transparent
          opacity={0.2}
          side={THREE.BackSide}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[3.2, 32, 32]} />
        <meshBasicMaterial
          color="#00F5FF"
          transparent
          opacity={0.1}
          side={THREE.BackSide}
        />
      </mesh>
      
      <ParticleField />
    </group>
  )
}

export default function HolographicGlobe() {
  return (
    <Globe />
  )
}
