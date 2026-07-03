import React, { useEffect, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { useStore } from '../../store/useStore';
import * as THREE from 'three';

export default function CameraController() {
  const { camera } = useThree();
  const activeProject = useStore(state => state.activeProject);
  const isHackerMode = useStore(state => state.isHackerMode);

  useEffect(() => {
    const isCinematic = new URLSearchParams(window.location.search).get('cinematic') === 'true';

    if (isCinematic && !activeProject && !isHackerMode) {
      // 25 second cinematic timeline
      const tl = gsap.timeline();
      
      // Start slightly left and zoomed out
      tl.set(camera.position, { x: -15, y: 5, z: 20 });
      
      // 1. Pan across the Project Swarm (0-8s)
      tl.to(camera.position, { x: 10, y: 2, z: 12, duration: 8, ease: 'power1.inOut' });
      
      // 2. Zoom in close to the audio-reactive AI Avatar (8-16s)
      tl.to(camera.position, { x: 0, y: -2, z: 6, duration: 8, ease: 'power2.inOut' });
      
      // 3. Pull back to show the entire Matrix (16-25s)
      tl.to(camera.position, { x: 0, y: 0, z: 20, duration: 9, ease: 'power2.out' });
      
      return () => { tl.kill(); };
    } else {
      if (activeProject) {
        // Zoom into a node
        gsap.to(camera.position, {
          x: 0, y: 2, z: 5, duration: 1.5, ease: 'power3.inOut'
        });
      } else if (isHackerMode) {
        // Move camera back to view the whole matrix
        gsap.to(camera.position, {
          x: 0, y: 0, z: 25, duration: 2, ease: 'power2.inOut'
        });
      } else {
        // Default view
        gsap.to(camera.position, {
          x: 0, y: 0, z: 15, duration: 1.5, ease: 'power2.out'
        });
      }
    }
  }, [activeProject, isHackerMode, camera.position]);

  return null;
}
