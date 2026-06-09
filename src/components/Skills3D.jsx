import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Sparkles, X, Star, Briefcase } from 'lucide-react';

export default function Skills3D({ exploded, selectedSkill, onCloseSkill }) {
  const [showTitle, setShowTitle] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (exploded) {
      setShowTitle(true);
      const timer = setTimeout(() => {
        setShowTitle(false);
      }, 3500);
      return () => clearTimeout(timer);
    } else {
      setShowTitle(true);
    }
  }, [exploded]);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: isMobile ? '70px 16px 40px' : '120px 24px 60px',
        pointerEvents: selectedSkill ? 'auto' : 'none',
        minHeight: '100vh',
        boxSizing: 'border-box'
      }}
    >
      {/* Top Banner overlay (Dynamic instructions) */}
      <AnimatePresence mode="wait">
        {!selectedSkill && (
          <motion.div
            key={exploded ? (showTitle ? 'exploded-title' : 'exploded-hidden') : 'planet'}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            style={{
              textAlign: 'center',
              width: '100%',
              maxWidth: isMobile ? '100%' : '650px',
              margin: '0 auto',
            }}
          >
            {exploded ? (
              showTitle ? (
                <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      background: 'rgba(16, 185, 129, 0.15)',
                      border: '1px solid rgba(16, 185, 129, 0.4)',
                      padding: isMobile ? '8px 18px' : '6px 14px',
                      borderRadius: '20px',
                      color: '#10b981',
                      fontSize: isMobile ? '1.05rem' : '0.8rem',
                      fontWeight: 700,
                    }}
                  >
                    <Sparkles size={isMobile ? 18 : 14} className="animate-pulse" /> PLANET CORE UNLOCKED
                  </div>
                  <h2 style={{
                    fontSize: isMobile ? 'clamp(2rem, 6vw, 2.8rem)' : 'clamp(1.8rem, 4vw, 2.5rem)',
                    fontWeight: 800,
                    color: '#f8fafc',
                    textShadow: '0 0 20px rgba(16,185,129,0.4)',
                    marginTop: '8px'
                  }}>
                    Explore My <span className="cyan-purple-gradient">Core Skills</span>
                  </h2>
                  <p style={{
                    color: 'var(--text-secondary)',
                    fontSize: isMobile ? '1.05rem' : '0.9rem',
                    marginTop: '6px',
                    lineHeight: 1.4,
                    padding: isMobile ? '0 8px' : '0'
                  }}>
                    {isMobile
                      ? 'Tap any glowing skill node to inspect it.'
                      : 'Click on any floating skill node star in deep space to uplink and analyze its core specifications.'}
                  </p>
                </div>
              ) : null
            ) : (
              <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: 'rgba(6, 182, 212, 0.15)',
                    border: '1px solid rgba(6, 182, 212, 0.4)',
                    padding: isMobile ? '8px 18px' : '6px 14px',
                    borderRadius: '20px',
                    color: '#06b6d4',
                    fontSize: isMobile ? '1.05rem' : '0.8rem',
                    fontWeight: 700,
                  }}
                >
                  <Compass size={isMobile ? 18 : 14} /> APPROACHING GRAVITY WELL...
                </div>
                <h2 style={{
                  fontSize: isMobile ? 'clamp(2rem, 6vw, 2.8rem)' : 'clamp(1.8rem, 4vw, 2.5rem)',
                  fontWeight: 800,
                  color: '#f8fafc',
                  marginTop: '8px'
                }}>
                  Scroll Deeper to <span className="cyan-purple-gradient">Trigger Uplink</span>
                </h2>
                <p style={{
                  color: 'var(--text-secondary)',
                  fontSize: isMobile ? '1.05rem' : '0.9rem',
                  marginTop: '6px',
                  lineHeight: 1.4,
                  padding: isMobile ? '0 8px' : '0'
                }}>
                  {isMobile
                    ? 'Keep scrolling to explode the planet and deploy skill nodes.'
                    : 'We are approaching the massive gravity well. Keep scrolling to trigger the core explosion and deploy nodes.'}
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Glassmorphism Details Inspector Panel */}
      {/* Transparent backdrop — tap outside card to close */}
      {selectedSkill && (
        <div
          onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
            onCloseSkill();
          }}
          onTouchEnd={(e) => {
            e.stopPropagation();
            e.preventDefault();
            onCloseSkill();
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 50,
            background: 'rgba(0,0,0,0.35)',
            cursor: 'pointer',
          }}
        />
      )}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flex: 1,
          width: '100%',
          position: 'relative',
          zIndex: 60,
        }}
      >
        <AnimatePresence>
          {selectedSkill && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: 'spring', stiffness: 100, damping: 15 }}
              onClick={(e) => e.stopPropagation()}
              onTouchEnd={(e) => e.stopPropagation()}
              style={{
                pointerEvents: 'auto',
                background: 'rgba(3, 3, 13, 0.88)',
                border: `1.5px solid ${selectedSkill.color}`,
                boxShadow: `0 20px 50px ${selectedSkill.color}25, inset 0 0 15px ${selectedSkill.color}15`,
                borderRadius: '24px',
                padding: isMobile ? '24px' : '36px',
                width: '100%',
                maxWidth: '520px',
                color: '#f8fafc',
                position: 'relative',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                zIndex: 60,
              }}
            >
              {/* Close Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  onCloseSkill();
                }}
                onTouchEnd={(e) => {
                  e.stopPropagation();
                  e.preventDefault(); // blocks the 300ms ghost click from re-triggering skill labels
                  onCloseSkill();
                }}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  color: '#94a3b8',
                  borderRadius: '50%',
                  width: isMobile ? '48px' : '36px',
                  height: isMobile ? '48px' : '36px',
                  minWidth: isMobile ? '48px' : '36px',
                  minHeight: isMobile ? '48px' : '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  zIndex: 200,
                  touchAction: 'manipulation',
                  WebkitTapHighlightColor: 'transparent',
                  userSelect: 'none',
                  flexShrink: 0,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#fff';
                  e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)';
                  e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#94a3b8';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                }}
              >
                <X size={isMobile ? 22 : 18} />
              </button>

              {/* Title & Badge */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: isMobile ? '16px' : '20px' }}>
                <span
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    backgroundColor: selectedSkill.color,
                    boxShadow: `0 0 10px ${selectedSkill.color}`,
                    display: 'inline-block'
                  }}
                />
                <h3 style={{ fontSize: '1.6rem', fontWeight: 800, margin: 0, letterSpacing: '-0.02em' }}>
                  {selectedSkill.name}
                </h3>
              </div>

              {/* Stats Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: isMobile ? '12px' : '16px', marginBottom: isMobile ? '16px' : '24px' }}>
                <div
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    padding: '14px',
                    borderRadius: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px'
                  }}
                >
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Star size={12} color={selectedSkill.color} /> Proficiency
                  </span>
                  <span style={{ fontSize: '1rem', fontWeight: 700, color: '#f8fafc' }}>
                    {selectedSkill.level}
                  </span>
                </div>
                <div
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    padding: '14px',
                    borderRadius: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px'
                  }}
                >
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Briefcase size={12} color={selectedSkill.color} /> Projects
                  </span>
                  <span style={{ fontSize: '1rem', fontWeight: 700, color: '#f8fafc' }}>
                    {selectedSkill.projects} Core Apps
                  </span>
                </div>
              </div>

              {/* Description */}
              <div style={{ marginBottom: isMobile ? '16px' : '24px' }}>
                <h4 style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
                  Telemetric Profile
                </h4>
                <p style={{ fontSize: '0.9rem', lineHeight: 1.5, color: '#cbd5e1', margin: 0 }}>
                  {selectedSkill.desc}
                </p>
              </div>

              {/* Technology Tags */}
              <div>
                <h4 style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '10px' }}>
                  Tech Stack Integration
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {selectedSkill.tech.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: '0.75rem',
                        fontFamily: 'monospace',
                        color: selectedSkill.color,
                        background: `${selectedSkill.color}0c`,
                        border: `1px solid ${selectedSkill.color}33`,
                        padding: '5px 10px',
                        borderRadius: '8px',
                        fontWeight: 600,
                        boxShadow: `0 2px 6px ${selectedSkill.color}05`
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Empty bottom space to balance design layout */}
      <div style={{ height: '20px' }} />
    </div>
  );
}