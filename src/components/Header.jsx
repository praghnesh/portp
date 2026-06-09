import { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Profile', index: 0 },
  { label: 'Skills', index: 1 }
];

export default function Header({ activePlanet = 0, onNavigate, muted = false, onToggleMute }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 100,
        transition: 'all 0.3s ease',
        background: isScrolled 
          ? 'rgba(3, 3, 13, 0.75)' 
          : 'rgba(3, 3, 13, 0.2)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '16px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        {/* Logo */}
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); if (onNavigate) onNavigate(0); }}
          style={{
            fontSize: '1.4rem',
            fontWeight: 800,
            textDecoration: 'none',
            fontFamily: 'var(--font-heading)',
            background: 'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '-0.03em',
          }}
        >
          PRAGHNESH
        </a>

        {/* Desktop Nav Links */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
          }}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePlanet === item.index;
            return (
              <a
                key={item.label}
                href={`#${item.label.toLowerCase()}`}
                onClick={(e) => {
                  e.preventDefault();
                  if (onNavigate) onNavigate(item.index);
                }}
                style={{
                  color: isActive ? '#06b6d4' : '#94a3b8',
                  textDecoration: 'none',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  transition: 'color 0.2s ease',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  background: isActive ? 'rgba(6, 182, 212, 0.06)' : 'transparent',
                  border: isActive ? '1px solid rgba(6, 182, 212, 0.2)' : '1px solid transparent',
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Controls (Sound Toggle & Contact) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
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
              width: '40px',
              height: '40px',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#06b6d4';
              e.currentTarget.style.borderColor = 'rgba(6, 182, 212, 0.3)';
              e.currentTarget.style.background = 'rgba(6, 182, 212, 0.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#94a3b8';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
            }}
          >
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}