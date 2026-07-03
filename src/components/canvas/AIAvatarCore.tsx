import React, { useRef, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { audioEngine } from '../../utils/audioEngine';
import { useStore } from '../../store/useStore';

export default function AIAvatarCore() {
  const group = useRef<THREE.Group>(null);
  const { scene, nodes } = useGLTF('/RobotExpressive.glb') as any;
  const { mouse } = useThree();
  const toggleHackerMode = useStore(state => state.toggleHackerMode);
  
  const [headBone, setHeadBone] = useState<THREE.Bone | null>(null);
  const [neckBone, setNeckBone] = useState<THREE.Bone | null>(null);

  const [jawBone, setJawBone] = useState<THREE.Bone | null>(null);
  const [avatarMaterials, setAvatarMaterials] = useState<THREE.Material[]>([]);

  useEffect(() => {
    // Find the head and neck bones dynamically (works for Mixamo/Xbot)
    let foundHead = null;
    let foundNeck = null;
    let foundJaw = null;
    let mats: THREE.Material[] = [];

    scene.traverse((child: any) => {
      if (child.isBone) {
        if (child.name.toLowerCase().includes('head')) foundHead = child;
        if (child.name.toLowerCase().includes('neck')) foundNeck = child;
        if (child.name.toLowerCase().includes('jaw')) foundJaw = child;
      }
      
      // Make the materials look cyberpunk/holographic safely
      if (child.isMesh && child.material) {
        // Must clone to avoid modifying the cached GLTF material globally
        child.material = child.material.clone();
        
        // Enhance the existing material instead of replacing it
        child.material.transparent = true;
        child.material.opacity = 0.95; // More opaque for a solid look
        
        // Give it a cool cyan base with a purple emissive glow
        if (child.material.color) child.material.color.setHex(0x06b6d4);
        if (child.material.emissive) {
            child.material.emissive.setHex(0x8b5cf6);
            child.material.emissiveIntensity = 0.5;
        }
        
        // Set wireframe to false for a solid 3D look
        child.material.wireframe = false;
        mats.push(child.material);
      }
    });

    setHeadBone(foundHead);
    setNeckBone(foundNeck);
    setJawBone(foundJaw);
    setAvatarMaterials(mats);
  }, [scene]);

  useFrame((state) => {
    if (!group.current) return;
    const time = state.clock.elapsedTime;

    // Audio Reactivity
    const freqData = audioEngine.getFrequencyData();
    let audioForce = 0;
    if (freqData) {
      let sum = 0;
      const limit = Math.min(20, freqData.length);
      for (let i = 0; i < limit; i++) {
        sum += freqData[i];
      }
      audioForce = (sum / limit) / 255.0; // 0 to 1
    }

    // Dynamic Hover & Bop
    const bop = audioForce * 0.15;
    group.current.position.y = -2.5 + Math.sin(time * 2) * 0.05 + bop;
    
    // Pulse Emissive Color based on Audio (Colorful beat!)
    avatarMaterials.forEach((mat: any) => {
        if (mat.emissiveIntensity !== undefined) {
            mat.emissiveIntensity = 0.4 + (audioForce * 2.0); // Glows brightly on the beat!
        }
    });

    // 1. Digital Twin Cursor Tracking & Lip Sync
    if (neckBone && headBone) {
      // Amplified cursor tracking (X/Y follow)
      const targetX = -mouse.y * 1.5;
      const targetY = mouse.x * 2.0;
      
      // Robot nods to the beat!
      const nodAngle = audioForce * 0.3;

      neckBone.rotation.x = THREE.MathUtils.lerp(neckBone.rotation.x, targetX * 0.4 + nodAngle, 0.1);
      neckBone.rotation.y = THREE.MathUtils.lerp(neckBone.rotation.y, targetY * 0.4, 0.1);
      
      headBone.rotation.x = THREE.MathUtils.lerp(headBone.rotation.x, targetX * 0.6 + nodAngle, 0.1);
      headBone.rotation.y = THREE.MathUtils.lerp(headBone.rotation.y, targetY * 0.6, 0.1);
      
      // Lip sync / Jaw movement
      if (jawBone) {
          // Open jaw based on audio force
          jawBone.rotation.x = THREE.MathUtils.lerp(jawBone.rotation.x, audioForce * 0.5, 0.2);
      }
    } else {
      // Fallback: rotate the whole body if bones aren't found, tracking mouse aggressively
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, mouse.x * 1.5, 0.1);
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -mouse.y * 0.5, 0.1);
    }
  });

  return (
    <group 
      ref={group} 
      position={[0, -2.5, 1]} 
      scale={1.2}
      data-testid="ai-avatar-core"
      onClick={(e) => {
        e.stopPropagation();
        toggleHackerMode();
      }}
      onPointerOver={() => { document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { document.body.style.cursor = 'auto'; }}
    >
      <primitive object={scene} />
      
      {/* PBR Environment for hyper-realistic lighting */}
      <Environment preset="city" />
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 10, 5]} intensity={1.5} color="#00ffcc" />
      <pointLight position={[-5, 5, 5]} intensity={1.0} color="#ff00ff" />
    </group>
  );
}

useGLTF.preload('/RobotExpressive.glb');
