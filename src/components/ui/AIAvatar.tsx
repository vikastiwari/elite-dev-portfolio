import React from 'react';
import { useStore } from '../../store/useStore';

import { audioEngine } from '../../utils/audioEngine';

export default function AIAvatar() {
  const isHackerMode = useStore(state => state.isHackerMode);
  const toggleHackerMode = useStore(state => state.toggleHackerMode);
  const isSwarmProcessing = useStore(state => state.isSwarmProcessing);

  if (isHackerMode && !isSwarmProcessing) return null; // Hide avatar when terminal is open, UNLESS swarm is processing!

  return (
    <div 
      className="fixed bottom-8 right-8 z-50 cursor-pointer group" 
      data-testid="ai-avatar"
      onClick={() => {
        audioEngine.playClick();
        toggleHackerMode();
      }}
      onMouseEnter={() => audioEngine.playHover()}
    >
      <div className={`relative flex items-center justify-center w-16 h-16 rounded-full bg-dark-800 border-2 ${isSwarmProcessing ? 'border-amber-500 shadow-[0_0_30px_var(--color-amber-500)]' : 'border-brand-500 shadow-[0_0_20px_var(--color-brand-500)]'} overflow-hidden group-hover:scale-110 transition-all duration-500`}>
        {/* Core pulsing AI eye */}
        <div className={`w-4 h-4 ${isSwarmProcessing ? 'bg-amber-400' : 'bg-brand-400'} rounded-full animate-pulse blur-[1px]`}></div>
        
        {/* Scanning ring */}
        <div className={`absolute inset-0 border ${isSwarmProcessing ? 'border-t-amber-400 animate-[spin_0.5s_linear_infinite]' : 'border-t-brand-400 animate-spin'} border-r-transparent border-b-transparent border-l-transparent rounded-full`}></div>
      </div>
      
      {/* Floating text */}
      <div className={`absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-dark-700 ${isSwarmProcessing ? 'text-amber-400 border-amber-500/50' : 'text-brand-400 border-brand-500/30'} text-xs px-2 py-1 rounded font-mono border group-hover:text-text-primary transition-colors`}>
        {isSwarmProcessing ? 'SWARM ACTIVE' : 'AI ASSISTANT'}
      </div>
    </div>
  );
}
