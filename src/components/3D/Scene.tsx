  import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Environment, Stars } from '@react-three/drei'
import { EffectComposer, Bloom, DepthOfField, ChromaticAberration } from '@react-three/postprocessing'
import { Suspense } from 'react'
import HolographicGlobe from './HolographicGlobe'
import HolographicGrid from './HolographicGrid'
import ParticleField from '../ParticleField'
import { ScrollControls } from '@react-three/drei'
import React from 'react'

export function Scene() {
  return (
    <>
      <Canvas
        camera={{ position: [0, 0, 10], fov: 35 }}
        style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1 }}
      >
        <fog attach="fog" args={['#05010D', 8, 60]} />
        
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00F5FF" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#FF00E5" />
        
        <Stars 
          radius={100} 
          depth={50} 
          count={5000} 
          factor={4} 
          saturation={0} 
          fade 
          speed={1}
        />
        
        <Suspense fallback={null}>
          <HolographicGlobe />
          <HolographicGrid />
        </Suspense>
        
        {/* Removed EffectComposer to isolate errors */}
        {/*
        <EffectComposer>
          <Bloom 
            intensity={1.5}
            luminanceThreshold={0.2}
            luminanceSmoothing={0.9}
          />
          <DepthOfField 
            focusDistance={0.01}
            focalLength={0.02}
            bokehScale={2}
          />
          {/* Removed ChromaticAberration to fix loading error */}
        </EffectComposer>
        */}
      
      <OrbitControls 
        enableZoom={false}
        enablePan={false}
        enableRotate={false}
        autoRotate
        autoRotateSpeed={0.5}
      />
      </Canvas>
      <ParticleField />
    </>
  )
}
