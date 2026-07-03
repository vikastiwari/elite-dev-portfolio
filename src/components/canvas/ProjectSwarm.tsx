import React, { useMemo } from 'react';
import { PORTFOLIO_CONFIG } from '../../config/portfolio.config';
import { useStore } from '../../store/useStore';
import ProjectNode from './ProjectNode';

export default function ProjectSwarm() {
  const projects = PORTFOLIO_CONFIG.projectMatrix;
  const count = projects.length;
  const themeIndex = useStore((state) => state.themeIndex);
  const theme = PORTFOLIO_CONFIG.themeEngine[themeIndex].tokens;
  const isLight = theme.background.toLowerCase() === '#ffffff';

  const positions = useMemo(() => {
    return Array.from({ length: count }, () => [
      (Math.random() - 0.5) * 10,
      (Math.random() - 0.5) * 10,
      (Math.random() - 0.5) * 10,
    ]) as [number, number, number][];
  }, [count]);

  return (
    <>
      {projects.map((project, i) => (
        <ProjectNode 
          key={project.id} 
          project={project} 
          initialPosition={positions[i]} 
          theme={theme} 
          isLight={isLight} 
        />
      ))}
    </>
  );
}
