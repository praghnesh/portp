import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Volume2, VolumeX } from 'lucide-react';
import soundManager from '../utils/SoundManager';

export default function PillNav({
  logo,
  logoAlt = "Company Logo",
  items = [],
  activeIndex = 0,
  onNavigate,
  className = "",
  ease = "power2.out",
  baseColor = "rgba(3, 3, 13, 0.75)",
  pillColor = "linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)",
  pillTextColor = "#94a3b8",
  hoveredPillTextColor = "#ffffff",
  theme = "dark",
  initialLoadAnimation = false,
  muted = false,
  onToggleMute
}) {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isSmall, setIsSmall] = useState(false);
  const containerRef = useRef(null);
  const pillRef = useRef(null);
  const linkRefs = useRef([]);

  // Detect screen size for responsive margins
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsSmall(width < 480);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Adjust active index or hovered index updates — use rAF so offsetLeft/Width are read after paint
  useEffect(() => {
    const updatePill = () => {
      const targetIndex = hoveredIndex !== null ? hoveredIndex : activeIndex;
      const activeLink = linkRefs.current[targetIndex];

      if (activeLink && pillRef.current) {
        const { offsetLeft, offsetWidth } = activeLink;

        gsap.to(pillRef.current, {
          left: offsetLeft,
          width: offsetWidth,
          duration: 0.38,
          ease: ease,
          overwrite: "auto"
        });
      }
    };

    // Run initial update via rAF to ensure layout is computed
    const raf = requestAnimationFrame(updatePill);

    // Run update on window resize to react instantly to layout shifts
    window.addEventListener('resize', updatePill);

    // Run update when custom fonts are fully loaded to prevent font-swapping offset discrepancies
    if (typeof document !== 'undefined' && document.fonts) {
      document.fonts.ready.then(updatePill);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', updatePill);
    };
  }, [activeIndex, hoveredIndex, ease, isMobile, isSmall]);

  // Initial load animation for links
  useEffect(() => {
    if (initialLoadAnimation && linkRefs.current.length > 0) {
      gsap.fromTo(
        linkRefs.current,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power2.out" }
      );
    }
  }, [initialLoadAnimation]);

  const handleLinkClick = (e, index) => {
    e.preventDefault();
    soundManager.playClick();
    if (onNavigate) {
      onNavigate(index);
    }
  };

  const handleLinkTap = (e, index) => {
    e.preventDefault();
    e.stopPropagation();
    soundManager.playClick();
    if (onNavigate) {
      onNavigate(index);
    }
  };

  const handleMouseEnterLink = (index) => {
    if (isMobile) return;
    setHoveredIndex(index);
    soundManager.playHover();
  };

  const handleMouseLeaveNav = () => {
    if (isMobile) return;
    setHoveredIndex(null);
  };

  const isLight = theme === 'light';
  const navBg = isLight ? 'rgba(255, 255, 255, 0.8)' : baseColor;
  const borderBottomColor = isLight ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.08)';
  const shadowStyle = isLight 
    ? '0 4px 30px rgba(0, 0, 0, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.8)' 
    : '0 4px 30px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)';

  return (
    <header
      ref={containerRef}
      className={`pill-nav-container ${className}`}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 100,
        transition: 'background 0.3s ease, border-color 0.3s ease',
        background: navBg,
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: `1px solid ${borderBottomColor}`,
        boxShadow: shadowStyle,
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: isSmall ? '8px 4px' : isMobile ? '8px 8px' : '12px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: isSmall ? '46px' : isMobile ? '52px' : '64px',
          boxSizing: 'border-box'
        }}
      >
        {/* Logo Section */}
        <a
          href="#"
          onClick={(e) => handleLinkClick(e, 0)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            textDecoration: 'none',
          }}
        >
          {logo ? (
            <img 
              src={logo} 
              alt={logoAlt} 
              style={{ 
                height: isSmall ? '18px' : isMobile ? '22px' : '34px', 
                width: 'auto',
                display: 'block'
              }} 
            />
          ) : (
            <span
              style={{
                fontSize: isSmall ? '0.85rem' : isMobile ? '0.95rem' : '1.35rem',
                fontWeight: 800,
                fontFamily: 'var(--font-heading)',
                background: 'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.03em',
              }}
            >
              {isMobile ? 'P' : 'PRAGHNESH'}
            </span>
          )}
        </a>

        {/* Sliding Pill Navigation Menu (Always Rendered) */}
        <nav
          onMouseLeave={handleMouseLeaveNav}
          style={{
            display: 'flex',
            alignItems: 'center',
            position: 'relative',
            background: isLight ? 'rgba(0, 0, 0, 0.04)' : 'rgba(255, 255, 255, 0.03)',
            border: isLight ? '1px solid rgba(0, 0, 0, 0.05)' : '1px solid rgba(255, 255, 255, 0.05)',
            padding: '4px',
            borderRadius: '30px',
            gap: isSmall ? '0px' : isMobile ? '1px' : '4px',
          }}
        >
          {/* Animated Background Pill */}
          <div
            ref={pillRef}
            style={{
              position: 'absolute',
              top: '4px',
              bottom: '4px',
              left: '4px',
              width: '0px',
              background: pillColor,
              borderRadius: '26px',
              zIndex: 0,
              boxShadow: isLight ? '0 2px 8px rgba(0, 0, 0, 0.1)' : '0 4px 12px rgba(6, 182, 212, 0.25)',
            }}
          />

          {/* Nav Items */}
          {items.map((item, idx) => {
            const isTargetActive = (hoveredIndex !== null ? hoveredIndex : activeIndex) === idx;
            return (
              <a
                key={item.label}
                ref={(el) => (linkRefs.current[idx] = el)}
                href={item.href}
                onClick={(e) => handleLinkClick(e, idx)}
                onTouchEnd={(e) => handleLinkTap(e, idx)}
                onMouseEnter={() => handleMouseEnterLink(idx)}
                style={{
                  position: 'relative',
                  zIndex: 1,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: isSmall ? '6px 8px' : isMobile ? '8px 10px' : '8px 20px',
                  minHeight: isSmall ? '30px' : isMobile ? '36px' : 'auto',
                  borderRadius: '26px',
                  fontSize: isSmall ? '0.66rem' : isMobile ? '0.72rem' : '0.9rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  fontFamily: 'monospace',
                  transition: 'color 0.28s ease',
                  color: isTargetActive ? hoveredPillTextColor : pillTextColor,
                  whiteSpace: 'nowrap',
                  touchAction: 'manipulation',
                  WebkitTapHighlightColor: 'transparent',
                  userSelect: 'none',
                  cursor: 'pointer',
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Sound Toggle Button */}
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <button
            onClick={onToggleMute}
            aria-label="Toggle Sound"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#94a3b8',
              padding: '8px',
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s ease',
              width: isSmall ? '26px' : isMobile ? '30px' : '38px',
              height: isSmall ? '26px' : isMobile ? '30px' : '38px',
            }}
            onMouseEnter={(e) => {
              if (isMobile) return;
              e.currentTarget.style.color = '#06b6d4';
              e.currentTarget.style.borderColor = 'rgba(6, 182, 212, 0.3)';
              e.currentTarget.style.background = 'rgba(6, 182, 212, 0.08)';
            }}
            onMouseLeave={(e) => {
              if (isMobile) return;
              e.currentTarget.style.color = '#94a3b8';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
            }}
          >
            {muted ? <VolumeX size={isSmall ? 10 : isMobile ? 12 : 16} /> : <Volume2 size={isSmall ? 10 : isMobile ? 12 : 16} />}
          </button>
        </div>
      </div>
    </header>
  );
}
