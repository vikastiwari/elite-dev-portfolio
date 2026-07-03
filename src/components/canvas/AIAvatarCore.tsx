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
  
  // Track global mouse position regardless of canvas bounds
  const globalMouse = useRef({ x: 0, y: 0 });
  const lipLightRef = useRef<THREE.PointLight | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      globalMouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      globalMouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    let foundHead = null;
    let foundNeck = null;
    let foundJaw = null;
    let mats: THREE.Material[] = [];

    scene.traverse((child: any) => {
      if (child.isBone) {
        if (child.name.toLowerCase().includes('head')) foundHead = child;
        if (child.name.toLowerCase().includes('neck')) foundNeck = child;
        if (child.name.toLowerCase().includes('jaw')) {
            foundJaw = child;
            // Attach a neon light directly to the jaw bone for the lips!
            if (!lipLightRef.current) {
                const pl = new THREE.PointLight(0xff00ff, 0, 1.5);
                pl.position.set(0, 0.05, 0.1); // Slightly forward to illuminate lips
                child.add(pl);
                lipLightRef.current = pl;
            }
        }
      }
      
      if (child.isMesh && child.material) {
        child.material = child.material.clone();
        child.material.transparent = true;
        child.material.opacity = 0.95;
        
        // Metallic properties
        if (child.material.metalness !== undefined) child.material.metalness = 0.9;
        if (child.material.roughness !== undefined) child.material.roughness = 0.2;
        
        if (child.material.color) child.material.color.setHex(0x64748b); // Slate grey base
        
        // Accents based on body parts
        let emissiveColor = 0x38bdf8; // Default cyan
        const name = child.name.toLowerCase();
        if (name.includes('head') || name.includes('eye')) emissiveColor = 0xa855f7; // Purple
        else if (name.includes('arm') || name.includes('hand')) emissiveColor = 0xf59e0b; // Amber
        else if (name.includes('leg') || name.includes('foot')) emissiveColor = 0x10b981; // Emerald
        else if (name.includes('body') || name.includes('spine') || name.includes('torso')) emissiveColor = 0xef4444; // Red
        
        if (child.material.emissive) {
            child.material.emissive.setHex(emissiveColor);
            child.material.emissiveIntensity = 0.5;
        }
        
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

    // Dynamic Hover & Aggressive Pulse (Scaling)
    const bop = audioForce * 0.15;
    group.current.position.y = -2.5 + Math.sin(time * 2) * 0.05 + bop;
    group.current.scale.setScalar(1.2 + audioForce * 0.25); // Aggressive scaling pulse
    
    avatarMaterials.forEach((mat: any) => {
        if (mat.emissiveIntensity !== undefined) {
            mat.emissiveIntensity = 0.5 + (audioForce * 2.5); // Pulse on beat
        }
    });

    // Animate the neon lip light
    if (lipLightRef.current) {
        lipLightRef.current.intensity = audioForce * 8.0; // Very bright flash on audio
        lipLightRef.current.color.setHSL((hue + 0.5) % 1, 1.0, 0.5); // Complementary color to the body
    }

    // 1. Digital Twin Cursor Tracking (Global Mouse) & Lip Sync
    if (neckBone && headBone) {
      const targetX = -globalMouse.current.y * 1.5;
      const targetY = globalMouse.current.x * 2.0;
      
      const nodAngle = audioForce * 0.4;

      neckBone.rotation.x = THREE.MathUtils.lerp(neckBone.rotation.x, targetX * 0.4 + nodAngle, 0.15);
      neckBone.rotation.y = THREE.MathUtils.lerp(neckBone.rotation.y, targetY * 0.4, 0.15);
      
      headBone.rotation.x = THREE.MathUtils.lerp(headBone.rotation.x, targetX * 0.6 + nodAngle, 0.15);
      headBone.rotation.y = THREE.MathUtils.lerp(headBone.rotation.y, targetY * 0.6, 0.15);
      
      if (jawBone) {
          // Open jaw dramatically based on audio force for lip sync
          jawBone.rotation.x = THREE.MathUtils.lerp(jawBone.rotation.x, audioForce * 0.8, 0.25);
      }
    } else {
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, globalMouse.current.x * 1.5, 0.15);
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -globalMouse.current.y * 0.5, 0.15);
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
