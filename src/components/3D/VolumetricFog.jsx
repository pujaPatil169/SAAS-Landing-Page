import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const VolumetricFog = () => {
  const fogRef = useRef();
  
  const fogMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        color1: { value: new THREE.Color('#FEF9E7') },
        color2: { value: new THREE.Color('#EBF5FB') }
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
        uniform vec3 color1;
        uniform vec3 color2;
        
        varying vec3 vPosition;
        varying vec3 vNormal;
        
        float noise(vec3 p) {
          return sin(p.x) * sin(p.y) * sin(p.z);
        }
        
        void main() {
          float n = noise(vPosition * 0.1 + time * 0.02);
          float gradient = (vPosition.y + 10.0) / 20.0;
          vec3 color = mix(color1, color2, gradient);
          float alpha = (n + 1.0) * 0.15 * (1.0 - gradient * 0.5);
          
          gl_FragColor = vec4(color, alpha);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide
    });
  }, []);
  
  useFrame((state) => {
    if (fogRef.current) {
      fogRef.current.material.uniforms.time.value = state.clock.getElapsedTime();
    }
  });
  
  return (
    <mesh ref={fogRef} position={[0, 0, -5]} scale={[30, 20, 30]}>
      <boxGeometry args={[1, 1, 1]} />
      <primitive object={fogMaterial} attach="material" />
    </mesh>
  );
};

export default VolumetricFog;
