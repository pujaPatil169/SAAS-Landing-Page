"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Canvas } from "@react-three/fiber"
import { Float, Orbit<|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><|reserved_token_163839|><thinking>
Iand clean with ample whitespace

I

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Canvas } from "@react-three/fiber"
import { Float, OrbitControls } from "@react-three/drei"
import { useRef } from "react"
import * as THREE from "three"

// Holographic Floating Panel 3D Component
function HolographicPanel() {
  const meshRef = useRef<THREE.Mesh>(null!)

  return (
    <Float speed={0.8} rotationIntensity={0.6} floatIntensity={0.8}>
      <mesh ref={meshRef} rotation={[0, Math.PI / 4, 0]} castShadow receiveShadow>
        <boxGeometry args={[4, 2.5, 0.2]} />
        <meshPhysicalMaterial
          color="#7c3aed"
          transparent
          opacity={0.25}
          roughness={0.1}
          metalness={0.8}
          emissive="#a78bfa"
          emissiveIntensity={0.7}
          clearcoat={1}
          clearcoatRoughness={0.1}
          envMapIntensity={1}
          side={THREE.DoubleSide}
        />
      </mesh>
    </Float>
  )
}

export default function HeroFuturisticUltraMinimal() {
  return (
    <section className="relative flex flex-col justify-center items-center min-h-screen bg-[#0a0a0f] overflow-hidden px-6 sm:px-12">
      {/* Background Glow */}
      <div className="absolute w-[600px] h-[600px] bg-purple-700/20 rounded-full blur-3xl top-24 left-1/2 -translate-x-1/2 pointer-events-none" />

      {/* Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-4xl text-center"
      >
        <h1 className="text-5xl font-extrabold text-white leading-tight">
          Revolutionizing ATL Advertising <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
            with AI & Big Data
          </span>
        </h1>
        <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto">
          A data-driven marketplace empowering brands with smarter, AI-backed media placement decisions.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex justify-center gap-6">
          <Button className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg shadow-lg hover:shadow-purple-500/50 transition px-8 py-3 text-white font-semibold">
            Request Demo
          </Button>
          <Button
            variant="outline"
            className="border-white/20 hover:border-purple-400 hover:text-purple-400 transition px-8 py-3 rounded-lg font-semibold"
          >
            Watch Video
          </Button>
        </div>
      </motion.div>

      {/* 3D Holographic Panel */}
      <div className="absolute bottom-16 w-80 h-56">
        <Canvas shadows camera={{ position: [0, 0, 10], fov: 50 }}>
          <ambientLight intensity={0.3} />
          <directionalLight position={[5, 5, 5]} intensity={1} castShadow />
          <HolographicPanel />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.4} />
        </Canvas>
      </div>
    </section>
  )
}
