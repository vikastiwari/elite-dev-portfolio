import React, { useRef, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { audioEngine } from '../../utils/audioEngine';
import { useStore } from '../../store/useStore';

export default function AIAvatarCore() {
  const group = useRef<THREE.Group>(null);
  const { scene, nodes } = useGLTF('/avatar.glb') as any;
  const { mouse } = useThree();
  const toggleHackerMode = useStore(state => state.toggleHackerMode);

  // Fallback state if the RPM model structure is unexpected
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Ready Player Me avatars always have Wolf3D_Head and Wolf3D_Teeth
    // But we will be robust and just check if we have bones to track
    if (nodes && nodes.Head && nodes.Neck) {
      setIsReady(true);
    }
  }, [nodes]);

  useFrame((state) => {
    if (!group.current || !isReady) return;
    const time = state.clock.elapsedTime;

    // Subtle floating
    group.current.position.y = -1.5 + Math.sin(time * 2) * 0.05;

    // 1. Cursor Tracking (Head/Neck Bones)
    const neck = nodes.Neck || nodes.mixamorigNeck;
    const head = nodes.Head || nodes.mixamorigHead;
    
    if (neck && head) {
      // Map mouse coordinates to rotation angles (limited range)
      const targetX = -mouse.y * 0.5;
      const targetY = mouse.x * 0.8;
      
      neck.rotation.x = THREE.MathUtils.lerp(neck.rotation.x, targetX * 0.5, 0.1);
      neck.rotation.y = THREE.MathUtils.lerp(neck.rotation.y, targetY * 0.5, 0.1);
      
      head.rotation.x = THREE.MathUtils.lerp(head.rotation.x, targetX * 0.5, 0.1);
      head.rotation.y = THREE.MathUtils.lerp(head.rotation.y, targetY * 0.5, 0.1);
    } else {
      // Fallback if bones missing
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, mouse.x * 0.5, 0.1);
    }

    // 2. Audio-Reactive Lip Sync (Visemes) for Ready Player Me
    const freqData = audioEngine.getFrequencyData();
    if (freqData) {
      let sum = 0;
      // Focus on lower vocal frequencies for mouth movement
      const limit = Math.min(20, freqData.length);
      for (let i = 0; i < limit; i++) {
        sum += freqData[i];
      }
      const avg = sum / limit;
      // Normalize to 0-1 range for morph target influence
      const audioForce = Math.min(1.0, avg / 128.0);
      
      const headMesh = nodes.Wolf3D_Head;
      const teethMesh = nodes.Wolf3D_Teeth;

      if (headMesh && headMesh.morphTargetDictionary && headMesh.morphTargetInfluences) {
        const mouthOpenIndex = headMesh.morphTargetDictionary['mouthOpen'] || headMesh.morphTargetDictionary['viseme_O'];
        if (mouthOpenIndex !== undefined) {
          headMesh.morphTargetInfluences[mouthOpenIndex] = THREE.MathUtils.lerp(
            headMesh.morphTargetInfluences[mouthOpenIndex], 
            audioForce, 
            0.3
          );
        }
      }
      
      if (teethMesh && teethMesh.morphTargetDictionary && teethMesh.morphTargetInfluences) {
        const mouthOpenIndexTeeth = teethMesh.morphTargetDictionary['mouthOpen'] || teethMesh.morphTargetDictionary['viseme_O'];
        if (mouthOpenIndexTeeth !== undefined) {
          teethMesh.morphTargetInfluences[mouthOpenIndexTeeth] = THREE.MathUtils.lerp(
            teethMesh.morphTargetInfluences[mouthOpenIndexTeeth], 
            audioForce, 
            0.3
          );
        }
      }
    }
  });

  return (
    <group 
      ref={group} 
      position={[0, -1.5, 2]} // Positioned perfectly for RPM humanoid
      scale={2.5}
      data-testid="ai-avatar-core"
      onClick={(e) => {
        e.stopPropagation();
        toggleHackerMode();
      }}
      onPointerOver={() => { document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { document.body.style.cursor = 'auto'; }}
    >
      <primitive object={scene} />
      
      {/* PBR Environment for hyper-realistic metallic reflections */}
      <Environment preset="city" />
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} />
    </group>
  );
}

// We preload /avatar.glb so it loads instantly when the user drops it in!
useGLTF.preload('/avatar.glb');
