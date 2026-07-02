import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Icosahedron, MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

function Scene() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.15;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
      <Icosahedron ref={meshRef} args={[1.6, 2]}>
        <MeshDistortMaterial 
          color="#38bdf8" 
          envMapIntensity={1} 
          clearcoat={1} 
          clearcoatRoughness={0.1} 
          metalness={0.8} 
          roughness={0.2} 
          distort={0.3} 
          speed={2} 
          wireframe={true} 
        />
      </Icosahedron>
      {/* Inner glowing core */}
      <Icosahedron args={[0.8, 1]}>
         <meshStandardMaterial color="#6366f1" emissive="#6366f1" emissiveIntensity={2} wireframe={false} />
      </Icosahedron>
    </Float>
  );
}

export default function HeroConstruct() {
  return (
    <div className="w-full h-full min-h-[400px]">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={1.5} color="#f50057" />
        <Scene />
      </Canvas>
    </div>
  );
}
