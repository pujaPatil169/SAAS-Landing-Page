"use client"

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { Suspense } from 'react'
import HolographicGlobe from './HolographicGlobe'
import HolographicGrid from './HolographicGrid'
import { ParticleField3D } from './ParticleField3D'

export function OptimizedScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 12], fov: 45 }}
      style={{ 
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 1,
        pointerEvents: 'none'
      }}
      onCreated={({ gl, scene }) => {
        scene.fog = new THREE.Fog('#05010D', 8, 40)
        gl.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        gl.setSize(window.innerWidth, window.innerHeight)
      }}
      gl={{ 
        antialias: true, 
        alpha: true, 
        preserveDrawingBuffer: false,
        powerPreference: "high-performance"
      }}
    >
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#00F5FF" />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#FF00E5" />
      
      <Stars 
        radius={50} 
        depth={30} 
        count={2000} 
        factor={2} 
        saturation={0} 
        fade 
        speed={0.5}
      />
      
      <Suspense fallback={null}>
        <HolographicGlobe />
        <HolographicGrid />
        <ParticleField3D count={500} />
      </Suspense>
      
      <OrbitControls 
        enableZoom={false}
        enablePan={false}
        enableRotate={true}
        autoRotate
        autoRotateSpeed={0.3}
      />
    </Canvas>
  )
}
