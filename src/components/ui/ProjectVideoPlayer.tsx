import React, { useState, useRef, useEffect } from 'react';

interface ProjectVideoPlayerProps {
  fallbackSrc?: string;
  videoSrc?: string;
  title: string;
}

export default function ProjectVideoPlayer({ fallbackSrc, videoSrc, title }: ProjectVideoPlayerProps) {
  const [isMuted, setIsMuted] = useState(true);
  const [volume, setVolume] = useState(50);
  const [isHovered, setIsHovered] = useState(false);
  const [hasHovered, setHasHovered] = useState(false); // Used to lazy-load the video element
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleMute = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    const val = parseInt(e.target.value);
    setVolume(val);
    setIsMuted(val === 0);
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.volume = volume / 100;
      videoRef.current.muted = isMuted;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isHovered) {
      setHasHovered(true);
    }
    
    // Slight delay to allow video element to mount if it hasn't yet
    const timeout = setTimeout(() => {
      if (videoRef.current) {
        if (isHovered && videoSrc) {
          videoRef.current.play().catch(e => console.warn("Video play blocked:", e));
        } else {
          videoRef.current.pause();
        }
      }
    }, 50);
    
    return () => clearTimeout(timeout);
  }, [isHovered, videoSrc]);

  return (
    <div 
      className="absolute inset-0 w-full h-full cursor-pointer group/video"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Fallback Image */}
      {fallbackSrc && (
        <img 
          src={fallbackSrc} 
          alt={title} 
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${isHovered && videoSrc ? 'opacity-0' : 'opacity-80 group-hover/video:opacity-100'}`} 
          loading="lazy" 
        />
      )}

      {/* Video Element - Only mounts AFTER the first hover to save massive amounts of performance */}
      {videoSrc && hasHovered && (
        <video
          ref={videoRef}
          src={videoSrc}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
          loop
          playsInline
          muted={isMuted}
          preload="auto"
        />
      )}
      
      {/* Video Player UI Overlay */}
      {videoSrc && (
        <div className={`absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-dark-900 via-dark-900/80 to-transparent transition-opacity duration-300 z-20 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex items-center gap-4 text-white">
            <button 
              onClick={toggleMute}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-black/50 hover:bg-brand-500/50 backdrop-blur transition-colors border border-white/10"
              title={isMuted ? "Unmute" : "Mute"}
            >
              <i className={`fa-solid text-sm ${isMuted ? 'fa-volume-xmark' : volume > 50 ? 'fa-volume-high' : 'fa-volume-low'}`}></i>
            </button>
            
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={isMuted ? 0 : volume} 
              onChange={handleVolumeChange}
              className="w-24 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-brand-500"
              onClick={(e) => e.stopPropagation()}
            />
            
            <div className="text-xs font-mono text-white/60 ml-auto flex gap-2 items-center bg-black/50 px-2 py-1 rounded border border-white/10 backdrop-blur">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              LIVE DEMO
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
