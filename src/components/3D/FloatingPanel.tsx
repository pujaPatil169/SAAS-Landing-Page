import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'

interface FloatingPanelProps {
  position: [number, number, number]
  title: string
  description: string
  color?: string
  onClick?: () => void
}

export function FloatingPanel({ position, title, description, color = "#00F5FF", onClick }: FloatingPanelProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const groupRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)
  const [scale, setScale] = useState(1)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.1
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.1
    }
    if (groupRef.current) {
      // Smooth scale animation
      groupRef.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.1)
    }
  })
  
  return (
    <group
      ref={groupRef}
      position={position}
      onPointerOver={() => {
        setHovered(true)
        setScale(1.05)
      }}
      onPointerOut={() => {
        setHovered(false)
        setScale(1)
      }}
      onClick={onClick}
    >
      <mesh
        ref={meshRef}
      >
        <boxGeometry args={[3, 2, 0.1]} />
        <meshPhysicalMaterial
          color={hovered ? "#FF00E5" : color}
          transparent
          opacity={0.8}
          roughness={0.1}
          metalness={0.9}
          emissive={hovered ? color : "#000000"}
          emissiveIntensity={hovered ? 0.5 : 0.1}
        />
      </mesh>
      
      <Text
        position={[0, 0.5, 0.06]}
        fontSize={0.3}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {title}
      </Text>
      
      <Text
        position={[0, 0, 0.06]}
        fontSize={0.15}
        color="#cccccc"
        anchorX="center"
        anchorY="middle"
        maxWidth={2.5}
      >
        {description}
      </Text>
    </group>
  )
}
