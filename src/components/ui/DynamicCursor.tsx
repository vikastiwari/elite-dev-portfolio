import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function DynamicCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let hasMoved = false;
    let isHovering = false;

    // Set initial state
    gsap.set(cursor, { x: mouseX, y: mouseY });

    const checkHoverState = (target: HTMLElement) => {
      const shouldHover = target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button') || target.classList.contains('magnetic');
      
      if (shouldHover && !isHovering) {
        isHovering = true;
        gsap.to(cursor, { scale: 2.5, backgroundColor: 'rgba(255, 255, 255, 1)', border: 'none', mixBlendMode: 'difference', duration: 0.3, overwrite: "auto" });
      } else if (!shouldHover && isHovering) {
        isHovering = false;
        gsap.to(cursor, { scale: 1, backgroundColor: 'transparent', border: '2px solid var(--color-primary)', mixBlendMode: 'normal', duration: 0.3, overwrite: "auto" });
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      if (!hasMoved) {
        gsap.to(cursor, { opacity: 1, duration: 0.3 });
        hasMoved = true;
      }
      
      gsap.to(cursor, {
        x: mouseX,
        y: mouseY,
        duration: 0.15,
        ease: "power2.out",
        overwrite: "auto"
      });
      
      checkHoverState(e.target as HTMLElement);
    };

    window.addEventListener('mousemove', onMouseMove);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <div 
      ref={cursorRef} 
      className="fixed top-0 left-0 w-6 h-6 border-2 border-[var(--color-primary)] rounded-full pointer-events-none z-[9999] transform -translate-x-1/2 -translate-y-1/2 hidden md:block opacity-0"
      style={{ willChange: 'transform' }}
    />
  );
}
