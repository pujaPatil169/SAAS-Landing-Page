

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { Suspense } from 'react'
import HolographicGlobe from './HolographicGlobe'
import HolographicGrid from './HolographicGrid'
import { ParticleField3D } from './ParticleField3D'
import { FloatingPanel } from './FloatingPanel'
import { PricingCard3D } from './PricingCard3D'
import TestimonialCube from './TestimonialCube'

export function ImmersiveSceneSimple() {
  return (
    <Canvas
      camera={{ position: [0, 0, 15], fov: 35 }}
      style={{ background: 'transparent', width: '100vw', height: '100vh' }}
      onCreated={({ gl, scene }) => {
        scene.fog = new THREE.Fog('#05010D', 8, 60)
        gl.setPixelRatio(window.devicePixelRatio)
        gl.setSize(window.innerWidth, window.innerHeight)
      }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
    >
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
        <ParticleField3D />
        
        {/* Floating CTA Panels */}
        <FloatingPanel 
          position={[-5, 2, -5]} 
          title="Get Started" 
          description="Start your AI journey today"
          color="#00F5FF"
        />
        
        <FloatingPanel 
          position={[5, -2, -5]} 
          title="Learn More" 
          description="Discover our AI capabilities"
          color="#FF00E5"
        />
        
        {/* Pricing Cards */}
        <PricingCard3D
          position={[-8, 0, -10]}
          title="Starter"
          price="$29/mo"
          features={["AI Analytics", "Basic Support", "10 Projects"]}
        />
        
        <PricingCard3D
          position={[0, 0, -10]}
          title="Professional"
          price="$99/mo"
          features={["Advanced AI", "Priority Support", "Unlimited Projects"]}
          isPro={true}
        />
        
        <PricingCard3D
          position={[8, 0, -10]}
          title="Enterprise"
          price="Custom"
          features={["Custom AI Models", "Dedicated Support", "White-label"]}
        />
        
        {/* Testimonial Cube */}
        <TestimonialCube
          position={[0, -5, -15]}
          testimonials={[
            { name: "Sarah Chen", role: "CEO, TechCorp", text: "Revolutionary AI platform!", rating: 5 },
            { name: "Mike Johnson", role: "CTO, StartupX", text: "Game-changing analytics", rating: 5 },
            { name: "Lisa Wang", role: "Marketing Director", text: "Incredible ROI boost", rating: 5 }
          ]}
        />
      </Suspense>
      
      <OrbitControls 
        enableZoom={true}
        enablePan={false}
        enableRotate={true}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </Canvas>
  )
}
