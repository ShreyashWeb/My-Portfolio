import React, { useState, useEffect } from 'react';

const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setFadeOut(true);
            setTimeout(onComplete, 500); // Wait for fade out animation
          }, 300);
          return 100;
        }
        // Random increments to look like a realistic assets/network load
        const increment = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + increment, 100);
      });
    }, 85);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className={`fixed inset-0 bg-[#050824] z-50 flex flex-col items-center justify-center transition-opacity duration-500 ease-in-out ${
      fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
    }`}>
      {/* Background radial glow */}
      <div className="absolute w-[300px] h-[300px] rounded-full bg-[#8245ec]/10 blur-[100px] pointer-events-none animate-pulse"></div>
      
      {/* Brand logo tag */}
      <div className="relative mb-6 select-none flex flex-col items-center">
        <div className="text-3xl font-bold tracking-widest text-white z-10 animate-pulse">
          <span className="text-[#8245ec]">&lt;</span>
          <span>Shreyash</span>
          <span className="text-[#8245ec]">/</span>
          <span>Tekriwal</span>
          <span className="text-[#8245ec]">&gt;</span>
        </div>
        <div className="text-xs text-gray-500 uppercase tracking-widest mt-2 animate-pulse">
          Initializing Portfolio...
        </div>
      </div>

      {/* Futuristic Progress Bar */}
      <div className="w-64 h-[4px] bg-slate-800/80 rounded-full overflow-hidden relative mb-4 border border-slate-700/20">
        <div 
          className="h-full bg-gradient-to-r from-[#8245ec] to-[#a855f7] rounded-full transition-all duration-100 ease-out shadow-[0_0_12px_#8245ec]"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Percentage Indicator */}
      <div className="text-sm font-semibold text-purple-400 tracking-wider">
        {progress}%
      </div>
    </div>
  );
};

export default Preloader;
