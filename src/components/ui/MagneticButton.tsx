import React, { useRef, useEffect } from 'react';
import type { ReactNode } from 'react';
import gsap from 'gsap';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
  target?: string;
  download?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  'data-testid'?: string;
}

export default function MagneticButton({
  children,
  className = '',
  href,
  target,
  download,
  onClick,
  disabled,
  type = 'button',
  'data-testid': testId,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLAnchorElement | HTMLButtonElement>(null);
  
  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;
    
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { left, top, width, height } = button.getBoundingClientRect();
      
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);
      
      gsap.to(button, {
        x: x * 0.4,
        y: y * 0.4,
        duration: 1,
        ease: 'elastic.out(1, 0.3)',
      });
    };
    
    const handleMouseLeave = () => {
      gsap.to(button, {
        x: 0,
        y: 0,
        duration: 1,
        ease: 'elastic.out(1, 0.3)',
      });
    };
    
    button.addEventListener('mousemove', handleMouseMove);
    button.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      button.removeEventListener('mousemove', handleMouseMove);
      button.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  if (href) {
    return (
      <a
        ref={buttonRef as any}
        href={href}
        download={download}
        className={`inline-flex items-center justify-center ${className}`}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        data-testid={testId}
      >
        {children}
      </a>
    );
  }
  
  return (
    <button
      ref={buttonRef as any}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center ${className}`}
      data-testid={testId}
    >
      {children}
    </button>
  );
}
