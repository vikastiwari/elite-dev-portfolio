import React, { useEffect, useState } from 'react';
import { useStore } from '../../store/useStore';
import { PORTFOLIO_CONFIG } from '../../config/portfolio.config';

export default function VideoModal() {
  const activeProjectId = useStore((state) => state.activeProject);
  const setActiveProject = useStore((state) => state.setActiveProject);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (activeProjectId) {
      setIsVisible(true);
      document.body.style.overflow = 'hidden'; // prevent scrolling
    } else {
      setIsVisible(false);
      document.body.style.overflow = '';
    }
  }, [activeProjectId]);

  if (!activeProjectId || !isVisible) return null;

  const project = PORTFOLIO_CONFIG.projectMatrix.find(p => p.id === activeProjectId);
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm transition-opacity duration-300">
      <div 
        className="relative w-full max-w-5xl bg-dark-900 border border-[var(--color-primary)]/30 rounded-xl overflow-hidden shadow-2xl shadow-[var(--color-primary)]/20"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-white/10 bg-dark-800">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></span>
            <h3 className="font-display font-bold text-xl text-white">{project.title} <span className="text-white/50 text-sm font-mono">- LIVE DEMO</span></h3>
          </div>
          <button 
            onClick={() => setActiveProject(null)}
            className="text-white/50 hover:text-white transition-colors w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10"
          >
            <i className="fa-solid fa-xmark text-lg"></i>
          </button>
        </div>
        
        {/* Video Player */}
        <div className="aspect-video bg-black w-full relative">
          {project.media?.video ? (
            <video 
              src={project.media.video} 
              autoPlay 
              controls 
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-white/50 font-mono">
              <i className="fa-solid fa-video-slash text-4xl mb-4"></i>
              <p>NO VIDEO SIGNAL FOUND</p>
            </div>
          )}
        </div>
        
        {/* Footer */}
        <div className="p-4 bg-dark-800 border-t border-white/10 font-mono text-sm flex flex-wrap gap-2 text-[var(--color-primary)]">
           {project.techStack.map(tech => (
               <span key={tech} className="px-2 py-1 bg-[var(--color-primary)]/10 rounded">{tech}</span>
           ))}
        </div>
      </div>
    </div>
  );
}
