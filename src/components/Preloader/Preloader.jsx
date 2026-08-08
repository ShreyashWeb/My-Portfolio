import React, { useState, useEffect, useMemo } from 'react';

const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hasMoved, setHasMoved] = useState(false);

  // Dynamic system boot log messages with status codes
  const logMessages = [
    { range: [0, 12], status: 'BOOT ', text: 'LAUNCHING CORE PORTFOLIO ENGINE' },
    { range: [13, 25], status: 'SKILL', text: 'LOADING TECH STACK: REACT, NODE, SQL' },
    { range: [26, 38], status: 'WORK ', text: 'COMPILING RECENT PROJECTS & ARCHIVE' },
    { range: [39, 50], status: ' EXP ', text: 'CACHING WORK EXPERIENCE & TIMELINE' },
    { range: [51, 63], status: 'EDU  ', text: 'LOADED ACADEMIC HISTORY MODULES' },
    { range: [64, 76], status: 'VIEW ', text: 'BUILDING USER INTERFACE HIERARCHY' },
    { range: [77, 88], status: 'OPT  ', text: 'TUNING PERFORMANCE & ANIMATION FLOWS' },
    { range: [89, 97], status: 'SEC  ', text: 'SECURING CONNECTION INTEGRITY' },
    { range: [98, 100], status: 'READY', text: 'PORTFOLIO COMPILED SUCCESSFULLY. WELCOME!' }
  ];

  // Track mouse coordinates for interactive spotlight glow
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      setHasMoved(true);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Set up loading progress simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setFadeOut(true);
            setTimeout(onComplete, 800); // Wait for zoom & fade out animation
          }, 500);
          return 100;
        }
        // Realistic step-wise progress increments
        const increment = Math.floor(Math.random() * 8) + 3;
        return Math.min(prev + increment, 100);
      });
    }, 75);

    return () => clearInterval(interval);
  }, [onComplete]);

  // Generate particles once to ensure stable positions and drift
  const particles = useMemo(() => {
    return Array.from({ length: 22 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 6}s`,
      duration: `${Math.random() * 5 + 4}s`,
      size: Math.random() * 3.5 + 1.5, // 1.5px to 5px
    }));
  }, []);

  // Filter logs based on current progress
  const activeLogs = logMessages.filter(msg => progress >= msg.range[0]);
  const displayedLogs = activeLogs.slice(-4); // Show the last 4 logs for a busier log look

  // Spotlight styles based on cursor tracking
  const spotlightStyle = hasMoved ? {
    background: `radial-gradient(700px circle at ${mousePos.x}px ${mousePos.y}px, rgba(130, 69, 236, 0.15), transparent 75%)`
  } : {
    background: `radial-gradient(700px circle at 50% 50%, rgba(130, 69, 236, 0.15), transparent 75%)`
  };

  return (
    <div className={`fixed inset-0 bg-[#020412] z-50 flex flex-col items-center justify-center transition-all duration-800 cubic-bezier(0.16, 1, 0.3, 1) ${
      fadeOut ? 'opacity-0 scale-[1.08] blur-sm pointer-events-none' : 'opacity-100 scale-100'
    }`}>
      {/* Custom Styles Injection */}
      <style>{`
        @keyframes spin-clockwise {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes spin-counter {
          0% { transform: rotate(360deg); }
          100% { transform: rotate(0deg); }
        }
        @keyframes radar-sweep {
          0% { transform: rotate(0deg); opacity: 0.1; }
          50% { opacity: 0.4; }
          100% { transform: rotate(360deg); opacity: 0.1; }
        }
        @keyframes float-particle {
          0% {
            transform: translateY(0) scale(0.6);
            opacity: 0;
          }
          10% {
            opacity: 0.7;
          }
          90% {
            opacity: 0.7;
          }
          100% {
            transform: translateY(-115vh) scale(1.1);
            opacity: 0;
          }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.7; }
        }
        @keyframes blink-cursor {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes logo-glitch {
          0%, 92%, 97%, 100% {
            transform: skew(0deg);
            filter: drop-shadow(0 0 4px rgba(130, 69, 236, 0.8)) drop-shadow(0 0 10px rgba(130, 69, 236, 0.3));
          }
          93% {
            transform: skew(4deg) scale(0.99);
            filter: drop-shadow(-3px 0 #ef4444) drop-shadow(3px 0 #3b82f6);
            color: #f1f5f9;
          }
          95% {
            transform: skew(-4deg) scale(1.01);
            filter: drop-shadow(3px 0 #ec4899) drop-shadow(-3px 0 #10b981);
            color: #f8fafc;
          }
        }
        @keyframes scanline {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        
        .animate-spin-slow {
          animation: spin-clockwise 24s linear infinite;
        }
        .animate-spin-reverse {
          animation: spin-counter 14s linear infinite;
        }
        .animate-radar {
          animation: radar-sweep 4s linear infinite;
        }
        .animate-pulse-glow {
          animation: pulse-glow 2.5s ease-in-out infinite;
        }
        .animate-blink {
          animation: blink-cursor 0.7s step-end infinite;
        }
        .animate-glitch {
          animation: logo-glitch 4.5s infinite;
        }
        .tech-grid {
          background-size: 40px 40px;
          background-image: 
            linear-gradient(to right, rgba(130, 69, 236, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(130, 69, 236, 0.04) 1px, transparent 1px);
        }
        .scanline-effect::after {
          content: " ";
          display: block;
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
          background-size: 100% 4px, 6px 100%;
          z-index: 20;
          pointer-events: none;
        }
        .hud-corner {
          width: 15px;
          height: 15px;
          border-color: rgba(130, 69, 236, 0.3);
        }
      `}</style>

      {/* Retro Cyber Scanline overlay */}
      <div className="absolute inset-0 scanline-effect pointer-events-none z-30 opacity-40" />

      {/* Scanning Horizontal Light Beam */}
      <div className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#8245ec]/25 to-transparent pointer-events-none z-20"
           style={{
             animation: 'scanline 6s linear infinite',
             boxShadow: '0 0 15px rgba(130, 69, 236, 0.3)'
           }}
      />

      {/* Cybernetic Tech Grid */}
      <div className="absolute inset-0 tech-grid opacity-85 pointer-events-none" />

      {/* Interactive Cursor Spotlight Glow */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-10"
        style={spotlightStyle}
      />

      {/* Floating Particles Embers */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute bg-gradient-to-t from-[#8245ec]/40 to-[#a855f7]/80 rounded-full"
            style={{
              left: p.left,
              bottom: '-10px',
              width: `${p.size}px`,
              height: `${p.size}px`,
              animation: `float-particle ${p.duration} linear infinite`,
              animationDelay: p.delay,
              filter: 'drop-shadow(0 0 3px #8245ec)',
            }}
          />
        ))}
      </div>

      {/* HUD Edge Brackets and Information Overlays */}
      {/* Top-Left */}
      <div className="hidden sm:flex absolute top-8 left-8 text-slate-500 font-mono text-[9px] flex-col gap-1 pt-3 pl-3 pointer-events-none z-20 select-none">
        <div className="absolute top-0 left-0 hud-corner border-t-2 border-l-2" />
        <span className="text-slate-400 font-bold tracking-wider">PORTAL_INIT // SECURE</span>
        <span className="opacity-60">LOC // LUCKNOW, INDIA</span>
      </div>

      {/* Top-Right */}
      <div className="hidden sm:flex absolute top-8 right-8 text-slate-500 font-mono text-[9px] flex-col items-end gap-1 pt-3 pr-3 pointer-events-none z-20 select-none">
        <div className="absolute top-0 right-0 hud-corner border-t-2 border-r-2" />
        <span className="text-purple-400 font-bold tracking-wider">NET_STATUS // STABLE</span>
        <span className="opacity-60">TUNNEL // SSL_ENCRYPTED</span>
      </div>

      {/* Bottom-Left */}
      <div className="hidden sm:flex absolute bottom-8 left-8 text-slate-500 font-mono text-[9px] flex-col gap-1 pb-3 pl-3 pointer-events-none z-20 select-none">
        <div className="absolute bottom-0 left-0 hud-corner border-b-2 border-l-2" />
        <span className="text-slate-400">SHREYASH TEKRIWAL</span>
        <span className="opacity-60">ROLE // SOFTWARE DEVELOPER</span>
      </div>

      {/* Bottom-Right */}
      <div className="hidden sm:flex absolute bottom-8 right-8 text-slate-500 font-mono text-[9px] flex-col items-end gap-1 pb-3 pr-3 pointer-events-none z-20 select-none">
        <div className="absolute bottom-0 right-0 hud-corner border-b-2 border-r-2" />
        <span className="text-purple-400 tracking-wider">SYS_CORE // VITE + REACT</span>
        <span className="opacity-60">STATUS // DEPLOYMENT_READY</span>
      </div>

      {/* Main content vertical container */}
      <div className="relative flex flex-col items-center justify-center gap-10 z-20 select-none">
        
        {/* Brand Logo & Cyber Tag */}
        <div className="flex flex-col items-center">
          <div className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-[0.1em] sm:tracking-[0.15em] text-white animate-glitch transition-all duration-300 text-center">
            <span className="text-[#8245ec] font-bold">&lt;</span>
            <span>SHREYASH</span>
            <span className="text-[#8245ec] font-bold">/</span>
            <span>TEKRIWAL</span>
            <span className="text-[#8245ec] font-bold">&gt;</span>
          </div>
          <div className="text-xs text-purple-400/70 font-semibold uppercase tracking-[0.35em] mt-4 animate-pulse-glow font-mono">
            // INITIALIZING DIGITAL PORTFOLIO
          </div>
        </div>

        {/* Quantum HUD SVG Circular Loader */}
        <div className="relative flex items-center justify-center">
          <svg className="w-56 h-56 sm:w-60 sm:h-60 relative z-10" viewBox="0 0 200 200">
            <defs>
              <linearGradient id="hudGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8245ec" />
                <stop offset="50%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Static outer boundary scale ticks */}
            <circle
              cx="100"
              cy="100"
              r="94"
              fill="transparent"
              stroke="#1e293b"
              strokeWidth="1.5"
              strokeDasharray="2, 6"
              opacity="0.5"
            />

            {/* Outer dashed spinning compass ring */}
            <circle
              cx="100"
              cy="100"
              r="87"
              fill="transparent"
              stroke="#334155"
              strokeWidth="2"
              strokeDasharray="12, 18"
              className="animate-spin-slow"
              style={{ transformOrigin: 'center' }}
            />

            {/* Middle counter-spinning futuristic HUD ring */}
            <circle
              cx="100"
              cy="100"
              r="78"
              fill="transparent"
              stroke="#8245ec"
              strokeWidth="1.5"
              strokeDasharray="5, 20, 20, 5"
              className="animate-spin-reverse"
              opacity="0.6"
              style={{ transformOrigin: 'center' }}
            />

            {/* Glowing sweep radar line */}
            <line
              x1="100"
              y1="100"
              x2="100"
              y2="22"
              stroke="#8245ec"
              strokeWidth="1.5"
              opacity="0.4"
              className="animate-radar"
              style={{ transformOrigin: 'center' }}
            />

            {/* Inner dynamic progress ring */}
            <circle
              cx="100"
              cy="100"
              r="68"
              fill="transparent"
              stroke="url(#hudGradient)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 68}
              strokeDashoffset={2 * Math.PI * 68 * (1 - progress / 100)}
              style={{
                transform: 'rotate(-90deg)',
                transformOrigin: 'center',
                transition: 'stroke-dashoffset 0.15s ease-out',
                filter: 'url(#glow)',
              }}
            />

            {/* Rotating central Hexagon core */}
            <polygon
              points="100,56 138,78 138,122 100,144 62,122 62,78"
              fill="transparent"
              stroke="#a855f7"
              strokeWidth="1"
              opacity="0.15"
              className="animate-spin-slow"
              style={{ transformOrigin: 'center' }}
            />

            {/* Inner dashed boundary ring */}
            <circle
              cx="100"
              cy="100"
              r="58"
              fill="transparent"
              stroke="#475569"
              strokeWidth="1"
              strokeDasharray="3, 8"
              opacity="0.4"
            />
          </svg>

          {/* Central progress value overlay */}
          <div className="absolute flex flex-col items-center justify-center font-mono">
            <span className="text-3xl font-extrabold text-white tracking-tighter filter drop-shadow-[0_0_10px_rgba(168,85,247,0.8)]">
              {progress}%
            </span>
            <span className="text-[7px] text-[#a855f7] tracking-[0.25em] font-bold animate-pulse-glow mt-1.5">
              SEC_CORE
            </span>
          </div>
        </div>

        {/* Translucent Window Terminal Logger Panel */}
        <div className="w-[90vw] max-w-[340px] bg-slate-950/75 backdrop-blur-md border border-slate-800/80 rounded-lg shadow-2xl relative overflow-hidden">
          
          {/* Mac-style Window Top Bar Header */}
          <div className="h-6 bg-slate-900/60 border-b border-slate-800/50 flex items-center justify-between px-3 select-none">
            {/* Window control buttons */}
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            </div>
            {/* Terminal Title */}
            <span className="text-[9px] text-slate-500 font-mono tracking-wider font-semibold">shreyash@quantum-net:~</span>
            {/* Status light */}
            <div className="flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-[#27c93f] animate-pulse" />
              <span className="text-[7px] text-[#27c93f] font-mono font-bold">LIVE</span>
            </div>
          </div>

          {/* Console logs output */}
          <div className="p-4 font-mono text-[9px] text-slate-400 space-y-2 min-h-[75px] bg-[#02040b]/80">
            {displayedLogs.map((log, idx) => {
              const isLatest = idx === displayedLogs.length - 1;
              const isSuccess = log.status === 'READY' || log.status === 'BOOT ';
              return (
                <div key={idx} className={`flex items-start gap-2.5 transition-all duration-300 ${isLatest ? 'text-slate-200 font-semibold translate-x-1' : 'text-slate-500'}`}>
                  {/* Status Indicator */}
                  <span className={`text-[8px] px-1 py-0.2 rounded border font-bold shrink-0 ${
                    isLatest 
                      ? isSuccess 
                        ? 'border-[#27c93f]/30 bg-[#27c93f]/5 text-[#27c93f]' 
                        : 'border-[#a855f7]/30 bg-[#a855f7]/5 text-[#a855f7]'
                      : 'border-slate-800 bg-slate-900/30 text-slate-600'
                  }`}>
                    [{log.status}]
                  </span>
                  {/* Log Text */}
                  <span className="flex-1 leading-tight">{log.text}</span>
                  {/* Blinking Cursor */}
                  {isLatest && progress < 100 && (
                    <span className="w-1.5 h-3 bg-purple-400 inline-block animate-blink align-middle shrink-0"></span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Preloader;
