import React from 'react';

interface VoiceIndicatorProps {
  isActive: boolean;
  volume: number; // 0 to 1
}

export const VoiceIndicator: React.FC<VoiceIndicatorProps> = ({ isActive, volume }) => {
  if (!isActive) return (
    <div className="w-32 h-32 rounded-full border-4 border-tcm-100 flex items-center justify-center">
       <div className="text-tcm-200 text-4xl">🎙️</div>
    </div>
  );

  // Amplify volume for visual effect
  const visualScale = 1 + (volume * 5); 

  return (
    <div className="relative w-48 h-48 flex items-center justify-center">
      {/* Outer ripples */}
      <div className="absolute inset-0 bg-tcm-200 rounded-full opacity-20 animate-[ping_2s_infinite]" />
      <div className="absolute inset-4 bg-tcm-300 rounded-full opacity-20 animate-[ping_2s_infinite_0.5s]" />
      
      {/* Core Orb */}
      <div 
        className="w-32 h-32 bg-gradient-to-br from-tcm-500 to-tcm-700 rounded-full shadow-lg shadow-tcm-200/50 flex items-center justify-center transition-transform duration-75 ease-linear"
        style={{ transform: `scale(${Math.max(1, Math.min(1.5, visualScale))})` }}
      >
        <div className="text-white text-4xl animate-pulse">
           🌿
        </div>
      </div>
      
      <div className="absolute -bottom-12 text-tcm-600 font-medium tracking-widest text-sm uppercase animate-pulse">
        Dr. Wei is listening
      </div>
    </div>
  );
};
