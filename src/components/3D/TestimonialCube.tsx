import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'

interface TestimonialCubeProps {
  position: [number, number, number]
  testimonials: Array<{
    name: string
    role: string
    text: string
    rating: number
  }>
}

export default function TestimonialCube({ position, testimonials }: TestimonialCubeProps) {
  const cubeRef = useRef<THREE.Group>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  
  useFrame((state) => {
    if (cubeRef.current) {
      // Slow, gentle rotation only on Y-axis for better readability
      cubeRef.current.rotation.y += 0.002
      // No X-axis rotation to prevent text tilting
    }
  })
  
  // Auto-rotate testimonials every 4 seconds
  useFrame((state) => {
    const interval = Math.floor(state.clock.elapsedTime / 4) % testimonials.length
    setCurrentIndex(interval)
  })
  
  return (
    <group ref={cubeRef} position={position}>
      {testimonials.map((testimonial, index) => {
        // Position testimonials in a stable, readable layout
        const isActive = index === currentIndex
        const spacing = 5
        const x = (index - testimonials.length / 2) * spacing + spacing / 2
        
        return (
          <group 
            key={index} 
            position={[x, 0, 0]}
            scale={isActive ? 1 : 0.8}
          >
            {/* Enhanced background panel with better contrast */}
            <mesh>
              <planeGeometry args={[4, 2.5]} />
              <meshPhysicalMaterial
                color="#0a0a0a"
                transparent
                opacity={isActive ? 0.9 : 0.6}
                roughness={0.1}
                metalness={0.8}
                emissive="#001122"
                emissiveIntensity={isActive ? 0.2 : 0.1}
              />
            </mesh>
            
            {/* Border glow for active testimonial */}
            {isActive && (
              <mesh>
                <planeGeometry args={[4.1, 2.6]} />
                <meshBasicMaterial
                  color="#00F5FF"
                  transparent
                  opacity={0.3}
                />
              </mesh>
            )}
            
            {/* Name - Larger and more prominent */}
            <Text
              position={[0, 0.8, 0.01]}
              fontSize={0.3}
              color="#ffffff"
              anchorX="center"
              anchorY="middle"
              fontWeight="bold"
            >
              {testimonial.name}
            </Text>
            
            {/* Role - Enhanced visibility */}
            <Text
              position={[0, 0.4, 0.01]}
              fontSize={0.2}
              color="#00F5FF"
              anchorX="center"
              anchorY="middle"
              fontWeight="medium"
            >
              {testimonial.role}
            </Text>
            
            {/* Testimonial text - Larger and with shadow effect */}
            <Text
              position={[0, -0.1, 0.01]}
              fontSize={0.16}
              color="#e0e0e0"
              anchorX="center"
              anchorY="middle"
              maxWidth={3.5}
              lineHeight={1.3}
              fontWeight="normal"
            >
              "{testimonial.text}"
            </Text>
            
            {/* Rating stars - Larger and more visible */}
            <Text
              position={[0, -0.8, 0.01]}
              fontSize={0.25}
              color="#FFD700"
              anchorX="center"
              anchorY="middle"
              fontWeight="bold"
            >
              {"★".repeat(testimonial.rating)}
            </Text>
          </group>
        )
      })}
    </group>
  )
}
