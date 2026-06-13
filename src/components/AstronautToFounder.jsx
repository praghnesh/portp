import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AstronautToFounder() {
  const [isHovered, setIsHovered] = useState(false);
  const [isPreloaded, setIsPreloaded] = useState(false);

  // Preload both images to prevent flicker on hover
  useEffect(() => {
    const preloadImage = (src) => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.src = src;
        img.onload = resolve;
        img.onerror = reject;
      });
    };

    Promise.all([
      preloadImage('./assets/astronaut.jpg'),
      preloadImage('./assets/founder.png'),
    ])
      .then(() => setIsPreloaded(true))
      .catch((err) => {
        console.error('Error preloading space transition images:', err);
        setIsPreloaded(true); // Fallback to avoid blocking render
      });
  }, []);

  // Micro-particles setup (emerging from the circle when hovered)
  const particles = useMemo(() => {
    return Array.from({ length: 16 }).map((_, i) => {
      const angle = (i / 16) * Math.PI * 2 + (Math.random() - 0.5) * 0.2;
      const distance = 90 + Math.random() * 60;
      return {
        id: i,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
        size: Math.random() * 3 + 2,
        duration: 1.2 + Math.random() * 0.8,
        delay: Math.random() * 0.6,
      };
    });
  }, []);

  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '20px 0 40px 0',
      }}
    >
      <motion.div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.08 }}
        animate={{
          boxShadow: isHovered
            ? '0 0 35px rgba(34, 211, 238, 0.6), inset 0 0 15px rgba(34, 211, 238, 0.3)'
            : '0 0 20px rgba(6, 182, 212, 0.15)',
          borderColor: isHovered ? 'rgba(34, 211, 238, 0.6)' : 'rgba(6, 182, 212, 0.25)',
        }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        style={{
          position: 'relative',
          width: 'clamp(140px, 25vw, 190px)',
          height: 'clamp(140px, 25vw, 190px)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(5, 5, 20, 0.85)',
          borderWidth: '1px',
          borderStyle: 'solid',
          cursor: 'pointer',
          willChange: 'transform, box-shadow, border-color',
        }}
      >
        {/* Outer HUD Dashed Ring - Clockwise */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            inset: -6,
            border: '2px dashed rgba(6, 182, 212, 0.35)',
            borderRadius: '50%',
            pointerEvents: 'none',
          }}
        />

        {/* Inner Fine HUD Ring - Counter-clockwise */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            inset: -12,
            border: '1px solid rgba(139, 92, 246, 0.25)',
            borderTopColor: 'transparent',
            borderBottomColor: 'transparent',
            borderRadius: '50%',
            pointerEvents: 'none',
          }}
        />

        {/* Corner HUD Bracket details */}
        <div
          style={{
            position: 'absolute',
            inset: -18,
            borderRadius: '50%',
            border: '1px solid rgba(6, 182, 212, 0.1)',
            clipPath: 'polygon(0 0, 15% 0, 15% 15%, 0 15%, 0 0, 100% 0, 100% 15%, 85% 15%, 85% 0, 100% 0, 100% 100%, 85% 100%, 85% 85%, 100% 85%, 100% 100%, 0 100%, 0 85%, 15% 85%, 15% 100%, 0 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Image Mask Container */}
        <div
          style={{
            position: 'relative',
            width: '85%',
            height: '85%',
            borderRadius: '50%',
            overflow: 'hidden',
            background: 'rgba(5, 5, 20, 0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {isPreloaded && (
            <AnimatePresence mode="popLayout">
              {isHovered ? (
                <motion.img
                  key="founder"
                  src="./assets/founder.png"
                  initial={{ opacity: 0, scale: 1.15 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: [0, 3, 0, -3, 0],
                  }}
                  exit={{ opacity: 0, scale: 1.15 }}
                  transition={{
                    opacity: { duration: 0.8, ease: 'easeInOut' },
                    scale: { duration: 0.8, ease: 'easeOut' },
                    y: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center 15%',
                    borderRadius: '50%',
                    willChange: 'transform, opacity',
                  }}
                  alt="Founder Portfolio"
                />
              ) : (
                <motion.img
                  key="astronaut"
                  src="./assets/astronaut.jpg"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: [0, -4, 0, 4, 0],
                  }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    opacity: { duration: 0.8, ease: 'easeInOut' },
                    scale: { duration: 0.8, ease: 'easeOut' },
                    y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center 12%',
                    borderRadius: '50%',
                    willChange: 'transform, opacity',
                  }}
                  alt="Astronaut Space"
                />
              )}
            </AnimatePresence>
          )}

          {/* Holographic Scanline Effect */}
          {isHovered && (
            <motion.div
              initial={{ y: '-120%' }}
              animate={{ y: '220%' }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                position: 'absolute',
                left: 0,
                width: '100%',
                height: '12px',
                background: 'linear-gradient(to bottom, transparent, rgba(34, 211, 238, 0.4) 45%, rgba(34, 211, 238, 0.85) 50%, rgba(34, 211, 238, 0.4) 55%, transparent)',
                boxShadow: '0 0 10px rgba(34, 211, 238, 0.5)',
                zIndex: 10,
                pointerEvents: 'none',
              }}
            />
          )}

          {/* Glitch Overlay (Subtle scan lines always on) */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'repeating-linear-gradient(0deg, rgba(6, 182, 212, 0.03) 0px, rgba(6, 182, 212, 0.03) 1px, transparent 1px, transparent 3px)',
              pointerEvents: 'none',
              zIndex: 8,
            }}
          />
        </div>

        {/* Ambient Backlight Glow behind the circle */}
        <motion.div
          animate={{
            opacity: isHovered ? 0.35 : 0.15,
            scale: isHovered ? 1.2 : 1.0,
          }}
          transition={{ duration: 0.8 }}
          style={{
            position: 'absolute',
            inset: -10,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(34, 211, 238, 0.4) 0%, transparent 70%)',
            zIndex: -1,
            pointerEvents: 'none',
          }}
        />
      </motion.div>

      {/* Floating Micro-Particles */}
      <AnimatePresence>
        {isHovered &&
          particles.map((p) => (
            <motion.div
              key={p.id}
              initial={{ x: 0, y: 0, opacity: 0, scale: 0.5 }}
              animate={{
                x: p.x,
                y: p.y,
                opacity: [0, 0.8, 0.4, 0],
                scale: [0.5, 1, 0.5, 0.1],
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                ease: 'easeOut',
                delay: p.delay,
              }}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: p.size,
                height: p.size,
                borderRadius: '50%',
                background: 'radial-gradient(circle, #22d3ee 0%, rgba(6, 182, 212, 0.4) 100%)',
                boxShadow: '0 0 8px #22d3ee',
                pointerEvents: 'none',
                zIndex: 2,
                transform: 'translate(-50%, -50%)',
                willChange: 'transform, opacity',
              }}
            />
          ))}
      </AnimatePresence>

      {/* Interactive HUD Status Text */}
      <motion.div
        initial={{ opacity: 0.5 }}
        animate={{
          opacity: isHovered ? 1 : 0.65,
          color: isHovered ? '#22d3ee' : '#c084fc',
          textShadow: isHovered ? '0 0 10px rgba(34, 211, 238, 0.6)' : '0 0 4px rgba(192, 132, 252, 0.2)',
        }}
        transition={{ duration: 0.5 }}
        style={{
          marginTop: '18px',
          fontFamily: 'monospace',
          fontSize: '0.75rem',
          fontWeight: 600,
          letterSpacing: '0.18em',
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
        }}
      >
        {isHovered ? '[ SECURE_CONN: AI_ARCHITECT ]' : '[ SYS_STATUS: SPACE_EXPLORER ]'}
      </motion.div>
    </div>
  );
}
