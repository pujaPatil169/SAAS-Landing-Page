"use client"

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function AnimatedGrid() {
  const meshRef1 = useRef<THREE.Mesh>(null)
  const meshRef2 = useRef<THREE.Mesh>(null)

  // Create materials using useMemo to avoid recreation
  const material1 = useMemo(() => {
    return new THREE.MeshBasicMaterial({
      color: new THREE.Color('#6366F1'),
      transparent: true,
      opacity: 0.15,
      wireframe: true,
    })
  }, [])

  const material2 = useMemo(() => {
    return new THREE.MeshBasicMaterial({
      color: new THREE.Color('#00F5FF'),
      transparent: true,
      opacity: 0.12,
      wireframe: true,
    })
  }, [])

  useFrame((state) => {
    const time = state.clock.elapsedTime
    
    if (meshRef1.current) {
      meshRef1.current.rotation.z = time * 0.1
      material1.opacity = 0.2 + Math.sin(time) * 0.1
    }
    
    if (meshRef2.current) {
      meshRef2.current.rotation.z = -time * 0.15
      material2.opacity = 0.15 + Math.cos(time * 1.5) * 0.05
    }
  })

  return (
    <group>
      {/* Main grid plane */}
      <mesh
        ref={meshRef1}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -5, 0]}
        material={material1}
      >
        <planeGeometry args={[20, 20, 20, 20]} />
      </mesh>
      
      {/* Secondary angled grid */}
      <mesh
        ref={meshRef2}
        rotation={[-Math.PI / 3, 0, Math.PI / 6]}
        position={[0, -3, -5]}
        material={material2}
      >
        <planeGeometry args={[15, 15, 15, 15]} />
      </mesh>
    </group>
  )
}

export default function HolographicGrid() {
  return (
    <AnimatedGrid />
  )
}
