import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const GlassPanels = () => {
  const panelsRef = useRef([]);
  
  const glassMaterial = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      color: '#FDFEFE',
      transparent: true,
      opacity: 0.1,
      roughness: 0,
      metalness: 0,
      transmission: 0.9,
      thickness: 0.5,
      ior: 1.33,
    });
  }, []);
  
  useFrame((state) => {
    panelsRef.current.forEach((panel, i) => {
      if (panel) {
        panel.position.y = Math.sin(state.clock.getElapsedTime() + i) * 0.2;
        panel.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.5 + i) * 0.1;
      }
    });
  });
  
  const positions = [[-4, 0, -2], [4, 0, -2], [0, 3, -3]];
  
  return (
    <>
      {positions.map((pos, i) => (
        <mesh
          key={i}
          ref={(el) => (panelsRef.current[i] = el)}
          position={pos}
        >
          <boxGeometry args={[2, 3, 0.1]} />
          <primitive object={glassMaterial} attach="material" />
        </mesh>
      ))}
    </>
  );
};

export default GlassPanels;
