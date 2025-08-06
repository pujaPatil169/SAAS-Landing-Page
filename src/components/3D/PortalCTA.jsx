import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float } from '@react-three/drei';
import * as THREE from 'three';

const PortalCTA = ({ onClick, isHovered, onHover }) => {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      const scale = hovered ? 1.1 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.1);
    }
  });

  return (
    <Float floatIntensity={2} rotationIntensity={1}>
      <group position={[0, -2, 0]}>
        {/* Portal Ring */}
        <mesh
          ref={meshRef}
          onClick={onClick}
          onPointerOver={() => {
            setHovered(true);
            onHover(true);
          }}
          onPointerOut={() => {
            setHovered(false);
            onHover(false);
          }}
        >
          <torusGeometry args={[1.5, 0.3, 16, 100]} />
          <meshStandardMaterial
            color={hovered ? "#00F5FF" : "#FFD700"}
            emissive={hovered ? "#004444" : "#442200"}
            emissiveIntensity={hovered ? 0.5 : 0.2}
            transparent
            opacity={0.9}
          />
        </mesh>

        {/* Inner Sphere */}
        <mesh position={[0, 0, 0]} scale={hovered ? 0.8 : 0.7}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial
            color="#00F5FF"
            emissive="#001122"
            emissiveIntensity={0.3}
            transparent
            opacity={0.6}
          />
        </mesh>

        {/* Text */}
        <Text
          position={[0, 0, 0.1]}
          fontSize={0.3}
          color="white"
          anchorX="center"
          anchorY="middle"
          fontWeight="bold"
        >
          ENTER
        </Text>
      </group>
    </Float>
  );
};

export default PortalCTA;
