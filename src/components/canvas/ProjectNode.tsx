import React, { useState, useEffect, useRef, Suspense } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, RapierRigidBody } from '@react-three/rapier';
import { useVideoTexture, useTexture, Html } from '@react-three/drei';
import { useStore } from '../../store/useStore';
import * as THREE from 'three';

const GRAVITY_CONSTANT = 0.5;

function MediaMaterial({ theme, isLight, videoUrl, imageUrl, hovered }: { theme: any, isLight: boolean, videoUrl?: string, imageUrl?: string, hovered: boolean }) {
  const [videoTex, setVideoTex] = useState<THREE.VideoTexture | null>(null);
  const [imageTex, setImageTex] = useState<THREE.Texture | null>(null);

  // Load Image Texture safely without Suspense
  useEffect(() => {
    if (imageUrl) {
      const loader = new THREE.TextureLoader();
      loader.load(
        imageUrl, 
        (tex) => setImageTex(tex),
        undefined,
        (err) => console.warn("Failed to load fallback image:", imageUrl) // Fails silently, no crash!
      );
    }
  }, [imageUrl]);

  // Load Video Texture safely without Suspense
  useEffect(() => {
    if (hovered && videoUrl) {
      const vid = document.createElement("video");
      vid.src = videoUrl;
      vid.crossOrigin = "Anonymous";
      vid.loop = true;
      vid.muted = true;
      vid.playsInline = true;
      vid.autoplay = true;
      
      vid.play().catch(e => console.warn("Video autoplay blocked:", e));
      
      const tex = new THREE.VideoTexture(vid);
      setVideoTex(tex);

      return () => {
        vid.pause();
        vid.removeAttribute('src');
        vid.load();
        tex.dispose();
      };
    } else {
      setVideoTex(null);
    }
  }, [hovered, videoUrl]);

  if (hovered && videoTex) {
    return <meshBasicMaterial map={videoTex} toneMapped={false} />;
  }

  if (imageTex) {
    return (
      <meshPhysicalMaterial 
        map={imageTex}
        color={isLight ? '#ffffff' : theme.primary} 
        emissive={isLight ? '#ffffff' : '#000000'}
        emissiveIntensity={isLight ? 0.2 : 0}
        roughness={0.2} 
        metalness={0.8} 
        clearcoat={isLight ? 1.0 : 0.0}
      />
    );
  }

  return (
    <meshPhysicalMaterial 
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
        
        <MediaMaterial 
          theme={theme} 
          isLight={isLight} 
          videoUrl={project.media?.video} 
          imageUrl={project.media?.fallback} 
          hovered={hovered} 
        />
        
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
