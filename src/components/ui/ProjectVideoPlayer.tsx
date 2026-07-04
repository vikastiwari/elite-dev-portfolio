import React, { useState, useEffect } from 'react';

interface ProjectVideoPlayerProps {
  fallbackSrc?: string;
  videoSrc?: string;
  title: string;
}

export default function ProjectVideoPlayer({ fallbackSrc, videoSrc, title }: ProjectVideoPlayerProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Prevent background scrolling and handle transition when modal is open
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
      // Slight delay to allow DOM render before fading in
      setTimeout(() => setIsVisible(true), 10);
    } else {
      setIsVisible(false);
      // Wait for fade out transition before unmounting
      setTimeout(() => {
        document.body.style.overflow = 'unset';
      }, 300);
    }
  }, [isModalOpen]);

  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <div 
        className="absolute inset-0 w-full h-full cursor-pointer group"
        onClick={() => {
          if (videoSrc) setIsModalOpen(true);
        }}
      >
        {/* Fallback Image / Thumbnail */}
        {fallbackSrc && (
          <img 
            src={fallbackSrc} 
            alt={title} 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            loading="lazy" 
          />
        )}
        
        {/* Play Button Overlay (Only if video exists) */}
        {videoSrc && (
          <div className="absolute inset-0 bg-dark-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-brand-500/80 text-white flex items-center justify-center shadow-[0_0_30px_var(--color-brand-500)] backdrop-blur-sm transform transition-transform group-hover:scale-110">
              <i className="fa-solid fa-play text-2xl ml-1"></i>
            </div>
          </div>
        )}

        {/* Live Demo Badge */}
        {videoSrc && (
          <div className="absolute bottom-4 right-4 z-10">
            <div className="text-xs font-mono text-white flex gap-2 items-center bg-black/70 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-md shadow-lg group-hover:border-brand-500/50 transition-colors">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              LIVE DEMO
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Video Modal */}
      {isModalOpen && videoSrc && (
        <div 
          className={`fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 md:p-8 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
          onClick={closeModal}
        >
          <button 
            onClick={closeModal}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 hover:rotate-90 transition-all duration-300 z-[101]"
          >
            <i className="fa-solid fa-xmark text-2xl"></i>
          </button>
          
          <div 
            className={`w-full max-w-6xl aspect-video bg-black rounded-xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-white/10 relative transition-transform duration-300 delay-100 ${isVisible ? 'scale-100' : 'scale-95'}`}
            onClick={(e) => e.stopPropagation()} // Prevent modal close when clicking video
          >
            <video 
              src={videoSrc}
              className="w-full h-full object-contain"
              controls
              autoPlay
              preload="auto"
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}
    </>
  );
}
