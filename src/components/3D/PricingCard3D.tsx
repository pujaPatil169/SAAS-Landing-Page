import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'

interface PricingCard3DProps {
  position: [number, number, number]
  title: string
  price: string
  features: string[]
  isPro?: boolean
  onClick?: () => void
}

export function PricingCard3D({ position, title, price, features, isPro = false, onClick }: PricingCard3DProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const ringRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(Date.now() * 0.001) * 0.1
      meshRef.current.position.y = position[1] + Math.sin(Date.now() * 0.002) * 0.05
    }
    if (ringRef.current && isPro) {
      ringRef.current.rotation.z += 0.01
    }
  })

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={onClick}
        scale={hovered ? 1.05 : 1}
      >
        <boxGeometry args={[4, 3, 0.2]} />
        <meshPhysicalMaterial
          color={isPro ? "#FF00E5" : "#00F5FF"}
          transparent
          opacity={0.8}
          roughness={0.1}
          metalness={0.9}
          emissive={hovered ? (isPro ? "#FF00E5" : "#00F5FF") : "#000000"}
          emissiveIntensity={hovered ? 0.5 : 0.1}
        />
      </mesh>

      <Text
        position={[0, 1.2, 0.06]}
        fontSize={0.4}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {title}
      </Text>

      <Text
        position={[0, 0.6, 0.06]}
        fontSize={0.3}
        color="#00F5FF"
        anchorX="center"
        anchorY="middle"
      >
        {price}
      </Text>

      <Text
        position={[0, 0, 0.06]}
        fontSize={0.2}
        color="#cccccc"
        anchorX="center"
        anchorY="middle"
        maxWidth={3.5}
      >
        {features.join(" • ")}
      </Text>

      {isPro && (
        <mesh ref={ringRef} position={[0, 0, 0.15]}>
          <torusGeometry args={[2.5, 0.05, 16, 100]} />
          <meshBasicMaterial color="#FF00E5" transparent opacity={0.7} />
        </mesh>
      )}
    </group>
  )
}
