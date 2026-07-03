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
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleMute = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
    if (videoRef.current) {
      if (isHovered && videoSrc) {
        videoRef.current.play().catch(e => console.warn("Video play blocked:", e));
      } else {
        videoRef.current.pause();
      }
    }
  }, [isHovered, videoSrc]);

  return (
    <div 
      className="absolute inset-0 w-full h-full cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Fallback Image */}
      {fallbackSrc && (
        <img 
          src={fallbackSrc} 
          alt={title} 
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isHovered && videoSrc ? 'opacity-0' : 'opacity-80 group-hover:opacity-100'}`} 
          loading="lazy" 
        />
      )}

      {/* Video Element */}
      {videoSrc && (
        <video
          ref={videoRef}
          src={videoSrc}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
          loop
          playsInline
          muted={isMuted}
        />
      )}
      
      {/* Video Player UI Overlay */}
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
          />
          
          <div className="text-xs font-mono text-white/60 ml-auto flex gap-2 items-center bg-black/50 px-2 py-1 rounded border border-white/10 backdrop-blur">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            LIVE DEMO
          </div>
        </div>
      </div>
    </div>
  );
}
