import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const ConsciousnessSphere = ({ mouse }) => {
  const sphereRef = useRef();
  const innerSphereRef = useRef();
  
  const holographicMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        mouse: { value: new THREE.Vector2() },
        color: { value: new THREE.Color('#F4D03F') }
      },
      vertexShader: `
        varying vec3 vPosition;
        varying vec3 vNormal;
        
        void main() {
          vPosition = position;
          vNormal = normal;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform vec2 mouse;
        uniform vec3 color;
        
        varying vec3 vPosition;
        varying vec3 vNormal;
        
        float random(vec2 st) {
          return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
        }
        
        void main() {
          float fresnel = pow(1.0 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
          
          // Neural network pattern
          vec2 grid = fract(vUv * 10.0);
          float pattern = step(0.95, grid.x) + step(0.95, grid.y);
          
          // Electrical sparks
          float spark = random(floor(vUv * 20.0) + floor(time * 2.0));
          spark = step(0.98, spark);
          
          vec3 finalColor = color * (fresnel + pattern * 0.5 + spark);
          float alpha = fresnel * 0.6 + pattern * 0.3 + spark * 0.8;
          
          gl_FragColor = vec4(finalColor, alpha);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide
    });
  }, []);
  
  useFrame((state) => {
    if (sphereRef.current) {
      // Breathing animation
      const scale = 1 + Math.sin(state.clock.getElapsedTime() * 0.5) * 0.05;
      sphereRef.current.scale.setScalar(scale);
      
      // Update shader uniforms
      sphereRef.current.material.uniforms.time.value = state.clock.getElapsedTime();
      sphereRef.current.material.uniforms.mouse.value.set(mouse.x, mouse.y);
    }
    
    if (innerSphereRef.current) {
      innerSphereRef.current.rotation.x += 0.001;
      innerSphereRef.current.rotation.y += 0.002;
    }
  });
  
  return (
    <group>
      <mesh ref={sphereRef} position={[0, 0, 0]}>
        <sphereGeometry args={[2, 64, 64]} />
        <primitive object={holographicMaterial} attach="material" />
      </mesh>
      <mesh ref={innerSphereRef} position={[0, 0, 0]} scale={0.8}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#48C9B0" transparent opacity={0.3} />
      </mesh>
    </group>
  );
};

export default ConsciousnessSphere;
