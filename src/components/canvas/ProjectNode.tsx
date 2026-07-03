import React, { useState, useRef, Suspense } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, RapierRigidBody } from '@react-three/rapier';
import { useVideoTexture, useTexture, Html } from '@react-three/drei';
import { useStore } from '../../store/useStore';
import * as THREE from 'three';

const GRAVITY_CONSTANT = 0.5;

function VideoMaterial({ url }: { url: string }) {
  // We only load the video texture if hovered to save bandwidth and GPU
  const texture = useVideoTexture(url, { muted: true, loop: true, start: true });
  return <meshBasicMaterial map={texture} toneMapped={false} />;
}

function FallbackMaterial({ url, theme, isLight }: { url: string, theme: any, isLight: boolean }) {
  const texture = useTexture(url);
  return (
    <meshPhysicalMaterial 
      map={texture}
      color={isLight ? '#ffffff' : theme.primary} 
      emissive={isLight ? '#ffffff' : '#000000'}
      emissiveIntensity={isLight ? 0.2 : 0}
      roughness={0.2} 
      metalness={0.8} 
      clearcoat={isLight ? 1.0 : 0.0}
    />
  );
}

export default function ProjectNode({ project, initialPosition, theme, isLight }: any) {
  const api = useRef<RapierRigidBody>(null);
  const [hovered, setHovered] = useState(false);
  const setActiveProject = useStore((state) => state.setActiveProject);

  useFrame(() => {
    if (!api.current) return;
    const pos = api.current.translation();
    const distance = Math.sqrt(pos.x ** 2 + pos.y ** 2 + pos.z ** 2);
    const forceMag = (GRAVITY_CONSTANT * 1) / (distance ** 2 + 0.1); 
    
    api.current.applyImpulse({
      x: -pos.x * forceMag,
      y: -pos.y * forceMag,
      z: -pos.z * forceMag,
    }, true);
  });

  return (
    <RigidBody
      ref={api}
      position={initialPosition}
      colliders="cuboid"
      restitution={0.8}
      friction={0.1}
      linearDamping={0.5}
    >
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          setActiveProject(project.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        {/* Use a Box instead of Sphere for better video aspect ratio mapping */}
        <boxGeometry args={[1.6, 0.9, 0.2]} />
        
        <Suspense fallback={<FallbackMaterial url={project.media.fallback} theme={theme} isLight={isLight} />}>
          {hovered && project.media.video ? (
            <VideoMaterial url={project.media.video} />
          ) : (
            <FallbackMaterial url={project.media.fallback} theme={theme} isLight={isLight} />
          )}
        </Suspense>
        
        {hovered && (
          <Html center position={[0, -0.8, 0]}>
            <div className="bg-black/80 text-[var(--color-primary)] px-3 py-1 rounded font-mono text-xs whitespace-nowrap border border-[var(--color-primary)]/30 backdrop-blur-md animate-pulse">
              {project.title}
            </div>
          </Html>
        )}
      </mesh>
    </RigidBody>
  );
}
