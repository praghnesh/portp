import { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';

export default function Loader3D({ onComplete }) {
  const [percent, setPercent] = useState(0);
  const [logs, setLogs] = useState([]);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const hudRef = useRef(null);

  const logDatabase = [
    { time: 0.1, text: "SYS INIT: BOOTING COGNITIVE MODULES..." },
    { time: 0.8, text: "UPLINKING CYBERNETIC VISOR SYSTEM..." },
    { time: 1.5, text: "MAPPING DEEP SPACE STELLAR NEBULA..." },
    { time: 2.3, text: "ESTABLISHING COORDINATE COMPASS..." },
    { time: 3.2, text: "SYNCING NEURAL NETWORK WEIGHTS..." },
    { time: 4.1, text: "CONSTRUCTING HOLOGRAPHIC STATION LATTICES..." },
    { time: 5.0, text: "SCANNING DOCKING PORTS AND PIPELINES..." },
    { time: 5.8, text: "WARP DRIVE CHARGE: 100% - STABLE" },
    { time: 6.5, text: "LAUNCHING CINEMATIC PORTFOLIO METASPHERE..." },
    { time: 7.2, text: "ENTER THE COGNITIVE MATRIX." }
  ];

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);

    // 1. Percentage Counter
    const duration = 7500; // 7.5 seconds loader
    const intervalTime = 30;
    const totalSteps = duration / intervalTime;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      const currentPercent = Math.min(Math.floor((currentStep / totalSteps) * 100), 100);
      setPercent(currentPercent);

      // 2. Step-by-step terminal logs
      const elapsedSec = (currentStep * intervalTime) / 1000;
      const visibleLogs = logDatabase
        .filter(log => elapsedSec >= log.time)
        .map(log => `[${log.time.toFixed(1)}s] ${log.text}`);
      setLogs(visibleLogs);

      if (currentPercent >= 100) {
        clearInterval(interval);
        
        // 3. Zoom-in and Fade-out transition
        gsap.to(containerRef.current, {
          opacity: 0,
          scale: 1.05,
          duration: 1.2,
          delay: 0.4,
          ease: 'power4.inOut',
          onComplete: onComplete
        });
      }
    }, intervalTime);

    // 4. GSAP Title Intro Animations (Netflix/Interstellar Style)
    // Dark starts first, then title fades in slowly with wide tracking
    gsap.fromTo(titleRef.current, 
      { opacity: 0, letterSpacing: '0.1em', filter: 'blur(10px)' },
      { opacity: 1, letterSpacing: '0.4em', filter: 'blur(0px)', duration: 3.5, delay: 2.2, ease: 'power2.out' }
    );

    gsap.fromTo(subtitleRef.current, 
      { opacity: 0, y: 15 },
      { opacity: 0.8, y: 0, duration: 2.0, delay: 4.0, ease: 'power3.out' }
    );

    // Fade out elements right before the final transition
    gsap.to([titleRef.current, subtitleRef.current, hudRef.current], {
      opacity: 0,
      filter: 'blur(5px)',
      duration: 0.8,
      delay: 6.8,
      ease: 'power2.in'
    });

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: percent < 20 ? '#020207' : 'radial-gradient(ellipse at bottom, rgba(5, 11, 24, 0.45) 0%, rgba(2, 2, 7, 0.95) 100%)',
        transition: 'background 2s ease-in-out',
        zIndex: 99999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        fontFamily: "'Inter', sans-serif"
      }}
    >
      {/* Implied Soundwave Grid UI */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          opacity: 0.05,
          background: 'linear-gradient(rgba(6,182,212,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.1) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          pointerEvents: 'none'
        }}
      />

      {/* Cinematic Title Card (Netflix + Interstellar) */}
      <div style={{ textAlign: 'center', zIndex: 10, padding: '0 24px' }}>
        <h1
          ref={titleRef}
          style={{
            fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
            fontWeight: 800,
            textTransform: 'uppercase',
            color: '#f8fafc',
            textShadow: '0 0 30px rgba(255,255,255,0.2), 0 0 10px rgba(6,182,212,0.3)',
            marginBottom: '16px',
            fontFamily: "'Outfit', sans-serif",
            whiteSpace: 'nowrap'
          }}
        >
          {isMobile ? "Praghnesh" : "Kavuloori Sai Praghnesh Kumar"}
        </h1>
        <p
          ref={subtitleRef}
          style={{
            fontSize: isMobile ? '0.95rem' : '0.85rem',
            fontWeight: 500,
            textTransform: 'uppercase',
            letterSpacing: isMobile ? '0.4em' : '0.6em',
            color: '#38bdf8',
            textShadow: '0 0 8px rgba(56,189,248,0.3)',
            margin: '0 auto',
            maxWidth: '600px',
            lineHeight: 1.8
          }}
        >
          {isMobile ? "Developer" : "Jr. AI/ML Engineer • Creative Developer"}
        </p>
      </div>

      {/* Futuristic System Logs (HUD) */}
      <div
        ref={hudRef}
        style={{
          position: 'absolute',
          bottom: '5vh',
          left: '5vw',
          zIndex: 10,
          width: '380px',
          fontFamily: 'monospace',
          fontSize: '0.75rem',
          color: 'rgba(6, 182, 212, 0.75)',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
          textShadow: '0 0 5px rgba(6,182,212,0.2)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '8px' }}>
          <span style={{ fontSize: '1.8rem', fontWeight: 800, color: '#06b6d4' }}>
            {String(percent).padStart(3, '0')}
          </span>
          <span style={{ opacity: 0.6 }}>% SYSTEM UPLINK</span>
        </div>
        <div
          style={{
            height: '110px',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            borderLeft: '2px solid rgba(139, 92, 246, 0.3)',
            paddingLeft: '10px'
          }}
        >
          {logs.slice(-5).map((log, idx) => (
            <div key={idx} style={{ opacity: (idx + 1) / 5, transition: 'opacity 0.2s' }}>
              {log}
            </div>
          ))}
        </div>
      </div>

      {/* Cinematic Vignette */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          boxShadow: 'inset 0 0 100px rgba(0,0,0,0.95)',
          pointerEvents: 'none',
          zIndex: 5
        }}
      />
    </div>
  );
}
